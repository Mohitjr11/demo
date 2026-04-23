import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, MessageSquare, ShieldAlert } from "lucide-react";
import { SAMPLE_SMS, PHISHING_KEYWORDS } from "@/lib/indianData";

interface Props { open: boolean; onOpenChange: (b: boolean) => void; }

const SmsAnalyzeModal = ({ open, onOpenChange }: Props) => {
  const [sms, setSms] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | {
    probability: number; matched: string[]; urls: string[];
    senderRisk: string; verdict: "Safe" | "Suspicious" | "Dangerous";
  }>(null);

  const analyze = () => {
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const lower = sms.toLowerCase();
      const matched = PHISHING_KEYWORDS.filter(k => lower.includes(k.toLowerCase()));
      const urls = (sms.match(/https?:\/\/\S+|\b\S+\.(tk|ml|ga|cf|com|in)\S*/gi) || []);
      const score = Math.min(98, matched.length * 18 + urls.length * 25 + (sms.includes("OTP") ? 15 : 0));
      setResult({
        probability: score, matched, urls,
        senderRisk: score > 60 ? "High" : score > 30 ? "Medium" : "Low",
        verdict: score > 60 ? "Dangerous" : score > 30 ? "Suspicious" : "Safe",
      });
      setLoading(false);
    }, 1300);
  };

  const highlight = (text: string, words: string[]) => {
    if (!words.length) return text;
    const re = new RegExp(`(${words.join("|")})`, "gi");
    return text.split(re).map((part, i) =>
      words.some(w => part.toLowerCase() === w.toLowerCase())
        ? <mark key={i} className="bg-destructive/30 text-destructive px-1 rounded">{part}</mark>
        : <span key={i}>{part}</span>
    );
  };

  const verdictColor = result?.verdict === "Dangerous" ? "text-destructive bg-destructive/10 border-destructive/30"
    : result?.verdict === "Suspicious" ? "text-warning bg-warning/10 border-warning/30"
    : "text-success bg-success/10 border-success/30";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl glass max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><MessageSquare className="h-5 w-5 text-accent" />SMS Phishing Analyzer</DialogTitle>
          <DialogDescription>NLP-powered phishing detection with keyword & URL analysis</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => { setSms(SAMPLE_SMS.clean); setResult(null); }}>Sample: Clean</Button>
            <Button size="sm" variant="outline" onClick={() => { setSms(SAMPLE_SMS.phishing); setResult(null); }}>Sample: Phishing</Button>
            <Button size="sm" variant="outline" onClick={() => { setSms(SAMPLE_SMS.otpScam); setResult(null); }}>Sample: OTP Scam</Button>
          </div>
          <Textarea value={sms} onChange={e => setSms(e.target.value)} placeholder="Paste SMS message here..." className="min-h-[140px]" />

          {result && (
            <div className="space-y-4 animate-slide-up">
              <div className="p-4 rounded-lg border border-primary/10 bg-card/30 text-sm">
                {highlight(sms, result.matched)}
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-lg border border-destructive/20 bg-destructive/5 text-center">
                  <div className="text-2xl font-bold text-destructive">{result.probability}%</div>
                  <p className="text-xs text-muted-foreground">Phishing Probability</p>
                </div>
                <div className="p-3 rounded-lg border border-warning/20 bg-warning/5 text-center">
                  <div className="text-2xl font-bold text-warning">{result.senderRisk}</div>
                  <p className="text-xs text-muted-foreground">Sender Risk</p>
                </div>
                <div className={`p-3 rounded-lg border text-center ${verdictColor}`}>
                  <div className="text-2xl font-bold">{result.verdict}</div>
                  <p className="text-xs opacity-80">Verdict</p>
                </div>
              </div>

              {result.matched.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm mb-2">Suspicious Keywords ({result.matched.length})</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.matched.map((m, i) => <span key={i} className="px-2 py-1 rounded bg-destructive/20 text-destructive text-xs font-medium">{m}</span>)}
                  </div>
                </div>
              )}

              {result.urls.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm mb-2">URL Analysis ({result.urls.length})</h4>
                  {result.urls.map((u, i) => (
                    <div key={i} className="p-2 rounded bg-warning/10 border border-warning/20 text-xs font-mono break-all">
                      {u} <span className="ml-2 text-warning font-semibold">⚠ Risky domain</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="hero" onClick={analyze} disabled={!sms.trim() || loading}>
            {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyzing...</> : <><ShieldAlert className="mr-2 h-4 w-4" />Analyze Message</>}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SmsAnalyzeModal;
