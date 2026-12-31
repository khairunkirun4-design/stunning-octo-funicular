const wipe = document.querySelector(".wipe");
const pages = [...document.querySelectorAll(".page")];
const navLinks = [...document.querySelectorAll("[data-page]")];
let isTransitioning = false;

function showPage(pageName) {
  if (isTransitioning) return;

  const currentPage = document.querySelector(".page.is-active");
  const nextPage = document.querySelector(`[data-page-name="${pageName}"]`);
  if (!nextPage || nextPage === currentPage) return;

  isTransitioning = true;
  wipe.classList.remove("is-running");
  void wipe.offsetWidth;
  wipe.classList.add("is-running");

  const switchAt = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 520;

  window.setTimeout(() => {
    pages.forEach((page) => {
      const isNext = page === nextPage;
      page.hidden = !isNext;
      page.classList.toggle("is-active", isNext);
      page.setAttribute("aria-hidden", String(!isNext));
    });

    document.querySelectorAll(".nav__link").forEach((link) => {
      link.classList.toggle("is-active", link.dataset.page === pageName);
    });

    history.replaceState(null, "", `#${pageName}`);
  }, switchAt);

  window.setTimeout(() => {
    wipe.classList.remove("is-running");
    isTransitioning = false;
  }, 1100);
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => showPage(link.dataset.page));
});

const initialPage = location.hash.slice(1);
if (["home", "work", "about"].includes(initialPage)) {
  const target = document.querySelector(`[data-page-name="${initialPage}"]`);
  if (target) {
    pages.forEach((page) => {
      const isTarget = page === target;
      page.hidden = !isTarget;
      page.classList.toggle("is-active", isTarget);
    });
    document.querySelectorAll(".nav__link").forEach((link) => {
      link.classList.toggle("is-active", link.dataset.page === initialPage);
    });
  }
}
