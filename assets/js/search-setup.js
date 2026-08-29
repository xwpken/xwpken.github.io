let searchTheme = determineComputedTheme();
const ninjaKeys = document.querySelector("ninja-keys");

const setSearchResultsVisibility = (query = "") => {
  requestAnimationFrame(() => {
    const actionsList = ninjaKeys.shadowRoot?.querySelector(".actions-list");
    if (actionsList) {
      actionsList.style.display = query.trim() ? "" : "none";
    }
  });
};

ninjaKeys.addEventListener("change", (event) => {
  setSearchResultsVisibility(event.detail?.search ?? "");
});

if (searchTheme === "dark") {
  ninjaKeys.classList.add("dark");
} else {
  ninjaKeys.classList.remove("dark");
}

const openSearchModal = () => {
  // collapse navbarNav if expanded on mobile
  const $navbarNav = $("#navbarNav");
  if ($navbarNav.hasClass("show")) {
    $navbarNav.collapse("hide");
  }
  ninjaKeys.open();
  setSearchResultsVisibility();
};
