import { useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Globe, Upload, Loader2, Download, FileText } from "lucide-react";
import { generateUpiId, randomChoice, randomInt, formatINR } from "@/lib/indianData";
import { toast } from "sonner";

interface Props { open: boolean; onOpenChange: (b: boolean) => void; }

const TransactionCheckModal = ({ open, onOpenChange }: Props) => {
  const [tab, setTab] = useState("manual");
  const [form, setForm] = useState({ id: "", amount: "", sender: "", receiver: "", time: "", device: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | { prob: number; score: number; reasons: string[]; status: string }>(null);
  const [bulkResults, setBulkResults] = useState<Array<{ id: string; amount: string; risk: string }>>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const check = () => {
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const amt = parseFloat(form.amount) || 0;
      const prob = Math.min(95, Math.floor(amt / 500) + randomInt(5, 30));
      const score = Math.min(100, prob + randomInt(0, 10));
      setResult({
        prob, score,
        reasons: prob > 60
          ? ["Sender flagged in known fraud database", "Amount exceeds typical threshold", "New receiver UPI ID", "Unusual transaction time"]
          : prob > 30 ? ["First transaction with this receiver", "Higher than average amount"]
          : ["Trusted sender history", "Normal transaction pattern"],
        status: prob > 60 ? "BLOCKED" : prob > 30 ? "FLAGGED" : "APPROVED",
      });
      setLoading(false);
    }, 1300);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    toast.success(`Loaded ${f.name}`);
    setTimeout(() => analyzeBulk(), 500);
  };

  const analyzeBulk = () => {
    setLoading(true);
    setBulkResults([]);
    setTimeout(() => {
      const out = Array.from({ length: 10 }).map(() => {
        const r = Math.random();
        return {
          id: `TXN${randomInt(100000, 999999)}`,
          amount: formatINR(randomInt(100, 50000)),
          risk: r > 0.8 ? "High" : r > 0.5 ? "Medium" : "Low",
        };
      });
      setBulkResults(out);
      setLoading(false);
      toast.success(`Analyzed ${out.length} transactions`);
    }, 1500);
  };

  const downloadSample = () => {
    const csv = "transaction_id,amount,sender_upi,receiver_upi,timestamp\n" +
      Array.from({ length: 5 }).map(() =>
        `TXN${randomInt(100000, 999999)},${randomInt(100, 50000)},${generateUpiId()},${generateUpiId()},${new Date().toISOString()}`
      ).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "sample_transactions.csv";
    a.click();
    toast.success("Sample CSV downloaded");
  };

  const statusColor = result?.status === "BLOCKED" ? "text-destructive" : result?.status === "FLAGGED" ? "text-warning" : "text-success";
  const riskColor = (r: string) => r === "High" ? "bg-destructive/20 text-destructive" : r === "Medium" ? "bg-warning/20 text-warning" : "bg-success/20 text-success";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl glass max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><Globe className="h-5 w-5 text-accent" />Transaction Checker</DialogTitle>
          <DialogDescription>Verify transactions individually or in bulk</DialogDescription>
        </DialogHeader>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="grid grid-cols-2 w-full">
            <TabsTrigger value="manual">Manual Entry</TabsTrigger>
            <TabsTrigger value="bulk">Bulk Upload</TabsTrigger>
          </TabsList>

          <TabsContent value="manual" className="space-y-3 pt-4">
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Transaction ID</Label><Input value={form.id} onChange={e => setForm({ ...form, id: e.target.value })} /></div>
              <div><Label>Amount (₹)</Label><Input type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} /></div>
              <div><Label>Sender UPI/Account</Label><Input value={form.sender} onChange={e => setForm({ ...form, sender: e.target.value })} placeholder="user@okaxis" /></div>
              <div><Label>Receiver UPI/Account</Label><Input value={form.receiver} onChange={e => setForm({ ...form, receiver: e.target.value })} placeholder="merchant@paytm" /></div>
              <div><Label>Timestamp</Label><Input type="datetime-local" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} /></div>
              <div><Label>Device ID</Label><Input value={form.device} onChange={e => setForm({ ...form, device: e.target.value })} placeholder="DEV-XXXX" /></div>
            </div>
            <Button variant="hero" className="w-full" onClick={check} disabled={loading || !form.amount}>
              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Checking...</> : "Check Now"}
            </Button>
            {result && (
              <div className="space-y-3 p-4 rounded-lg border border-primary/20 glass animate-slide-up">
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`text-3xl font-bold ${statusColor}`}>{result.status}</div>
                    <p className="text-xs text-muted-foreground">Status</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-destructive">{result.prob}%</div>
                    <p className="text-xs text-muted-foreground">Fraud Probability</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{result.score}/100</div>
                    <p className="text-xs text-muted-foreground">Risk Score</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-1">Flagged Reasons</h4>
                  <ul className="text-sm space-y-1">{result.reasons.map((r, i) => <li key={i} className="flex gap-2"><span className="text-primary">•</span>{r}</li>)}</ul>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="bulk" className="space-y-3 pt-4">
            <div
              onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center cursor-pointer hover:border-primary/60 transition-colors"
            >
              <Upload className="h-10 w-10 mx-auto mb-2 text-primary" />
              <p className="font-medium">Drop CSV here or click to upload</p>
              <p className="text-xs text-muted-foreground mt-1">Required columns: transaction_id, amount, sender_upi, receiver_upi</p>
              <input ref={fileRef} type="file" accept=".csv" hidden onChange={handleFile} />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={downloadSample}><Download className="mr-2 h-3 w-3" />Download Sample CSV</Button>
              <Button variant="hero" size="sm" onClick={analyzeBulk} disabled={loading}>
                {loading ? <><Loader2 className="mr-2 h-3 w-3 animate-spin" />Analyzing...</> : <><FileText className="mr-2 h-3 w-3" />Analyze All</>}
              </Button>
            </div>
            {bulkResults.length > 0 && (
              <div className="border border-primary/10 rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-card/50"><tr><th className="text-left p-2">ID</th><th className="text-left p-2">Amount</th><th className="text-right p-2">Risk</th></tr></thead>
                  <tbody>
                    {bulkResults.map((r, i) => (
                      <tr key={i} className="border-t border-primary/5">
                        <td className="p-2 font-mono text-xs">{r.id}</td><td className="p-2">{r.amount}</td>
                        <td className="p-2 text-right"><span className={`px-2 py-1 rounded text-xs font-medium ${riskColor(r.risk)}`}>{r.risk}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionCheckModal;
