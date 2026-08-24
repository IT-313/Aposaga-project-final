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
})();s