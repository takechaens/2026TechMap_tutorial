"""Apply the tutorial's presentation styles after DocC static export."""
from pathlib import Path
import argparse
import shutil
parser = argparse.ArgumentParser()
parser.add_argument('site', type=Path)
parser.add_argument('--base-path', default='')
args = parser.parse_args()
css_path = args.site / 'css' / 'tutorial-layout.css'
css_path.parent.mkdir(parents=True, exist_ok=True)
shutil.copyfile(Path(__file__).with_name('tutorial-layout.css'), css_path)
base = '/' + args.base_path.strip('/') if args.base_path.strip('/') else ''
link = f'<link id="tutorial-layout" rel="stylesheet" href="{base}/css/tutorial-layout.css">'
count = 0
for path in args.site.rglob('index.html'):
    html = path.read_text()
    if 'id="tutorial-layout"' not in html:
        path.write_text(html.replace('</head>', link + '</head>'))
        count += 1
print(f'Tutorial layout applied to {count} HTML entry points.')
