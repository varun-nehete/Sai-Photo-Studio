// ===============================
// SERVICE GALLERY
// ===============================

const galleries = {

    wedding: {
        title: "Wedding Photography",
        images: [
            "images/wedding/wedding1.jpg",
            "images/wedding/wedding2.jpg",
            "images/wedding/wedding3.jpg",
            "images/wedding/wedding4.jpg",
            "images/wedding/wedding5.jpg",
            "images/wedding/wedding6.jpg",
            "images/wedding/wedding7.jpg",
            "images/wedding/wedding8.jpg"
        ]
    },

    prewedding: {
        title: "Pre-Wedding Photography",
        images: [
            "images/prewedding/prewedding1.jpg",
            "images/prewedding/prewedding2.jpg",
            "images/prewedding/prewedding3.jpg",
            "images/prewedding/prewedding4.jpg",
            "images/prewedding/prewedding5.jpg",
            "images/prewedding/prewedding6.jpg"
        ]
    },

    events: {
        title: "Event Photography",
        images: [
            "images/events/event1.jpg",
            "images/events/event2.jpg",
            "images/events/event3.jpg",
            "images/events/event4.jpg",
            "images/events/event5.jpg",
            "images/events/event6.jpg"
        ]
    },

    portrait: {
        title: "Portrait Photography",
        images: [
            "images/portraits/portrait1.jpg",
            "images/portraits/portrait2.jpg",
            "images/portraits/portrait3.jpg",
            "images/portraits/portrait4.jpg",
            "images/portraits/portrait5.jpg",
            "images/portraits/portrait6.jpg"
        ]
    },

    "baby-family": {
        title: "Baby & Family Photography",
        images: [
            "images/baby-family/baby1.jpg",
            "images/baby-family/baby2.jpg",
            "images/baby-family/baby3.jpg",
            "images/baby-family/baby4.jpg",
            "images/baby-family/baby5.jpg",
            "images/baby-family/baby6.jpg"
        ]
    },

    product: {
        title: "Product Photography",
        images: [
            "images/product/product1.jpg",
            "images/product/product2.jpg",
            "images/product/product3.jpg",
            "images/product/product4.jpg",
            "images/product/product5.jpg",
            "images/product/product6.jpg"
        ]
    },

    editing: {
        title: "Photo Editing",
        images: [
            "images/editing/editing1.jpg",
            "images/editing/editing2.jpg",
            "images/editing/editing3.jpg",
            "images/editing/editing4.jpg",
            "images/editing/editing5.jpg",
            "images/editing/editing6.jpg"
        ]
    },

    "photo-video": {
        title: "Photo & Video",
        images: [
            "images/photo-video/photovideo1.jpg",
            "images/photo-video/photovideo2.jpg",
            "images/photo-video/photovideo3.jpg",
            "images/photo-video/photovideo4.jpg",
            "images/photo-video/photovideo5.jpg",
            "images/photo-video/photovideo6.jpg"
        ]
    },

    studio: {
        title: "Studio Photography",
        images: [
            "images/studio/studio1.jpg",
            "images/studio/studio2.jpg",
            "images/studio/studio3.jpg",
            "images/studio/studio4.jpg",
            "images/studio/studio5.jpg",
            "images/studio/studio6.jpg"
        ]
    }

};


// ===============================
// GET SELECTED SERVICE
// ===============================

const params = new URLSearchParams(window.location.search);

const service = params.get("service");

const gallery = galleries[service];


// ===============================
// DISPLAY GALLERY
// ===============================

if (gallery) {

    document.getElementById("galleryTitle").textContent = gallery.title;

    const container = document.getElementById("galleryContainer");

    gallery.images.forEach(function(image, index) {

        const img = document.createElement("img");

        img.src = image;

        img.alt = gallery.title;

        // Click image
        img.addEventListener("click", function() {
            openGalleryImage(index);
        });

        container.appendChild(img);

    });

}


// ===============================
// FULL SCREEN IMAGE VIEWER
// ===============================

let currentImage = 0;

function openGalleryImage(index) {

    currentImage = index;

    const modal = document.getElementById("imageModal");

    modal.style.display = "flex";

    showGalleryImage();
}

function showGalleryImage() {

    const modalImage = document.getElementById("modalImage");

    modalImage.src = gallery.images[currentImage];

    // Reset zoom whenever an image changes
    modalImage.style.transform = "scale(1)";
    modalImage.style.transformOrigin = "center center";

}

// ===============================
// NEXT IMAGE
// ===============================

function nextImage() {

    currentImage++;

    if (currentImage >= gallery.images.length) {
        currentImage = 0;
    }

    showGalleryImage();
}


// ===============================
// PREVIOUS IMAGE
// ===============================

function previousImage() {

    currentImage--;

    if (currentImage < 0) {
        currentImage = gallery.images.length - 1;
    }

    showGalleryImage();
}


// ===============================
// CLOSE IMAGE
// ===============================

function closeGalleryImage() {

    document.getElementById("imageModal").style.display = "none";

}


// ===============================
// CREATE IMAGE MODAL
// ===============================

const modal = document.createElement("div");

modal.id = "imageModal";

modal.innerHTML = `

    <button class="gallery-close" onclick="closeGalleryImage()">×</button>

    <button class="gallery-prev" onclick="previousImage()">❮</button>

    <img id="modalImage" src="" alt="Gallery Image">

    <button class="gallery-next" onclick="nextImage()">❯</button>

`;

document.body.appendChild(modal);
// ================= MOUSE WHEEL ZOOM =================

const modalImage = document.getElementById("modalImage");

modalImage.addEventListener("wheel", function(event) {

    event.preventDefault();

    let zoom = parseFloat(
        this.style.transform.replace("scale(", "").replace(")", "")
    ) || 1;

    if (event.deltaY < 0) {
        zoom += 0.2;
    } else {
        zoom -= 0.2;
    }

    zoom = Math.max(1, Math.min(4, zoom));

    const rect = this.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    this.style.transformOrigin = `${x}% ${y}%`;
    this.style.transform = `scale(${zoom})`;

}, { passive: false });

// ===============================
// CLOSE USING ESC KEY
// ===============================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeGalleryImage();
    }

});