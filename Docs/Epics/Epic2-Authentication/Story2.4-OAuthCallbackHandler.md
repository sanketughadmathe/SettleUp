# Story 2.4: OAuth Callback Handler
**As a** user
**I want** OAuth login to complete smoothly
**So that** I'm logged in after granting permissions

## Tasks
- [ ] Create auth-callback.html
- [ ] Extract session from URL hash
- [ ] Get user metadata from session
- [ ] Extract display name (full_name, name, or email)
- [ ] Extract profile picture (avatar_url or picture)
- [ ] Extract auth provider
- [ ] Create or update profile in database
- [ ] Handle errors gracefully
- [ ] Redirect to dashboard on success
- [ ] Redirect to login on failure

## Acceptance Criteria
- OAuth callback extracts all user data
- Profile created with social data
- Display name and picture saved
- Redirects to dashboard after success
- Shows error and redirects to login on failure
