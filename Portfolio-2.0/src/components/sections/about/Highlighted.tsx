import type { StoryLine } from '../../../data/profile'

interface HighlightedProps {
  line: StoryLine
  className: string
}

/** Renders a story line with its `highlight` phrase wrapped in a styled span. */
export function Highlighted({ line, className }: HighlightedProps) {
  const at = line.highlight ? line.text.indexOf(line.highlight) : -1
  if (!line.highlight || at === -1) return <>{line.text}</>
  const end = at + line.highlight.length
  return (
    <>
      {line.text.slice(0, at)}
      <span className={className}>{line.highlight}</span>
      {line.text.slice(end)}
    </>
  )
}
