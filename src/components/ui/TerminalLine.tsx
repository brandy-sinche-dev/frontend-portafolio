import React from 'react'

interface TerminalLineProps {
  prefix?: string
  text: string
  color?: string
}

export const TerminalLine: React.FC<TerminalLineProps> = ({
  prefix = '>',
  text,
  color = 'text-[#e1fdff]',
}) => {
  return (
    <div className="font-mono text-xs md:text-sm flex items-start gap-2 leading-relaxed">
      <span className="text-[#00f2ff] font-bold select-none">{prefix}</span>
      <span className={color}>{text}</span>
    </div>
  )
}