"use client"

import BottomNav from "@/components/BottomNav"

export default function AnalyticsPage() {
  // Mock data - Will be replaced with real analytics from Supabase
  const stats = {
    totalItems: 42,
    totalWears: 156,
    mostWornPercentage: 22,
    averageCostPerWear: 2.5,
    co2Saved: 145,
  }

  return (
    <>
      <div className="px-6 pt-12 pb-24">
        <div className="mb-6">
          <h2 className="text-3xl font-light">Your Capsule Analytics</h2>
          <p className="text-sm text-gray-dark mt-1">Insights into your wardrobe usage</p>
        </div>

        {/* Stat Cards Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="card text-center">
            <div className="text-4xl font-light text-sage mb-1">{stats.totalItems}</div>
            <div className="text-xs text-gray-dark">Total Items</div>
          </div>
          <div className="card text-center">
            <div className="text-4xl font-light text-sage mb-1">{stats.totalWears}</div>
            <div className="text-xs text-gray-dark">Total Wears</div>
          </div>
        </div>

        {/* Main Stat Card */}
        <div className="bg-gradient-to-br from-sage-light to-sage rounded-xl p-12 text-center text-white shadow-lg mb-6">
          <div className="text-6xl font-light mb-2">{stats.mostWornPercentage}%</div>
          <div className="text-sm opacity-90">of your wardrobe is worn regularly</div>
        </div>

        {/* Usage Distribution */}
        <div className="card mb-6">
          <h4 className="text-xl font-regular mb-4">Usage Distribution</h4>
          
          {[
            { label: "Worn regularly", percent: 22, color: "bg-sage" },
            { label: "Occasionally worn", percent: 35, color: "bg-sage-light" },
            { label: "Rarely worn", percent: 43, color: "bg-gray-medium" },
          ].map((item) => (
            <div key={item.label} className="mb-4 last:mb-0">
              <div className="flex justify-between text-sm mb-1">
                <span>{item.label}</span>
                <span className="font-medium">{item.percent}%</span>
              </div>
              <div className="w-full h-2 bg-gray-light rounded-full overflow-hidden">
                <div
                  className={`h-full ${item.color} rounded-full transition-all duration-500`}
                  style={{ width: `${item.percent}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Underused Items */}
        <div className="mb-6">
          <h4 className="text-xl font-regular mb-2">Items you rarely wear</h4>
          <p className="text-sm text-gray-dark mb-4">Last 60 days</p>
          
          <div className="flex gap-4 overflow-x-auto pb-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="min-w-[140px] bg-off-white border border-gray-light rounded-lg p-4">
                <div className="aspect-square bg-beige rounded-md mb-2"></div>
                <p className="text-xs text-gray-dark">Item {i + 1}</p>
                <p className="text-xs text-yellow-600">{i} wears</p>
              </div>
            ))}
          </div>
        </div>

        <button className="btn btn-primary w-full">
          Declutter suggestions
        </button>
      </div>
      
      <BottomNav />
    </>
  );
}
