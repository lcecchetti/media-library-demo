import type { SearchSortDirection } from "@/lib/validation"

export type SearchFormValues = {
  q: string
  credit: string
  from: string
  to: string
  sort: SearchSortDirection
  restrictions: string[]
}

export type MediaItem = {
  bildnummer: string
  suchtext: string
  fotografen: string
  datum: string
  hoehe: string
  breite: string
}

export type SearchItem = MediaItem & {
  restrictions: string[]
}

export type ProcessedMediaItem = SearchItem & {
  processedDate: string | null
  processedSuchtext: string
  processedFotografen: string
  searchText: string
  tokens: string[]
}

export type SearchRequestFilters = {
  credit?: string
  from?: string
  to?: string
  restrictions?: string[]
}

export type SearchAvailableFilters = {
  credits: string[]
  restrictions: string[]
}

export type SearchTopKeyword = {
  keyword: string
  count: number
}

export type SearchAnalytics = {
  searchCount: number
  averageResponseTime: number
  lastResponseTime: number
  topKeywords: SearchTopKeyword[]
}

export type SearchResult = {
  items: ProcessedMediaItem[]
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export type SearchResponse = {
  items: SearchItem[]
  page: number
  pageSize: number
  total: number
  totalPages: number
  datasetSize: number
  filters: SearchAvailableFilters
  analytics: SearchAnalytics
}
