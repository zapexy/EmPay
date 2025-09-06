import { type User, type InsertUser, type Transaction, type InsertTransaction } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getTransactions(): Promise<Transaction[]>;
  getTransaction(id: string): Promise<Transaction | undefined>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  updateTransaction(id: string, updates: Partial<InsertTransaction>): Promise<Transaction | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private transactions: Map<string, Transaction>;

  constructor() {
    this.users = new Map();
    this.transactions = new Map();
    
    // Initialize with sample data matching the screenshot
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const sampleTransactions: Transaction[] = [
      {
        id: "tx1",
        type: "payment_task_reward",
        amount: "40.00",
        utr: "10133692726",
        upi: null,
        description: "Payment task reward 10133692726",
        time: new Date("2025-09-01T00:50:49"),
        createdAt: new Date(),
      },
      {
        id: "tx2", 
        type: "payment_task",
        amount: "1000.00",
        utr: "10133692726",
        upi: null,
        description: "Payment task 10133692726",
        time: new Date("2025-09-01T00:50:49"),
        createdAt: new Date(),
      },
      {
        id: "tx3",
        type: "receive",
        amount: "200.00",
        utr: "689972317233",
        upi: "9931071170@ikwik",
        description: "Receive DS0eashuyfpa deduct 200.000000",
        time: new Date("2025-09-01T00:36:20"),
        createdAt: new Date(),
      },
      {
        id: "tx4",
        type: "receive", 
        amount: "300.00",
        utr: "533972317552",
        upi: "9931071170@ikwik",
        description: "Receive DS0eashuyfzx deduct 300.000000",
        time: new Date("2025-09-01T00:21:49"),
        createdAt: new Date(),
      },
    ];

    sampleTransactions.forEach(tx => {
      this.transactions.set(tx.id, tx);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getTransactions(): Promise<Transaction[]> {
    return Array.from(this.transactions.values()).sort(
      (a, b) => b.time.getTime() - a.time.getTime()
    );
  }

  async getTransaction(id: string): Promise<Transaction | undefined> {
    return this.transactions.get(id);
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = {
      ...insertTransaction,
      id,
      createdAt: new Date(),
      amount: insertTransaction.amount.toString(),
      utr: insertTransaction.utr ?? null,
      upi: insertTransaction.upi ?? null,
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async updateTransaction(id: string, updates: Partial<InsertTransaction>): Promise<Transaction | undefined> {
    const existing = this.transactions.get(id);
    if (!existing) return undefined;
    
    const updated: Transaction = {
      ...existing,
      ...updates,
    };
    this.transactions.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
