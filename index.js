import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // Standard entry for global styles (optional)

// ----------------------------------------------------
// CRITICAL: Checks for the 'root' element in index.html
// ----------------------------------------------------
const rootElement = document.getElementById('root');

if (rootElement) {
  // Use ReactDOM.createRoot for modern React 18+ apps
  ReactDOM.createRoot(rootElement).render(
    // StrictMode helps find potential problems in your components
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  // If the 'root' element is missing, log an error to help debugging
  console.error("Failed to find the root element with ID 'root' in index.html. The application cannot start.");
}

/*
NOTE:
- The `App` component is imported from `./App` (assuming App.jsx/js exists in src/).
- This code is compatible with the `react-scripts` build process Vercel is using.
*/

