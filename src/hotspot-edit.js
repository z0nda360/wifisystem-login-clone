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
  var previewDim = document.getElementById("preview-dim");
  var previewCard = document.getElementById("preview-card");
  var previewLogo = document.getElementById("preview-logo");
  var previewTitle = document.getElementById("preview-title");
  var previewBtn = document.getElementById("preview-btn");
  var previewPhone = document.getElementById("preview-phone");
  var previewCode = document.getElementById("preview-code");
  var previewNote = document.getElementById("preview-note");
  var previewDevice = document.getElementById("preview-device");

  var NOTE_DEFAULT = "Демо-предпросмотр: введите номер, как гость на странице авторизации";

  var DEFAULTS = {
    title: "Добро пожаловать в ВЗИС 2.2 РХА",
    textColor: "rgb(18,71,128)",
    textSize: "16",
    cardRgba: "rgba(255,255,255,0.6)",
    dim: "0",
    fieldsRgba: "rgba(255,255,255,0.9)",
    bgImage: "",
    logo: ""
  };

  var state = {
    title: DEFAULTS.title,
    textColor: DEFAULTS.textColor,
    textSize: DEFAULTS.textSize,
    cardRgba: DEFAULTS.cardRgba,
    dim: DEFAULTS.dim,
    fieldsRgba: DEFAULTS.fieldsRgba,
    bgImage: DEFAULTS.bgImage,
    logo: DEFAULTS.logo
  };

  function applyDesign() {
    previewTitle.textContent = state.title;
    previewTitle.style.color = state.textColor;
    previewTitle.style.fontSize = state.textSize + "px";
    previewCard.style.background = state.cardRgba;
    previewDim.style.opacity = Number(state.dim) / 100;
    previewPhone.style.background = state.fieldsRgba;
    previewCode.style.background = state.fieldsRgba;
    previewBtn.style.background = state.fieldsRgba;
    previewBtn.style.color = contrastColor(state.fieldsRgba);

    if (state.bgImage) {
      previewBg.style.backgroundImage = "url('" + state.bgImage + "')";
    } else {
      previewBg.style.backgroundImage = "linear-gradient(45deg,#6078ea,#17ead9)";
    }

    if (state.logo) {
      previewLogo.innerHTML = '<img src="' + state.logo + '" alt="Логотип" />';
    } else {
      previewLogo.textContent = "М";
    }
  }

  // подобрать читаемый цвет текста кнопки
  function contrastColor(rgba) {
    var m = String(rgba).match(/rgba?\(([^)]+)\)/);
    if (!m) return "#464646";
    var p = m[1].split(",").map(function (x) { return parseFloat(x); });
    var a = p.length > 3 ? p[3] : 1;
    var lum = 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2];
    // светлая полупрозрачная подложка → тёмный текст, иначе белый
    return lum * a > 140 ? "#12406e" : "#ffffff";
  }

  /* Галерея фонов: 24 SVG-градиента (data-URI, текст — без бинарных файлов) */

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
  var bgFileRow = document.getElementById("d-bg-file-row");

  BG_THEMES.forEach(function (theme, i) {
    var item = document.createElement("button");
    item.type = "button";
    item.className = "bg-gallery__item";
    item.setAttribute("aria-label", "Фон: " + theme[0]);
    item.innerHTML = '<img src="' + bgSvg(theme[1], theme[2]) + '" alt="Вариант фона: ' + theme[0] + '" loading="lazy" />';
    item.addEventListener("click", function () {
      Array.prototype.slice.call(gallery.children).forEach(function (c) {
        c.classList.remove("bg-gallery__item--active");
      });
      this.classList.add("bg-gallery__item--active");
      state.bgImage = bgSvg(theme[1], theme[2]);
      applyDesign();
    });
    gallery.appendChild(item);
  });

  /* Режим фона: без фона / галерея / свой файл */

  var bgModes = document.querySelectorAll('input[name="bg-mode"]');

  function syncBgMode() {
    var mode = document.querySelector('input[name="bg-mode"]:checked').value;
    gallery.hidden = mode !== "gallery";
    bgFileRow.hidden = mode !== "custom";
    if (mode === "none") {
      state.bgImage = "";
      Array.prototype.slice.call(gallery.children).forEach(function (c) {
        c.classList.remove("bg-gallery__item--active");
      });
      applyDesign();
    }
  }

  Array.prototype.slice.call(bgModes).forEach(function (r) {
    r.addEventListener("change", syncBgMode);
  });

  document.getElementById("d-bg-file").addEventListener("change", function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    document.getElementById("d-bg-name").textContent = file.name;
    var reader = new FileReader();
    reader.onload = function () {
      state.bgImage = reader.result;
      applyDesign();
    };
    reader.readAsDataURL(file);
  });

  /* Логотип */

  document.getElementById("d-logo-file").addEventListener("change", function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    document.getElementById("d-logo-name").textContent = file.name;
    var reader = new FileReader();
    reader.onload = function () {
      state.logo = reader.result;
      applyDesign();
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("d-logo-remove").addEventListener("click", function () {
    state.logo = "";
    document.getElementById("d-logo-name").textContent = "Файл не выбран";
    document.getElementById("d-logo-file").value = "";
    applyDesign();
  });

  /* Текст, подложка, поля */

  document.getElementById("d-title").addEventListener("input", function (e) {
    state.title = e.target.value;
    applyDesign();
  });

  function bindColor(inputId, pickId, key) {
    var input = document.getElementById(inputId);
    var pick = document.getElementById(pickId);
    if (!input) return;
    input.addEventListener("input", function () {
      state[key] = input.value;
      applyDesign();
    });
    if (pick) {
      pick.addEventListener("input", function () {
        // при выборе в палитре сохраняем прозрачность из текущего значения
        var m = String(state[key]).match(/,\s*([\d.]+)\s*\)\s*$/);
        var alpha = m ? m[1] : "1";
        state[key] = hexToRgba(pick.value, alpha);
        input.value = state[key];
        applyDesign();
      });
    }
  }

  function hexToRgba(hex, alpha) {
    var h = hex.replace("#", "");
    var r = parseInt(h.slice(0, 2), 16);
    var g = parseInt(h.slice(2, 4), 16);
    var b = parseInt(h.slice(4, 6), 16);
    return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
  }

  bindColor("d-text-color", "d-text-pick", "textColor");
  bindColor("d-card-rgba", "d-card-pick", "cardRgba");
  bindColor("d-fields-rgba", "d-fields-pick", "fieldsRgba");

  document.getElementById("d-text-size").addEventListener("input", function (e) {
    state.textSize = e.target.value;
    applyDesign();
  });

  document.getElementById("d-dim").addEventListener("input", function (e) {
    state.dim = e.target.value;
    applyDesign();
  });

  /* Живой предпросмотр авторизации: телефон → код → подключение */

  function digits(s) {
    return String(s).replace(/\D/g, "");
  }

  previewPhone.addEventListener("input", function () {
    previewBtn.disabled = digits(previewPhone.value).length < 10;
  });

  previewBtn.addEventListener("click", function () {
    if (previewCode.hidden) {
      // шаг 1: телефон введён → показать поле кода
      previewCode.hidden = false;
      previewPhone.readOnly = true;
      previewBtn.disabled = true;
      previewBtn.textContent = "Подключиться";
      previewNote.textContent = "СМС с кодом отправлена (демо) — введите любые 4 цифры";
      previewCode.focus();
    } else {
      // шаг 2: код введён → гость авторизован, сбросить сценарий
      toast("Демо: гость авторизован на хотспоте " + id);
      previewCode.hidden = true;
      previewCode.value = "";
      previewPhone.readOnly = false;
      previewPhone.value = "";
      previewBtn.textContent = "Получить код";
      previewBtn.disabled = true;
      previewNote.textContent = NOTE_DEFAULT;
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

  function resetDesign() {
    state.title = DEFAULTS.title;
    state.textColor = DEFAULTS.textColor;
    state.textSize = DEFAULTS.textSize;
    state.cardRgba = DEFAULTS.cardRgba;
    state.dim = DEFAULTS.dim;
    state.fieldsRgba = DEFAULTS.fieldsRgba;
    state.bgImage = DEFAULTS.bgImage;
    state.logo = DEFAULTS.logo;

    document.getElementById("d-title").value = DEFAULTS.title;
    document.getElementById("d-text-color").value = DEFAULTS.textColor;
    document.getElementById("d-text-size").value = DEFAULTS.textSize;
    document.getElementById("d-card-rgba").value = DEFAULTS.cardRgba;
    document.getElementById("d-dim").value = DEFAULTS.dim;
    document.getElementById("d-fields-rgba").value = DEFAULTS.fieldsRgba;
    document.getElementById("bg-none").checked = true;
    document.getElementById("d-logo-name").textContent = "Файл не выбран";
    document.getElementById("d-bg-name").textContent = "Файл не выбран";
    document.getElementById("d-logo-file").value = "";
    document.getElementById("d-bg-file").value = "";
    Array.prototype.slice.call(gallery.children).forEach(function (c) {
      c.classList.remove("bg-gallery__item--active");
    });
    syncBgMode();
    applyDesign();

    // сбросить сценарий предпросмотра
    previewCode.hidden = true;
    previewCode.value = "";
    previewPhone.readOnly = false;
    previewPhone.value = "";
    previewBtn.textContent = "Получить код";
    previewBtn.disabled = true;
    previewNote.textContent = NOTE_DEFAULT;
  }

  document.getElementById("d-reset").addEventListener("click", resetDesign);
  document.getElementById("d-cancel").addEventListener("click", resetDesign);

  document.getElementById("d-save").addEventListener("click", function () {
    toast("Дизайн сохранён (демо)");
  });

  document.getElementById("d-unblock").addEventListener("click", function () {
    toast("Демо-режим: хотспот остаётся заблокированным");
  });

  applyDesign();

  // Если пришли по ссылке #speed — подсветить блок скорости
  if (window.location.hash === "#speed") {
    var block = document.getElementById("speed");
    block.style.background = "#f6faff";
    block.style.borderRadius = "8px";
    block.style.padding = "10px";
  }
})();
