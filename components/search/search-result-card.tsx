import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { SearchItem } from "@/types/search"

import { SearchHighlightedText } from "./search-highlighted-text"

type SearchResultCardProps = {
  item: SearchItem
  query: string
}

export const SearchResultCard = ({ item, query }: SearchResultCardProps) =>  {
  return (
    <Card>
      <CardHeader className="flex gap-3 justify-between">
        <div className="flex flex-col gap-1">
          <CardTitle>{item.bildnummer}</CardTitle>
          <p className="text-sm">{item.fotografen}</p>
          <p className="text-xs text-muted-foreground">{item.datum}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">
            {item.breite} × {item.hoehe}
          </Badge>
          {item.restrictions.map((restriction) => (
            <Badge key={`${item.bildnummer}-${restriction}`} variant="outline">
              {restriction}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-sm">
          <SearchHighlightedText text={item.suchtext} query={query} />
        </p>
      </CardContent>
    </Card>
  )
}
