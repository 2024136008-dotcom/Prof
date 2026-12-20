"""Create a contact sheet and viewer from rendered PDF page PNGs (Pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw
root=Path(__file__).resolve().parent.parent/'previews'
files=sorted(root.glob('page-*.png'))
for start in range(0,len(files),4):
    sheet=Image.new('RGB',(1240,1810),'#cbd5e1');draw=ImageDraw.Draw(sheet)
    for j,p in enumerate(files[start:start+4]):
        im=Image.open(p).convert('RGB');im.thumbnail((600,855))
        x=(j%2)*620+10;y=(j//2)*905+30
        sheet.paste(im,(x,y));draw.text((x,y-20),p.stem,fill='black')
    sheet.save(root/f'contact-sheet-{start//4+1}.jpg',quality=92)
items=''.join(f'<figure id="p{i}"><figcaption>{i:02} / {len(files):02}</figcaption><a href="{p.name}"><img src="{p.name}" alt="포트폴리오 PDF {i}쪽" loading="lazy"></a></figure>' for i,p in enumerate(files,1))
nav=''.join(f'<a href="#p{i}">{i:02}</a>' for i in range(1,len(files)+1))
(root/'index.html').write_text(f'''<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>손민경 PDF 미리보기</title><style>body{{margin:0;background:#dce1e8;color:#172536;font:16px sans-serif}}header{{padding:20px;position:sticky;top:0;background:#f6f8fc;z-index:1}}nav{{display:flex;gap:12px;flex-wrap:wrap;margin-top:12px}}a{{color:#244ed8}}main{{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;padding:24px;max-width:1500px;margin:auto}}figure{{margin:0;scroll-margin-top:150px}}figcaption{{margin-bottom:8px}}img{{width:100%;height:auto;display:block;box-shadow:0 3px 16px #17253620}}</style><header><strong>손민경 · 최종 PDF 17쪽 미리보기</strong><nav>{nav}</nav></header><main>{items}</main></html>''',encoding='utf-8')
print(f'Generated preview viewer and {((len(files)+3)//4)} contact sheets from {len(files)} rendered pages.')
