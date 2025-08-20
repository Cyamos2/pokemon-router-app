import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Get root element
const container = document.getElementById('root');

// Ensure root exists
if (!container) {
  throw new Error("Root element not found. Make sure there's a div with id='root' in index.html");
}

// Create root and render app
const root = ReactDOM.createRoot(container);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);