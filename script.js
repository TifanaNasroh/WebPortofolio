// Tahun footer otomatis mengikuti tahun saat website dibuka.
document.getElementById("year").textContent = new Date().getFullYear();

// Menandai menu navigasi sesuai section yang sedang terlihat.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navbar .nav-link");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 130;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});

// Setelah menu dipilih di HP, navbar otomatis menutup.
const navMenu = document.getElementById("mainNav");
document.querySelectorAll(".navbar .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 992 && navMenu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
});
