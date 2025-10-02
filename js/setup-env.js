// This file is for development purposes only
// It helps to set up the environment variables from .env in the browser
// DO NOT include this in production!

import { setDevEnvVariables } from './config.js';

document.addEventListener('DOMContentLoaded', () => {
  // Check if we're in development mode
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    // Create a form to input Supabase credentials
    const setupForm = document.createElement('div');
    setupForm.id = 'env-setup-form';
    setupForm.style.cssText = `
      position: fixed;
      bottom: 10px;
      right: 10px;
      background: #f0f0f0;
      padding: 15px;
      border-radius: 5px;
      box-shadow: 0 0 10px rgba(0,0,0,0.1);
      z-index: 9999;
      display: none;
    `;

    setupForm.innerHTML = `
      <h4>Development Environment Setup</h4>
      <p>Enter your Supabase credentials:</p>
      <div style="margin-bottom: 10px;">
        <label for="supabase-url">Supabase URL:</label>
        <input type="text" id="supabase-url" style="width: 100%;" value="${localStorage.getItem('SUPABASE_URL') || ''}">
      </div>
      <div style="margin-bottom: 10px;">
        <label for="supabase-key">Supabase Anon Key:</label>
        <input type="text" id="supabase-key" style="width: 100%;" value="${localStorage.getItem('SUPABASE_ANON_KEY') || ''}">
      </div>
      <button id="save-env">Save</button>
      <button id="close-setup">Close</button>
    `;

    document.body.appendChild(setupForm);

    // Add a button to show the setup form
    const showButton = document.createElement('button');
    showButton.id = 'show-env-setup';
    showButton.textContent = '⚙️ Dev Setup';
    showButton.style.cssText = `
      position: fixed;
      bottom: 10px;
      right: 10px;
      z-index: 9998;
      padding: 5px 10px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    `;

    document.body.appendChild(showButton);

    // Event listeners
    document.getElementById('show-env-setup').addEventListener('click', () => {
      document.getElementById('env-setup-form').style.display = 'block';
      document.getElementById('show-env-setup').style.display = 'none';
    });

    document.getElementById('close-setup').addEventListener('click', () => {
      document.getElementById('env-setup-form').style.display = 'none';
      document.getElementById('show-env-setup').style.display = 'block';
    });

    document.getElementById('save-env').addEventListener('click', () => {
      const url = document.getElementById('supabase-url').value;
      const key = document.getElementById('supabase-key').value;

      if (url && key) {
        setDevEnvVariables(url, key);
        alert('Supabase credentials saved! Please refresh the page.');
      } else {
        alert('Please enter both URL and Anon Key');
      }
    });
  }
});

// Export nothing - this file is meant to be included directly in HTML
export {};
