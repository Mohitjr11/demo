import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, X, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";
import { generateAlertId, INDIAN_BANKS, INDIAN_CITIES, formatINR, randomChoice, randomInt, maskCard, maskUpi, maskPhone, generateUpiId, PHISHING_KEYWORDS } from "@/lib/indianData";

export type AlertCategory = "credit" | "upi" | "sms" | "online";

interface Props {
  open: boolean;
  onOpenChange: (b: boolean) => void;
  category: AlertCategory | null;
}

const severityMap = {
  credit: { label: "Critical", color: "bg-destructive text-destructive-foreground" },
  upi: { label: "High", color: "bg-warning text-warning-foreground" },
  sms: { label: "High", color: "bg-warning text-warning-foreground" },
  online: { label: "Medium", color: "bg-accent text-accent-foreground" },
};

const titleMap = {
  credit: "Credit Card Fraud Detail",
  upi: "UPI Fraud Detail",
  sms: "SMS Phishing Detail",
  online: "Online Transaction Detail",
};

const AlertDetailDrawer = ({ open, onOpenChange, category }: Props) => {
  const [alertId, setAlertId] = useState("");
  const [timestamp, setTimestamp] = useState("");
  const [data, setData] = useState<any>({});

  useEffect(() => {
    if (!open || !category) return;
    setAlertId(generateAlertId());
    setTimestamp(new Date().toLocaleString("en-IN"));
    if (category === "credit") {
      setData({
        card: maskCard(),
        bank: randomChoice(INDIAN_BANKS),
        cardType: randomChoice(["Visa Platinum", "Mastercard Gold", "RuPay Select"]),
        countries: ["🇮🇳 India", randomChoice(["🇸🇬 Singapore", "🇦🇪 UAE", "🇺🇸 USA", "🇬🇧 UK"])],
        timeline: Array.from({ length: 4 }).map((_, i) => ({
          time: new Date(Date.now() - (4 - i) * 1200000).toLocaleTimeString("en-IN"),
          event: ["Card swipe attempt", "Online purchase initiated", "International transaction blocked", "ATM withdrawal flagged"][i],
        })),
        txns: Array.from({ length: 4 }).map(() => ({
          amount: formatINR(randomInt(5000, 50000)),
          location: randomChoice(INDIAN_CITIES),
          time: new Date(Date.now() - randomInt(60000, 7200000)).toLocaleTimeString("en-IN"),
          status: randomChoice(["Blocked", "Flagged", "Pending"]),
        })),
      });
    } else if (category === "upi") {
      setData({
        upi: maskUpi(generateUpiId()),
        name: "Verified Account",
        bank: randomChoice(INDIAN_BANKS),
        txns: Array.from({ length: 11 }).map(() => ({
          time: new Date(Date.now() - randomInt(0, 180000)).toLocaleTimeString("en-IN"),
          amount: formatINR(randomInt(1000, 8000)),
          receiver: maskUpi(generateUpiId()),
        })),
      });
    } else if (category === "sms") {
      const sms = "URGENT: Your account will be BLOCKED. Click http://bank-verify.tk/kyc to verify NOW. Share OTP to confirm.";
      setData({
        sms,
        sender: maskPhone(),
        operator: randomChoice(["Jio", "Airtel", "Vi", "BSNL"]),
        urls: [{ url: "bank-verify.tk", risk: "Critical" }],
        keywords: PHISHING_KEYWORDS.filter(k => sms.toLowerCase().includes(k.toLowerCase())),
        scores: { urgency: 92, impersonation: 88, urlRisk: 95 },
      });
    } else if (category === "online") {
      setData({
        amount: formatINR(randomInt(15000, 80000)),
        merchant: randomChoice(["Amazon", "Flipkart", "MakeMyTrip", "Croma"]),
        gateway: randomChoice(["Razorpay", "PayU", "CCAvenue", "Paytm"]),
        device: randomChoice(["Chrome on Windows", "Safari on Mac", "Firefox on Linux"]),
        os: randomChoice(["Windows 11", "macOS Sonoma", "Ubuntu 22.04"]),
        location: randomChoice(INDIAN_CITIES),
        risks: ["First-time device", "VPN detected", "Mismatched billing/shipping", "High-value transaction"],
      });
    }
  }, [open, category]);

  if (!category) return null;
  const sev = severityMap[category];
  const title = titleMap[category];

  const copyId = () => {
    navigator.clipboard.writeText(alertId);
    toast.success("Alert ID copied");
  };

  const action = (label: string) => toast.success(`Action initiated: ${label}`);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl glass overflow-y-auto">
        <SheetHeader>
          <div className="flex items-start justify-between gap-2">
            <div>
              <SheetTitle>{title}</SheetTitle>
              <SheetDescription className="flex items-center gap-2 mt-2 flex-wrap">
                <Badge className={sev.color}>{sev.label}</Badge>
                <span className="text-xs font-mono">{alertId}</span>
                <Button size="icon" variant="ghost" className="h-6 w-6" onClick={copyId}><Copy className="h-3 w-3" /></Button>
              </SheetDescription>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><Clock className="h-3 w-3" />{timestamp}</p>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-4 mt-6">
          {category === "credit" && (
            <>
              <div className="p-4 rounded-lg border border-primary/10">
                <h4 className="font-semibold text-sm mb-2">Card Details</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><span className="text-muted-foreground">Card:</span> <span className="font-mono">{data.card}</span></div>
                  <div><span className="text-muted-foreground">Bank:</span> {data.bank}</div>
                  <div className="col-span-2"><span className="text-muted-foreground">Type:</span> {data.cardType}</div>
                </div>
              </div>
              <div className="p-4 rounded-lg border border-destructive/20 bg-destructive/5">
                <h4 className="font-semibold text-sm mb-2">Incident Summary</h4>
                <p className="text-sm">Card used in multiple countries within 2-hour window.</p>
                <div className="flex gap-2 mt-2">{data.countries?.map((c: string, i: number) => <span key={i} className="text-2xl">{c}</span>)}</div>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-2">Suspicious Events Timeline</h4>
                <div className="space-y-2">
                  {data.timeline?.map((t: any, i: number) => (
                    <div key={i} className="flex gap-3 p-2 border-l-2 border-warning text-sm">
                      <span className="text-muted-foreground font-mono w-20">{t.time}</span>
                      <span>{t.event}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-2">Suspicious Transactions</h4>
                <div className="space-y-2">
                  {data.txns?.map((t: any, i: number) => (
                    <div key={i} className="grid grid-cols-4 gap-2 text-xs p-2 rounded bg-card/50">
                      <span className="font-medium">{t.amount}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{t.location}</span>
                      <span>{t.time}</span>
                      <span className={t.status === "Blocked" ? "text-destructive" : "text-warning"}>{t.status}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="destructive" onClick={() => action("Block Card")}>Block Card</Button>
                <Button variant="outline" onClick={() => action("Flag for Review")}>Flag for Review</Button>
                <Button variant="outline" onClick={() => action("Mark False Positive")}>Mark as False Positive</Button>
                <Button variant="outline" onClick={() => action("Escalate")}>Escalate to Team</Button>
              </div>
            </>
          )}

          {category === "upi" && (
            <>
              <div className="p-4 rounded-lg border border-primary/10">
                <h4 className="font-semibold text-sm mb-2">UPI Details</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><span className="text-muted-foreground">UPI:</span> <span className="font-mono">{data.upi}</span></div>
                  <div><span className="text-muted-foreground">Bank:</span> {data.bank}</div>
                </div>
              </div>
              <div className="p-4 rounded-lg border border-warning/20 bg-warning/5">
                <h4 className="font-semibold text-sm mb-1">Incident Summary</h4>
                <p className="text-sm">11 rapid transfers detected in 3 minutes totaling ₹45,000</p>
              </div>
              <div className="p-4 rounded-lg border border-primary/10">
                <h4 className="font-semibold text-sm mb-2">Velocity Spike</h4>
                <div className="flex items-end gap-1 h-20">
                  {[2, 3, 2, 4, 3, 8, 11, 9, 7, 5].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t" style={{ height: `${h * 8}%`, background: h > 6 ? "hsl(var(--destructive))" : "hsl(var(--primary))" }} />
                  ))}
                </div>
              </div>
              <div className="max-h-60 overflow-y-auto">
                <h4 className="font-semibold text-sm mb-2">Transaction List</h4>
                {data.txns?.map((t: any, i: number) => (
                  <div key={i} className="grid grid-cols-3 gap-2 text-xs p-2 border-b border-primary/5">
                    <span>{t.time}</span><span className="font-medium">{t.amount}</span><span className="font-mono truncate">{t.receiver}</span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="destructive" onClick={() => action("Freeze UPI ID")}>Freeze UPI ID</Button>
                <Button variant="outline" onClick={() => action("Contact Bank")}>Contact Bank</Button>
                <Button variant="outline" onClick={() => action("Flag Account")}>Flag Account</Button>
                <Button variant="outline" onClick={() => action("Mark Safe")}>Mark Safe</Button>
              </div>
            </>
          )}

          {category === "sms" && (
            <>
              <div className="p-4 rounded-lg bg-card/80 border border-warning/30 font-mono text-sm">
                {data.sms?.split(" ").map((w: string, i: number) => {
                  const isSus = data.keywords?.some((k: string) => w.toLowerCase().includes(k.toLowerCase())) || /https?:|\.tk|\.ml/i.test(w);
                  return <span key={i} className={isSus ? "text-destructive font-bold" : ""}>{w} </span>;
                })}
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Sender:</span> <span className="font-mono">{data.sender}</span></div>
                <div><span className="text-muted-foreground">Operator:</span> {data.operator}</div>
              </div>
              <div className="p-3 rounded border border-destructive/20 bg-destructive/5">
                <h4 className="font-semibold text-sm mb-2">URL Analysis</h4>
                {data.urls?.map((u: any, i: number) => (
                  <div key={i} className="flex justify-between text-sm"><span className="font-mono">{u.url}</span><span className="text-destructive font-semibold">{u.risk}</span></div>
                ))}
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">NLP Analysis</h4>
                {Object.entries(data.scores || {}).map(([k, v]: any) => (
                  <div key={k}>
                    <div className="flex justify-between text-xs mb-1"><span className="capitalize">{k.replace(/([A-Z])/g, " $1")}</span><span>{v}%</span></div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden"><div className="h-full bg-destructive" style={{ width: `${v}%` }} /></div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="destructive" onClick={() => action("Report to TRAI")}>Report to TRAI</Button>
                <Button variant="outline" onClick={() => action("Block Sender")}>Block Sender</Button>
                <Button variant="outline" onClick={() => action("Warn User")}>Warn User</Button>
                <Button variant="outline" onClick={() => action("Mark Safe")}>Mark Safe</Button>
              </div>
            </>
          )}

          {category === "online" && (
            <>
              <div className="p-4 rounded-lg border border-primary/10 grid grid-cols-2 gap-2 text-sm">
                <div><span className="text-muted-foreground">Amount:</span> <span className="font-bold">{data.amount}</span></div>
                <div><span className="text-muted-foreground">Merchant:</span> {data.merchant}</div>
                <div><span className="text-muted-foreground">Gateway:</span> {data.gateway}</div>
                <div><span className="text-muted-foreground">Location:</span> {data.location}</div>
              </div>
              <div className="p-4 rounded-lg border border-warning/30 bg-warning/5">
                <h4 className="font-semibold text-sm mb-1">⚠ New Device Detected</h4>
                <p className="text-sm">{data.device} • {data.os}</p>
                <p className="text-xs text-muted-foreground mt-1">Approx location: {data.location}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-2">Risk Factors</h4>
                <ul className="space-y-1">
                  {data.risks?.map((r: string, i: number) => <li key={i} className="flex gap-2 text-sm"><span className="text-warning">⚠</span>{r}</li>)}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="destructive" onClick={() => action("Block Transaction")}>Block Transaction</Button>
                <Button variant="outline" onClick={() => action("Request 2FA")}>Request 2FA</Button>
                <Button variant="outline" onClick={() => action("Allow Transaction")}>Allow Transaction</Button>
                <Button variant="outline" onClick={() => action("Investigate")}>Investigate</Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default AlertDetailDrawer;
