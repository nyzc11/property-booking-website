// Function to capitalize each word in the location input
function capitalizeWords(input) {
    return input.replace(/\b\w/g, char => char.toUpperCase());
}

// Submit event listener for the form
document.getElementById('searchForm').addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent the default form submission

    // Get the value from the location input field
    let location = document.getElementById('location').value;
    let bedrooms = document.getElementById('bedrooms').value;
    let propertyType = document.getElementById('propertyType').value; // Access the value

    location = capitalizeWords(location); // Capitalize words
    //propertyType = capitalizeWords(propertyType);

    const queryParams = new URLSearchParams();
    queryParams.append('location', location);

    if (bedrooms) {
        queryParams.append('bedrooms', bedrooms);
    }
    if (propertyType) {
        queryParams.append('propertyType', propertyType);
    }

    // Fetch data from the server, passing the location as a query parameter
    fetch(`http://localhost:3000/api/data?${queryParams.toString()}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok ' + response.statusText);
            }
            return response.json(); // Parse the JSON from the response
        })
        .then(data => {
            const tableBody = document.getElementById('data');
            tableBody.innerHTML = ''; // Clear existing rows

            const summaryRow = document.createElement('tr');
            const summaryCell = document.createElement('td');
            summaryCell.colSpan = 6; // Adjusted to 6 columns to include property type
            summaryCell.textContent = `${data.length} Listings that match your preference`;
            summaryCell.style.fontSize = '1.2em';
            summaryCell.style.fontWeight = 'bold';
            summaryRow.appendChild(summaryCell);
            tableBody.appendChild(summaryRow); // Append the summary row to the table body

            // Loop through the filtered data and display it in the table
            data.forEach(item => {
                const row = document.createElement('tr'); // Create a new table row
                const nameCell = document.createElement('td'); // Table cell for name
                const summaryCell = document.createElement('td'); // Table cell for summary
                const locationCell = document.createElement('td'); // Table cell for location
                const propertyTypeCell = document.createElement('td'); // Table cell for property type
                const priceCell = document.createElement('td'); // Table cell for price
                const ratingCell = document.createElement('td'); // Table cell for rating

                const link = document.createElement('a');
                link.href = `/booking.html?propertyId=${item._id}`;
                link.textContent = item.name; // Set link text to the property name
            
                nameCell.appendChild(link); // Add the link to the name cell
                summaryCell.textContent = item.summary || 'N/A'; // Set summary cell text
                locationCell.textContent = item.address?.market || 'N/A'; // Set location cell text
                propertyTypeCell.textContent = item.property_type || 'N/A'; // Set property type cell text
                priceCell.textContent = item.price ? `$${item.price.$numberDecimal}` : 'N/A'; // Set price cell text
                ratingCell.textContent = item.review_scores?.review_scores_rating || 'N/A'; // Set rating cell text

                // Append cells to the row
                row.appendChild(nameCell);
                row.appendChild(summaryCell);
                row.appendChild(locationCell);
                row.appendChild(propertyTypeCell);
                row.appendChild(priceCell);
                row.appendChild(ratingCell);

                // Append the row to the table body
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error('Failed to fetch data', error));
});

// Event listener for the reset button
document.getElementById('resetButton').addEventListener('click', () => {
    fetch('http://localhost:3000/api/data') // Fetch all data again
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok ' + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            const tableBody = document.getElementById('data');
            tableBody.innerHTML = ''; // Clear existing rows

            // Loop through the data and display it in the table
            data.forEach(item => {
                const row = document.createElement('tr');
                const nameCell = document.createElement('td');
                const summaryCell = document.createElement('td');
                const locationCell = document.createElement('td');
                const propertyTypeCell = document.createElement('td');
                const priceCell = document.createElement('td');
                const ratingCell = document.createElement('td');

                const link = document.createElement('a');
                link.href = `/booking.html?propertyId=${item._id}`;
                link.textContent = item.name; // Set link text to the property name
            
                nameCell.appendChild(link); // Add the link to the name cell
                summaryCell.textContent = item.summary || 'N/A'; // Set summary cell text
                locationCell.textContent = item.address?.market || 'N/A'; // Set location cell text
                propertyTypeCell.textContent = item.property_type || 'N/A'; // Set property type cell text
                priceCell.textContent = item.price ? `$${item.price.$numberDecimal}` : 'N/A'; // Set price cell text
                ratingCell.textContent = item.review_scores?.review_scores_rating || 'N/A'; // Set rating cell text



                row.appendChild(nameCell);
                row.appendChild(summaryCell);
                row.appendChild(locationCell);
                row.appendChild(propertyTypeCell);
                row.appendChild(priceCell);
                row.appendChild(ratingCell);

                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error('Failed to fetch data', error));
});

// Initial fetch to populate table with all data
fetch('http://localhost:3000/api/data')  
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok ' + response.statusText);
        }
        return response.json();
    })
    .then(data => {
        const tableBody = document.getElementById('data');
        data.forEach(item => {
            const row = document.createElement('tr'); // Create a new table row
            const nameCell = document.createElement('td'); // Table data cell
            const summaryCell = document.createElement('td');
            const locationCell = document.createElement('td');
            const propertyTypeCell = document.createElement('td'); // Added property type cell
            const priceCell = document.createElement('td');
            const ratingCell = document.createElement('td');       

            const link = document.createElement('a');
            link.href = `/booking.html?propertyId=${item._id}`;
            link.textContent = item.name; // Set link text to the property name
        
            nameCell.appendChild(link); // Add the link to the name cell
            summaryCell.textContent = item.summary || 'N/A'; // Set summary cell text
            locationCell.textContent = item.address?.market || 'N/A'; // Set location cell text
            propertyTypeCell.textContent = item.property_type || 'N/A'; // Set property type cell text
            priceCell.textContent = item.price ? `$${item.price.$numberDecimal}` : 'N/A'; // Set price cell text
            ratingCell.textContent = item.review_scores?.review_scores_rating || 'N/A'; // Set rating cell text

            row.appendChild(nameCell);
            row.appendChild(summaryCell);
            row.appendChild(locationCell);
            row.appendChild(propertyTypeCell); // Append property type cell
            row.appendChild(priceCell);
            row.appendChild(ratingCell);
            tableBody.appendChild(row);
        });
    })
    .catch(error => console.error('Failed to fetch data', error));
