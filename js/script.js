const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

function menu(open) {
    if (open) {
        menuBtn.classList.add('active');
        navLinks.classList.add('open');
    } else {
        menuBtn.classList.remove('active');
        navLinks.classList.remove('open');
    }
}

menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('open');
    if (isOpen) {
        menu(false);
    } else {
        menu(true);
    }
});

navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => menu(false));
});
