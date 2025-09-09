import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Wifi, Battery, Signal, Plus } from "lucide-react";
import { Link } from "wouter";
import TransactionItem from "@/components/transaction-item";
import { type Transaction } from "@shared/schema";

export default function TokenHistory() {
  const { data: transactions, isLoading, error } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-red-500">Failed to load transactions</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden">
      {/* Status Bar */}
      <div className="status-bar-height bg-white flex items-center justify-between px-4 text-sm font-medium">
        <div className="text-black" data-testid="status-time">5:40</div>
        <div className="flex items-center space-x-2">
          <span className="text-xs">4.00</span>
          <span className="text-xs">KB/S</span>
          <span className="text-xs">LTE</span>
          <div className="flex space-x-0.5">
            <div className="w-1 h-2 bg-black rounded-sm"></div>
            <div className="w-1 h-2 bg-black rounded-sm"></div>
            <div className="w-1 h-2 bg-black rounded-sm"></div>
            <div className="w-1 h-2 bg-gray-300 rounded-sm"></div>
          </div>
          <Signal className="w-3 h-3" />
          <Wifi className="w-3 h-3" />
          <span className="text-xs">33%</span>
          <div className="w-6 h-3 border border-black rounded-sm relative">
            <div className="w-1/3 h-full bg-black rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="header-height bg-white flex items-center px-4 border-b border-gray-200">
        <Link href="/">
          <button 
            className="tap-target flex items-center justify-center w-11 h-11 -ml-3"
            data-testid="button-back"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
        </Link>
        <h1 className="text-base font-medium text-primary" data-testid="text-title">
          Token History
        </h1>
        <div className="ml-auto">
          <Link href="/create">
            <button 
              className="flex items-center justify-center w-10 h-10 bg-primary rounded-full"
              data-testid="button-create-transaction"
            >
              <Plus className="w-5 h-5 text-white" />
            </button>
          </Link>
        </div>
      </div>

      {/* Transaction List */}
      <div className="px-4 py-4 space-y-4">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="text-gray-500">Loading transactions...</div>
          </div>
        ) : transactions?.length === 0 ? (
          <div className="flex items-center justify-center py-8">
            <div className="text-gray-500">No transactions found</div>
          </div>
        ) : (
          transactions?.map((transaction) => (
            <TransactionItem 
              key={transaction.id} 
              transaction={transaction}
              data-testid={`transaction-${transaction.id}`}
            />
          ))
        )}
      </div>
    </div>
  );
}
