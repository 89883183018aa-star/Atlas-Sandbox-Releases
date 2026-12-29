"""Rebuild residential footprints and local administrative polygons from public OSM.
No convex hull, buffer/expansion, or synthetic polygon for a point. Preserve
existing canonical region/district edges, routes, coverage, pack ID and world.
"""
import json,sys,collections,math
from pathlib import Path
from shapely import make_valid,set_precision
from shapely.geometry import shape,mapping,Point,GeometryCollection,MultiPolygon
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely.prepared import prep

def polygons(g):
    if g.is_empty:return []
    if g.geom_type=='Polygon':return [g]
    if hasattr(g,'geoms'):return [p for a in g.geoms for p in polygons(a)]
    return []
def poly(g):
    a=polygons(make_valid(g))
    return unary_union(a) if a else GeometryCollection()
def count_geom(g):
    def rec(c):
        return 1 if c and isinstance(c[0],(int,float)) else sum(rec(a) for a in c)
    return rec(g['coordinates'])
def label(t):return t.get('name:ru') or t.get('name') or ''
def feature(id,name,kind,g,src):
    return {'type':'Feature','geometry':mapping(g),'properties':{'id':id,'name':name[:200],'kind':kind,'source':src,'canonical':True}}
def clipped(g,cov):return poly(g.intersection(cov))
def build(data,points,residential,fields,localities):
    cov=poly(shape(data['coverage']));mask=prep(cov)
    src='OpenStreetMap contributors — ODbL 1.0; Geofabrik South Federal District, mapped geometry'
    points=[p for p in points if mask.covers(p[2]) and p[1]]
    assert points,'No locality points in package'
    tree=STRtree([p[2] for p in points])
    fields=[g for g in fields if mask.intersects(g)]
    ftree=STRtree(fields)
    groups=collections.defaultdict(list);names={};local=[]
    for key,name,g in residential:
        if not mask.intersects(g):continue
        g=clipped(g,cov)
        if g.is_empty:continue
        # Exclude explicitly mapped farmland and other agricultural land.
        fs=ftree.query(g,predicate='intersects')
        if len(fs):g=poly(g.difference(unary_union([fields[i] for i in fs])))
        if g.is_empty:continue
        # Never assign a residential polygon to the nearest place. Only an
        # explicit polygon name or a unique locality point actually contained
        # in that footprint is evidence of its identity. Do not merge islands.
        contained=tree.query(g,predicate='covers')
        labels={points[int(i)][1] for i in contained}
        display=name or (next(iter(labels)) if len(labels)==1 else 'Застройка (без названия)')
        group='area-'+key
        groups[group].append(g);names[group]=display
    candidates=[]
    for key,gg in groups.items():
        g=poly(unary_union(gg))
        if not g.is_empty:candidates.append((key,names[key],'settlements',g))
    unique=set()
    for key,name,kind,g in localities:
        if not name or not mask.intersects(g):continue
        g=clipped(g,cov)
        if g.is_empty:continue
        ident=(kind,name,tuple(round(x,5) for x in g.bounds))
        if ident in unique:continue
        unique.add(ident);candidates.append(('local-'+key,name,kind,g))
    original=[f for f in data['features'] if f['properties']['kind'] not in ('settlements','localities','municipalities')]
    base=count_geom(data['coverage'])+sum(count_geom(f['geometry']) for f in original)+sum(len(r['coords']) for r in data['routes'])
    # Keep a margin under the real frontend 650k coordinate validation limit.
    budget=640000-base
    assert budget>0,('No coordinate budget',base)
    chosen=None
    allowed=prep(cov.buffer(.000002))
    for tolerance in [0,.000003,.000008,.000015,.000025,.00004,.00006,.00009,.00012,.00018,.00025]:
        ff=[]
        for key,name,kind,g in candidates:
            # Simplification is bounded, preserves valid rings and never fills gaps.
            h=poly(set_precision(g.simplify(tolerance,preserve_topology=True) if tolerance else g,0.000001))
            if h.is_empty:continue
            if not allowed.covers(h):h=clipped(h,cov)
            if h.is_empty:continue
            ff.append(feature('osm-'+key,name,kind,h,src+('; actual mapped residential land, not municipality' if kind=='settlements' else '; explicitly mapped place boundary' if kind=='localities' else '; administrative municipality boundary, may include fields')))
        total=sum(count_geom(f['geometry']) for f in ff)
        if total<=budget:chosen=(ff,tolerance,total);break
    assert chosen,('No safe geometry within metadata budget',budget,len(candidates))
    ff,tolerance,total=chosen
    cat=[c for c in data['categories'] if c['id'] not in ('settlements','localities','municipalities')]
    cat.extend([dict(id='settlements',label='Застройка (жилые территории OSM)',geometry='area',role='settlement',minZoom=9),dict(id='localities',label='Границы населённых пунктов (place)',geometry='area',role='settlement',minZoom=9),dict(id='municipalities',label='Муниципальные образования',geometry='area',role='other',minZoom=8)])
    result=dict(data,features=original+ff,categories=cat,source=data['source']+'; detailed residential land and local boundaries: OpenStreetMap / Geofabrik, ODbL')
    report=collections.Counter(f['properties']['kind'] for f in ff)
    # Named examples must be backed by actual mapped polygons, never invented.
    names=[f['properties']['name'].lower().replace('ё','е') for f in ff if f['properties']['kind']=='settlements']
    assert report['settlements']>=100,report
    examples={name:any(name in n for n in names) for name in ['славянск-на-кубани','петровская','темрюк','геленджик']}
    print('GEODATA verified:',dict(report),'coords',base+total,'tolerance degrees',tolerance)
    return result,dict(counts=dict(report),coordinates=base+total,toleranceDegrees=tolerance,places=len(points),namedResidentialExamples=examples)
def read_osm(pbf,cov):
    import osmium
    from shapely import wkb
    class Handler(osmium.SimpleHandler):
        def __init__(self):
            super().__init__();self.points=[];self.residential=[];self.fields=[];self.localities=[];self.factory=osmium.geom.WKBFactory()
        def node(self,n):
            t=n.tags
            if t.get('place') not in ('city','town','village','hamlet','isolated_dwelling','suburb') or not label(t) or not n.location.valid():return
            p=Point(n.location.lon,n.location.lat)
            if cov.covers(p):self.points.append(('n'+str(n.id),label(t),p))
        def area(self,a):
            t=a.tags;land=t.get('landuse');name=label(t);place=t.get('place')
            residential=land=='residential'
            field=land in ('farmland','orchard','vineyard','meadow','farmyard','plant_nursery')
            locality=bool(name) and place in ('city','town','village','hamlet','isolated_dwelling','suburb')
            municipality=bool(name) and t.get('boundary')=='administrative' and t.get('admin_level') in ('8','9','10','11')
            if not (residential or field or locality or municipality):return
            try:g=poly(wkb.loads(self.factory.create_multipolygon(a),hex=True))
            except Exception:return # malformed source geometry is not replaced
            if g.is_empty or not cov.intersects(g):return
            key=('w' if a.from_way() else 'r')+str(a.orig_id())
            if residential:self.residential.append((key,name,g))
            if field:self.fields.append(g)
            if locality:self.localities.append((key,name,'localities',g))
            if municipality and not locality:self.localities.append((key,name,'municipalities',g))
    h=Handler();h.apply_file(str(pbf),locations=True,idx='flex_mem')
    return h.points,h.residential,h.fields,h.localities
def main():
    from pmtiles.reader import Reader,MmapSource,all_tiles
    from pmtiles.writer import Writer
    from pmtiles.tile import zxy_to_tileid
    import gzip
    old,pbf,dest,report=sys.argv[1:]
    with open(old,'rb') as f:
        source=MmapSource(f);r=Reader(source);meta=r.metadata();header=r.header();data=meta['atlas']
        data,stats=build(data,*read_osm(pbf,poly(shape(data['coverage']))))
        meta['atlas']=data;meta['description']=data['source']
        raw=json.dumps(meta,ensure_ascii=False,separators=(',',':')).encode()
        assert len(raw)<32*1024*1024 and len(gzip.compress(raw))<16*1024*1024
        with open(dest,'wb') as out:
            w=Writer(out)
            for (z,x,y),tile in all_tiles(source):w.write_tile(zxy_to_tileid(z,x,y),tile)
            w.finalize(header,meta)
        stats['size']=Path(dest).stat().st_size;stats['zoom']=header['max_zoom']
        Path(report).write_text(json.dumps(stats,ensure_ascii=False,indent=2))
    with open(dest,'rb') as f:
        assert Reader(MmapSource(f)).metadata()['atlas']['id']==data['id']
if __name__=='__main__':main()
