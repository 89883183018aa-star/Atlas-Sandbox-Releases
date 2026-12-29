use std::{fs,io::{Read,Seek,SeekFrom},path::{Path,PathBuf}};
use serde_json::{json,Value};
use tauri::Manager;
const MAX_RANGE:u32=16*1024*1024;
type ResultT<T>=Result<T,String>;
fn err(e:impl std::fmt::Display)->String{e.to_string()}
fn user_root(app:&tauri::AppHandle)->ResultT<PathBuf>{
 let root=app.path().app_data_dir().map_err(err)?.join("geopacks");
 fs::create_dir_all(&root).map_err(err)?;Ok(root)
}
fn bundled_root()->ResultT<PathBuf>{
 let path=std::env::current_exe().map_err(err)?;
 Ok(path.parent().ok_or("Не найдена папка приложения")?.join("geopacks"))
}
fn valid_name(name:&str)->bool{
 let Some(stem)=name.strip_prefix("atlas-v2-").and_then(|n|n.strip_suffix(".pmtiles")) else{return false};
 let Some((region,zoom))=stem.rsplit_once("-clipped-z") else{return false};
 !region.is_empty()&&zoom.parse::<u8>().is_ok_and(|z|z<=20)&&name.len()<=150&&stem.bytes().all(|b|b.is_ascii_lowercase()||b.is_ascii_digit()||matches!(b,b'-'|b'_'|b'.'))
}
// A bundled archive may be distributed in three physical parts; a reader presents
// the original byte stream without extracting or allocating the entire archive.

fn regular(base:&Path,name:&str)->ResultT<PathBuf>{
 let candidate=base.join(name);let info=fs::symlink_metadata(&candidate).map_err(err)?;
 if !info.is_file()||info.file_type().is_symlink(){return Err("Геопакет должен быть обычным файлом".into())}
 let candidate=candidate.canonicalize().map_err(err)?;
 if candidate.parent()!=Some(base){return Err("Геопакет вне разрешённой папки".into())}Ok(candidate)
}
fn pack_files(root:&Path,_kind:&str,name:&str)->ResultT<Vec<PathBuf>>{
 if !valid_name(name){return Err("Недопустимое имя файла Atlas v2".into())}
 let base=root.canonicalize().map_err(err)?;
 Ok(vec![regular(&base,name)?])
}
fn sizes(files:&[PathBuf])->ResultT<Vec<u64>>{files.iter().map(|p|fs::metadata(p).map(|m|m.len()).map_err(err)).collect()}
fn read_range(files:&[PathBuf],offset:u64,length:u32)->ResultT<Vec<u8>>{
 if length==0||length>MAX_RANGE||files.is_empty(){return Err("Некорректная длина запроса геопакета".into())}
 let lengths=sizes(files)?;let size=lengths.iter().try_fold(0u64,|a,b|a.checked_add(*b)).ok_or("Некорректный размер")?;
 if offset>=size||lengths.iter().any(|n|*n==0){return Err("Смещение вне геопакета".into())}
 let mut magic=[0u8;8];fs::File::open(&files[0]).map_err(err)?.read_exact(&mut magic).map_err(err)?;
 if &magic!=b"PMTiles\x03"{return Err("Ожидается PMTiles v3".into())}
 let mut buf=vec![0u8;(size-offset).min(length as u64) as usize];let mut off=offset;let mut pos=0;
 for (p,n) in files.iter().zip(lengths){
  if off>=n{off-=n;continue}
  let count=(n-off).min((buf.len()-pos) as u64) as usize;let mut f=fs::File::open(p).map_err(err)?;
  f.seek(SeekFrom::Start(off)).map_err(err)?;f.read_exact(&mut buf[pos..pos+count]).map_err(err)?;
  pos+=count;off=0;if pos==buf.len(){break}
 }
 Ok(buf)
}

// Enumerate compatible regular files only; obsolete packs do not count toward
// the result limit. This pure helper is also exercised by the native test.
fn discover(root:&Path)->ResultT<Vec<(String,u64)>>{
 let mut out=Vec::new();
 let entries=match fs::read_dir(root){Ok(v)=>v,Err(e) if e.kind()==std::io::ErrorKind::NotFound=>return Ok(out),Err(e)=>return Err(err(e))};
 for e in entries.flatten(){
  let name=e.file_name();let Some(name)=name.to_str() else{continue};
  if !valid_name(name){continue}
  if let Ok(m)=fs::symlink_metadata(e.path()){
   if m.is_file()&&!m.file_type().is_symlink()&&m.len()>=127{out.push((name.to_owned(),m.len()));}
  }
 }
 out.sort_by(|a,b|a.0.cmp(&b.0));out.truncate(128);Ok(out)
}
fn list(root:&Path,kind:&str)->ResultT<Vec<Value>>{
 Ok(discover(root)?.into_iter().map(|(name,size)|json!({"id":format!("{kind}:{name}"),"name":name,"size":size})).collect())
}
#[tauri::command]
pub async fn list_geopacks(app:tauri::AppHandle)->ResultT<Vec<Value>>{
 tauri::async_runtime::spawn_blocking(move||{
  let mut out=list(&bundled_root()?,"bundle")?;
  match user_root(&app).and_then(|root|list(&root,"user")){Ok(v)=>out.extend(v),Err(e) if out.is_empty()=>return Err(e),Err(e)=>eprintln!("Atlas geopacks: {e}")}
  out.sort_by_key(|v|v.get("id").and_then(Value::as_str).unwrap_or("").to_string());Ok(out)
 }).await.map_err(err)?
}
#[tauri::command]
pub async fn read_geopack(app:tauri::AppHandle,id:String,offset:u64,length:u32)->ResultT<tauri::ipc::Response>{
 tauri::async_runtime::spawn_blocking(move||{
  let (kind,name)=id.split_once(':').ok_or("Некорректный ID геопакета")?;
  let root=match kind{"bundle"=>bundled_root()?,"user"=>user_root(&app)?,_=>return Err("Неизвестный каталог геопакетов".into())};
  let files=pack_files(&root,kind,name)?;Ok(tauri::ipc::Response::new(read_range(&files,offset,length)?))
 }).await.map_err(err)?
}
#[tauri::command]
pub fn open_geopacks_folder(app:tauri::AppHandle)->ResultT<()>{
 let path=user_root(&app)?;
 #[cfg(target_os="windows")]
 {std::process::Command::new("explorer.exe").arg(path).spawn().map(|_|()).map_err(err)}
 #[cfg(not(target_os="windows"))]
 {Err(path.display().to_string())}
}
#[cfg(test)]
mod tests{
 use super::*;
 #[test]fn validate_names(){assert!(valid_name("atlas-v2-district-clipped-z13.pmtiles"));assert!(!valid_name("atlas-v2-district.pmtiles"));assert!(!valid_name("atlas-v1-district.pmtiles"));assert!(!valid_name("world.pmtiles"));for n in ["../secret.pmtiles","C:foo.pmtiles","dir/file.pmtiles","dir\\file.pmtiles","name.exe","foo.pmtiles:stream"]{assert!(!valid_name(n))}}
}
