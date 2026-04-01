import { SearchAnalytics } from "@/types/search"

const keywordCounts = new Map<string, number>()

let searchCount = 0
let totalResponseTime = 0
let lastResponseTime = 0

export const trackSearch = (query = '', duration: number) =>  {
  searchCount++;
  totalResponseTime += duration
  lastResponseTime = duration

  // clean up query
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) {
    return
  }

  // update keyword counts
  const tokens = normalizedQuery.split(' ').filter((token) => token.length > 1)
  for (const keyword of tokens) {
    keywordCounts.set(keyword, (keywordCounts.get(keyword) ?? 0) + 1)
  }
}

export const getAnalytics = (): SearchAnalytics => {
  // prepare keywords
  const topKeywords = [...keywordCounts.entries()]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 5)
    .map(([keyword, count]) => ({ keyword, count }))

  return {
    searchCount,
    averageResponseTime:
      searchCount === 0 ? 0 : Number((totalResponseTime / searchCount).toFixed(1)),
    lastResponseTime,
    topKeywords,
  }
}
