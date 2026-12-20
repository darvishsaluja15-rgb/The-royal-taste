event.preventDefault();

// GET CUSTOMER DETAILS

const name = document.getElementById("customerName").value;

const email = document.getElementById("customerEmail").value;

const date = document.getElementById("reservationDate").value;

const time = document.getElementById("reservationTime").value;

const guests = document.getElementById("numberOfGuests").value;


// CHECK RESERVATION DATE

const selectedDate = new Date(date + "T00:00:00");

const today = new Date();

today.setHours(0, 0, 0, 0);

if (selectedDate < today) {
    alert("Please select today or a future date.");
    return;
}


// SHOW CONFIRMATION MESSAGE

alert(
    "Thank you, " + name + "!\n\n" +
    "Your reservation enquiry has been received.\n\n" +
    "Email: " + email + "\n" +
    "Date: " + date + "\n" +
    "Time: " + time + "\n" +
    "Guests: " + guests + "\n\n" +
    "This is a demo website. No actual table has been booked."
);


// CLEAR FORM

reservationForm.reset();