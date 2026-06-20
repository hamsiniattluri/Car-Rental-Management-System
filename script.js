
// Search and Filter

const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const cards = document.querySelectorAll(".car-card");

function filterCars() {

    const searchValue = searchInput.value.toLowerCase();
    const fuelValue = filterSelect.value;

    cards.forEach(card => {

        const carName = card.querySelector("h3")
                            .textContent
                            .toLowerCase();

        const carFuel = card.dataset.fuel;

        const matchesSearch =
            carName.includes(searchValue);

        const matchesFuel =
            fuelValue === "all" ||
            carFuel === fuelValue;

        if (matchesSearch && matchesFuel) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}

searchInput.addEventListener("keyup", filterCars);
filterSelect.addEventListener("change", filterCars);


// Booking Form

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const pickup = document.getElementById("pickup").value;
    const returnDate = document.getElementById("return").value;
    const car = document.getElementById("carSelect").value;

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    if (phone.length < 10) {
        alert("Please enter a valid phone number");
        return;
    }

    const booking = {
        name,
        phone,
        pickup,
        returnDate,
        car
    };

    let bookings =
        JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.push(booking);

    localStorage.setItem(
        "bookings",
        JSON.stringify(bookings)
    );

    alert("Booking Successful 🚗");

    bookingForm.reset();

});