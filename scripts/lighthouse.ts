/**
 * Lighthouse local sobre el build de producción.
 * Requiere Chrome/Chromium y el paquete lighthouse:
 *   npm i -D lighthouse && npm run build && npm run lighthouse
 * Sirve dist/ en un puerto local y audita home + una ficha.
 */
import { spawn } from 'node:child_process';

const port = 4322;
const server = spawn('npx', ['astro', 'preview', '--port', String(port)], { stdio: 'inherit' });
await new Promise((r) => setTimeout(r, 3500));
try {
  for (const path of ['/', '/pokemon/25/']) {
    const lh = spawn('npx', ['lighthouse', `http://localhost:${port}${path}`,
      '--only-categories=performance,accessibility,best-practices,seo',
      '--output=json', `--output-path=lighthouse${path.replaceAll('/', '-')}.json`,
      '--chrome-flags=--headless=new --no-sandbox'], { stdio: 'inherit' });
    await new Promise<void>((resolve, reject) => lh.on('close', (c) => (c ? reject(new Error(`lighthouse ${c}`)) : resolve())));
  }
} finally {
  server.kill();
}
