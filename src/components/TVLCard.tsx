import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp } from "lucide-react";

interface TVLCardProps {
  protocol: string;
  tvl: number;
  change24h: number;
}

export function TVLCard({ protocol, tvl, change24h }: TVLCardProps) {
  const isPositive = change24h > 0;
  
  return (
    <Card className="relative overflow-hidden bg-card-gradient border-border/50 backdrop-blur-sm hover:shadow-crypto-elevation transition-spring hover:scale-105">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
      <div className="relative p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground capitalize">{protocol}</h3>
              <p className="text-sm text-muted-foreground">Total Value Locked</p>
            </div>
          </div>
          <Badge 
            variant={isPositive ? "default" : "destructive"}
            className={`${isPositive ? "bg-accent/20 text-accent border-accent/30" : ""}`}
          >
            <TrendingUp className="w-3 h-3 mr-1" />
            {isPositive ? '+' : ''}{change24h.toFixed(2)}%
          </Badge>
        </div>
        <div className="text-2xl font-bold text-foreground">
          ${tvl.toLocaleString('en-US', { 
            minimumFractionDigits: 0, 
            maximumFractionDigits: 0,
            notation: tvl > 1000000000 ? 'compact' : 'standard',
            compactDisplay: 'short'
          })}
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          {tvl > 1000000000 ? 'Billion' : tvl > 1000000 ? 'Million' : 'Thousand'} USD
        </p>
      </div>
    </Card>
  );
}