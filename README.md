# Mini Wallet Dashboard

A responsive React wallet dashboard for managing accounts and transactions.

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Routes

- `/` - Dashboard with accounts overview and transaction list
- `/transfer` - Move money between accounts

## Features

### Transactions List

- Fetched from local `transactions.json`
- Shows date, merchant, category, amount (credit/debit), and running balance
- Filterable by category, date range
- Searchable by merchant name

### Transfer Form

- Move money between Main ↔ Savings accounts
- Validation: positive decimal, max 2 decimal places, sufficient balance
- Optimistic updates with rollback on error
- Accessible form with proper error messaging

### State Management

- **Zustand** for global state (accounts, transactions, filters)
- Simple and performant with no boilerplate

### Accessibility

- Semantic HTML (`<header>`, `<main>`, `<section>`, `<article>`)
- ARIA labels and roles
- Keyboard navigable
- Screen reader friendly

### Responsive Design

- Mobile friendly
- Fluid typography and spacing
- Touch-friendly targets

## Security Practices

- No sensitive data logged to console
- Submit button disabled while processing
- Error messages don't expose internals
- Input validation on client side

## Tech Stack

- React 18 + TypeScript
- Vite
- Zustand (state management)
- Tailwind CSS and Shadcn
- React Router

## Data Files

- `src/data/accounts.json` - Two accounts with starting balances
- `src/data/transactions.json` - Sample transaction history
