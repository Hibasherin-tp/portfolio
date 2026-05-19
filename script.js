var typed= new Typed(".multiple-text",{
    strings:["Web Developer","Full Stack Developer"],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
});
let menuIcons = document.querySelectorAll('#menu-icon');
let menuIcons = document.querySelectorAll('.navbar');

menuIcons.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};




let Selections = document.querySelectorAll('section');
let navLinks = document. querySelectorAll('header nav a');

window.onscroll = () => {
    Selections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
         
        if(top >= offset && top < offset + height){
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*='+ id+ ']').classList.add('active');
            });
        };
    });
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);
};