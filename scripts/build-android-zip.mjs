import { execSync } from 'child_process';
import path from 'path';

console.log('Generating optimized Android ZIP packages...');
execSync('python3 scripts/create_android_zip.py', { stdio: 'inherit' });
