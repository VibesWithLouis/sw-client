/**
 * Browser compatibility layer for the existing Electron/Vue client.
 *
 * Electron's preload script supplies these APIs in the desktop app. In a
 * normal browser we provide safe equivalents for storage and basic window
 * actions so the existing Vue stores can initialize without Electron.
 */
const isBrowser = typeof window !== 'undefined' && !window.process?.versions?.electron;

if (isBrowser) {
  if (!window.storage) {
    window.storage = {
      async setItem(key, value) {
        window.localStorage.setItem(key, value);
      },
      async getItem(key) {
        return window.localStorage.getItem(key);
      },
      async removeItem(key) {
        window.localStorage.removeItem(key);
      },
    };
  }

  if (!window.app) {
    const openExternal = (value) => {
      const url = new URL(value, window.location.href);
      if (!['http:', 'https:'].includes(url.protocol)) {
        throw new Error('Only HTTP and HTTPS links can be opened.');
      }
      window.open(url.href, '_blank', 'noopener,noreferrer');
    };

    window.app = {
      openUrl: openExternal,
      custom: (_session, url) => openExternal(url),
      smi: () => Promise.reject(new Error('The SMI desktop window is not available in browser mode yet.')),
      close: () => window.close(),
      minimize: () => {},
      maximize: () => {},
      register: (code) => {
        const target = new URL('/register', window.location.origin);
        if (code) target.searchParams.set('code', code);
        window.location.assign(target.href);
      },
      version: () => 'Browser',
      appPath: () => {},
    };
  }

  if (!window.rpc) {
    window.rpc = {
      setRPC: () => {},
    };
  }

  if (!window.updater) {
    window.updater = {
      getVersion: async () => 'browser',
      getBuild: async () => 'web',
      getPlatform: () => navigator.platform,
      getArch: () => 'web',
    };
  }
}
