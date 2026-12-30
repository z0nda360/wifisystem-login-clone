/* Демо-страница «Главная»: график, вкладки, таблица, модалки. Данные вымышленные. */

(function () {
  "use strict";

  /* ---------- Демо-данные ---------- */

  var AUTHS = [
    ["+7 965 608-20-78", "0,0", "0,0", "327"],
    ["+7 929 702-62-62", "22,6", "10,2", "432"],
    ["+7 921 351-08-76", "33,5", "4,7", "549"],
    ["+7 922 620-81-45", "321,6", "29,4", "573"],
    ["+7 917 402-74-84", "1 473,4", "590,6", "576"],
    ["+7 911 949-65-38", "102,8", "8,1", "606"],
    ["+7 912 343-97-97", "88,8", "20,9", "689"],
    ["+7 928 727-94-16", "2 164,8", "198,1", "777"],
    ["+7 924 784-61-01", "4 295,7", "208,8", "784"],
    ["+7 917 411-61-44", "504,2", "61,8", "793"]
  ];

  var TABS = {
    "Авторизации": { color: "#b06cf5", values: [620, 300, 500, 270, 590, 140, 620, 450, 250, 280, 550, 120, 420, 100] },
    "SMS": { color: "#40adf4", values: [320, 180, 260, 150, 300, 90, 310, 220, 130, 160, 280, 70, 210, 60] },
    "Звонки": { color: "#1fd6a5", values: [90, 140, 80, 120, 60, 150, 100, 70, 130, 90, 110, 80, 120, 95] },
    "Трафик": { color: "#ff9f40", values: [240, 320, 200, 380, 260, 300, 210, 350, 280, 330, 240, 310, 270, 290] },
    "Счёт": { color: "#ff5e7e", values: [80, 60, 90, 70, 85, 65, 95, 75, 88, 66, 92, 72, 86, 68] }
  };

  /* ---------- Таблица ---------- */

  function renderAuths() {
    var body = document.getElementById("auths-body");
    if (!body) return;
    body.innerHTML = AUTHS.map(function (row) {
      return (
        "<tr><td>" + row[0] + "</td><td>" + row[1] + "</td><td>" + row[2] + "</td><td>" + row[3] + "</td></tr>"
      );
    }).join("");
  }

  /* ---------- График ---------- */

  var svg = document.getElementById("chart-svg");

  function renderChart(tabName) {
    if (!svg) return;
    var cfg = TABS[tabName] || TABS["Авторизации"];
    var w = 800;
    var h = 260;
    var pad = 10;
    var max = Math.max.apply(null, cfg.values);
    var stepX = (w - pad * 2) / (cfg.values.length - 1);

    var points = cfg.values.map(function (v, i) {
      var x = pad + i * stepX;
      var y = h - pad - (v / max) * (h - pad * 2);
      return [x, y];
    });

    var line = points
      .map(function (p, i) {
        return (i === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1);
      })
      .join(" ");

    var area = line + " L" + (w - pad) + " " + h + " L" + pad + " " + h + " Z";

    svg.innerHTML =
      '<defs><linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + cfg.color + '" stop-opacity="0.35"/>' +
      '<stop offset="100%" stop-color="' + cfg.color + '" stop-opacity="0.02"/>' +
      "</linearGradient></defs>" +
      [40, 90, 140, 190].map(function (y) {
        return '<line x1="' + pad + '" y1="' + y + '" x2="' + (w - pad) + '" y2="' + y + '" stroke="#ececf4" stroke-width="1"/>';
      }).join("") +
      '<path d="' + area + '" fill="url(#areaFill)"/>' +
      '<path d="' + line + '" fill="none" stroke="' + cfg.color + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tabs__tab"));
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        t.classList.remove("tabs__tab--active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("tabs__tab--active");
      tab.setAttribute("aria-selected", "true");
      renderChart(tab.getAttribute("data-tab"));
    });
  });

  /* ---------- Кольца прогресса ---------- */

  function setRing(id, percent) {
    var el = document.getElementById(id);
    if (!el) return;
    el.style.setProperty("--p", percent + "%");
    el.setAttribute("data-label", percent + "%");
  }

  setRing("ring-hotspots", 0);
  setRing("ring-traffic", 72);
  setRing("ring-new", 28);
  setRing("ring-regular", 72);

  /* ---------- Кнопка «Обновить» ---------- */

  var refreshBtn = document.getElementById("refresh");
  if (refreshBtn) refreshBtn.addEventListener("click", function () {
    var now = new Date();
    var time = ("0" + now.getHours()).slice(-2) + ":" + ("0" + now.getMinutes()).slice(-2);
    document.getElementById("updated-at").textContent = "сегодня в " + time;

    var active = document.querySelector(".tabs__tab--active");
    renderChart(active ? active.getAttribute("data-tab") : "Авторизации");

    var traffic = 12000 + Math.round(Math.random() * 2000);
    var sent = 1400 + Math.round(Math.random() * 400);
    document.getElementById("stat-traffic").textContent =
      traffic.toLocaleString("ru-RU") + " ГБ";
    document.getElementById("stat-traffic-sub").textContent =
      "скачано · " + sent.toLocaleString("ru-RU") + " ГБ отправлено";
  });

  /* ---------- Модалки для демо-ссылок ---------- */

  var modal = document.createElement("div");
  modal.className = "modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal__backdrop" data-close></div>' +
    '<div class="modal__box">' +
    '<h2 class="modal__title"></h2>' +
    '<p class="modal__text"></p>' +
    '<button type="button" class="modal__close" data-close>Закрыть</button>' +
    "</div>";
  document.body.appendChild(modal);

  var lastFocused = null;

  function openModal(title) {
    lastFocused = document.activeElement;
    modal.querySelector(".modal__title").textContent = title;
    modal.querySelector(".modal__text").textContent =
      "В демо-копии раздел «" + title + "» не реализован. Страница «Главная» показывает, как выглядит кабинет после входа.";
    modal.hidden = false;
    modal.querySelector(".modal__close").focus();
  }

  function closeModal() {
    modal.hidden = true;
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  modal.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close")) closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  Array.prototype.slice.call(document.querySelectorAll("[data-demo-link]")).forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(link.getAttribute("data-demo-link"));
    });
  });

  /* ---------- Бургер ---------- */

  var burger = document.getElementById("burger");
  if (burger) {
    burger.addEventListener("click", function () {
      document.getElementById("sidebar").classList.toggle("sidebar--open");
    });
  }

  renderAuths();
  renderChart("Авторизации");
})();
