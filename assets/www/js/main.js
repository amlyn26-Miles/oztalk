/* OzTalk boot */
(function () {
"use strict";
var G = window;

function dispatch(e) {
  var el = e.target.closest ? e.target.closest("[data-a]") : null;
  if (!el) {
    if (e.target.id === "overlay") App.closeSheet();
    return;
  }
  var a = el.getAttribute("data-a");
  var h = (Lesson.actions && Lesson.actions[a]) || App.actions[a] || (a === "micAllow" ? App.micAllow : null);
  if (!h) { console.warn("no action", a); return; }
  try { h(el, e); } catch (err) { console.error("action " + a + " failed", err); App.toast("出了点问题，请重试"); }
}

function boot() {
  Items.build();
  TTS.init();
  App.applyTheme();
  document.addEventListener("click", dispatch);
  document.addEventListener("input", function (e) { if (e.target.id === "vocabSearch") App.vocabSearch(e.target.value); });
  onNative("pause", function () { TTS.stop(); });
  onNative("resume", function () {
    App.applyTheme();
    if (!Lesson.active() && App.mode === "main" && !U.$("#overlay").classList.contains("show")) {
      var y = U.$("#view").scrollTop; App.render(); U.$("#view").scrollTop = y;
    }
  });
  onNative("theme", function () { App.applyTheme(); });
  if (G.matchMedia) { try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", App.applyTheme); } catch (e) {} }
  G.addEventListener("error", function (e) { console.error("uncaught", e.message); });
  // keyboard back (desktop testing)
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") App.onBack(); });
  App.scrollToCur = true;
  App.render();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
