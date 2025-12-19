import { useState, useCallback, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { useWalletStore } from '@/store/walletStore';
import { formatCurrency, validateTransferAmount } from '@/lib/wallet-utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export const TransferForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { accounts, executeTransfer, isTransferring, transferError } = useWalletStore();

  const [fromAccountId, setFromAccountId] = useState(accounts[0]?.id ?? '');
  const [toAccountId, setToAccountId] = useState(accounts[1]?.id ?? '');
  const [amount, setAmount] = useState('');
  const [localError, setLocalError] = useState('');
  const [success, setSuccess] = useState(false);

  const fromAccount = accounts.find((a) => a.id === fromAccountId);
  const toAccount = accounts.find((a) => a.id === toAccountId);

  const availableToAccounts = accounts.filter((a) => a.id !== fromAccountId);

  const handleFromAccountChange = useCallback(
    (value: string) => {
      setFromAccountId(value);
      setLocalError('');
      setSuccess(false);
      // If the selected "to" account is the same, switch it
      if (value === toAccountId && availableToAccounts.length > 0) {
        const newTo = accounts.find((a) => a.id !== value);
        if (newTo) setToAccountId(newTo.id);
      }
    },
    [toAccountId, accounts, availableToAccounts]
  );

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow valid decimal input
    if (value === '' || /^\d*\.?\d{0,2}$/.test(value)) {
      setAmount(value);
      setLocalError('');
      setSuccess(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError('');
    setSuccess(false);

    // Validate amount
    const validation = validateTransferAmount(amount);
    if (!validation.isValid) {
      setLocalError(validation.error ?? 'Invalid amount');
      return;
    }

    const numAmount = parseFloat(amount);

    // Check sufficient balance
    if (fromAccount && numAmount > fromAccount.balance) {
      setLocalError('Insufficient balance');
      return;
    }

    await executeTransfer({
      fromAccountId,
      toAccountId,
      amount: numAmount,
    });

    // Check for transfer error from store
    const storeError = useWalletStore.getState().transferError;
    if (!storeError) {
      setSuccess(true);
      setAmount('');
      toast({
        title: 'Transfer Successful',
        description: `${formatCurrency(numAmount)} has been transferred.`,
      });
    }
  };

  const displayError = localError || transferError;

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
      aria-label="Money transfer form"
    >
      {/* From Account */}
      <div className="space-y-2">
        <label htmlFor="from-account" className="text-sm font-medium text-foreground">
          From Account
        </label>
        <Select value={fromAccountId} onValueChange={handleFromAccountChange}>
          <SelectTrigger id="from-account" className="w-full">
            <SelectValue placeholder="Select account" />
          </SelectTrigger>
          <SelectContent>
            {accounts.map((account) => (
              <SelectItem key={account.id} value={account.id}>
                <div className="flex justify-between items-center gap-4 w-full">
                  <span>{account.name}</span>
                  <span className="text-muted-foreground font-mono text-sm">
                    {formatCurrency(account.balance)}
                  </span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {fromAccount && (
          <p className="text-sm text-muted-foreground">
            Available: <span className="font-mono">{formatCurrency(fromAccount.balance)}</span>
          </p>
        )}
      </div>

      {/* Direction Indicator */}
      <div className="flex justify-center" aria-hidden="true">
        <div className="p-2 bg-muted rounded-full">
          <ArrowRight className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>

      {/* To Account */}
      <div className="space-y-2">
        <label htmlFor="to-account" className="text-sm font-medium text-foreground">
          To Account
        </label>
        <Select value={toAccountId} onValueChange={setToAccountId}>
          <SelectTrigger id="to-account" className="w-full">
            <SelectValue placeholder="Select account" />
          </SelectTrigger>
          <SelectContent>
            {availableToAccounts.map((account) => (
              <SelectItem key={account.id} value={account.id}>
                <div className="flex justify-between items-center gap-4 w-full">
                  <span>{account.name}</span>
                  <span className="text-muted-foreground font-mono text-sm">
                    {formatCurrency(account.balance)}
                  </span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Amount */}
      <div className="space-y-2">
        <label htmlFor="transfer-amount" className="text-sm font-medium text-foreground">
          Amount
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            $
          </span>
          <Input
            id="transfer-amount"
            type="text"
            inputMode="decimal"
            placeholder="0.00"
            value={amount}
            onChange={handleAmountChange}
            className="pl-7 font-mono text-lg"
            aria-describedby={displayError ? 'amount-error' : undefined}
            aria-invalid={!!displayError}
          />
        </div>
      </div>

      {/* Error Message */}
      {displayError && (
        <div
          id="amount-error"
          role="alert"
          className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg text-sm"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>{displayError}</span>
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div
          role="status"
          className="flex items-center gap-2 p-3 bg-success/10 text-success rounded-lg text-sm"
        >
          <CheckCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>Transfer completed successfully!</span>
        </div>
      )}

      {/* Submit Button */}
      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate('/')}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isTransferring || !amount}
          className="flex-1"
        >
          {isTransferring ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
              Processing...
            </>
          ) : (
            'Transfer Money'
          )}
        </Button>
      </div>
    </form>
  );
};
