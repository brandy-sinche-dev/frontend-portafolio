import React from 'react'

export const HolographicRings: React.FC = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="w-[300px] h-[300px] lg:w-[420px] lg:h-[420px] border border-[#00f2ff]/20 rounded-full animate-[spin_20s_linear_infinite]" />
      <div className="absolute w-[260px] h-[260px] lg:w-[360px] lg:h-[360px] border border-[#b600f8]/20 rounded-full animate-[spin_12s_linear_infinite_reverse]" />
    </div>
  )
}