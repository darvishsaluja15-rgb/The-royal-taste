// ==================================
// 1. MOBILE NAVIGATION MENU
// ==================================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// Close menu when a navigation link is clicked

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// ==================================
// 2. AUTOMATIC CURRENT YEAR
// ==================================

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// ==================================
// 3. BOOKING FORM
// ==================================

const bookingForm = document.getElementById("bookingForm");

const bookingMessage = document.getElementById("bookingMessage");

const checkIn = document.getElementById("checkIn");

const checkOut = document.getElementById("checkOut");


// Prevent selecting past dates

const today = new Date();

const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

checkIn.min = todayString;

checkOut.min = todayString;


// Update checkout date when check-in date changes

checkIn.addEventListener("change", function () {

    checkOut.min = checkIn.value;

    if (checkOut.value && checkOut.value <= checkIn.value) {
        checkOut.value = "";
    }

});


// Handle booking form submission

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("guestName").value.trim();

    const email = document.getElementById("guestEmail").value.trim();

    const phone = document.getElementById("guestPhone").value.trim();

    const room = document.getElementById("roomType").value;

    const guests = document.getElementById("guests").value;

    const arrival = checkIn.value;

    const departure = checkOut.value;


    // Check that checkout is after check-in

    if (departure <= arrival) {

        bookingMessage.style.color = "red";

        bookingMessage.textContent =
            "Please select a checkout date after your check-in date.";

        return;

    }


    // Check phone number

    if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {

        bookingMessage.style.color = "red";

        bookingMessage.textContent =
            "Please enter a valid phone number.";

        return;

    }


    // Display booking request confirmation

    bookingMessage.style.color = "green";

    bookingMessage.textContent =
        "Thank you, " + name +
        "! Your booking request for " + room +
        " has been prepared. We will need a connected booking system to receive it.";


    // Show booking details in browser console

    console.log("Booking Request");

    console.log("Guest Name:", name);

    console.log("Email:", email);

    console.log("Phone:", phone);

    console.log("Room:", room);

    console.log("Guests:", guests);

    console.log("Check-in:", arrival);

    console.log("Check-out:", departure);


    // Clear form after submission

    bookingForm.reset();

    checkIn.min = todayString;

    checkOut.min = todayString;

});