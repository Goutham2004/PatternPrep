// patternprep — IndexedDB storage layer
window.Storage = (() => {
  const DB_NAME = 'patternprep_db';
  const DB_VERSION = 1;
  let db = null;

  function open() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = e => {
        const d = e.target.result;
        if (!d.objectStoreNames.contains('user_problems'))
          d.createObjectStore('user_problems', { keyPath: 'id' });
        if (!d.objectStoreNames.contains('app_state'))
          d.createObjectStore('app_state', { keyPath: 'key' });
        if (!d.objectStoreNames.contains('custom_data'))
          d.createObjectStore('custom_data', { keyPath: 'id' });
      };
      req.onsuccess = e => { db = e.target.result; resolve(db); };
      req.onerror = e => reject(e.target.error);
    });
  }

  function tx(store, mode, fn) {
    return new Promise((resolve, reject) => {
      const t = db.transaction(store, mode);
      const s = t.objectStore(store);
      const req = fn(s);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function txAll(store) {
    return new Promise((resolve, reject) => {
      const t = db.transaction(store, 'readonly');
      const req = t.objectStore(store).getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function init() {
    await open();
  }

  // ── user problem data ──────────────────────────────────────────────────────

  function defaultUserProblem(id) {
    return { id, status: 'todo', revisit: false, notes: '', codeNotes: '', myCode: '', lastEdited: null };
  }

  async function getUserProblem(id) {
    const r = await tx('user_problems', 'readonly', s => s.get(id));
    return r || defaultUserProblem(id);
  }

  async function setUserProblem(id, patch) {
    const existing = await getUserProblem(id);
    const updated = Object.assign({}, existing, patch, { id, lastEdited: Date.now() });
    await tx('user_problems', 'readwrite', s => s.put(updated));
    return updated;
  }

  async function getAllUserProblems() {
    const rows = await txAll('user_problems');
    const map = {};
    for (const r of rows) map[r.id] = r;
    return map;
  }

  // ── app state ─────────────────────────────────────────────────────────────

  async function getAppState(key) {
    const r = await tx('app_state', 'readonly', s => s.get(key));
    return r ? r.value : undefined;
  }

  async function setAppState(key, value) {
    await tx('app_state', 'readwrite', s => s.put({ key, value }));
  }

  async function getAllAppState() {
    const rows = await txAll('app_state');
    const map = {};
    for (const r of rows) map[r.key] = r.value;
    return map;
  }

  // ── custom data ───────────────────────────────────────────────────────────

  async function getCustomData() {
    return txAll('custom_data');
  }

  async function putCustomItem(item) {
    await tx('custom_data', 'readwrite', s => s.put(item));
  }

  async function deleteCustomItem(id) {
    await tx('custom_data', 'readwrite', s => s.delete(id));
  }

  // ── backup ────────────────────────────────────────────────────────────────

  async function exportBackup() {
    const userProblems = await txAll('user_problems');
    const appState = await txAll('app_state');
    const customData = await txAll('custom_data');
    return {
      version: 1,
      exportDate: new Date().toISOString(),
      userProblems,
      appState,
      customData,
    };
  }

  async function importBackup(json) {
    if (!json || json.version !== 1) throw new Error('Invalid backup format');
    const stores = ['user_problems', 'app_state', 'custom_data'];
    const keys = ['userProblems', 'appState', 'customData'];
    for (let i = 0; i < stores.length; i++) {
      const storeName = stores[i];
      const rows = json[keys[i]] || [];
      await new Promise((resolve, reject) => {
        const t = db.transaction(storeName, 'readwrite');
        const s = t.objectStore(storeName);
        s.clear();
        t.oncomplete = resolve;
        t.onerror = () => reject(t.error);
        for (const row of rows) s.put(row);
      });
    }
  }

  return { init, getUserProblem, setUserProblem, getAllUserProblems, getAppState, setAppState, getAllAppState, getCustomData, putCustomItem, deleteCustomItem, exportBackup, importBackup, defaultUserProblem };
})();
