/** Keeps what this page has loaded, so it opens without network, see sw.js. Call it when the page has nothing else to do */
export const keepOffline = async () => {
  if (!import.meta.env.PROD || !navigator.serviceWorker || navigator.connection?.saveData) return;
  try {
    await navigator.serviceWorker.register('sw.js');
    const { active } = await navigator.serviceWorker.ready;
    active.postMessage(performance.getEntriesByType('resource').map((entry) => entry.name));
  } catch {
    // a private window: the site works without it
  }
};
