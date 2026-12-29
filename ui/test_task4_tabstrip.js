// Test for Task 4: Tab Strip
const fs = require('fs');
const path = require('path');

console.log('Running Task 4 tests...');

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

const requiredFunctions = [
  'renderTabs', 'renderTab', 'onTabClick', 'onTabClose', 
  'onTabDragStart', 'onTabDragOver', 'onTabDragEnd', 
  'onNewTab', 'updateTabStrip'
];

const tabstripPath = path.join(__dirname, 'tabstrip.js');
if (fs.existsSync(tabstripPath)) {
  const js = fs.readFileSync(tabstripPath, 'utf8');
  requiredFunctions.forEach(f => {
    assert(js.includes(f), 'Function ' + f + ' present');
  });
} else {
  console.log('  FAIL: tabstrip.js does not exist');
  failed += requiredFunctions.length;
}

console.log('\nResults:', passed, 'passed,', failed, 'failed');
process.exit(failed > 0 ? 1 : 0);