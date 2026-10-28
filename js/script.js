// ================= BOOKING BUTTON =================

function openBookingForm() {

    const bookingSection =
        document.getElementById("booking");

    if (bookingSection) {

        bookingSection.scrollIntoView({
            behavior: "smooth"
        });
    }
}


// ================= IMAGE VIEWER =================

function openImage(imageSrc) {

    const imageModal =
        document.getElementById("imageModal");

    const modalImage =
        document.getElementById("modalImage");

    if (imageModal && modalImage) {

        modalImage.src = imageSrc;

        // Reset zoom whenever a new image opens
        modalImage.style.transform = "scale(1)";

        modalImage.style.cursor = "zoom-in";

        imageModal.style.display = "flex";

        document.body.style.overflow = "hidden";
    }
}


// ================= CLOSE IMAGE VIEWER =================

function closeImage() {

    const imageModal =
        document.getElementById("imageModal");

    const modalImage =
        document.getElementById("modalImage");

    if (imageModal) {

        imageModal.style.display = "none";
    }

    if (modalImage) {

        modalImage.style.transform = "scale(1)";
    }

    document.body.style.overflow = "";
}


// ================= IMAGE ZOOM =================

document.addEventListener("DOMContentLoaded", function () {

    const imageModal =
        document.getElementById("imageModal");

    const modalImage =
        document.getElementById("modalImage");

    if (imageModal && modalImage) {

        // Zoom in and out using the mouse wheel
        modalImage.addEventListener("wheel", function (event) {

            event.preventDefault();
            event.stopPropagation();

            let zoom = parseFloat(
                this.style.transform.replace("scale(", "").replace(")", "")
            ) || 1;

            // Zoom in
            if (event.deltaY < 0) {
                zoom += 0.2;
            }

            // Zoom out
            else {
                zoom -= 0.2;
            }

            // Keep zoom between 1x and 4x
            zoom = Math.max(1, Math.min(4, zoom));

            // Zoom towards the mouse pointer
            const rect = this.getBoundingClientRect();

            const x = ((event.clientX - rect.left) / rect.width) * 100;
            const y = ((event.clientY - rect.top) / rect.height) * 100;

            this.style.transformOrigin = `${x}% ${y}%`;
            this.style.transform = `scale(${zoom})`;

        }, { passive: false });

        // Close the image viewer using the Escape key
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeImage();
            }

        });

    }

});



// ================= BOOKING SYSTEM =================

document.addEventListener("DOMContentLoaded", function () {

    const bookingForm =
        document.getElementById("bookingForm");

    const serviceSelect =
        document.getElementById("service");

    const dateInput =
        document.getElementById("date");

    const timeSlotSelect =
        document.getElementById("timeSlot");

    const slotMessage =
        document.getElementById("slotMessage");

    const bookingMessage =
        document.getElementById("bookingMessage");


    // ================= OTHER SERVICE =================

    const otherServiceGroup =
        document.getElementById("otherServiceGroup");

    const otherServiceInput =
        document.getElementById("otherService");

    const otherServiceMessage =
        document.getElementById("otherServiceMessage");


    // ================= LIVE INPUT VALIDATION =================


    // ================= FULL NAME =================

    const nameInput =
        document.getElementById("name");

    if (nameInput) {

        nameInput.addEventListener("keydown", function (event) {

            // Allow control keys

            if (
                event.key === "Backspace" ||
                event.key === "Delete" ||
                event.key === "ArrowLeft" ||
                event.key === "ArrowRight" ||
                event.key === "ArrowUp" ||
                event.key === "ArrowDown" ||
                event.key === "Home" ||
                event.key === "End" ||
                event.key === "Tab"
            ) {
                return;
            }


            // Allow Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X

            if (event.ctrlKey || event.metaKey) {
                return;
            }


            // Allow only letters and space

            if (!/^[A-Za-z ]$/.test(event.key)) {

                event.preventDefault();

            }

        });


        // Handle pasted text

        nameInput.addEventListener("input", function () {

            this.value =
                this.value
                    .replace(/[^A-Za-z ]/g, "")
                    .replace(/\s{2,}/g, " ")
                    .replace(/^\s+/, "");

        });

    }


    // ================= PHONE NUMBER =================

    const phoneInput =
        document.getElementById("phone");

    if (phoneInput) {

        phoneInput.addEventListener("keydown", function (event) {

            // Allow control keys

            if (
                event.key === "Backspace" ||
                event.key === "Delete" ||
                event.key === "ArrowLeft" ||
                event.key === "ArrowRight" ||
                event.key === "ArrowUp" ||
                event.key === "ArrowDown" ||
                event.key === "Home" ||
                event.key === "End" ||
                event.key === "Tab"
            ) {
                return;
            }


            // Allow Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X

            if (event.ctrlKey || event.metaKey) {
                return;
            }


            // Allow only numbers

            if (!/^[0-9]$/.test(event.key)) {

                event.preventDefault();

            }

        });


        // Handle pasted text and maximum 10 digits

        phoneInput.addEventListener("input", function () {

            this.value =
                this.value
                    .replace(/[^0-9]/g, "")
                    .substring(0, 10);

        });

    }


    // ================= OTHER SERVICE =================

    if (otherServiceInput) {

        otherServiceInput.addEventListener(
            "keydown",
            function (event) {

                // Allow control keys

                if (
                    event.key === "Backspace" ||
                    event.key === "Delete" ||
                    event.key === "ArrowLeft" ||
                    event.key === "ArrowRight" ||
                    event.key === "ArrowUp" ||
                    event.key === "ArrowDown" ||
                    event.key === "Home" ||
                    event.key === "End" ||
                    event.key === "Tab"
                ) {
                    return;
                }


                // Allow Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X

                if (event.ctrlKey || event.metaKey) {
                    return;
                }


                // Allow only letters and spaces

                if (!/^[A-Za-z ]$/.test(event.key)) {

                    event.preventDefault();

                }

            }
        );


        // Handle pasted text

        otherServiceInput.addEventListener(
            "input",
            function () {

                this.value =
                    this.value
                        .replace(/[^A-Za-z ]/g, "")
                        .replace(/\s{2,}/g, " ")
                        .replace(/^\s+/, "");

            }
        );

    }


    // ================= SHOW / HIDE OTHER SERVICE =================

    if (serviceSelect) {

        serviceSelect.addEventListener(
            "change",
            function () {

                if (this.value === "Other") {

                    if (otherServiceGroup) {

                        otherServiceGroup.style.display =
                            "block";
                    }

                    if (otherServiceInput) {

                        otherServiceInput.required =
                            true;
                    }

                }

                else {

                    if (otherServiceGroup) {

                        otherServiceGroup.style.display =
                            "none";
                    }

                    if (otherServiceInput) {

                        otherServiceInput.required =
                            false;

                        otherServiceInput.value =
                            "";
                    }

                    if (otherServiceMessage) {

                        otherServiceMessage.textContent =
                            "";

                    }

                }

            }
        );

    }


    // ================= PREVENT PAST DATES =================

    if (dateInput) {

        const today =
            new Date().toISOString().split("T")[0];

        dateInput.min =
            today;

    }


    // ================= SERVICE + DATE CHANGE =================

    if (serviceSelect && dateInput) {

        serviceSelect.addEventListener(
            "change",
            loadTimeSlots
        );

        dateInput.addEventListener(
            "change",
            loadTimeSlots
        );

    }


    // ================= LOAD TIME SLOTS =================

    async function loadTimeSlots() {

        const service =
            serviceSelect.value;

        const date =
            dateInput.value;


        // Clear previous slots

        timeSlotSelect.innerHTML =
            '<option value="">Select a time slot</option>';


        if (!service || !date) {

            slotMessage.textContent =
                "Select a service and date to view available slots.";

            return;

        }


        // ================= SHOW 12 SLOTS IMMEDIATELY =================

        for (let hour = 10; hour < 22; hour++) {

            const startHour =
                String(hour).padStart(2, "0");

            const endHour =
                String(hour + 1).padStart(2, "0");


            const time =
                `${startHour}:00 - ${endHour}:00`;


            const option =
                document.createElement("option");


            // Value contains only the time

            option.value =
                time;


            option.textContent =
                time + " - Available";


            timeSlotSelect.appendChild(option);

        }


        slotMessage.textContent =
            "Checking booked slots...";


        // ================= CHECK BOOKED SLOTS =================

        try {

            const response =
                await fetch(
                   `https://sai-photo-studio-backend.onrender.com/api/bookings/availability?service=${encodeURIComponent(service)}&date=${date}`
                );


            if (!response.ok) {

                throw new Error(
                    "Unable to check availability"
                );

            }


            const data =
                await response.json();


            const options =
                timeSlotSelect.querySelectorAll(
                    "option"
                );


            // ================= MARK BOOKED SLOTS =================

            options.forEach(function (option) {

                const bookedSlot =
                    data.find(function (slot) {

                        return (
                            slot.time === option.value &&
                            slot.status === "Booked"
                        );

                    });


                if (bookedSlot) {

                    option.textContent =
                        option.value + " - Booked";

                    option.disabled =
                        true;

                }

            });


            slotMessage.textContent =
                "Select an available time slot.";

        }


        catch (error) {

            console.error(
                "Availability Error:",
                error
            );


            slotMessage.textContent =
                "Unable to check booked slots.";

        }

    }


    // ================= BOOKING SUBMIT =================

    if (bookingForm) {

        bookingForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();


                // ================= NAME VALIDATION =================

                const name =
                    nameInput.value.trim();


                const namePattern =
                    /^[A-Za-z]+(?: [A-Za-z]+)*$/;


                if (
                    name.length < 2 ||
                    name.length > 50 ||
                    !namePattern.test(name)
                ) {

                    bookingMessage.textContent =
                        "Please enter a valid name using letters and spaces only.";

                    nameInput.focus();

                    return;

                }


                // ================= PHONE VALIDATION =================

                const phone =
                    phoneInput.value.trim();


                const phonePattern =
                    /^[6-9][0-9]{9}$/;


                if (!phonePattern.test(phone)) {

                    bookingMessage.textContent =
                        "Please enter a valid 10-digit phone number starting with 6-9.";

                    phoneInput.focus();

                    return;

                }


                // ================= SERVICE VALIDATION =================

                const service =
                    serviceSelect.value;


                if (!service) {

                    bookingMessage.textContent =
                        "Please select a photography service.";

                    serviceSelect.focus();

                    return;

                }


                // ================= OTHER SERVICE VALIDATION =================

                let finalService = service;


                if (service === "Other") {

                    const otherService =
                        otherServiceInput.value.trim();


                    const otherServicePattern =
                        /^[A-Za-z]+(?: [A-Za-z]+)*$/;


                    if (
                        otherService.length < 2 ||
                        otherService.length > 50 ||
                        !otherServicePattern.test(otherService)
                    ) {

                        otherServiceMessage.textContent =
                            "Please enter a valid service using letters and spaces only.";

                        otherServiceInput.focus();

                        return;

                    }


                    finalService =
                        otherService;

                }


                // ================= DATE VALIDATION =================

                const date =
                    dateInput.value;


                if (!date) {

                    bookingMessage.textContent =
                        "Please select a booking date.";

                    dateInput.focus();

                    return;

                }


                const today =
                    new Date().toISOString().split("T")[0];


                if (date < today) {

                    bookingMessage.textContent =
                        "Please select today or a future date.";

                    dateInput.focus();

                    return;

                }


                // ================= TIME SLOT VALIDATION =================

                const selectedSlot =
                    timeSlotSelect.value;


                if (!selectedSlot) {

                    bookingMessage.textContent =
                        "Please select an available time slot.";

                    timeSlotSelect.focus();

                    return;

                }


                const startTime =
                    selectedSlot.split(" - ")[0];

                const endTime =
                    selectedSlot.split(" - ")[1];


                // ================= ADDITIONAL DETAILS =================

                const message =
                    document.getElementById("message").value.trim();


                if (message.length > 300) {

                    bookingMessage.textContent =
                        "Additional details must not exceed 300 characters.";

                    return;

                }


                // ================= BOOKING DATA =================

                const bookingData = {

                    name: name,

                    phone: phone,

                    service: finalService,

                    bookingDate: date,

                    startTime: startTime,

                    endTime: endTime,

                    timeSlot: selectedSlot,

                    message: message,

                    bookingType: "ONLINE",

                    status: "BOOKED"

                };


                // ================= SEND BOOKING TO BACKEND =================

                try {

                    const response =
                        await fetch(
                          "https://sai-photo-studio-backend.onrender.com/api/bookings",
                            {
                                method: "POST",

                                headers: {
                                    "Content-Type": "application/json"
                                },

                                body: JSON.stringify(bookingData)
                            }
                        );


                    if (response.ok) {

                        bookingMessage.textContent =
                            "Your booking has been submitted successfully!";

                        bookingForm.reset();

                        if (otherServiceGroup) {
                            otherServiceGroup.style.display = "none";
                        }

                        if (otherServiceInput) {
                            otherServiceInput.required = false;
                        }

                        if (otherServiceMessage) {
                            otherServiceMessage.textContent = "";
                        }

                        timeSlotSelect.innerHTML =
                            '<option value="">Select a time slot</option>';

                        slotMessage.textContent =
                            "Select a service and date to view available slots.";

                    }

                   
else {

    const errorMessage = await response.text();

    if (response.status === 409) {
        bookingMessage.textContent =
            "This time slot is already booked. Please select another slot.";
    } else if (errorMessage && errorMessage.trim() !== "" &&
               errorMessage.trim().toLowerCase() !== "null") {
        bookingMessage.textContent = errorMessage;
    } else {
        bookingMessage.textContent =
            "Booking failed. Please check the selected date and time and try again.";
    }

}



                }


                catch (error) {

                    console.error(
                        "Booking Error:",
                        error
                    );

                    bookingMessage.textContent =
                        "Unable to connect to the server.";

                }

            }
        );

    }

});
