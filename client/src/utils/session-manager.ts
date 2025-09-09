interface SessionData {
  balance: string;
  todayReceived: string;
  topUpBonus: string;
  teamCommission: string;
  userId: string;
  quota: string;
  timestamp: number;
}

const DEFAULT_VALUES: SessionData = {
  balance: "0.00",
  todayReceived: "0.00", 
  topUpBonus: "0.00",
  teamCommission: "0.00",
  userId: "10018584",
  quota: "0",
  timestamp: Date.now()
};

const SESSION_DURATION = 10 * 60 * 1000; // 10 minutes in milliseconds
const STORAGE_KEY = "empay_session";

export class SessionManager {
  private static instance: SessionManager;
  private data: SessionData = { ...DEFAULT_VALUES };
  private timer: NodeJS.Timeout | null = null;
  private listeners: Set<() => void> = new Set();

  private constructor() {
    this.loadFromStorage();
    this.startTimer();
  }

  static getInstance(): SessionManager {
    if (!SessionManager.instance) {
      SessionManager.instance = new SessionManager();
    }
    return SessionManager.instance;
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsedData = JSON.parse(stored);
        const timeElapsed = Date.now() - parsedData.timestamp;
        
        if (timeElapsed < SESSION_DURATION) {
          this.data = parsedData;
          return;
        }
      }
    } catch (error) {
      console.warn("Failed to load session data:", error);
    }
    
    // Reset to defaults if no valid session found
    this.resetSession();
  }

  private saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (error) {
      console.warn("Failed to save session data:", error);
    }
  }

  private startTimer() {
    if (this.timer) {
      clearTimeout(this.timer);
    }
    
    const timeElapsed = Date.now() - this.data.timestamp;
    const remainingTime = SESSION_DURATION - timeElapsed;
    
    if (remainingTime > 0) {
      this.timer = setTimeout(() => {
        this.resetSession();
      }, remainingTime);
    } else {
      this.resetSession();
    }
  }

  private resetSession() {
    this.data = { ...DEFAULT_VALUES, timestamp: Date.now() };
    this.saveToStorage();
    this.notifyListeners();
    this.startTimer();
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener());
  }

  // Public methods
  subscribe(listener: () => void): (() => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  getValue(key: keyof SessionData): string | number {
    return this.data[key];
  }

  setValue(key: keyof SessionData, value: string) {
    if (key !== 'timestamp') {
      this.data[key] = value as any;
      this.data.timestamp = Date.now();
      this.saveToStorage();
      this.notifyListeners();
      this.startTimer();
    }
  }

  getAllValues() {
    return { ...this.data };
  }

  getRemainingTime(): number {
    const timeElapsed = Date.now() - this.data.timestamp;
    return Math.max(0, SESSION_DURATION - timeElapsed);
  }
}

export const sessionManager = SessionManager.getInstance();