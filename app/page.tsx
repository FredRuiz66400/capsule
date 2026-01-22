import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6 animate-fade-in">
      <div className="mb-12">
        <div className="w-[280px] h-[280px] mx-auto mb-8 bg-beige rounded-xl flex items-center justify-center">
          {/* Placeholder for wardrobe illustration */}
          <svg className="w-48 h-48 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
      </div>
      
      <h1 className="text-4xl font-light mb-4 tracking-tight">
        Welcome to Capsule
      </h1>
      
      <p className="text-gray-dark max-w-[320px] mx-auto mb-12 leading-relaxed">
        The sustainable way to wear better with less.
      </p>
      
      <Link 
        href="/scan" 
        className="btn btn-primary w-full max-w-sm text-lg py-5"
      >
        Scan your first items
      </Link>
      
      <Link 
        href="/inventory" 
        className="btn btn-ghost mt-4"
      >
        Skip for now
      </Link>
    </div>
  );
}
