// Global variables
let map;
let selectedMarker;
let cityMarkers = [];

// City data with coordinates and Wikipedia search terms
const cities = [
    { name: "New York City", country: "USA", lat: 40.7128, lng: -74.0060, searchTerm: "New York City" },
    { name: "London", country: "UK", lat: 51.5074, lng: -0.1278, searchTerm: "London" },
    { name: "Paris", country: "France", lat: 48.8566, lng: 2.3522, searchTerm: "Paris" },
    { name: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, searchTerm: "Tokyo" },
    { name: "Sydney", country: "Australia", lat: -33.8688, lng: 151.2093, searchTerm: "Sydney" },
    { name: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708, searchTerm: "Dubai" },
    { name: "Rio de Janeiro", country: "Brazil", lat: -22.9068, lng: -43.1729, searchTerm: "Rio de Janeiro" },
    { name: "Cairo", country: "Egypt", lat: 30.0444, lng: 31.2357, searchTerm: "Cairo" },
    { name: "Mumbai", country: "India", lat: 19.0760, lng: 72.8777, searchTerm: "Mumbai" },
    { name: "Beijing", country: "China", lat: 39.9042, lng: 116.4074, searchTerm: "Beijing" },
    { name: "Los Angeles", country: "USA", lat: 34.0522, lng: -118.2437, searchTerm: "Los Angeles" },
    { name: "Moscow", country: "Russia", lat: 55.7558, lng: 37.6176, searchTerm: "Moscow" },
    { name: "Toronto", country: "Canada", lat: 43.6532, lng: -79.3832, searchTerm: "Toronto" },
    { name: "Berlin", country: "Germany", lat: 52.5200, lng: 13.4050, searchTerm: "Berlin" },
    { name: "Rome", country: "Italy", lat: 41.9028, lng: 12.4964, searchTerm: "Rome" },
    { name: "Barcelona", country: "Spain", lat: 41.3851, lng: 2.1734, searchTerm: "Barcelona" },
    { name: "Amsterdam", country: "Netherlands", lat: 52.3676, lng: 4.9041, searchTerm: "Amsterdam" },
    { name: "Vienna", country: "Austria", lat: 48.2082, lng: 16.3738, searchTerm: "Vienna" },
    { name: "Prague", country: "Czech Republic", lat: 50.0755, lng: 14.4378, searchTerm: "Prague" },
    { name: "Istanbul", country: "Turkey", lat: 41.0082, lng: 28.9784, searchTerm: "Istanbul" },
    { name: "Cape Town", country: "South Africa", lat: -33.9249, lng: 18.4241, searchTerm: "Cape Town" },
    { name: "Bangkok", country: "Thailand", lat: 13.7563, lng: 100.5018, searchTerm: "Bangkok" },
    { name: "Singapore", country: "Singapore", lat: 1.3521, lng: 103.8198, searchTerm: "Singapore" },
    { name: "Hong Kong", country: "Hong Kong", lat: 22.3193, lng: 114.1694, searchTerm: "Hong Kong" },
    { name: "Seoul", country: "South Korea", lat: 37.5665, lng: 126.9780, searchTerm: "Seoul" },
    { name: "Melbourne", country: "Australia", lat: -37.8136, lng: 144.9631, searchTerm: "Melbourne" },
    { name: "Chicago", country: "USA", lat: 41.8781, lng: -87.6298, searchTerm: "Chicago" },
    { name: "San Francisco", country: "USA", lat: 37.7749, lng: -122.4194, searchTerm: "San Francisco" },
    { name: "Mexico City", country: "Mexico", lat: 19.4326, lng: -99.1332, searchTerm: "Mexico City" },
    { name: "Buenos Aires", country: "Argentina", lat: -34.6118, lng: -58.3960, searchTerm: "Buenos Aires" }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    populateCityDropdown();
    setupEventListeners();
});

// Initialize Leaflet map
function initializeMap() {
    // Initialize map centered on Utah
    map = L.map('map').setView([39.3200, -111.0937], 6);
    
    // Add OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
    
    // Add clickable markers for all cities
    addCityMarkers();
    
    // Add a marker for Salt Lake City, Utah as initial reference
    const utahMarker = L.marker([40.7608, -111.8910])
        .addTo(map)
        .bindPopup('<b>Salt Lake City, Utah</b><br>The initial view shows the state of Utah');
}

// Populate the city dropdown
function populateCityDropdown() {
    const citySelect = document.getElementById('citySelect');
    
    cities.forEach((city, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = `${city.name}, ${city.country}`;
        citySelect.appendChild(option);
    });
}

// Setup event listeners
function setupEventListeners() {
    const citySelect = document.getElementById('citySelect');
    citySelect.addEventListener('change', handleCitySelection);
}

// Handle city selection from dropdown
function handleCitySelection(event) {
    const selectedIndex = event.target.value;
    
    if (selectedIndex === '') {
        // Clear selection
        if (selectedMarker) {
            map.removeLayer(selectedMarker);
            selectedMarker = null;
        }
        document.getElementById('cityInfo').innerHTML = '<p>Select a city from the dropdown to view information.</p>';
        return;
    }
    
    const selectedCity = cities[selectedIndex];
    
    // Remove previous marker if exists
    if (selectedMarker) {
        map.removeLayer(selectedMarker);
    }
    
    // Add marker for selected city
    selectedMarker = L.marker([selectedCity.lat, selectedCity.lng])
        .addTo(map)
        .bindPopup(`<b>${selectedCity.name}, ${selectedCity.country}</b>`)
        .openPopup();
    
    // Zoom to selected city
    map.setView([selectedCity.lat, selectedCity.lng], 10);
    
    // Fetch city information from Wikipedia
    fetchCityInfo(selectedCity);
}

// Add clickable markers for all cities
function addCityMarkers() {
    cities.forEach((city, index) => {
        const marker = L.marker([city.lat, city.lng])
            .bindPopup(`
                <div class="marker-popup">
                    <h4>${city.name}, ${city.country}</h4>
                    <p><strong>Coordinates:</strong><br>
                    ${formatCoordinates(city.lat, city.lng)}</p>
                    <button onclick="selectCityFromMarker(${index})" class="popup-button">
                        View Details
                    </button>
                </div>
            `)
            .addTo(map);
        
        cityMarkers.push(marker);
    });
}

// Function to select city from marker click
function selectCityFromMarker(index) {
    const citySelect = document.getElementById('citySelect');
    citySelect.value = index;
    citySelect.dispatchEvent(new Event('change'));
}

// Fetch city information from Wikipedia
async function fetchCityInfo(city) {
    const cityInfoDiv = document.getElementById('cityInfo');
    
    // Show loading state
    cityInfoDiv.innerHTML = `
        <div class="loading"></div>
        <span>Loading information about ${city.name}...</span>
    `;
    
    try {
        // Use Wikipedia API to get page summary
        const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(city.searchTerm)}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Fetch photos from Wikipedia
        const photos = await fetchCityPhotos(city.searchTerm);
        
        // Display the information
        cityInfoDiv.innerHTML = `
            <h4>${city.name}, ${city.country}</h4>
            <p><strong>Coordinates:</strong> ${formatCoordinates(city.lat, city.lng)}</p>
            ${data.extract ? `<p><strong>About:</strong> ${data.extract}</p>` : ''}
            ${data.coordinates ? `<p><strong>Wikipedia Coordinates:</strong> ${formatCoordinates(data.coordinates.lat, data.coordinates.lon)}</p>` : ''}
            ${data.url ? `<p><a href="${data.url}" target="_blank" style="color: #667eea; text-decoration: none;">Read more on Wikipedia →</a></p>` : ''}
            ${photos.length > 0 ? `
                <div class="photos-section">
                    <h5>Photos of ${city.name}</h5>
                    <div class="photos-grid">
                        ${photos.map(photo => `
                            <div class="photo-item">
                                <img src="${photo.thumbnail}" 
                                     alt="${photo.title}" 
                                     title="${photo.title}"
                                     onclick="openPhotoModal('${photo.url}', '${photo.title.replace(/'/g, "\\'")}')"
                                     loading="lazy">
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        `;
        
    } catch (error) {
        console.error('Error fetching city info:', error);
        cityInfoDiv.innerHTML = `
            <div class="error">
                <strong>Error loading city information</strong><br>
                ${error.message}<br>
                <small>You can still explore the city on the map!</small>
            </div>
            <h4>${city.name}, ${city.country}</h4>
            <p><strong>Coordinates:</strong> ${formatCoordinates(city.lat, city.lng)}</p>
        `;
    }
}

// Fetch city photos from Wikipedia
async function fetchCityPhotos(searchTerm) {
    try {
        // Use Wikipedia API to get images
        const response = await fetch(`https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=images&titles=${encodeURIComponent(searchTerm)}&imlimit=10`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const pages = data.query.pages;
        const pageId = Object.keys(pages)[0];
        
        if (!pageId || pageId === '-1') {
            return [];
        }
        
        const images = pages[pageId].images || [];
        
        // Filter for relevant images (exclude common files, maps, etc.)
        const relevantImages = images.filter(img => 
            img.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            img.title.toLowerCase().includes('skyline') ||
            img.title.toLowerCase().includes('downtown') ||
            img.title.toLowerCase().includes('landmark') ||
            img.title.toLowerCase().includes('building') ||
            img.title.toLowerCase().includes('street')
        ).slice(0, 6); // Limit to 6 photos
        
        // Get image URLs
        const photoPromises = relevantImages.map(async (image) => {
            try {
                const imageResponse = await fetch(`https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&titles=${encodeURIComponent(image.title)}&iiprop=url|size&iiurlwidth=300`);
                const imageData = await imageResponse.json();
                const imagePages = imageData.query.pages;
                const imagePageId = Object.keys(imagePages)[0];
                
                if (imagePages[imagePageId] && imagePages[imagePageId].imageinfo) {
                    const imageInfo = imagePages[imagePageId].imageinfo[0];
                    return {
                        url: imageInfo.url,
                        thumbnail: imageInfo.thumburl || imageInfo.url,
                        title: image.title.replace(/^File:/, '').replace(/\.[^.]+$/, '')
                    };
                }
            } catch (error) {
                console.error('Error fetching image info:', error);
            }
            return null;
        });
        
        const photos = await Promise.all(photoPromises);
        return photos.filter(photo => photo !== null);
        
    } catch (error) {
        console.error('Error fetching photos:', error);
        return [];
    }
}

// Open photo modal
function openPhotoModal(imageUrl, title) {
    const modal = document.createElement('div');
    modal.className = 'photo-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <img src="${imageUrl}" alt="${title}">
            <p>${title}</p>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    const closeModal = () => {
        document.body.removeChild(modal);
    };
    
    closeBtn.onclick = closeModal;
    modal.onclick = (e) => {
        if (e.target === modal) closeModal();
    };
    
    // ESC key to close
    const handleKeyPress = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', handleKeyPress);
        }
    };
    document.addEventListener('keydown', handleKeyPress);
}

// Utility function to format coordinates
function formatCoordinates(lat, lng) {
    const latDir = lat >= 0 ? 'N' : 'S';
    const lngDir = lng >= 0 ? 'E' : 'W';
    return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lng).toFixed(4)}°${lngDir}`;
}

// Add some interactive features
map.on('click', function(e) {
    if (selectedMarker) {
        const distance = map.distance(e.latlng, selectedMarker.getLatLng());
        const distanceKm = (distance / 1000).toFixed(2);
        L.popup()
            .setLatLng(e.latlng)
            .setContent(`Distance from selected city: ${distanceKm} km`)
            .openOn(map);
    }
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    const citySelect = document.getElementById('citySelect');
    const currentIndex = parseInt(citySelect.value) || -1;
    
    if (e.key === 'ArrowDown' && currentIndex < cities.length - 1) {
        citySelect.value = currentIndex + 1;
        citySelect.dispatchEvent(new Event('change'));
    } else if (e.key === 'ArrowUp' && currentIndex > 0) {
        citySelect.value = currentIndex - 1;
        citySelect.dispatchEvent(new Event('change'));
    }
});
