import fs from 'fs';
import path from 'path';

const now = Date.now();
const dateStr = new Date().toISOString();

// Read current package.json
let version = '2027.3.0';
try {
  const pkg = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
  if (pkg.version && pkg.version !== '0.0.0') {
    version = '2027.3.0';
  }
} catch (e) {
  console.warn('Could not read package.json version:', e);
}

const versionData = {
  version: '2027.3.0',
  displayVersion: 'ES_HABLAMOS 2027',
  appYear: '2027',
  buildTime: now,
  buildDate: dateStr,
  name: 'ES_HABLAMOS 2027',
  changes: {
    ar: 'إصدار ES_HABLAMOS 2027.3.0: إطلاق 4 باقات تعليمية مجانية جديدة (80 درساً متكاملاً A1–C2): إسبانية الشارع، الإسبانية المهنية، الفهم السماعي بلهجات متعددة، والكتابة المثالية مع التصحيح الذكي.',
    es: 'Versión ES_HABLAMOS 2027.3.0: Lanzamiento de 4 nuevos paquetes educativos gratuitos (80 lecciones A1–C2): Español de la Calle, Español Profesional, Comprensión Auditiva y Escritura Perfecta.'
  }
};

// Write to public/version.json
try {
  fs.writeFileSync('./public/version.json', JSON.stringify(versionData, null, 2));
  console.log(`[Version Generator] Successfully generated public/version.json: v${version} (${now})`);
} catch (err) {
  console.error('[Version Generator] Failed to write public/version.json:', err);
}

// If dist exists, also copy to dist/version.json
try {
  if (fs.existsSync('./dist')) {
    fs.writeFileSync('./dist/version.json', JSON.stringify(versionData, null, 2));
    console.log(`[Version Generator] Successfully updated dist/version.json`);
  }
} catch (err) {
  console.error('[Version Generator] Failed to write dist/version.json:', err);
}
