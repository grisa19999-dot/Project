const pageTitles = {
  home: "Точка контакту",
  anonymous: "Анонімне звернення",
  consultation: "Запис на консультацію",
  join: "Приєднатися до консультації",
  "week-themes": "Теми тижня",
  "suggest-topic": "Запропонувати тему тижня",
  "psychologist-info": "Психолог підприємства",
  exercises: "Швидкі вправи",
  urgent: "Допомога зараз",
  materials: "Матеріали самодопомоги",
  pulse: "Пульс колективу",
  design: "Дизайн системи",
  resources: "Ресурси проєкту",
  dashboard: "Панель психолога",
};

const demoMessages = {
  anonymous: "Ваше звернення прийнято. Номер демо-звернення: A-204.",
  consultation: "Заявку створено. Психолог підтвердить час консультації.",
  join: "Демо-доступ перевірено. У реальній версії тут відкрилася б захищена кімната консультації.",
  "suggest-topic": "Дякуємо. Пропозицію теми тижня зафіксовано в демо-версії.",
  urgent: "Термінове звернення зафіксовано. У демо-версії дані нікуди не надсилаються.",
  pulse: "Дякуємо. Відповіді враховано в загальній анонімній статистиці демо.",
};

const screens = document.querySelectorAll(".screen");
const navLinks = document.querySelectorAll(".nav-link");
const pageTitle = document.querySelector("#page-title");

function showScreen(screenId, options = {}) {
  const targetId = pageTitles[screenId] ? screenId : "home";

  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === targetId);
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.screenLink === targetId);
  });

  pageTitle.textContent = pageTitles[targetId] || pageTitles.home;
  if (options.updateHistory !== false) {
    const hash = targetId === "home" ? "#" : `#${targetId}`;
    if (window.location.hash !== hash) {
      window.history.pushState({ screenId: targetId }, "", hash);
    }
  }

  window.scrollTo({ top: 0, behavior: options.instant ? "auto" : "smooth" });
}

window.showScreen = showScreen;

document.querySelectorAll("[data-screen-link]").forEach((element) => {
  element.addEventListener("click", () => {
    showScreen(element.dataset.screenLink);
  });

  element.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showScreen(element.dataset.screenLink);
    }
  });
});

window.addEventListener("popstate", () => {
  const screenId = window.location.hash.replace("#", "") || "home";
  showScreen(screenId, { updateHistory: false, instant: true });
});

const initialScreen = window.location.hash.replace("#", "") || "home";
showScreen(initialScreen, { updateHistory: false, instant: true });

document.querySelectorAll("[data-toggle-contact]").forEach((checkbox) => {
  const syncContactField = () => {
    const form = checkbox.closest("form");
    const contactField = form.querySelector(".contact-field");
    const shouldShow = checkbox.checked;
    contactField.hidden = !shouldShow;
    contactField.style.display = shouldShow ? "grid" : "none";
  };

  checkbox.addEventListener("change", syncContactField);
  checkbox.addEventListener("input", syncContactField);
  checkbox.addEventListener("click", () => {
    window.setTimeout(syncContactField, 0);
  });
  syncContactField();
});

document.querySelectorAll("[data-demo-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const type = form.dataset.demoForm;
    const messageBox = form.querySelector(".success-message");
    messageBox.textContent = demoMessages[type] || "Демо-дію виконано.";
    messageBox.hidden = false;
    messageBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
