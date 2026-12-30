const fs = require('fs');
const js = fs.readFileSync('ui/settings.js', 'utf8');
const sections = ['helper','look','home','layout','search','translate','memory','passwords','data','proxy','extensions','security','system','keys'];
sections.forEach(s => { if (!js.includes(`id: '${s}'`)) throw new Error(`Missing section: ${s}`); });
console.log('PASS');
