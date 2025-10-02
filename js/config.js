// This file safely exposes environment variables to client-side code
// In a real production environment, you would inject these values during build/deployment

// Create a global env object if it doesn't exist
window.env = window.env || {};

// Load environment variables from .env file (in development)
// In production, these would be injected during build or by your hosting provider
async function loadEnvVariables() {
  try {
    // In development, you might fetch this from a special endpoint that reads .env
    // For this example, we're hardcoding the values that would come from .env
    // IMPORTANT: In production, use a proper build process to inject these values

    // This is a placeholder. Replace with your actual method of loading env vars
    const response = await fetch('/api/env-vars');
    const envVars = await response.json();

    window.env.SUPABASE_URL = envVars.SUPABASE_URL;
    window.env.SUPABASE_ANON_KEY = envVars.SUPABASE_ANON_KEY;
  } catch (error) {
    console.error('Failed to load environment variables:', error);

    // Fallback for development - REMOVE IN PRODUCTION
    // This is just for development convenience
    window.env.SUPABASE_URL = localStorage.getItem('SUPABASE_URL') || '';
    window.env.SUPABASE_ANON_KEY = localStorage.getItem('SUPABASE_ANON_KEY') || '';
  }
}

// Function to set environment variables (for development only)
// This should be removed in production
function setDevEnvVariables(url, key) {
  localStorage.setItem('SUPABASE_URL', url);
  localStorage.setItem('SUPABASE_ANON_KEY', key);
  window.env.SUPABASE_URL = url;
  window.env.SUPABASE_ANON_KEY = key;
  console.log('Development environment variables set');
}

// Initialize
loadEnvVariables();

export { loadEnvVariables, setDevEnvVariables };
