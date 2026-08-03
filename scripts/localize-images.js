/* Download remote catalog images into public/images/catalog and rewrite data paths.
 * Run manually with: node scripts/localize-images.js
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const root = path.resolve(__dirname, '..');
const sources = [
  { name: 'cocktails', file: path.join(root, 'src/data/cocktails.json') },
  { name: 'ingredients', file: path.join(root, 'src/data/ingredients.json') },
  { name: 'wines', file: path.join(root, 'src/data/wines.json') },
];
const outputRoot = path.join(root, 'public/images/catalog');
const concurrency = 6;

function extensionFor(url, contentType = '') {
  if (contentType.includes('webp') || /\.webp(?:\?|$)/i.test(url)) return 'webp';
  if (contentType.includes('png') || /\.png(?:\?|$)/i.test(url)) return 'png';
  return 'jpg';
}

function fetchImage(url, destination) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https:') ? https : http;
    const request = client.get(url, { headers: { 'User-Agent': 'Bartender asset localizer/1.0' } }, (response) => {
      if ([301, 302, 303, 307, 308].includes(response.statusCode) && response.headers.location) {
        response.resume();
        return fetchImage(new URL(response.headers.location, url).toString(), destination).then(resolve, reject);
      }
      if (response.statusCode !== 200) {
        response.resume();
        return reject(new Error(`HTTP ${response.statusCode}`));
      }
      const finalPath = destination.replace(/\.[^.]+$/, `.${extensionFor(url, response.headers['content-type'] || '')}`);
      const stream = fs.createWriteStream(finalPath);
      response.pipe(stream);
      stream.on('finish', () => stream.close(() => resolve(finalPath)));
      stream.on('error', reject);
    });
    request.setTimeout(20000, () => request.destroy(new Error('Timed out')));
    request.on('error', reject);
  });
}

async function pool(items, worker) {
  let cursor = 0;
  const runners = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (cursor < items.length) {
      const item = items[cursor++];
      await worker(item);
    }
  });
  await Promise.all(runners);
}

async function main() {
  for (const source of sources) {
    const entries = JSON.parse(fs.readFileSync(source.file, 'utf8'));
    const folder = path.join(outputRoot, source.name);
    fs.mkdirSync(folder, { recursive: true });
    const remote = entries.filter((entry) => /^https?:/.test(entry.image || ''));
    let complete = 0;
    const failures = [];

    await pool(remote, async (entry) => {
      const base = path.join(folder, entry.id);
      try {
        const existing = fs.readdirSync(folder).find((file) => file.startsWith(`${entry.id}.`));
        const target = existing ? path.join(folder, existing) : await fetchImage(entry.image, `${base}.jpg`);
        entry.image = `/images/catalog/${source.name}/${path.basename(target)}`;
        complete += 1;
        process.stdout.write(`\r${source.name}: ${complete}/${remote.length}`);
      } catch (error) {
        failures.push(`${entry.id}: ${error.message}`);
      }
    });

    fs.writeFileSync(source.file, `${JSON.stringify(entries, null, 2)}\n`);
    process.stdout.write(`\n${source.name}: localized ${complete}/${remote.length}\n`);
    if (failures.length) fs.writeFileSync(path.join(folder, 'download-failures.txt'), `${failures.join('\n')}\n`);
  }
}

main().catch((error) => { console.error(error); process.exit(1); });
