
const hamburgerBtn = document.querySelector('.hamburguer');
const menuList = document.getElementById('myHamburguer');

hamburgerBtn.addEventListener('click', function (event) {

    event.preventDefault();


    menuList.classList.toggle('active');
});




let slideIndex = 0;
showSlides();

function showSlides() {
    let i;

    let slides = document.getElementsByClassName("mySlides");


    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;


    if (slideIndex > slides.length) {
        slideIndex = 1
    }


    slides[slideIndex - 1].style.display = "block";


    setTimeout(showSlides, 4000);
}




const video = document.getElementById("myVideo");
const btnVideo = document.getElementById("myBtn");


btnVideo.addEventListener('click', function () {
    if (video.paused) {
        video.play();
        btnVideo.innerHTML = "Pause";
    } else {

        video.pause();
        btnVideo.innerHTML = "Play";
    }
});



const form = document.querySelector('.footer-form form');

form.addEventListener('submit', function (event) {

    event.preventDefault();


    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;


    if (name === '' || email === '') {
        alert("Por favor, preencha pelo menos seu Nome e Email para se inscrever.");
    } else {

        alert("Obrigado, " + name + "! Você foi inscrito com sucesso na newsletter da Blue Origin.");


        form.reset();
    }
});