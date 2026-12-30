const fs = require('fs');
const js = fs.readFileSync('ui/shortcuts.js', 'utf8');
['setupShortcuts', 'handleKeydown', 'getShortcutLabel', 'showShortcutsHelp', 'DEFAULT_SHORTCUTS'].forEach(f => { if (!js.includes(f)) throw new Error(`Missing: ${f}`); });
console.log('PASS');
