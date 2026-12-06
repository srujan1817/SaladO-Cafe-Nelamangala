document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', isOpen);
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                navLinks.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // --- Menu Diet Filtering (All / Veg / Non-Veg) ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuColumns = document.querySelectorAll('.diet-column');

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            filterButtons.forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            menuColumns.forEach((column) => {
                if (filterValue === 'all') {
                    column.classList.remove('hidden');
                } else {
                    const itemDiet = column.getAttribute('data-diet');
                    if (itemDiet === filterValue) {
                        column.classList.remove('hidden');
                    } else {
                        column.classList.add('hidden');
                    }
                }
            });
        });
    });
});