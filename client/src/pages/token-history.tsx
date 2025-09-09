import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, MessageSquare } from "lucide-react";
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

      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6">
        <Link href="/create">
          <button className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg">
            <MessageSquare className="w-6 h-6 text-white" />
          </button>
        </Link>
      </div>
    </div>
  );
}
