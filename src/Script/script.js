const topNav = document.getElementById("top-nav");
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const yearEl = document.getElementById("current-year");

function updateNavOnScroll() {
  if (!topNav) return;

  if (window.scrollY > 20) {
    topNav.classList.add("bg-slate-950/90", "backdrop-blur", "border-white/10");
    topNav.classList.remove("bg-transparent", "border-transparent");
  } else {
    topNav.classList.remove("bg-slate-950/90", "backdrop-blur", "border-white/10");
    topNav.classList.add("bg-transparent", "border-transparent");
  }
}

function setMenuIcon(isOpen) {
  if (!menuToggle) return;
  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
}

function closeMobileMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.add("hidden");
  setMenuIcon(false);
}

function initMobileMenu() {
  if (!menuToggle || !mobileMenu) return;

  menuToggle.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.contains("hidden");
    mobileMenu.classList.toggle("hidden", !isHidden);
    setMenuIcon(isHidden);
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({ top: y, behavior: "smooth" });
      closeMobileMenu();
    });
  });
}

function initYear() {
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

window.addEventListener("scroll", updateNavOnScroll, { passive: true });

initMobileMenu();
initSmoothScroll();
initYear();
updateNavOnScroll();
