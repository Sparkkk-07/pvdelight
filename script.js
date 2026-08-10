// NAVBAR SHADOW

const navbar = document.querySelector(".navbar");
if (navbar) {
    window.addEventListener("scroll", function () {
        navbar.classList.toggle("sticky", window.scrollY > 50);
    });
}


// SCROLL REVEAL


const reveals = document.querySelectorAll(
    ".service-card, .gallery-item, .review-card, .about-content, .about-image"
);

window.addEventListener("scroll", revealElements);

function revealElements() {

    for (let i = 0; i < reveals.length; i++) {

        const windowHeight = window.innerHeight;

        const revealTop = reveals[i].getBoundingClientRect().top;

        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {

            reveals[i].classList.add("active");

        }

    }

}


// ADD ACTIVE CLASS STYLE

reveals.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(80px)";
    element.style.transition = "1s ease";

});

document.addEventListener("scroll", () => {

    reveals.forEach(element => {

        if (element.classList.contains("active")) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0px)";

        }

    });

});


// GALLERY AUTO GLOW EFFECT

const galleryImages = document.querySelectorAll(".gallery-item img");

galleryImages.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.boxShadow =
            "0px 0px 40px rgba(255,213,79,0.5)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.boxShadow = "none";

    });

});


// HERO PARALLAX EFFECT
const hero = document.querySelector(".hero");
if (hero) {
    window.addEventListener("scroll", () => {
        let scrollPosition = window.pageYOffset;
        hero.style.backgroundPositionY = scrollPosition * 0.5 + "px";
    });
}


// TYPING EFFECT
const text = "Cinematic Wedding Photography";
let index = 0;
function typeEffect() {
    const heading = document.querySelector(".hero-content p");
    if (!heading) return;
    if (index < text.length) {
        heading.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 60);
    }
}
const heroParagraph = document.querySelector(".hero-content p");
if (heroParagraph) {
    heroParagraph.innerHTML = "";
    typeEffect();
}


// IMAGE PREVIEW MODAL
(() => {
    const galleryImgs = document.querySelectorAll('.gallery-item img');
    if (!galleryImgs.length) return;

    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.innerHTML = `
        <div class="modal">
            <button class="close" aria-label="Close">&times;</button>
            <img src="" alt="Preview">
        </div>
    `;
    document.body.appendChild(modalOverlay);

    const modalImg = modalOverlay.querySelector('img');
    const closeBtn = modalOverlay.querySelector('.close');

    galleryImgs.forEach(img => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', () => {
            modalImg.src = img.src;
            modalOverlay.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal(){
        modalOverlay.classList.remove('open');
        document.body.style.overflow = '';
        modalImg.src = '';
    }

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay || e.target === closeBtn) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal();
    });

})();