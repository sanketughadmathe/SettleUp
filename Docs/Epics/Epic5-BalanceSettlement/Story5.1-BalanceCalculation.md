# Story 5.1: Balance Calculation
**As a** user
**I want** to see who owes what
**So that** I know how to settle up

## Tasks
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

## Acceptance Criteria
- Balance calculation is accurate
- Shows simplified view (who owes whom)
- Current user's balances highlighted
- Updates in real-time after changes
- Handles edge cases (all settled, circular debts)
