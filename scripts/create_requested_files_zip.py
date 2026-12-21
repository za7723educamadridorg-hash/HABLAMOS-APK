import os
import zipfile

rootDir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
downloadsDir = os.path.join(rootDir, 'public', 'downloads')
distDownloadsDir = os.path.join(rootDir, 'dist', 'downloads')

os.makedirs(downloadsDir, exist_ok=True)
os.makedirs(distDownloadsDir, exist_ok=True)

zip_filename = 'hablamos-requested-files.zip'
main_zip = os.path.join(downloadsDir, zip_filename)

if os.path.exists(main_zip):
    os.remove(main_zip)

print(f"Creating requested files ZIP at {main_zip}...")

with zipfile.ZipFile(main_zip, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zipf:
    # 1. Dist assets (JS / CSS)
    distAssetsDir = os.path.join(rootDir, 'dist', 'assets')
    if os.path.exists(distAssetsDir):
        for root, dirs, files in os.walk(distAssetsDir):
            for file in files:
                full_path = os.path.join(root, file)
                rel_path = os.path.relpath(full_path, os.path.join(rootDir, 'dist'))
                zipf.write(full_path, rel_path)

    # 2. Specific requested public images / assets
    publicDir = os.path.join(rootDir, 'public')
    requested_assets = [
        'academy-emblem.jpg',
        'apple-touch-icon.png',
        'favicon.png',
        'icon.svg',
        'pwa-192x192.png',
        'pwa-512x512.png',
        'pwa-maskable-512x512.png',
        'splash-luxury.jpg'
    ]
    for asset in requested_assets:
        asset_path = os.path.join(publicDir, asset)
        if os.path.exists(asset_path):
            zipf.write(asset_path, asset)

    # 3. Android java and res folders
    androidMainDir = os.path.join(rootDir, 'android', 'app', 'src', 'main')
    if os.path.exists(androidMainDir):
        for root, dirs, files in os.walk(androidMainDir):
            # Skip build files if any
            for file in files:
                if file.endswith('.apk') or file.endswith('.idsig'):
                    continue
                full_path = os.path.join(root, file)
                rel_path = os.path.relpath(full_path, androidMainDir)
                zipf.write(full_path, os.path.join('android-main', rel_path))

size_mb = os.path.getsize(main_zip) / (1024 * 1024)
print(f"Created {main_zip}: {size_mb:.2f} MB")

import shutil
shutil.copy2(main_zip, os.path.join(distDownloadsDir, zip_filename))
print("Synced requested files ZIP to dist/downloads")
