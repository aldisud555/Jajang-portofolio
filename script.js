// Animasi saat halaman dibuka
document.addEventListener("DOMContentLoaded", function () {

    // Efek muncul pada bagian website
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.15
    });

    sections.forEach(function(section) {
        observer.observe(section);
    });

    // Pesan saat tombol project diklik
    const projectButton = document.querySelector('a[href="#projects"]');

    if (projectButton) {
        projectButton.addEventListener("click", function() {
            console.log("Welcome to Nicky's Projects!");
        });
    }

    // Tahun otomatis pada footer
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.textContent =
            "© " + new Date().getFullYear() +
            " Nicky. All Rights Reserved.";
    }

    console.log("Portfolio Nicky berhasil dijalankan!");
});
