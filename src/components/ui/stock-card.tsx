import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface StockCardProps {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume?: string;
  prediction?: 'bullish' | 'bearish' | 'neutral';
  className?: string;
}

export function StockCard({
  symbol,
  name,
  price,
  change,
  changePercent,
  volume,
  prediction = 'neutral',
  className = ''
}: StockCardProps) {
  const isPositive = change >= 0;
  const trendColor = isPositive ? 'text-success' : 'text-destructive';
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  const predictionColor = {
    bullish: 'bg-success/20 text-success',
    bearish: 'bg-destructive/20 text-destructive',
    neutral: 'bg-warning/20 text-warning'
  };

  return (
    <Card className={`card-3d glass-card animate-float hover:animate-glow ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-bold">{symbol}</CardTitle>
            <p className="text-sm text-muted-foreground">{name}</p>
          </div>
          <Badge className={predictionColor[prediction]} variant="secondary">
            {prediction.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <div className="text-2xl font-bold">${price.toFixed(2)}</div>
            <div className={`flex items-center gap-1 text-sm ${trendColor}`}>
              <TrendIcon className="w-4 h-4" />
              <span>
                {isPositive ? '+' : ''}{change.toFixed(2)} ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>
          {volume && (
            <div className="text-xs text-muted-foreground">
              Volume: {volume}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}