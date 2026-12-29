"""Generate a physically clipped, independently usable regional vector archive.
Input: raw Protomaps PMTiles, existing canonical Atlas pack, output PMTiles.
Never carry a tile (even its buffered geometry) across the coverage boundary.
"""
import gzip, json, math, sys
from shapely.geometry import shape, mapping, box, MultiPolygon, MultiLineString, MultiPoint
from shapely.ops import transform
from shapely.affinity import affine_transform
from shapely import make_valid, set_precision
from shapely.prepared import prep
from pmtiles.reader import Reader, MmapSource, all_tiles
from pmtiles.writer import Writer
from pmtiles.tile import zxy_to_tileid, Compression
import mapbox_vector_tile as mvt

def project(x,y,z=None):
    return (x+180)/360, (1-math.asinh(math.tan(math.radians(y)))/math.pi)/2

def parts(g,kind):
    if g.is_empty:return []
    if g.geom_type==kind:return [g]
    if hasattr(g,'geoms'):return [p for a in g.geoms for p in parts(a,kind)]
    return []

def clipped_geometry(g,mask,prepared):
    kind={'Point':'Point','MultiPoint':'Point','LineString':'LineString','MultiLineString':'LineString','Polygon':'Polygon','MultiPolygon':'Polygon'}.get(g.geom_type)
    if not kind or g.is_empty:return None
    if not g.is_valid:g=make_valid(g)
    if not prepared.intersects(g):return None
    result=g if prepared.covers(g) else g.intersection(mask)
    # Quantize once onto the MVT coordinate grid, preserving valid topology.
    if kind=='Polygon':
        result=set_precision(result,1,mode='valid_output')
    pp=parts(result,kind)
    if not pp:return None
    if len(pp)==1:return pp[0]
    return {'Point':MultiPoint,'LineString':MultiLineString,'Polygon':MultiPolygon}[kind](pp)

def clip_tile(tile,mask,compressed):
    decoded=mvt.decode(gzip.decompress(tile) if compressed else tile,default_options={'y_coord_down':True})
    out=[]; masks={}
    for name,l in decoded.items():
        extent=l['extent']
        if extent not in masks:
            local=affine_transform(mask,[extent,0,0,extent,0,0]);masks[extent]=(local,prep(local))
        local,prepared=masks[extent]
        layer=[]
        for f in l['features']:
            g=clipped_geometry(shape(f['geometry']),local,prepared)
            if g is not None and not g.is_empty:
                layer.append({'geometry':mapping(g),'properties':f['properties'],**({'id':f['id']} if f.get('id') is not None else {})})
        if layer:out.append({'name':name,'features':layer})
    if not out:return None
    # Protomaps uses 4096 for every layer; fail rather than distort coordinates.
    assert all(l['extent']==4096 for l in decoded.values())
    result=mvt.encode(out,default_options={'y_coord_down':True,'extents':4096,'check_winding_order':True})
    return gzip.compress(result,mtime=0) if compressed else result

def build(raw,canonical,dest):
    with open(canonical,'rb') as f:
        data=Reader(MmapSource(f)).metadata()['atlas']
    cov=make_valid(shape(data['coverage']))
    data.update(clipped=True,view={'min':4,'max':19,'start':None})
    projected=transform(project,cov);p=prep(projected);counts={'outside':0,'interior':0,'edge':0,'written':0}
    with open(raw,'rb') as f,open(dest,'wb') as o:
        source=MmapSource(f);r=Reader(source);header=r.header();meta=r.metadata()
        assert header['tile_compression'] in (Compression.GZIP,Compression.NONE)
        compressed=header['tile_compression']==Compression.GZIP
        for key,val in zip(('min_lon_e7','min_lat_e7','max_lon_e7','max_lat_e7'),data['bounds']):header[key]=round(val*1e7)
        header['center_lon_e7']=round((data['bounds'][0]+data['bounds'][2])/2*1e7)
        header['center_lat_e7']=round((data['bounds'][1]+data['bounds'][3])/2*1e7)
        header['center_zoom']=7
        meta.update(name=data['name'],description=data['source'],atlas=data)
        w=Writer(o)
        for (z,x,y),tile in all_tiles(source):
            n=2**z
            # One tile of padding covers buffered features. Interior tiles are copied.
            padded=box((x-1)/n,(y-1)/n,(x+2)/n,(y+2)/n)
            if not p.intersects(padded):counts['outside']+=1;continue
            if p.covers(padded):counts['interior']+=1
            else:
                counts['edge']+=1
                local=affine_transform(projected.intersection(padded),[n,0,0,n,-x,-y])
                tile=clip_tile(tile,local,compressed)
                if tile is None:continue
            w.write_tile(zxy_to_tileid(z,x,y),tile);counts['written']+=1
        assert counts['written'] and counts['edge']
        w.finalize(header,meta)
    with open(dest,'rb') as f:
        r=Reader(MmapSource(f));assert r.metadata()['atlas']==data
        assert r.header()['max_zoom']>=data['routeZoom']
        assert r.header()['min_lon_e7']==round(data['bounds'][0]*1e7)
    print('Regional clip verified',counts,'z',header['max_zoom'], 'features',len(data['features']))

if __name__=='__main__':build(*sys.argv[1:])
