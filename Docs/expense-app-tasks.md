# Expense Splitting App - Development Tasks

## Epic 1: Project Setup & Infrastructure
**Goal**: Set up development environment and Supabase backend  
**Estimated Time**: 2-3 hours

### Story 1.1: Project Structure Setup
**As a** developer  
**I want** to set up the project file structure  
**So that** I have an organized codebase

**Tasks**:
- [ ] Create project folder structure
- [ ] Create all HTML files (index, signup, dashboard, group, profile, auth-callback)
- [ ] Create CSS folder with files (styles.css, components.css, auth.css)
- [ ] Create JS folder with files (auth.js, dashboard.js, group.js, profile.js, utils.js, supabase-client.js)
- [ ] Create assets folder for icons
- [ ] Download/create Google and GitHub icons

**Acceptance Criteria**:
- All files and folders exist
- File structure matches PRD section 5.1

---

### Story 1.2: Supabase Project Setup
**As a** developer  
**I want** to configure Supabase backend  
**So that** I have database and auth ready

**Tasks**:
- [ ] Create new Supabase project
- [ ] Copy project URL and anon key
- [ ] Enable email authentication
- [ ] Set up Google OAuth provider with credentials
- [ ] Set up GitHub OAuth provider with credentials
- [ ] Configure redirect URLs for OAuth

**Acceptance Criteria**:
- Supabase project is live
- Email auth enabled
- Google OAuth configured and tested
- GitHub OAuth configured and tested
- API keys stored securely

---

### Story 1.3: Database Schema Creation
**As a** developer  
**I want** to create all database tables  
**So that** I can store user data

**Tasks**:
- [ ] Create `profiles` table
- [ ] Create `groups` table
- [ ] Create `group_members` table
- [ ] Create `expenses` table
- [ ] Create `expense_splits` table
- [ ] Create `settlements` table
- [ ] Add all constraints and foreign keys
- [ ] Create trigger for auto-profile creation

**Acceptance Criteria**:
- All tables exist with correct schema
- Foreign keys properly set up
- Trigger creates profile on user signup
- Test trigger works with email and OAuth signup

---

### Story 1.4: Row Level Security (RLS)
**As a** developer  
**I want** to implement RLS policies  
**So that** users can only access their own data

**Tasks**:
- [ ] Enable RLS on all tables
- [ ] Create profiles policies (view all, update own)
- [ ] Create groups policies (view member groups, CRUD by creator)
- [ ] Create group_members policies
- [ ] Create expenses policies
- [ ] Create expense_splits policies
- [ ] Create settlements policies
- [ ] Test each policy with sample data

**Acceptance Criteria**:
- RLS enabled on all tables
- Users can only see their own groups
- Users can only edit their own expenses
- All policies tested and working

---

## Epic 2: Authentication & User Management
**Goal**: Implement all authentication methods and user profiles  
**Estimated Time**: 4-5 hours

### Story 2.1: Supabase Client Initialization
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

### Story 2.2: Login Page with Social Auth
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

### Story 2.3: Signup Page with Social Auth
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

### Story 2.4: OAuth Callback Handler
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

### Story 2.5: Profile Page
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

### Story 2.6: Auth State Management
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

---

## Epic 3: Group Management
**Goal**: Implement group CRUD operations and member management  
**Estimated Time**: 3-4 hours

### Story 3.1: Dashboard Structure
**As a** user  
**I want** to see my dashboard  
**So that** I can view all my groups

**Tasks**:
- [ ] Create dashboard.html structure
- [ ] Add header with user avatar and name
- [ ] Add "Create New Group" button
- [ ] Add empty state (no groups yet)
- [ ] Add groups container
- [ ] Style dashboard layout
- [ ] Fetch current user profile (dashboard.js)
- [ ] Display user info in header
- [ ] Add logout button
- [ ] Implement logout functionality

**Acceptance Criteria**:
- Dashboard displays user avatar and name
- Empty state shows when no groups
- Layout is clean and responsive
- Logout button works

---

### Story 3.2: Create Group
**As a** user  
**I want** to create a new group  
**So that** I can track expenses with others

**Tasks**:
- [ ] Create "Create Group" modal/form
- [ ] Add group name input (required)
- [ ] Add description textarea (optional)
- [ ] Add cancel and create buttons
- [ ] Style modal
- [ ] Implement create group function (dashboard.js)
- [ ] Insert into groups table
- [ ] Add creator to group_members
- [ ] Refresh groups list after creation
- [ ] Add validation for group name
- [ ] Show success message

**Acceptance Criteria**:
- Modal opens on button click
- Group name is required
- Group created with current user as creator
- Creator automatically added as member
- Dashboard refreshes with new group
- Success message displays

---

### Story 3.3: Display Groups List
**As a** user  
**I want** to see all my groups  
**So that** I can navigate to them

**Tasks**:
- [ ] Fetch all groups for current user (dashboard.js)
- [ ] Join with group_members to get user's groups
- [ ] Create group card component
- [ ] Display group name
- [ ] Display member count
- [ ] Display member avatars (first 3-4)
- [ ] Calculate and display user's balance in group
- [ ] Make cards clickable (navigate to group detail)
- [ ] Style group cards
- [ ] Make layout responsive (grid)

**Acceptance Criteria**:
- All user's groups display
- Each card shows name, members, and balance
- Member avatars display (with fallback)
- Cards are clickable
- Layout is responsive

---

### Story 3.4: Group Detail Page Structure
**As a** user  
**I want** to view group details  
**So that** I can see expenses and members

**Tasks**:
- [ ] Create group.html structure
- [ ] Add group name and description header
- [ ] Add group settings icon
- [ ] Add "Add Expense" button
- [ ] Add "Settle Up" button
- [ ] Add members section
- [ ] Add expenses section
- [ ] Add balances section
- [ ] Add back to dashboard button
- [ ] Style layout (2-column on desktop)
- [ ] Fetch group data on load (group.js)
- [ ] Display group info
- [ ] Handle group not found

**Acceptance Criteria**:
- Group detail page displays
- Group name and description visible
- Layout is clean and organized
- Back button works
- Handles invalid group IDs

---

### Story 3.5: Display Group Members
**As a** user  
**I want** to see all group members  
**So that** I know who's in the group

**Tasks**:
- [ ] Fetch group members with profiles (group.js)
- [ ] Join group_members with profiles
- [ ] Create member card component
- [ ] Display member avatar
- [ ] Display member name
- [ ] Show creator badge if applicable
- [ ] Style member list
- [ ] Add "Add Member" button
- [ ] Show member count

**Acceptance Criteria**:
- All group members display
- Avatars show (with fallback to initials)
- Creator is indicated
- Member list is scrollable if many members

---

### Story 3.6: Add Member to Group
**As a** user  
**I want** to add members by email  
**So that** I can share expenses with them

**Tasks**:
- [ ] Create "Add Member" modal
- [ ] Add email input
- [ ] Add search/add button
- [ ] Implement user lookup by email (group.js)
- [ ] Check if user exists
- [ ] Check if already a member
- [ ] Add to group_members table
- [ ] Refresh member list
- [ ] Show success/error messages
- [ ] Validate email format

**Acceptance Criteria**:
- Modal opens on button click
- Can search users by email
- Only registered users can be added
- Prevents duplicate members
- Member list updates after adding
- Shows helpful error messages

---

### Story 3.7: Group Settings
**As a** user  
**I want** to manage group settings  
**So that** I can edit or leave groups

**Tasks**:
- [ ] Create group settings modal
- [ ] Show edit form for name/description
- [ ] Add "Save Changes" button
- [ ] Add "Leave Group" button (if not creator)
- [ ] Add "Delete Group" button (if creator)
- [ ] Implement edit group (group.js)
- [ ] Implement leave group (group.js)
- [ ] Implement delete group (group.js)
- [ ] Check for expenses before delete
- [ ] Add confirmation dialogs
- [ ] Redirect after leave/delete

**Acceptance Criteria**:
- Settings modal opens
- Can edit group name/description
- Can leave group (non-creators)
- Can delete group (creators, no expenses)
- Cannot delete if expenses exist
- Confirmation required for destructive actions

---

## Epic 4: Expense Management
**Goal**: Implement expense CRUD with all split types  
**Estimated Time**: 5-6 hours

### Story 4.1: Add Expense - Basic Structure
**As a** user  
**I want** to add an expense  
**So that** I can track what I paid

**Tasks**:
- [ ] Create "Add Expense" modal
- [ ] Add description input
- [ ] Add amount input
- [ ] Add date picker (default: today)
- [ ] Add category dropdown
- [ ] Add "Paid by" dropdown (group members)
- [ ] Add member checkboxes (who to split with)
- [ ] Add cancel and save buttons
- [ ] Style modal
- [ ] Add form validation

**Acceptance Criteria**:
- Modal opens on button click
- All fields present
- Paid by dropdown lists all members
- Can select multiple members for split
- Validation prevents invalid data

---

### Story 4.2: Split Type Selector
**As a** user  
**I want** to choose how to split an expense  
**So that** I can split fairly

**Tasks**:
- [ ] Add split type selector (tabs or dropdown)
- [ ] Create 4 options: Equal, Unequal, Percentage, Shares
- [ ] Show different input UI based on selection
- [ ] Style split type selector
- [ ] Implement UI switching (group.js)

**Acceptance Criteria**:
- Split type selector visible
- Selecting type changes input UI
- All 4 types available
- Default is "Equal"

---

### Story 4.3: Equal Split Implementation
**As a** user  
**I want** to split an expense equally  
**So that** everyone pays the same

**Tasks**:
- [ ] Calculate equal split (utils.js)
- [ ] Show preview of split amounts
- [ ] No additional input needed
- [ ] Implement save expense function (group.js)
- [ ] Insert into expenses table
- [ ] Calculate splits for selected members
- [ ] Insert into expense_splits table
- [ ] Refresh expenses list
- [ ] Show success message

**Acceptance Criteria**:
- Equal split calculates correctly (amount / people)
- Expense saves to database
- Splits save with calculated amounts
- Expenses list refreshes

---

### Story 4.4: Unequal Split Implementation
**As a** user  
**I want** to specify exact amounts per person  
**So that** I can split unevenly

**Tasks**:
- [ ] Show amount input for each selected member
- [ ] Calculate total of entered amounts
- [ ] Validate: sum must equal total amount
- [ ] Show remaining/over amount
- [ ] Color code validation (green/red)
- [ ] Implement save with validation (group.js)
- [ ] Create split calculation function (utils.js)
- [ ] Prevent save if invalid

**Acceptance Criteria**:
- Input shown for each member
- Real-time validation of total
- Cannot save if amounts don't match total
- Splits save with exact amounts entered

---

### Story 4.5: Percentage Split Implementation
**As a** user  
**I want** to split by percentage  
**So that** I can split proportionally

**Tasks**:
- [ ] Show percentage input for each member
- [ ] Calculate total percentage
- [ ] Validate: sum must equal 100%
- [ ] Show remaining/over percentage
- [ ] Calculate amounts from percentages
- [ ] Show preview of calculated amounts
- [ ] Implement save with validation (group.js)
- [ ] Create percentage calculation function (utils.js)

**Acceptance Criteria**:
- Input shown for each member
- Real-time validation of percentage
- Cannot save if total ≠ 100%
- Amounts calculated correctly from percentages
- Splits save with calculated amounts

---

### Story 4.6: Shares Split Implementation
**As a** user  
**I want** to split by shares  
**So that** I can split by units/portions

**Tasks**:
- [ ] Show shares input for each member
- [ ] Calculate total shares
- [ ] Calculate amount per share
- [ ] Show preview of amounts for each person
- [ ] Implement save (group.js)
- [ ] Create shares calculation function (utils.js)

**Acceptance Criteria**:
- Input shown for each member
- At least one share must be > 0
- Amounts calculated correctly (amount × shares / total_shares)
- Preview updates in real-time
- Splits save with calculated amounts

---

### Story 4.7: Display Expenses List
**As a** user  
**I want** to see all group expenses  
**So that** I can track spending

**Tasks**:
- [ ] Fetch expenses for group (group.js)
- [ ] Join with user profiles for "paid by"
- [ ] Join with expense_splits
- [ ] Sort by date (newest first)
- [ ] Create expense card component
- [ ] Show description, amount, date
- [ ] Show category icon
- [ ] Show who paid
- [ ] Show split type
- [ ] Show who participated
- [ ] Style expense cards
- [ ] Add empty state

**Acceptance Criteria**:
- All expenses display
- Newest expenses first
- Each card shows all relevant info
- Category icons display
- Empty state shows if no expenses

---

### Story 4.8: Category Filter
**As a** user  
**I want** to filter expenses by category  
**So that** I can find specific types

**Tasks**:
- [ ] Add category filter tabs/dropdown
- [ ] Create "All" option
- [ ] Add all 6 categories
- [ ] Style category filters
- [ ] Implement filter function (group.js)
- [ ] Update expenses display on filter change
- [ ] Show count per category

**Acceptance Criteria**:
- Filter shows all categories + "All"
- Clicking filter updates expense list
- Only matching expenses show
- Can return to "All" view

---

### Story 4.9: Edit Expense
**As a** user  
**I want** to edit my expenses  
**So that** I can fix mistakes

**Tasks**:
- [ ] Add edit button to expense cards (only for creator)
- [ ] Open add expense modal with existing data
- [ ] Pre-fill all fields
- [ ] Pre-select split type
- [ ] Pre-fill split amounts/percentages/shares
- [ ] Implement update function (group.js)
- [ ] Update expenses table
- [ ] Delete old splits
- [ ] Insert new splits
- [ ] Refresh expenses list

**Acceptance Criteria**:
- Edit button only shows for expense creator
- Modal opens with all data pre-filled
- Can change any field
- Save updates expense and recalculates splits
- Expenses list refreshes

---

### Story 4.10: Delete Expense
**As a** user  
**I want** to delete my expenses  
**So that** I can remove mistakes

**Tasks**:
- [ ] Add delete button to expense cards (only for creator)
- [ ] Show confirmation dialog
- [ ] Implement delete function (group.js)
- [ ] Delete from expense_splits (cascades)
- [ ] Delete from expenses
- [ ] Refresh expenses list
- [ ] Show success message

**Acceptance Criteria**:
- Delete button only shows for expense creator
- Confirmation required
- Deletes expense and all splits
- Expenses list refreshes
- Cannot be undone (warn user)

---

## Epic 5: Balance & Settlement
**Goal**: Calculate balances and allow settlements  
**Estimated Time**: 3-4 hours

### Story 5.1: Balance Calculation
**As a** user  
**I want** to see who owes what  
**So that** I know how to settle up

**Tasks**:
- [ ] Create balance calculation function (utils.js)
- [ ] Fetch all expenses for group
- [ ] Fetch all expense_splits
- [ ] Fetch all settlements
- [ ] Calculate net balance for each member
- [ ] Determine who owes whom
- [ ] Create balance display component
- [ ] Show "You owe X" or "Y owes you Z"
- [ ] Style balance section
- [ ] Update after each expense/settlement

**Acceptance Criteria**:
- Balance calculation is accurate
- Shows simplified view (who owes whom)
- Current user's balances highlighted
- Updates in real-time after changes
- Handles edge cases (all settled, circular debts)

---

### Story 5.2: Balance Display UI
**As a** user  
**I want** to see balances clearly  
**So that** I understand my financial status

**Tasks**:
- [ ] Create balance card for each member
- [ ] Show member avatar and name
- [ ] Show amount (positive/negative)
- [ ] Color code (green = owed, red = owes)
- [ ] Show current user's net balance prominently
- [ ] Style balance cards
- [ ] Make responsive

**Acceptance Criteria**:
- Each member has a balance card
- Color coding is clear
- Current user's balance stands out
- Shows "All Settled Up" if balanced
- Layout is clean and readable

---

### Story 5.3: Settle Up Modal
**As a** user  
**I want** to record a payment  
**So that** I can settle debts

**Tasks**:
- [ ] Create "Settle Up" modal
- [ ] Add "From" dropdown (payer)
- [ ] Add "To" dropdown (payee)
- [ ] Add amount input
- [ ] Add note textarea (optional)
- [ ] Add date picker (default: today)
- [ ] Validate: payer ≠ payee
- [ ] Validate: amount > 0
- [ ] Style modal

**Acceptance Criteria**:
- Modal opens on button click
- Dropdowns list all group members
- Cannot select same person for both
- Amount must be positive
- Note is optional
- Date defaults to today

---

### Story 5.4: Record Settlement
**As a** user  
**I want** to save a settlement  
**So that** balances update

**Tasks**:
- [ ] Implement save settlement function (group.js)
- [ ] Insert into settlements table
- [ ] Recalculate balances
- [ ] Refresh balance display
- [ ] Refresh settlement history
- [ ] Show success message
- [ ] Close modal

**Acceptance Criteria**:
- Settlement saves to database
- Balances update immediately
- Settlement appears in history
- Success message displays
- Modal closes after save

---

### Story 5.5: Settlement History
**As a** user  
**I want** to see past settlements  
**So that** I can track payments

**Tasks**:
- [ ] Create settlement history section
- [ ] Fetch all settlements for group (group.js)
- [ ] Sort by date (newest first)
- [ ] Create settlement card component
- [ ] Show payer and payee with avatars
- [ ] Show amount and date
- [ ] Show note if present
- [ ] Make section collapsible
- [ ] Style settlement cards

**Acceptance Criteria**:
- All settlements display
- Newest first
- Shows who paid whom
- Displays amount and date
- Note displays if present
- Section can expand/collapse

---

## Epic 6: UI Polish & Utilities
**Goal**: Add polish, responsiveness, and helper functions  
**Estimated Time**: 2-3 hours

### Story 6.1: Utility Functions
**As a** developer  
**I want** reusable utility functions  
**So that** I can write DRY code

**Tasks**:
- [ ] Create date formatting functions (utils.js)
- [ ] Create currency formatting functions (utils.js)
- [ ] Create validation helpers (utils.js)
- [ ] Create initials avatar generator (utils.js)
- [ ] Create toast notification system (utils.js)
- [ ] Create loading state helpers (utils.js)
- [ ] Test all utility functions

**Acceptance Criteria**:
- All utility functions work correctly
- Functions are well-documented
- Edge cases handled
- Can be imported and used anywhere

---

### Story 6.2: Toast Notifications
**As a** user  
**I want** to see success/error messages  
**So that** I know if actions worked

**Tasks**:
- [ ] Create toast component (HTML/CSS)
- [ ] Style for success, error, info
- [ ] Implement show toast function (utils.js)
- [ ] Add auto-dismiss after 3 seconds
- [ ] Make dismissible on click
- [ ] Add to all success/error actions
- [ ] Test all scenarios

**Acceptance Criteria**:
- Toasts appear on all actions
- Success toasts are green
- Error toasts are red
- Auto-dismiss works
- Can manually dismiss
- Multiple toasts stack

---

### Story 6.3: Loading States
**As a** user  
**I want** to see loading indicators  
**So that** I know the app is working

**Tasks**:
- [ ] Create loading spinner component
- [ ] Add to button states
- [ ] Add to page loads
- [ ] Add to OAuth redirects
- [ ] Disable buttons during loading
- [ ] Style loading states
- [ ] Test all async operations

**Acceptance Criteria**:
- Loading indicators show during async operations
- Buttons disable while loading
- Spinner is visible and styled
- No double-submissions possible

---

### Story 6.4: Responsive Design
**As a** user  
**I want** the app to work on mobile  
**So that** I can use it anywhere

**Tasks**:
- [ ] Add viewport meta tag to all pages
- [ ] Test all pages on mobile
- [ ] Adjust layouts for small screens
- [ ] Make modals full-screen on mobile
- [ ] Adjust font sizes for readability
- [ ] Test touch interactions
- [ ] Fix any overflow issues
- [ ] Test on different devices

**Acceptance Criteria**:
- All pages work on mobile (320px+)
- Text is readable without zooming
- Buttons are touch-friendly (44px min)
- No horizontal scrolling
- Modals are usable on small screens

---

### Story 6.5: Avatar System
**As a** user  
**I want** to see profile pictures  
**So that** I can identify people

**Tasks**:
- [ ] Create avatar component (CSS)
- [ ] Implement initials fallback (utils.js)
- [ ] Generate consistent colors (utils.js)
- [ ] Handle broken image URLs
- [ ] Style circular avatars
- [ ] Add to all user displays
- [ ] Test with/without pictures

**Acceptance Criteria**:
- Avatars display everywhere users shown
- Profile pictures show if available
- Fallback to initials if no picture
- Initials have consistent colors
- Broken URLs handled gracefully

---

### Story 6.6: Error Handling
**As a** developer  
**I want** robust error handling  
**So that** the app doesn't break

**Tasks**:
- [ ] Add try-catch to all async functions
- [ ] Handle network errors
- [ ] Handle auth errors
- [ ] Handle database errors
- [ ] Show user-friendly error messages
- [ ] Log errors to console
- [ ] Test error scenarios
- [ ] Add fallback UI for critical errors

**Acceptance Criteria**:
- No unhandled promise rejections
- User sees helpful error messages
- App doesn't crash on errors
- Errors logged for debugging

---

## Epic 7: Testing & Deployment
**Goal**: Test all features and deploy  
**Estimated Time**: 2-3 hours

### Story 7.1: Authentication Testing
**As a** tester  
**I want** to verify all auth methods work  
**So that** users can access the app

**Tasks**:
- [ ] Test email signup flow
- [ ] Test email login flow
- [ ] Test Google OAuth signup
- [ ] Test Google OAuth login (returning user)
- [ ] Test GitHub OAuth signup
- [ ] Test GitHub OAuth login (returning user)
- [ ] Test logout from all auth methods
- [ ] Test auth state persistence
- [ ] Test protected route redirects
- [ ] Test profile auto-creation

**Acceptance Criteria**:
- All auth methods work
- Profile created correctly for each method
- Auth state persists on refresh
- Redirects work properly

---

### Story 7.2: Feature Testing
**As a** tester  
**I want** to verify all features work  
**So that** users have a good experience

**Tasks**:
- [ ] Test create/edit/delete group
- [ ] Test add/remove members
- [ ] Test all split types calculations
- [ ] Test edit/delete expense
- [ ] Test category filtering
- [ ] Test settlement recording
- [ ] Test balance calculations
- [ ] Verify all RLS policies work
- [ ] Test on different browsers
- [ ] Test on mobile devices

**Acceptance Criteria**:
- All CRUD operations work
- Calculations are accurate
- No data leaks between users
- Works on Chrome, Firefox, Safari
- Works on mobile

---

### Story 7.3: Bug Fixes
**As a** developer  
**I want** to fix any bugs found  
**So that** the app is stable

**Tasks**:
- [ ] Create bug list from testing
- [ ] Prioritize critical bugs
- [ ] Fix critical bugs
- [ ] Fix medium bugs
- [ ] Re-test fixed bugs
- [ ] Update documentation if needed

**Acceptance Criteria**:
- All critical bugs fixed
- Most medium bugs fixed
- No known crashes or data loss

---

### Story 7.4: Documentation
**As a** developer  
**I want** to document the codebase  
**So that** it's maintainable

**Tasks**:
- [ ] Add comments to complex functions
- [ ] Create README with setup instructions
- [ ] Document Supabase setup steps
- [ ] Document OAuth setup
- [ ] Add JSDoc comments to key functions
- [ ] Document environment variables needed

**Acceptance Criteria**:
- README exists with clear instructions
- Code has helpful comments
- Someone else could set up the project

---

### Story 7.5: Deployment
**As a** developer  
**I want** to deploy the app  
**So that** users can access it

**Tasks**:
- [ ] Choose hosting platform (Netlify/Vercel/GitHub Pages)
- [ ] Configure build settings
- [ ] Set up environment variables
- [ ] Deploy to production
- [ ] Test production deployment
- [ ] Update Supabase redirect URLs for production
- [ ] Test OAuth in production
- [ ] Share with test users

**Acceptance Criteria**:
- App deployed and accessible
- OAuth works in production
- No console errors
- All features work in production

---

## Development Order Recommendation

### Day 1 (Saturday) - 10 hours
1. ✅ Epic 1: Project Setup (2-3 hours)
2. ✅ Epic 2: Authentication (4-5 hours)
3. ✅ Epic 3: Group Management - Stories 3.1-3.4 (3 hours)

### Day 2 (Sunday) - 10 hours
4. ✅ Epic 3: Complete Group Management (1 hour)
5. ✅ Epic 4: Expense Management (5-6 hours)
6. ✅ Epic 5: Balance & Settlement (3-4 hours)

### Bonus Time - 2-4 hours
7. ✅ Epic 6: UI Polish & Utilities (2-3 hours)
8. ✅ Epic 7: Testing & Deployment (2-3 hours)

---

## Quick Start Checklist

Before you start coding, complete these setup tasks:

### Pre-Development Setup (30-60 minutes)
- [ ] **Google OAuth Setup**
  - Go to [Google Cloud Console](https://console.cloud.google.com/)
  - Create new project
  - Enable Google+ API
  - Create OAuth 2.0 credentials
  - Note: Client ID and Client Secret

- [ ] **GitHub OAuth Setup**
  - Go to GitHub Settings > Developer settings > OAuth Apps
  - Create New OAuth App
  - Note: Client ID and Client Secret

- [ ] **Supabase Project**
  - Create new project at [supabase.com](https://supabase.com)
  - Wait for project to initialize
  - Get Project URL and Anon Key
  - Configure OAuth providers with credentials from above

---

## Priority Features by Complexity

### Must Have (Core MVP)
- ✅ Email authentication
- ✅ Google & GitHub OAuth
- ✅ Profile management
- ✅ Create/view groups
- ✅ Add members to groups
- ✅ Add expenses with equal split
- ✅ View expenses
- ✅ Basic balance calculation
- ✅ Record settlements

### Should Have (Enhanced MVP)
- ✅ Unequal, percentage, shares splits
- ✅ Edit/delete expenses
- ✅ Category filtering
- ✅ Settlement history
- ✅ Group settings (edit/leave/delete)
- ✅ Profile pictures with fallback
- ✅ Responsive design

### Nice to Have (Polish)
- ✅ Toast notifications
- ✅ Loading states
- ✅ Avatar system with initials
- ✅ Smooth animations
- ✅ Empty states
- ✅ Advanced balance simplification

---

## Common Pitfalls & Solutions

### Issue: OAuth not working
**Solution**: 
- Double-check redirect URLs match exactly
- Use `http://localhost:3000` for local development
- Update URLs in both Supabase AND OAuth provider dashboards
- Clear browser cache/cookies

### Issue: Profile not created after OAuth
**Solution**:
- Verify trigger is created and enabled
- Check trigger function syntax
- Test trigger with SQL: `INSERT INTO auth.users...`
- Check Supabase logs for errors

### Issue: Users can't see each other's groups
**Solution**:
- Verify RLS policies are correct
- Check group_members table has correct entries
- Test with SQL: `SELECT * FROM groups WHERE id IN (SELECT group_id FROM group_members WHERE user_id = '...')`

### Issue: Balance calculation is wrong
**Solution**:
- Log all expenses and splits
- Manually calculate expected balances
- Check settlement direction (paid_by vs paid_to)
- Verify decimal/numeric precision in database

### Issue: Split amounts don't add up
**Solution**:
- Use proper rounding (round to 2 decimals)
- Handle remainder in equal split (give to payer)
- Validate before saving
- Show validation errors clearly

---

## Database Quick Reference

### Key Relationships
```
users (auth.users)
  ↓
profiles (1:1 with users)
  ↓
group_members (many:many with groups)
  ↓
groups
  ↓
expenses → expense_splits (1:many)
  ↓
settlements
```

### Important Queries

**Get user's groups:**
```sql
SELECT g.* FROM groups g
JOIN group_members gm ON g.id = gm.group_id
WHERE gm.user_id = 'user-uuid';
```

**Get group expenses with splits:**
```sql
SELECT 
  e.*,
  json_agg(es.*) as splits
FROM expenses e
LEFT JOIN expense_splits es ON e.id = es.expense_id
WHERE e.group_id = 'group-uuid'
GROUP BY e.id
ORDER BY e.expense_date DESC;
```

**Get group balances:**
```sql
-- Calculate from expenses and settlements
-- See balance calculation logic in utils.js
```

---

## Code Snippets

### Initialize Supabase Client
```javascript
// supabase-client.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'YOUR_SUPABASE_URL'
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### Check Auth State
```javascript
// auth.js
async function checkAuth() {
  const { data: { session } } = await supabase.auth.getSession()
  
  if (!session) {
    window.location.href = '/index.html'
    return null
  }
  
  return session.user
}
```

### Social Login
```javascript
// auth.js
async function signInWithGoogle() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/auth-callback.html`
    }
  })
  
  if (error) console.error(error)
}
```

### Toast Notification
```javascript
// utils.js
function showToast(message, type = 'info') {
  const toast = document.createElement('div')
  toast.className = `toast toast-${type}`
  toast.textContent = message
  document.body.appendChild(toast)
  
  setTimeout(() => toast.classList.add('show'), 10)
  setTimeout(() => {
    toast.classList.remove('show')
    setTimeout(() => toast.remove(), 300)
  }, 3000)
}
```

### Equal Split Calculation
```javascript
// utils.js
function calculateEqualSplit(amount, members) {
  const baseAmount = Math.floor((amount / members.length) * 100) / 100
  const remainder = amount - (baseAmount * members.length)
  
  return members.map((member, index) => ({
    user_id: member.id,
    amount: index === 0 ? baseAmount + remainder : baseAmount,
    split_value: baseAmount
  }))
}
```

### Balance Calculation
```javascript
// utils.js
function calculateBalances(expenses, settlements, members) {
  const balances = {}
  
  // Initialize
  members.forEach(m => balances[m.id] = 0)
  
  // Process expenses
  expenses.forEach(expense => {
    balances[expense.paid_by] += expense.amount
    
    expense.splits.forEach(split => {
      balances[split.user_id] -= split.amount
    })
  })
  
  // Process settlements
  settlements.forEach(settlement => {
    balances[settlement.paid_by] -= settlement.amount
    balances[settlement.paid_to] += settlement.amount
  })
  
  return balances
}
```

---

## Testing Checklist

### Authentication
- [ ] Sign up with email creates account and profile
- [ ] Sign up with Google creates account and profile with picture
- [ ] Sign up with GitHub creates account and profile with picture
- [ ] Login with email works for existing users
- [ ] Login with Google works for existing users
- [ ] Login with GitHub works for existing users
- [ ] Logout clears session
- [ ] Protected pages redirect to login
- [ ] Already logged in users redirect to dashboard

### Profile
- [ ] Profile displays correct user data
- [ ] Profile shows auth provider badge
- [ ] Can edit display name
- [ ] Can edit profile picture URL
- [ ] Email is read-only
- [ ] Changes save correctly
- [ ] Avatar appears in header on all pages

### Groups
- [ ] Can create group
- [ ] Creator added as member automatically
- [ ] Groups list shows all user's groups
- [ ] Can view group details
- [ ] Can add members by email
- [ ] Cannot add non-existent users
- [ ] Cannot add duplicate members
- [ ] Can edit group name/description
- [ ] Can leave group (non-creator)
- [ ] Can delete group (creator, no expenses)
- [ ] Cannot delete group with expenses

### Expenses
- [ ] Can add expense with equal split
- [ ] Equal split calculates correctly
- [ ] Can add expense with unequal split
- [ ] Unequal split validates correctly
- [ ] Can add expense with percentage split
- [ ] Percentage split validates (100% total)
- [ ] Can add expense with shares split
- [ ] Shares split calculates correctly
- [ ] Can edit own expenses
- [ ] Cannot edit others' expenses
- [ ] Can delete own expenses
- [ ] Cannot delete others' expenses
- [ ] Category filter works
- [ ] Expenses sorted newest first

### Balances & Settlements
- [ ] Balances calculate correctly
- [ ] Shows who owes whom
- [ ] Current user's balance highlighted
- [ ] Can record settlement
- [ ] Settlement updates balances
- [ ] Settlement appears in history
- [ ] "All settled up" shows when balanced

### UI/UX
- [ ] All pages are responsive
- [ ] Works on mobile (320px+)
- [ ] Modals work on small screens
- [ ] Toast notifications appear and dismiss
- [ ] Loading states show during async operations
- [ ] Avatars display with fallback
- [ ] No console errors
- [ ] Smooth transitions
- [ ] Forms validate before submit

---

## Performance Tips

1. **Use Supabase's built-in features**
   - Let RLS handle security
   - Use database triggers
   - Leverage joins instead of multiple queries

2. **Optimize queries**
   - Fetch only needed columns
   - Use pagination for long lists
   - Cache frequently accessed data

3. **Minimize rerenders**
   - Only update DOM when data changes
   - Use event delegation
   - Debounce search inputs

4. **Handle loading states**
   - Show skeletons while loading
   - Disable buttons during operations
   - Cache API responses when possible

---

## Helpful Resources

### Supabase Documentation
- [Auth Guide](https://supabase.com/docs/guides/auth)
- [OAuth Providers](https://supabase.com/docs/guides/auth/social-login)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)

### OAuth Setup Guides
- [Google OAuth Setup](https://support.google.com/cloud/answer/6158849)
- [GitHub OAuth Setup](https://docs.github.com/en/developers/apps/building-oauth-apps/creating-an-oauth-app)

### Design Resources
- [Google Button Guidelines](https://developers.google.com/identity/branding-guidelines)
- [GitHub Button Guidelines](https://github.com/logos)

---

## Success Metrics Tracking

Track these as you build:

- [ ] **Time to first auth**: < 30 seconds from landing page
- [ ] **Profile auto-population**: 100% for social auth users
- [ ] **Time to create group**: < 1 minute
- [ ] **Time to add expense**: < 2 minutes
- [ ] **Split calculation accuracy**: 100% (0 errors)
- [ ] **Balance calculation accuracy**: 100% (0 errors)
- [ ] **Mobile usability**: All features work
- [ ] **Cross-browser compatibility**: Chrome, Firefox, Safari
- [ ] **Page load time**: < 2 seconds
- [ ] **No critical bugs**: 0 crashes or data loss

---

## Final Launch Checklist

Before going live:

- [ ] All OAuth providers configured for production URLs
- [ ] Supabase RLS policies tested and enabled
- [ ] All environment variables set in hosting platform
- [ ] Production build tested
- [ ] Mobile testing complete
- [ ] Cross-browser testing complete
- [ ] Error handling tested
- [ ] README updated with setup instructions
- [ ] Demo credentials created (if needed)
- [ ] Analytics added (optional)
- [ ] Feedback mechanism added
- [ ] Share with beta testers

---

## Post-Launch Improvements

Consider these after MVP is live:

1. **Week 1**: Collect user feedback and fix bugs
2. **Week 2**: Add most-requested features
3. **Week 3**: Performance optimization
4. **Week 4**: Enhanced UI/UX based on usage patterns

### Future Epic Ideas
- **Epic 8**: Notifications & Activity Feed
- **Epic 9**: Multi-currency Support
- **Epic 10**: Export & Reporting
- **Epic 11**: Mobile App (PWA or Native)
- **Epic 12**: Advanced Analytics & Insights
- **Epic 13**: Recurring Expenses
- **Epic 14**: Receipt Uploads

---

## Need Help?

### Debugging Steps
1. Check browser console for errors
2. Check Supabase logs (Dashboard > Logs)
3. Check RLS policies are enabled
4. Verify API keys are correct
5. Test with curl or Postman
6. Check network tab for failed requests
7. Console.log intermediate values

### Common Error Messages

**"Invalid API key"**
- Check supabaseUrl and supabaseAnonKey are correct
- Verify no extra spaces in keys

**"Row Level Security policy violation"**
- Check RLS policies are correct
- Verify user is authenticated
- Check user has permission for the operation

**"Auth session missing"**
- User needs to log in again
- Check session persistence
- Verify redirect URLs

**"Foreign key constraint violation"**
- Check related records exist
- Verify IDs are correct
- Check cascade delete settings

---

## You're Ready to Build! 🚀

Start with Epic 1 and work through sequentially. Each story builds on the previous ones. Good luck with your weekend build!

**Pro Tips**:
- Commit code after each completed story
- Test each feature immediately after building
- Don't skip error handling
- Keep the UI simple at first, polish later
- Take breaks every 2 hours!

Happy coding! 💻