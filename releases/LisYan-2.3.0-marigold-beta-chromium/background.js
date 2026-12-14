// LisYan Marigold — service worker (MV3). Generated at package time.

  var SCRIPTS_KEY = "lisyan_userscripts";
  var THEME_KEY = "lisyan_favicon_theme";

  function matchPatternToRegExp(pattern) {
    var trimmed = String(pattern || "").trim();
    if (trimmed === "<all_urls>") return /^https?:\/\//;
    var source = "^", i = 0;
    while (i < trimmed.length) {
      var ch = trimmed[i];
      if (ch === "*") { source += ".*"; i += 1; }
      else { source += ch.replace(/[.*+?^${}()|[\]\\]/g, "\$&"); i += 1; }
    }
    try { return new RegExp(source + "$"); } catch (e) { return null; }
  }

  function scriptMatchesUrl(script, url) {
    if (!url || !/^https?:/i.test(url)) return false;
    var patterns = script.matches || [];
    for (var i = 0; i < patterns.length; i++) {
      var pattern = patterns[i];
      if (pattern.indexOf("*") >= 0) {
        var regex = matchPatternToRegExp(pattern);
        if (regex && regex.test(url)) return true;
      } else if (url.indexOf(pattern) >= 0) return true;
    }
    return false;
  }

  function getScripts() {
    return chrome.storage.local.get(SCRIPTS_KEY).then(function (data) {
      var value = data[SCRIPTS_KEY];
      return Array.isArray(value) ? value : [];
    }).catch(function () { return []; });
  }

  function isHttpTab(tab) {
    return tab && tab.id && tab.url && /^https?:/i.test(tab.url);
  }

  // Send the favicon repaint request to every open tab — this is what repaints ALREADY OPEN tabs.
  function repaintFaviconsInAllTabs() {
    chrome.tabs.query({}, function (tabs) {
      (tabs || []).forEach(function (tab) {
        if (!isHttpTab(tab)) return;
        chrome.tabs.sendMessage(tab.id, { type: "lisyan:repaint-favicon" }).catch(function () {});
      });
    });
  }

  function allTabs() {
    return chrome.tabs.query({}).then(function (tabs) { return tabs || []; });
  }

  // MV3 cannot execute a code string directly, so the script travels as an argument and the
  // serialised runner evaluates it inside the isolated world of the tab.
  function runner(code) {
    try {
      (new Function(code))();
    } catch (error) {
      console.error("[LisYan] userscript failed:", error);
    }
  }

  function injectIntoTab(tabId, script) {
    return chrome.scripting.executeScript({
      target: { tabId: tabId, allFrames: true },
      func: runner,
      args: [script.code],
      world: "ISOLATED",
      injectImmediately: script.runAt === "document_start",
    }).catch(function () {});
  }

  function injectScriptsIntoTab(tab) {
    if (!isHttpTab(tab)) return Promise.resolve();
    return getScripts().then(function (scripts) {
      var jobs = scripts.filter(function (s) { return s && s.enabled && s.code && scriptMatchesUrl(s, tab.url); });
      return Promise.all(jobs.map(function (s) { return injectIntoTab(tab.id, s); }));
    });
  }

  function injectScriptsIntoAllTabs() {
    return allTabs().then(function (tabs) {
      return Promise.all(tabs.map(injectScriptsIntoTab));
    }).then(repaintFaviconsInAllTabs);
  }

  chrome.tabs.onUpdated.addListener(function (tabId, info, tab) {
    if (info.status === "loading" && tab && tab.url) injectScriptsIntoTab(tab);
    if (info.status === "complete" && tab && tab.url) {
      chrome.tabs.sendMessage(tabId, { type: "lisyan:repaint-favicon" }).catch(function () {});
    }
  });

  chrome.storage.onChanged.addListener(function (changes, area) {
    if (area !== "local") return;
    if (changes[SCRIPTS_KEY]) injectScriptsIntoAllTabs();
    if (changes[THEME_KEY]) repaintFaviconsInAllTabs();
  });

  chrome.runtime.onInstalled.addListener(injectScriptsIntoAllTabs);
  chrome.runtime.onStartup.addListener(injectScriptsIntoAllTabs);
