## WeatherApp

A minimal client-side weather application built with plain HTML, CSS, and JavaScript.

### Features
- **Current weather lookup**: Enter a city and view current conditions.
- **Clean UI**: Simple layout styled with `style.css`.
- **Zero build tooling**: Open directly in a browser.

### Project Structure
```
weatherApp/
  index.html   # App markup and containers for results
  index.js     # Fetches and renders weather data
  style.css    # App styles
```

### Prerequisites
- A modern web browser (Chrome, Edge, Firefox, Safari).
- Optional: An internet connection if the app fetches data from a weather API.

### Getting Started
1. Clone or download this repository.
2. Open `index.html` in your browser.
3. Use the input to search for a city and view weather details.

### API Key (if applicable)
If the app requires a weather API (e.g., OpenWeatherMap):
- Create a `.env`-like step is not needed for plain HTML/JS. Instead, add your API key in `index.js` where indicated by a comment such as `// TODO: add API key here`.
- Keep your key private when sharing code publicly.

### Customization
- Update styles in `style.css` to tweak the theme.
- Modify UI elements in `index.html` to add inputs or sections.
- Extend logic in `index.js` to show forecasts, units toggle, or error states.

### Troubleshooting
- If results do not appear, open Developer Tools → Console for errors.
- Check that your API key (if used) is valid and not rate-limited.
- Some browsers may block mixed content; ensure API requests use `https`.

### License
This project is provided as-is for educational purposes. Add a license if you intend to distribute.


