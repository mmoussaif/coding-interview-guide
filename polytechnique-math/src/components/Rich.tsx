import katex from 'katex'
import { Fragment, useMemo, type ReactNode } from 'react'

function renderTex(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex, { displayMode, throwOnError: false, strict: false })
}

export function Tex({ children, display = false }: { children: string; display?: boolean }) {
  const html = useMemo(() => renderTex(children, display), [children, display])
  return display ? (
    <div className="math-display" dangerouslySetInnerHTML={{ __html: html }} />
  ) : (
    <span dangerouslySetInnerHTML={{ __html: html }} />
  )
}

const TOKEN = /(\$\$[\s\S]+?\$\$|\$[^$]+?\$|\*\*[^*]+?\*\*)/g

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text.split(TOKEN).map((part, i) => {
    const key = `${keyPrefix}-${i}`
    if (!part) return null
    if (part.startsWith('$$')) return <Tex key={key} display>{part.slice(2, -2)}</Tex>
    if (part.startsWith('$') && part.endsWith('$') && part.length > 1) return <Tex key={key}>{part.slice(1, -1)}</Tex>
    if (part.startsWith('**')) return <strong key={key}>{part.slice(2, -2)}</strong>
    return <Fragment key={key}>{part}</Fragment>
  })
}

/**
 * Renders authored content: paragraphs separated by blank lines, "- " bullet lists,
 * inline math $...$, display math $$...$$ and **bold**.
 */
export function Rich({ text, className = '' }: { text: string; className?: string }) {
  const blocks = useMemo(() => text.trim().split(/\n\s*\n/), [text])
  return (
    <div className={`rich ${className}`}>
      {blocks.map((block, bi) => {
        const lines = block.split('\n')
        if (lines.every((l) => l.trim().startsWith('- '))) {
          return (
            <ul key={bi}>
              {lines.map((l, li) => (
                <li key={li}>{renderInline(l.trim().slice(2), `${bi}-${li}`)}</li>
              ))}
            </ul>
          )
        }
        return <div key={bi} className="rich-p">{renderInline(block, String(bi))}</div>
      })}
    </div>
  )
}
