# Story 2.6: Auth State Management
**As a** developer
**I want** to manage auth state globally
**So that** pages redirect based on login status

## Tasks
- [ ] Create auth check function (auth.js)
- [ ] Redirect to login if not authenticated (protected pages)
- [ ] Redirect to dashboard if authenticated (login/signup pages)
- [ ] Store session in Supabase (handled automatically)
- [ ] Implement logout function
- [ ] Clear session on logout
- [ ] Add logout button to all protected pages

## Acceptance Criteria
- Protected pages redirect to login if not authenticated
- Login/signup redirect to dashboard if already logged in
- Logout clears session and redirects to login
- Auth state persists on page refresh
