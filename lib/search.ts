import type { ProcessedMediaItem, SearchRequestFilters, SearchResult } from "@/types/search"

import { processText } from "./preprocess"
import { SearchSortDirection } from "./validation"

type SearchOptions = {
  query?: string
  filters?: SearchRequestFilters
  sort?: SearchSortDirection
  page?: number
  pageSize?: number
}

const compareDates = (
  a: ProcessedMediaItem,
  b: ProcessedMediaItem,
  sort: "asc" | "desc",
) => {
  const leftDate = a.processedDate ? new Date(a.processedDate).getTime() : 0
  const rightDate = b.processedDate ? new Date(b.processedDate).getTime() : 0

  return sort === "asc" ? leftDate - rightDate : rightDate - leftDate
}

const calculateScore = (item: ProcessedMediaItem, query: string, queryTokens: string[]) => {
  if (!query) {
    return 0
  }

  let score = 0

  // exact matches in key fields are more relevant
  if (item.bildnummer.includes(query)) {
    score += 150
  }

  if (item.processedSuchtext.includes(query)) {
    score += 75
  }

  if (item.processedFotografen.includes(query)) {
    score += 50
  }

  // token matches increase relevance, but less than exact matches
  for (const token of queryTokens) {
    // exact token match
    if (item.tokens.includes(token)) {
      score += 10
      continue
    }

    // partial token match
    if (item.tokens.some((itemToken) => itemToken.startsWith(token))) {
      score += 5
    }
  }

  return score
}

const applyFilters = (item: ProcessedMediaItem, filters: SearchRequestFilters) => {
  // credit
  if (filters.credit && item.fotografen !== filters.credit) {
    return false
  }

  // date range
  if (filters.from && (!item.processedDate || item.processedDate < filters.from)) {
    return false
  }

  if (filters.to && (!item.processedDate || item.processedDate > filters.to)) {
    return false
  }

  // restrictions
  if (filters.restrictions?.length) {
    const selectedRestrictions = filters.restrictions.map((value) => value.toUpperCase())

    if (!selectedRestrictions.some((restriction) => item.restrictions.includes(restriction))) {
      return false
    }
  }

  return true
}

export const searchMediaItems = (items: ProcessedMediaItem[], {
    query = "",
    filters = {},
    sort = SearchSortDirection.DESC,
    page = 1,
    pageSize = 10,
  }: SearchOptions): SearchResult => {

  // calculate query tokens once
  const processedQuery = processText(query)
  const queryTokens = processedQuery.split(" ").filter((token) => token.length > 1)

  const rankedItems = items
    .filter((item) => applyFilters(item, filters))
    .map((item) => ({
      item,
      score: calculateScore(item, processedQuery, queryTokens),
    }))
    // get only relevant matches
    .filter((entry) => !processedQuery || entry.score > 0)
    .sort((a, b) => {
      // sort by score
      if (b.score !== a.score) {
        return b.score - a.score
      }

      // break ties by date
      return compareDates(a.item, b.item, sort)
    })

  const total = rankedItems.length
  const totalPages = total === 0 ? 0 : Math.ceil(total / pageSize)
  const p = totalPages === 0 ? 1 : Math.min(page, totalPages)
  const startIndex = (p - 1) * pageSize

  return {
    items: rankedItems.slice(startIndex, startIndex + pageSize).map(({ item }) => item),
    page: p,
    pageSize,
    total,
    totalPages,
  }
}
