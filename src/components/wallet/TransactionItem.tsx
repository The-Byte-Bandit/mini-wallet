import { Transaction } from '@/types/wallet';
import { formatCurrency, formatDate, getCategoryIcon, getCategoryColor } from '@/lib/wallet-utils';
import { cn } from '@/lib/utils';

interface TransactionItemProps {
  transaction: Transaction;
  runningBalance?: number;
  onClick?: () => void;
}

export const TransactionItem = ({ transaction, runningBalance, onClick }: TransactionItemProps) => {
  const isCredit = transaction.amount > 0;

  return (
    <article
      className={cn(
        "transaction-row animate-fade-in",
        onClick && "cursor-pointer hover:bg-primary/10 active:bg-primary/20 transition-colors text-primary-foreground"
      )}
      role="listitem"
      aria-label={`${transaction.merchant} ${isCredit ? 'credit' : 'debit'} of ${formatCurrency(Math.abs(transaction.amount))}`}
      onClick={onClick}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {/* Category Icon */}
      <div
        className={cn(
          'flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center text-sm sm:text-lg',
          getCategoryColor(transaction.category)
        )}
        aria-hidden="true"
      >
        {getCategoryIcon(transaction.category)}
      </div>

      {/* Transaction Details */}
      <div className="flex-1 min-w-0 overflow-hidden">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1 overflow-hidden">
            <h4 className="font-medium text-foreground text-sm sm:text-base truncate">
              {transaction.merchant}
            </h4>
            <div className="flex items-center gap-1 sm:gap-2 mt-0.5 flex-wrap">
              <span className={cn(
                'text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full whitespace-nowrap',
                getCategoryColor(transaction.category)
              )}>
                {transaction.category}
              </span>
              <span className="text-[10px] sm:text-xs text-muted-foreground whitespace-nowrap">
                {formatDate(transaction.date)}
              </span>
            </div>
          </div>

          <div className="flex-shrink-0 text-right">
            <p
              className={cn(
                'font-mono font-semibold text-sm sm:text-base',
                isCredit ? 'text-success' : 'text-destructive'
              )}
            >
              {isCredit ? '+' : ''}{formatCurrency(transaction.amount)}
            </p>
            {runningBalance !== undefined && (
              <p className="text-[10px] sm:text-xs text-muted-foreground font-mono mt-0.5 hidden xs:block">
                Bal: {formatCurrency(runningBalance)}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
