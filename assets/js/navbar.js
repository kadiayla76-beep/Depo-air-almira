
document.addEventListener("DOMContentLoaded", function () {

    const burger = document.getElementById("burger");
    const menu = document.getElementById("menu");

    // Pastikan elemen tersedia
    if (!burger || !menu) {
        console.error("Tombol burger atau menu tidak ditemukan!");
        return;
    }

    // Buka dan tutup menu
    burger.addEventListener("click", function () {

        burger.classList.toggle("open");
        menu.classList.toggle("open");

        const isOpen = menu.classList.contains("open");

        burger.setAttribute("aria-expanded", isOpen);
        burger.setAttribute(
            "aria-label",
            isOpen ? "Tutup menu" : "Buka menu"
        );

    });

    // Tutup menu ketika link diklik
    menu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            burger.classList.remove("open");
            menu.classList.remove("open");

            burger.setAttribute("aria-expanded", "false");
            burger.setAttribute("aria-label", "Buka menu");

        });

    });

});
