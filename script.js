/*==============================
    HAMBURGER MENU
===============================*/

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {

    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');

}

/*==============================
    ACTIVE MENU SAAT SCROLL
===============================*/

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {

    sections.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){

            navLinks.forEach(link => {
                link.classList.remove('active');
            });

            document.querySelector('header nav a[href*=' + id + ']')
            .classList.add('active');

        }

    });

    /* Tutup menu saat scroll */

    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');

}

/*==============================
    ANIMASI MUNCUL SAAT SCROLL
===============================*/

const cards = document.querySelectorAll(
'.skill-box, .portfolio-box, .about-content, .home-content'
);

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add('show');

        }

    });

},{
    threshold:0.2
});

cards.forEach(card=>{

    observer.observe(card);

});