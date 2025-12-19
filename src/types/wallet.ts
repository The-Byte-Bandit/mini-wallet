export type AccountType = 'checking' | 'savings';
export type TransactionCategory = 'Food' | 'Transport' | 'Entertainment' | 'Shopping' | 'Bills' | 'Health' | 'Income' | 'Transfer';

export interface Account {
  id: string;
  name: string;
  balance: number;
  type: AccountType;
  icon: string;
}

export interface Transaction {
  id: string;
  date: string;
  merchant: string;
  category: TransactionCategory;
  amount: number;
  accountId: string;
  description?: string;
}

export interface TransferPayload {
  fromAccountId: string;
  toAccountId: string;
  amount: number;
}

export interface FilterState {
  category: TransactionCategory | 'all';
  dateFrom: string;
  dateTo: string;
  searchQuery: string;
}
