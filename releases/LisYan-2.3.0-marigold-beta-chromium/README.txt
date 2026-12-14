LisYan Marigold 2.3.0 (marigold-beta)

Chrome / Edge / Brave / Opera
1. Unzip this folder somewhere permanent.
2. Open chrome://extensions (or edge://extensions).
3. Turn on Developer mode.
4. Click "Load unpacked" and select this folder.
5. Open a new tab. LisYan is now your start page.
Firefox
1. Open about:debugging#/runtime/this-firefox
2. Click "Load Temporary Add-on" and pick manifest.json from this folder.
3. Open a new tab. LisYan is now your start page.
Note: Firefox removes temporary add-ons when it closes. A signed build is needed for a permanent install.

Android: Chrome for Android does not support extensions at all. Use Kiwi Browser
(chrome://extensions works there) or Firefox for Android.

Files:
  manifest.json   extension description
  index.html      the whole launcher, single file, works offline
  lisyan-state.json  your current settings, widgets, bookmarks, history
  boot.js         restores packaged settings before the app starts
  app.js          the whole launcher
  favicon-theme.js  content script (already registered in the manifest): repaints the
                   favicons of every site you visit with your Material palette

Your settings live in this browser profile only. Nothing is uploaded.
To update the launcher, rebuild it and replace index.html — settings survive.