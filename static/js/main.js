document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("open");
            toggle.setAttribute("aria-expanded", String(isOpen));
            toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        });

        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    const shareButton = document.getElementById("shareQuote");
    if (shareButton) {
        shareButton.addEventListener("click", async () => {
            const text = "Every question is an opportunity to learn something new. — Incredible Academy";
            if (navigator.share) {
                try { await navigator.share({ title: "Incredible Academy", text }); }
                catch (error) { /* User cancelled sharing. */ }
            } else if (navigator.clipboard) {
                try {
                    await navigator.clipboard.writeText(text);
                    shareButton.textContent = "Copied!";
                    setTimeout(() => { shareButton.innerHTML = 'Share thought <span>↗</span>'; }, 1800);
                } catch (error) {
                    shareButton.textContent = "Copy not available";
                }
            } else {
                shareButton.textContent = "Sharing unavailable";
            }
        });
    }
});
