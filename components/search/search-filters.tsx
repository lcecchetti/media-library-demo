import type { UseFormReturn } from "react-hook-form"
import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SearchSortDirection } from "@/lib/validation"

import type { SearchFormValues } from "@/types/search"

type SearchFiltersProps = {
  form: UseFormReturn<SearchFormValues>
  availableCredits: string[]
  availableRestrictions: string[]
  onToggleRestriction: (restriction: string) => void
  onReset: () => void
}

export const SearchFilters = ({
  form,
  availableCredits,
  availableRestrictions,
  onToggleRestriction,
  onReset,
}: SearchFiltersProps) => {
  const selectedRestrictions = form.watch("restrictions") ?? []
  const selectedCredit = form.watch("credit")
  const selectedSort = form.watch("sort")

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <CardTitle>Filters</CardTitle>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={onReset}>
          Reset filters
        </Button>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="flex flex-col gap-2 md:col-span-4">
            <Label htmlFor="q">Search</Label>
            <div className="relative">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="q"
                {...form.register("q")}
                placeholder="Lorem ipsum dolor sit amet..."
                className="pl-9"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="credit">Credit</Label>
            <Select
              value={selectedCredit ?? ""}
              onValueChange={(value) => {
                form.setValue("credit", value, {
                  shouldDirty: true,
                  shouldTouch: true,
                })
              }}
            >
              <SelectTrigger id="credit" className="w-full">
                <SelectValue placeholder="All credits" />
              </SelectTrigger>
              <SelectContent>
                {availableCredits.map((credit) => (
                  <SelectItem key={credit} value={credit}>
                    {credit}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="sort">Sort by date</Label>
            <Select
              value={selectedSort}
              onValueChange={(value) => {
                form.setValue("sort", value as SearchFormValues["sort"], {
                  shouldDirty: true,
                  shouldTouch: true,
                })
              }}
            >
              <SelectTrigger id="sort" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={SearchSortDirection.DESC}>Newest first</SelectItem>
                <SelectItem value={SearchSortDirection.ASC}>Oldest first</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="from">From</Label>
            <Input id="from" type="date" {...form.register("from")} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="to">To</Label>
            <Input id="to" type="date" {...form.register("to")} />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label>Restrictions</Label>
          <div className="flex flex-wrap gap-2">
            {availableRestrictions.map((restriction) => {
              const selected = selectedRestrictions.includes(restriction)

              return (
                <Badge
                  key={restriction}
                  asChild
                  variant={selected ? "default" : "outline"}
                >
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onToggleRestriction(restriction)}
                    className="h-auto cursor-pointer px-3 py-2 text-sm"
                  >
                    {restriction}
                  </button>
                </Badge>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
