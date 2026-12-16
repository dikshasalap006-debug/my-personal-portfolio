
const galleryImages = document.querySelectorAll(".gallery-item img");

const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");

// Open enlarged screenshot
galleryImages.forEach(function(image) {

    image.addEventListener("click", function() {

        imageModal.style.display = "flex";
        modalImage.src = this.src;
        modalImage.alt = this.alt;

    });

});

// Close using close icon
closeModal.addEventListener("click", function() {

    imageModal.style.display = "none";
    modalImage.src = "";

});

// Close by clicking outside the image
imageModal.addEventListener("click", function(event) {

    if (event.target === imageModal) {

        imageModal.style.display = "none";
        modalImage.src = "";

    }

});

// Close using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        imageModal.style.display = "none";
        modalImage.src = "";

    }

});
