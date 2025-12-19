import { useState } from 'react';
import { useWalletStore } from '@/store/walletStore';
import { TransactionItem } from './TransactionItem';
import { TransactionDetailModal } from './TransactionDetailModal';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileSearch, ChevronLeft, ChevronRight } from 'lucide-react';
import { Transaction } from '@/types/wallet';
import { Button } from '@/components/ui/button';

interface TransactionListProps {
  accountId?: string;
}

const ITEMS_PER_PAGE = 10;

export const TransactionList = ({ accountId }: TransactionListProps) => {
  const { getFilteredTransactions, getAccountById, accounts } = useWalletStore();
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const allTransactions = getFilteredTransactions().filter(
    (t) => !accountId || t.accountId === accountId
  );

  const totalPages = Math.ceil(allTransactions.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const transactions = allTransactions.slice(startIndex, endIndex);

  // Calculate running balance for main account
  const mainAccount = accounts.find((a) => a.id === 'main');
  const initialBalance = mainAccount?.balance ?? 0;

  // Calculate running balances for all transactions first, then slice for display
  const allTransactionsWithBalance = allTransactions.reduce<
    { transaction: typeof allTransactions[0]; runningBalance: number }[]
  >((acc, transaction, index) => {
    if (index === 0) {
      acc.push({ transaction, runningBalance: initialBalance });
    } else {
      const prevBalance = acc[index - 1].runningBalance;
      const currentBalance = prevBalance - acc[index - 1].transaction.amount;
      acc.push({ transaction, runningBalance: currentBalance });
    }
    return acc;
  }, []);

  const transactionsWithBalance = allTransactionsWithBalance.slice(startIndex, endIndex);

  const handleTransactionClick = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setModalOpen(true);
  };

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  if (allTransactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="p-4 bg-muted rounded-full mb-4">
          <FileSearch className="w-8 h-8 text-muted-foreground" aria-hidden="true" />
        </div>
        <h3 className="font-semibold text-foreground mb-1">No transactions found</h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Try adjusting your filters or search query to find what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <>
      <ScrollArea className="h-[350px] sm:h-[400px] md:h-[450px]">
        <div role="list" aria-label="Transactions list" className="divide-y divide-border">
          {transactionsWithBalance.map(({ transaction, runningBalance }) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              runningBalance={transaction.accountId === 'main' ? runningBalance : undefined}
              onClick={() => handleTransactionClick(transaction)}
            />
          ))}
        </div>
      </ScrollArea>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-border pt-4 mt-4 px-1">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Showing {startIndex + 1}-{Math.min(endIndex, allTransactions.length)} of {allTransactions.length}
          </p>
          
          <div className="flex items-center gap-1 sm:gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="h-8 w-8 p-0 sm:h-9 sm:w-auto sm:px-3"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline ml-1">Prev</span>
            </Button>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum: number;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "ghost"}
                    size="sm"
                    onClick={() => goToPage(pageNum)}
                    className="h-8 w-8 p-0 text-xs sm:text-sm"
                    aria-label={`Page ${pageNum}`}
                    aria-current={currentPage === pageNum ? "page" : undefined}
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="h-8 w-8 p-0 sm:h-9 sm:w-auto sm:px-3"
              aria-label="Next page"
            >
              <span className="hidden sm:inline mr-1">Next</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      <TransactionDetailModal
        transaction={selectedTransaction}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </>
  );
};
