import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

function read(file) {
  return fs.readFileSync(path.resolve(ROOT, file), 'utf8');
}
function exists(file) {
  return fs.existsSync(path.resolve(ROOT, file));
}
function wordCount(text) {
  return text
    .replace(/[#*`_\[\]()~>-]/g, ' ')
    .replace(/https?:\/\/[^\s]+/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 0).length;
}

test('LICENSE exists with MIT license and correct copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes('MIT License'));
  assert.ok(
    license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE must contain the exact copyright line'
  );
});

test('idea.md has VERDICT: BUILD', () => {
  const idea = read('idea.md');
  assert.ok(idea.includes('Problem:'));
  assert.ok(idea.includes('Who:'));
  assert.ok(idea.includes('Today:'));
  assert.ok(idea.includes('Alternatives:'));
  assert.ok(idea.includes('Why this wins:'));
  assert.ok(idea.includes('VERDICT: BUILD'));
  assert.ok(!idea.includes('VERDICT: REJECT'));
});

test('README.md has a Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('## Usage'), 'README must have a Usage section');
  assert.ok(readme.includes('npm test'), 'Usage must include npm test command');
  const codeBlocks = readme.match(/```[\s\S]*?```/g) || [];
  assert.ok(codeBlocks.length >= 2, 'Usage section should contain copy-paste code blocks');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README must credit Asdale Dynamics, LLC');
});

test('docs contain 3+ real docs with 3000+ words total', () => {
  const docs = fs
    .readdirSync(path.resolve(ROOT, 'docs'))
    .filter((f) => f.endsWith('.md'))
    .sort();
  assert.ok(docs.length >= 3, `expected at least 3 docs, found ${docs.length}`);
  let total = 0;
  for (const doc of docs) {
    const wc = wordCount(read(`docs/${doc}`));
    assert.ok(wc > 300, `docs/${doc} should have more than 300 words, found ${wc}`);
    total += wc;
  }
  assert.ok(total >= 3000, `docs should total at least 3000 words, found ${total}`);
});

test('no stubs, TODOs, or placeholder markers in content files', () => {
  const files = [
    ...fs
      .readdirSync(path.resolve(ROOT, 'docs'))
      .filter((f) => f.endsWith('.md'))
      .map((f) => path.join('docs', f)),
    ...fs
      .readdirSync(path.resolve(ROOT, 'site'))
      .filter((f) => f.endsWith('.html'))
      .map((f) => path.join('site', f)),
    'README.md', 'LICENSE', 'idea.md',
  ];
  const markers = /TODO|FIXME|XXX|TBD|lorem ipsum|stub|placeholder/gi;
  for (const file of files) {
    const text = read(file);
    assert.ok(
      !markers.test(text),
      `${file} contains a stub/TODO/placeholder marker`
    );
  }
});

test('site contains HTML pages with working local links', () => {
  const pages = fs
    .readdirSync(path.resolve(ROOT, 'site'))
    .filter((f) => f.endsWith('.html'))
    .sort();
  assert.ok(pages.length >= 3, `expected at least 3 HTML pages, found ${pages.length}`);
  assert.ok(pages.includes('index.html'), 'site/index.html must exist');
  assert.ok(exists('site/style.css'), 'site/style.css must exist');

  const linkRe = /href="([^"]+)"/g;
  for (const page of pages) {
    const html = read(`site/${page}`);
    const baseDir = path.resolve(ROOT, 'site');
    let match;
    while ((match = linkRe.exec(html)) !== null) {
      const href = match[1];
      if (href.startsWith('http://') || href.startsWith('https://')) continue;
      if (href.startsWith('mailto:')) continue;
      const url = new URL(href, 'file://' + baseDir + '/');
      const target = path.resolve(baseDir, decodeURIComponent(url.pathname));
      assert.ok(
        fs.existsSync(target),
        `broken link in ${page}: ${href} -> ${target}`
      );
    }
  }
});

test('each HTML page credits Asdale Dynamics, LLC', () => {
  const pages = fs
    .readdirSync(path.resolve(ROOT, 'site'))
    .filter((f) => f.endsWith('.html'));
  for (const page of pages) {
    const html = read(`site/${page}`);
    assert.ok(
      html.includes('Asdale Dynamics, LLC'),
      `${page} must credit Asdale Dynamics, LLC`
    );
    assert.ok(
      html.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
      `${page} must contain the copyright line`
    );
  }
});

test('npm test entry point works', async () => {
  assert.ok(exists('package.json'), 'package.json must exist');
  const pkg = JSON.parse(read('package.json'));
  assert.strictEqual(pkg.scripts.test, 'node --test');
});
