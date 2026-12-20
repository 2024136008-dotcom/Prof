"""Inspect the saved PDF; requires pypdf. Does not alter the PDF."""
from pathlib import Path
import json, re
from pypdf import PdfReader

root=Path(__file__).resolve().parent.parent
path=root/'손민경_프론트엔드_포트폴리오.pdf'
r=PdfReader(path)
html=(root/'source/index.html').read_text(encoding='utf-8')
ids=re.findall(r'<article class="page [^"]*" id="([^"]+)"',html)
expected=len(ids)
texts=[p.extract_text() or '' for p in r.pages]
text='\n'.join(texts)
assert len(r.pages)==expected
assert all(len(t)>100 for t in texts)
assert '복잡한정보를명확한화면으로정리하고' in re.sub(r'\s+','',text)
for forbidden in ['이서현','한서준','FORME','CINEMAP','ORDERLY','CINESHELF','구현근거','자료 필요','추후 작성','C:\\Project','C:/Project','안녕하세요','Portfolio']:
    assert forbidden not in text, forbidden
destinations=r.named_destinations
links=[]
for i,p in enumerate(r.pages,1):
    assert abs(float(p.mediabox.width)-595.28)<1 and abs(float(p.mediabox.height)-841.89)<1
    assert re.search(rf'{i:02}\s*/\s*{expected:02}',texts[i-1]),f'Footer {i}'
    for ann in p.get('/Annots',[]):
        a=ann.get_object()
        if a.get('/Subtype')!='/Link':continue
        if '/Dest' in a:
            dest=a['/Dest'];assert dest in destinations, dest
            target=r.get_destination_page_number(destinations[dest])+1
            links.append({'page':i,'destination':str(dest),'targetPage':target})
        elif '/A' in a:
            action=a['/A'];uri=str(action.get('/URI',''))
            assert uri in ['https://github.com/2024136008-dotcom','mailto:sopmin136008@gmail.com'],uri
            links.append({'page':i,'uri':uri})
for anchor in ['fluento','simus','hobbist']:
    assert r.get_destination_page_number(destinations['/'+anchor])==ids.index(anchor)
fonts={}
for p in r.pages:
    for f in p['/Resources'].get('/Font',{}).values():
        f=f.get_object()
        for descendant in f.get('/DescendantFonts',[f]):
            d=descendant.get_object();descriptor=d.get('/FontDescriptor')
            if descriptor:
                descriptor=descriptor.get_object()
                embedded=any(k in descriptor for k in ['/FontFile','/FontFile2','/FontFile3'])
                fonts[str(d.get('/BaseFont'))]=embedded
assert fonts and all(fonts.values()),fonts
report={'pages':len(r.pages),'bytes':path.stat().st_size,'sizeMB':round(path.stat().st_size/1_000_000,2),'textCharacters':len(text),'textSearchable':True,'a4Portrait':True,'footersValid':True,'forbiddenExampleContentFound':False,'embeddedFonts':fonts,'links':links,'internalDestinationsValid':True}
(root/'pdf-check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({k:v for k,v in report.items() if k not in ['links','embeddedFonts']},ensure_ascii=False))
