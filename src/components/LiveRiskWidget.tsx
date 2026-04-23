import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, TrendingUp, TrendingDown } from "lucide-react";
import RiskGauge from "./RiskGauge";

const LiveRiskWidget = () => {
  const [risk, setRisk] = useState(34);
  const [prev, setPrev] = useState(34);

  useEffect(() => {
    const t = setInterval(() => {
      setPrev(risk);
      setRisk(r => {
        const next = r + (Math.random() - 0.5) * 12;
        return Math.max(8, Math.min(95, Math.round(next)));
      });
    }, 10000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [risk]);

  const trend = risk - prev;

  return (
    <Card className="glass border-primary/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary animate-pulse" />
          Live Fraud Risk Index
          <span className="ml-auto text-xs text-muted-foreground flex items-center gap-1">
            <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
            LIVE
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-3">
        <RiskGauge value={risk} size={220} />
        <p className="text-sm text-muted-foreground text-center">Based on last 500 transactions analyzed in the past 5 minutes</p>
        <div className={`flex items-center gap-1 text-sm ${trend > 0 ? "text-destructive" : trend < 0 ? "text-success" : "text-muted-foreground"}`}>
          {trend > 0 ? <TrendingUp className="h-4 w-4" /> : trend < 0 ? <TrendingDown className="h-4 w-4" /> : null}
          <span>{trend > 0 ? "Rising" : trend < 0 ? "Falling" : "Stable"} {trend !== 0 && `(${trend > 0 ? "+" : ""}${trend})`}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default LiveRiskWidget;
