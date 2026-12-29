// Test for Task 1: CSS tokens and HTML structure
const fs = require('fs');
const path = require('path');

console.log('Running Task 1 tests...');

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

const requiredTokens = [
  '--bg', '--bg-elevated', '--surface', '--surface-hover', '--border', '--border-strong',
  '--acc', '--acc-hover', '--acc-bg', '--text', '--text-muted', '--text-dim',
  '--ok', '--warn', '--err',
  '--r-xs', '--r-sm', '--r-md', '--r-lg', '--r-xl',
  '--dur-fast', '--dur-normal', '--dur-slow', '--ease', '--ease-spring',
  '--font', '--logo-font',
  '--space-xs', '--space-sm', '--space-md', '--space-lg', '--space-xl'
];

// Test 1: styles.css exists and contains all required tokens
const cssPath = path.join(__dirname, '..', 'ui', 'styles.css');
if (fs.existsSync(cssPath)) {
  const css = fs.readFileSync(cssPath, 'utf8');
  requiredTokens.forEach(t => {
    assert(css.includes(t), 'CSS token ' + t + ' present');
  });
} else {
  console.log('  FAIL: styles.css does not exist');
  failed += requiredTokens.length;
}

// Test 2: index.html exists and has correct structure
const htmlPath = path.join(__dirname, 'index.html');
if (fs.existsSync(htmlPath)) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  assert(html.includes('data-layout="two"'), 'HTML has data-layout="two"');
  assert(html.includes('id="app"'), 'HTML has id="app"');
  assert(html.includes('class="app"'), 'HTML has class="app"');
  assert(html.includes('id="nav"'), 'HTML has nav element');
  assert(html.includes('id="omni"'), 'HTML has omnibox element');
  assert(html.includes('id="tabs"'), 'HTML has tabs element');
  assert(html.includes('id="side"'), 'HTML has sidebar element');
  assert(html.includes('id="newtab"'), 'HTML has newtab element');
  assert(html.includes('id="sheet"'), 'HTML has settings sheet');
  assert(html.includes('id="ai"'), 'HTML has AI panel');
} else {
  console.log('  FAIL: index.html does not exist');
  failed += 8;
}

console.log('\nResults:', passed, 'passed,', failed, 'failed');
process.exit(failed > 0 ? 1 : 0);