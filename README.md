# Crypto Price Dashboard

A modern, real-time cryptocurrency price dashboard built with Next.js that displays live token prices, market statistics, and crypto news. Features a detailed coin view with historical price charts and coin-specific news.

## Features

- **Real-time Price Tracking**: Monitor the top 10 cryptocurrencies by market cap with live price updates every 30 seconds
- **24-Hour Price Changes**: Visual indicators showing price movements with percentage changes
- **Market Statistics**: View market cap, trading volume, and other key metrics for each token
- **Interactive Coin Details**: Click any token to see:
  - 7-day historical price chart
  - Detailed market statistics (ATH, supply, volume, etc.)
  - Coin-specific news feed
- **Crypto News Feed**: Stay updated with the latest cryptocurrency news
- **Dark/Light Mode**: Toggle between themes with persistence
- **Responsive Design**: Fully responsive layout that works on all devices

## Tech Stack

- **Framework**: Next.js 15.1.4 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Data Source**: CoinGecko API (free tier)
- **Theme**: next-themes
- **Data Fetching**: SWR (React Hooks for Data Fetching)

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm package manager

### Installation

1. **Download the project**
   
   Click the three dots in the top-right of the v0 interface and select "Download ZIP", or use the shadcn CLI:

   \`\`\`bash
   npx shadcn@latest init
   \`\`\`

2. **Install dependencies**

   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

### Running Locally

1. **Start the development server**

   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

2. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

   The page will auto-update as you edit files.

### Building for Production

\`\`\`bash
npm run build
npm run start
\`\`\`

This creates an optimized production build and starts the production server.

## Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy is using Vercel:

1. **From v0**: Click the "Publish" button in the top-right corner
2. **From GitHub**: 
   - Push your code to GitHub
   - Import your repository in Vercel
   - Deploy with one click

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Other Platforms

This is a standard Next.js app and can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render
- Self-hosted with Docker

## API Information

This project uses the **CoinGecko API** (free tier) which provides:
- Cryptocurrency price data
- Market statistics
- Historical price data
- No API key required for basic usage

**Rate Limits**: The free tier has rate limits. If you encounter issues, consider:
- Adding delays between requests
- Implementing caching
- Upgrading to CoinGecko Pro API

## Project Structure

\`\`\`
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles and theme variables
├── components/
│   ├── crypto-dashboard.tsx    # Main dashboard component
│   ├── coin-detail-modal.tsx   # Detailed coin view modal
│   ├── theme-provider.tsx      # Theme context provider
│   ├── theme-toggle.tsx        # Dark/light mode toggle
│   └── ui/                     # shadcn/ui components
├── public/                 # Static assets
└── package.json           # Dependencies and scripts
\`\`\`

## Customization

### Adding More Coins

Edit the `per_page` parameter in the CoinGecko API call in `crypto-dashboard.tsx`:

\`\`\`typescript
const response = await fetch(
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20'
)
\`\`\`

### Changing Update Frequency

Modify the `refreshInterval` in the SWR configuration:

\`\`\`typescript
const { data: coins } = useSWR('/api/coins', fetchCoins, {
  refreshInterval: 60000, // Update every 60 seconds instead of 30
})
\`\`\`

### Theme Colors

Edit the CSS variables in `app/globals.css` to customize the color scheme.

## Troubleshooting

### API Errors

If you see "Failed to fetch" errors:
- Check your internet connection
- Verify CoinGecko API is accessible
- Check browser console for CORS issues
- The app includes fallback mock data for development

### Build Errors

\`\`\`bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
\`\`\`

## Contributing

This project was created with v0 by Vercel. Feel free to customize and extend it for your needs!

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues related to:
- **v0**: Visit [vercel.com/help](https://vercel.com/help)
- **Next.js**: Check [Next.js documentation](https://nextjs.org/docs)
- **CoinGecko API**: Visit [CoinGecko API docs](https://www.coingecko.com/en/api)
