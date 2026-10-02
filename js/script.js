(function() {
    // Sticky navbar shadow effect
    const navbar = document.getElementById('mainNavbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 20) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Search button interaction
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Simulate search feedback
            alert('✨ Search feature ready! (demo)');
        });
    }

    // Favorite button micro-interaction
    const favBtn = document.querySelector('.btn-fav');
    if (favBtn) {
        favBtn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-regular')) {
                icon.classList.replace('fa-regular', 'fa-solid');
                icon.style.color = '#dc2626';
            } else {
                icon.classList.replace('fa-solid', 'fa-regular');
                icon.style.color = 'inherit';
            }
        });
    }

    // Animate stats on scroll
    const statNumbers = document.querySelectorAll('.stat-item h3');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.3 });

    statNumbers.forEach(el => {
        el.style.opacity = '0.6';
        el.style.transition = 'opacity 0.6s, transform 0.6s';
        el.style.transform = 'translateY(10px)';
        observer.observe(el);
        // After a small delay show full
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 300);
    });

})();

/* =========================================================
   SERVICES PAGE - INTERACTIONS
   ========================================================= */

(function () {
    "use strict";

    // ===== Sticky navbar shadow =====
    const navbar = document.getElementById("mainNavbar");
    if (navbar) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 20) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        });
    }

    // ===== Smooth scroll for internal anchor links =====
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (targetId === "#" || targetId === "") return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // ===== Service card reveal on scroll =====
    const serviceCards = document.querySelectorAll(".service-card");

    if ("IntersectionObserver" in window && serviceCards.length) {
        const cardObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";
                        cardObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
        );

        serviceCards.forEach(function (card, index) {
            card.style.opacity = "0";
            card.style.transform = "translateY(30px)";
            card.style.transition =
                "opacity 0.6s ease " +
                index * 0.08 +
                "s, transform 0.6s ease " +
                index * 0.08 +
                "s, box-shadow 0.3s ease, border-color 0.3s ease";
            cardObserver.observe(card);
        });
    }

    // ===== Process step reveal =====
    const processSteps = document.querySelectorAll(".process-step");

    if ("IntersectionObserver" in window && processSteps.length) {
        const stepObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";
                        stepObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );

        processSteps.forEach(function (step, index) {
            step.style.opacity = "0";
            step.style.transform = "translateY(25px)";
            step.style.transition =
                "opacity 0.6s ease " +
                index * 0.12 +
                "s, transform 0.6s ease " +
                index * 0.12 +
                "s";
            stepObserver.observe(step);
        });
    }

    // ===== Favorite button micro-interaction =====
    const favBtn = document.querySelector(".btn-fav");
    if (favBtn) {
        favBtn.addEventListener("click", function () {
            const icon = this.querySelector("i");
            if (!icon) return;

            if (icon.classList.contains("fa-regular")) {
                icon.classList.replace("fa-regular", "fa-solid");
                icon.style.color = "#dc2626";
            } else {
                icon.classList.replace("fa-solid", "fa-regular");
                icon.style.color = "inherit";
            }
        });
    }

    // ===== Service link hover ripple (optional visual feedback) =====
    document.querySelectorAll(".service-link").forEach(function (link) {
        link.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href === "#") {
                e.preventDefault();
                // Small feedback for demo links
                this.style.transform = "translateX(4px)";
                setTimeout(() => {
                    this.style.transform = "translateX(0)";
                }, 200);
            }
        });
    });
})();
/* =========================================================
   CONTACT PAGE - INTERACTIONS
   ========================================================= */

(function () {
    "use strict";

    // ===== Sticky navbar shadow =====
    const navbar = document.getElementById("mainNavbar");
    if (navbar) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 20) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        });
    }

    // ===== Favorite button micro-interaction =====
    const favBtn = document.querySelector(".btn-fav");
    if (favBtn) {
        favBtn.addEventListener("click", function () {
            const icon = this.querySelector("i");
            if (!icon) return;

            if (icon.classList.contains("fa-regular")) {
                icon.classList.replace("fa-regular", "fa-solid");
                icon.style.color = "#dc2626";
            } else {
                icon.classList.replace("fa-solid", "fa-regular");
                icon.style.color = "inherit";
            }
        });
    }

    // ===== Contact form validation & submission =====
    const contactForm = document.getElementById("contactForm");
    const formSuccess = document.getElementById("formSuccess");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            e.stopPropagation();

            let isValid = true;

            // Validate each required field
            const requiredFields = contactForm.querySelectorAll("[required]");

            requiredFields.forEach(function (field) {
                if (!field.checkValidity()) {
                    field.classList.add("is-invalid");
                    isValid = false;
                } else {
                    field.classList.remove("is-invalid");
                    field.classList.add("is-valid");
                }
            });

            // Additional email validation
            const emailField = document.getElementById("email");
            if (emailField && emailField.value) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(emailField.value)) {
                    emailField.classList.add("is-invalid");
                    isValid = false;
                }
            }

            if (!isValid) {
                // Scroll to first invalid field
                const firstInvalid = contactForm.querySelector(".is-invalid");
                if (firstInvalid) {
                    firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
                    firstInvalid.focus();
                }
                return;
            }

            // ===== Simulate form submission =====
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML =
                '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Sending...';

            // Simulate network delay
            setTimeout(function () {
                // Reset button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;

                // Show success message
                if (formSuccess) {
                    formSuccess.classList.remove("d-none");
                    formSuccess.scrollIntoView({ behavior: "smooth", block: "center" });

                    // Hide after 6 seconds
                    setTimeout(function () {
                        formSuccess.classList.add("d-none");
                    }, 6000);
                }

                // Reset form
                contactForm.reset();
                contactForm.querySelectorAll(".is-valid").forEach(function (el) {
                    el.classList.remove("is-valid");
                });

                // Re-disable all selects to default
                const subjectSelect = document.getElementById("subject");
                if (subjectSelect) {
                    subjectSelect.selectedIndex = 0;
                }
            }, 1400);
        });

        // Real-time validation feedback
        contactForm.querySelectorAll("input, select, textarea").forEach(function (field) {
            field.addEventListener("blur", function () {
                if (this.hasAttribute("required")) {
                    if (this.checkValidity()) {
                        this.classList.remove("is-invalid");
                        this.classList.add("is-valid");
                    } else if (this.value !== "") {
                        this.classList.add("is-invalid");
                    }
                }
            });

            field.addEventListener("input", function () {
                if (this.classList.contains("is-invalid") && this.checkValidity()) {
                    this.classList.remove("is-invalid");
                    this.classList.add("is-valid");
                }
            });
        });
    }

    // ===== Smooth scroll for anchor links =====
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (targetId === "#" || targetId === "") return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    // ===== Animate contact info items on scroll =====
    const infoItems = document.querySelectorAll(".contact-info-item");

    if ("IntersectionObserver" in window && infoItems.length) {
        const infoObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateX(0)";
                        infoObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );

        infoItems.forEach(function (item, index) {
            item.style.opacity = "0";
            item.style.transform = "translateX(20px)";
            item.style.transition =
                "opacity 0.5s ease " + index * 0.1 + "s, transform 0.5s ease " + index * 0.1 + "s";
            infoObserver.observe(item);
        });
    }

    // ===== Animate quick contact items on load =====
    const quickItems = document.querySelectorAll(".quick-contact-item");
    quickItems.forEach(function (item, index) {
        item.style.opacity = "0";
        item.style.transform = "translateY(10px)";
        item.style.transition =
            "opacity 0.5s ease " + (0.3 + index * 0.1) + "s, transform 0.5s ease " + (0.3 + index * 0.1) + "s";
        setTimeout(function () {
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
        }, 100);
    });
})();

/* =========================================================
   PROPERTIES PAGE - FILTERING, SORTING & INTERACTIONS
   ========================================================= */

(function () {
    "use strict";

    // ===== Sticky navbar shadow =====
    const navbar = document.getElementById("mainNavbar");
    if (navbar) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 20) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        });
    }

    // ===== Element references =====
    const propertyGrid = document.getElementById("propertyGrid");
    const propertyItems = Array.from(document.querySelectorAll(".property-item"));
    const resultsCount = document.getElementById("resultsCount");
    const noResults = document.getElementById("noResults");
    const sortBy = document.getElementById("sortBy");

    const searchLocation = document.getElementById("searchLocation");
    const filterType = document.getElementById("filterType");
    const filterBeds = document.getElementById("filterBeds");
    const filterPrice = document.getElementById("filterPrice");

    const applyBtn = document.getElementById("applyFilters");
    const resetBtn = document.getElementById("resetFilters");
    const clearAllBtn = document.getElementById("clearAllFilters");

    // ===== Store original order for "default" sort =====
    const originalOrder = propertyItems.slice();

    // ===== Filter Logic =====
    function applyFilters() {
        const locationValue = searchLocation ? searchLocation.value.trim().toLowerCase() : "";
        const typeValue = filterType ? filterType.value : "all";
        const bedsValue = filterBeds ? filterBeds.value : "all";
        const priceValue = filterPrice ? filterPrice.value : "all";

        let visibleCount = 0;

        propertyItems.forEach(function (item) {
            const itemType = item.dataset.type;
            const itemBeds = parseInt(item.dataset.beds, 10);
            const itemPrice = parseInt(item.dataset.price, 10);
            const itemLocation = item.dataset.location.toLowerCase();

            let matches = true;

            // Location filter
            if (locationValue && !itemLocation.includes(locationValue)) {
                matches = false;
            }

            // Type filter
            if (typeValue !== "all" && itemType !== typeValue) {
                matches = false;
            }

            // Beds filter
            if (bedsValue !== "all") {
                const minBeds = parseInt(bedsValue, 10);
                if (itemBeds < minBeds) {
                    matches = false;
                }
            }

            // Price filter
            if (priceValue !== "all") {
                const parts = priceValue.split("-");
                const minPrice = parseInt(parts[0], 10);
                const maxPrice = parseInt(parts[1], 10);
                if (itemPrice < minPrice || itemPrice > maxPrice) {
                    matches = false;
                }
            }

            if (matches) {
                item.style.display = "";
                visibleCount++;
            } else {
                item.style.display = "none";
            }
        });

        // Update results count
        if (resultsCount) {
            resultsCount.textContent = visibleCount;
        }

        // Show/hide no results message
        if (noResults) {
            if (visibleCount === 0) {
                noResults.classList.remove("d-none");
            } else {
                noResults.classList.add("d-none");
            }
        }
    }

    // ===== Sort Logic =====
    function applySort() {
        if (!sortBy || !propertyGrid) return;

        const sortValue = sortBy.value;
        let sortedItems = propertyItems.slice();

        switch (sortValue) {
            case "price-low":
                sortedItems.sort(function (a, b) {
                    return parseInt(a.dataset.price, 10) - parseInt(b.dataset.price, 10);
                });
                break;
            case "price-high":
                sortedItems.sort(function (a, b) {
                    return parseInt(b.dataset.price, 10) - parseInt(a.dataset.price, 10);
                });
                break;
            case "beds":
                sortedItems.sort(function (a, b) {
                    return parseInt(b.dataset.beds, 10) - parseInt(a.dataset.beds, 10);
                });
                break;
            case "newest":
                sortedItems.sort(function (a, b) {
                    return new Date(b.dataset.date) - new Date(a.dataset.date);
                });
                break;
            default:
                sortedItems = originalOrder.slice();
                break;
        }

        // Re-append in sorted order
        sortedItems.forEach(function (item) {
            propertyGrid.appendChild(item);
        });
    }

    // ===== Event Listeners =====
    if (applyBtn) {
        applyBtn.addEventListener("click", function (e) {
            e.preventDefault();
            applyFilters();
        });
    }

    // Live filtering on Enter key in location input
    if (searchLocation) {
        searchLocation.addEventListener("keypress", function (e) {
            if (e.key === "Enter") {
                e.preventDefault();
                applyFilters();
            }
        });
    }

    // Live filtering on select change
    [filterType, filterBeds, filterPrice].forEach(function (select) {
        if (select) {
            select.addEventListener("change", applyFilters);
        }
    });

    // Sort change
    if (sortBy) {
        sortBy.addEventListener("change", function () {
            applySort();
            applyFilters();
        });
    }

    // Reset filters
    function resetAllFilters() {
        if (searchLocation) searchLocation.value = "";
        if (filterType) filterType.value = "all";
        if (filterBeds) filterBeds.value = "all";
        if (filterPrice) filterPrice.value = "all";
        if (sortBy) sortBy.value = "default";
        applySort();
        applyFilters();
    }

    if (resetBtn) {
        resetBtn.addEventListener("click", function (e) {
            e.preventDefault();
            resetAllFilters();
        });
    }

    if (clearAllBtn) {
        clearAllBtn.addEventListener("click", function (e) {
            e.preventDefault();
            resetAllFilters();
        });
    }

    // ===== Favorite Buttons =====
    document.querySelectorAll(".favorite-btn").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();

            const icon = this.querySelector("i");
            if (!icon) return;

            if (icon.classList.contains("fa-regular")) {
                icon.classList.replace("fa-regular", "fa-solid");
                this.classList.add("active");
            } else {
                icon.classList.replace("fa-solid", "fa-regular");
                this.classList.remove("active");
            }
        });
    });

    // ===== Navbar Favorites Button =====
    const navFavBtn = document.querySelector(".btn-fav");
    if (navFavBtn) {
        navFavBtn.addEventListener("click", function () {
            const icon = this.querySelector("i");
            if (!icon) return;

            if (icon.classList.contains("fa-regular")) {
                icon.classList.replace("fa-regular", "fa-solid");
                icon.style.color = "#dc2626";
            } else {
                icon.classList.replace("fa-solid", "fa-regular");
                icon.style.color = "inherit";
            }
        });
    }

    // ===== Property card reveal on scroll =====
    if ("IntersectionObserver" in window && propertyItems.length) {
        const cardObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";
                        cardObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
        );

        propertyItems.forEach(function (card, index) {
            card.style.opacity = "0";
            card.style.transform = "translateY(25px)";
            card.style.transition =
                "opacity 0.5s ease " +
                Math.min(index * 0.08, 0.4) +
                "s, transform 0.5s ease " +
                Math.min(index * 0.08, 0.4) +
                "s";
            cardObserver.observe(card);
        });
    }

    // ===== Pagination interaction (demo) =====
    document.querySelectorAll(".pagination .page-link").forEach(function (link) {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const pageItem = this.closest(".page-item");
            if (pageItem && pageItem.classList.contains("disabled")) return;
            if (pageItem && pageItem.classList.contains("active")) return;

            // Remove active from all
            document.querySelectorAll(".pagination .page-item").forEach(function (item) {
                item.classList.remove("active");
            });

            // Add active to clicked (if not the prev/next arrows)
            if (pageItem && this.textContent.trim() !== "") {
                pageItem.classList.add("active");
            }

            // Scroll to top of grid smoothly
            const gridSection = document.getElementById("properties-grid");
            if (gridSection) {
                gridSection.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    // ===== Initial state =====
    applyFilters();
})();