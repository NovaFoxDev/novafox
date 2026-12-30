// Test for Task 5A: Navbar + Omnibox
const fs = require('fs');
['renderNavbar', 'renderOmnibox', 'onOmniboxInput', 'onOmniboxFocus', 'onOmniboxBlur', 'onOmniboxKeydown', 'showSuggestions', 'hideSuggestions', 'updateSecurityIndicator', 'updateBookmarkStar'].forEach(f => {
  const nav = fs.existsSync('ui/navbar.js') ? fs.readFileSync('ui/navbar.js', 'utf8') : '';
  const omni = fs.existsSync('ui/omnibox.js') ? fs.readFileSync('ui/omnibox.js', 'utf8') : '';
  if (!nav.includes(f) && !omni.includes(f)) throw new Error(`Missing: ${f}`);
});
console.log('PASS');
