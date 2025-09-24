# World Cities Map Explorer

A modern, interactive web application that allows users to explore major cities around the world using an interactive map with Wikipedia integration for city information and photos.

## 🌍 Features

- **Interactive Leaflet Map** with OpenStreetMap basemap
- **30 Major World Cities** with clickable markers
- **City Information** fetched from Wikipedia API
- **Photo Gallery** with images scraped from Wikipedia
- **Responsive Design** that works on desktop and mobile
- **Modal Photo Viewer** with smooth animations
- **Keyboard Navigation** support
- **Error Handling** for network issues

## 🚀 Quick Start

1. **Clone or download** the project files
2. **Open `index.html`** in any modern web browser
3. **Start exploring!** The map loads centered on Utah, USA

No server setup or build process required - it's a pure client-side application.

## 📁 Project Structure

```
├── index.html          # Main HTML file
├── style.css           # CSS styles and responsive design
├── script.js           # JavaScript functionality and API calls
└── README.md          # This documentation file
```

## 🛠️ Technical Stack

- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Map Library**: [Leaflet.js](https://leafletjs.com/) v1.9.4
- **Map Tiles**: OpenStreetMap
- **Data Source**: Wikipedia REST API
- **No Dependencies**: Pure client-side, no build tools required

## 🗺️ Map Features

### Initial View
- Map starts centered on **Utah, USA** (coordinates: 39.3200, -111.0937)
- Zoom level 6 to show the entire state
- Reference marker on Salt Lake City

### City Markers
- **30 clickable markers** for major world cities
- Each marker shows a popup with:
  - City name and country
  - Latitude and longitude coordinates
  - "View Details" button to load full information

### Interactive Features
- **Click any marker** to see city information
- **Dropdown selection** for easy city browsing
- **Auto-zoom** to selected cities
- **Distance calculation** when clicking on the map

## 📊 City Data

The application includes 30 major cities from around the world:

### North America
- New York City, Los Angeles, Chicago, San Francisco, Toronto, Mexico City

### Europe
- London, Paris, Berlin, Rome, Barcelona, Amsterdam, Vienna, Prague, Istanbul, Moscow

### Asia
- Tokyo, Beijing, Mumbai, Bangkok, Singapore, Hong Kong, Seoul

### Other Continents
- Sydney, Melbourne (Australia), Dubai (UAE), Rio de Janeiro (Brazil), Buenos Aires (Argentina), Cairo (Egypt), Cape Town (South Africa)

## 🔌 API Integration

### Wikipedia REST API
- **Summary Endpoint**: `https://en.wikipedia.org/api/rest_v1/page/summary/{city}`
- **Images Endpoint**: `https://en.wikipedia.org/w/api.php?action=query&prop=images`
- **Image Info Endpoint**: `https://en.wikipedia.org/w/api.php?action=query&prop=imageinfo`

### Features
- **Automatic text extraction** from Wikipedia pages
- **Image filtering** for relevant city photos
- **Thumbnail generation** for fast loading
- **Error handling** for missing or unavailable content

## 🎨 UI/UX Features

### Responsive Design
- **Mobile-first approach** with breakpoints at 768px and 480px
- **Flexible grid layouts** for photos
- **Touch-friendly interactions** on mobile devices

### Animations
- **Smooth transitions** on hover effects
- **Modal animations** with fade-in and slide-in effects
- **Loading spinners** for better user feedback

### Accessibility
- **Keyboard navigation** (arrow keys for dropdown)
- **Proper alt text** for images
- **Focus management** for modals
- **ESC key support** for closing modals

## 🔧 Development Guide

### Adding New Cities

To add a new city, update the `cities` array in `script.js`:

```javascript
const cities = [
    // ... existing cities ...
    { 
        name: "City Name", 
        country: "Country", 
        lat: latitude, 
        lng: longitude, 
        searchTerm: "Wikipedia search term" 
    }
];
```

### Customizing the Map

The map can be customized by modifying the Leaflet configuration:

```javascript
// Change initial view
map = L.map('map').setView([latitude, longitude], zoomLevel);

// Add custom tile layers
L.tileLayer('your-tile-url', {
    attribution: 'Your attribution'
}).addTo(map);
```

### Styling Modifications

Key CSS classes for customization:
- `.container` - Main layout container
- `.map-container` - Map wrapper
- `.info-panel` - City information display
- `.photos-grid` - Photo gallery layout
- `.photo-modal` - Full-screen photo viewer

## 🚨 Error Handling

The application includes comprehensive error handling for:

- **Network failures** when fetching Wikipedia data
- **Missing images** or unavailable photo content
- **API rate limiting** (graceful degradation)
- **Invalid city selections**

Error states are displayed with user-friendly messages and fallback content.

## 🌐 Browser Compatibility

- **Chrome** 60+ ✅
- **Firefox** 55+ ✅
- **Safari** 12+ ✅
- **Edge** 79+ ✅
- **Mobile browsers** ✅

## 🔒 Security Considerations

- **CORS handling** for Wikipedia API calls
- **Input sanitization** for user-generated content
- **No sensitive data** stored or transmitted
- **Public APIs only** - no authentication required

## 📱 Mobile Optimization

- **Responsive breakpoints** for different screen sizes
- **Touch-friendly** marker interactions
- **Optimized image loading** with lazy loading
- **Reduced data usage** with thumbnail images

## 🚀 Future Enhancements

Potential improvements for future development:

1. **Offline support** with service workers
2. **Search functionality** for cities
3. **User favorites** system
4. **Weather integration** for selected cities
5. **Custom map themes** and tile layers
6. **Export functionality** for city information
7. **Social sharing** features
8. **Multi-language support**

## 🤝 Contributing

To contribute to this project:

1. **Fork the repository**
2. **Create a feature branch**
3. **Make your changes**
4. **Test across different browsers**
5. **Submit a pull request**

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Troubleshooting

### Common Issues

**Photos not loading:**
- Check internet connection
- Wikipedia API might be temporarily unavailable
- Some cities may have limited photo content

**Map not displaying:**
- Ensure Leaflet.js is loading properly
- Check browser console for JavaScript errors
- Verify internet connection for map tiles

**Mobile display issues:**
- Clear browser cache
- Ensure viewport meta tag is present
- Test with different screen orientations

### Browser Console

For debugging, check the browser console (F12) for:
- Network errors in the Network tab
- JavaScript errors in the Console tab
- API response data for troubleshooting

## 📞 Support

For questions or issues:
1. Check the troubleshooting section above
2. Review browser console for error messages
3. Test in different browsers to isolate issues
4. Verify all files are present and properly linked

---

**Happy exploring! 🌍✨**
