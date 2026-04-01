import { z } from "zod"

export enum SearchSortDirection {
  DESC = "desc",
  ASC = "asc",
}

// validation schema for search parameters
const searchParamsSchema = z.object({
  q: z.string().trim().optional(),
  credit: z.string().trim().optional(),
  from: z.string().trim().optional(),
  to: z.string().trim().optional(),
  restrictions: z
    .string()
    .trim()
    .optional()
    .transform((value) =>
      value
        ? value
            .split(",")
            .map((restriction) => restriction.trim().toUpperCase())
            .filter(Boolean)
        : [],
    ),
  sort: z.enum(SearchSortDirection).optional().default(SearchSortDirection.DESC),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
})

export type SearchParams = z.infer<typeof searchParamsSchema>

export const parseSearchParams = (searchParams: URLSearchParams) =>
  searchParamsSchema.safeParse({
    q: searchParams.get("q") ?? undefined,
    credit: searchParams.get("credit") ?? undefined,
    from: searchParams.get("from") ?? undefined,
    to: searchParams.get("to") ?? undefined,
    restrictions: searchParams.get("restrictions") ?? undefined,
    sort: searchParams.get("sort") ?? undefined,
    page: searchParams.get("page") ?? undefined,
    pageSize: searchParams.get("pageSize") ?? undefined,
  })
