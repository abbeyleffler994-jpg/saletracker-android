// Native Android Bridge for SaleTracker (Capacitor Filesystem + Share)
// Include this script in www/index.html after capacitor.js is injected automatically by Capacitor.

window.SaleTrackerNative = {
  isNative: function () {
    return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  },

  // Permanently save JSON/CSV backup to Android Documents folder
  saveBackupFile: async function (filename, content) {
    if (!this.isNative() || !window.Capacitor.Plugins || !window.Capacitor.Plugins.Filesystem) {
      return { ok: false, reason: 'not-native' };
    }
    try {
      const { Filesystem } = window.Capacitor.Plugins;
      const result = await Filesystem.writeFile({
        path: 'SaleTracker/' + filename,
        data: content,
        directory: 'DOCUMENTS',
        encoding: 'utf8',
        recursive: true
      });
      return { ok: true, uri: result.uri };
    } catch (err) {
      console.error('Native save failed:', err);
      return { ok: false, error: String(err) };
    }
  },

  // Share text/receipt via Android native share sheet (WhatsApp, etc.)
  shareText: async function (title, text) {
    if (!this.isNative() || !window.Capacitor.Plugins || !window.Capacitor.Plugins.Share) {
      return false;
    }
    try {
      const { Share } = window.Capacitor.Plugins;
      await Share.share({
        title: title || 'SaleTracker',
        text: text,
        dialogTitle: 'Share via'
      });
      return true;
    } catch (err) {
      console.error('Native share failed:', err);
      return false;
    }
  }
};
