import { useState } from "react";
import { Link } from "wouter";
import { Bell, ChevronRight, Home, Layers, CreditCard, Users, User, ArrowRight } from "lucide-react";

export default function Homepage() {
  const [balance, setBalance] = useState("0.00");
  const [todayReceived, setTodayReceived] = useState("0.00");
  const [topUpBonus, setTopUpBonus] = useState("0.00");
  const [teamCommission, setTeamCommission] = useState("0.00");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary" data-testid="app-title">
          ShowPay
        </h1>
        <button className="p-2" data-testid="notification-bell">
          <Bell className="w-6 h-6 text-primary" />
        </button>
      </div>

      <div className="px-4 pb-20">
        {/* Recharge Rewards Banner */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-2xl p-6 mb-6 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-orange-400 text-2xl font-bold mb-2">Recharge rewards</h2>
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
            <p className="text-primary text-xl font-bold">1 USDT ≈ 97.51 INR</p>
            <p className="text-primary text-sm">Bonus ratio: 2%</p>
          </div>
          <div className="bg-white rounded-xl p-4">
            <h3 className="text-primary font-semibold mb-2">INR Bonus Ratio</h3>
            <p className="text-primary text-4xl font-bold">4%</p>
          </div>
        </div>

        {/* UPI Binding */}
        <div className="mb-6">
          <p className="text-primary mb-4">You're not bound to UPI</p>
          <button className="w-full bg-primary text-white py-4 rounded-xl font-semibold text-lg">
            Bind UPI Now
          </button>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-primary font-semibold">Balance</p>
              <p className="text-2xl font-bold">{balance}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-primary font-semibold">Today Received</p>
              <p className="text-2xl font-bold">{todayReceived}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-primary font-semibold">Top up Bonus</p>
              <p className="text-2xl font-bold">{topUpBonus}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-primary font-semibold">Team Commission</p>
              <p className="text-2xl font-bold">{teamCommission}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* Tutorial Section */}
        <div>
          <h3 className="text-primary text-xl font-bold mb-4">Tutorial</h3>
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
          <Link href="/me">
            <button className="flex flex-col items-center py-2 px-4">
              <User className="w-6 h-6 text-gray-400 mb-1" />
              <span className="text-xs text-gray-400">Me</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}