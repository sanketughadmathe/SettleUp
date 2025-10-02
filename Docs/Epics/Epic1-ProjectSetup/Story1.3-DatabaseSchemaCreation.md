# Story 1.3: Database Schema Creation
**As a** developer
**I want** to create all database tables
**So that** I can store user data

## Tasks
- [x] Create `profiles` table
- [x] Create `groups` table
- [x] Create `group_members` table
- [x] Create `expenses` table
- [x] Create `expense_splits` table
- [x] Create `settlements` table
- [x] Add all constraints and foreign keys
- [x] Create trigger for auto-profile creation

## Acceptance Criteria
- All tables exist with correct schema
- Foreign keys properly set up
- Trigger creates profile on user signup
- Test trigger works with email and OAuth signup
