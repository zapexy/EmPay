import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { type Transaction } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import EditDialog from "@/components/edit-dialog";
import { useToast } from "@/hooks/use-toast";

interface TransactionItemProps {
  transaction: Transaction;
}

export default function TransactionItem({ transaction }: TransactionItemProps) {
  const [editField, setEditField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateMutation = useMutation({
    mutationFn: async (updates: Partial<Transaction>) => {
      const response = await apiRequest("PATCH", `/api/transactions/${transaction.id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      toast({
        title: "Success",
        description: "Transaction updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update transaction",
        variant: "destructive",
      });
    },
  });

  const handleDoubleClick = (field: string, currentValue: string) => {
    setEditField(field);
    setEditValue(currentValue);
  };

  const handleSave = () => {
    if (!editField) return;

    const updates: Partial<Transaction> = {};
    
    switch (editField) {
      case "amount":
        const amount = parseFloat(editValue);
        if (isNaN(amount)) {
          toast({
            title: "Error",
            description: "Amount must be a valid number",
            variant: "destructive",
          });
          return;
        }
        updates.amount = amount.toString();
        break;
      case "description":
        updates.description = editValue;
        break;
      case "utr":
        updates.utr = editValue;
        break;
      case "upi":
        updates.upi = editValue;
        break;
      case "time":
        try {
          updates.time = new Date(editValue);
        } catch {
          toast({
            title: "Error", 
            description: "Invalid date format",
            variant: "destructive",
          });
          return;
        }
        break;
    }

    updateMutation.mutate(updates);
    setEditField(null);
  };

  const handleCancel = () => {
    setEditField(null);
    setEditValue("");
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "payment_task_reward":
        return "Payment task reward";
      case "payment_task":
        return "Payment task";
      case "receive":
        return "Receive";
      default:
        return type;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "receive":
        return "text-red-600 bg-red-600/10";
      case "payment_task_reward":
        return "text-green-600 bg-green-600/10";
      case "payment_task":
        return "text-green-600 bg-green-600/10";
      default:
        return "text-green-600 bg-green-600/10";
    }
  };

  const formatTime = (time: Date) => {
    return format(new Date(time), "yyyy-MM-dd HH:mm:ss");
  };

  const EditableField = ({ 
    label, 
    value, 
    field, 
    testId 
  }: { 
    label: string; 
    value: string; 
    field: string;
    testId: string;
  }) => (
    <div className="flex justify-between items-center">
      <span className="text-sm text-primary">{label}</span>
      <span 
        className="text-sm text-primary font-medium editable-field cursor-pointer select-none"
        onDoubleClick={() => handleDoubleClick(field, value)}
        data-testid={testId}
      >
        {value}
      </span>
    </div>
  );

  return (
    <>
      <div className="transaction-item space-y-4" data-testid={`transaction-item-${transaction.id}`}>
        {/* Transaction Type Header */}
        {transaction.type === "payment_task_reward" && (
          <>
            <div className="space-y-2">
              <EditableField 
                label="Desc" 
                value="Payment 1 order rewards 10" 
                field="description"
                testId={`text-desc-header-${transaction.id}`}
              />
              <EditableField 
                label="Time" 
                value={formatTime(transaction.time)} 
                field="time"
                testId={`text-time-header-${transaction.id}`}
              />
            </div>
            <div className="mt-3 mb-2">
              <span className={`text-sm font-medium px-1 py-0.5 rounded-sm ${getTypeColor(transaction.type)}`}>
                {getTypeLabel(transaction.type)}
              </span>
            </div>
          </>
        )}

        {transaction.type !== "payment_task_reward" && (
          <div className="mb-2">
            <span className={`text-sm font-medium px-1 py-0.5 rounded-sm ${getTypeColor(transaction.type)}`}>
              {getTypeLabel(transaction.type)}
            </span>
          </div>
        )}

        {/* Transaction Details */}
        <div className="space-y-2">
          <EditableField 
            label="Amount" 
            value={parseFloat(transaction.amount).toString()} 
            field="amount"
            testId={`text-amount-${transaction.id}`}
          />
          
          {transaction.upi && (
            <EditableField 
              label="Upi" 
              value={transaction.upi} 
              field="upi"
              testId={`text-upi-${transaction.id}`}
            />
          )}
          
          {transaction.utr && (
            <EditableField 
              label="UTR" 
              value={transaction.utr} 
              field="utr"
              testId={`text-utr-${transaction.id}`}
            />
          )}
          
          <div className="flex justify-between items-start">
            <span className="text-sm text-primary">Desc</span>
            <span 
              className="text-sm text-primary font-medium editable-field cursor-pointer select-none max-w-xs text-right"
              onDoubleClick={() => handleDoubleClick("description", transaction.description)}
              data-testid={`text-description-${transaction.id}`}
            >
              {transaction.description}
            </span>
          </div>
          
          <EditableField 
            label="Time" 
            value={formatTime(transaction.time)} 
            field="time"
            testId={`text-time-${transaction.id}`}
          />
        </div>
      </div>

      <EditDialog
        isOpen={editField !== null}
        value={editValue}
        onChange={setEditValue}
        onSave={handleSave}
        onCancel={handleCancel}
        isLoading={updateMutation.isPending}
      />
    </>
  );
}
