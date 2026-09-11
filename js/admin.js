document.addEventListener("DOMContentLoaded", function () {

    fetch("http://localhost:8080/api/bookings")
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
                        <th>Message</th>
                    </tr>
            `;

            bookings.forEach(booking => {

                table += `
                    <tr>
                        <td>${booking.id}</td>
                        <td>${booking.name}</td>
                        <td>${booking.phone}</td>
                        <td>${booking.service}</td>
                        <td>${booking.bookingDate}</td>
                        <td>${booking.message || "No message"}</td>
                    </tr>
                `;

            });

            table += "</table>";

            document.getElementById("bookingList").innerHTML = table;

        });

});