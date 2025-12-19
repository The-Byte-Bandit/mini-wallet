import { useState } from 'react';
import { Transaction } from '@/types/wallet';
import { formatCurrency, getCategoryIcon, getCategoryColor } from '@/lib/wallet-utils';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Download, Share2, CheckCircle2, XCircle, Loader2, Copy } from 'lucide-react';
import { toast } from 'sonner';

interface TransactionDetailModalProps {
  transaction: Transaction | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const TransactionDetailModal = ({
  transaction,
  open,
  onOpenChange,
}: TransactionDetailModalProps) => {
  const [isGenerating, setIsGenerating] = useState(false);

  if (!transaction) return null;

  const isCredit = transaction.amount > 0;
  const formattedDate = new Date(transaction.date).toLocaleDateString('en-NG', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = new Date(transaction.date).toLocaleTimeString('en-NG', {
    hour: '2-digit',
    minute: '2-digit',
  });



  // const handleCopyReceipt = async () => {
  //   try {
  //     await navigator.clipboard.writeText(receiptText);
  //     toast.success('Receipt copied to clipboard');
  //   } catch {
  //     toast.error('Failed to copy receipt');
  //   }
  // };

  // const handleDownloadReceipt = () => {
  //   setIsGenerating(true);
  //   try {
  //     const blob = new Blob([receiptText], { type: 'text/plain' });
  //     const url = URL.createObjectURL(blob);
  //     const link = document.createElement('a');
  //     link.href = url;
  //     link.download = `receipt-${transaction.id}.txt`;
  //     link.click();
  //     URL.revokeObjectURL(url);
  //     toast.success('Receipt downloaded');
  //   } catch {
  //     toast.error('Failed to download receipt');
  //   } finally {
  //     setIsGenerating(false);
  //   }
  // };

  // const handleShare = async () => {
  //   setIsGenerating(true);
  //   try {
  //     if (navigator.share) {
  //       await navigator.share({
  //         title: 'Transaction Receipt',
  //         text: receiptText,
  //       });
  //     } else {
  //       await navigator.clipboard.writeText(receiptText);
  //       toast.success('Receipt copied to clipboard');
  //     }
  //   } catch {
  //     toast.error('Sharing not supported');
  //   } finally {
  //     setIsGenerating(false);
  //   }
  // };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Transaction Details</DialogTitle>
        </DialogHeader>

        {/* Receipt Preview */}
        <div className="bg-white p-6 rounded-xl space-y-4">
          {/* Header */}
          <div className="text-center space-y-2">
            <div
              className={cn(
                'mx-auto w-16 h-16 rounded-full flex items-center justify-center text-2xl',
                isCredit ? 'bg-emerald-100' : 'bg-red-100'
              )}
            >
              {isCredit ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              ) : (
                <XCircle className="w-8 h-8 text-red-600" />
              )}
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
              {isCredit ? 'Money Received' : 'Money Sent'}
            </h3>
            <p
              className={cn(
                'text-3xl font-bold font-mono',
                isCredit ? 'text-emerald-600' : 'text-red-600'
              )}
            >
              {isCredit ? '+' : ''}{formatCurrency(transaction.amount)}
            </p>
          </div>

          <Separator />

          {/* Details */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Merchant</span>
              <span className="font-medium text-gray-900">{transaction.merchant}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Category</span>
              <span className={cn(
                'px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1',
                getCategoryColor(transaction.category)
              )}>
                <span>{getCategoryIcon(transaction.category)}</span>
                {transaction.category}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Date</span>
              <span className="font-medium text-gray-900">{formattedDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Time</span>
              <span className="font-medium text-gray-900">{formattedTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Reference</span>
              <span className="font-mono text-xs text-gray-900">{transaction.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Status</span>
              <span className="text-emerald-600 font-medium">Completed</span>
            </div>
          </div>

          <Separator />

          {/* Footer */}
          <p className="text-center text-xs text-gray-400">
            Mini Wallet • {new Date().getFullYear()}
          </p>
        </div>


      </DialogContent>
    </Dialog>
  );
};
