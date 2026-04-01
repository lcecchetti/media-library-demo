import { isValid, parse } from "date-fns"
import type { MediaItem, ProcessedMediaItem } from "@/types/search"

const STOP_WORDS = new Set([
  "and",
  "the",
  "for",
  "mit",
  "und",
  "der",
  "die",
  "das",
  "inside",
  "right",
  "hoch",
  "ganz",
])

export const processText = (value: string) => 
  value
    // remove restrictions as they are handled separately
    .replace(/PUBLICATIONxINx[A-Zx]+xONLY/gi, " ")
    .toLowerCase()
    // remove unusual punctuation
    .replace(/[^\p{L}\p{N}\s/.-]+/gu, " ")
    // remove unnecessary spaces
    .replace(/\s+/g, " ")
    .trim()

const processRestrictions = (suchtext: string): string[] => {
  const match = suchtext.match(/PUBLICATIONxINx([A-Zx]+)xONLY/i)

  if (!match) {
    return []
  }

  return Array.from(
    new Set(
      match[1]
        .split("x")
        .map((part) => part.trim().toUpperCase())
        .filter(Boolean),
    ),
  )
}

export const processDate = (rawDate: string): string | null => {
  const parsed = parse(rawDate, "dd.MM.yyyy", new Date())
  return isValid(parsed) ? parsed.toISOString().slice(0, 10) : null
}

export const preprocessItem = (item: MediaItem): ProcessedMediaItem =>  {
  const processedSuchtext = processText(item.suchtext)
  const processedFotografen = processText(item.fotografen)
  const processedDate = processDate(item.datum)
  const restrictions = processRestrictions(item.suchtext)
  const searchText = `${processedSuchtext} ${processedFotografen} ${item.bildnummer.toLowerCase()}`.trim()

  const tokens = Array.from(
    new Set(
      searchText
        .split(" ")
        .map((token) => token.trim())
        // remove too short tokens or stop words
        .filter((token) => token.length > 1 && !STOP_WORDS.has(token)),
    ),
  )

  return {
    ...item,
    processedSuchtext,
    processedFotografen,
    processedDate,
    searchText,
    restrictions,
    tokens,
  }
}

export const preprocessData = (items: MediaItem[]): ProcessedMediaItem[] => 
  items.map((item) => preprocessItem(item))
