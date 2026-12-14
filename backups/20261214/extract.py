"""Extract verified project files without overwriting a previous project."""
import hashlib, json, sys, zipfile
from pathlib import Path

dest = Path(sys.argv[2]).resolve()
verify = sys.argv[3:] == ['--verify-only']
if not verify:
    dest.mkdir(exist_ok=False)
with zipfile.ZipFile(sys.argv[1]) as archive:
    entries = json.loads(archive.read('file-map.json'))['files']
    if len(entries) != 3385:
        raise ValueError('Invalid file count')
    for item in entries:
        target = (dest / item['path']).resolve()
        if not target.is_relative_to(dest):
            raise ValueError('Unsafe path')
        data = archive.read('objects/' + item['sha256'])
        if len(data) != item['bytes'] or hashlib.sha256(data).hexdigest() != item['sha256']:
            raise ValueError('Damaged file ' + item['path'])
        if not verify:
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open('xb') as output:
                output.write(data)
print('Verified', len(entries), 'files.', 'No files extracted.' if verify else str(dest))
