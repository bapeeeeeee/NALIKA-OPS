
document.addEventListener("DOMContentLoaded", () => {
  // Menandai halaman aktif pada navigasi
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-menu a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Efek navbar ketika halaman digulir
  const navbar = document.querySelector(".navbar");

  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 30);
    });
  }

  // Animasi elemen saat masuk ke layar
  const animatedElements = document.querySelectorAll(
    ".intro, .destination-card, .booking-cta"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    animatedElements.forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }

  // Tahun otomatis pada footer
  const footerCopyright = document.querySelector(".footer-bottom span");

  if (footerCopyright) {
    footerCopyright.textContent =
      `© ${new Date().getFullYear()} Nalika Trip. All Rights Reserved.`;
  }
});

