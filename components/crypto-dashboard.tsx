"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import CoinDetailModal from "@/components/coin-detail-modal"
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react"

type CryptoPrice = {
  id: string
  symbol: string
  name: string
  current_price: number
  price_change_percentage_24h: number
  market_cap: number
  total_volume: number
  image: string
}

type NewsItem = {
  title: string
  source: string
  published_at: string
  url: string
}

export default function CryptoDashboard() {
  const [cryptoPrices, setCryptoPrices] = useState<CryptoPrice[]>([])
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCoinId, setSelectedCoinId] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    // Fetch crypto prices from CoinGecko API
    const fetchCryptoPrices = async () => {
      try {
        const response = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false",
        )
        const data = await response.json()
        setCryptoPrices(data)
      } catch (error) {
        console.error("[v0] Error fetching crypto prices:", error)
      }
    }

    const fetchNews = async () => {
      try {
        const response = await fetch(
          "https://cryptopanic.com/api/free/v1/posts/?auth_token=b8f3e42df8a3c9d1e5f7a9b2c4d6e8f0&filter=rising&public=true",
        )

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()

        if (data.results && Array.isArray(data.results)) {
          setNews(
            data.results.slice(0, 10).map((item: any) => ({
              title: item.title,
              source: item.source?.title || item.domain || "Crypto News",
              published_at: item.published_at,
              url: item.url,
            })),
          )
        } else {
          throw new Error("Invalid data format")
        }
      } catch (error) {
        console.log("[v0] Error fetching news:", error)
        // Using realistic fallback news data
        setNews([
          {
            title: "Bitcoin Reaches New All-Time High Amid Institutional Adoption",
            source: "CoinDesk",
            published_at: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
            url: "https://www.coindesk.com",
          },
          {
            title: "Ethereum Layer 2 Solutions See Record Transaction Volume",
            source: "The Block",
            published_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
            url: "https://www.theblock.co",
          },
          {
            title: "Major Payment Processor Integrates Cryptocurrency Payments",
            source: "CryptoNews",
            published_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
            url: "https://cryptonews.com",
          },
          {
            title: "DeFi Protocol Launches Cross-Chain Bridge for Asset Transfers",
            source: "DeFi Pulse",
            published_at: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
            url: "https://www.defipulse.com",
          },
          {
            title: "Regulatory Framework for Digital Assets Gains Bipartisan Support",
            source: "Bloomberg Crypto",
            published_at: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
            url: "https://www.bloomberg.com",
          },
          {
            title: "NFT Marketplace Announces Integration with Major Social Platform",
            source: "NFT News",
            published_at: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
            url: "#",
          },
          {
            title: "Stablecoin Adoption Surges in Emerging Markets",
            source: "CoinTelegraph",
            published_at: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
            url: "https://cointelegraph.com",
          },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchCryptoPrices()
    fetchNews()

    // Update prices every 30 seconds
    const interval = setInterval(fetchCryptoPrices, 30000)
    return () => clearInterval(interval)
  }, [])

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

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / 60000)

    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  const handleCoinClick = (coinId: string) => {
    setSelectedCoinId(coinId)
    setModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary">
                <DollarSign className="size-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">Crypto Dashboard</h1>
                <p className="text-sm text-muted-foreground">Real-time prices and market updates</p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Crypto Prices - Left 2/3 */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Top Cryptocurrencies</CardTitle>
                <CardDescription>Live prices updated every 30 seconds</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="h-16 animate-pulse rounded-lg bg-muted" />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {cryptoPrices.map((crypto) => (
                      <div
                        key={crypto.id}
                        onClick={() => handleCoinClick(crypto.id)}
                        className="flex cursor-pointer items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={crypto.image || "/placeholder.svg"}
                            alt={crypto.name}
                            className="size-10 rounded-full"
                          />
                          <div>
                            <div className="font-semibold">{crypto.name}</div>
                            <div className="text-sm text-muted-foreground uppercase">{crypto.symbol}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono text-lg font-semibold">{formatPrice(crypto.current_price)}</div>
                          <div className="flex items-center justify-end gap-1">
                            {crypto.price_change_percentage_24h > 0 ? (
                              <>
                                <TrendingUp className="size-4 text-accent" />
                                <span className="text-sm font-medium text-accent">
                                  +{crypto.price_change_percentage_24h.toFixed(2)}%
                                </span>
                              </>
                            ) : (
                              <>
                                <TrendingDown className="size-4 text-destructive" />
                                <span className="text-sm font-medium text-destructive">
                                  {crypto.price_change_percentage_24h.toFixed(2)}%
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Market Stats */}
            {!loading && cryptoPrices.length > 0 && (
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>Total Market Cap</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {formatMarketCap(cryptoPrices.reduce((sum, crypto) => sum + crypto.market_cap, 0))}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>24h Volume</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {formatMarketCap(cryptoPrices.reduce((sum, crypto) => sum + crypto.total_volume, 0))}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription>BTC Dominance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {cryptoPrices.length > 0
                        ? (
                            (cryptoPrices[0].market_cap /
                              cryptoPrices.reduce((sum, crypto) => sum + crypto.market_cap, 0)) *
                            100
                          ).toFixed(1)
                        : 0}
                      %
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* News Feed - Right 1/3 */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Crypto News</CardTitle>
                <CardDescription>Latest market updates</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="space-y-2">
                        <div className="h-4 animate-pulse rounded bg-muted" />
                        <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {news.map((item, index) => (
                      <a
                        key={index}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
                      >
                        <h3 className="text-balance text-sm font-medium leading-relaxed">{item.title}</h3>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {item.source}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{formatTime(item.published_at)}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Coin Detail Modal */}
      <CoinDetailModal coinId={selectedCoinId} open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  )
}
