// Function to get booking details from backend
document.getElementById('checkBookingForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const bookingId = document.getElementById('bookingId').value.trim();
  const detailsDiv = document.getElementById('bookingDetails');
  detailsDiv.innerHTML = 'Loading...';

  try {
    const response = await fetch(`/api/bookings/${bookingId}`);
    if (!response.ok) {
      detailsDiv.innerHTML = `<div class="alert alert-danger">Booking not found. Please check your Booking ID.</div>`;
      return;
    }

    const data = await response.json();

    // Display booking and property details
    detailsDiv.innerHTML = `
      <div class="card">
        <div class="card-body">
          <h4 class="card-title">Booking Details</h4>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Mobile:</strong> ${data.mobile}</p>
          <p><strong>Check-In:</strong> ${data.checkIn}</p>
          <p><strong>Check-Out:</strong> ${data.checkOut}</p>

          <h5 class="mt-3">Property Details</h5>
          <p><strong>Title:</strong> ${data.listing?.title || 'N/A'}</p>
          <p><strong>Location:</strong> ${data.listing?.address?.market || 'N/A'}</p>
          <p><strong>Bedrooms:</strong> ${data.listing?.bedrooms || 'N/A'}</p>
          <p><strong>Property Type:</strong> ${data.listing?.property_type || 'N/A'}</p>
        </div>
      </div>
    `;
  } catch (err) {
    console.error(err);
    detailsDiv.innerHTML = `<div class="alert alert-danger">An error occurred while fetching your booking.</div>`;
  }
});