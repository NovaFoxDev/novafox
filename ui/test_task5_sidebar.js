const fs = require('fs');
const js = fs.readFileSync('ui/sidebar.js', 'utf8');
['renderSidebar', 'renderSection', 'toggleSidebar', 'onSectionClick', 'onCollapseToggle', 'updateSidebar'].forEach(f => { if (!js.includes(f)) throw new Error(`Missing: ${f}`); });
console.log('PASS');
