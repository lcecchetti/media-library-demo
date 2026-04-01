import * as React from "react"

const escapeRegex = (value: string) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

const maxSnippetLength = 180

const getSnippet = (text: string, query: string) => {
  if (!query) {
    return text.length > maxSnippetLength ? `${text.slice(0, maxSnippetLength)}…` : text
  }

  const firstToken = query.split(' ')[0]?.toLowerCase()
  const matchIndex = text.toLowerCase().indexOf(firstToken)

  if (matchIndex === -1) {
    return text.length > maxSnippetLength ? `${text.slice(0, maxSnippetLength )}…` : text
  }

  const start = Math.max(0, matchIndex - maxSnippetLength / 2)
  const end = Math.min(text.length, matchIndex + maxSnippetLength / 2)

  return `${start > 0 ? "…" : ""}${text.slice(start, end)}${end < text.length ? "…" : ""}`
}

type SearchHighlightedTextProps = {
  text: string
  query: string
}

export const SearchHighlightedText = ({ text, query }: SearchHighlightedTextProps) => {
  const snippet = getSnippet(text, query.trim())
  const terms = query
    .trim()
    .split(' ')
    .map((part) => part.trim())
    .filter(Boolean)

  if (terms.length === 0) {
    return <span>{snippet}</span>
  }

  const expression = new RegExp(`(${terms.map(escapeRegex).join("|")})`, "ig")

  return (
    <span>
      {snippet.split(expression).map((part, index) => {
        const isMatch = terms.some((term) => term.toLowerCase() === part.toLowerCase())

        if (!isMatch) {
          return <React.Fragment key={`${part}-${index}`}>{part}</React.Fragment>
        }

        return (
          <mark key={`${part}-${index}`} className="rounded bg-yellow-200">
            {part}
          </mark>
        )
      })}
    </span>
  )
}
