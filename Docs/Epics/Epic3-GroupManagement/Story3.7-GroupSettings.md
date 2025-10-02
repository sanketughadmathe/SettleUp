# Story 3.7: Group Settings
**As a** user
**I want** to manage group settings
**So that** I can edit or leave groups

## Tasks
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

## Acceptance Criteria
- Settings modal opens
- Can edit group name/description
- Can leave group (non-creators)
- Can delete group (creators, no expenses)
- Cannot delete if expenses exist
- Confirmation required for destructive actions
