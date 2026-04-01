"use client"

import { keepPreviousData, useQuery } from "@tanstack/react-query"

import type { SearchFormValues, SearchResponse } from "@/types/search"

const fetchSearchResults = async (values: SearchFormValues, page: number): Promise<SearchResponse> => {
  const params = new URLSearchParams()

  if (values.q.trim()) {
    params.set("q", values.q.trim())
  }

  if (values.credit) {
    params.set("credit", values.credit)
  }

  if (values.from) {
    params.set("from", values.from)
  }

  if (values.to) {
    params.set("to", values.to)
  }

  if (values.restrictions.length) {
    params.set("restrictions", values.restrictions.join(","))
  }

  params.set("sort", values.sort)
  params.set("page", String(page))

  const response = await fetch(`/api/search?${params.toString()}`)

  if (!response.ok) {
    throw new Error("Could not load search results.")
  }

  return response.json()
}

export const useMediaSearch = (values: SearchFormValues, page: number) => {
  return useQuery({
    queryKey: ["media-search", values, page],
    queryFn: () => fetchSearchResults(values, page),
    placeholderData: keepPreviousData,
  })
}
