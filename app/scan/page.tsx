"use client"

import { useState } from 'react'
import Link from "next/link"
import { useRouter } from 'next/navigation'
import BottomNav from "@/components/BottomNav"

export default function ScanPage() {
  const router = useRouter()
  const [isCapturing, setIsCapturing] = useState(false)
  const [capturedTags, setCapturedTags] = useState<string[]>([])

  const handleCapture = () => {
    setIsCapturing(true)
    
    // Simulate AI detection
    setTimeout(() => {
      setCapturedTags(['Top', 'White', 'Casual', 'Cotton'])
      setIsCapturing(false)
      
      // Navigate to inventory after successful capture
      setTimeout(() => {
        router.push('/inventory')
      }, 2000)
    }, 1500)
  }

  return (
    <>
      <div className="px-6 pt-8 pb-24">
        <div className="mb-6">
          <Link href="/" className="btn btn-ghost px-3 py-2">
            ← Back
          </Link>
        </div>

        <h2 className="text-3xl font-light mb-8 text-center">Scan Your Item</h2>

        {/* Camera View Placeholder */}
        <div className="relative w-full h-[70vh] bg-gradient-to-br from-beige to-gray-light rounded-xl overflow-hidden flex items-center justify-center mb-6">
          <div className={`w-4/5 h-3/5 border-3 border-dashed rounded-lg transition-all ${
            isCapturing ? 'border-success animate-pulse' : 'border-sage'
          }`}></div>
          
          <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full text-sm backdrop-blur-lg transition-all ${
            isCapturing ? 'bg-success/90 text-white' : 'bg-black/80 text-white'
          }`}>
            {isCapturing ? 'Analyzing item...' : 'Place one item in the frame'}
          </div>

          {/* Camera icon */}
          <div className="absolute top-8 right-8 text-white/60">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>

        {/* Captured tags */}
        {capturedTags.length > 0 && (
          <div className="mb-4 p-4 bg-white rounded-lg animate-slide-up">
            <p className="text-sm text-gray-dark mb-2">Auto-detected tags:</p>
            <div className="flex gap-2 flex-wrap">
              {capturedTags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-sage/10 text-sage text-sm rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <button 
          onClick={handleCapture}
          disabled={isCapturing}
          className="btn btn-primary w-full text-lg py-5 disabled:opacity-50"
        >
          {isCapturing ? 'Capturing...' : 'Capture'}
        </button>
      </div>
      
      <BottomNav />
    </>
  )
}
