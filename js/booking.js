
// =====================================
// WANDERLUST BOOKING SYSTEM
// =====================================

// Estimated price per traveller in NPR.
// These are example prices for this student project.

const destinationPrices = {
    "Mount Everest": 45000,
    "Pokhara": 15000,
    "Chitwan": 18000,
    "Lumbini": 12000,
    "Bali": 85000,
    "Swiss Alps": 180000,
    "Tokyo": 150000,
    "Dubai": 120000
};


// =====================================
// DESTINATION URL MAPPING
// =====================================

// Connects destination detail page keys
// to booking form dropdown values.

const bookingDestinationMap = {
    everest: "Mount Everest",
    pokhara: "Pokhara",
    chitwan: "Chitwan",
    lumbini: "Lumbini",
    bali: "Bali",
    switzerland: "Swiss Alps",
    japan: "Tokyo",
    dubai: "Dubai"
};


// =====================================
// GET HTML ELEMENTS
// =====================================

const bookingForm = document.getElementById("bookingForm");

const destinationInput = document.getElementById("destination");

const travellersInput = document.getElementById("travellers");

const departureInput = document.getElementById("departureDate");

const returnInput = document.getElementById("returnDate");

const estimatedPrice = document.getElementById("estimatedPrice");

const priceDescription = document.getElementById("priceDescription");

const bookingMessage = document.getElementById("bookingMessage");


// =====================================
// SET MINIMUM DEPARTURE DATE TO TODAY
// =====================================

const today = new Date();

const todayString = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

departureInput.min = todayString;

returnInput.min = todayString;


// =====================================
// CALCULATE ESTIMATED PRICE
// =====================================

function calculatePrice() {

    const destination = destinationInput.value;

    const travellers = Number(travellersInput.value);

    if (
        !destination ||
        !destinationPrices[destination] ||
        !Number.isInteger(travellers) ||
        travellers < 1 ||
        travellers > 20
    ) {

        estimatedPrice.textContent = "NPR 0";

        priceDescription.textContent =
            "Select a destination and number of travellers.";

        return 0;
    }

    const pricePerPerson = destinationPrices[destination];

    const totalPrice = pricePerPerson * travellers;

    estimatedPrice.textContent =
        "NPR " + totalPrice.toLocaleString("en-IN");

    priceDescription.textContent =
        "NPR " + pricePerPerson.toLocaleString("en-IN") +
        " per traveller × " + travellers + " traveller(s).";

    return totalPrice;
}


// =====================================
// AUTOMATICALLY SELECT DESTINATION
// =====================================

// Read the destination from the URL.

const bookingParams = new URLSearchParams(window.location.search);

const requestedPlace = bookingParams.get("place");

// Check whether the requested destination exists.

if (
    requestedPlace &&
    bookingDestinationMap[requestedPlace]
) {

    const destinationName = bookingDestinationMap[requestedPlace];

    // Automatically select the destination in the dropdown.

    destinationInput.value = destinationName;

    // Calculate the estimated price.

    calculatePrice();

}


// =====================================
// UPDATE RETURN DATE MINIMUM
// =====================================

departureInput.addEventListener("change", function () {

    returnInput.min = departureInput.value;

    if (
        returnInput.value &&
        returnInput.value < departureInput.value
    ) {

        returnInput.value = "";

    }

});


// =====================================
// UPDATE PRICE WHEN INPUTS CHANGE
// =====================================

destinationInput.addEventListener("change", calculatePrice);

travellersInput.addEventListener("input", calculatePrice);


// =====================================
// SAVE BOOKING
// =====================================

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();

    const email = document.getElementById("customerEmail").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const destination = destinationInput.value;

    const travellers = Number(travellersInput.value);

    const departureDate = departureInput.value;

    const returnDate = returnInput.value;

    const totalPrice = calculatePrice();


    // =====================================
    // VALIDATE TRAVELLERS
    // =====================================

    if (
        !Number.isInteger(travellers) ||
        travellers < 1 ||
        travellers > 20
    ) {

        bookingMessage.innerHTML =
            '<div class="alert alert-danger">Please enter between 1 and 20 travellers.</div>';

        return;
    }


    // =====================================
    // VALIDATE PHONE NUMBER
    // =====================================

    if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {

        bookingMessage.innerHTML =
            '<div class="alert alert-danger">Please enter a valid phone number.</div>';

        return;
    }


    // =====================================
    // VALIDATE DATES
    // =====================================

    if (!departureDate || departureDate < todayString) {

        bookingMessage.innerHTML =
            '<div class="alert alert-danger">Please select a valid departure date.</div>';

        return;
    }

    if (!returnDate || returnDate <= departureDate) {

        bookingMessage.innerHTML =
            '<div class="alert alert-danger">Return date must be after the departure date.</div>';

        return;
    }


    // =====================================
    // VALIDATE DESTINATION
    // =====================================

    if (!destination || !destinationPrices[destination]) {

        bookingMessage.innerHTML =
            '<div class="alert alert-danger">Please select a valid destination.</div>';

        return;
    }


    // =====================================
    // CREATE BOOKING OBJECT
    // =====================================

    const booking = {

        id: "WL" + Date.now(),

        customerName: name,

        customerEmail: email,

        customerPhone: phone,

        destination: destination,

        travellers: travellers,

        departureDate: departureDate,

        returnDate: returnDate,

        totalPrice: totalPrice,

        bookingDate: new Date().toLocaleDateString(),

        status: "Confirmed"

    };


    // =====================================
    // GET EXISTING BOOKINGS
    // =====================================

    let bookings = JSON.parse(
        localStorage.getItem("wanderlustBookings")
    ) || [];


    // =====================================
    // ADD NEW BOOKING
    // =====================================

    bookings.push(booking);


    // =====================================
    // SAVE BOOKINGS TO LOCAL STORAGE
    // =====================================

    localStorage.setItem(
        "wanderlustBookings",
        JSON.stringify(bookings)
    );


    // =====================================
    // SHOW SUCCESS MESSAGE
    // =====================================

    bookingMessage.innerHTML = `
        <div class="alert alert-success">

            <h5>Booking Submitted Successfully!</h5>

            <p>Thank you, ${name}!</p>

            <p>
                Your destination:
                <strong>${destination}</strong>
            </p>

            <p>
                Number of travellers:
                <strong>${travellers}</strong>
            </p>

            <p>
                Estimated price:
                <strong>NPR ${totalPrice.toLocaleString("en-IN")}</strong>
            </p>

            <p>
                Booking ID:
                <strong>${booking.id}</strong>
            </p>

            <p>Your booking has been saved successfully.</p>

        </div>
    `;


    // =====================================
    // CLEAR FORM AFTER SUCCESSFUL BOOKING
    // =====================================

    bookingForm.reset();

    returnInput.min = todayString;

    estimatedPrice.textContent = "NPR 0";

    priceDescription.textContent =
        "Select a destination to calculate your estimated price.";

});
