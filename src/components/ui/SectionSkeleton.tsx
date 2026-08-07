import React from 'react'

export const SectionSkeleton: React.FC = () => {
  return (
    <div className="py-20 px-4 md:px-6 max-w-[1280px] mx-auto w-full animate-pulse">
      <div className="h-8 w-64 bg-[#1e1f26] border border-[#3a494b]/40 mb-4" />
      <div className="h-4 w-96 bg-[#12131a] border border-[#3a494b]/30 mb-10" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-64 bg-[#12131a]/60 border border-[#3a494b]/40 p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-4 w-1/3 bg-[#1e1f26]" />
              <div className="h-6 w-3/4 bg-[#1e1f26]" />
              <div className="h-12 w-full bg-[#1e1f26]/50" />
            </div>
            <div className="h-4 w-1/2 bg-[#1e1f26]" />
          </div>
        ))}
      </div>
    </div>
  )
}