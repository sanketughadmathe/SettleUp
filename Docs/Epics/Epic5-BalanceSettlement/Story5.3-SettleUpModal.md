# Story 5.3: Settle Up Modal
**As a** user
**I want** to record a payment
**So that** I can settle debts

## Tasks
- [ ] Create "Settle Up" modal
- [ ] Add "From" dropdown (payer)
- [ ] Add "To" dropdown (payee)
- [ ] Add amount input
- [ ] Add note textarea (optional)
- [ ] Add date picker (default: today)
- [ ] Validate: payer ≠ payee
- [ ] Validate: amount > 0
- [ ] Style modal

## Acceptance Criteria
- Modal opens on button click
- Dropdowns list all group members
- Cannot select same person for both
- Amount must be positive
- Note is optional
- Date defaults to today
