document.addEventListener('DOMContentLoaded', () => {
    // Set current copyright year dynamically in the footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Smooth scroll and active highlight for Sample Navigation links
    const navLinks = document.querySelectorAll('.sample-navbar a');
    const contentBlocks = document.querySelectorAll('.content-block');

    navLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                event.preventDefault();
                const targetSection = document.querySelector(targetId);

                navLinks.forEach((item) => item.classList.remove('active-link'));
                link.classList.add('active-link');

                contentBlocks.forEach((block) => block.classList.remove('highlighted'));
                if (targetSection) {
                    targetSection.classList.add('highlighted');
                    targetSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    });

    // Hide broken wireframe images if a file is missing
    const wireframeImages = document.querySelectorAll('.wireframe-image');
    wireframeImages.forEach((img) => {
        img.addEventListener('error', () => {
            img.style.display = 'none';
        });
    });
});