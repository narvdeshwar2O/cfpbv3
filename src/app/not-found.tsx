"use client";

import Link from "next/link"
import Image from "next/image"
import { Home, ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg border border-slate-200 p-12 flex flex-col items-center">
        
        {/* Emblem / Logo */}
        <div className="w-24 h-32 bg-transparent flex items-center justify-center mb-6">
           <Image src="/logo.png" alt="National Crime Records Bureau Logo" width={96} height={128} className="w-full h-full object-contain" />
        </div>

        {/* Clear, Large Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          Page Not Found
        </h1>
        
        {/* Simple, jargon-free explanation */}
        <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-lg leading-relaxed">
          We cannot find the page you are looking for. The link might be broken, or the page may have been removed.
        </p>

        {/* Large, accessible action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link 
            href="/"
            className="flex items-center justify-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-xl text-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm w-full sm:w-auto"
          >
            <Home className="w-6 h-6" />
            Go to Homepage
          </Link>
          
          <button 
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-3 bg-white text-slate-700 border-2 border-slate-300 px-8 py-4 rounded-xl text-xl font-medium hover:bg-slate-50 transition-colors w-full sm:w-auto"
          >
            <ArrowLeft className="w-6 h-6" />
            Go Back
          </button>
        </div>

        {/* Helpline / Support for seniors */}
        <div className="mt-12 pt-8 border-t border-slate-200 w-full">
          <p className="text-lg text-slate-500">
            Need help? Please contact the support desk.
          </p>
        </div>

      </div>
    </div>
  )
}
