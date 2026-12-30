'use strict';
// Compatibility wrappers for existing context menu modules.

function createTabContextMenu(ax) { return (typeof createTabMenu === 'function' ? createTabMenu(ax) : null); }
function createPageContextMenu() { return null; }
function createBookmarkContextMenu(ax) { return (typeof createBookmarks === 'function' ? createBookmarks(ax) : null); }
function createTileContextMenu() { return null; }
function createBookmarkBarContextMenu(ax) { return (typeof createBookmarks === 'function' ? createBookmarks(ax) : null); }
