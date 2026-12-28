const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {inspectPackage, requireApproval} = require('../lib/qbe-delivery.cjs');

test('approved delivery rejects unlisted files and directories on reinspection', t => {
  const dir = fs.mkdtempSync(path.join(fs.realpathSync(require('node:os').tmpdir()), 'qbe-package-'));
  t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
  const files = {};
  for (const name of ['report.pdf','index.html']) {
    fs.writeFileSync(path.join(dir,name), name);
    files[name] = createHash('sha256').update(name).digest('hex');
  }
  fs.writeFileSync(path.join(dir,'receipt.json'), JSON.stringify({version:1, files}));
  const approved = inspectPackage(dir);
  const store = {getDeliveryApproval: (_, digest) => digest === approved};
  const publish = () => requireApproval(store, {}, dir);
  assert.equal(publish(), approved);
  for (const name of ['results.json','.private','screenshots']) {
    const entry = path.join(dir,name);
    if (name === 'screenshots') fs.mkdirSync(entry);
    else fs.writeFileSync(entry,'fixture');
    assert.throws(publish, /unexpected_delivery_entry/);
    fs.rmSync(entry,{recursive:true});
    assert.equal(publish(), approved);
  }
});
