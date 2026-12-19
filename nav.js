document.addEventListener("DOMContentLoaded", () => {
    // Locate script element to read page configuration parameters
    const currentScript = document.querySelector('script[src*="nav.js"]');

    // Default to true unless explicitly set to "false"
    const showHeader = currentScript
        ? currentScript.getAttribute("data-header") !== "false"
        : true;

    // Setup the layout wrapper on the body
    document.body.classList.add("site-wrapper");

    // Inject the CSS stylesheet if it is not already present
    if (!document.querySelector('link[href*="style.css"]')) {
        const cssLink = document.createElement("link");
        cssLink.rel = "stylesheet";
        cssLink.href = "css/style.css";
        document.head.appendChild(cssLink);
    }

    // Inject the Header at the top of the body
    if (showHeader) {
        const headerHTML = `
        <header class="directory-tabs" style="display: flex;">
          <h1>OnWatchShenanigans</h1>
          <div>  
            <a href="/OWS/index.html">🏠 Home</a>
            <a href="mailto:davidgrinager@gmail.com?subject=Shenanigan Suggestion&body=Shenanigan Title: %0D%0A %0D%0AHow do you play this shenanigan?:">
              🤔 Suggest A Shenanigan
            </a>
          </div>
        </header>`;
        document.body.insertAdjacentHTML("afterbegin", headerHTML);
    }

    // Navigation menu functionality
    const navHeader = document.querySelector(".nav-header");

    if (navHeader) {
        const nav = navHeader.querySelector(".nav-links");

        if (nav) {
            if (!nav.id) {
                nav.id = "primary-navigation";
            }

            if (!nav.getAttribute("aria-label")) {
                nav.setAttribute("aria-label", "Primary navigation");
            }

            let toggle = navHeader.querySelector(".nav-toggle");

            if (!toggle) {
                toggle = document.createElement("button");
                toggle.className = "nav-toggle";
                toggle.type = "button";
                toggle.setAttribute("aria-controls", nav.id);
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", "Open navigation menu");
                toggle.innerHTML = `
                    <span class="nav-toggle-icon" aria-hidden="true"></span>
                `;

                nav.before(toggle);
            }

            const mobileQuery = window.matchMedia("(max-width: 900px)");

            const closeMenu = (restoreFocus = false) => {
                navHeader.classList.remove("nav-open");
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", "Open navigation menu");

                if (restoreFocus) {
                    toggle.focus();
                }
            };

            toggle.addEventListener("click", () => {
                const isOpening = toggle.getAttribute("aria-expanded") !== "true";

                navHeader.classList.toggle("nav-open", isOpening);
                toggle.setAttribute("aria-expanded", String(isOpening));
                toggle.setAttribute(
                    "aria-label",
                    isOpening ? "Close navigation menu" : "Open navigation menu"
                );
            });

            nav.addEventListener("click", (event) => {
                if (event.target.closest("a")) {
                    closeMenu();
                }
            });

            document.addEventListener("keydown", (event) => {
                if (
                    event.key === "Escape" &&
                    navHeader.classList.contains("nav-open")
                ) {
                    closeMenu(true);
                }
            });

            document.addEventListener("click", (event) => {
                if (
                    mobileQuery.matches &&
                    navHeader.classList.contains("nav-open") &&
                    !navHeader.contains(event.target)
                ) {
                    closeMenu();
                }
            });

            const resetOnBreakpointChange = () => closeMenu();

            if (mobileQuery.addEventListener) {
                mobileQuery.addEventListener("change", resetOnBreakpointChange);
            } else {
                mobileQuery.addListener(resetOnBreakpointChange);
            }

            const currentPage =
                location.pathname.split("/").pop() || "index.html";

            nav.querySelectorAll("a[href]").forEach((link) => {
                const linkPage = new URL(
                    link.href,
                    location.href
                ).pathname.split("/").pop();

                if (linkPage === currentPage) {
                    link.setAttribute("aria-current", "page");
                }
            });
        }
    }
});
