"""Optional: refresh PDF image copies from the website without editing originals.
Run from this directory using Python with Pillow installed. All crops are labelled
as enlargements in the document. No screenshot content is generated or retouched.
"""
from pathlib import Path
import json, hashlib, shutil
from PIL import Image, ImageOps

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
data = json.loads((HERE / 'site-data.json').read_text(encoding='utf-8'))
provenance = json.loads((REPO / 'docs/redesign/media-sources.json').read_text(encoding='utf-8'))
approved = {f['output']: f for f in provenance['files']}
paths = set()
def collect(v):
    if isinstance(v, dict):
        if isinstance(v.get('src'), str): paths.add(v['src'])
        for child in v.values(): collect(child)
    elif isinstance(v, list):
        for child in v: collect(child)
collect(data['projects'])
records = []
for path in sorted(paths):
    original = REPO / 'public' / path
    sha = hashlib.sha256(original.read_bytes()).hexdigest()
    if path.startswith(('images/fluento/', 'images/fluento-mobile/')):
        record = approved[path]
        assert record['approvedSource'] in ('user-capture', 'user-figma')
        assert record['sha256'] == sha, path
        if path.startswith('images/fluento/'):
            assert (REPO / 'img' / Path(path).name).read_bytes() == original.read_bytes()
    dest = HERE / 'assets' / Path(path).with_suffix('.jpg')
    dest.parent.mkdir(parents=True, exist_ok=True)
    im = Image.open(original).convert('RGB')
    im.thumbnail((2200, 2600), Image.Resampling.LANCZOS)
    im.save(dest, quality=94, subsampling=0, optimize=True)
    records.append({'image': path, 'sha256': sha, 'copy': str(dest.relative_to(HERE)).replace('\\','/'), 'size':list(im.size)})

# Coordinates refer to the unmodified website image pixels.
crops = {
    'fluento-mobile-chat-coaching': ('images/fluento-mobile/04-chat.png', (20, 218, 784, 356)),
    'fluento-mobile-friend-options': ('images/fluento-mobile/05-add-method.png', (24, 480, 780, 940)),
    'fluento-mobile-custom-fields': ('images/fluento-mobile/06-custom.png', (65, 1015, 740, 1515)),
    'fluento-pc-correction': ('images/fluento/04-live-correction.png', (25, 145, 1700, 310)),
    'fluento-pc-form': ('images/fluento/06-custom-friend.png', (860, 220, 2480, 1100)),
    'cover-fluento': ('images/fluento/04-live-correction.png', (0, 0, 2880, 880)),
    'cover-simus': ('images/simus-city-v003-december.webp', (0, 140, 1280, 540)),
    'simus-loading': ('images/simus-map/loading.jpg', (500, 285, 940, 605)),
    'simus-error': ('images/simus-map/result-error.jpg', (500, 265, 940, 630)),
}
(HERE / 'assets/crops').mkdir(exist_ok=True)
for key,(src,box) in crops.items():
    im = Image.open(REPO / 'public' / src).convert('RGB').crop(box)
    im.save(HERE / f'assets/crops/{key}.jpg', quality=95, subsampling=0, optimize=True)
    records.append({'crop':key,'original':src,'box':box})

fontdir = HERE / 'assets/fonts'
fontdir.mkdir(exist_ok=True)
for weight in ('Regular','Bold'):
    shutil.copyfile(REPO / f'.reference/figma-mobile/fonts/Pretendard-{weight}.ttf', fontdir / f'Pretendard-{weight}.ttf')
license_path = REPO / '.reference/figma-tools/node_modules/pretendard/dist/LICENSE.txt'
if license_path.exists():
    shutil.copyfile(license_path, fontdir / 'LICENSE.txt')
(HERE / 'asset-manifest.json').write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'Prepared {len(paths)} original-derived images and {len(crops)} labelled crops.')
