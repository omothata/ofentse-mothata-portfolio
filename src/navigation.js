const navigationContainers = document.querySelectorAll("[data-navigation]");

for (const container of navigationContainers) {
  const navigationUrl = new URL("../components/navigation.html", import.meta.url);
  const response = await fetch(navigationUrl);

  if (!response.ok) {
    throw new Error(`Unable to load navigation: ${response.status}`);
  }

  container.innerHTML = await response.text();

  const currentPage = container.dataset.currentPage;
  const currentLink = container.querySelector(`[data-page="${currentPage}"]`);
  currentLink?.setAttribute("aria-current", "page");

}
