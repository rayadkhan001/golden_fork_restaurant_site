// NAVBAR SCROLL EFFECT
window.addEventListener('scroll', function() {
    let navbar = document.querySelector('.navbar');

    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


// BACK TO TOP BUTTON
document.querySelector('#to-top').addEventListener('click', () => {

    let topInterval = setInterval(() => {

        let ArrowTop =
            document.body.scrollTop > 0
                ? document.body
                : document.documentElement;

        if (ArrowTop.scrollTop > 0) {
            ArrowTop.scrollTop -= 50;
        }

        if (ArrowTop.scrollTop < 1) {
            clearInterval(topInterval);
        }

    }, 10);

}, false);


// SHOW / HIDE TOP BUTTON
function showscroll() {

    let topButton = document.getElementById('to-top');

    if (
        document.body.scrollTop > 100 ||
        document.documentElement.scrollTop > 100
    ) {
        topButton.classList.add('show');
    } else {
        topButton.classList.remove('show');
    }
}

window.onscroll = () => {
    showscroll();
};


// NAVBAR TOGGLE (FIXED)
const menuIcon = document.getElementById('menu_icon');
const menuBtn = document.getElementById('menu_btn');
const navLinks = document.getElementById('nav_links');

menuBtn.addEventListener('click', () => {

    // FIXED: use "open" (matches CSS)
    navLinks.classList.toggle('open');

    const isOpen = navLinks.classList.contains('open');

    menuIcon.setAttribute(
        'class',
        isOpen ? 'ri-close-line' : 'ri-menu-line'
    );

});