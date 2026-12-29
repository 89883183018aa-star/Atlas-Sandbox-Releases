"""Run with the same Shapely version as the geographic build."""
import importlib.util
from shapely.geometry import box,Point,mapping
from pathlib import Path
spec=importlib.util.spec_from_file_location('builder',Path(__file__).with_name('dev306-settlements.py'));m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
# 100 actual distinct footprints required by the production builder.
data=dict(coverage=mapping(box(0,0,10,10)),features=[],routes=[],categories=[],source='synthetic')
points=[('a','Town A',Point(1,1)),('b','Town B',Point(1.05,1))]
res=[('a','',box(.995,.995,1.005,1.005)),('b','',box(1.045,.995,1.055,1.005)),('un','',box(1.02,1.02,1.03,1.03)),('named','Named C',box(1.01,1.01,1.015,1.015))]
res += [(str(i),'',box(2+i*.05,2,2+i*.05+.01,2.01)) for i in range(100)]
local=[('place','Town A','localities',box(.9,.9,1.03,1.1)),('mun','Town A municipality','municipalities',box(.8,.8,1.3,1.3))]
out,report=m.build(data,points,res,[],local)
fs={f['properties']['id']:f for f in out['features']}
assert fs['osm-area-a']['properties']['name']=='Town A'
assert fs['osm-area-b']['properties']['name']=='Town B'
assert fs['osm-area-un']['properties']['name']=='Застройка (без названия)'
assert fs['osm-area-named']['properties']['name']=='Named C'
assert fs['osm-local-place']['properties']['kind']=='localities'
assert fs['osm-local-mun']['properties']['kind']=='municipalities'
print('PASS: no nearest-neighbor settlement aggregation; explicit places and municipalities separate.')
