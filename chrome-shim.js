// Simple shim so the demo can run on a normal web page (no extension context).
(function(){
  if (window.chrome) return;
  const noop = ()=>{};
  const storageArea = {
    async get(key){ return (typeof key==='string') ? { [key]: undefined } : {}; },
    async set(obj){ return; }
  };
  window.chrome = {
    runtime: {
      lastError: null,
      onMessage: { addListener: noop }
    },
    storage: {
      local: storageArea,
      sync: storageArea,
      session: storageArea
    },
    tabs: {
      async query(){ return [{ id: 1, url: location.href, active: true }]; },
      sendMessage(){ /* ignore in demo */ }
    },
    scripting: {
      async executeScript(){ /* ignore in demo */ }
    }
  };
  console.info('[MedReg Demo] chrome.* shim activo (modo demo sin extensión).');
})();
