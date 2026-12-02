// Redirect to the configured URL (default: Google). The page is already black,
// so there is no white flash while the redirect happens.
const DEFAULT_URL = "https://www.google.com/";
chrome.storage.sync.get({ url: DEFAULT_URL }, ({ url }) => {
  location.replace(url || DEFAULT_URL);
});
