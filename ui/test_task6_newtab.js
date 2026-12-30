const fs = require('fs');
const js = fs.readFileSync('ui/newtab.js', 'utf8');
['createNewtab', 'renderTiles', 'renderEmpty', 'makeTile', 'setTitle', 'openEditor', 'closeEditor', 'submitEditor', 'openMenu', 'closeMenu', 'runMenu', 'showUndo', 'focusSearch'].forEach(f => { if (!js.includes(f)) throw new Error(`Missing: ${f}`); });
console.log('PASS');
