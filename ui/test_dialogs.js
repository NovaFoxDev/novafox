const fs = require('fs');
const dialogs = fs.readFileSync('ui/dialogs.js', 'utf8');
const menus = fs.readFileSync('ui/contextmenus.js', 'utf8');
['createDownloadsDialog', 'createExtensionsDialog', 'createAIDialog', 'createPermissionsDialog', 'createPasswordsDialog', 'createTranslateDialog', 'createWARPDialog', 'createAdblockDialog', 'createZoomDialog', 'createUpdateDialog', 'createAnswerDialog', 'createBetaInviteDialog', 'createAppLinkDialog'].forEach(f => { if (!dialogs.includes(f)) throw new Error(`Missing dialog: ${f}`); });
['createTabContextMenu', 'createPageContextMenu', 'createBookmarkContextMenu', 'createTileContextMenu', 'createBookmarkBarContextMenu'].forEach(f => { if (!menus.includes(f)) throw new Error(`Missing menu: ${f}`); });
console.log('PASS');
