import { Link } from "wouter";
import { ArrowLeft, Wifi, Battery, Signal } from "lucide-react";

export default function Homepage() {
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
        {/* Homepage Image */}
        <div className="flex-1 flex items-center justify-center p-4">
          <img 
            src="https://i.ibb.co/vxmvcQHV/banner-new-e1aff2b1.png" 
            alt="Homepage Banner" 
            className="w-full max-w-md h-auto object-contain"
            data-testid="homepage-banner"
          />
        </div>

        {/* Bottom Navigation */}
        <div className="bg-white border-t border-gray-200 px-4 py-3">
          <div className="flex justify-center space-x-8">
            <Link href="/me">
              <button 
                className="flex flex-col items-center space-y-1 px-4 py-2"
                data-testid="button-me"
              >
                <div className="w-6 h-6 bg-primary rounded-full"></div>
                <span className="text-xs text-primary font-medium">Me</span>
              </button>
            </Link>
            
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
    </div>
  );
}