/* LisYan extension boot: restore packaged state, then mark first run. */
(function(){try{
var s={"settings":{"language":"auto","theme":"system","logo":"google","logoText":"LisYan","logoFont":"theme","logoStyle":"classic","logoColor":"colorful","logoAnimation":"rise","logoSubtitle":"none","logoSubtitleText":"","fontTheme":"m3","searchSuggestions":true,"colorSource":"mono","presetId":"ocean","customColor":"#6750a4","schemeVariant":"tonal","contrast":0,"wallpaperColors":[],"wallpaperColorIndex":0,"wallpaperTone":"unknown","wallpaperSource":"none","wallpaperUrl":"","wallpaperDim":35,"wallpaperBlur":0,"wallpaperGrayscale":false,"uiAnimation":"fluid","bookmarkShape":"circle","searchStyle":{"preset":"expressive","width":672,"height":64,"radius":32,"focusRadius":28,"focusScale":100,"fill":"filled","opacity":100,"blur":16,"borderWidth":0,"borderColor":"outline","shadow":"none","focusRing":"none","fontSize":18,"fontWeight":400,"align":"start","icon":"search","button":"filled","offsetTop":16,"placeholder":"","aiButton":true,"aiButtonSize":34,"aiButtonStyle":"accent","aiButtonIcon":"sparkles","aiButtonUrl":"https://www.google.com/search?q={q}&udm=50","aiMode":"toggle","aiDefaultOn":true},"textAnim":{"preset":"expressive","enabled":true,"enter":"rise","exit":"fall","enterDuration":320,"exitDuration":220,"stagger":18,"intensity":55,"easing":"spring","highlight":false,"pasteAnim":true,"selectParticles":true,"caret":"bar","caretSmooth":true,"caretBlink":"fade","typewriter":true,"typewriterSpeed":70},"widgets":[],"homeLayout":{"mode":"free","cell":32,"showGrid":"editing","guides":true},"launcherLayout":{"logo":{"custom":false,"x":0.5,"y":0.12,"width":340,"scale":100,"visible":true},"search":{"custom":false,"x":0.5,"y":0.28,"width":672,"scale":100,"visible":true},"buttons":{"custom":false,"x":0.5,"y":0.44,"width":672,"scale":100,"visible":true,"columns":6,"iconSize":56,"showAddButton":false},"addButton":{"custom":false,"x":0.5,"y":0.6,"width":220,"scale":100,"visible":false},"betterBar":{"custom":false,"x":0.5,"y":0.62,"width":672,"scale":100,"visible":false,"config":{"slots":[{"kind":"ai","label":""},{"kind":"incognito","label":""}],"height":56,"radius":28,"attach":true,"voice":true,"placeholder":"","aiOn":true}}},"appMenu":{"mode":"google","tab":"google","iconStyle":"themed","shape":"squircle","iconSize":40,"columns":4,"showLabels":true,"newTab":true,"picks":[],"tools":[]},"faviconTheme":{"mode":"themed","color":"#f5f5f7"}},"bookmarks":[],"history":[]};
var KEY_SETTINGS="lisyan_settings",KEY_BOOKMARKS="lisyan_bookmarks",KEY_HISTORY="lisyan_search_history";
if (!localStorage.getItem(KEY_SETTINGS)) localStorage.setItem(KEY_SETTINGS, JSON.stringify(s.settings));
if (!localStorage.getItem(KEY_BOOKMARKS)) localStorage.setItem(KEY_BOOKMARKS, JSON.stringify(s.bookmarks));
if (!localStorage.getItem(KEY_HISTORY)) localStorage.setItem(KEY_HISTORY, JSON.stringify(s.history));
}catch(e){}})();
// LisYan first-run bootstrap: opens the layout editor once on a fresh install.
try {
  const KEY = "lisyan_extension_boot";
  if (!localStorage.getItem(KEY)) {
    localStorage.setItem(KEY, String(Date.now()));
    document.documentElement.dataset.lisyanFirstRun = "1";
  }
} catch (error) {}

// Apply the last theme, palette and language before the first paint (no flash of wrong colours).
      try {
        var boot = JSON.parse(localStorage.getItem("lisyan_boot") || "null");
        if (boot) {
          var root = document.documentElement;
          if (boot.theme) root.dataset.theme = boot.theme;
          if (boot.fontTheme) root.dataset.fontTheme = boot.fontTheme;
          if (boot.lang) root.lang = boot.lang;
          if (boot.dir) root.dir = boot.dir;
          if (boot.vars) for (var name in boot.vars) root.style.setProperty(name, boot.vars[name]);
        } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
          // First visit: follow the system instead of flashing the dark default.
          document.documentElement.dataset.theme = "light";
        }
      } catch (error) {}
