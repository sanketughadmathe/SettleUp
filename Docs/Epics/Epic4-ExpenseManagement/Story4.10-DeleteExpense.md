# Story 4.10: Delete Expense
**As a** user
**I want** to delete my expenses
**So that** I can remove mistakes

## Tasks
- [ ] Add delete button to expense cards (only for creator)
- [ ] Show confirmation dialog
- [ ] Implement delete function (group.js)
- [ ] Delete from expense_splits (cascades)
- [ ] Delete from expenses
- [ ] Refresh expenses list
- [ ] Show success message

## Acceptance Criteria
- Delete button only shows for expense creator
- Confirmation required
- Deletes expense and all splits
- Expenses list refreshes
- Cannot be undone (warn user)
