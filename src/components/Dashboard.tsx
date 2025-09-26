import { CryptoCard } from "./CryptoCard";
import { TVLCard } from "./TVLCard";
import { WalletConnection } from "./WalletConnection";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Activity, BarChart3, DollarSign } from "lucide-react";

// Mock data - in real app this would come from APIs
const cryptoData = [
  { symbol: "BTC", name: "Bitcoin", price: 43250.75, change24h: 2.45, icon: "₿" },
  { symbol: "ETH", name: "Ethereum", price: 2634.12, change24h: -1.23, icon: "Ξ" },
  { symbol: "cUSD", name: "Celo USD", price: 1.002, change24h: 0.05, icon: "$" },
];

const tvlData = [
  { protocol: "uniswap", tvl: 4200000000, change24h: 3.2 },
  { protocol: "aave", tvl: 2100000000, change24h: -0.8 },
  { protocol: "compound", tvl: 1850000000, change24h: 1.5 },
];

export function Dashboard() {
  return (
    <div className="min-h-screen bg-crypto-gradient">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-primary-gradient bg-clip-text text-transparent">
              CryptoTracker
            </h1>
            <p className="text-muted-foreground mt-2">Real-time cryptocurrency prices and DeFi analytics</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-accent border-accent/30">
              <Activity className="w-3 h-3 mr-1" />
              Live
            </Badge>
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-card-gradient border-border/50 backdrop-blur-sm p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Market Cap</p>
                <p className="text-xl font-bold text-foreground">$1.68T</p>
              </div>
            </div>
          </Card>
          
          <Card className="bg-card-gradient border-border/50 backdrop-blur-sm p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">24h Volume</p>
                <p className="text-xl font-bold text-foreground">$65.2B</p>
              </div>
            </div>
          </Card>
          
          <Card className="bg-card-gradient border-border/50 backdrop-blur-sm p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Pairs</p>
                <p className="text-xl font-bold text-foreground">2,847</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Crypto Prices */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-6">Cryptocurrency Prices</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {cryptoData.map((crypto) => (
                  <CryptoCard key={crypto.symbol} {...crypto} />
                ))}
              </div>
            </div>

            {/* TVL Data */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-6">DeFi Protocols TVL</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {tvlData.map((protocol) => (
                  <TVLCard key={protocol.protocol} {...protocol} />
                ))}
              </div>
            </div>

            {/* Chart Placeholder */}
            <Card className="bg-card-gradient border-border/50 backdrop-blur-sm">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Price Charts</h3>
                <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">Interactive charts will be available after backend integration</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <WalletConnection />
            
            {/* API Status */}
            <Card className="bg-card-gradient border-border/50 backdrop-blur-sm">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">API Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">CoinGecko API</span>
                    <Badge className="bg-accent/20 text-accent border-accent/30">Ready</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">DeFi Llama API</span>
                    <Badge className="bg-accent/20 text-accent border-accent/30">Ready</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Blockchain Node</span>
                    <Badge variant="outline">Pending Setup</Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Backend Integration Notice */}
            <Card className="bg-card-gradient border-border/50 backdrop-blur-sm">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Backend Integration</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Connect to Supabase to enable real-time data, REST APIs, and database storage.
                </p>
                <Button className="w-full bg-primary-gradient hover:opacity-90 transition-smooth">
                  Connect Supabase
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}