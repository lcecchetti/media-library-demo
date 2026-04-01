import { Loader } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { SearchResponse } from "@/types/search"

import { SearchResultCard } from "./search-result-card"

type SearchResultsProps = {
  data?: SearchResponse
  isLoading: boolean
  isError: boolean
  isFetching: boolean
  page: number
  query: string
  onPreviousPage: () => void
  onNextPage: () => void
}

type SearchPaginationProps = {
  data?: SearchResponse
  page: number
  isFetching: boolean
  onPreviousPage: () => void
  onNextPage: () => void
}

const SearchPagination = ({ data, page, isFetching, onPreviousPage, onNextPage }: SearchPaginationProps) => {
  return (
    <div className="flex items-center justify-between">
      <div>
        {data && (
          <>
            <p className="text-sm font-medium">
              {data?.total ?? 0} results out of {data?.datasetSize ?? "?"} medias
            </p>
            <p className="text-xs text-muted-foreground">
              Page {data?.page ?? 1} of {data?.totalPages ?? "?"}
            </p>
          </>
        )}
      </div>


      <div className="flex items-center gap-3">
        {isFetching && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader className="size-4 animate-spin" /> Loading
          </div>
        )}

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onPreviousPage}
            disabled={page === 1 || isFetching}
          >
            Previous
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onNextPage}
            disabled={!data || page >= data.totalPages || data.totalPages === 0 || isFetching}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}

const SearchResultsLoading = () => {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: 3 }, (_, index) => (
        <Card key={index}>
          <CardContent className="flex flex-col gap-3 pt-6">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-48" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-5/6" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export const SearchResults = ({
  data,
  isLoading,
  isError,
  isFetching,
  page,
  query,
  onPreviousPage,
  onNextPage,
}: SearchResultsProps) => {
  return (
    <section className="flex flex-col gap-4">
      <SearchPagination
        data={data}
        page={page}
        isFetching={isFetching}
        onPreviousPage={onPreviousPage}
        onNextPage={onNextPage}
      />

      {isLoading ? (
        <SearchResultsLoading />
      ) : isError ? (
        <Card>
          <CardContent className="pt-6 text-sm text-destructive">
            Something went wrong, please try again later.
          </CardContent>
        </Card>
      ) : data && data.items.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-lg font-medium">No matches found</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {data?.items.map((item) => (
            <SearchResultCard key={item.bildnummer} item={item} query={query} />
          ))}
        </div>
      )}

      <div className="w-full pt-3">
        <SearchPagination
          data={data}
          page={page}
          isFetching={isFetching}
          onPreviousPage={onPreviousPage}
          onNextPage={onNextPage}
        />
      </div>
    </section>
  )
}
