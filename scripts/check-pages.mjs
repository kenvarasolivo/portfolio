import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { translations } from '../src/i18n.js';
import { projectLatestOrder } from '../src/project-dates.js';

const files = ['index.html', 'projects.html', 'about.html', 'show-up.html', 'questime.html', 'chattrolley.html', 'fh-chatbot.html', 'automated-grading.html', 'alur-sekolah.html', 'tuned.html', 'holo.html', 'chronos.html', 'almanac.html', 'fluen.html'];
const issues = [];
for (const file of files) {
  const html = await readFile(file, 'utf8');
  if (file === 'projects.html') {
    const filters = new Set([...html.matchAll(/data-filter="([^"]+)"/g)].map(match => match[1]));
    filters.delete('all');
    const projects = new Set();
    for (const [, group, body] of html.matchAll(/data-group="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)) {
      if (!filters.delete(group)) issues.push(`Duplicate or unfilterable category: ${group}`);
      for (const [card, id] of body.matchAll(/<article\b[^>]*data-project="([^"]+)"[^>]*>/g)) {
        if (!card.includes(`data-category="${group}"`)) issues.push(`Wrong category for ${id}`);
        if (projects.has(id)) issues.push(`Duplicate project: ${id}`);
        projects.add(id);
      }
    }
    for (const group of filters) issues.push(`Missing category: ${group}`);
    for (const id of projectLatestOrder) if (!projects.has(id)) issues.push(`Missing project: ${id}`);
  }
  if (html.includes('src="/page-ready.js"') &&
      (!html.includes('class="page-loader"') || !html.includes('class="page-loader-line"'))) {
    issues.push(`${file}: page-ready.js requires the shared loading curtain and progress line`);
  }
  for (const [article] of html.matchAll(/<article\b[^>]*data-project="[^"]+"[\s\S]*?<\/article>/g)) {
    if (!/<h3\b/.test(article)) issues.push(`${file}: project card missing a title`);
  }
  for (const [, key] of html.matchAll(/data-i18n="([^"]+)"/g)) {
    if (!translations[key]?.en || !translations[key]?.de) issues.push(`${file}: missing translation ${key}`);
  }
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|\/)/.test(href)) continue;
    const relative = href.split('#')[0];
    const local = relative ? path.resolve(relative.startsWith('images/') || relative.endsWith('.pdf') ? 'public' : path.dirname(file), relative) : path.resolve(file);
    try {
      await access(local);
      const fragment = href.split('#')[1];
      if (fragment && local.endsWith('.html')) {
        const target = relative ? await readFile(local, 'utf8') : html;
        const ids = [...target.matchAll(/id="([^"]+)"/g)].map(match => match[1]);
        if (!ids.includes(fragment)) issues.push(`${file}: missing anchor ${href}`);
      }
    } catch { issues.push(`${file}: missing local link ${href}`); }
  }
}
if (issues.length) {
  process.stderr.write(issues.join('\n') + '\n');
  process.exitCode = 1;
} else {
  process.stdout.write(`${files.length} pages: translation keys and local links OK\n`);
}
