const API_BASE_URL = 'http://localhost:3000/api';

document.addEventListener('DOMContentLoaded', () => {
    const textForm = document.getElementById('textForm');
    const textInput = document.getElementById('textInput');
    const statusMessage = document.getElementById('statusMessage');
    const dataList = document.getElementById('dataList');
    const refreshButton = document.getElementById('refreshButton');

    // Load initial data
    fetchData();

    // Handle form submission (Saving Data)
    textForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Prevent page reload
        
        const textToSave = textInput.value;
        statusMessage.textContent = 'Saving...';
        statusMessage.className = '';

        try {
            // Send POST request to backend
            const response = await fetch(`${API_BASE_URL}/texts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: textToSave }),
            });

            const result = await response.json();

            if (response.ok) {
                statusMessage.textContent = 'Data saved successfully!';
                statusMessage.className = 'success';
                textInput.value = ''; // Clear input
                fetchData(); // Refresh the list
            } else {
                throw new Error(result.error || 'Failed to save');
            }
        } catch (error) {
            console.error('Error saving:', error);
            statusMessage.textContent = `Error: ${error.message}`;
            statusMessage.className = 'error';
        }

        // Clear status message after 3 seconds
        setTimeout(() => {
            statusMessage.textContent = '';
            statusMessage.className = '';
        }, 3000);
    });

    // Handle Refresh Button
    refreshButton.addEventListener('click', fetchData);

    // Function to fetch data from backend
    async function fetchData() {
        dataList.innerHTML = '<p class="loading">Fetching latest data...</p>';
        
        try {
            // Send GET request to backend
            const response = await fetch(`${API_BASE_URL}/texts`);
            
            if (!response.ok) {
                throw new Error('Failed to fetch data');
            }
            
            const data = await response.json();
            
            renderDataList(data);
        } catch (error) {
            console.error('Error fetching data:', error);
            dataList.innerHTML = `<p class="error">Could not connect to backend. Is the server running?</p>`;
        }
    }

    // Function to display data in the UI
    function renderDataList(items) {
        if (items.length === 0) {
            dataList.innerHTML = '<p>No data stored yet. Add some above!</p>';
            return;
        }

        dataList.innerHTML = ''; // Clear current list

        items.forEach(item => {
            const div = document.createElement('div');
            div.className = 'data-item';
            
            // Format the date nicely
            const date = new Date(item.createdAt).toLocaleString();
            
            div.innerHTML = `
                <span class="text-content">${escapeHTML(item.text)}</span>
                <span class="timestamp">Saved on: ${date}</span>
            `;
            dataList.appendChild(div);
        });
    }

    // Basic HTML escaping to prevent XSS (Cross-Site Scripting)
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag])
        );
    }
});
