// =========================================================
// SAI PHOTO STUDIO – UI ENHANCEMENTS
// Theme toggle, sticky header, mobile menu, scroll reveal,
// card spotlight, back-to-top and lightbox navigation.
// (Booking logic stays in script.js)
// =========================================================

(function () {
    "use strict";

    var root = document.documentElement;
    var header = document.getElementById("siteHeader");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


    // ================= THEME TOGGLE =================

    var themeToggle = document.getElementById("themeToggle");
    var themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {

        root.setAttribute("data-theme", theme);

        try {
            localStorage.setItem("sai-theme", theme);
        } catch (e) {}

        if (themeMeta) {
            themeMeta.setAttribute("content", theme === "dark" ? "#0D0C0B" : "#F6F2EA");
        }
    }

    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";

            applyTheme(next);

        });
    }


    // ================= HEADER, PROGRESS BAR, BACK TO TOP =================

    var progress = document.getElementById("scrollProgress");
    var backToTop = document.getElementById("backToTop");
    var ticking = false;

    function onScroll() {

        var y = window.scrollY || window.pageYOffset;
        var max = document.documentElement.scrollHeight - window.innerHeight;

        if (header) {
            header.classList.toggle("scrolled", y > 40);
        }

        if (progress && max > 0) {
            progress.style.width = (y / max) * 100 + "%";
        }

        if (backToTop) {
            backToTop.classList.toggle("show", y > 700);
        }

        ticking = false;
    }

    window.addEventListener("scroll", function () {

        if (!ticking) {
            window.requestAnimationFrame(onScroll);
            ticking = true;
        }

    }, { passive: true });

    onScroll();

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({ top: 0, behavior: "smooth" });

        });
    }


    // ================= MOBILE MENU =================

    var menuToggle = document.getElementById("menuToggle");
    var mainNav = document.getElementById("mainNav");

    function setMenu(open) {

        if (!header || !menuToggle) return;

        header.classList.toggle("nav-open", open);

        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

        document.body.style.overflow = open ? "hidden" : "";
    }

    if (menuToggle) {

        menuToggle.addEventListener("click", function () {

            setMenu(!header.classList.contains("nav-open"));

        });
    }

    if (mainNav) {

        mainNav.addEventListener("click", function (event) {

            if (event.target.closest("a")) {
                setMenu(false);
            }

        });
    }

    window.addEventListener("resize", function () {

        if (window.innerWidth > 900) {
            setMenu(false);
        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            setMenu(false);
        }

    });


    // ================= ACTIVE NAV LINK =================

    var navLinks = Array.prototype.slice.call(
        document.querySelectorAll('#mainNav a[href^="#"]:not(.nav-book-mobile)')
    );

    if ("IntersectionObserver" in window && navLinks.length) {

        var sectionObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (!entry.isIntersecting) return;

                navLinks.forEach(function (link) {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );

                });

            });

        }, { rootMargin: "-45% 0px -50% 0px" });

        navLinks.forEach(function (link) {

            var target = document.querySelector(link.getAttribute("href"));

            if (target) {
                sectionObserver.observe(target);
            }

        });
    }


    // ================= SCROLL REVEAL =================

    // Cards inside [data-stagger] containers reveal one after another
    document.querySelectorAll("[data-stagger] > *").forEach(function (el, i) {

        el.classList.add("reveal");
        el.style.setProperty("--d", (i % 3) * 0.1 + "s");

    });

    // Portfolio tiles stagger by row position
    document.querySelectorAll(".portfolio-item").forEach(function (el, i) {

        el.style.setProperty("--d", (i % 3) * 0.1 + "s");

    });

    var revealItems = document.querySelectorAll(".reveal");

    if (reduceMotion || !("IntersectionObserver" in window)) {

        revealItems.forEach(function (el) {
            el.classList.remove("reveal");
        });

    } else {

        var revealObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (!entry.isIntersecting) return;

                var el = entry.target;

                el.classList.add("in");
                revealObserver.unobserve(el);

                // Hand control back to the element's own hover transitions
                setTimeout(function () {
                    el.classList.remove("reveal", "in");
                    el.style.removeProperty("--d");
                }, 1400 + parseFloat(el.style.getPropertyValue("--d") || 0) * 1000);

            });

        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        revealItems.forEach(function (el) {
            revealObserver.observe(el);
        });
    }


    // ================= SERVICE CARD SPOTLIGHT =================

    document.querySelectorAll(".service-card").forEach(function (card) {

        card.addEventListener("pointermove", function (event) {

            var rect = card.getBoundingClientRect();

            card.style.setProperty("--mx", event.clientX - rect.left + "px");
            card.style.setProperty("--my", event.clientY - rect.top + "px");

        });
    });


    // ================= LIGHTBOX NAVIGATION =================

    var photos = Array.prototype.slice.call(
        document.querySelectorAll(".portfolio-item img")
    );

    var modal = document.getElementById("imageModal");
    var modalImage = document.getElementById("modalImage");
    var lbCount = document.getElementById("lbCount");
    var lbPrev = document.getElementById("lbPrev");
    var lbNext = document.getElementById("lbNext");
    var lbClose = document.getElementById("lbClose");
    var current = 0;

    function updateCount() {

        if (lbCount) {
            lbCount.textContent = (current + 1) + " / " + photos.length;
        }
    }

    function showPhoto(index) {

        if (!photos.length || !modalImage) return;

        current = (index + photos.length) % photos.length;

        modalImage.src = photos[current].src;
        modalImage.style.transform = "scale(1)";

        updateCount();
    }

    function lightboxOpen() {

        return modal && modal.style.display === "flex";
    }

    photos.forEach(function (photo, i) {

        photo.addEventListener("click", function () {

            current = i;
            updateCount();

        });
    });

    if (lbPrev) {

        lbPrev.addEventListener("click", function (event) {

            event.stopPropagation();
            showPhoto(current - 1);

        });
    }

    if (lbNext) {

        lbNext.addEventListener("click", function (event) {

            event.stopPropagation();
            showPhoto(current + 1);

        });
    }

    if (lbClose) {

        lbClose.addEventListener("click", function (event) {

            event.stopPropagation();

            if (typeof closeImage === "function") {
                closeImage();
            }

        });
    }

    document.addEventListener("keydown", function (event) {

        if (!lightboxOpen()) return;

        if (event.key === "ArrowLeft") showPhoto(current - 1);
        if (event.key === "ArrowRight") showPhoto(current + 1);

    });

    // Swipe left / right on touch screens
    var touchStartX = null;

    if (modal) {

        modal.addEventListener("touchstart", function (event) {

            touchStartX = event.changedTouches[0].clientX;

        }, { passive: true });

        modal.addEventListener("touchend", function (event) {

            if (touchStartX === null) return;

            var diff = event.changedTouches[0].clientX - touchStartX;

            if (Math.abs(diff) > 60) {
                showPhoto(diff < 0 ? current + 1 : current - 1);
            }

            touchStartX = null;

        }, { passive: true });
    }

})();
