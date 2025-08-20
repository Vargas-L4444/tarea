let currentSlide = 0;
const slides = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".slide").length;

// Función para mover el slider manualmente
function moveSlide(direction) {
    currentSlide += direction;

    // Validar límites del slider
    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    } else if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }

    updateSlidePosition();
}

// Función para actualizar la posición del slider
function updateSlidePosition() {
    slides.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// Cambiar de slide automáticamente cada 4 segundos
setInterval(() => {
    moveSlide(1);
}, 4000);