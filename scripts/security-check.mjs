import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const TARGET_DIRS = ['src', 'public', 'tests', 'scripts'];
const ROOT_FILES = ['index.html', 'vercel.json', 'vite.config.js', 'tailwind.config.js', 'package.json', '.env.example'];
const TEXT_EXTS = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.css', '.html', '.json', '.svg', '.md']);

const findings = [];

function walkFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') continue;
      files.push(...walkFiles(full));
    } else if (TEXT_EXTS.has(path.extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

const filesToScan = [
  ...TARGET_DIRS.flatMap((dir) => walkFiles(path.join(ROOT, dir))),
  ...ROOT_FILES.map((file) => path.join(ROOT, file)).filter((file) => fs.existsSync(file)),
];

const SECRET_RULES = [
  { name: 'Private key block', pattern: /-----BEGIN\s+(?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: 'Stripe live key', pattern: /\bsk_live_[0-9a-zA-Z]{16,}/ },
  { name: 'GitHub PAT', pattern: /\bghp_[0-9a-zA-Z]{20,}/ },
  { name: 'Google API key', pattern: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { name: 'AWS access key', pattern: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'Hardcoded default credential', pattern: /\b(?:admin123|defaultPassword|defaultPin)\b/i },
  { name: 'Personal filesystem path', pattern: /(?:C:\\Users\\|\/Users\/|\/home\/)[A-Za-z0-9._-]+/ },
];

const CODE_SAFETY_RULES = [
  { name: 'Unsafe HTML sink (dangerouslySetInnerHTML)', pattern: /dangerouslySetInnerHTML/ },
  { name: 'Unsafe DOM sink (innerHTML/outerHTML)', pattern: /\.(?:innerHTML|outerHTML)\s*=/ },
  { name: 'Unsafe document.write', pattern: /\bdocument\.write\s*\(/ },
  { name: 'Dynamic code execution (eval/Function)', pattern: /\b(?:eval|new\s+Function)\s*\(/ },
  { name: 'Unbundled /src/assets/ string path', pattern: /['"`]\/src\/assets\// },
];

for (const filePath of filesToScan) {
  const relPath = path.relative(ROOT, filePath).replaceAll('\\', '/');
  const content = fs.readFileSync(filePath, 'utf8');
  const isSelf = relPath === 'scripts/security-check.mjs';

  if (!isSelf) {
    for (const rule of SECRET_RULES) {
      if (rule.pattern.test(content)) {
        findings.push(`${relPath}: ${rule.name}`);
      }
    }
  }

  if (!isSelf && (relPath.startsWith('src/') || relPath === 'index.html')) {
    for (const rule of CODE_SAFETY_RULES) {
      if (rule.pattern.test(content)) {
        findings.push(`${relPath}: ${rule.name}`);
      }
    }

    // Verify target="_blank" links include rel="noopener noreferrer"
    const anchorMatches = content.match(/<a\b[^>]*target=["']_blank["'][^>]*>/g) || [];
    for (const tag of anchorMatches) {
      if (!/rel=["'][^"']*noopener[^"']*noreferrer|rel=["'][^"']*noreferrer[^"']*noopener/.test(tag)) {
        findings.push(`${relPath}: target="_blank" link missing rel="noopener noreferrer"`);
      }
    }
  }
}

// Verify vercel.json security headers
const vercelPath = path.join(ROOT, 'vercel.json');
if (!fs.existsSync(vercelPath)) {
  findings.push('vercel.json: missing deployment configuration');
} else {
  const vercel = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
  const headersList = vercel.headers?.[0]?.headers || [];
  const headerKeys = new Set(headersList.map((h) => h.key));
  for (const required of ['Content-Security-Policy', 'X-Content-Type-Options', 'Referrer-Policy']) {
    if (!headerKeys.has(required)) {
      findings.push(`vercel.json: missing required security header "${required}"`);
    }
  }
}

// Verify no tracked .env or key files in Git index
if (fs.existsSync(path.join(ROOT, '.git'))) {
  try {
    const tracked = execFileSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8' })
      .split(/\r?\n/)
      .filter(Boolean);
    for (const file of tracked) {
      if (/^\.env(?!\.example$)/.test(path.basename(file)) || /\.(?:pem|key|sqlite3?|db)$/i.test(file)) {
        findings.push(`git index: forbidden sensitive file tracked (${file})`);
      }
    }
  } catch (err) {
    findings.push(`git ls-files check failed: ${err.message}`);
  }
}

if (findings.length > 0) {
  console.error('Security check failed with findings:');
  for (const item of findings) {
    console.error(`  - ${item}`);
  }
  process.exit(1);
}

console.log(`Security check passed (${filesToScan.length} files scanned, 0 findings).`);
