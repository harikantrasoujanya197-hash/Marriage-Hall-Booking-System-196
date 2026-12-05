
const API_URL = "/api/v1/hall-bookings";

let allBookings = [];

const reportForm = document.getElementById("reportForm");
const bookingRows = document.getElementById("bookingRows");
const message = document.getElementById("message");

async function loadBookings() {
    try {
        message.textContent = "";

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load bookings.");
        }

        allBookings = await response.json();

        displayBookings(allBookings);

    } catch (error) {
        bookingRows.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger">
                    Unable to load booking records.
                </td>
            </tr>
        `;

        message.textContent =
            "Check that your Spring Boot application is running.";
    }
}

function displayBookings(bookings) {

    bookingRows.innerHTML = "";

    document.getElementById("totalCount").textContent =
        bookings.length;

    document.getElementById("confirmedCount").textContent =
        bookings.filter(b =>
            String(b.bookingStatus).toUpperCase() === "CONFIRMED"
        ).length;

    document.getElementById("pendingCount").textContent =
        bookings.filter(b =>
            String(b.bookingStatus).toUpperCase() === "PENDING"
        ).length;

    if (bookings.length === 0) {
        bookingRows.innerHTML = `
            <tr>
                <td colspan="7" class="text-center">
                    No bookings found.
                </td>
            </tr>
        `;
        return;
    }

    bookings.forEach(booking => {

        const row = document.createElement("tr");

        const values = [
            booking.bookingId,
            booking.customerName,
            booking.hallName,
            booking.eventDate,
            booking.hallCapacity,
            booking.rentAmount,
            booking.bookingStatus
        ];

        values.forEach(value => {
            const cell = document.createElement("td");

            cell.textContent = value ?? "";

            row.appendChild(cell);
        });

        bookingRows.appendChild(row);
    });
}

reportForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const status =
        document.getElementById("filterStatus").value;

    const capacity =
        Number(document.getElementById("filterCapacity").value);

    const startDate =
        document.getElementById("filterStart").value;

    const endDate =
        document.getElementById("filterEnd").value;

    if (startDate && endDate && startDate > endDate) {
        message.textContent =
            "From Date cannot be after To Date.";
        return;
    }

    message.textContent = "";

    const filteredBookings = allBookings.filter(booking => {

        const bookingDate = booking.eventDate;

        const statusMatch =
            !status ||
            String(booking.bookingStatus).toUpperCase() === status;

        const capacityMatch =
            !capacity ||
            Number(booking.hallCapacity) >= capacity;

        const startMatch =
            !startDate || bookingDate >= startDate;

        const endMatch =
            !endDate || bookingDate <= endDate;

        return statusMatch &&
               capacityMatch &&
               startMatch &&
               endMatch;
    });

    displayBookings(filteredBookings);
});

document.getElementById("resetButton")
    .addEventListener("click", function() {

        reportForm.reset();
        message.textContent = "";

        displayBookings(allBookings);
    });

document.getElementById("refreshButton")
    .addEventListener("click", loadBookings);

document.getElementById("printButton")
    .addEventListener("click", function() {
        window.print();
    });

loadBookings();
