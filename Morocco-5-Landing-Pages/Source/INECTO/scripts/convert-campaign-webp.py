"""Convert imagegen masters to optimized WebP; no generative edits here."""
import json
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
manifest = json.loads((root / 'design-references/generated-sources.json').read_text(encoding='utf-8'))
out = root / 'public/assets/generated'
out.mkdir(parents=True, exist_ok=True)
report = []
for item in manifest:
    source = Path(item['source'])
    with Image.open(source) as master:
        image = ImageOps.exif_transpose(master).convert('RGB')
        for suffix, max_width, quality in [('', 1536, 89), ('-small', 640, 84)]:
            width = min(image.width, max_width)
            size = (width, round(image.height * width / image.width))
            resized = image.resize(size, Image.Resampling.LANCZOS) if size != image.size else image
            target = out / f"{item['name']}{suffix}.webp"
            resized.save(target, 'WEBP', quality=quality, method=6)
            with Image.open(target) as check:
                assert check.format == 'WEBP'
                check.load()
            report.append({'file': target.name, 'width': size[0], 'height': size[1], 'bytes': target.stat().st_size})
(out / 'manifest.json').write_text(json.dumps(report, indent=2), encoding='utf-8')
print(json.dumps({'images':len(manifest),'webp_files':len(report),'total_bytes':sum(r['bytes'] for r in report)}))
