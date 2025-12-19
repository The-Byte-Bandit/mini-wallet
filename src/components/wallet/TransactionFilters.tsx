import { Search, X, Filter } from 'lucide-react';
import { useWalletStore } from '@/store/walletStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TransactionCategory } from '@/types/wallet';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const CATEGORIES: (TransactionCategory | 'all')[] = [
  'all',
  'Food',
  'Transport',
  'Entertainment',
  'Shopping',
  'Bills',
  'Health',
  'Income',
  'Transfer',
];

export const TransactionFilters = () => {
  const { filters, setFilters, resetFilters } = useWalletStore();
  const [showFilters, setShowFilters] = useState(false);

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.dateFrom !== '' ||
    filters.dateTo !== '' ||
    filters.searchQuery !== '';

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder="Search by merchant..."
            value={filters.searchQuery}
            onChange={(e) => setFilters({ searchQuery: e.target.value })}
            className="pl-10"
            aria-label="Search transactions by merchant name"
          />
        </div>
        <Button
          variant={showFilters ? 'secondary' : 'outline'}
          size="icon"
          onClick={() => setShowFilters(!showFilters)}
          aria-expanded={showFilters}
          aria-controls="filter-panel"
          aria-label="Toggle filters"
          className="relative"
        >
          <Filter className="w-4 h-4" />
          {hasActiveFilters && (
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full" />
          )}
        </Button>
      </div>

      {/* Filter Panel */}
      <div
        id="filter-panel"
        className={cn(
          'grid gap-4 overflow-hidden transition-all duration-200',
          showFilters ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        )}
      >
        <div className="overflow-hidden">
          <div className="p-4 bg-muted/50 rounded-xl space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Category Filter */}
              <div className="space-y-2">
                <label htmlFor="category-filter" className="text-sm font-medium text-foreground">
                  Category
                </label>
                <Select
                  value={filters.category}
                  onValueChange={(value) =>
                    setFilters({ category: value as TransactionCategory | 'all' })
                  }
                >
                  <SelectTrigger id="category-filter" className="w-full">
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date From */}
              <div className="space-y-2">
                <label htmlFor="date-from" className="text-sm font-medium text-foreground">
                  From Date
                </label>
                <Input
                  id="date-from"
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => setFilters({ dateFrom: e.target.value })}
                />
              </div>

              {/* Date To */}
              <div className="space-y-2">
                <label htmlFor="date-to" className="text-sm font-medium text-foreground">
                  To Date
                </label>
                <Input
                  id="date-to"
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => setFilters({ dateTo: e.target.value })}
                />
              </div>
            </div>

            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4 mr-1" />
                Clear all filters
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
