// js/supabase-client.js
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.39.3/+esm'

// Supabase configuration
const SUPABASE_URL = 'https://jkwdpqzxfcjmvgpxkiug.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imprd2RwcXp4ZmNqbXZncHhraXVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTI5MzMxNzcsImV4cCI6MjAyODUwOTE3N30.4Dpj8aqm3u-Hh4_5UQr9jEMFMqAIIwh-JzGMcXYBv7I'

// Initialize Supabase client with error handling
let supabase = null

try {
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  })
  console.log('Supabase client initialized successfully')
} catch (error) {
  console.error('Error initializing Supabase client:', error.message)
  showToast('Failed to initialize app. Please try again later.', 'error')
}

// Helper function to show toast notifications
function showToast(message, type = 'info') {
  const toast = document.createElement('div')
  toast.className = `toast toast-${type}`
  toast.textContent = message

  // Create toast container if it doesn't exist
  let toastContainer = document.querySelector('.toast-container')
  if (!toastContainer) {
    toastContainer = document.createElement('div')
    toastContainer.className = 'toast-container'
    document.body.appendChild(toastContainer)
  }

  toastContainer.appendChild(toast)

  // Animate in
  setTimeout(() => toast.classList.add('show'), 10)

  // Auto dismiss after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show')
    setTimeout(() => toast.remove(), 300)
  }, 3000)
}

// Export the initialized client
export { supabase }
