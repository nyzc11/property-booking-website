// Function to get the query parameter value from the URL
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}


// Set minimum check-in and check-out dates to today or later
function setMinBookingDates() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('checkIn').setAttribute('min', today);
    document.getElementById('checkOut').setAttribute('min', today);
}

document.getElementById('bookingForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    try {
        const checkIn = document.getElementById('checkIn').value;
        const checkOut = document.getElementById('checkOut').value;
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const mobile = document.getElementById('mobile').value;
        const postal_address = document.getElementById('postalAddress').value;
        const home_address = document.getElementById('homeAddress').value;
        const listingId = document.getElementById('listingId').value;

        const response = await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ checkIn, checkOut, name, email, mobile, postal_address, home_address, listingId })
        });

        const data = await response.json(); // parse JSON regardless of status

        if (!response.ok) {
            // show backend validation error
            alert(data.error || 'There was an error with your booking. Please try again.');
            return; // stop further execution
        }

        // success
        window.location.href = '/confirmation.html';

    } catch (error) {
        console.error('Unexpected error:', error);
        alert('There was an unexpected error. Please try again.');
    }
});


document.addEventListener('DOMContentLoaded', () => {
    // Extract propertyId from URL
    const listingId = getQueryParam('propertyId'); // Use 'propertyId' based on your URL format
    
    if (listingId) {
        document.getElementById('listingId').value = listingId;
    } else {
        alert("No property ID found in the URL");
    }

    setMinBookingDates();
});