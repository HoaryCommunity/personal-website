// Typing effect
const typingText = document.querySelector('.typing');
const textArray = ["Selamat Datang", "Siapa aja nih", "Haloo"];
let textIndex = 0, charIndex = 0;

function typeEffect() {
    if (charIndex < textArray[textIndex].length) {
        typingText.textContent += textArray[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 2000);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        typingText.textContent = textArray[textIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        textIndex = (textIndex + 1) % textArray.length;
        setTimeout(typeEffect, 500);
    }
}
document.addEventListener("DOMContentLoaded", typeEffect);

// Filter projects
const filterBtns = document.querySelectorAll('.filter-buttons button');
const projects = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-filter');
        projects.forEach(project => {
            if (category === "all" || project.dataset.category === category) {
                project.style.display = "block";
            } else {
                project.style.display = "none";
            }
        });
    });
});

// Dark mode toggle
document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

// Popup sertifikat
function openPopup(src) {
    document.getElementById("popup").style.display = "flex";
    document.getElementById("popup-img").src = src;
}
function closePopup() {
    document.getElementById("popup").style.display = "none";
}

let galleryImages = [];
let currentIndex = 0;

function openGallery(images) {
    galleryImages = images;
    currentIndex = 0;
    document.getElementById("gallery-popup").style.display = "flex";
    document.getElementById("gallery-img").src = galleryImages[currentIndex];
}

function closeGallery() {
    document.getElementById("gallery-popup").style.display = "none";
}

function nextImage() {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    document.getElementById("gallery-img").src = galleryImages[currentIndex];
}

function prevImage() {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    document.getElementById("gallery-img").src = galleryImages[currentIndex];
}
