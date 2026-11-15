(() => {
  const mount = document.getElementById("site-header");
  if (!mount) return;

  const onHomePage = !/\/dist\//.test(window.location.pathname);
  const page = (path) => `${onHomePage ? "dist/" : ""}${path}`;
  const home = onHomePage ? "index.html" : "../index.html";
  const projectItems = [
    ["All projects", "portfolio.html"],
    ["Baseball", "portfolio.html?project=baseball"],
    ["Bottles", "portfolio.html?project=bottles"],
    ["Balloons", "portfolio.html?project=balloons"],
    ["Crochet", "portfolio.html?project=crochet"],
    ["Macramé & Raku", "portfolio.html?project=macrame"],
    ["Other work", "portfolio.html?project=other"]
  ];

  mount.innerHTML = `
    <header class="site-header">
      <a class="site-brand" href="${home}">Daniel Moder</a>
      <button class="site-menu-toggle" type="button" aria-expanded="false" aria-controls="site-navigation">
        <span class="site-sr-only">Toggle navigation</span><span aria-hidden="true">☰</span>
      </button>
      <nav id="site-navigation" class="site-navigation" aria-label="Main navigation">
        <ul class="site-nav-list">
          <li class="site-projects">
            <button class="site-projects-toggle" type="button" aria-haspopup="true" aria-expanded="false">
              Portfolio <span aria-hidden="true">▾</span>
            </button>
            <ul class="site-projects-menu" aria-label="Portfolio projects">
              ${projectItems.map(([label, pathName]) => `<li><a href="${page(pathName)}">${label}</a></li>`).join("")}
            </ul>
          </li>
          <li><a href="${page("about_me.html")}">About</a></li>
          <li><a href="${page("contact.html")}">Contact</a></li>
        </ul>
      </nav>
    </header>
    <style>
      .site-header { position: relative; z-index: 30; display: flex; align-items: center; justify-content: space-between; padding: 2.5rem 0 .25rem; }
      .site-header a { color: inherit; text-decoration: none; font-size: 1.5rem; }
      .site-header a:hover, .site-header a:focus-visible { text-decoration: underline; }
      .site-brand, .site-header button { color: inherit; font: inherit; font-size: 1.5rem; }
      .site-menu-toggle, .site-projects-toggle { border: 0; background: transparent; cursor: pointer; padding: .25rem 0; }
      .site-menu-toggle { display: none; }
      .site-nav-list, .site-projects-menu { list-style: none; margin: 0; padding: 0; }
      .site-nav-list { display: flex; align-items: center; gap: 1.25rem; }
      .site-projects { position: relative; }
      .site-projects-menu { display: none; position: absolute; z-index: 40; top: 100%; right: 0; min-width: 13rem; padding: .5rem 0; border: 1px solid currentColor; background: white; color: black; }
      .site-projects-menu a { display: block; padding: .5rem 1rem; white-space: nowrap; }
      .site-projects:hover .site-projects-menu, .site-projects:focus-within .site-projects-menu, .site-projects.is-open .site-projects-menu { display: block; }
      .site-sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; }
      @media (prefers-color-scheme: dark) { .site-projects-menu { background: black; color: white; } }
      @media (max-width: 767px) {
        .site-header { flex-wrap: wrap; }
        .site-menu-toggle { display: block; }
        .site-navigation { display: none; flex-basis: 100%; }
        .site-navigation.is-open { display: block; }
        .site-nav-list { align-items: stretch; flex-direction: column; gap: .5rem; padding-top: 1rem; }
        .site-projects-menu { position: static; border: 0; padding-left: 1rem; }
      }
    </style>`;

  const navigation = mount.querySelector(".site-navigation");
  const menuToggle = mount.querySelector(".site-menu-toggle");
  const projectsDropdown = mount.querySelector(".site-projects");
  const projectsToggle = mount.querySelector(".site-projects-toggle");

  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  projectsToggle.addEventListener("click", () => {
    const isOpen = projectsDropdown.classList.toggle("is-open");
    projectsToggle.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("click", (event) => {
    if (!projectsDropdown.contains(event.target)) {
      projectsDropdown.classList.remove("is-open");
      projectsToggle.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      projectsDropdown.classList.remove("is-open");
      projectsToggle.setAttribute("aria-expanded", "false");
    }
  });
})();
