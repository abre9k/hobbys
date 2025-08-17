// Vor allem anderen im Script
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual'; // verhindert, dass der Browser die Scrollposition speichert
}

// Dann dein bestehendes window.load Script
window.addEventListener("load", () => {
    const backToTopButton = document.getElementById("backToTop");
    const tiles = document.querySelectorAll(".tile");

    // Back-to-top Button anzeigen/ausblenden
    const toggleBackToTop = () => {
        backToTopButton.classList.toggle("visible", window.scrollY > 200);
    };
    window.addEventListener("scroll", toggleBackToTop);
    toggleBackToTop(); // gleich beim Laden prüfen

    // Klick auf den Button -> sanft nach oben scrollen
    backToTopButton.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Tiles beim Scrollen ein- und ausblenden
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                } else {
                    entry.target.classList.remove("visible");
                }
            });
        },
        {
            threshold: 0,           
            rootMargin: "0px 0px -300px 0px"
        }
    );

    tiles.forEach(tile => observer.observe(tile));
});
