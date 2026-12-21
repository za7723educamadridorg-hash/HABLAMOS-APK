import os
import zipfile

rootDir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sourceDir = os.path.join(rootDir, 'android')
downloadsDir = os.path.join(rootDir, 'public', 'downloads')
distDownloadsDir = os.path.join(rootDir, 'dist', 'downloads')

os.makedirs(downloadsDir, exist_ok=True)
os.makedirs(distDownloadsDir, exist_ok=True)

main_zip = os.path.join(downloadsDir, 'android-project.zip')
alias_names = ['hablamos-espanol-android-source-A.3.1.zip', 'hablamos-espanol-android-source-A.0.3.zip']

if os.path.exists(main_zip):
    os.remove(main_zip)

print(f"Archiving clean {sourceDir} to {main_zip}...")

with zipfile.ZipFile(main_zip, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zipf:
    for root, dirs, files in os.walk(sourceDir):
        for file in files:
            if file.endswith(('.apk', '.idsig', '.map', '.zip', '.jks', '.keystore')):
                continue
            full_path = os.path.join(root, file)
            rel_path = os.path.relpath(full_path, sourceDir)
            zipf.write(full_path, os.path.join('HablamosEspanol-Android', rel_path))

size_mb = os.path.getsize(main_zip) / (1024 * 1024)
print(f"Created {main_zip}: {size_mb:.2f} MB")

# Symlink aliases in public/downloads
for alias in alias_names:
    p = os.path.join(downloadsDir, alias)
    if os.path.exists(p) or os.path.islink(p):
        os.remove(p)
    os.symlink('android-project.zip', p)
    print(f"Symlinked {alias} -> android-project.zip")

# Sync to dist/downloads
dist_main_zip = os.path.join(distDownloadsDir, 'android-project.zip')
if os.path.exists(dist_main_zip) or os.path.islink(dist_main_zip):
    os.remove(dist_main_zip)
os.link(main_zip, dist_main_zip) if hasattr(os, 'link') else os.symlink(main_zip, dist_main_zip)

for alias in alias_names:
    dp = os.path.join(distDownloadsDir, alias)
    if os.path.exists(dp) or os.path.islink(dp):
        os.remove(dp)
    os.symlink('android-project.zip', dp)

print("All Android project ZIPs ready and optimized!")
