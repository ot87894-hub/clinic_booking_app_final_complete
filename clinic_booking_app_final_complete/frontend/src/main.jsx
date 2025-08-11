
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
createRoot(document.getElementById('root')).render(<App />);

// Replace this value with your seeded doctor id after running backend/seed_doctor.js
window.__CLINIC_DOCTOR_ID__ = ''; 
