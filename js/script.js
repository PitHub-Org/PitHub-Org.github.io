// PitHub Dark-Light Mode Theme 
(() => {
    "use strict";
    const root = document.documentElement;
    const THEME_KEY = "pithub-theme";
    const themeButtons = document.querySelectorAll(".theme-toggle");
    const preferredTheme = window.matchMedia(
        "(prefers-color-scheme: light)"
    ).matches ? "light" : "dark";

    function getSavedTheme() {
        try {
            const savedTheme = localStorage.getItem(THEME_KEY);

            return savedTheme === "light" || savedTheme === "dark"
                ? savedTheme
                : preferredTheme;
        } catch (error) {
            return preferredTheme;
        }
    }

    function setTheme(theme, animate = false) {
        if (theme !== "light" && theme !== "dark") {
            theme = "dark";
        }
        if (animate) {
            root.classList.add("theme-transition");
        } else {
            root.classList.remove("theme-transition");
        }
        root.dataset.theme = theme;
        themeButtons.forEach((button) => {
            const icon = button.querySelector(".theme-icon");
            if (icon) {
                icon.src = theme === "dark"
                    ? "/assets/logo/dark-mode.png"
                    : "/assets/logo/light-mode.png";
            }
            const label = theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode";
            button.setAttribute("aria-label", label);
            button.title = label;
        });
    }
    const initialTheme = getSavedTheme();
    setTheme(initialTheme, false);
    themeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const currentTheme = root.dataset.theme;
            const nextTheme = currentTheme === "dark"
                ? "light"
                : "dark";
            try {
                localStorage.setItem(THEME_KEY, nextTheme);
            } catch (error) {
                console.warn("Unable to save theme preference.", error);
            }
            setTheme(nextTheme, true);
        });
    });
    window.addEventListener("storage", (event) => {
        if (event.key === THEME_KEY) {
            const updatedTheme =
                event.newValue === "light" ? "light" : "dark";
            setTheme(updatedTheme, true);
        }
    });
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");
    if (menuButton && nav) {
        menuButton.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("open");
            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });
    }
})();
