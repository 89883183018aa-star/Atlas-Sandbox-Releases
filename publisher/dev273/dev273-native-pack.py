"""Compile the actual Tauri module's filesystem/reader helpers on Linux.
Exercise the production v2 name filter, both directories, real package bytes,
legacy exclusion, range bounds, and symlink protection; no Tauri mock.
"""
import os,subprocess,sys,tempfile
from pathlib import Path
source=Path(__file__).resolve().parents[1]/'tauri/src-tauri/src/geopacks.rs'
# Accept a standalone source path in CI so only the relevant Rust file is needed.
if len(sys.argv)>2:source=Path(sys.argv[2])
src=source.read_text()
start=src.index('fn valid_name')
end=src.index('fn list(root:')
prefix='use std::{fs,io::{Read,Seek,SeekFrom},path::{Path,PathBuf}};\nconst MAX_RANGE:u32=16*1024*1024;\ntype ResultT<T>=Result<T,String>;fn err(e:impl std::fmt::Display)->String{e.to_string()}\n'
test=r'''
fn main(){
 let args:Vec<_>=std::env::args_os().skip(1).map(PathBuf::from).collect();
 let p=&args[0];let root=&args[1];let bundle=root.join("bundle");let user=root.join("user");
 fs::create_dir_all(&bundle).unwrap();fs::create_dir_all(&user).unwrap();
 let name=p.file_name().unwrap().to_str().unwrap();
 assert!(valid_name(name));assert!(!valid_name("atlas-v1-district.pmtiles"));assert!(!valid_name("atlas-v2-kuban-adygea-z12.pmtiles"));
 for bad in ["../atlas-v2-a.pmtiles","atlas-v2-../a.pmtiles","atlas-v2-a.pmtiles:stream","atlas-v2-.pmtiles","atlas-v2-a\\b.pmtiles","world.pmtiles"]{assert!(!valid_name(bad));}
 // Old files must not conceal the valid file, even with 150 legacy packs.
 for i in 0..150 {fs::write(bundle.join(format!("atlas-v2-old-{i}.pmtiles")),b"old").unwrap();}
 fs::copy(p,bundle.join(name)).unwrap();fs::copy(p,user.join(name)).unwrap();
 let expected=fs::metadata(p).unwrap().len();
 assert_eq!(discover(&bundle).unwrap(),vec![(name.to_owned(),expected)]);
 assert_eq!(discover(&user).unwrap(),vec![(name.to_owned(),expected)]);
 assert!(discover(&root.join("missing")).unwrap().is_empty());
 let files=pack_files(&bundle,"bundle",name).unwrap();
 let mut original=fs::File::open(p).unwrap();
 for (offset,len) in [(0,127),(127,4096),(expected/2,65536),(expected-13,100)]{
  let b=read_range(&files,offset,len).unwrap();let mut check=vec![0;b.len()];original.seek(SeekFrom::Start(offset)).unwrap();original.read_exact(&mut check).unwrap();assert_eq!(b,check);
 }
 assert!(read_range(&files,expected,1).is_err());
 assert!(read_range(&files,0,MAX_RANGE+1).is_err());
 assert!(pack_files(&bundle,"bundle","../atlas-v2-a.pmtiles").is_err());
 #[cfg(unix)] {std::os::unix::fs::symlink(p,bundle.join("atlas-v2-link.pmtiles")).unwrap();assert!(pack_files(&bundle,"bundle","atlas-v2-link.pmtiles").is_err());assert_eq!(discover(&bundle).unwrap().len(),1);}
 println!("PASS native v2 discovery and actual PMTiles range reads: {} bytes, obsolete files excluded",expected);
}
'''
with tempfile.TemporaryDirectory() as d:
 p=Path(d)/'native.rs';p.write_text(prefix+src[start:end]+test)
 subprocess.run(['rustc','--edition=2021',str(p),'-o',d+'/native'],check=True)
 subprocess.run([d+'/native',str(Path(sys.argv[1]).resolve()),d+'/data'],check=True)
