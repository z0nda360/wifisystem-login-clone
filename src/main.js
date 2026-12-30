/* Демо-копия страницы авторизации Wi-Fi System.
   Форма работает локально: данные никуда не отправляются. */

(function () {
  "use strict";

  var form = document.getElementById("login-form");
  var email = document.getElementById("user_email");
  var password = document.getElementById("user_password");
  var alertBox = document.getElementById("alert");
  var submitBtn = document.getElementById("submit-btn");
  var modal = document.getElementById("demo-modal");
  var modalTitle = document.getElementById("modal-title");
  var modalText = document.querySelector("#demo-modal .modal__text");
  var lastFocused = null;

  var INFO_ICON =
    '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="#fff" stroke-width="1.6"/><rect x="7.2" y="7" width="1.6" height="4.4" rx="0.8" fill="#fff"/><circle cx="8" cy="4.6" r="1.1" fill="#fff"/></svg>';

  function showAlert(kind, message) {
    alertBox.className = "alert alert--" + kind;
    alertBox.innerHTML = INFO_ICON + "<span></span>";
    alertBox.querySelector("span").textContent = message;
    alertBox.hidden = false;
  }

  function hideAlert() {
    alertBox.hidden = true;
  }

  function openModal(title, text) {
    lastFocused = document.activeElement;
    modalTitle.textContent = title;
    modalText.textContent = text;
    modal.hidden = false;
    var closeBtn = modal.querySelector("[data-close].btn-login");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  modal.addEventListener("click", function (event) {
    if (event.target.hasAttribute("data-close")) closeModal();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  document.getElementById("link-forgot").addEventListener("click", function (event) {
    event.preventDefault();
    openModal(
      "Восстановление пароля",
      "В демо-копии восстановление пароля недоступно. На оригинальном сайте эта ссылка ведёт на /users/password/new."
    );
  });

  document.getElementById("link-register").addEventListener("click", function (event) {
    event.preventDefault();
    openModal(
      "Регистрация",
      "В демо-копии регистрация недоступна. На оригинальном сайте эта ссылка ведёт на /users/sign_up."
    );
  });

  [email, password].forEach(function (input) {
    input.addEventListener("input", function () {
      input.classList.remove("is-invalid");
      hideAlert();
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    hideAlert();

    var valid = true;
    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      email.classList.add("is-invalid");
      valid = false;
    }
    if (!password.value || password.value.length < 4) {
      password.classList.add("is-invalid");
      valid = false;
    }
    if (!valid) {
      showAlert("error", "Введите корректный e-mail и пароль (не короче 4 символов).");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Проверка…";

    // Имитация запроса: через 900 мс показываем демо-ответ.
    // Демо-доступ: demo@wifisystem.ru / demo1234 — остальные пары дают
    // ошибку «Неверные Email или пароль», как на оригинальной странице.
    setTimeout(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "Войти";
      var isDemo =
        email.value.trim().toLowerCase() === "demo@wifisystem.ru" &&
        password.value === "demo1234";
      if (isDemo) {
        // Плашка успеха + ссылка для ручного перехода (на случай блокировки редиректа).
        alertBox.className = "alert alert--success";
        alertBox.innerHTML =
          INFO_ICON +
          "<span></span> <a class=\"alert__link\" href=\"dashboard.html\">Открыть кабинет →</a>";
        alertBox.querySelector("span").textContent =
          "Вход выполнен (демо-режим). Перенаправление…";
        alertBox.hidden = false;
        // Как на оригинале: успешный вход перенаправляет на главную страницу кабинета.
        setTimeout(function () {
          window.location.href = "dashboard.html";
        }, 1200);
      } else {
        showAlert("error", "Неверные Email или пароль");
        form.reset();
        document.getElementById("rememberme").checked = true;
      }
    }, 900);
  });
})();
