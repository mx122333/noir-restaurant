const fs = require('fs');
const path = require('path');
const root = __dirname;
let failures = 0;
let checked = 0;
for (const file of fs.readdirSync(root).filter((name) => name.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
    const target = match[1];
    if (/^(?:https?:|mailto:|tel:|data:)/i.test(target)) continue;
    checked++;
    const [pathname, fragment] = target.split('#');
    const destination = path.resolve(root, pathname || file);
    if (target === '#' || !fs.existsSync(destination)) { console.log(`${file}: missing ${target}`); failures++; continue; }
    if (fragment && destination.endsWith('.html')) {
      const dest = fs.readFileSync(destination, 'utf8');
      if (!dest.includes(`id="${fragment}"`) && !dest.includes(`id='${fragment}'`)) { console.log(`${file}: missing ${target}`); failures++; }
    }
  }
}
console.log(`Checked ${checked} local links and resources; errors: ${failures}`);
process.exitCode = failures ? 1 : 0;
