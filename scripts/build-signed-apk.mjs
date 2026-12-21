import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const ROOT_DIR = process.cwd();
const ANDROID_DIR = path.join(ROOT_DIR, 'android');
const APP_SRC = path.join(ANDROID_DIR, 'app', 'src', 'main');
const BUILD_DIR = path.join(ROOT_DIR, 'build-apk-tmp');
const PUBLIC_DOWNLOADS = path.join(ROOT_DIR, 'public', 'downloads');
const ANDROID_JAR = process.env.ANDROID_JAR || '';
const KEYSTORE = process.env.ANDROID_KEYSTORE_PATH || path.join(ANDROID_DIR, 'hablamos-release-key.jks');
const KEYSTORE_PASS = process.env.ANDROID_KEYSTORE_PASSWORD || '';
const KEY_ALIAS = process.env.ANDROID_KEY_ALIAS || 'hablamos';

console.log('=== Starting Signed Android Release APK Build ===');
console.log(`Package Name: com.hablamos.app`);

if (!ANDROID_JAR || !fs.existsSync(ANDROID_JAR)) {
  console.error('Missing ANDROID_JAR env var pointing to a valid Android SDK android.jar (e.g., platforms/android-34/android.jar).');
  process.exit(1);
}
if (!fs.existsSync(KEYSTORE)) {
  console.error(`Keystore not found at ${KEYSTORE}. Set ANDROID_KEYSTORE_PATH.`);
  process.exit(1);
}
if (!KEYSTORE_PASS) {
  console.error('Missing ANDROID_KEYSTORE_PASSWORD env var.');
  process.exit(1);
}

const mainActivityJava = path.join(APP_SRC, 'java', 'com', 'hablamos', 'app', 'MainActivity.java');
if (!fs.existsSync(mainActivityJava)) {
  console.error('MainActivity.java not found; this project uses Kotlin (MainActivity.kt). Build with Gradle (./gradlew assembleRelease) in an environment with JDK and Android SDK.');
  process.exit(1);
}

// 1. Prepare build directories
if (fs.existsSync(BUILD_DIR)) {
  fs.rmSync(BUILD_DIR, { recursive: true, force: true });
}
fs.mkdirSync(BUILD_DIR, { recursive: true });
fs.mkdirSync(path.join(BUILD_DIR, 'gen'), { recursive: true });
fs.mkdirSync(path.join(BUILD_DIR, 'bin'), { recursive: true });
if (!fs.existsSync(PUBLIC_DOWNLOADS)) {
  fs.mkdirSync(PUBLIC_DOWNLOADS, { recursive: true });
}

// 2. Step 1: Generate R.java with aapt
console.log('Step 1: Generating R.java with aapt...');
const aaptGenCmd = `aapt package -f -m -J "${path.join(BUILD_DIR, 'gen')}" -M "${path.join(APP_SRC, 'AndroidManifest.xml')}" -S "${path.join(APP_SRC, 'res')}" -I "${ANDROID_JAR}"`;
execSync(aaptGenCmd, { stdio: 'inherit' });

// 3. Step 2: Compile Java sources with javac
console.log('Step 2: Compiling Java sources with javac...');
const javaFiles = [
  path.join(BUILD_DIR, 'gen', 'com', 'hablamos', 'app', 'R.java'),
  mainActivityJava
];

const javacCmd = `javac -source 1.8 -target 1.8 -bootclasspath "${ANDROID_JAR}" -d "${path.join(BUILD_DIR, 'bin')}" -cp "${ANDROID_JAR}" "${javaFiles[0]}" "${javaFiles[1]}"`;
execSync(javacCmd, { stdio: 'inherit' });

// 4. Step 3: Convert bytecode to classes.dex with dalvik-exchange (dx)
console.log('Step 3: Translating bytecode to classes.dex...');
const dexOutput = path.join(BUILD_DIR, 'classes.dex');
const dxCmd = `dalvik-exchange --dex --output="${dexOutput}" "${path.join(BUILD_DIR, 'bin')}"`;
execSync(dxCmd, { stdio: 'inherit' });

// 5. Step 4: Package resources and assets into unaligned APK
console.log('Step 4: Packaging assets, resources and manifest into APK...');
const unalignedApk = path.join(BUILD_DIR, 'app-unaligned.apk');
const aaptPackageCmd = `aapt package -f -M "${path.join(APP_SRC, 'AndroidManifest.xml')}" -S "${path.join(APP_SRC, 'res')}" -A "${path.join(APP_SRC, 'assets')}" -I "${ANDROID_JAR}" -F "${unalignedApk}"`;
execSync(aaptPackageCmd, { stdio: 'inherit' });

// Add classes.dex into unaligned.apk
console.log('Step 5: Adding classes.dex to APK...');
execSync(`cd "${BUILD_DIR}" && aapt add "app-unaligned.apk" "classes.dex"`, { stdio: 'inherit' });

// 6. Step 6: 4-byte boundary alignment with zipalign
console.log('Step 6: Aligning APK with zipalign...');
const alignedApk = path.join(BUILD_DIR, 'app-aligned.apk');
execSync(`zipalign -f -p 4 "${unalignedApk}" "${alignedApk}"`, { stdio: 'inherit' });

// 7. Step 7: Sign APK with apksigner (v1, v2, v3 schemes)
console.log('Step 7: Signing release APK with apksigner using release keystore...');
const signedApk = path.join(PUBLIC_DOWNLOADS, 'hablamos-release.apk');
execSync(`apksigner sign --ks "${KEYSTORE}" --ks-pass pass:${KEYSTORE_PASS} --ks-key-alias ${KEY_ALIAS} --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true --out "${signedApk}" "${alignedApk}"`, { stdio: 'inherit' });

// 8. Step 8: Verify signature
console.log('Step 8: Verifying APK signature...');
execSync(`apksigner verify --verbose "${signedApk}"`, { stdio: 'inherit' });

// Create symlink alias names without multiplying disk space
const targetApks = [
  path.join(PUBLIC_DOWNLOADS, 'hablamos-espanol-A.5.0.apk'),
  path.join(PUBLIC_DOWNLOADS, 'hablamos.apk')
];
for (const t of targetApks) {
  if (fs.existsSync(t)) {
    fs.unlinkSync(t);
  }
  try {
    fs.symlinkSync('hablamos-release.apk', t);
    console.log(`Symlinked alias: ${path.basename(t)} -> hablamos-release.apk`);
  } catch {
    fs.copyFileSync(signedApk, t);
  }
}

// Also place in dist/downloads if dist exists using symlinks
const distDownloads = path.join(ROOT_DIR, 'dist', 'downloads');
if (fs.existsSync(distDownloads)) {
  const distRelease = path.join(distDownloads, 'hablamos-release.apk');
  if (fs.existsSync(distRelease)) fs.unlinkSync(distRelease);
  fs.copyFileSync(signedApk, distRelease);
  for (const name of ['hablamos-espanol-A.5.0.apk', 'hablamos.apk']) {
    const dest = path.join(distDownloads, name);
    if (fs.existsSync(dest)) fs.unlinkSync(dest);
    try {
      fs.symlinkSync('hablamos-release.apk', dest);
    } catch {
      fs.copyFileSync(distRelease, dest);
    }
  }
}

// 9. Inspect and compute stats
const stat = fs.statSync(signedApk);
const fileBuffer = fs.readFileSync(signedApk);
const sha256 = crypto.createHash('sha256').update(fileBuffer).digest('hex');

console.log('=== BUILD COMPLETED SUCCESSFULLY ===');
console.log(`APK Size: ${(stat.size / 1024 / 1024).toFixed(2)} MB (${stat.size} bytes)`);
console.log(`SHA-256: ${sha256}`);
console.log(`Path: ${signedApk}`);

// Update public/app-update-config.json
const configPath = path.join(ROOT_DIR, 'public', 'app-update-config.json');
if (fs.existsSync(configPath)) {
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  config.packageId = 'com.hablamos.app';
  config.apkUrl = '/downloads/hablamos-release.apk';
  config.downloadUrl = '/downloads/hablamos-release.apk';
  config.fileSize = stat.size;
  config.fileSizeFormatted = `${(stat.size / 1024 / 1024).toFixed(2)} MB`;
  config.sha256 = sha256;
  config.buildTime = Date.now();
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf8');
  console.log('Updated public/app-update-config.json with new APK metadata');
}

// Cleanup tmp dir
fs.rmSync(BUILD_DIR, { recursive: true, force: true });
