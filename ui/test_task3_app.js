// Test for Task 3: Core App State & IPC
const fs = require('fs');
const path = require('path');

console.log('Running Task 3 tests...');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log('  PASS:', message);
    passed++;
  } else {
    console.log('  FAIL:', message);
    failed++;
  }
}

const requiredExports = [
  'send', 'esc', 'clamp', 'parseUrl', 'activeTab', 'sideTab', 
  'speed', 'ms', 'place', 'fillIcons', 'favHtml', 'goHome', 
  'openSettings', 'applyAppearance', 'render', 'configure', 
  'onImported', 'onSystem'
];

const appPath = path.join(__dirname, 'app.js');
if (fs.existsSync(appPath)) {
  const js = fs.readFileSync(appPath, 'utf8');
  requiredExports.forEach(f => {
    assert(js.includes(f), 'Export ' + f + ' present in app.js');
  });
} else {
  console.log('  FAIL: app.js does not exist');
  failed += requiredExports.length;
}

// Test renderEmpty in newtab.js
const newtabPath = path.join(__dirname, 'newtab.js');
if (fs.existsSync(newtabPath)) {
  const js = fs.readFileSync(newtabPath, 'utf8');
  assert(js.includes('renderEmpty'), 'renderEmpty present in newtab.js');
} else {
  console.log('  FAIL: newtab.js does not exist');
  failed++;
}

console.log('\nResults:', passed, 'passed,', failed, 'failed');
process.exit(failed > 0 ? 1 : 0);