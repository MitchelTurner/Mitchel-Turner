import type { ReactNode } from 'react'
import type { Block, Inline } from '../reading/parse'

function externalLink(href: string): boolean {
  return href.startsWith('http:') || href.startsWith('https:')
}

function renderInlines(nodes: Inline[], keyPrefix: string): ReactNode[] {
  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${index}`
    if (node.type === 'text') return <span key={key}>{node.text}</span>
    if (node.type === 'em') return <em key={key}>{renderInlines(node.children, key)}</em>
    if (node.type === 'strong') return <strong key={key}>{renderInlines(node.children, key)}</strong>
    const outside = externalLink(node.href)
    return (
      <a
        key={key}
        href={node.href}
        {...(outside ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {renderInlines(node.children, key)}
      </a>
    )
  })
}

function BlockView({ block, index }: { block: Block; index: number }) {
  const key = `b${index}`
  switch (block.type) {
    case 'p':
      return <p>{renderInlines(block.children, key)}</p>
    case 'h2':
      return <h2>{renderInlines(block.children, key)}</h2>
    case 'h3':
      return <h3>{renderInlines(block.children, key)}</h3>
    case 'quote':
      return <blockquote>{renderInlines(block.children, key)}</blockquote>
    case 'ul':
      return (
        <ul>
          {block.items.map((item, itemIndex) => (
            <li key={`${key}-${itemIndex}`}>{renderInlines(item, `${key}-${itemIndex}`)}</li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol>
          {block.items.map((item, itemIndex) => (
            <li key={`${key}-${itemIndex}`}>{renderInlines(item, `${key}-${itemIndex}`)}</li>
          ))}
        </ol>
      )
    case 'table':
      return (
        <div className="essay-table-wrap">
          <table>
            <thead>
              <tr>
                {block.headers.map((cell, cellIndex) => (
                  <th key={`${key}-h${cellIndex}`} scope="col">
                    {renderInlines(cell, `${key}-h${cellIndex}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={`${key}-r${rowIndex}`}>
                  {block.headers.map((_, cellIndex) => (
                    <td key={`${key}-r${rowIndex}c${cellIndex}`}>
                      {renderInlines(row[cellIndex] ?? [], `${key}-r${rowIndex}c${cellIndex}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'hr':
      return <hr />
  }
}

export default function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="essay-body">
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} index={index} />
      ))}
    </div>
  )
}
