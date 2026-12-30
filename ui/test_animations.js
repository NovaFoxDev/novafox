const fs = require('fs');
const css = fs.readFileSync('ui/styles.css', 'utf8');
['@keyframes pop', '@keyframes rise', '@keyframes fade', '@keyframes slide', '@keyframes slideOut', '@keyframes popOut', '@keyframes spin', '@keyframes pulse', '@media (prefers-reduced-motion:reduce)', ':focus-visible'].forEach(p => { if (!css.includes(p)) throw new Error(`Missing: ${p}`); });
console.log('PASS');
