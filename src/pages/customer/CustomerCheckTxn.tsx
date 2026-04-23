import { useState } from "react";
import CustomerLayout from "@/components/CustomerLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search, CheckCircle, AlertTriangle, Loader2 } from "lucide-react";

const CustomerCheckTxn = () => {
  const [txnId, setTxnId] = useState("");
  const [amount, setAmount] = useState("");
  const [merchant, setMerchant] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | { safe: boolean; reason: string }>(null);

  const check = () => {
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      // simulate: high amount or empty merchant -> flagged
      const amt = parseFloat(amount) || 0;
      const safe = amt < 25000 && !!merchant;
      setResult({
        safe,
        reason: safe
          ? "We checked this transaction against our AI fraud models and it looks completely normal. The merchant, amount, and timing all match your usual activity. You're safe!"
          : amt >= 25000
            ? "We flagged this transaction because the amount is unusually high compared to your typical spending. Please confirm with the merchant. If you didn't make this transaction, contact your bank immediately."
            : "We need a bit more info to verify this transaction. The merchant name is missing — please double-check the receipt.",
      });
      setLoading(false);
    }, 1400);
  };

  return (
    <CustomerLayout>
      <div className="space-y-6 animate-slide-up max-w-2xl">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Check a Transaction</h1>
          <p className="text-muted-foreground mt-2">Worried about a payment? Enter the details and we'll verify it's safe.</p>
        </div>

        <Card className="glass">
          <CardHeader>
            <CardTitle>Transaction Details</CardTitle>
            <CardDescription>All fields help us verify accuracy</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Transaction ID (optional)</Label>
              <Input value={txnId} onChange={e => setTxnId(e.target.value)} placeholder="e.g. TXN123456" className="mt-1" />
            </div>
            <div>
              <Label>Amount (₹)</Label>
              <Input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="2500" className="mt-1" />
            </div>
            <div>
              <Label>Merchant Name</Label>
              <Input value={merchant} onChange={e => setMerchant(e.target.value)} placeholder="Amazon India" className="mt-1" />
            </div>
            <div>
              <Label>Date</Label>
              <Input type="date" value={date} onChange={e => setDate(e.target.value)} className="mt-1" />
            </div>
            <Button variant="hero" className="w-full" onClick={check} disabled={loading || !amount}>
              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Checking...</> : <><Search className="mr-2 h-4 w-4" />Check Safety</>}
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card className={`glass animate-slide-up ${result.safe ? "border-success/40" : "border-warning/40"}`}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                {result.safe
                  ? <CheckCircle className="h-12 w-12 text-success flex-shrink-0" />
                  : <AlertTriangle className="h-12 w-12 text-warning flex-shrink-0" />}
                <div>
                  <h3 className="text-xl font-bold">{result.safe ? "This transaction appears safe ✓" : "We flagged this transaction"}</h3>
                  <p className="text-muted-foreground mt-2">{result.reason}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CustomerLayout>
  );
};

export default CustomerCheckTxn;
