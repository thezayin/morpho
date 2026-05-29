'use client';

import React from 'react';

export function ConvertingProgress() {
  return (
    <div className="p-12 rounded-2xl bg-[var(--sf)] border border-[var(--br2)] flex flex-col items-center justify-center text-center">
      
      <div className="relative w-16 h-16 mb-6">
        {/* Static background ring */}
        <svg className="absolute inset-0 w-full h-full text-[var(--br2)]" viewBox="0 0 50 50">
          <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="4"></circle>
        </svg>
        {/* Animated spinning ring */}
        <svg className="absolute inset-0 w-full h-full text-[var(--ac)] animate-spin" viewBox="0 0 50 50">
          <circle 
            cx="25" cy="25" r="20" 
            fill="none" stroke="currentColor" strokeWidth="4" 
            strokeLinecap="round" strokeDasharray="90 150"
          ></circle>
        </svg>
      </div>
      
      <h3 className="text-xl font-bold text-[var(--t1)] mb-2">Converting Image...</h3>
      <p className="text-[var(--t2)] text-sm">Please do not close this tab.</p>
    </div>
  );
}