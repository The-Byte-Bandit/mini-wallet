import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, TrendingDown } from 'lucide-react';
import { useWalletStore } from '@/store/walletStore';
import { Layout } from '@/components/layout/Layout';
import { AccountCard } from '@/components/wallet/AccountCard';
import { TransactionList } from '@/components/wallet/TransactionList';
import { TransactionFilters } from '@/components/wallet/TransactionFilters';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/wallet-utils';

const Index = () => {
  const { accounts, getTotalBalance, getFilteredTransactions } = useWalletStore();
  const totalBalance = getTotalBalance();

  // Calculate income and expenses for this month
  const transactions = getFilteredTransactions();
  const income = transactions
    .filter((t) => t.amount > 0 && t.category !== 'Transfer')
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions
    .filter((t) => t.amount < 0 && t.category !== 'Transfer')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return (
    <Layout>
      <div className="space-y-6 md:space-y-8">
        {/* Page Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage your money and track transactions
            </p>
          </div>
          <Button asChild>
            <Link to="/transfer">
              Move Money
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </Link>
          </Button>
        </header>

        {/* Total Balance Card */}
        <section
          className="rounded-xl p-6 shadow-lg bg-primary"
          aria-labelledby="total-balance-heading"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 id="total-balance-heading" className="text-primary-foreground/80 text-sm font-medium mb-1">
                Total Balance
              </h2>
              <p className="font-mono text-4xl md:text-5xl font-semibold tracking-tight text-primary-foreground">
                {formatCurrency(totalBalance)}
              </p>
            </div>

            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-primary-foreground/20 rounded-lg">
                  <TrendingUp className="w-4 h-4 text-primary-foreground" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-primary-foreground/70">Income</p>
                  <p className="font-mono font-semibold text-primary-foreground">
                    +{formatCurrency(income)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-primary-foreground/20 rounded-lg">
                  <TrendingDown className="w-4 h-4 text-primary-foreground" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-primary-foreground/70">Expenses</p>
                  <p className="font-mono font-semibold text-primary-foreground">
                    -{formatCurrency(expenses)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Accounts Grid */}
        <section aria-labelledby="accounts-heading">
          <h2 id="accounts-heading" className="text-lg font-semibold text-foreground mb-4">
            Your Accounts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {accounts.map((account) => (
              <AccountCard key={account.id} account={account} />
            ))}
          </div>
        </section>

        {/* Transactions Section */}
        <section aria-labelledby="transactions-heading" className="wallet-card">
          <div className="flex items-center justify-between mb-6">
            <h2 id="transactions-heading" className="text-lg font-semibold text-foreground">
              Recent Transactions
            </h2>
            <span className="text-sm text-muted-foreground">
              {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
            </span>
          </div>

          <TransactionFilters />

          <div className="mt-4">
            <TransactionList />
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Index;
