const input = document.getElementById("url");
chrome.storage.sync.get({ url: "https://www.google.com/" }, ({ url }) => (input.value = url));
document.getElementById("save").onclick = () =>
  chrome.storage.sync.set({ url: input.value.trim() }, () => {
    document.getElementById("msg").textContent = "Saved";
  });
