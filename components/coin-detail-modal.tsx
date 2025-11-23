"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"
import { TrendingUp, TrendingDown, ExternalLink } from "lucide-react"

type CoinDetail = {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  price_change_percentage_24h: number
  market_cap: number
  market_cap_rank: number
  total_volume: number
  high_24h: number
  low_24h: number
  circulating_supply: number
  total_supply: number
  max_supply: number
  ath: number
  ath_change_percentage: number
  ath_date: string
}

type ChartData = {
  time: string
  price: number
}

type NewsItem = {
  title: string
  source: string
  published_at: string
  url: string
}

type CoinDetailModalProps = {
  coinId: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function CoinDetailModal({ coinId, open, onOpenChange }: CoinDetailModalProps) {
  const [coinDetail, setCoinDetail] = useState<CoinDetail | null>(null)
  const [chartData, setChartData] = useState<ChartData[]>([])
  const [coinNews, setCoinNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!coinId || !open) return

    const fetchCoinDetail = async () => {
      setLoading(true)
      try {
        // Fetch detailed coin data
        const detailResponse = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${coinId}`,
        )
        const detailData = await detailResponse.json()

        if (detailData && detailData[0]) {
          setCoinDetail(detailData[0])
        }

        // Fetch 7-day price chart data
        const chartResponse = await fetch(
          `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=7`,
        )
        const chartDataResponse = await chartResponse.json()

        if (chartDataResponse && chartDataResponse.prices) {
          const formattedData = chartDataResponse.prices.map(([timestamp, price]: [number, number]) => ({
            time: new Date(timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
            price: price,
          }))
          setChartData(formattedData)
        }

        // Generate mock coin-specific news
        const coinName = detailData[0]?.name || coinId
        setCoinNews([
          {
            title: `${coinName} Network Upgrade Scheduled for Next Quarter`,
            source: "CryptoDaily",
            published_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
            url: "#",
          },
          {
            title: `Analysts Predict ${coinName} Could See 20% Growth This Month`,
            source: "CoinAnalysis",
            published_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
            url: "#",
          },
          {
            title: `Major Exchange Adds ${coinName} Staking Options`,
            source: "CryptoNews",
            published_at: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
            url: "#",
          },
          {
            title: `${coinName} Foundation Announces New Developer Grants`,
            source: "DeFi Report",
            published_at: new Date(Date.now() - 1000 * 60 * 480).toISOString(),
            url: "#",
          },
        ])
      } catch (error) {
        console.error("[v0] Error fetching coin details:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchCoinDetail()
  }, [coinId, open])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price)
  }

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`
    if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`
    return `$${marketCap.toFixed(2)}`
  }

  const formatSupply = (supply: number) => {
    if (supply >= 1e9) return `${(supply / 1e9).toFixed(2)}B`
    if (supply >= 1e6) return `${(supply / 1e6).toFixed(2)}M`
    if (supply >= 1e3) return `${(supply / 1e3).toFixed(2)}K`
    return supply.toFixed(2)
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / 60000)

    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
        {loading || !coinDetail ? (
          <div className="space-y-4 p-6">
            <div className="h-8 w-48 animate-pulse rounded bg-muted" />
            <div className="h-64 animate-pulse rounded bg-muted" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-24 animate-pulse rounded bg-muted" />
              <div className="h-24 animate-pulse rounded bg-muted" />
            </div>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <img
                  src={coinDetail.image || "/placeholder.svg"}
                  alt={coinDetail.name}
                  className="size-10 rounded-full"
                />
                <div>
                  <div className="text-2xl font-bold">{coinDetail.name}</div>
                  <div className="text-sm font-normal text-muted-foreground uppercase">{coinDetail.symbol}</div>
                </div>
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Price Info */}
              <div className="flex items-baseline gap-4">
                <div className="text-4xl font-bold">{formatPrice(coinDetail.current_price)}</div>
                <div className="flex items-center gap-1">
                  {coinDetail.price_change_percentage_24h > 0 ? (
                    <>
                      <TrendingUp className="size-5 text-accent" />
                      <span className="text-lg font-semibold text-accent">
                        +{coinDetail.price_change_percentage_24h.toFixed(2)}%
                      </span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="size-5 text-destructive" />
                      <span className="text-lg font-semibold text-destructive">
                        {coinDetail.price_change_percentage_24h.toFixed(2)}%
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* 7-Day Price Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>7-Day Price Chart</CardTitle>
                  <CardDescription>Historical price movement</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" opacity={0.2} />
                      <XAxis dataKey="time" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                      <YAxis
                        tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                        tickFormatter={(value) => `$${value.toLocaleString()}`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                        formatter={(value: number) => [formatPrice(value), "Price"]}
                      />
                      <Line
                        type="monotone"
                        dataKey="price"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        dot={{ fill: "#3b82f6", r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Market Stats Grid */}
              <div className="grid gap-4 sm:grid-cols-2">
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Market Cap</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{formatMarketCap(coinDetail.market_cap)}</div>
                    <div className="text-sm text-muted-foreground">Rank #{coinDetail.market_cap_rank}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>24h Volume</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{formatMarketCap(coinDetail.total_volume)}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>24h Range</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm">
                      <div className="font-semibold">Low: {formatPrice(coinDetail.low_24h)}</div>
                      <div className="font-semibold">High: {formatPrice(coinDetail.high_24h)}</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Circulating Supply</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{formatSupply(coinDetail.circulating_supply)}</div>
                    {coinDetail.max_supply && (
                      <div className="text-sm text-muted-foreground">Max: {formatSupply(coinDetail.max_supply)}</div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>All-Time High</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl font-bold">{formatPrice(coinDetail.ath)}</div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(coinDetail.ath_date).toLocaleDateString()}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>ATH Change</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl font-bold text-destructive">
                      {coinDetail.ath_change_percentage.toFixed(2)}%
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Coin-Specific News */}
              <Card>
                <CardHeader>
                  <CardTitle>{coinDetail.name} News</CardTitle>
                  <CardDescription>Latest updates about this coin</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {coinNews.map((item, index) => (
                      <a
                        key={index}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start justify-between gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
                      >
                        <div className="flex-1">
                          <h3 className="text-balance text-sm font-medium leading-relaxed">{item.title}</h3>
                          <div className="mt-2 flex items-center gap-2">
                            <Badge variant="secondary" className="text-xs">
                              {item.source}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{formatTime(item.published_at)}</span>
                          </div>
                        </div>
                        <ExternalLink className="size-4 shrink-0 text-muted-foreground" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
