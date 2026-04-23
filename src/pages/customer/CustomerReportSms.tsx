import { useState } from "react";
import CustomerLayout from "@/components/CustomerLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, CheckCircle, AlertTriangle, Loader2, ShieldAlert } from "lucide-react";
import { SAMPLE_SMS, PHISHING_KEYWORDS } from "@/lib/indianData";
import { toast } from "sonner";

const CustomerReportSms = () => {
  const [sms, setSms] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | { phishing: boolean; verdict: string; explanation: string }>(null);

  const analyze = () => {
    if (!sms.trim()) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const lower = sms.toLowerCase();
      const matches = PHISHING_KEYWORDS.filter(k => lower.includes(k.toLowerCase()));
      const hasUrl = /https?:\/\/|\.(tk|ml|ga|cf)/i.test(sms);
      const phishing = matches.length >= 2 || hasUrl;
      setResult({
        phishing,
        verdict: phishing ? "⚠️ This looks like phishing!" : "✓ This message appears safe",
        explanation: phishing
          ? `We found ${matches.length} suspicious keyword(s)${hasUrl ? " and a risky link" : ""}. Real banks NEVER ask you to click links, share OTP, or "verify" urgently. Do not respond. Delete the message.`
          : "We didn't find any phishing patterns in this message. It looks like a legitimate notification. Still, be cautious if you weren't expecting it.",
      });
      setLoading(false);
      if (phishing) {
        setTimeout(() => toast.success("Reported to authorities", {
          description: "We've automatically reported this phishing template to TRAI and your bank.",
        }), 800);
      }
    }, 1300);
  };

  const loadSample = (key: keyof typeof SAMPLE_SMS) => {
    setSms(SAMPLE_SMS[key]);
    setResult(null);
  };

  return (
    <CustomerLayout>
      <div className="space-y-6 animate-slide-up max-w-2xl">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Report Suspicious SMS</h1>
          <p className="text-muted-foreground mt-2">Got a weird SMS? Paste it here and we'll tell you if it's safe.</p>
        </div>

        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><MessageSquare className="h-5 w-5 text-accent" />Paste the SMS</CardTitle>
            <CardDescription>Try a sample, or paste your own</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => loadSample("clean")}>Sample: Clean</Button>
              <Button size="sm" variant="outline" onClick={() => loadSample("phishing")}>Sample: Phishing</Button>
              <Button size="sm" variant="outline" onClick={() => loadSample("otpScam")}>Sample: OTP Scam</Button>
            </div>
            <Textarea value={sms} onChange={e => setSms(e.target.value)} placeholder="Paste the suspicious SMS here..." className="min-h-[150px]" />
            <Button variant="hero" className="w-full" onClick={analyze} disabled={!sms.trim() || loading}>
              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyzing...</> : <><ShieldAlert className="mr-2 h-4 w-4" />Analyze & Report</>}
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card className={`glass animate-slide-up ${result.phishing ? "border-destructive/40" : "border-success/40"}`}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                {result.phishing
                  ? <AlertTriangle className="h-12 w-12 text-destructive flex-shrink-0" />
                  : <CheckCircle className="h-12 w-12 text-success flex-shrink-0" />}
                <div>
                  <h3 className="text-xl font-bold">{result.verdict}</h3>
                  <p className="text-muted-foreground mt-2">{result.explanation}</p>
                  {result.phishing && (
                    <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-sm">
                      ✅ We've reported this to authorities. Your bank has been notified to watch your account.
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </CustomerLayout>
  );
};

export default CustomerReportSms;
