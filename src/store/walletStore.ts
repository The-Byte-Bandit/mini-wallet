import { create } from 'zustand';
import { Account, Transaction, TransferPayload, FilterState, TransactionCategory } from '@/types/wallet';
import accountsData from '@/data/accounts.json';
import transactionsData from '@/data/transactions.json';

interface WalletState {
  accounts: Account[];
  transactions: Transaction[];
  filters: FilterState;
  isTransferring: boolean;
  transferError: string | null;
  
  // Actions
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  executeTransfer: (payload: TransferPayload) => Promise<void>;
  getFilteredTransactions: () => Transaction[];
  getAccountById: (id: string) => Account | undefined;
  getTotalBalance: () => number;
}

const initialFilters: FilterState = {
  category: 'all',
  dateFrom: '',
  dateTo: '',
  searchQuery: '',
};

export const useWalletStore = create<WalletState>((set, get) => ({
  accounts: accountsData as Account[],
  transactions: (transactionsData as Transaction[]).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  ),
  filters: initialFilters,
  isTransferring: false,
  transferError: null,

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),

  resetFilters: () => set({ filters: initialFilters }),

  executeTransfer: async (payload: TransferPayload) => {
    const { fromAccountId, toAccountId, amount } = payload;
    const state = get();
    
    const fromAccount = state.accounts.find((a) => a.id === fromAccountId);
    const toAccount = state.accounts.find((a) => a.id === toAccountId);

    if (!fromAccount || !toAccount) {
      set({ transferError: 'Invalid account selection' });
      return;
    }

    if (fromAccount.balance < amount) {
      set({ transferError: 'Insufficient balance' });
      return;
    }

    // Store original state for rollback
    const originalAccounts = [...state.accounts];
    const originalTransactions = [...state.transactions];

    // Optimistic update
    const newTransactionId = `txn-${Date.now()}`;
    const today = new Date().toISOString().split('T')[0];

    const updatedAccounts = state.accounts.map((account) => {
      if (account.id === fromAccountId) {
        return { ...account, balance: account.balance - amount };
      }
      if (account.id === toAccountId) {
        return { ...account, balance: account.balance + amount };
      }
      return account;
    });

    const newTransactions: Transaction[] = [
      {
        id: `${newTransactionId}-from`,
        date: today,
        merchant: `Transfer to ${toAccount.name}`,
        category: 'Transfer' as TransactionCategory,
        amount: -amount,
        accountId: fromAccountId,
        description: 'Internal transfer',
      },
      {
        id: `${newTransactionId}-to`,
        date: today,
        merchant: `Transfer from ${fromAccount.name}`,
        category: 'Transfer' as TransactionCategory,
        amount: amount,
        accountId: toAccountId,
        description: 'Internal transfer',
      },
    ];

    set({
      accounts: updatedAccounts,
      transactions: [...newTransactions, ...state.transactions],
      isTransferring: true,
      transferError: null,
    });

    // Simulate API call
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Simulate 10% chance of failure for demo
          if (Math.random() < 0.1) {
            reject(new Error('Transfer failed'));
          } else {
            resolve(true);
          }
        }, 800);
      });

      set({ isTransferring: false });
    } catch {
      // Rollback on error
      set({
        accounts: originalAccounts,
        transactions: originalTransactions,
        isTransferring: false,
        transferError: 'Transfer failed. Please try again.',
      });
    }
  },

  getFilteredTransactions: () => {
    const { transactions, filters } = get();

    return transactions.filter((transaction) => {
      // Category filter
      if (filters.category !== 'all' && transaction.category !== filters.category) {
        return false;
      }

      // Date range filter
      if (filters.dateFrom && new Date(transaction.date) < new Date(filters.dateFrom)) {
        return false;
      }
      if (filters.dateTo && new Date(transaction.date) > new Date(filters.dateTo)) {
        return false;
      }

      // Search query filter
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        return (
          transaction.merchant.toLowerCase().includes(query) ||
          transaction.description?.toLowerCase().includes(query)
        );
      }

      return true;
    });
  },

  getAccountById: (id: string) => {
    return get().accounts.find((account) => account.id === id);
  },

  getTotalBalance: () => {
    return get().accounts.reduce((sum, account) => sum + account.balance, 0);
  },
}));
