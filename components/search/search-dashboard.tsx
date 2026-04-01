"use client"

import { useForm, useWatch } from "react-hook-form"

import { useMediaSearch } from "@/hooks/use-media-search"
import { SearchSortDirection } from "@/lib/validation"
import type { SearchFormValues } from "@/types/search"

import { SearchAnalytics } from "./search-analytics"
import { SearchFilters } from "./search-filters"
import { SearchIntro } from "./search-intro"
import { SearchResults } from "./search-results"
import { useEffect, useMemo, useState } from "react"

const defaultValues: SearchFormValues = {
  q: "",
  credit: "",
  from: "",
  to: "",
  sort: SearchSortDirection.DESC,
  restrictions: [],
}

export const SearchDashboard = () => {
  // form
  const form = useForm<SearchFormValues>({ defaultValues })
  const q = useWatch({ control: form.control, name: "q" }) ?? ""
  const credit = useWatch({ control: form.control, name: "credit" }) ?? ""
  const from = useWatch({ control: form.control, name: "from" }) ?? ""
  const to = useWatch({ control: form.control, name: "to" }) ?? ""
  const sort = useWatch({ control: form.control, name: "sort" }) ?? SearchSortDirection.DESC
  const restrictions = useWatch({ control: form.control, name: "restrictions" })
  const restrictionsKey = useMemo(
    () => JSON.stringify(restrictions?.slice().sort() ?? []),
    [restrictions],
  )

  const [page, setPage] = useState(1)

  // debounce
  const [debouncedValues, setDebouncedValues] = useState(defaultValues)
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setPage(1)
      setDebouncedValues(form.getValues())
    }, 500)

    return () => window.clearTimeout(timeout)
  }, [form, q, credit, from, to, sort, restrictionsKey])

  const { data, isLoading, isError, isFetching } = useMediaSearch(debouncedValues, page)

  const availableRestrictions = data?.filters.restrictions ?? []
  const selectedRestrictions = restrictions ?? []

  const toggleRestriction = (restriction: string) => {
    const nextValue = selectedRestrictions.includes(restriction)
      ? selectedRestrictions.filter((item) => item !== restriction)
      : [...selectedRestrictions, restriction]

    form.setValue("restrictions", nextValue, {
      shouldDirty: true,
      shouldTouch: true,
    })
  }

  const resetFilters = () => {
    form.reset(defaultValues)
    setPage(1)
    setDebouncedValues(defaultValues)
  }

  return (
    <div className="min-h-svh py-8">
      <div className="mx-auto max-w-7xl px-4 flex flex-col gap-4">
        <SearchIntro />

        <div className="flex flex-col gap-6">
          <SearchFilters
            form={form}
            availableCredits={data?.filters.credits ?? []}
            availableRestrictions={availableRestrictions}
            onToggleRestriction={toggleRestriction}
            onReset={resetFilters}
          />

          <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_340px]">
            <SearchResults
              data={data}
              isLoading={isLoading}
              isError={isError}
              isFetching={isFetching}
              page={page}
              query={debouncedValues.q}
              onPreviousPage={() => setPage((currentPage) => Math.max(1, currentPage - 1))}
              onNextPage={() => setPage((currentPage) => currentPage + 1)}
            />

            <aside>
              <SearchAnalytics analytics={data?.analytics} />
            </aside>
          </div>
        </div>
      </div>
    </div>
  )
}
