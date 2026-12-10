(() => {
  document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("is-ready");
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-current-year]").forEach(node => {
      node.textContent = year;
    });
  });
})();
