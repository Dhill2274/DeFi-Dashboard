import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";

interface CryptoCardProps {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  icon?: string;
}

export function CryptoCard({ symbol, name, price, change24h, icon }: CryptoCardProps) {
  const isPositive = change24h > 0;
  
  return (
    <Card className="relative overflow-hidden bg-card-gradient border-border/50 backdrop-blur-sm hover:shadow-crypto-glow transition-smooth hover:scale-105">
      <div className="absolute inset-0 bg-gradient-to-br from-crypto-glass to-transparent" />
      <div className="relative p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            {icon && (
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-lg font-bold text-primary">{icon}</span>
              </div>
            )}
            <div>
              <h3 className="text-lg font-semibold text-foreground">{symbol}</h3>
              <p className="text-sm text-muted-foreground">{name}</p>
            </div>
          </div>
          <Badge 
            variant={isPositive ? "default" : "destructive"}
            className={`${isPositive ? "bg-accent/20 text-accent border-accent/30" : ""}`}
          >
            {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
            {isPositive ? '+' : ''}{change24h.toFixed(2)}%
          </Badge>
        </div>
        <div className="text-2xl font-bold text-foreground">
          ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
        </div>
      </div>
    </Card>
  );
}