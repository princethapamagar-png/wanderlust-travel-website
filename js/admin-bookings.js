
// =====================================
// WANDERLUST ADMIN BOOKING MANAGEMENT
// =====================================

// GET HTML ELEMENTS

const bookingTable = document.getElementById("bookingTable");
const noBookings = document.getElementById("noBookings");


// GET BOOKINGS FROM LOCAL STORAGE

function getBookings() {

    return JSON.parse(
        localStorage.getItem("wanderlustBookings")
    ) || [];

}


// DISPLAY BOOKINGS IN ADMIN TABLE

function displayBookings() {

    const bookings = getBookings();

    // CLEAR OLD TABLE CONTENT

    bookingTable.innerHTML = "";

    // CHECK IF THERE ARE BOOKINGS

    if (bookings.length === 0) {

        noBookings.textContent = "No bookings available yet.";

        return;

    }

    noBookings.textContent = "";

    // DISPLAY EACH BOOKING

    bookings.forEach(function (booking) {

        const row = document.createElement("tr");

        const travelDates =
            booking.departureDate + " to " + booking.returnDate;

        const bookingDetails = [

            booking.id,
            booking.customerName,
            booking.customerEmail,
            booking.customerPhone,
            booking.destination,
            booking.travellers,
            travelDates,
            "NPR " + Number(booking.totalPrice).toLocaleString("en-IN")

        ];

        // CREATE TABLE CELLS

        bookingDetails.forEach(function (detail) {

            const cell = document.createElement("td");

            cell.textContent = detail;

            row.appendChild(cell);

        });


        // CREATE DELETE BUTTON

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "btn btn-danger btn-sm";

        deleteButton.addEventListener("click", function () {

            deleteBooking(booking.id);

        });

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);


        // ADD ROW TO TABLE

        bookingTable.appendChild(row);

    });

}


// DELETE BOOKING

function deleteBooking(bookingId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) {

        return;

    }

    let bookings = getBookings();

    bookings = bookings.filter(function (booking) {

        return booking.id !== bookingId;

    });


    // UPDATE LOCAL STORAGE

    localStorage.setItem(
        "wanderlustBookings",
        JSON.stringify(bookings)
    );


    // REFRESH TABLE

    displayBookings();

}


// LOAD BOOKINGS WHEN PAGE OPENS

displayBookings();
