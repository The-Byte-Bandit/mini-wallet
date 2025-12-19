export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  }
  if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
  }).format(date);
};

export const validateTransferAmount = (value: string): { isValid: boolean; error?: string } => {
  if (!value || value.trim() === '') {
    return { isValid: false, error: 'Amount is required' };
  }

  const amount = parseFloat(value);

  if (isNaN(amount)) {
    return { isValid: false, error: 'Please enter a valid number' };
  }

  if (amount <= 0) {
    return { isValid: false, error: 'Amount must be greater than zero' };
  }

  // Check for max 2 decimal places
  const decimalParts = value.split('.');
  if (decimalParts.length > 1 && decimalParts[1].length > 2) {
    return { isValid: false, error: 'Maximum 2 decimal places allowed' };
  }

  return { isValid: true };
};

export const getCategoryIcon = (category: string): string => {
  const icons: Record<string, string> = {
    Food: '🍔',
    Transport: '🚗',
    Entertainment: '🎬',
    Shopping: '🛍️',
    Bills: '📄',
    Health: '💪',
    Income: '💰',
    Transfer: '↔️',
  };
  return icons[category] || '📦';
};

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    Food: 'bg-orange-100 text-orange-700',
    Transport: 'bg-blue-100 text-blue-700',
    Entertainment: 'bg-purple-100 text-purple-700',
    Shopping: 'bg-pink-100 text-pink-700',
    Bills: 'bg-gray-100 text-gray-700',
    Health: 'bg-green-100 text-green-700',
    Income: 'bg-emerald-100 text-emerald-700',
    Transfer: 'bg-cyan-100 text-cyan-700',
  };
  return colors[category] || 'bg-gray-100 text-gray-700';
};
