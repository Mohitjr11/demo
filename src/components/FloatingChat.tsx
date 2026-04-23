import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

interface Message { role: "user" | "ai"; text: string; }

const adminQuickQs = [
  "Why did fraud spike at 2pm?",
  "Which model has lowest accuracy?",
  "Top fraud locations this week?",
  "How many alerts are critical?",
];
const customerQuickQs = [
  "Was my last transaction safe?",
  "What is UPI fraud?",
  "How do I report fraud?",
  "Is this SMS phishing?",
];

const adminAnswers: Record<string, string> = {
  "spike": "The 2pm spike was caused by a coordinated attack from 3 IP ranges in the APAC region targeting credit card endpoints. Our detection caught 87.5% of attempts. I've already isolated the source IPs.",
  "model": "The Transaction Anomaly Detection model currently has the lowest accuracy at 97.6%. I recommend retraining it with last week's labeled data — this should boost accuracy by ~1.2%.",
  "location": "Top 3 fraud locations this week: Mumbai (234 cases), Delhi (189 cases), Bangalore (156 cases). Mumbai shows a 23% increase vs last week.",
  "alert": "There are 4 active critical alerts requiring immediate attention. The most urgent is the credit card spike from 5 minutes ago.",
};

const customerAnswers: Record<string, string> = {
  "transaction": "Yes! Your last 5 transactions are all safe ✓. We monitored each one in real-time and found no suspicious patterns. Your account is protected.",
  "upi": "UPI fraud happens when scammers trick you into sending money or sharing your UPI PIN. Common tricks: fake 'refund' requests, QR codes that ask you to PAY (not receive), and pretending to be from your bank. Never share your UPI PIN!",
  "report": "Easy! Tap 'Report SMS' in the menu to report a suspicious SMS, or 'Check Transaction' to verify a payment. For urgent fraud, call your bank immediately and we'll auto-flag your account.",
  "phishing": "If an SMS asks you to click a link, share OTP, or 'verify' your account urgently — it's almost always phishing. Real banks never ask for your PIN or OTP. Paste it on the 'Report SMS' page and I'll analyze it for you.",
};

const findAnswer = (q: string, isAdmin: boolean): string => {
  const lower = q.toLowerCase();
  const map = isAdmin ? adminAnswers : customerAnswers;
  for (const [key, val] of Object.entries(map)) {
    if (lower.includes(key)) return val;
  }
  return isAdmin
    ? "I can analyze fraud patterns, model performance, and alerts. Try asking about specific incidents, model accuracy, or geographic trends."
    : "I'm here to help keep you safe! I can explain fraud types, check your transactions, or help you report suspicious activity. What would you like to know?";
};

const FloatingChat = ({ variant }: { variant: "admin" | "customer" }) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const isAdmin = variant === "admin";

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{
        role: "ai",
        text: isAdmin
          ? "👋 Hi Admin! I'm your AI Fraud Analyst. Ask me about fraud trends, model performance, or specific incidents."
          : "👋 Hi! I'm your personal security assistant. I can help check transactions, explain fraud, or report suspicious SMS. How can I help?",
      }]);
    }
  }, [open, isAdmin, messages.length]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "ai", text: findAnswer(text, isAdmin) }]);
      setTyping(false);
    }, 900);
  };

  const quickQs = isAdmin ? adminQuickQs : customerQuickQs;
  const accentClass = isAdmin ? "from-primary to-accent" : "from-accent to-primary";

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-br ${accentClass} glow-primary hover-glow transition-transform hover:scale-110`}
        aria-label="Open chat"
      >
        {open ? <X className="h-6 w-6 text-primary-foreground" /> : <MessageCircle className="h-6 w-6 text-primary-foreground" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[500px] glass border border-primary/20 rounded-2xl shadow-2xl flex flex-col animate-slide-up">
          <div className="p-4 border-b border-primary/10 flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-gradient-to-br ${accentClass}`}>
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold">{isAdmin ? "Ask AI" : "Help me"}</h3>
              <p className="text-xs text-muted-foreground">{isAdmin ? "Fraud Intelligence Assistant" : "Your Security Helper"}</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  m.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-muted/50 rounded-bl-sm"
                }`}>{m.text}</div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-muted/50 p-3 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.15s" }} />
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {messages.length <= 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {quickQs.map(q => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                >{q}</button>
              ))}
            </div>
          )}

          <div className="p-3 border-t border-primary/10 flex gap-2">
            <Input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send(input)}
              placeholder="Type a message..."
              className="text-sm"
            />
            <Button size="icon" variant="hero" onClick={() => send(input)}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingChat;
