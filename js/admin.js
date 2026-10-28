document.addEventListener("DOMContentLoaded", function () {

    // ================= LOAD ALL BOOKINGS =================

    loadBookings();


    // ================= OFFLINE BOOKING =================

    const offlineForm =
        document.getElementById("offlineBookingForm");


    offlineForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // Get form values

       const name =
    document.getElementById("offlineName").value.trim();

       const phone =
    document.getElementById("offlinePhone").value.trim();

       const offlineBookingMessage =
    document.getElementById("offlineBookingMessage");

       if (!/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(name)) {
    offlineBookingMessage.innerText =
        "Enter a valid name using letters, spaces, hyphens, or apostrophes.";
    return;
}

       if (!/^[0-9]{10}$/.test(phone)) {
    offlineBookingMessage.innerText =
        "Phone number must contain exactly 10 digits.";
    return;
}
        const service =
            document.getElementById("offlineService").value;

        const date =
            document.getElementById("offlineDate").value;

        const timeSlot =
            document.getElementById("offlineTimeSlot").value;

        const message =
            document.getElementById("offlineMessage").value;


        // Convert time slot into start and end time

        const times =
            timeSlot.split(" - ");

        const startTime =
            times[0] + ":00";

        const endTime =
            times[1] + ":00";


        // Create booking object

        const booking = {

            name: name,

            phone: phone,

            service: service,

            bookingDate: date,

            startTime: startTime,

            endTime: endTime,

            timeSlot: timeSlot,

            message: message,

            bookingType: "OFFLINE",

            status: "BOOKED"
        };


        // Send booking to Spring Boot

        fetch("https://sai-photo-studio-backend.onrender.com/api/bookings", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(booking)

        })

        .then(response => {

            if (!response.ok) {

                if (response.status === 409) {

                    throw new Error(
                        "This time slot is already booked."
                    );
                }

                throw new Error(
                    "Failed to add offline booking."
                );
            }

            return response.json();
        })

        .then(data => {

            document.getElementById(
                "offlineBookingMessage"
            ).innerText =
                "Offline booking added successfully!";


            // Clear form

            offlineForm.reset();


            // Refresh booking table

            loadBookings();

        })

        .catch(error => {

            document.getElementById(
                "offlineBookingMessage"
            ).innerText =
                error.message;

        });

    });


    // ================= LOAD BOOKINGS FUNCTION =================

    function loadBookings() {

        fetch("https://sai-photo-studio-backend.onrender.com/api/bookings")

            .then(response => response.json())

            .then(bookings => {

                let table = `
                    <table border="1" cellpadding="10">

                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Service</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Booking Type</th>
                            <th>Status</th>
                            <th>Message</th>
                            <th>Action</th>
                        </tr>
                `;


                bookings.forEach(booking => {

                    const isCancelled =
                        booking.status === "CANCELLED";


                    table += `
                        <tr>

                            <td>${booking.id}</td>

                            <td>${booking.name}</td>

                            <td>${booking.phone}</td>

                            <td>${booking.service}</td>

                            <td>${booking.bookingDate}</td>

                            <td>${booking.timeSlot}</td>

                            <td>${booking.bookingType || "ONLINE"}</td>

                            <td>${booking.status || "BOOKED"}</td>

                            <td>${booking.message || "No message"}</td>

                            <td>
                                ${
                                    isCancelled
                                    ? "Cancelled"
                                    : `<button onclick="cancelBooking(${booking.id})">
                                            Cancel
                                       </button>`
                                }
                            </td>

                        </tr>
                    `;

                });


                table += "</table>";


                document.getElementById(
                    "bookingList"
                ).innerHTML = table;

            })

            .catch(error => {

                document.getElementById(
                    "bookingList"
                ).innerText =
                    "Unable to load bookings.";

                console.error(error);

            });

    }


    // ================= PREVENT PAST DATE =================

    const dateInput =
        document.getElementById("offlineDate");


    const today =
        new Date().toISOString().split("T")[0];


    dateInput.min = today;


    // ================= CANCEL BOOKING =================

    window.cancelBooking = function (bookingId) {

        const confirmCancel =
            confirm(
                "Are you sure you want to cancel this booking?"
            );


        if (!confirmCancel) {

            return;

        }


        fetch(
            `https://sai-photo-studio-backend.onrender.com/api/bookings/${bookingId}/cancel`,
            {
                method: "PUT"
            }
        )

        .then(response => {

            if (!response.ok) {

                throw new Error(
                    "Failed to cancel booking."
                );

            }

            return response.json();

        })

        .then(data => {

            alert(
                "Booking cancelled successfully."
            );


            // Refresh booking table

            loadBookings();

        })

        .catch(error => {

            alert(
                error.message
            );

            console.error(error);

        });

    };

});