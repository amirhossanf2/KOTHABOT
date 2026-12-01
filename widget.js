/* Kothabot chat widget. Usage:
   <script src="https://www.kothabot.com/widget.js" data-shop="BUSINESS_ID" async></script> */
(function () {
  var s = document.currentScript;
  if (!s) return;
  var shop = s.getAttribute("data-shop");
  if (!shop || window.__kothabotLoaded) return;
  window.__kothabotLoaded = true;
  var color = s.getAttribute("data-color") || "#0f766e";
  var API = "https://www.kothabot.com/api/chat";
  var hist = [];
  var busy = false;

  var css = document.createElement("style");
  css.textContent =
    "#kb-b{position:fixed;right:18px;bottom:18px;width:56px;height:56px;border-radius:50%;border:0;background:" + color + ";color:#fff;font-size:26px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);z-index:2147483646}" +
    "#kb-w{position:fixed;right:18px;bottom:86px;width:340px;max-width:calc(100vw - 36px);height:460px;max-height:calc(100vh - 110px);background:#fff;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.28);display:none;flex-direction:column;overflow:hidden;font:14px/1.4 system-ui,sans-serif;z-index:2147483646}" +
    "#kb-w.o{display:flex}#kb-h{background:" + color + ";color:#fff;padding:12px 14px;font-weight:600}" +
    "#kb-m{flex:1;overflow:auto;padding:10px;background:#f5f7f8}" +
    ".kb-r{margin:6px 0;padding:8px 11px;border-radius:12px;max-width:85%;white-space:pre-wrap;word-wrap:break-word}" +
    ".kb-u{background:" + color + ";color:#fff;margin-left:auto}.kb-a{background:#fff;color:#222;border:1px solid #e3e6e8}" +
    "#kb-f{display:flex;border-top:1px solid #e3e6e8}#kb-i{flex:1;border:0;padding:12px;font:inherit;outline:0}" +
    "#kb-s{border:0;background:none;color:" + color + ";font-weight:700;padding:0 14px;cursor:pointer}" +
    "#kb-p{font-size:11px;text-align:center;color:#8a949b;padding:3px}";
  document.head.appendChild(css);

  var btn = document.createElement("button");
  btn.id = "kb-b"; btn.setAttribute("aria-label", "Chat"); btn.textContent = "💬";
  var box = document.createElement("div");
  box.id = "kb-w";
  box.innerHTML = '<div id="kb-h">Chat</div><div id="kb-m"></div><form id="kb-f"><input id="kb-i" maxlength="500" autocomplete="off" placeholder="Type your message..."><button id="kb-s" type="submit">Send</button></form><div id="kb-p">Powered by Kothabot</div>';
  document.body.appendChild(btn);
  document.body.appendChild(box);
  var m = box.querySelector("#kb-m"), inp = box.querySelector("#kb-i"), form = box.querySelector("#kb-f");

  function add(text, who) {
    var d = document.createElement("div");
    d.className = "kb-r " + (who === "u" ? "kb-u" : "kb-a");
    d.textContent = text;
    m.appendChild(d); m.scrollTop = m.scrollHeight;
    return d;
  }
  btn.onclick = function () {
    box.classList.toggle("o");
    if (box.classList.contains("o") && !m.children.length) add("Hi! / হ্যালো! / Hai! How can I help you?", "a");
    if (box.classList.contains("o")) inp.focus();
  };
  form.onsubmit = function (e) {
    e.preventDefault();
    var t = inp.value.trim();
    if (!t || busy) return;
    inp.value = ""; busy = true;
    add(t, "u"); hist.push({ role: "user", text: t });
    var wait = add("...", "a");
    fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ b: shop, messages: hist.slice(-8) }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        var reply = x.ok && x.j.reply ? x.j.reply : (x.j && x.j.error) || "Error. Try again.";
        wait.textContent = reply;
        if (x.ok) hist.push({ role: "bot", text: reply }); else hist.pop();
      })
      .catch(function () { wait.textContent = "Connection problem. Try again."; hist.pop(); })
      .then(function () { busy = false; m.scrollTop = m.scrollHeight; });
  };
})();
