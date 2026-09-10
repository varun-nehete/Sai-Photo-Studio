// ================= BOOKING BUTTON =================

function openBookingForm() {

    const bookingSection = document.getElementById("booking");

    if (bookingSection) {

        bookingSection.scrollIntoView({
            behavior: "smooth"
        });

    }

}



// ================= BOOKING FORM + IMAGE ZOOM =================

document.addEventListener("DOMContentLoaded", function () {

    // Booking Form
    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {

        bookingForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const bookingData = {
                name: document.getElementById("name").value,
                phone: document.getElementById("phone").value,
                service: document.getElementById("service").value,
                bookingDate: document.getElementById("date").value,
                message: document.getElementById("message").value
            };

            try {

                const response = await fetch(
                    "http://localhost:8080/api/bookings",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(bookingData)
                    }
                );

                if (response.ok) {

                    document.getElementById("bookingMessage").textContent =
                        "Your booking enquiry has been submitted successfully!";

                    bookingForm.reset();

                } else {

                    document.getElementById("bookingMessage").textContent =
                        "Unable to submit booking. Please try again.";

                }

            } catch (error) {

                console.error("Booking Error:", error);

                document.getElementById("bookingMessage").textContent =
                    "Unable to connect to the server.";

            }

        });

    }


    // Image Zoom
    const modalImage = document.getElementById("modalImage");

    if (modalImage) {

        modalImage.addEventListener("click", function (event) {

            event.stopPropagation();

            if (this.style.transform === "scale(1.8)") {

                this.style.transform = "scale(1)";

            } else {

                this.style.transform = "scale(1.8)";

            }

        });

    }

});



// ================= SERVICE BOOKING =================

function selectService(serviceName) {

    const serviceSelect = document.getElementById("service");

    const bookingSection = document.getElementById("booking");

    if (serviceSelect && bookingSection) {

        serviceSelect.value = serviceName;

        bookingSection.scrollIntoView({
            behavior: "smooth"
        });

    }

}



// ================= OPEN IMAGE =================

function openImage(imageSrc) {

    const modal = document.getElementById("imageModal");

    const modalImage = document.getElementById("modalImage");

    if (modal && modalImage) {

        modalImage.src = imageSrc;

        modal.style.display = "flex";

        modalImage.style.transform = "scale(1)";

    }

}



// ================= CLOSE IMAGE =================

function closeImage() {

    const modal = document.getElementById("imageModal");

    const modalImage = document.getElementById("modalImage");

    if (modal && modalImage) {

        modal.style.display = "none";

        modalImage.style.transform = "scale(1)";

    }

}