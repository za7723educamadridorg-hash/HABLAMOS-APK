import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const rootDir = path.join(__dirname, '..');
  const publicDir = path.join(rootDir, 'public');
  const emblemPath = path.join(rootDir, 'src', 'assets', 'images', 'royal_es_emblem_1789932203653.jpg');

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  if (fs.existsSync(emblemPath)) {
    execSync(`convert "${emblemPath}" -resize 512x512 "${path.join(publicDir, 'pwa-512x512.png')}"`);
    execSync(`convert "${emblemPath}" -resize 192x192 "${path.join(publicDir, 'pwa-192x192.png')}"`);
    execSync(`convert "${emblemPath}" -resize 512x512 "${path.join(publicDir, 'pwa-maskable-512x512.png')}"`);
    execSync(`convert "${emblemPath}" -resize 180x180 "${path.join(publicDir, 'apple-touch-icon.png')}"`);
    execSync(`convert "${emblemPath}" -resize 64x64 "${path.join(publicDir, 'favicon.png')}"`);
    fs.copyFileSync(emblemPath, path.join(publicDir, 'academy-emblem.jpg'));
    fs.copyFileSync(emblemPath, path.join(publicDir, 'app-logo.png'));
    console.log('Successfully generated royal emblem icons in public/');
  }
}

main().catch(console.error);

