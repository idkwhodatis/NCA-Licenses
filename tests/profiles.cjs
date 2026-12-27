// Run from the repository root after generating all profiles. No npm packages.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const read = path => fs.readFileSync(path, 'utf8');
global.window = {location: {protocol: 'https:', hostname: 'localhost'}};
global.fetch = async url => {
  assert.ok(url.startsWith('../'));
  return {ok: true, text: async () => read(url.slice(3))};
};
require('../docs/data/licenses.js');
const data = window.NCA.data;

async function check() {
  const expected = new Set(execFileSync('python3', ['generate.py', '--list'],
    {encoding: 'utf8'}).trim().split('\n'));
  assert.equal(expected.size, 21);
  const readme = read('README.md');
  for (const profile of ['Loose', 'Standard', 'Strict']) {
    for (const {id} of data.LICENSES) {
      const license = data.variant(id, profile);
      const path = profile + '/' + id;
      assert.ok(expected.delete(path));
      assert.equal(license.path, path);
      assert.ok(readme.includes('](' + path + ')'));
      assert.ok(data.getGithubRawUrl(path).endsWith('/master/' + path));
      const {text} = await data.fetchLicenseText(license);
      assert.equal(text, read(path));
      assert.equal(license.spdx, 'LicenseRef-' + id + '-' + profile + '-1.0');
      assert.ok(text.includes('SPDX-License-Identifier: ' + license.spdx));
      assert.ok(!text.includes(id + '-1.0'));
      assert.ok(text.includes('All current employees are excluded'));
      assert.equal(text.includes('(b) No Capture.'), profile !== 'Loose');
      assert.equal(text.includes('(g) User-directed processing.'), profile === 'Loose');
      assert.equal(text.includes('No licensee may process'), profile !== 'Loose');
      assert.equal(text.includes('ongoing financial support'), profile === 'Strict');
      const result = data.applyCopyright(text, license, '2026', 'Sample');
      assert.ok(result.replaced);
      assert.equal(result.text.replace(result.filledLine, license.copyright.exact), text);
      if (license.hasAppendices) {
        const base = id === 'AGPLNCA' ? 'AGPL' : 'GPL';
        assert.ok(result.text.includes(read('Sources/' + base + '-3.0.txt')));
        if (id === 'LGPLNCA') assert.ok(result.text.endsWith(read('Sources/LGPL-3.0.txt')));
      }
      if (id === 'MPLNCA') assert.ok(text.split('Exhibit A - Source')[1].includes(license.spdx.slice(11)));
    }
  }
  assert.equal(expected.size, 0);
  const files = fs.readdirSync('docs/i18n').filter(f => f.endsWith('.js') && f !== 'index.js');
  for (const f of files) require('../docs/i18n/' + f);
  for (const t of Object.values(window.NCA_LOCALES)) {
    assert.deepEqual(Object.keys(t.profiles), Object.keys(window.NCA_LOCALES.en.profiles));
  }
  console.log('Verified 21 license paths, profile clauses, placeholders, appendices and locale keys.');
}
check().catch(err => {console.error(err); process.exitCode = 1;});
