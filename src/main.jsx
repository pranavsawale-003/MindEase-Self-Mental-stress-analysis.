
import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { MindEaseProvider } from './context/MindEaseContext.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MindEaseProvider>
      <App />
    </MindEaseProvider>
  </React.StrictMode>
);
