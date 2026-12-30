'use strict';
// Compatibility wrappers for existing dialog modules (app.js owns wiring/state).

function createDownloadsDialog(ax) { return (typeof createDownloads === 'function' ? createDownloads(ax) : null); }
function createExtensionsDialog() { return null; }
function createAIDialog(ax) { return null; }
function createPermissionsDialog(ax) { return (typeof createPermissions === 'function' ? createPermissions(ax) : null); }
function createPasswordsDialog(ax) { return (typeof createPasswords === 'function' ? createPasswords(ax) : null); }
function createTranslateDialog(ax) { return (typeof createTranslate === 'function' ? createTranslate(ax) : null); }
function createWARPDialog(ax) { return (typeof createWarp === 'function' ? createWarp(ax) : null); }
function createAdblockDialog(ax) { return (typeof createAdblock === 'function' ? createAdblock(ax) : null); }
function createZoomDialog(ax) { return (typeof createZoom === 'function' ? createZoom(ax) : null); }
function createUpdateDialog(ax) { return (typeof createUpdate === 'function' ? createUpdate(ax) : null); }
function createAnswerDialog(ax) { return (typeof createAnswers === 'function' ? createAnswers(ax) : null); }
function createBetaInviteDialog(ax) { return (typeof createBetaInvite === 'function' ? createBetaInvite(ax) : null); }
function createAppLinkDialog(ax) { return (typeof createAppLink === 'function' ? createAppLink(ax) : null); }
