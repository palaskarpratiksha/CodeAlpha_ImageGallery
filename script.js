
const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");

// Open image
galleryImages.forEach(function(image) {
    image.addEventListener("click", function() {
        lightbox.style.display = "flex";
        lightboxImg.src = image.src;
        lightboxImg.alt = image.alt;
    });
});

// Close image using X button
closeBtn.addEventListener("click", function() {
    lightbox.style.display = "none";
});

// Close image by clicking outside
lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }
});

// Close image using Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        lightbox.style.display = "none";
    }
});
