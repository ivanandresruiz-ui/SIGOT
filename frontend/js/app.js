const searchInput = document.querySelector("#experience-search");
const themeFilter = document.querySelector("#theme-filter");
const cards = [...document.querySelectorAll(".experience-card")];
const emptyState = document.querySelector("#empty-state");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

function filterExperiences() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  const theme = themeFilter.value;
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesText = card.dataset.search.toLocaleLowerCase("es").includes(query);
    const matchesTheme = theme === "all" || card.dataset.theme === theme;
    const isVisible = matchesText && matchesTheme;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", filterExperiences);
themeFilter.addEventListener("change", filterExperiences);

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  mainNav.classList.toggle("is-open", !isExpanded);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    mainNav.classList.remove("is-open");
  }
});