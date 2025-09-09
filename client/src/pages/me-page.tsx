import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Wifi, Battery, Signal } from "lucide-react";

export default function MePage() {
  const [editField, setEditField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [balanceValue, setBalanceValue] = useState("0.00");
  const [userIdValue, setUserIdValue] = useState("id- 10018584");

  const handleDoubleClick = (field: string, currentValue: string) => {
    setEditField(field);
    setEditValue(currentValue);
  };

  const handleSave = () => {
    if (!editField) return;
    
    if (editField === "balance") {
      setBalanceValue(editValue);
    } else if (editField === "userId") {
      setUserIdValue(editValue);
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

  return (
    <div className="min-h-screen bg-white text-black overflow-hidden">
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

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Me Page Image */}
        <div className="flex-1 flex items-center justify-center p-4 relative">
          <img 
            src="https://i.ibb.co/cSsh2Pxc/invite-693f1aa3.png" 
            alt="Me Page Banner" 
            className="w-full max-w-md h-auto object-contain"
            data-testid="me-banner"
          />
          
          {/* Editable overlays positioned over the image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full max-w-md">
              {/* Balance field overlay - positioned where [0.00] appears in image */}
              <div 
                className="absolute top-[45%] left-[50%] transform -translate-x-1/2 cursor-pointer bg-black/10 hover:bg-black/20 rounded px-2 py-1 transition-colors"
                onDoubleClick={() => handleDoubleClick("balance", balanceValue)}
                data-testid="editable-balance"
              >
                <span className="text-white font-bold text-lg">
                  [{balanceValue}]
                </span>
              </div>
              
              {/* User ID field overlay - positioned where [id- 10018584] appears in image */}
              <div 
                className="absolute top-[60%] left-[50%] transform -translate-x-1/2 cursor-pointer bg-black/10 hover:bg-black/20 rounded px-2 py-1 transition-colors"
                onDoubleClick={() => handleDoubleClick("userId", userIdValue)}
                data-testid="editable-user-id"
              >
                <span className="text-white font-medium">
                  [{userIdValue}]
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="bg-white border-t border-gray-200 px-4 py-3">
          <div className="flex justify-center space-x-8">
            <Link href="/">
              <button 
                className="flex flex-col items-center space-y-1 px-4 py-2"
                data-testid="button-home"
              >
                <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
                <span className="text-xs text-gray-600">Home</span>
              </button>
            </Link>
            
            <button className="flex flex-col items-center space-y-1 px-4 py-2">
              <div className="w-6 h-6 bg-primary rounded-full"></div>
              <span className="text-xs text-primary font-medium">Me</span>
            </button>
            
            <Link href="/token-history">
              <button 
                className="flex flex-col items-center space-y-1 px-4 py-2"
                data-testid="button-token-history"
              >
                <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
                <span className="text-xs text-gray-600">Token History</span>
              </button>
            </Link>
          </div>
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
              Edit {editField === "balance" ? "Balance" : "User ID"}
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