import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Bell, ChevronRight, Home, Layers, CreditCard, Users, User, ArrowRight } from "lucide-react";
import LoadingSpinner from "@/components/loading-spinner";
import { sessionManager } from "@/utils/session-manager";

export default function Homepage() {
  const [, setLocation] = useLocation();
  const [balance, setBalance] = useState(sessionManager.getValue("balance") as string);
  const [todayReceived, setTodayReceived] = useState(sessionManager.getValue("todayReceived") as string);
  const [topUpBonus, setTopUpBonus] = useState(sessionManager.getValue("topUpBonus") as string);
  const [teamCommission, setTeamCommission] = useState(sessionManager.getValue("teamCommission") as string);
  const [editField, setEditField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleDoubleClick = (field: string, currentValue: string) => {
    setEditField(field);
    setEditValue(currentValue);
  };

  useEffect(() => {
    const unsubscribe = sessionManager.subscribe(() => {
      setBalance(sessionManager.getValue("balance") as string);
      setTodayReceived(sessionManager.getValue("todayReceived") as string);
      setTopUpBonus(sessionManager.getValue("topUpBonus") as string);
      setTeamCommission(sessionManager.getValue("teamCommission") as string);
    });

    return unsubscribe;
  }, []);

  const handleSave = () => {
    if (!editField) return;
    
    if (editField === "balance") {
      setBalance(editValue);
      sessionManager.setValue("balance", editValue);
    } else if (editField === "todayReceived") {
      setTodayReceived(editValue);
      sessionManager.setValue("todayReceived", editValue);
    } else if (editField === "topUpBonus") {
      setTopUpBonus(editValue);
      sessionManager.setValue("topUpBonus", editValue);
    } else if (editField === "teamCommission") {
      setTeamCommission(editValue);
      sessionManager.setValue("teamCommission", editValue);
    }
    
    setEditField(null);
    setEditValue("");
  };

  const handleCancel = () => {
    setEditField(null);
    setEditValue("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  const handleNavigateToProfile = () => {
    setIsLoading(true);
    setTimeout(() => {
      setLocation("/me");
    }, 800);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-primary" data-testid="app-title">
          EmPay
        </h1>
        <button className="p-2" data-testid="notification-bell">
          <Bell className="w-6 h-6 text-primary" />
        </button>
      </div>

      <div className="px-4 pb-20">
        {/* Recharge Rewards Banner */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-2xl p-6 mb-6 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-orange-400 text-lg font-bold mb-2">Recharge rewards</h2>
            <p className="text-white text-sm mb-1">First deposit 99Token</p>
            <p className="text-white text-sm mb-4">Deposit more and get more back</p>
            <button className="flex items-center text-white text-sm font-medium">
              Earn now <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
          <div className="absolute right-4 top-4">
            <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center">
              <div className="w-12 h-12 bg-yellow-300 rounded-full"></div>
            </div>
          </div>
          <div className="flex justify-center mt-4 space-x-2">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>

        {/* Ratio Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4">
            <h3 className="text-primary font-semibold mb-2">USDT Ratio</h3>
            <p className="text-primary text-lg font-bold">1 USDT ≈ 97.51 INR</p>
            <p className="text-primary text-sm">Bonus ratio: 2%</p>
          </div>
          <div className="bg-white rounded-xl p-4">
            <h3 className="text-primary font-semibold mb-2">INR Bonus Ratio</h3>
            <p className="text-primary text-3xl font-bold">4%</p>
          </div>
        </div>

        {/* UPI Binding */}
        <div className="mb-6">
          <p className="text-primary mb-4">You're not bound to UPI</p>
          <button className="w-full bg-primary text-white py-3 rounded-xl font-semibold text-base">
            Bind UPI Now
          </button>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-primary font-semibold text-sm">Balance</p>
              <p 
                className="text-xl font-bold cursor-pointer hover:bg-gray-100 px-1 rounded"
                onDoubleClick={() => handleDoubleClick("balance", balance)}
                data-testid="editable-balance"
              >
                {balance}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-primary font-semibold text-sm">Today Received</p>
              <p 
                className="text-xl font-bold cursor-pointer hover:bg-gray-100 px-1 rounded"
                onDoubleClick={() => handleDoubleClick("todayReceived", todayReceived)}
                data-testid="editable-today-received"
              >
                {todayReceived}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-primary font-semibold text-sm">Top up Bonus</p>
              <p 
                className="text-xl font-bold cursor-pointer hover:bg-gray-100 px-1 rounded"
                onDoubleClick={() => handleDoubleClick("topUpBonus", topUpBonus)}
                data-testid="editable-top-up-bonus"
              >
                {topUpBonus}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-primary font-semibold text-sm">Team Commission</p>
              <p 
                className="text-xl font-bold cursor-pointer hover:bg-gray-100 px-1 rounded"
                onDoubleClick={() => handleDoubleClick("teamCommission", teamCommission)}
                data-testid="editable-team-commission"
              >
                {teamCommission}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* Tutorial Section */}
        <div>
          <h3 className="text-primary text-lg font-bold mb-4">Tutorial</h3>
          <div className="bg-white rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-500 rounded-lg mr-4 flex items-center justify-center">
                  <div className="w-8 h-8 bg-primary rounded-full"></div>
                </div>
                <p className="text-primary font-semibold">How to link to FreeCharge?</p>
              </div>
            </div>
          </div>
          <button className="flex items-center text-primary font-semibold">
            Watch video <ChevronRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-between items-center">
          <button className="flex flex-col items-center py-2 px-4">
            <Home className="w-6 h-6 text-primary mb-1" />
            <span className="text-xs text-primary font-semibold">Home</span>
          </button>
          <button className="flex flex-col items-center py-2 px-4">
            <Layers className="w-6 h-6 text-gray-400 mb-1" />
            <span className="text-xs text-gray-400">Deposit</span>
          </button>
          <button className="flex flex-col items-center py-2 px-4">
            <CreditCard className="w-6 h-6 text-gray-400 mb-1" />
            <span className="text-xs text-gray-400">UPI</span>
          </button>
          <button className="flex flex-col items-center py-2 px-4">
            <Users className="w-6 h-6 text-gray-400 mb-1" />
            <span className="text-xs text-gray-400">Team</span>
          </button>
          <button 
            onClick={handleNavigateToProfile}
            className="flex flex-col items-center py-2 px-4"
          >
            <User className="w-6 h-6 text-gray-400 mb-1" />
            <span className="text-xs text-gray-400">Me</span>
          </button>
        </div>
      </div>

      {/* Edit Dialog */}
      {editField && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
          onClick={(e) => e.target === e.currentTarget && handleCancel()}
          data-testid="edit-overlay"
        >
          <div className="bg-white rounded-xl p-5 mx-5 w-full max-w-sm">
            <h3 className="text-lg font-medium mb-4" data-testid="text-edit-title">
              Edit {editField === "balance" ? "Balance" : editField === "todayReceived" ? "Today Received" : editField === "topUpBonus" ? "Top up Bonus" : "Team Commission"}
            </h3>
            
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={handleKeyPress}
              className="w-full p-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              autoFocus
              data-testid="input-edit-value"
            />
            
            <div className="flex space-x-3 mt-4">
              <button
                onClick={handleSave}
                className="flex-1 bg-primary text-white py-3 rounded-lg font-medium"
                data-testid="button-save"
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-medium"
                data-testid="button-cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}