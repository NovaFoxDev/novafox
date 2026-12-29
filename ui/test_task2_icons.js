// Test for Task 2: Icon System
const fs = require('fs');
const path = require('path');

console.log('Running Task 2 tests...');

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

const requiredIcons = [
  'home', 'back', 'fwd', 'reload', 'plus', 'minus', 'x', 'lock', 'globe', 'search',
  'zoomIn', 'zoomOut', 'sparkles', 'spark', 'sliders', 'min', 'max', 'restore',
  'incognito', 'popout', 'clock', 'heart', 'star', 'translate', 'moon', 'cup',
  'palette', 'layout', 'cpu', 'database', 'monitor', 'keyboard', 'check', 'arrowR',
  'arrowL', 'download', 'chevrons', 'folder', 'up', 'down', 'copy', 'file', 'vol',
  'vol1', 'vol0', 'mute', 'undo', 'play', 'pause', 'next', 'prev', 'pip', 'fold',
  'unfold', 'grp', 'ungrp', 'split', 'splitNew', 'swap', 'unsplit', 'net', 'shield',
  'mic', 'camera', 'pin', 'chat', 'bell', 'clipboard', 'midi', 'font', 'windows',
  'clip', 'trash', 'puzzle', 'tack', 'untack', 'pen', 'compose', 'key', 'eye',
  'eyeOff', 'layers', 'panel', 'panelFree', 'tack', 'untack'
];

// Test 1: icons.js exists and contains all required icons
const iconsPath = path.join(__dirname, 'icons.js');
if (fs.existsSync(iconsPath)) {
  const js = fs.readFileSync(iconsPath, 'utf8');
  requiredIcons.forEach(i => {
    // JavaScript object properties can be unquoted identifiers
    assert(js.includes(i + ':'), 'Icon ' + i + ' present');
  });
  
  // Test helper functions exist
  assert(js.includes('function icon('), 'icon() helper exists');
  assert(js.includes('function logoSvg('), 'logoSvg() function exists');
  assert(js.includes('function capIcon('), 'capIcon() function exists');
} else {
  console.log('  FAIL: icons.js does not exist');
  failed += requiredIcons.length + 3;
}

console.log('\nResults:', passed, 'passed,', failed, 'failed');
process.exit(failed > 0 ? 1 : 0);