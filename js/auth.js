// Import the Supabase client
import supabase from './supabase-client.js';

// Function to handle sign up with email and password
async function signUpWithEmail(email, password, displayName) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName
        }
      }
    });

    if (error) {
      showToast('Error signing up: ' + error.message, 'error');
      console.error(error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (err) {
    console.error('Unexpected error during signup:', err);
    showToast('An unexpected error occurred', 'error');
    return { success: false, error: err };
  }
}

// Function to handle login with email and password
async function signInWithEmail(email, password) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      showToast('Error signing in: ' + error.message, 'error');
      console.error(error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (err) {
    console.error('Unexpected error during login:', err);
    showToast('An unexpected error occurred', 'error');
    return { success: false, error: err };
  }
}

// Function to handle Google OAuth sign in
async function signInWithGoogle() {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth-callback.html`,
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        }
      }
    });

    if (error) {
      showToast('Error signing in with Google', 'error');
      console.error(error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (err) {
    console.error('Unexpected error during Google sign in:', err);
    showToast('An unexpected error occurred', 'error');
    return { success: false, error: err };
  }
}

// Function to handle GitHub OAuth sign in
async function signInWithGitHub() {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: `${window.location.origin}/auth-callback.html`
      }
    });

    if (error) {
      showToast('Error signing in with GitHub', 'error');
      console.error(error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (err) {
    console.error('Unexpected error during GitHub sign in:', err);
    showToast('An unexpected error occurred', 'error');
    return { success: false, error: err };
  }
}

// Function to handle logout
async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      showToast('Error signing out', 'error');
      console.error(error);
      return { success: false, error };
    }

    return { success: true };
  } catch (err) {
    console.error('Unexpected error during sign out:', err);
    showToast('An unexpected error occurred', 'error');
    return { success: false, error: err };
  }
}

// Function to get the current user
async function getCurrentUser() {
  try {
    const { data: { session }, error } = await supabase.auth.getSession();

    if (error) {
      console.error('Error getting session:', error);
      return null;
    }

    if (!session) {
      return null;
    }

    return session.user;
  } catch (err) {
    console.error('Unexpected error getting current user:', err);
    return null;
  }
}

// Function to check if user is authenticated and redirect if not
async function requireAuth() {
  const user = await getCurrentUser();

  if (!user) {
    window.location.href = '/index.html';
    return false;
  }

  return true;
}

// Simple toast notification function (can be replaced with a proper library)
function showToast(message, type = 'info') {
  // This is a placeholder. You should implement a proper toast notification
  // or use a library like Toastify
  alert(message);
}

// Export all functions
export {
  signUpWithEmail,
  signInWithEmail,
  signInWithGoogle,
  signInWithGitHub,
  signOut,
  getCurrentUser,
  requireAuth
};
