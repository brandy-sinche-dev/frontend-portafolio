import React from 'react'

interface StatusBadgeProps {
  status: 'completed' | 'in_development' | 'archived'
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = {
    completed: {
      text: 'COMPLETED',
      styles: 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400',
    },
    in_development: {
      text: 'IN_DEVELOPMENT',
      styles: 'bg-amber-500/10 border-amber-500/40 text-amber-400',
    },
    archived: {
      text: 'ARCHIVED',
      styles: 'bg-slate-500/10 border-slate-500/40 text-slate-400',
    },
  }

  const current = config[status]

  return (
    <span
      className={`px-2 py-0.5 text-[10px] font-mono border uppercase tracking-widest font-semibold ${current.styles}`}
    >
      ● {current.text}
    </span>
  )
}