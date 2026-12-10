const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("proposalStudioAI", Object.freeze({
  getState: () => ipcRenderer.invoke("proposal-studio:get-state"),
  signIn: (reconsent = false) => ipcRenderer.invoke("proposal-studio:sign-in", reconsent === true),
  disconnect: () => ipcRenderer.invoke("proposal-studio:disconnect"),
  generate: (prompt) => ipcRenderer.invoke("proposal-studio:generate", prompt),
  openUsage: () => ipcRenderer.invoke("proposal-studio:open-usage"),
  onState: (callback) => {
    if (typeof callback !== "function") return () => {};
    const listener = (_event, state) => callback(state);
    ipcRenderer.on("proposal-studio:state", listener);
    return () => ipcRenderer.removeListener("proposal-studio:state", listener);
  }
}));
