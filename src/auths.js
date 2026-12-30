/* Демо: отчёт об авторизациях — данные вымышленные. */

(function () {
  "use strict";

  // [дата, время, телефон, MAC, устройство, способ, хотспот-id, хотспот-название, скачано, отдано, минуты]
  var SESSIONS = [
    ["29 дек.", "04:18", "+7 965 608-20-78", "4A:D8:B4:B2:88:1B", "Android 17 · Xiaomi 15", "call", "akmsspro_2", "ВЗИС 2.2 РХА", 0.0, 0.0, 327],
    ["29 дек.", "02:33", "+7 929 702-62-62", "28:39:26:6A:F7:D9", "Windows", "call", "akmsspro_2", "ВЗИС 2.2 РХА", 22.6, 10.2, 432],
    ["29 дек.", "00:37", "+7 921 351-08-76", "A6:60:88:EB:0D:83", "iOS · Apple iPhone", "social", "akmsspro_2", "ВЗИС 2.2 РХА", 33.5, 4.7, 549],
    ["29 дек.", "00:12", "+7 922 620-81-45", "CC:AF:78:0D:4D:C9", "Windows", "social", "akmsspro_2", "ВЗИС 2.2 РХА", 321.6, 29.4, 573],
    ["29 дек.", "00:09", "+7 917 402-74-84", "64:98:0A:0A:29:83", "Windows", "social", "akmsspro_2", "ВЗИС 2.2 РХА", 1473.4, 590.6, 576],
    ["28 дек.", "23:39", "+7 911 949-65-38", "96:7A:D2:1E:22:C8", "iOS · Apple iPhone", "social", "akmsspro_2", "ВЗИС 2.2 РХА", 102.8, 8.1, 606],
    ["28 дек.", "22:17", "+7 912 343-97-97", "28:A4:4A:6E:4F:BF", "Windows", "social", "akmsspro_2", "ВЗИС 2.2 РХА", 88.8, 20.9, 689],
    ["28 дек.", "20:48", "+7 928 727-94-16", "7E:2D:E6:8E:63:E5", "iOS · Apple iPhone", "social", "akmsspro_2", "ВЗИС 2.2 РХА", 2164.8, 198.1, 777],
    ["28 дек.", "20:41", "+7 924 784-61-01", "50:8E:49:EA:63:2B", "Android 11 · Xiaomi Redmi Note 9T", "sms", "akmsspro_2", "ВЗИС 2.2 РХА", 4295.7, 208.8, 784],
    ["28 дек.", "20:33", "+7 917 411-61-44", "8A:52:EC:C5:E1:67", "Android 16 · Xiaomi 14T", "call", "akmsspro_2", "ВЗИС 2.2 РХА", 504.2, 61.8, 793],
    ["28 дек.", "20:17", "+7 922 397-99-90", "D8:80:83:CE:E4:B9", "Windows", "social", "akmsspro_2", "ВЗИС 2.2 РХА", 296.9, 258.9, 809],
    ["28 дек.", "18:43", "+7 917 450-25-12", "E6:0D:43:94:06:4C", "Android 13 · Xiaomi Redmi Note 12 Pro", "call", "akmsspro_2", "ВЗИС 2.2 РХА", 263.3, 18.1, 902],
    ["28 дек.", "18:39", "+7 987 096-30-33", "54:14:F3:FD:60:9C", "Windows", "call", "akmsspro_2", "ВЗИС 2.2 РХА", 504.5, 29.3, 907],
    ["28 дек.", "18:24", "+7 916 283-50-88", "E8:B0:C5:28:92:81", "Windows", "call", "akmsspro_2", "ВЗИС 2.2 РХА", 1.2, 0.5, 922],
    ["28 дек.", "18:19", "+7 915 744-97-78", "BE:E6:63:FC:5D:5F", "Android 16 · Vivo X100 Ultra", "call", "akmsspro_2", "ВЗИС 2.2 РХА", 38.9, 11.6, 926],
    ["28 дек.", "18:11", "+7 922 347-89-14", "6E:AE:C3:57:22:82", "Android 16 · Realme realme C100x", "call", "akmsspro_2", "ВЗИС 2.2 РХА", 10.5, 2.4, 935],
    ["28 дек.", "18:00", "+7 932 535-30-09", "EE:C5:C4:B9:25:8C", "Android 12 · SHARK PAR-H0", "call", "akmsspro_2", "ВЗИС 2.2 РХА", 293.2, 13.2, 945],
    ["28 дек.", "17:52", "+7 921 128-44-30", "3A:71:0B:22:9E:F1", "Windows", "sms", "akmsspro_3", "ФОРТНЕТ ПЛАТНЫЙ", 812.4, 45.0, 951],
    ["28 дек.", "17:31", "+7 904 217-88-05", "52:C9:11:7A:3B:0D", "iOS · Apple iPhone", "social", "akmsspro_3", "ФОРТНЕТ ПЛАТНЫЙ", 96.3, 7.8, 968],
    ["28 дек.", "16:58", "+7 950 356-12-40", "9E:04:88:CF:1A:44", "Android 15 · Samsung Galaxy S24", "call", "akmsspro_3", "ФОРТНЕТ ПЛАТНЫЙ", 1580.6, 120.4, 1001]
  ];

  var ICONS = { call: ["☎", "user-cell__icon--call"], sms: "✉", social: "◉" };

  function fmt(n) {
    return n.toLocaleString("ru-RU", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }

  function iconFor(method) {
    if (method === "call") return '<span class="user-cell__icon user-cell__icon--call">☎</span>';
    if (method === "sms") return '<span class="user-cell__icon user-cell__icon--sms">✉</span>';
    return '<span class="user-cell__icon user-cell__icon--ok">◉</span>';
  }

  function getFilters() {
    return {
      hotspot: document.getElementById("f-hotspot").value,
      method: document.getElementById("f-method").value,
      search: document.getElementById("f-search").value.trim().toLowerCase()
    };
  }

  function render() {
    var f = getFilters();
    var rows = SESSIONS.filter(function (s) {
      if (f.hotspot !== "all" && s[6] !== f.hotspot) return false;
      if (f.method !== "all" && s[5] !== f.method) return false;
      if (f.search && s[2].toLowerCase().indexOf(f.search) === -1 && s[3].toLowerCase().indexOf(f.search) === -1)
        return false;
      return true;
    });

    document.getElementById("rows").innerHTML = rows.map(function (s) {
      return (
        "<tr>" +
        "<td><b>" + s[0] + "</b> &nbsp;" + s[1] + "</td>" +
        '<td><span class="user-cell">' + iconFor(s[5]) +
        "<span>" + s[2] + '<span class="user-cell__mac mono">' + s[3] + "</span></span></span></td>" +
        "<td>" + s[4] + "</td>" +
        "<td>" + s[7] + '<br><span class="muted mono" style="font-size:.75rem">' + s[6] + "</span></td>" +
        '<td class="num">' + fmt(s[8]) + "</td>" +
        '<td class="num">' + fmt(s[9]) + "</td>" +
        '<td class="num">' + s[10] + "</td>" +
        "</tr>"
      );
    }).join("");

    // Сводка
    var uniq = {};
    var down = 0;
    var up = 0;
    rows.forEach(function (s) {
      uniq[s[2]] = true;
      down += s[8];
      up += s[9];
    });
    document.getElementById("sum-count").textContent = rows.length;
    document.getElementById("sum-unique").textContent = Object.keys(uniq).length;
    document.getElementById("sum-down").textContent = fmt(down) + " МБ";
    document.getElementById("sum-up").textContent = fmt(up) + " МБ";
  }

  document.getElementById("apply").addEventListener("click", render);
  document.getElementById("f-search").addEventListener("input", render);
  document.getElementById("reset").addEventListener("click", function () {
    document.getElementById("f-hotspot").value = "all";
    document.getElementById("f-method").value = "all";
    document.getElementById("f-search").value = "";
    render();
  });
  document.getElementById("export").addEventListener("click", function () {
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = "Демо-режим: выгрузка не выполняется";
    document.body.appendChild(toast);
    setTimeout(function () { toast.remove(); }, 2200);
  });

  render();
})();
