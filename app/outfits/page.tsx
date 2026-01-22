"use client"

import { useState } from 'react'
import BottomNav from "@/components/BottomNav"
import { EmptyOutfits } from "@/components/EmptyState"

export default function OutfitsPage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [hasOutfit, setHasOutfit] = useState(true) // Set to false to show empty state

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
    }, 2000)
  }

  if (!hasOutfit) {
    return (
      <>
        <div className="px-6 pt-12 pb-24">
          <EmptyOutfits onCreate={() => setHasOutfit(true)} />
        </div>
        <BottomNav />
      </>
    )
  }

  return (
    <>
      <div className="px-6 pt-12 pb-24">
        <div className="mb-6">
          <h2 className="text-3xl font-light mb-2">Today's Outfit Suggestion</h2>
          <p className="text-sm text-gray-dark">Based on your style and weather</p>
        </div>

        {/* Outfit Display */}
        <div className="grid grid-cols-2 gap-6 mb-8 max-w-sm mx-auto">
          {[1, 2].map((i) => (
            <div key={i} className="card p-8">
              <div className="aspect-square bg-beige rounded-md mb-4"></div>
              <p className="text-sm text-center text-gray-dark">Item {i}</p>
            </div>
          ))}
        </div>

        {/* Generate Button */}
        <div className="flex justify-center mb-8">
          <button className="btn btn-secondary">
            <span className="mr-2">↻</span>
            Generate another look
          </button>
        </div>

        {/* Style Notes */}
        <div className="bg-off-white border border-gray-light rounded-lg p-6">
          <h4 className="text-sm font-medium mb-2">Style Notes</h4>
          <p className="text-sm text-gray-dark leading-relaxed">
            This classic combination works for both casual and semi-formal occasions. 
            The neutral tones create a timeless, elegant look.
          </p>
        </div>
      </div>
      
      <BottomNav />
    </>
  );
}
