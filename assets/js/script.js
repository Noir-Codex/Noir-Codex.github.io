'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.dataset.filterValue || this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.dataset.filterValue || this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    const clickedName = this.innerHTML.toLowerCase();

    for (let j = 0; j < pages.length; j++) {
      if (clickedName === pages[j].dataset.page) {
        pages[j].classList.add("active");
      } else {
        pages[j].classList.remove("active");
      }
    }

    for (let k = 0; k < navigationLinks.length; k++) {
      if (k === i) {
        navigationLinks[k].classList.add("active");
      } else {
        navigationLinks[k].classList.remove("active");
      }
    }

    window.scrollTo(0, 0);

  });
}



// ============================================================
// Language Switcher
// ============================================================

const translations = {
  en: {
    // Sidebar
    "title-role": "Backend Developer",
    "contact-email-label": "Email",
    "contact-github-label": "GitHub",
    "contact-telegram-label": "Telegram",
    "btn-show-contacts": "Show Contacts",

    // Nav
    "nav-about": "About",
    "nav-skills": "Skills",
    "nav-projects": "Projects",

    // About
    "about-title": "About me",
    "about-text": "Backend developer focused on Telegram bots, AI tools and automation scripts. I write in Python, building reliable and practical solutions — from small CLI tools to full-featured async bots. All my projects are open-source and available on GitHub.",
    "services-title": "My specializations",
    "service-bots-title": "Telegram Bots",
    "service-bots-text": "Development of async Telegram bots in Python using aiogram and Pyrogram.",
    "service-ai-title": "AI Tools",
    "service-ai-text": "Building tools with AI: text generation, working with LLMs and MCP servers.",
    "service-auto-title": "Automation Scripts",
    "service-auto-text": "Writing automation scripts to speed up routine tasks and data processing.",
    "service-python-title": "Python Development",
    "service-python-text": "Building CLI tools, API clients and backend services in pure Python.",

    // Skills
    "skills-title": "Skills",
    "skills-heading": "My skills",

    // Projects
    "projects-title": "Projects",
    "filter-all": "All",
    "filter-bots": "Telegram Bots",
    "filter-tools": "Tools",
    "filter-ai": "AI",
    "select-placeholder": "Select category",
  },
  ru: {
    // Sidebar
    "title-role": "Backend-разработчик",
    "contact-email-label": "Почта",
    "contact-github-label": "GitHub",
    "contact-telegram-label": "Телеграм",
    "btn-show-contacts": "Показать контакты",

    // Nav
    "nav-about": "Обо мне",
    "nav-skills": "Навыки",
    "nav-projects": "Проекты",

    // About
    "about-title": "Обо мне",
    "about-text": "Backend-разработчик, специализирующийся на Telegram-ботах, инструментах с применением ИИ и скриптах автоматизации. Пишу на Python, строю надёжные и практичные решения. Все мои проекты — open-source и доступны на GitHub.",
    "services-title": "Мои специализации",
    "service-bots-title": "Telegram-боты",
    "service-bots-text": "Разработка асинхронных Telegram-ботов на Python с использованием aiogram и Pyrogram.",
    "service-ai-title": "ИИ-инструменты",
    "service-ai-text": "Создание инструментов с применением ИИ: генерация текстов, работа с LLM и MCP-серверами.",
    "service-auto-title": "Автоматизация",
    "service-auto-text": "Написание скриптов автоматизации для ускорения рутинных задач и обработки данных.",
    "service-python-title": "Python-разработка",
    "service-python-text": "Разработка CLI-утилит, API-клиентов и backend-сервисов на чистом Python.",

    // Skills
    "skills-title": "Навыки",
    "skills-heading": "Мои навыки",

    // Projects
    "projects-title": "Проекты",
    "filter-all": "Все",
    "filter-bots": "Telegram-боты",
    "filter-tools": "Инструменты",
    "filter-ai": "ИИ",
    "select-placeholder": "Выбрать категорию",
  }
};

let currentLang = localStorage.getItem("lang") || "ru";

function applyLanguage(lang) {
  const t = translations[lang];
  currentLang = lang;
  localStorage.setItem("lang", lang);

  // Update lang toggle button
  const langBtn = document.getElementById("lang-toggle-btn");
  if (langBtn) langBtn.textContent = lang === "ru" ? "EN" : "RU";

  // Helper to safely set text
  const setText = (sel, key) => {
    const el = document.querySelector(sel);
    if (el && t[key]) el.textContent = t[key];
  };
  const setAttr = (sel, attr, key) => {
    const el = document.querySelector(sel);
    if (el && t[key]) el.setAttribute(attr, t[key]);
  };

  // Sidebar
  setText(".title", "title-role");
  setText("[data-sidebar-btn] span", "btn-show-contacts");
  // Contact labels
  const contactTitles = document.querySelectorAll(".contact-title");
  const labelKeys = ["contact-email-label", "contact-github-label", "contact-telegram-label"];
  contactTitles.forEach((el, i) => { if (labelKeys[i]) el.textContent = t[labelKeys[i]]; });

  // Nav links — update text AND data matching
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const navKeys = ["nav-about", "nav-skills", "nav-projects"];
  navLinks.forEach((el, i) => { if (navKeys[i]) el.textContent = t[navKeys[i]]; });

  // Rebind nav click events with updated labels
  rebindNavigation();

  // About
  setText("[data-page='about'] .article-title", "about-title");
  const aboutP = document.querySelector("[data-page='about'] .about-text p");
  if (aboutP) aboutP.textContent = t["about-text"];
  setText(".service-title", "services-title");

  const serviceItems = document.querySelectorAll(".service-item");
  const serviceTitleKeys = ["service-bots-title", "service-ai-title", "service-auto-title", "service-python-title"];
  const serviceTextKeys  = ["service-bots-text",  "service-ai-text",  "service-auto-text",  "service-python-text"];
  serviceItems.forEach((item, i) => {
    const h4 = item.querySelector(".service-item-title");
    const p  = item.querySelector(".service-item-text");
    if (h4 && serviceTitleKeys[i]) h4.textContent = t[serviceTitleKeys[i]];
    if (p  && serviceTextKeys[i])  p.textContent  = t[serviceTextKeys[i]];
  });

  // Skills
  setText("[data-page='skills'] .article-title", "skills-title");
  setText(".skills-title", "skills-heading");

  // Projects
  setText("[data-page='projects'] .article-title", "projects-title");
  const filterBtns = document.querySelectorAll("[data-filter-btn]");
  const filterKeys = ["filter-all", "filter-bots", "filter-tools", "filter-ai"];
  filterBtns.forEach((btn, i) => { if (filterKeys[i]) btn.textContent = t[filterKeys[i]]; });

  const selectBtns = document.querySelectorAll("[data-select-item] button");
  selectBtns.forEach((btn, i) => { if (filterKeys[i]) btn.textContent = t[filterKeys[i]]; });

  const selVal = document.querySelector("[data-selecct-value]");
  if (selVal) selVal.textContent = t["select-placeholder"];

  // Update project categories display text
  const projCategories = document.querySelectorAll(".project-category");
  projCategories.forEach(el => {
    const dataEl = el.closest("[data-category]");
    if (dataEl) {
      const cat = dataEl.dataset.category;
      if (cat === "telegram bots") el.textContent = t["filter-bots"];
      if (cat === "tools") el.textContent = t["filter-tools"];
      if (cat === "ai") el.textContent = t["filter-ai"];
    }
  });
}

// Rebind navigation so clicks use innerHTML (which may be translated)
// The pages use fixed English data-page attributes, so we match by index instead
function rebindNavigation() {
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const pages = document.querySelectorAll("[data-page]");

  navLinks.forEach((link, i) => {
    // Clone to remove old listeners
    const newLink = link.cloneNode(true);
    link.parentNode.replaceChild(newLink, link);
  });

  const freshLinks = document.querySelectorAll("[data-nav-link]");
  freshLinks.forEach((link, i) => {
    link.addEventListener("click", function () {
      pages.forEach((page, j) => {
        if (i === j) {
          page.classList.add("active");
        } else {
          page.classList.remove("active");
        }
      });
      freshLinks.forEach((l, k) => {
        if (k === i) l.classList.add("active");
        else l.classList.remove("active");
      });
      window.scrollTo(0, 0);
    });
  });
}

// Init language on page load
applyLanguage(currentLang);

// Lang toggle button click
document.getElementById("lang-toggle-btn").addEventListener("click", function () {
  applyLanguage(currentLang === "ru" ? "en" : "ru");
});