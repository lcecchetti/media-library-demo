import type { MediaItem, ProcessedMediaItem, SearchAvailableFilters } from "@/types/search"

import { generateMediaItems } from "./data"
import { preprocessData } from "./preprocess"

type MediaLibraryData = {
  items: MediaItem[]
  processedItems: ProcessedMediaItem[]
  filters: SearchAvailableFilters
}

// cache preprocessed data in memory
let cachedData: MediaLibraryData | null = null

// prepare filter list for front consumption
const prepareFilters = (processedItems: ProcessedMediaItem[]): SearchAvailableFilters => (
  {
    credits: Array.from(new Set(processedItems.map((item) => item.fotografen))).sort(),
    restrictions: Array.from(
      new Set(processedItems.flatMap((item) => item.restrictions)),
    ).sort(),
  }
)

// retrieved media data, preprocess it and caches it
export const getMediaLibraryData = (): MediaLibraryData => {
  if (cachedData) {
    return cachedData
  }

  const items = generateMediaItems()
  const processedItems = preprocessData(items)

  cachedData = {
    items,
    processedItems,
    filters: prepareFilters(processedItems),
  }

  return cachedData
}
