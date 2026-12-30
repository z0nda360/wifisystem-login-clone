/* Демо: редактирование хотспота — скорость, вкладки, конструктор дизайна. */

(function () {
  "use strict";

  // Подставить id хотспота из ?id=
  var params = new URLSearchParams(window.location.search);
  var id = params.get("id") || "akmsspro_2";
  document.getElementById("head-id").textContent = id;
  document.getElementById("f-nas").value = id;

  function toast(text, ms) {
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, ms || 2600);
  }

  function $(sel) { return document.querySelector(sel); }
  function digits(s) { return String(s).replace(/\D/g, ""); }

  /* ---------- Вкладки ---------- */

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".ptabs__tab"));
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        t.classList.remove("ptabs__tab--active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("ptabs__tab--active");
      tab.setAttribute("aria-selected", "true");
      Array.prototype.slice.call(document.querySelectorAll(".ptabs__panel")).forEach(function (p) {
        p.hidden = p.id !== tab.getAttribute("data-panel");
      });
    });
  });

  /* ---------- Скорость ---------- */

  var range = document.getElementById("f-speed");
  var speedValue = document.getElementById("speed-value");

  function paintSpeed() {
    speedValue.textContent = range.value + " Мбит/с";
    // цвет: до 10 — синий, до 30 — жёлтый, выше — красный
    var v = Number(range.value);
    speedValue.style.color = v <= 10 ? "#40adf4" : v <= 30 ? "#e6a23c" : "#ff4961";
  }

  range.addEventListener("input", paintSpeed);
  paintSpeed();

  document.getElementById("speed-manual").addEventListener("click", function () {
    var input = document.createElement("input");
    input.type = "number";
    input.min = "1";
    input.max = "1000";
    input.value = range.value;
    input.className = "input speed__input";
    range.replaceWith(input);
    input.focus();
    input.addEventListener("input", function () {
      speedValue.textContent = input.value + " Мбит/с";
      range.value = input.value;
    });
  });

  document.getElementById("save-settings").addEventListener("click", function () {
    toast("Сохранено (демо): скорость " + range.value + " Мбит/с на клиента");
  });

  /* ---------- Конструктор дизайна ---------- */

  var previewBg = document.getElementById("preview-bg");
  var previewCard = document.getElementById("preview-card");
  var previewLogo = document.getElementById("preview-logo");
  var previewTitle = document.getElementById("preview-title");
  var previewConsent = document.getElementById("preview-consent");
  var previewBtn = document.getElementById("preview-btn");
  var previewPhone = document.getElementById("preview-phone");
  var previewCode = document.getElementById("preview-code");
  var previewDevice = document.getElementById("preview-device");

  var DEFAULTS = {
    name: "МСС",
    bg: "",            // "" = градиент по умолчанию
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
  function resetState() {
    for (var k in DEFAULTS) state[k] = DEFAULTS[k];
  }
  resetState();

  function applyDesign() {
    // Фон
    if (state.bg) {
      previewBg.style.backgroundImage = "url('" + state.bg + "')";
    } else {
      previewBg.style.backgroundImage = "linear-gradient(45deg,#6078ea,#17ead9)";
    }

    // Карточка: углы + рамка
    previewCard.style.borderRadius = state.corners + "px";
    previewCard.style.border = state.frameOn ? "3px solid " + state.frameColor : "3px solid transparent";

    // Логотип: размер + картинка или буква
    previewLogo.style.width = state.logoSize + "px";
    previewLogo.style.height = state.logoSize + "px";
    previewLogo.style.fontSize = Math.round(state.logoSize * 0.42) + "px";
    if (state.logo) {
      if (!previewLogo.querySelector("img")) previewLogo.innerHTML = "";
      var img = previewLogo.querySelector("img");
      if (!img) {
        img = document.createElement("img");
        img.alt = "Логотип";
        previewLogo.appendChild(img);
      }
      img.src = state.logo;
    } else {
      previewLogo.textContent = "М";
    }

    // Текст и согласие
    previewTitle.style.color = state.textColor;
    previewConsent.style.color = state.textColor;

    // Поле ввода
    previewPhone.style.background = state.inputBg;
    previewPhone.style.color = state.inputText;
    previewCode.style.background = state.inputBg;
    previewCode.style.color = state.inputText;

    // Кнопка
    previewBtn.style.background = state.btnBg;
    previewBtn.style.color = state.btnText;
  }

  /* Галерея фонов: SVG-градиенты (текст, без бинарных файлов) */

  var BG_THEMES = [
    ["coffee", "#604228", "#b48c64"], ["latte", "#c8a078", "#f5e6d2"],
    ["office", "#3c465a", "#8ca0be"], ["city", "#283755", "#7896c8"],
    ["beach", "#3caac8", "#faf0c8"], ["sunset", "#c8643c", "#fac878"],
    ["night", "#0f142d", "#3c508c"], ["forest", "#1e5032", "#78b46e"],
    ["violet", "#5a3c8c", "#b48cdc"], ["rose", "#aa466e", "#f0aabe"],
    ["steel", "#46505f", "#a0afc3"], ["sand", "#be9e6e", "#f5e6be"],
    ["ocean", "#145a8c", "#5ab4dc"], ["autumn", "#96501e", "#e6aa50"],
    ["mint", "#3ca08c", "#b4f0dc"], ["graphite", "#2d3037", "#6e737d"],
    ["amber", "#c88228", "#fad282"], ["lavender", "#786ebe", "#d2c8f0"],
    ["coral", "#dc6e5a", "#fabea0"], ["sky", "#5a96dc", "#c8e6fa"],
    ["terra", "#8c4632", "#dc966e"], ["olive", "#5a6437", "#aab478"],
    ["arctic", "#8cb4c8", "#ebf5fa"], ["wine", "#6e1e3c", "#c85a78"]
  ];

  function bgSvg(c1, c2) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/>' +
      '<stop offset="1" stop-color="' + c2 + '"/>' +
      "</linearGradient></defs>" +
      '<rect width="240" height="160" fill="url(#g)"/></svg>';
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  var gallery = document.getElementById("bg-gallery");

  BG_THEMES.forEach(function (theme) {
    var item = document.createElement("button");
    item.type = "button";
    item.className = "bg-gallery__item";
    item.setAttribute("aria-label", "Фон: " + theme[0]);
    item.innerHTML = '<img src="' + bgSvg(theme[1], theme[2]) + '" alt="Фон: ' + theme[0] + '" loading="lazy" />';
    item.addEventListener("click", function () {
      Array.prototype.slice.call(gallery.children).forEach(function (c) {
        c.classList.remove("bg-gallery__item--active");
      });
      this.classList.add("bg-gallery__item--active");
      state.bg = bgSvg(theme[1], theme[2]);
      applyDesign();
    });
    gallery.appendChild(item);
  });

  /* Ужимание изображений перед сохранением: полноэкранные скриншоты
     в несколько МБ не влезают в localStorage, поэтому фон ограничиваем
     1600 px, логотип — 400 px. Прозрачность лого (PNG) сохраняется. */

  function processImage(file, maxDim, keepFormat, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        var w = Math.max(1, Math.round(img.width * scale));
        var h = Math.max(1, Math.round(img.height * scale));
        var canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        var mime = keepFormat && file.type === "image/png" ? "image/png" : "image/jpeg";
        cb(canvas.toDataURL(mime, 0.85));
      };
      img.onerror = function () { cb(reader.result); };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  /* Фон: скрыть / сбросить / загрузить файл */

  var bgHidden = false;

  document.getElementById("c-bg-hide").addEventListener("click", function () {
    bgHidden = !bgHidden;
    if (bgHidden) {
      previewBg.style.backgroundImage = "none";
      previewBg.style.backgroundColor = "#e9edf5";
    } else {
      previewBg.style.backgroundColor = "";
      previewBg.style.backgroundImage = state.bg ? "url('" + state.bg + "')" : "linear-gradient(45deg,#6078ea,#17ead9)";
    }
    this.textContent = bgHidden ? "🚫" : "👁";
    this.title = bgHidden ? "Показать фон" : "Скрыть фон";
  });

  document.getElementById("c-bg-reset").addEventListener("click", function () {
    state.bg = "";
    bgHidden = false;
    document.getElementById("c-bg-hide").textContent = "👁";
    Array.prototype.slice.call(gallery.children).forEach(function (c) {
      c.classList.remove("bg-gallery__item--active");
    });
    applyDesign();
  });

  document.getElementById("c-bg-file").addEventListener("change", function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    toast("Фон загружен: " + file.name, 1800);
    processImage(file, 1600, false, function (dataUrl) {
      state.bg = dataUrl;
      bgHidden = false;
      document.getElementById("c-bg-hide").textContent = "👁";
      Array.prototype.slice.call(gallery.children).forEach(function (c) {
        c.classList.remove("bg-gallery__item--active");
      });
      applyDesign();
    });
  });

  /* Логотип: загрузить / удалить / размер */

  document.getElementById("c-logo-file").addEventListener("change", function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    toast("Логотип загружен: " + file.name, 1800);
    processImage(file, 400, true, function (dataUrl) {
      state.logo = dataUrl;
      applyDesign();
    });
  });

  document.getElementById("c-logo-del").addEventListener("click", function () {
    state.logo = "";
    document.getElementById("c-logo-file").value = "";
    applyDesign();
  });

  document.getElementById("c-logo-size").addEventListener("input", function (e) {
    state.logoSize = Number(e.target.value);
    applyDesign();
  });

  /* Углы карточки */

  document.getElementById("c-corners").addEventListener("input", function (e) {
    state.corners = Number(e.target.value);
    applyDesign();
  });

  /* Рамка */

  document.getElementById("c-frame-toggle").addEventListener("click", function () {
    state.frameOn = !state.frameOn;
    this.textContent = state.frameOn ? "👁" : "🚫";
    applyDesign();
  });

  document.getElementById("c-frame-color").addEventListener("input", function (e) {
    state.frameColor = e.target.value;
    state.frameOn = true;
    document.getElementById("c-frame-toggle").textContent = "👁";
    applyDesign();
  });

  /* Цвета: поле ввода, кнопка, текст */

  document.getElementById("c-in-bg").addEventListener("input", function (e) {
    state.inputBg = e.target.value;
    applyDesign();
  });

  document.getElementById("c-in-text").addEventListener("input", function (e) {
    state.inputText = e.target.value;
    applyDesign();
  });

  document.getElementById("c-btn-bg").addEventListener("input", function (e) {
    state.btnBg = e.target.value;
    applyDesign();
  });

  document.getElementById("c-btn-text").addEventListener("input", function (e) {
    state.btnText = e.target.value;
    applyDesign();
  });

  document.getElementById("c-text-color").addEventListener("input", function (e) {
    state.textColor = e.target.value;
    applyDesign();
  });

  /* Название и язык */

  document.getElementById("c-name").addEventListener("input", function (e) {
    document.querySelector(".sidebar__company").textContent = e.target.value ? "ООО \"" + e.target.value + "\"" : "ООО \"МСС\"";
  });

  document.getElementById("c-lang").addEventListener("change", function (e) {
    document.querySelector(".phone__foot span").textContent = e.target.value + " ▾";
  });

  /* Маска телефона + сценарий авторизации */

  function maskPhone(v) {
    var d = digits(v).replace(/^[78]/, "");
    if (!d) return "";
    var out = "+7 (";
    out += d.slice(0, 3);
    if (d.length > 3) out += ") " + d.slice(3, 6);
    if (d.length > 6) out += "-" + d.slice(6, 8);
    if (d.length > 8) out += "-" + d.slice(8, 10);
    return out;
  }

  previewPhone.addEventListener("input", function () {
    var m = maskPhone(previewPhone.value);
    previewPhone.value = m;
    previewBtn.disabled = digits(m).length < 10;
  });

  previewBtn.addEventListener("click", function () {
    if (previewCode.hidden) {
      // шаг 1: телефон введён → показать поле кода
      previewCode.hidden = false;
      previewPhone.readOnly = true;
      previewBtn.disabled = true;
      previewBtn.textContent = "Подключиться";
      previewCode.focus();
    } else {
      // шаг 2: код введён → гость авторизован, сбросить сценарий
      toast("Демо: гость авторизован на хотспоте " + id);
      previewCode.hidden = true;
      previewCode.value = "";
      previewPhone.readOnly = false;
      previewPhone.value = "";
      previewBtn.textContent = "Продолжить";
      previewBtn.disabled = true;
    }
  });

  previewCode.addEventListener("input", function () {
    previewBtn.disabled = digits(previewCode.value).length < 4;
  });

  /* Переключатель устройства */

  document.getElementById("dev-phone").addEventListener("click", function () {
    previewDevice.classList.remove("phone--desktop");
    this.classList.add("device-toggle__btn--active");
    document.getElementById("dev-desktop").classList.remove("device-toggle__btn--active");
  });

  document.getElementById("dev-desktop").addEventListener("click", function () {
    previewDevice.classList.add("phone--desktop");
    this.classList.add("device-toggle__btn--active");
    document.getElementById("dev-phone").classList.remove("device-toggle__btn--active");
  });

  /* Сброс / отмена / сохранение */

  function syncControls() {
    document.getElementById("c-name").value = state.name;
    document.getElementById("c-logo-size").value = state.logoSize;
    document.getElementById("c-corners").value = state.corners;
    document.getElementById("c-frame-color").value = state.frameColor;
    document.getElementById("c-in-bg").value = state.inputBg;
    document.getElementById("c-in-text").value = state.inputText;
    document.getElementById("c-btn-bg").value = state.btnBg;
    document.getElementById("c-btn-text").value = state.btnText;
    document.getElementById("c-text-color").value = state.textColor;
    document.getElementById("c-frame-toggle").textContent = state.frameOn ? "👁" : "🚫";
    document.getElementById("c-bg-hide").textContent = "👁";
    document.getElementById("c-logo-file").value = "";
    document.getElementById("c-bg-file").value = "";
    Array.prototype.slice.call(gallery.children).forEach(function (c) {
      c.classList.remove("bg-gallery__item--active");
    });
  }

  function resetDesign() {
    resetState();
    bgHidden = false;
    syncControls();
    applyDesign();
    // сбросить сценарий предпросмотра
    previewCode.hidden = true;
    previewCode.value = "";
    previewPhone.readOnly = false;
    previewPhone.value = "";
    previewBtn.textContent = "Продолжить";
    previewBtn.disabled = true;
    document.querySelector(".sidebar__company").textContent = "ООО \"МСС\"";
  }

  document.getElementById("d-cancel").addEventListener("click", resetDesign);

  document.getElementById("d-save").addEventListener("click", function () {
    try {
      localStorage.setItem("ws-design-" + id, JSON.stringify(state));
      toast("Дизайн сохранён — страница входа гостя обновлена");
    } catch (e) {
      toast("Не удалось сохранить: слишком большое изображение");
    }
  });

  document.getElementById("d-unblock").addEventListener("click", function () {
    toast("Демо-режим: хотспот остаётся заблокированным");
  });

  // Подставить id в ссылку на страницу входа гостя
  document.getElementById("guest-link").href = "hotspot-login.html?id=" + encodeURIComponent(id);

  // Восстановить ранее сохранённый дизайн (если есть)
  (function loadSaved() {
    try {
      var raw = localStorage.getItem("ws-design-" + id);
      if (!raw) return;
      var saved = JSON.parse(raw);
      for (var k in DEFAULTS) {
        if (saved[k] !== undefined) state[k] = saved[k];
      }
    } catch (e) { /* повреждённые данные — оставляем значения по умолчанию */ }
  })();

  syncControls();
  applyDesign();

  // Если пришли по ссылке #speed — подсветить блок скорости
  if (window.location.hash === "#speed") {
    var block = document.getElementById("speed");
    block.style.background = "#f6faff";
    block.style.borderRadius = "8px";
    block.style.padding = "10px";
  }
})();