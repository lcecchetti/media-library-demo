import { BarChart3 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import type { SearchResponse } from "@/types/search"

type SearchAnalyticsProps = {
  analytics?: SearchResponse["analytics"]
}

export const SearchAnalytics = ({ analytics }: SearchAnalyticsProps) => {
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="size-4" />
            Analytics
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 text-sm">
          <dl className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted-foreground">Total searches</dt>
              <dd className="font-semibold">{analytics?.searchCount ?? 0}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted-foreground">Last response</dt>
              <dd className="font-semibold">{analytics?.lastResponseTime ?? 0} ms</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted-foreground">Average response</dt>
              <dd className="font-semibold">{analytics?.averageResponseTime ?? 0} ms</dd>
            </div>
          </dl>

          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase">
              Top keywords
            </p>
            {analytics?.topKeywords.length ? (
              <ul className="flex flex-col gap-2">
                {analytics.topKeywords.map((entry) => (
                  <li key={entry.keyword} className="flex items-center justify-between gap-3">
                    <span>{entry.keyword}</span>
                    <Badge variant="secondary">{entry.count}</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">No searches made yet.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
