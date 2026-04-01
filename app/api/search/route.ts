import { NextRequest, NextResponse } from "next/server"

import { getAnalytics, trackSearch } from "@/lib/analytics"
import { getMediaLibraryData } from "@/lib/repository"
import { searchMediaItems } from "@/lib/search"
import type { SearchItem, SearchResponse } from "@/types/search"
import z from "zod"
import { parseSearchParams } from "@/lib/validation"

export async function GET(req: NextRequest) {
  // validate params
  const { error, data } = parseSearchParams(req.nextUrl.searchParams)

  // fail
  if (error) {
    return NextResponse.json(
      {
        error: "Invalid search parameters",
        details: z.flattenError(error),
      },
      { status: 400 },
    )
  }

  // params
  const { q, credit, from, to, sort, page, pageSize, restrictions } = data

  const { processedItems, filters } = getMediaLibraryData()

  const startedAt = performance.now()

  const result = searchMediaItems(processedItems, {
    query: q,
    filters: {
      credit,
      from,
      to,
      restrictions,
    },
    sort,
    page,
    pageSize,
  })

  const duration = Number((performance.now() - startedAt).toFixed(1))

  trackSearch(q, duration)

  const items: SearchItem[] = result.items.map((item) => ({
    bildnummer: item.bildnummer,
    suchtext: item.suchtext,
    fotografen: item.fotografen,
    datum: item.datum,
    hoehe: item.hoehe,
    breite: item.breite,
    restrictions: item.restrictions,
  }))

  const response: SearchResponse = {
    ...result,
    items,
    filters,
    analytics: getAnalytics(),
    datasetSize: processedItems.length,
  }

  return NextResponse.json(response)
}
