# Epic 2: Authentication & User Management
**Goal**: Implement all authentication methods and user profiles
**Estimated Time**: 4-5 hours

## Story 2.1: Supabase Client Initialization
**As a** developer
**I want** to initialize Supabase client
**So that** I can use it across the app

**Tasks**:
- [ ] Create supabase-client.js
- [ ] Initialize Supabase with URL and anon key
- [ ] Export client for use in other files
- [ ] Add error handling for initialization

**Acceptance Criteria**:
- Supabase client initialized correctly
- Can be imported in other JS files
- No console errors

---

## Story 2.2: Login Page with Social Auth
**As a** user
**I want** to log in with email or social accounts
**So that** I can access the app

**Tasks**:
- [ ] Create index.html structure
- [ ] Add Google login button with icon
- [ ] Add GitHub login button with icon
- [ ] Add OR divider
- [ ] Add email/password login form
- [ ] Add link to signup page
- [ ] Style social auth buttons (auth.css)
- [ ] Implement email login (auth.js)
- [ ] Implement Google OAuth (auth.js)
- [ ] Implement GitHub OAuth (auth.js)
- [ ] Add loading states during OAuth
- [ ] Add error handling and toasts

**Acceptance Criteria**:
- Login page looks clean and modern
- Social buttons match brand guidelines
- Email login works
- Google OAuth redirects and logs in
- GitHub OAuth redirects and logs in
- Error messages display properly

---

## Story 2.3: Signup Page with Social Auth
**As a** new user
**I want** to sign up with email or social accounts
**So that** I can create an account

**Tasks**:
- [ ] Create signup.html structure
- [ ] Add Google signup button
- [ ] Add GitHub signup button
- [ ] Add OR divider
- [ ] Add signup form (email, password, display name)
- [ ] Add link back to login
- [ ] Style consistently with login page
- [ ] Implement email signup (auth.js)
- [ ] Create profile after email signup
- [ ] Handle OAuth signup (same as login)
- [ ] Add validation for all fields
- [ ] Add password strength indicator

**Acceptance Criteria**:
- Signup page matches login design
- Email signup creates account and profile
- Social signup works (redirects to OAuth)
- Display name required for email signup
- Link to login works
- Validation prevents invalid data

---

## Story 2.4: OAuth Callback Handler
**As a** user
**I want** OAuth login to complete smoothly
**So that** I'm logged in after granting permissions

**Tasks**:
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

**Acceptance Criteria**:
- OAuth callback extracts all user data
- Profile created with social data
- Display name and picture saved
- Redirects to dashboard after success
- Shows error and redirects to login on failure

---

## Story 2.5: Profile Page
**As a** user
**I want** to view and edit my profile
**So that** I can update my information

**Tasks**:
- [ ] Create profile.html structure
- [ ] Display profile picture (circular avatar)
- [ ] Show auth provider badge (Google/GitHub/Email icon)
- [ ] Show display name (editable input)
- [ ] Show email (read-only)
- [ ] Add profile picture URL input (allow override)
- [ ] Add save button
- [ ] Implement profile fetch (profile.js)
- [ ] Implement profile update (profile.js)
- [ ] Add validation for display name
- [ ] Add validation for picture URL
- [ ] Show success/error messages
- [ ] Add back to dashboard button

**Acceptance Criteria**:
- Profile displays current user data
- Auth provider badge shows correct icon
- Can edit display name
- Can edit/override profile picture
- Email is read-only
- Save updates profile
- Validation prevents invalid data

---

## Story 2.6: Auth State Management
**As a** developer
**I want** to manage auth state globally
**So that** pages redirect based on login status

**Tasks**:
- [ ] Create auth check function (auth.js)
- [ ] Redirect to login if not authenticated (protected pages)
- [ ] Redirect to dashboard if authenticated (login/signup pages)
- [ ] Store session in Supabase (handled automatically)
- [ ] Implement logout function
- [ ] Clear session on logout
- [ ] Add logout button to all protected pages

**Acceptance Criteria**:
- Protected pages redirect to login if not authenticated
- Login/signup redirect to dashboard if already logged in
- Logout clears session and redirects to login
- Auth state persists on page refresh
