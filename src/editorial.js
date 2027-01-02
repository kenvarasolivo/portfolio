import { translations } from "./i18n.js";
import "./motion.js";
import "./projects.js";
import { projectLatestOrder } from './project-dates.js';

let saved;
try {
  saved = localStorage.getItem("lang");
} catch {
  /* Optional preference. */
}
let language = ["en", "de"].includes(saved) ? saved : "en";

function updateCount() {
  const count = document.querySelector("[data-project-count]");
  if (count) {
    const visible = [...document.querySelectorAll("[data-category]")].filter(
      (card) => !card.hidden,
    ).length;
    count.textContent = `${visible} ${language === "de" ? "Projekte" : "projects"}`;
  }
}

function prepareIntroduction() {
  const intro = document.querySelector(".intro-statement");
  if (!intro || !CSS.supports("animation-timeline: view()")) return;

  const words = intro.textContent.trim().split(/\s+/);
  const fragment = document.createDocumentFragment();
  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.textContent = index ? " " + word : word;
    span.style.setProperty("--start", (14 + 35 * index / words.length) + "%");
    fragment.append(span);
  });
  intro.replaceChildren(fragment);
}

function applyLanguage(lang) {
  if (!["en", "de"].includes(lang)) return;
  language = lang;
  document.documentElement.lang = lang;
  document.querySelector('.archive-view')?.setAttribute('aria-label', lang === 'de' ? 'Ansicht' : 'View');
  document.querySelector('.archive-filters')?.setAttribute('aria-label', lang === 'de' ? 'Projekte nach Kategorie filtern' : 'Filter projects by category');
  document.querySelector('[data-project-sort]')?.setAttribute('aria-label', lang === 'de' ? 'Projekte sortieren' : 'Sort projects');
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translations[element.dataset.i18n]?.[lang];
    if (value != null) element.innerHTML = value;
  });
  prepareIntroduction();
  document.querySelectorAll("[data-lang]").forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
  try {
    localStorage.setItem("lang", lang);
  } catch {
    /* Optional preference. */
  }
  updateCount();
}

document
  .querySelectorAll("[data-lang]")
  .forEach((button) =>
    button.addEventListener("click", () => applyLanguage(button.dataset.lang)),
  );
function updateGroups() {
  document.querySelectorAll('[data-project-group]').forEach(group => {
    group.hidden = !group.querySelector('[data-category]:not([hidden])');
  });
}

function filterProjects(filter) {
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  });
  document.querySelectorAll("[data-category]").forEach(card => {
    card.hidden = filter !== "all" && card.dataset.category !== filter;
  });
  updateGroups();
  updateCount();
}

document.querySelectorAll("[data-filter]").forEach(button =>
  button.addEventListener("click", () => filterProjects(button.dataset.filter)),
);

const categoryGroups = document.querySelector('[data-category-groups]');
const dateGrid = document.querySelector('[data-date-grid]');
if (categoryGroups && dateGrid) {
  filterProjects("all");
  // Move the same cards so reading order, keyboard order and visual order agree.
  const cards = [...categoryGroups.querySelectorAll('article[data-project]')];
  const homeGrid = new Map(cards.map(card => [card, card.parentElement]));
  const ranks = new Map(projectLatestOrder.map((id, index) => [id, index]));
  const byLatest = [...cards].sort((a, b) =>
    (ranks.get(a.dataset.project) ?? Infinity) - (ranks.get(b.dataset.project) ?? Infinity));

  document.querySelector('[data-project-sort]').hidden = false;
  const sortButtons = document.querySelectorAll('[data-sort]');
  function sortProjects(button) {
    const isDate = button.dataset.sort === 'date';
    const ordered = isDate ? byLatest : cards;
    ordered.forEach(card => (isDate ? dateGrid : homeGrid.get(card)).append(card));
    categoryGroups.hidden = isDate;
    dateGrid.hidden = !isDate;
    sortButtons.forEach(control =>
      control.setAttribute('aria-pressed', String(control === button)));
    updateGroups();
    updateCount();
  }
  sortProjects(document.querySelector('[data-sort][aria-pressed="true"]'));
  sortButtons.forEach(button => {
    button.addEventListener('click', () => sortProjects(button));
  });
}
applyLanguage(language);
