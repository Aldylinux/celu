document.addEventListener("DOMContentLoaded", function() {
    const track = document.getElementById('carrusel-track');
    
    // Validamos que exista el track para evitar errores en consola
    if (track) {
        const slides = Array.from(track.children);
        
        // Duplicar logos para que el efecto sea infinito
        slides.forEach(slide => {
            const clone = slide.cloneNode(true);
            track.appendChild(clone);
        });
    }
});