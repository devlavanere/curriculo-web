document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const printBtn = document.getElementById("print-btn");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  const setThemeIcon = (isLight) => {
    themeIcon.classList.toggle("fa-moon", isLight);
    themeIcon.classList.toggle("fa-sun", !isLight);
  };

  // 1. Tema salvo no localStorage
  const savedTheme = localStorage.getItem("resume-theme");
  if (savedTheme === "light") {
    root.setAttribute("data-theme", "light");
    setThemeIcon(true);
  }

  themeToggle.addEventListener("click", () => {
    const isLight = root.getAttribute("data-theme") === "light";
    if (isLight) {
      root.removeAttribute("data-theme");
      localStorage.setItem("resume-theme", "dark");
      setThemeIcon(false);
    } else {
      root.setAttribute("data-theme", "light");
      localStorage.setItem("resume-theme", "light");
      setThemeIcon(true);
    }
  });

  // 2. Filtro de projetos por categoria
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.dataset.filter;
      projectCards.forEach((card) => {
        const matches = category === "all" || card.dataset.category === category;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // 3. Exportação para PDF via impressão nativa
  printBtn.addEventListener("click", () => {
    window.print();
  });
});