import { Wallet, PiggyBank, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { formatCurrency } from '@/lib/wallet-utils';
import { Account } from '@/types/wallet';
import { cn } from '@/lib/utils';

interface AccountCardProps {
  account: Account;
  className?: string;
}

export const AccountCard = ({ account, className }: AccountCardProps) => {
  const Icon = account.type === 'savings' ? PiggyBank : Wallet;

  return (
    <article
      className={cn(
        'wallet-card group relative overflow-hidden',
        className
      )}
      aria-label={`${account.name} account with balance ${formatCurrency(account.balance)}`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-300" />
      
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary/10 rounded-xl">
              <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{account.name}</h3>
              <p className="text-sm text-muted-foreground capitalize">{account.type}</p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Available Balance</p>
          <p className="balance-display text-foreground">
            {formatCurrency(account.balance)}
          </p>
        </div>

        <div className="flex gap-2 mt-4">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <ArrowUpRight className="w-3 h-3 text-success" aria-hidden="true" />
            <span>Income</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <ArrowDownLeft className="w-3 h-3 text-destructive" aria-hidden="true" />
            <span>Expenses</span>
          </div>
        </div>
      </div>
    </article>
  );
};
