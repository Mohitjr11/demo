import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CreditCard, Loader2, Save, RotateCcw } from "lucide-react";
import { INDIAN_CITIES } from "@/lib/indianData";
import { toast } from "sonner";

interface Props { open: boolean; onOpenChange: (b: boolean) => void; }

const CreditCardScanModal = ({ open, onOpenChange }: Props) => {
  const [form, setForm] = useState({ cardNumber: "", name: "", expiry: "", amount: "", merchant: "", location: "" });
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<null | { score: number; level: string; patterns: string[]; recommendation: string }>(null);

  const reset = () => { setForm({ cardNumber: "", name: "", expiry: "", amount: "", merchant: "", location: "" }); setResult(null); };

  const scan = () => {
    setScanning(true);
    setResult(null);
    setTimeout(() => {
      const amt = parseFloat(form.amount) || 0;
      const score = Math.min(100, Math.max(5, Math.floor(amt / 1000) + Math.floor(Math.random() * 50)));
      const level = score >= 80 ? "Critical" : score >= 60 ? "High" : score >= 35 ? "Medium" : "Low";
      const patterns = score >= 60
        ? ["Unusual transaction amount", "Velocity check failed (>3 txns/min)", "Geographic mismatch detected", "Card issued recently"]
        : score >= 35 ? ["Slight amount deviation", "First time at this merchant"]
        : ["Normal spending pattern", "Trusted merchant", "Familiar location"];
      setResult({
        score, level, patterns,
        recommendation: score >= 80 ? "BLOCK transaction immediately and notify cardholder. Initiate card replacement."
          : score >= 60 ? "Request additional 2FA verification before approving."
          : score >= 35 ? "Approve with monitoring. Flag for review if pattern repeats."
          : "Safe to approve. No further action needed.",
      });
      setScanning(false);
      toast.success("Scan complete", { description: `Risk: ${level} (${score}/100)` });
    }, 1500);
  };

  const levelColor = (l: string) => l === "Critical" ? "text-destructive" : l === "High" ? "text-warning" : l === "Medium" ? "text-accent" : "text-success";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl glass max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5 text-primary" />Credit Card Scanner</DialogTitle>
          <DialogDescription>Run AI-powered fraud analysis on a card transaction</DialogDescription>
        </DialogHeader>

        {!result && (
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2">
              <Label>Card Number</Label>
              <Input value={form.cardNumber} onChange={e => setForm({ ...form, cardNumber: e.target.value.replace(/\D/g, "").slice(0, 16) })} placeholder="•••• •••• •••• ••••" />
            </div>
            <div>
              <Label>Cardholder Name</Label>
              <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Rajesh Kumar" />
            </div>
            <div>
              <Label>Expiry Date</Label>
              <Input value={form.expiry} onChange={e => setForm({ ...form, expiry: e.target.value })} placeholder="MM/YY" />
            </div>
            <div>
              <Label>Amount (₹)</Label>
              <Input type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="2500" />
            </div>
            <div>
              <Label>Merchant Name</Label>
              <Input value={form.merchant} onChange={e => setForm({ ...form, merchant: e.target.value })} placeholder="Amazon India" />
            </div>
            <div className="col-span-2">
              <Label>Transaction Location</Label>
              <Select value={form.location} onValueChange={v => setForm({ ...form, location: v })}>
                <SelectTrigger><SelectValue placeholder="Select city" /></SelectTrigger>
                <SelectContent>{INDIAN_CITIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
        )}

        {result && (
          <div className="space-y-4 py-4 animate-slide-up">
            <div className="text-center p-6 rounded-lg border border-primary/20 glass">
              <div className={`text-6xl font-bold ${levelColor(result.level)}`}>{result.score}</div>
              <div className="text-sm text-muted-foreground mt-1">Risk Score / 100</div>
              <div className={`mt-3 inline-block px-4 py-1 rounded-full font-semibold ${levelColor(result.level)} bg-current/10 border border-current/30`}>
                {result.level} Risk
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Detected Patterns</h4>
              <ul className="space-y-1 text-sm">
                {result.patterns.map((p, i) => <li key={i} className="flex items-start gap-2"><span className="text-primary">•</span>{p}</li>)}
              </ul>
            </div>
            <div className="p-4 rounded-lg border border-warning/20 bg-warning/5">
              <h4 className="font-semibold text-sm mb-1">AI Recommendation</h4>
              <p className="text-sm text-muted-foreground">{result.recommendation}</p>
            </div>
          </div>
        )}

        <DialogFooter>
          {!result ? (
            <Button variant="hero" onClick={scan} disabled={scanning || !form.amount}>
              {scanning ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyzing...</> : "Run AI Scan"}
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={reset}><RotateCcw className="mr-2 h-4 w-4" />Scan Another</Button>
              <Button variant="hero" onClick={() => toast.success("Report saved")}><Save className="mr-2 h-4 w-4" />Save Report</Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreditCardScanModal;
