import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Plus } from "lucide-react";
import { useLocation } from "wouter";
import { insertTransactionSchema, type InsertTransaction } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const createTransactionSchema = insertTransactionSchema.extend({
  time: insertTransactionSchema.shape.time.optional().default(() => new Date()),
});

export default function CreateTransaction() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const form = useForm<InsertTransaction>({
    resolver: zodResolver(createTransactionSchema),
    defaultValues: {
      type: "payment_task",
      amount: 0,
      utr: "",
      upi: "",
      description: "",
      time: new Date(),
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertTransaction) => {
      const response = await apiRequest("POST", "/api/transactions", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      toast({
        title: "Success",
        description: "Transaction created successfully",
      });
      setLocation("/");
    },
    onError: () => {
      toast({
        title: "Error", 
        description: "Failed to create transaction",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertTransaction) => {
    createMutation.mutate({
      ...data,
      amount: Number(data.amount),
      utr: data.utr || null,
      upi: data.upi || null,
    });
  };

  return (
    <div className="min-h-screen bg-white text-black">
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
          <span className="text-xs">33%</span>
          <div className="w-6 h-3 border border-black rounded-sm relative">
            <div className="w-1/3 h-full bg-black rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="header-height bg-white flex items-center px-4 border-b border-gray-200">
        <button 
          onClick={() => setLocation("/")}
          className="tap-target flex items-center justify-center w-11 h-11 -ml-3"
          data-testid="button-back"
        >
          <ArrowLeft className="w-6 h-6 text-primary" />
        </button>
        <h1 className="text-base font-medium text-primary" data-testid="text-title">
          Create Transaction
        </h1>
      </div>

      {/* Form */}
      <div className="px-4 py-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-primary">Transaction Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-type">
                        <SelectValue placeholder="Select transaction type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="payment_task_reward">Payment Task Reward</SelectItem>
                      <SelectItem value="payment_task">Payment Task</SelectItem>
                      <SelectItem value="receive">Receive</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-primary">Amount</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="1"
                      min="0"
                      placeholder="Enter amount"
                      {...field}
                      onChange={(e) => {
                        const value = parseInt(e.target.value);
                        field.onChange(isNaN(value) ? 0 : value);
                      }}
                      onKeyPress={(e) => {
                        if (!/[0-9]/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Delete' && e.key !== 'Tab' && e.key !== 'Enter') {
                          e.preventDefault();
                        }
                      }}
                      className="text-sm"
                      data-testid="input-amount"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="utr"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-primary">UTR (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter UTR number"
                      {...field}
                      value={field.value || ""}
                      className="text-sm"
                      data-testid="input-utr"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="upi"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-primary">UPI (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter UPI ID"
                      {...field}
                      value={field.value || ""}
                      className="text-sm"
                      data-testid="input-upi"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-primary">Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter description"
                      {...field}
                      className="text-sm resize-none"
                      rows={3}
                      data-testid="textarea-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="time"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-primary">Time</FormLabel>
                  <FormControl>
                    <Input
                      type="datetime-local"
                      {...field}
                      value={field.value ? new Date(field.value.getTime() - field.value.getTimezoneOffset() * 60000).toISOString().slice(0, 16) : ""}
                      onChange={(e) => field.onChange(new Date(e.target.value))}
                      className="text-sm"
                      data-testid="input-time"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex space-x-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setLocation("/")}
                className="flex-1"
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createMutation.isPending}
                className="flex-1"
                data-testid="button-submit"
              >
                {createMutation.isPending ? "Creating..." : "Create Transaction"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}