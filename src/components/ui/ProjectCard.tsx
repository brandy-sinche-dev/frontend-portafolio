import React from 'react'
import { ExternalLink, GitBranch } from 'lucide-react'
import { TechTag } from './TechTag'
import { StatusBadge } from './StatusBadge'

interface ProjectCardProps {
  title: string
  description: string
  image: string
  status: 'completed' | 'in_development' | 'archived'
  tags: string[]
  githubUrl?: string
  liveUrl?: string
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  image,
  status,
  tags,
  githubUrl,
  liveUrl,
}) => {
  return (
    <div className="bg-[#12131a]/90 border border-[#3a494b]/40 rounded-none overflow-hidden group hover:border-[#00f2ff]/60 transition-all duration-300">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale hover:grayscale-0"
        />
        <div className="absolute top-2 right-2">
          <StatusBadge status={status} />
        </div>
      </div>

      <div className="p-5 space-y-4">
        <h3 className="text-xl font-bold text-[#e1fdff] font-['Orbitron'] group-hover:text-[#00f2ff] transition-colors">
          {title}
        </h3>
        <p className="text-xs text-[#b9cacb] leading-relaxed line-clamp-3">{description}</p>

        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <TechTag key={tag} label={tag} variant="cyan" />
          ))}
        </div>

        <div className="flex gap-4 pt-2 border-t border-[#3a494b]/20">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#b9cacb] hover:text-[#00f2ff] text-xs font-mono flex items-center gap-1 transition-colors"
            >
              <GitBranch className="w-4 h-4" /> REPO
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#b9cacb] hover:text-[#00f2ff] text-xs font-mono flex items-center gap-1 transition-colors"
            >
              <ExternalLink className="w-4 h-4" /> LIVE_DEMO
            </a>
          )}
        </div>
      </div>
    </div>
  )
}