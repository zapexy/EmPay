import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { User, ChevronDown, ChevronRight, Home, Layers, CreditCard, Users, RotateCcw, Coins, Banknote, Globe, MessageSquare, LogOut } from "lucide-react";
import LoadingSpinner from "@/components/loading-spinner";
import { sessionManager } from "@/utils/session-manager";

export default function MePage() {
  const [, setLocation] = useLocation();
  const [userId, setUserId] = useState(sessionManager.getValue("userId") as string);
  const [quota, setQuota] = useState(sessionManager.getValue("quota") as string);
  const [editField, setEditField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleDoubleClick = (field: string, currentValue: string) => {
    setEditField(field);
    setEditValue(currentValue);
  };

  useEffect(() => {
    const unsubscribe = sessionManager.subscribe(() => {
      setUserId(sessionManager.getValue("userId") as string);
      setQuota(sessionManager.getValue("quota") as string);
    });

    return unsubscribe;
  }, []);

  const handleSave = () => {
    if (!editField) return;
    
    if (editField === "userId") {
      setUserId(editValue);
      sessionManager.setValue("userId", editValue);
    } else if (editField === "quota") {
      setQuota(editValue);
      sessionManager.setValue("quota", editValue);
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

  const handleNavigateToTokenHistory = () => {
    setIsLoading(true);
    setTimeout(() => {
      setLocation("/token-history");
    }, 800);
  };

  const handleNavigateToHome = () => {
    setIsLoading(true);
    setTimeout(() => {
      setLocation("/");
    }, 800);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <User className="w-6 h-6 text-primary mr-3" />
          <button className="flex items-center text-primary font-semibold">
            Edit profile <ChevronDown className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>

      <div className="px-4 pb-20">
        {/* User ID */}
        <div className="mb-6">
          <p className="text-primary text-sm">
            ID: <span 
              className="cursor-pointer hover:bg-gray-100 px-1 rounded"
              onDoubleClick={() => handleDoubleClick("userId", userId)}
              data-testid="editable-user-id"
            >
              {userId}
            </span>
          </p>
        </div>

        {/* Quota Section */}
        <div className="bg-white rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-primary rounded-full mr-3 flex items-center justify-center">
                <span className="text-white text-sm">⚡</span>
              </div>
              <span className="text-gray-600">Quota</span>
            </div>
            <button className="bg-primary text-white px-6 py-2 rounded-full font-medium">
              Top up
            </button>
          </div>
          <div className="mt-4">
            <span 
              className="text-3xl font-bold text-primary cursor-pointer hover:bg-gray-100 px-1 rounded"
              onDoubleClick={() => handleDoubleClick("quota", quota)}
              data-testid="editable-quota"
            >
              {quota}
            </span>
            <span className="text-base text-gray-600 ml-2">INR</span>
          </div>
          <p className="text-primary text-sm mt-2">Reward ratio 2%</p>
        </div>

        {/* Invite Banner */}
        <div className="bg-gradient-to-r from-gray-900 to-purple-900 rounded-2xl p-6 mb-6 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-white text-lg font-bold mb-1">Invite user <span className="text-purple-400">rewards</span></h3>
            <p className="text-gray-300 text-sm">Earn team commissions</p>
          </div>
          <div className="absolute right-4 top-4">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white text-lg font-bold">$</span>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4">
            <button className="flex items-center justify-between w-full">
              <div className="flex items-center">
                <RotateCcw className="w-5 h-5 text-primary mr-4" />
                <span className="text-primary font-medium">Recharge History</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div className="bg-white rounded-xl p-4">
            <button 
              onClick={handleNavigateToTokenHistory}
              className="flex items-center justify-between w-full"
            >
              <div className="flex items-center">
                <Coins className="w-5 h-5 text-primary mr-4" />
                <span className="text-primary font-medium">Token History</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div className="bg-white rounded-xl p-4">
            <button className="flex items-center justify-between w-full">
              <div className="flex items-center">
                <CreditCard className="w-5 h-5 text-primary mr-4" />
                <span className="text-primary font-medium">Bank Card</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div className="bg-white rounded-xl p-4">
            <button className="flex items-center justify-between w-full">
              <div className="flex items-center">
                <Globe className="w-5 h-5 text-primary mr-4" />
                <span className="text-primary font-medium">Languages</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-600 mr-2">English</span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </button>
          </div>

          <div className="bg-white rounded-xl p-4">
            <button className="flex items-center justify-between w-full">
              <div className="flex items-center">
                <MessageSquare className="w-5 h-5 text-primary mr-4" />
                <span className="text-primary font-medium">Contact Us</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div className="bg-white rounded-xl p-4">
            <button className="flex items-center w-full">
              <LogOut className="w-5 h-5 text-primary mr-4" />
              <span className="text-primary font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Support Chat Button */}
      <div className="fixed bottom-24 right-4">
        <button className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg">
          <MessageSquare className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-between items-center">
          <button 
            onClick={handleNavigateToHome}
            className="flex flex-col items-center py-2 px-4"
          >
            <Home className="w-6 h-6 text-gray-400 mb-1" />
            <span className="text-xs text-gray-400">Home</span>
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
          <button className="flex flex-col items-center py-2 px-4">
            <User className="w-6 h-6 text-primary mb-1" />
            <span className="text-xs text-primary font-semibold">Me</span>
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
              Edit {editField === "userId" ? "User ID" : "Quota"}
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