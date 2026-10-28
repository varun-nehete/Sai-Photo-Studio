
document.addEventListener("DOMContentLoaded", function () {
    const API = "https://sai-photo-studio-backend.onrender.com/api/bookings";

    const loginSection = document.getElementById("adminLogin");
    const adminContent = document.getElementById("adminContent");
    const loginForm = document.getElementById("loginForm");
    const loginMessage = document.getElementById("loginMessage");

    const offlineForm = document.getElementById("offlineBookingForm");
    const bookingList = document.getElementById("bookingList");
    const offlineMessage = document.getElementById("offlineBookingMessage");
    const dateInput = document.getElementById("offlineDate");

    // Keep credentials in memory only while this page is open.
    let authHeader = "";

    // Prevent past booking dates.
    function setMinimumDate() {
        if (!dateInput) return;

        const now = new Date();
        dateInput.min = [
            now.getFullYear(),
            String(now.getMonth() + 1).padStart(2, "0"),
            String(now.getDate()).padStart(2, "0")
        ].join("-");
    }

    setMinimumDate();

    // Escape HTML before displaying booking data.
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    }

    // Add admin authentication to protected requests.
    async function authenticatedFetch(url, options = {}) {
        if (!authHeader) {
            throw new Error("Please log in again.");
        }

        const headers = {
            ...(options.headers || {}),
            Authorization: authHeader
        };

        return fetch(url, {
            ...options,
            headers
        });
    }

    // Admin login.
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const username =
            document.getElementById("adminUsername").value.trim();
        const password =
            document.getElementById("adminPassword").value;

        if (!username || !password) {
            loginMessage.innerText = "Enter your username and password.";
            return;
        }

        // Supports ordinary ASCII credentials.
        authHeader = "Basic " + btoa(username + ":" + password);
        loginMessage.innerText = "Checking login...";

        try {
            const response = await fetch(API, {
                headers: {
                    Authorization: authHeader
                }
            });

            if (response.status === 401 || response.status === 403) {
                authHeader = "";
                throw new Error("Incorrect username or password.");
            }

            if (!response.ok) {
                authHeader = "";
                throw new Error("Unable to verify login. Please try again.");
            }

            loginSection.style.display = "none";
            adminContent.style.display = "block";
            document.getElementById("adminPassword").value = "";

            await loadBookings();
        } catch (error) {
            authHeader = "";
            loginMessage.innerText =
                error.message || "Login failed. Please try again.";
        }
    });

    // Load and display bookings. Requires admin authentication.
    async function loadBookings() {
        try {
            bookingList.innerText = "Loading bookings...";

            const response = await authenticatedFetch(API);

            if (response.status === 401 || response.status === 403) {
                logout();
                throw new Error("Your login has expired. Please log in again.");
            }

            if (!response.ok) {
                throw new Error("Unable to load bookings. Please try again.");
            }

            const bookings = await response.json();

            let table = `
                <table border="1" cellpadding="10">
                    <thead>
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
                    </thead>
                    <tbody>`;

            bookings.forEach(booking => {
                const isCancelled =
                    String(booking.status).toUpperCase() === "CANCELLED";

                table += `
                    <tr>
                        <td>${escapeHTML(booking.id)}</td>
                        <td>${escapeHTML(booking.name)}</td>
                        <td>${escapeHTML(booking.phone)}</td>
                        <td>${escapeHTML(booking.service)}</td>
                        <td>${escapeHTML(booking.bookingDate)}</td>
                        <td>${escapeHTML(booking.timeSlot)}</td>
                        <td>${escapeHTML(booking.bookingType || "ONLINE")}</td>
                        <td>${escapeHTML(booking.status || "BOOKED")}</td>
                        <td>${escapeHTML(booking.message || "No message")}</td>
                        <td>
                            ${
                                isCancelled
                                    ? "Cancelled"
                                    : `<button type="button"
                                        onclick="cancelBooking(${Number(booking.id)})">
                                        Cancel
                                       </button>`
                            }
                        </td>
                    </tr>`;
            });

            table += "</tbody></table>";
            bookingList.innerHTML = table;

            if (bookings.length === 0) {
                bookingList.innerText = "No bookings found.";
            }
        } catch (error) {
            bookingList.innerText = error.message;
            console.error(error);
        }
    }

    // Log out and hide admin information.
    function logout() {
        authHeader = "";

        if (adminContent) adminContent.style.display = "none";
        if (loginSection) loginSection.style.display = "block";

        if (loginMessage) {
            loginMessage.innerText = "Please log in again.";
        }
    }

    // Create an offline booking. This endpoint requires ADMIN authentication.
    offlineForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name =
            document.getElementById("offlineName").value.trim();
        const phone =
            document.getElementById("offlinePhone").value.trim();
        const service =
            document.getElementById("offlineService").value;
        const date =
            document.getElementById("offlineDate").value;
        const timeSlot =
            document.getElementById("offlineTimeSlot").value;
        const message =
            document.getElementById("offlineMessage").value.trim();

        if (!/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(name)) {
            offlineMessage.innerText =
                "Enter a valid name using letters, spaces, hyphens, or apostrophes.";
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            offlineMessage.innerText =
                "Phone number must contain exactly 10 digits.";
            return;
        }

        if (!service || !date || !timeSlot) {
            offlineMessage.innerText =
                "Please select a service, date, and time slot.";
            return;
        }

        setMinimumDate();

        if (dateInput.min && date < dateInput.min) {
            offlineMessage.innerText =
                "Booking date cannot be in the past.";
            return;
        }

        const times = timeSlot.split(" - ");

        if (times.length !== 2) {
            offlineMessage.innerText =
                "Please select a valid time slot.";
            return;
        }

        const booking = {
            name,
            phone,
            service,
            bookingDate: date,
            startTime: times[0] + ":00",
            endTime: times[1] + ":00",
            timeSlot,
            message,
            bookingType: "OFFLINE",
            status: "BOOKED"
        };

        try {
            offlineMessage.innerText = "Saving booking...";

            // IMPORTANT: use the protected /offline endpoint.
            const response = await authenticatedFetch(`${API}/offline`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(booking)
            });

            if (response.status === 401 || response.status === 403) {
                logout();
                throw new Error("Please log in again.");
            }

            if (response.status === 409) {
                throw new Error("This time slot is already booked.");
            }

            if (!response.ok) {
                throw new Error(
                    "Failed to add offline booking. Check the details and try again."
                );
            }

            offlineMessage.innerText =
                "Offline booking added successfully!";

            offlineForm.reset();
            setMinimumDate();

            await loadBookings();
        } catch (error) {
            offlineMessage.innerText = error.message;
        }
    });

    // Cancel booking. Requires ADMIN authentication.
    window.cancelBooking = async function (bookingId) {
        if (!confirm("Are you sure you want to cancel this booking?")) {
            return;
        }

        try {
            const response = await authenticatedFetch(
                `${API}/${bookingId}/cancel`,
                { method: "PUT" }
            );

            if (response.status === 401 || response.status === 403) {
                logout();
                throw new Error("Please log in again.");
            }

            if (!response.ok) {
                throw new Error("Failed to cancel booking.");
            }

            alert("Booking cancelled successfully.");
            await loadBookings();
        } catch (error) {
            alert(error.message);
            console.error(error);
        }
    };
});
