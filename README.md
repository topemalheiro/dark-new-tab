# Dark New Tab

A tiny Edge/Chrome extension: the new tab page is **solid black** and instantly
redirects to a URL you choose (default: Google). No white flash in a dark room,
especially when paired with Dark Reader.

## Install (Edge)
1. Go to `edge://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and pick this folder.
3. Disable any other "new tab" extension (only one can own the new tab page).

Change the URL from the extension's options (right-click the icon → Extension options).

## Also kill the flash before the page loads (Linux)
Edge paints its own light background first. Make the browser itself dark:
`echo '--force-dark-mode' > ~/.config/microsoft-edge-stable-flags.conf`, then restart Edge
(or set Settings → Appearance → Default theme → Dark).
