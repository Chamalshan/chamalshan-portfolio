document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('section');

    function hideAllSections() {
        sections.forEach(function (section) {
            section.style.display = 'none';
        });
    }

    function showSection(sectionId) {
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.style.display = 'block';
        }
    }

    function handleNavLinkClick(link) {
        const targetSectionId = link.getAttribute('href').substring(1);
        hideAllSections();
        showSection(targetSectionId);

        navLinks.forEach(function (otherLink) {
            otherLink.classList.remove('active');
        });
        link.classList.add('active');
    }

    navLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            handleNavLinkClick(link);
        });
    });

    // Render works from data/works.js
    const grid = document.getElementById('works-grid');
    if (grid && typeof works !== 'undefined') {
        works.forEach(function (w) {
            const card = document.createElement('div');
            card.className = 'card-item';
            const img = w.image ? '<img src="' + w.image + '" alt="">' : '';
            const title = w.link ? '<a href="' + w.link + '" target="_blank" rel="noopener">' + w.title + '</a>' : w.title;
            card.innerHTML = img + '<h3>' + title + '</h3><p>' + w.category + '</p>';
            grid.appendChild(card);
        });
    }

    // Buttons that jump to a section
    document.querySelectorAll('[data-goto]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const link = document.querySelector('.navbar-nav .nav-link[href="#' + btn.dataset.goto + '"]');
            if (link) handleNavLinkClick(link);
        });
    });

    // Simulate a click on the "Home" link to load the section on page load
    const homeLink = document.querySelector('.navbar-nav .nav-link[href="#home"]');
    if (homeLink) {
        handleNavLinkClick(homeLink);
    }
});
