import os
import zipfile
import shutil

rootDir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
downloadsDir = os.path.join(rootDir, 'public', 'downloads')
distDownloadsDir = os.path.join(rootDir, 'dist', 'downloads')

os.makedirs(downloadsDir, exist_ok=True)
os.makedirs(distDownloadsDir, exist_ok=True)

zip_filename = 'hablamos-complete-project.zip'
main_zip = os.path.join(downloadsDir, zip_filename)
dist_main_zip = os.path.join(distDownloadsDir, zip_filename)

if os.path.exists(main_zip):
    os.remove(main_zip)

# Exclude node_modules, .git, .ai-studio, temporary caches, and env files
exclude_dirs = {'node_modules', '.git', '.ai-studio', 'dev-dist'}
exclude_extensions = {'.apk', '.idsig', '.map', '.zip', '.jks', '.keystore'}
exclude_files = {'.env', '.env.local', '.env.production', zip_filename}

print(f"Creating complete project ZIP (including dist, public, src, scripts, android, .github, and configs) from {rootDir} to {main_zip}...")

with zipfile.ZipFile(main_zip, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zipf:
    for root, dirs, files in os.walk(rootDir):
        # Exclude specified directories (allow dist and .github)
        dirs[:] = [d for d in dirs if d not in exclude_dirs and not (d.startswith('.') and d != '.github')]
        
        for file in files:
            if file in exclude_files:
                continue
            if any(file.endswith(ext) for ext in exclude_extensions):
                continue
            
            full_path = os.path.join(root, file)
            rel_path = os.path.relpath(full_path, rootDir)
            zipf.write(full_path, rel_path)

    # Also ensure firestore.rules.txt exists as a copy of firestore.rules if firestore.rules exists
    rules_path = os.path.join(rootDir, 'firestore.rules')
    if os.path.exists(rules_path):
        zipf.write(rules_path, 'firestore.rules.txt')

size_mb = os.path.getsize(main_zip) / (1024 * 1024)
print(f"Created {main_zip}: {size_mb:.2f} MB")

shutil.copy2(main_zip, dist_main_zip)
print(f"Synced complete project ZIP to {dist_main_zip}")
