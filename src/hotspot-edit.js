/* Демо: редактирование хотспота — скорость, вкладки, конструктор дизайна. */

(function () {
  "use strict";

  // Подставить id хотспота из ?id=
  var params = new URLSearchParams(window.location.search);
  var id = params.get("id") || "akmsspro_2";
  document.getElementById("head-id").textContent = id;
  document.getElementById("f-nas").value = id;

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
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = "Сохранено (демо): скорость " + range.value + " Мбит/с на клиента";
    document.body.appendChild(toast);
    setTimeout(function () { toast.remove(); }, 2600);
  });

  /* ---------- Конструктор дизайна ---------- */

  var previewBg = document.getElementById("preview-bg");
  var previewCard = document.getElementById("preview-card");
  var previewBtn = document.getElementById("preview-btn");
  var previewTitle = document.getElementById("preview-title");

  Array.prototype.slice.call(document.querySelectorAll("#bg-swatches .swatch")).forEach(function (sw) {
    sw.addEventListener("click", function () {
      document.querySelectorAll("#bg-swatches .swatch").forEach(function (s) {
        s.classList.remove("swatch--active");
      });
      sw.classList.add("swatch--active");
      previewBg.style.background = sw.getAttribute("data-bg");
    });
  });

  document.getElementById("d-btn").addEventListener("input", function (e) {
    previewBtn.style.background = e.target.value;
  });

  document.getElementById("d-card").addEventListener("input", function (e) {
    previewCard.style.background = e.target.value;
  });

  document.getElementById("d-title").addEventListener("input", function (e) {
    previewTitle.textContent = e.target.value;
  });

  document.getElementById("save-design").addEventListener("click", function () {
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = "Дизайн сохранён (демо)";
    document.body.appendChild(toast);
    setTimeout(function () { toast.remove(); }, 2600);
  });

  // Если пришли по ссылке #speed — подсветить блок скорости
  if (window.location.hash === "#speed") {
    var block = document.getElementById("speed");
    block.style.background = "#f6faff";
    block.style.borderRadius = "8px";
    block.style.padding = "10px";
  }
})();
