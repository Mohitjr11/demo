import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Pause, Play, StopCircle, Radio } from "lucide-react";
import { INDIAN_CITIES, MERCHANTS, generateUpiId, maskUpi, formatINR, randomChoice, randomInt, generateTransactionId, maskCard, maskPhone } from "@/lib/indianData";

export type DetectionType = "credit" | "upi" | "sms" | "online";

interface Props { open: boolean; onOpenChange: (b: boolean) => void; type: DetectionType | null; }

const titles = {
  credit: "Credit Card Fraud Detection — Live Monitor",
  upi: "UPI Fraud Detection Monitor",
  sms: "SMS Phishing Monitor",
  online: "Online Payment Monitor",
};

const tickIntervals = { credit: 2000, upi: 2500, sms: 3000, online: 2200 };

interface FeedItem { id: string; primary: string; secondary: string; meta: string; decision: string; }

const generate = (type: DetectionType): FeedItem => {
  const decision = Math.random() > 0.85 ? "Blocked" : Math.random() > 0.6 ? "Suspicious" : "Safe";
  const conf = `${randomInt(82, 99)}%`;
  if (type === "credit") return { id: generateTransactionId(), primary: maskCard(), secondary: formatINR(randomInt(500, 50000)), meta: randomChoice(INDIAN_CITIES), decision: `${decision} ${conf}` };
  if (type === "upi") {
    const v = Math.random() > 0.7 ? " ⚡VEL" : "";
    return { id: generateTransactionId(), primary: maskUpi(generateUpiId()), secondary: formatINR(randomInt(100, 25000)), meta: maskUpi(generateUpiId()) + v, decision: `${decision} ${conf}` };
  }
  if (type === "sms") {
    const samples = ["URGENT verify KYC...", "Your OTP is...", "Win 50 lakhs!", "Order shipped...", "Click to claim..."];
    return { id: generateTransactionId(), primary: maskPhone(), secondary: randomChoice(samples), meta: `NLP: ${randomInt(60, 99)}`, decision: `${decision === "Blocked" ? "Phishing" : decision} ${conf}` };
  }
  return { id: generateTransactionId(), primary: randomChoice(MERCHANTS), secondary: formatINR(randomInt(500, 30000)), meta: randomChoice(["Razorpay", "PayU", "CCAvenue"]), decision: `${decision} ${conf}` };
};

const LiveDetectionMonitor = ({ open, onOpenChange, type }: Props) => {
  const [feed, setFeed] = useState<FeedItem[]>([]);
  const [paused, setPaused] = useState(false);
  const [stats, setStats] = useState({ scanned: 0, flagged: 0, blocked: 0 });
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef<number>(0);
  const tickRef = useRef<number | null>(null);
  const clockRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open || !type) return;
    setFeed([]); setStats({ scanned: 0, flagged: 0, blocked: 0 }); setElapsed(0); setPaused(false);
    startRef.current = Date.now();
    clockRef.current = window.setInterval(() => setElapsed(Math.floor((Date.now() - startRef.current) / 1000)), 1000);
    return () => {
      if (tickRef.current) clearInterval(tickRef.current);
      if (clockRef.current) clearInterval(clockRef.current);
    };
  }, [open, type]);

  useEffect(() => {
    if (!open || !type || paused) {
      if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null; }
      return;
    }
    tickRef.current = window.setInterval(() => {
      const item = generate(type);
      setFeed(prev => [item, ...prev].slice(0, 30));
      setStats(s => ({
        scanned: s.scanned + 1,
        flagged: s.flagged + (item.decision.includes("Suspicious") || item.decision.includes("Phishing") ? 1 : 0),
        blocked: s.blocked + (item.decision.includes("Blocked") ? 1 : 0),
      }));
    }, tickIntervals[type]);
    return () => { if (tickRef.current) clearInterval(tickRef.current); };
  }, [open, type, paused]);

  if (!type) return null;
  const fmt = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, "0")}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const accuracy = stats.scanned ? (((stats.scanned - stats.flagged - stats.blocked) / stats.scanned) * 100 + Math.random() * 0.5).toFixed(1) : "0";

  const decisionColor = (d: string) =>
    d.includes("Blocked") || d.includes("Phishing") ? "text-destructive bg-destructive/10"
    : d.includes("Suspicious") ? "text-warning bg-warning/10"
    : "text-success bg-success/10";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl glass max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between gap-4 flex-wrap">
            <span>{titles[type]}</span>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm tabular-nums bg-card/50 px-3 py-1 rounded">{fmt(elapsed)}</span>
              <span className="flex items-center gap-1 text-xs text-destructive bg-destructive/10 px-3 py-1 rounded-full font-bold">
                <Radio className="h-3 w-3 animate-pulse" />LIVE
              </span>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-4 gap-3 mt-2">
          <div className="p-3 rounded-lg border border-primary/10 text-center"><div className="text-2xl font-bold text-primary">{stats.scanned}</div><p className="text-xs text-muted-foreground">Scanned</p></div>
          <div className="p-3 rounded-lg border border-warning/10 text-center"><div className="text-2xl font-bold text-warning">{stats.flagged}</div><p className="text-xs text-muted-foreground">Flagged</p></div>
          <div className="p-3 rounded-lg border border-destructive/10 text-center"><div className="text-2xl font-bold text-destructive">{stats.blocked}</div><p className="text-xs text-muted-foreground">Blocked</p></div>
          <div className="p-3 rounded-lg border border-success/10 text-center"><div className="text-2xl font-bold text-success">{accuracy}%</div><p className="text-xs text-muted-foreground">Accuracy</p></div>
        </div>

        <div className="border border-primary/10 rounded-lg max-h-80 overflow-y-auto">
          {feed.length === 0 && <div className="p-8 text-center text-muted-foreground text-sm">Waiting for incoming data...</div>}
          {feed.map((f, i) => (
            <div key={f.id + i} className={`grid grid-cols-12 gap-2 p-3 text-sm border-b border-primary/5 ${i === 0 ? "animate-slide-up" : ""}`}>
              <span className="col-span-3 font-mono text-xs truncate">{f.primary}</span>
              <span className="col-span-3 truncate">{f.secondary}</span>
              <span className="col-span-3 text-muted-foreground text-xs truncate">{f.meta}</span>
              <span className={`col-span-3 text-right text-xs font-medium px-2 py-1 rounded ${decisionColor(f.decision)}`}>{f.decision}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setPaused(!paused)}>
            {paused ? <><Play className="mr-2 h-4 w-4" />Resume</> : <><Pause className="mr-2 h-4 w-4" />Pause</>}
          </Button>
          <Button variant="destructive" onClick={() => onOpenChange(false)}><StopCircle className="mr-2 h-4 w-4" />Stop Detection</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LiveDetectionMonitor;
