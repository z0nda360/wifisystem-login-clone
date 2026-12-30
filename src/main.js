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

  function showAlert(kind, message) {
    alertBox.className = "alert alert--" + kind;
    alertBox.textContent = message;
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
    setTimeout(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "Войти";
      showAlert(
        "info",
        "Демо-режим: серверная часть не подключена, вход не выполняется. Введённые данные никуда не отправлялись."
      );
      form.reset();
      document.getElementById("rememberme").checked = true;
    }, 900);
  });
})();
