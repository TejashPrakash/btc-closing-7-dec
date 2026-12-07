import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function readEntry(): string {
  const readmePath = path.join(__dirname, 'README.md');
  const content = fs.readFileSync(readmePath, 'utf-8');
  const lines = content.split('\n');
  const entryLine = lines.find(line => line.startsWith('$')) || '';
  if (!entryLine.trim()) {
    console.error('Error: README.md holds no price line.');
    process.exit(1);
  }
  return entryLine.trim();
}

function main() {
  const entry = readEntry();
  console.log(entry);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    fs.copyFileSync(path.join(__dirname, 'README.md'), path.join(outputDir, 'README.md'));
    fs.copyFileSync(path.join(__dirname, 'LICENSE'), path.join(outputDir, 'LICENSE'));
    
    const dossier = { entryText: entry };
    fs.writeFileSync(path.join(outputDir, 'dossier.json'), JSON.stringify(dossier, null, 2), 'utf-8');
  }
}

main();
