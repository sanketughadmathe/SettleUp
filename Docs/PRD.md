# Product Requirements Document (PRD)
## Expense Splitting Web App

### 1. Overview
A comprehensive expense splitting application that allows users to track shared expenses, manage groups, and settle debts with flexible split options. Built to be completed in a weekend using HTML, CSS, JavaScript, and Supabase.

---

### 2. Core Features (MVP)

#### 2.1 User Authentication & Profiles
- **Sign up** with:
  - Email and password
  - Google OAuth
  - GitHub OAuth
- **Login** with:
  - Email and password
  - Google OAuth
  - GitHub OAuth
- **Logout** functionality
- **User Profile**:
  - Display name (auto-populated from social auth or manual entry)
  - Email (read-only, from auth provider)
  - Profile picture URL (auto-populated from social auth or manual entry)
  - Auth provider indicator (email/google/github)
  - Edit profile functionality
- Use Supabase Auth for all authentication methods

#### 2.2 Group Management
- **Create a group** with a name and optional description
- **View all groups** user belongs to
- **Add members** to group by email (they must be registered users)
- **Group settings**:
  - Edit group name and description
  - View all members
  - Leave group (if not the creator)
  - Delete group (only creator, if no expenses)
- **Simple group card** showing group name and total balance

#### 2.3 Expense Management
- **Add expense** with:
  - Description
  - Amount
  - Date (default: today)
  - Category (Food, Transport, Entertainment, Shopping, Bills, Other)
  - Paid by (dropdown of group members)
  - **Multiple split types**:
    - Equal split (divide equally)
    - Unequal split (specify exact amounts per person)
    - Percentage split (specify percentage per person)
    - Shares split (specify shares/units per person)
  - Select which members to include in split
- **View expenses** in a group (list view, newest first)
- **Edit expense** (only by the person who created it)
- **Delete expense** (only by the person who created it)
- **Filter expenses** by category

#### 2.4 Balance & Settlement
- **Show balances** per group:
  - Who owes whom and how much
  - Net balance for current user
- **Settle up functionality**:
  - Record a payment between two members
  - Select payer and payee
  - Enter amount
  - Add note (optional)
  - Updates balances automatically
- **Settlement history**: View all past settlements
- Auto-calculate balances after each expense/settlement

---

### 3. User Interface

#### 3.1 Pages Structure
1. **Landing/Login Page** (`index.html`)
   - Login form (email/password)
   - **Social login buttons**:
     - "Continue with Google" button
     - "Continue with GitHub" button
   - OR divider
   - Email/password login form
   - Link to signup

2. **Signup Page** (`signup.html`)
   - **Social signup buttons**:
     - "Sign up with Google" button
     - "Sign up with GitHub" button
   - OR divider
   - Registration form (email/password/display name)
   - Link back to login

3. **Dashboard** (`dashboard.html`)
   - User profile section (top right with avatar)
   - List of all groups
   - "Create New Group" button
   - Total balance across all groups
   - Logout button

4. **Profile Page** (`profile.html`)
   - Profile picture (from social auth or custom URL)
   - Auth provider badge (Google/GitHub/Email icon)
   - Edit display name
   - Edit profile picture URL (if not from social auth, or to override)
   - View email (read-only)
   - Save changes button
   - Back to dashboard

5. **Group Detail Page** (`group.html`)
   - Group name and description
   - Group settings icon (opens settings modal)
   - "Add Expense" button
   - "Settle Up" button
   - Category filter tabs/dropdown
   - List of expenses (with category icons)
   - Balances section showing settlements
   - Settlement history (collapsible)
   - List of members (with profile pictures)
   - "Add Member" button
   - Back to dashboard button

6. **Group Settings Modal**
   - Edit group name/description
   - View all members with roles
   - Leave group button
   - Delete group button (only for creator)

#### 3.2 Modals/Overlays
- **Add/Edit Expense Modal**:
  - All expense fields
  - Split type selector (tabs or dropdown)
  - Dynamic split input based on type selected
  - Real-time validation of split amounts
  - Preview of who owes what

- **Settle Up Modal**:
  - From (payer) dropdown
  - To (payee) dropdown
  - Amount input
  - Note textarea
  - Date (default: today)

- **Add Member Modal**:
  - Email input
  - Search/validate user

#### 3.3 Design Guidelines
- Clean, modern design with card-based layouts
- Mobile-responsive (flexbox/grid)
- Use CSS variables for theming
- **Social auth buttons** styled according to brand guidelines:
  - Google: White background, Google logo, "Continue with Google" text
  - GitHub: Dark background, GitHub logo, "Continue with GitHub" text
- Color-coded categories
- Icons for categories (can use Unicode or simple CSS shapes)
- Profile pictures displayed as circular avatars
- Smooth transitions and micro-interactions
- Loading states for async operations (especially for OAuth redirects)
- Success/error toast notifications

---

### 4. Database Schema (Supabase)

#### 4.1 Tables

**users** (handled by Supabase Auth)
- `id` (UUID, primary key)
- `email` (string)
- `raw_user_meta_data` (jsonb) - contains social auth data
  - `avatar_url` (from Google/GitHub)
  - `full_name` (from Google/GitHub)
  - `provider` (google/github/email)
- Created automatically by Supabase Auth

**profiles**
- `id` (UUID, primary key, foreign key to auth.users)
- `display_name` (string)
- `profile_picture_url` (string, nullable)
- `auth_provider` (string: 'email', 'google', 'github')
- `created_at` (timestamp)
- `updated_at` (timestamp)

**groups**
- `id` (UUID, primary key)
- `name` (string)
- `description` (text, nullable)
- `created_by` (UUID, foreign key to users)
- `created_at` (timestamp)
- `updated_at` (timestamp)

**group_members**
- `id` (UUID, primary key)
- `group_id` (UUID, foreign key to groups)
- `user_id` (UUID, foreign key to users)
- `joined_at` (timestamp)
- Composite unique constraint on (group_id, user_id)

**expense_categories** (can be hardcoded in JS)
- Food, Transport, Entertainment, Shopping, Bills, Other

**expenses**
- `id` (UUID, primary key)
- `group_id` (UUID, foreign key to groups)
- `description` (string)
- `amount` (numeric/decimal)
- `category` (string/enum)
- `paid_by` (UUID, foreign key to users)
- `created_by` (UUID, foreign key to users)
- `split_type` (string: 'equal', 'unequal', 'percentage', 'shares')
- `expense_date` (date)
- `created_at` (timestamp)
- `updated_at` (timestamp)

**expense_splits**
- `id` (UUID, primary key)
- `expense_id` (UUID, foreign key to expenses)
- `user_id` (UUID, foreign key to users)
- `amount` (numeric/decimal) - their calculated share in currency
- `split_value` (numeric/decimal) - original value (%, share, or amount)
- `created_at` (timestamp)

**settlements**
- `id` (UUID, primary key)
- `group_id` (UUID, foreign key to groups)
- `paid_by` (UUID, foreign key to users) - person who paid
- `paid_to` (UUID, foreign key to users) - person who received
- `amount` (numeric/decimal)
- `note` (text, nullable)
- `settlement_date` (date)
- `created_by` (UUID, foreign key to users)
- `created_at` (timestamp)

---

### 5. Technical Implementation

#### 5.1 File Structure
```
/project
  index.html          (Login page with social auth)
  signup.html         (Signup page with social auth)
  dashboard.html      (Groups list)
  group.html          (Group detail + expenses)
  profile.html        (User profile)
  auth-callback.html  (OAuth callback handler)
  /css
    styles.css
    components.css    (Modals, cards, buttons)
    auth.css          (Social auth buttons)
  /js
    auth.js           (Login/signup/logout/social auth)
    dashboard.js      (Groups list logic)
    group.js          (Group detail, expenses, balances)
    profile.js        (Profile management)
    utils.js          (Helper functions, calculations)
    supabase-client.js (Supabase initialization)
  /assets
    /icons
      google-icon.svg
      github-icon.svg
```

#### 5.2 Key JavaScript Functionality

**Auth (auth.js)**
- Initialize Supabase client
- **Handle email/password signup**:
  - Create account
  - Create profile with display name
- **Handle email/password login**
- **Handle social auth (Google/GitHub)**:
  - `supabase.auth.signInWithOAuth({ provider: 'google' })` or `'github'`
  - Redirect to OAuth provider
  - Handle callback on return
  - Extract profile data from OAuth response
  - Create/update profile with social data
- **Handle logout**
- Check auth state on page load
- Redirect if not authenticated
- **OAuth callback handler**:
  - Parse URL hash for auth tokens
  - Extract user metadata
  - Create/update profile
  - Redirect to dashboard

**Profile (profile.js)**
- Fetch user profile
- Display auth provider badge
- Show profile picture (from social auth or custom)
- Update display name and profile picture (allow override of social auth data)
- Show user info in header across pages

**Dashboard (dashboard.js)**
- Fetch all groups for current user
- Calculate total balance across groups
- Display groups as cards with preview
- Show member avatars in group cards
- Create new group modal/form
- Navigate to group detail

**Group Detail (group.js)**
- Fetch group details, members (with profiles/avatars), expenses, settlements
- Display expenses with category filters
- Display member avatars in member list
- **Add expense**:
  - Show modal with all fields
  - Handle different split types with dynamic UI
  - Calculate splits based on type
  - Validate totals (percentages = 100%, amounts = total, etc.)
  - Save expense and splits
- **Edit expense**:
  - Pre-fill modal with existing data
  - Allow modifications
  - Update expense and recalculate splits
- **Delete expense**: Remove expense and splits
- **Settle up**:
  - Show settlement modal
  - Record payment between members
  - Update balances
- **Group settings**:
  - Edit group details
  - Leave group
  - Delete group (with validation)
- Calculate and display balances
- Show settlement history
- Add member by email lookup

**Utils (utils.js)**
- Balance calculation algorithms
- Split calculation functions (equal, unequal, percentage, shares)
- Balance simplification (who owes whom)
- Date formatting
- Toast notifications
- Form validation helpers
- Avatar URL fallback (generate initials avatar if no picture)

#### 5.3 Social Auth Implementation Details

**Google OAuth Setup**:
```javascript
// In auth.js
async function signInWithGoogle() {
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
  }
}
```

**GitHub OAuth Setup**:
```javascript
// In auth.js
async function signInWithGitHub() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: `${window.location.origin}/auth-callback.html`
    }
  });

  if (error) {
    showToast('Error signing in with GitHub', 'error');
    console.error(error);
  }
}
```

**OAuth Callback Handler** (auth-callback.html):
```javascript
// Extract user data after OAuth redirect
const { data: { session }, error } = await supabase.auth.getSession();

if (session) {
  const user = session.user;

  // Extract profile data from OAuth provider
  const displayName = user.user_metadata.full_name ||
                      user.user_metadata.name ||
                      user.email.split('@')[0];
  const profilePicture = user.user_metadata.avatar_url ||
                         user.user_metadata.picture;
  const provider = user.app_metadata.provider;

  // Create or update profile
  await createOrUpdateProfile({
    id: user.id,
    display_name: displayName,
    profile_picture_url: profilePicture,
    auth_provider: provider
  });

  // Redirect to dashboard
  window.location.href = '/dashboard.html';
} else {
  // Redirect to login with error
  window.location.href = '/index.html?error=auth_failed';
}
```

#### 5.4 Split Type Calculations

**Equal Split**
```javascript
share = totalAmount / numberOfPeople
```

**Unequal Split**
```javascript
// User enters exact amount for each person
// Validate: sum of all amounts === total amount
```

**Percentage Split**
```javascript
// User enters percentage for each person
// Validate: sum of percentages === 100%
share = (totalAmount * percentage) / 100
```

**Shares Split**
```javascript
// User enters shares/units for each person
// Example: 2, 1, 1 (first person gets 2 shares)
totalShares = sum of all shares
share = (totalAmount * userShares) / totalShares
```

#### 5.5 Balance Calculation Logic
```javascript
For each group:
1. Initialize balance map for all members (default: 0)

2. Process all expenses:
   For each expense:
     - Payer balance += total amount
     - For each split:
       - Participant balance -= split amount

3. Process all settlements:
   For each settlement:
     - Payer balance -= amount (they paid someone)
     - Payee balance += amount (they received money)

4. Calculate net balances
5. Simplify debts (optional optimization)
6. Display: "You owe X" or "Y owes you Z"
```

---

### 6. Supabase Setup Steps

#### 6.1 Basic Setup
1. **Create Supabase project**
2. **Enable Email Auth** in Authentication settings
3. **Enable Social Auth Providers**:

   **Google OAuth**:
   - Go to Authentication > Providers > Google
   - Enable Google provider
   - Get Google OAuth credentials:
     - Go to [Google Cloud Console](https://console.cloud.google.com/)
     - Create new project or select existing
     - Enable Google+ API
     - Create OAuth 2.0 credentials
     - Add authorized redirect URI: `https://[your-project-ref].supabase.co/auth/v1/callback`
     - Copy Client ID and Client Secret
   - Paste credentials in Supabase dashboard
   - Save

   **GitHub OAuth**:
   - Go to Authentication > Providers > GitHub
   - Enable GitHub provider
   - Get GitHub OAuth credentials:
     - Go to GitHub Settings > Developer settings > OAuth Apps
     - Create New OAuth App
     - Set Authorization callback URL: `https://[your-project-ref].supabase.co/auth/v1/callback`
     - Copy Client ID and Client Secret
   - Paste credentials in Supabase dashboard
   - Save

4. **Create tables** with SQL editor (use schema above)

5. **Set up Row Level Security (RLS)** (see section 6.2)

6. **Create database trigger** for auto-creating profiles:
```sql
-- Trigger to create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, profile_picture_url, auth_provider)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    COALESCE(new.raw_user_meta_data->>'avatar_url', new.raw_user_meta_data->>'picture'),
    COALESCE(new.raw_app_meta_data->>'provider', 'email')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

7. **Get API keys**: anon/public key and URL

#### 6.2 Row Level Security Policies

```sql
-- Profiles
CREATE POLICY "Users can view all profiles"
ON profiles FOR SELECT USING (true);

CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Groups (users can only see groups they're members of)
CREATE POLICY "Users can view their groups"
ON groups FOR SELECT USING (
  id IN (SELECT group_id FROM group_members WHERE user_id = auth.uid())
);

CREATE POLICY "Users can create groups"
ON groups FOR INSERT WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update groups they created"
ON groups FOR UPDATE USING (created_by = auth.uid());

CREATE POLICY "Users can delete groups they created"
ON groups FOR DELETE USING (created_by = auth.uid());

-- Group members
CREATE POLICY "Users can view members of their groups"
ON group_members FOR SELECT USING (
  group_id IN (SELECT group_id FROM group_members WHERE user_id = auth.uid())
);

CREATE POLICY "Users can add members to their groups"
ON group_members FOR INSERT WITH CHECK (
  group_id IN (SELECT id FROM groups WHERE created_by = auth.uid())
);

CREATE POLICY "Users can remove themselves from groups"
ON group_members FOR DELETE USING (user_id = auth.uid());

-- Expenses (users can see expenses in their groups)
CREATE POLICY "Users can view group expenses"
ON expenses FOR SELECT USING (
  group_id IN (SELECT group_id FROM group_members WHERE user_id = auth.uid())
);

CREATE POLICY "Users can create expenses in their groups"
ON expenses FOR INSERT WITH CHECK (
  group_id IN (SELECT group_id FROM group_members WHERE user_id = auth.uid())
);

CREATE POLICY "Users can update own expenses"
ON expenses FOR UPDATE USING (created_by = auth.uid());

CREATE POLICY "Users can delete own expenses"
ON expenses FOR DELETE USING (created_by = auth.uid());

-- Expense splits
CREATE POLICY "Users can view splits in their groups"
ON expense_splits FOR SELECT USING (
  expense_id IN (
    SELECT id FROM expenses
    WHERE group_id IN (SELECT group_id FROM group_members WHERE user_id = auth.uid())
  )
);

CREATE POLICY "Users can create splits for expenses in their groups"
ON expense_splits FOR INSERT WITH CHECK (
  expense_id IN (
    SELECT id FROM expenses
    WHERE group_id IN (SELECT group_id FROM group_members WHERE user_id = auth.uid())
  )
);

-- Settlements
CREATE POLICY "Users can view settlements in their groups"
ON settlements FOR SELECT USING (
  group_id IN (SELECT group_id FROM group_members WHERE user_id = auth.uid())
);

CREATE POLICY "Users can create settlements in their groups"
ON settlements FOR INSERT WITH CHECK (
  group_id IN (SELECT group_id FROM group_members WHERE user_id = auth.uid())
);
```

---

### 7. User Flows

#### 7.1 New User Flow (Social Auth - Google)
1. Visit app → See login page
2. Click "Continue with Google" button
3. Redirected to Google OAuth consent screen
4. User grants permissions
5. Redirected back to app (auth-callback.html)
6. Profile auto-created with:
   - Display name from Google account
   - Profile picture from Google account
   - Email from Google account
7. Redirected to dashboard (empty state)
8. Full name and avatar already visible in header
9. Click "Create Group" → Enter name and description → Submit
10. See group card with creator's avatar → Click to view
11. Click "Add Member" → Enter friend's email → Add
12. Click "Add Expense" → Fill details → Submit
13. See expense with member avatars

#### 7.2 New User Flow (Email/Password)
1. Visit app → See login page
2. Click "Sign up" link
3. Fill form:
   - Email
   - Password
   - Display name
4. Submit → Account created
5. Profile created with display name
6. Auto-login → Redirect to dashboard
7. No profile picture initially (can add later)
8. Continue with group/expense flow

#### 7.3 Returning User Flow (Any Auth Method)
1. Visit app → Click login method used before
2. If social auth: Quick OAuth → Auto-login
3. If email: Enter credentials → Login
4. See dashboard with all groups
5. Profile picture and name in header
6. Click group → Add expense/settle up

#### 7.4 Profile Management
1. Click profile avatar/name → Go to profile page
2. See current profile picture (from social auth or custom)
3. See auth provider badge (Google/GitHub/Email icon)
4. Can edit display name
5. Can add/change profile picture URL (override social auth)
6. Save → Changes reflect across app

#### 7.5 Adding Member with Different Auth Methods
1. Create group
2. Add member by email: "john@gmail.com"
3. System checks if user exists
4. If John signed up with Google using john@gmail.com → Found and added
5. If John signed up with email john@gmail.com → Found and added
6. John's profile picture (if from social auth) appears in member list

---

### 8. Social Auth Button Design

#### 8.1 Google Button
```css
.google-btn {
  background: white;
  border: 1px solid #dadce0;
  color: #3c4043;
  font-family: 'Google Sans', Roboto, sans-serif;
  font-size: 14px;
  padding: 12px 16px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: background 0.2s;
}

.google-btn:hover {
  background: #f8f9fa;
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
}
```

#### 8.2 GitHub Button
```css
.github-btn {
  background: #24292e;
  border: 1px solid #24292e;
  color: white;
  font-size: 14px;
  padding: 12px 16px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: background 0.2s;
}

.github-btn:hover {
  background: #2c3238;
}
```

---

### 9. Expense Categories

Hardcoded categories with icons/colors:
- 🍔 **Food** (Orange)
- 🚗 **Transport** (Blue)
- 🎬 **Entertainment** (Purple)
- 🛍️ **Shopping** (Pink)
- 💡 **Bills** (Yellow)
- 📦 **Other** (Gray)

---

### 10. Validation Rules

#### Expense Validation
- Description: Required, 1-100 characters
- Amount: Required, > 0
- Date: Required, cannot be in future
- Paid by: Required, must be group member
- Split participants: At least 1 member
- **Split type validations**:
  - Equal: No additional validation
  - Unequal: Sum of amounts must equal total
  - Percentage: Sum must equal 100%
  - Shares: At least one share > 0

#### Settlement Validation
- Amount: Required, > 0
- Payer and Payee: Required, must be different members
- Date: Required, cannot be in future

#### Group Validation
- Name: Required, 1-50 characters
- Can only delete if no expenses exist
- Cannot leave if you're the creator

#### Profile Validation
- Display name: Required, 1-50 characters
- Profile picture URL: Optional, valid URL format

---

### 11. Development Timeline (Weekend Build)

**Pre-Development (30 minutes)**
- Set up Google OAuth credentials
- Set up GitHub OAuth credentials
- Configure Supabase authentication providers

**Day 1 (Saturday) - 10 hours**
- Hour 1-2: Supabase setup, tables, RLS policies, triggers for profile creation
- Hour 3-4: Auth pages with social auth buttons (Google/GitHub/Email)
- Hour 5-6: OAuth callback handler, profile creation from social data
- Hour 7-8: Dashboard and group creation/listing with avatars
- Hour 9-10: Profile page with auth provider display and edit functionality

**Day 2 (Sunday) - 10 hours**
- Hour 1-2: Group detail page structure, member list with avatars
- Hour 3-4: Add expense with split type selector (equal/unequal)
- Hour 5-6: Percentage and shares split implementations
- Hour 7-8: Edit expense, delete expense
- Hour 9-10: Settlement functionality, balance calculation

**Bonus Time - Polish (2-4 hours)**
- Category filtering
- Settlement history view
- Group settings (edit, leave, delete)
- Social auth button styling polish
- Avatar fallbacks (initials for users without pictures)
- UI polish, responsive design
- Toast notifications
- Loading states for OAuth redirects
- Testing all auth flows
- Bug fixes

---

### 12. Technical Challenges & Solutions

#### Challenge 1: OAuth Redirect Handling
**Solution**: Create dedicated callback page that extracts user data, creates/updates profile, then redirects to dashboard

#### Challenge 2: Profile Picture from Multiple Sources
**Solution**: Priority order:
1. User-uploaded custom URL
2. OAuth provider avatar
3. Generated initials avatar (fallback)

#### Challenge 3: Matching Users by Email Across Auth Methods
**Solution**: Email is unique across all auth providers in Supabase, so can reliably match users

#### Challenge 4: Complex Split Calculations
**Solution**: Create reusable utility functions for each split type with thorough validation

#### Challenge 5: Social Auth Testing
**Solution**: Test with real Google/GitHub accounts, use Supabase auth logs to debug

---

### 13. Security Considerations

#### 13.1 OAuth Security
- Always use HTTPS in production
- Validate redirect URIs match configuration
- Use PKCE flow where supported
- Store tokens securely (Supabase handles this)
- Never expose OAuth client secrets in frontend

#### 13.2 Profile Data
- Validate all user input on profile updates
- Sanitize profile picture URLs
- Don't trust OAuth provider data blindly
- Implement rate limiting on profile updates

#### 13.3 RLS Policies
- Ensure users can only access their own groups
- Verify group membership before any operation
- Prevent privilege escalation
- Test policies thoroughly

---

### 14. Avatar & Profile Picture Strategy

#### 14.1 Profile Picture Priority
1. **User-set custom URL** (if they override)
2. **OAuth provider picture** (Google/GitHub avatar)
3. **Generated initials avatar** (fallback)

#### 14.2 Initials Avatar Generation
```javascript
function generateInitialsAvatar(displayName) {
  const initials = displayName
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  // Generate color based on name (consistent)
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
  const colorIndex = displayName.charCodeAt(0) % colors.length;

  return {
    initials,
    backgroundColor: colors[colorIndex]
  };
}
```

#### 14.3 Avatar Display Component
```html
<div class="avatar">
  <img src="profile_picture_url" alt="User" onerror="showInitials(this)">
</div>
```

---

### 15. Future Enhancements (Post-MVP)

- **Additional OAuth providers**: Facebook, Apple, Microsoft
- **Link multiple auth methods** to one account
- Notifications for new expenses/settlements
- Group activity feed
- Export expenses to CSV
- Multiple currencies with conversion
- Recurring expenses
- Expense attachments/receipts
- Email invitations for non-users
- Mobile app (React Native)
- Dark mode
- Simplify debts algorithm (minimize transactions)
- Group analytics and charts
- Search and advanced filtering
- **Profile picture upload** (direct file upload to Supabase Storage)

---

### 16. Success Metrics

- User can sign up with social auth: **< 30 seconds**
- Profile auto-populated from OAuth: **100% of social signups**
- User can complete full flow (signup → create group → add expense → settle up): **< 5 minutes**
- All split types calculate correctly: **100% accuracy**
- Balance calculations are accurate: **100% accuracy**
- App works on mobile and desktop: **Fully responsive**
- No data loss on refresh: **Persistent storage**
- All auth methods work seamlessly: **Email, Google, GitHub**

---

### 17. Testing Checklist

#### Auth Testing
- [ ] Email signup and login works
- [ ] Google OAuth signup works
- [ ] Google OAuth login works (returning user)
- [ ] GitHub OAuth signup works
- [ ] GitHub OAuth login works (returning user)
- [ ] Profile auto-created with social data
- [ ] Profile picture displays correctly
- [ ] Logout works for all auth methods
- [ ] Auth state persists on refresh
- [ ] Protected routes redirect to login

#### Profile Testing
- [ ] Display name editable
- [ ] Profile picture URL editable
- [ ] Auth provider badge displays correctly
- [ ] Avatar displays in header
- [ ] Avatar displays in member lists
- [ ] Fallback to initials works

#### Core Features Testing
- [ ] All expense split types calculate correctly
- [ ] Balances update after expenses
- [ ] Settlements update balances
- [ ] Group operations work (create, edit, delete, leave)
- [ ] Member management works
- [ ] UI responsive on mobile

---

## Ready to Build! 🚀

This enhanced PRD now includes complete social authentication with Google and GitHub OAuth, automatic profile creation from social data, and avatar management. The implementation remains achievable in a weekend by following the structured approach.

**Priority order for development**:
1. Supabase OAuth setup (Google + GitHub)
2. Auth pages with social buttons
3. OAuth callback handler
4. Profile auto-creation from social data
5. Groups (CRUD) with avatars
6. Basic expenses (equal split only)
7. Other split types
8. Edit/Delete expenses
9. Settlements
10. Group settings
11. Polish & testing

**Pro tip**: Test social auth early and often. Get Google and GitHub OAuth working first before building complex features!
