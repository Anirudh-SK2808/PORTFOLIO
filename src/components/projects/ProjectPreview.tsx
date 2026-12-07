import type { ProjectPreview as P } from '../../data/projects'
import { PipelinePreview } from './PipelinePreview'
import { previews } from './previews'

export function ProjectPreview({ preview, className = '' }: { preview: P; className?: string }) {
  if (preview.kind === 'image') {
    return (
      <div className={`grid h-full w-full place-items-center ${className}`}>
        <img
          src={preview.src}
          alt={preview.alt}
          loading="lazy"
          className={`max-h-full max-w-full object-contain ${
            preview.light
              ? 'rounded-lg opacity-[0.88] ring-1 ring-white/10 transition-opacity duration-500 group-hover:opacity-100'
              : ''
          }`}
        />
      </div>
    )
  }
  if (preview.kind === 'diagram') {
    const Diagram = previews[preview.id]
    return Diagram ? (
      <div className={`h-full w-full ${className}`}>
        <Diagram />
      </div>
    ) : null
  }
  if (preview.kind === 'pipeline') {
    return (
      <div className={`h-full w-full ${className}`} aria-label={preview.alt} role="img">
        <PipelinePreview stages={preview.stages} />
      </div>
    )
  }
  return null
}
