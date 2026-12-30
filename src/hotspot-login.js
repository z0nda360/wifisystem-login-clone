/* Страница авторизации гостя: читает дизайн из localStorage
   (ключ ws-design-<id>, сохраняет конструктор на hotspot-edit.html)
   и применяет его. Сценарий авторизации — демо. */

(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var id = params.get("id") || "akmsspro_2";

  var DEFAULTS = {
    name: "МСС",
    bg: "",
    logo: "",
    logoSize: 72,
    corners: 10,
    frameOn: false,
    frameColor: "#ffffff",
    inputBg: "#6fa8dc",
    inputText: "#ffffff",
    btnBg: "#ffffff",
    btnText: "#1f3864",
    textColor: "#ffffff"
  };

  var state = {};
  for (var k in DEFAULTS) state[k] = DEFAULTS[k];

  try {
    var raw = localStorage.getItem("ws-design-" + id);
    if (raw) {
      var saved = JSON.parse(raw);
      for (var k2 in DEFAULTS) {
        if (saved[k2] !== undefined) state[k2] = saved[k2];
      }
    }
  } catch (e) { /* оставляем значения по умолчанию */ }

  var spot = document.getElementById("spot");
  var card = document.getElementById("spot-card");
  var logo = document.getElementById("spot-logo");
  var title = document.getElementById("spot-title");
  var consent = document.getElementById("spot-consent");
  var phone = document.getElementById("spot-phone");
  var code = document.getElementById("spot-code");
  var btn = document.getElementById("spot-btn");

  // Фон
  if (state.bg) {
    spot.style.backgroundImage = "url('" + state.bg + "')";
  }

  // Карточка: углы + рамка
  card.style.borderRadius = state.corners + "px";
  card.style.border = state.frameOn ? "3px solid " + state.frameColor : "3px solid transparent";

  // Логотип
  logo.style.width = state.logoSize + "px";
  logo.style.height = state.logoSize + "px";
  logo.style.fontSize = Math.round(state.logoSize * 0.42) + "px";
  if (state.logo) {
    logo.innerHTML = "";
    var img = document.createElement("img");
    img.src = state.logo;
    img.alt = "Логотип";
    logo.appendChild(img);
  } else {
    logo.textContent = "М";
  }

  // Текст
  title.style.color = state.textColor;
  consent.style.color = state.textColor;

  // Поле ввода
  phone.style.background = state.inputBg;
  phone.style.color = state.inputText;
  code.style.background = state.inputBg;
  code.style.color = state.inputText;

  // Кнопка
  btn.style.background = state.btnBg;
  btn.style.color = state.btnText;

  /* Демо-сценарий авторизации */

  function toast(text, ms) {
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, ms || 2600);
  }

  function digits(s) { return String(s).replace(/\D/g, ""); }

  function maskPhone(v) {
    var d = digits(v).replace(/^[78]/, "");
    if (!d) return "";
    var out = "+7 (" + d.slice(0, 3);
    if (d.length > 3) out += ") " + d.slice(3, 6);
    if (d.length > 6) out += "-" + d.slice(6, 8);
    if (d.length > 8) out += "-" + d.slice(8, 10);
    return out;
  }

  phone.addEventListener("input", function () {
    var m = maskPhone(phone.value);
    phone.value = m;
    btn.disabled = digits(m).length < 10;
  });

  btn.addEventListener("click", function () {
    if (code.hidden) {
      code.hidden = false;
      phone.readOnly = true;
      btn.disabled = true;
      btn.textContent = "Подключиться";
      code.focus();
    } else {
      toast("Демо: гость авторизован на хотспоте " + id);
      code.hidden = true;
      code.value = "";
      phone.readOnly = false;
      phone.value = "";
      btn.textContent = "Продолжить";
      btn.disabled = true;
    }
  });

  code.addEventListener("input", function () {
    btn.disabled = digits(code.value).length < 4;
  });
})();
