import { useEffect, useState } from "react";
import CustomerLayout from "@/components/CustomerLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, CheckCircle, AlertTriangle, MapPin, ArrowRight, Search, MessageSquare, Lock, Sparkles, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { INDIAN_NAMES, MERCHANTS, formatINR, randomChoice, randomInt } from "@/lib/indianData";

const tips = [
  { title: "Never share your OTP", desc: "Banks NEVER ask for OTP. If anyone calls asking for OTP — it's a scam. Hang up immediately." },
  { title: "Check before you click", desc: "Suspicious SMS with links? Don't click. Use our 'Report SMS' tool to verify safety first." },
  { title: "Enable 2FA everywhere", desc: "Two-factor authentication blocks 99.9% of automated attacks. Turn it on for every important account." },
];

const generateRecentTxns = () => Array.from({ length: 6 }).map((_, i) => {
  const status = i === 1 ? "Suspicious" : i === 4 ? "Blocked" : "Safe";
  const date = new Date(Date.now() - i * 86400000 * (1 + Math.random()));
  return {
    id: i,
    date: date.toLocaleDateString("en-IN"),
    merchant: randomChoice(MERCHANTS),
    amount: formatINR(randomInt(150, 12000)),
    channel: randomChoice(["UPI", "Credit Card", "Net Banking", "Debit Card"]),
    status,
  };
});

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const [name] = useState(() => randomChoice(INDIAN_NAMES));
  const [txns] = useState(generateRecentTxns);
  const [tipIdx, setTipIdx] = useState(0);
  const [securityScore] = useState(() => randomInt(82, 96));

  useEffect(() => {
    const t = setInterval(() => setTipIdx(i => (i + 1) % tips.length), 5000);
    return () => clearInterval(t);
  }, []);

  const lastLogin = `${randomChoice(["Mumbai", "Delhi", "Bangalore"])} • ${new Date(Date.now() - randomInt(1, 8) * 3600000).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`;

  const stats = [
    { label: "Transactions Monitored", value: randomInt(45, 120), sub: "this month", icon: Shield, color: "text-accent" },
    { label: "Fraud Attempts Blocked", value: randomInt(2, 8), sub: "on your account", icon: AlertTriangle, color: "text-success" },
    { label: "Security Score", value: `${securityScore}/100`, sub: "excellent", icon: TrendingUp, color: "text-primary" },
    { label: "Last Login", value: lastLogin, sub: "verified device", icon: MapPin, color: "text-muted-foreground" },
  ];

  const statusColor = (s: string) => s === "Safe" ? "text-success bg-success/10" : s === "Suspicious" ? "text-warning bg-warning/10" : "text-destructive bg-destructive/10";
  const statusIcon = (s: string) => s === "Safe" ? "✓" : s === "Suspicious" ? "⚠" : "✗";

  return (
    <CustomerLayout>
      <div className="space-y-8 animate-slide-up">
        {/* Welcome */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, <span className="text-gradient">{name.split(" ")[0]}</span></h1>
            <p className="text-muted-foreground mt-1">Here's your account safety overview</p>
          </div>
          <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-success/20 text-success border border-success/30">
            <CheckCircle className="h-5 w-5" />
            <span className="font-semibold">Your account is Secure 🟢</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <Card key={s.label} className="glass hover-glow transition-all" style={{ animationDelay: `${i * 0.1}s` }}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-muted-foreground">{s.label}</p>
                    <p className="text-2xl font-bold mt-2 truncate">{s.value}</p>
                    <p className={`text-xs mt-1 ${s.color}`}>{s.sub}</p>
                  </div>
                  <div className="p-3 rounded-full bg-gradient-to-br from-accent/20 to-primary/20">
                    <s.icon className="h-5 w-5 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Security Score Gauge */}
        <Card className="glass">
          <CardContent className="p-6 flex items-center gap-6">
            <div className="relative w-32 h-32 flex-shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="40" stroke="hsl(var(--muted))" strokeWidth="8" fill="none" />
                <circle
                  cx="50" cy="50" r="40"
                  stroke="hsl(var(--success))"
                  strokeWidth="8" fill="none"
                  strokeDasharray={`${(securityScore / 100) * 251.2} 251.2`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-success">{securityScore}</span>
                <span className="text-xs text-muted-foreground">/ 100</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold">Your Security Score</h3>
              <p className="text-muted-foreground mt-1">Excellent! You're well-protected. Keep 2FA enabled and review security tips weekly.</p>
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="glass">
          <CardHeader>
            <CardTitle>My Recent Transactions</CardTitle>
            <CardDescription>Last few transactions monitored by Titanium AI</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-primary/10 text-left text-muted-foreground">
                    <th className="py-3">Date</th>
                    <th className="py-3">Merchant</th>
                    <th className="py-3">Amount</th>
                    <th className="py-3">Channel</th>
                    <th className="py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {txns.map(t => (
                    <tr key={t.id} className="border-b border-primary/5 hover:bg-primary/5">
                      <td className="py-3">{t.date}</td>
                      <td className="py-3 font-medium">{t.merchant}</td>
                      <td className="py-3">{t.amount}</td>
                      <td className="py-3 text-muted-foreground">{t.channel}</td>
                      <td className="py-3 text-right">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusColor(t.status)}`}>
                          <span>{statusIcon(t.status)}</span> {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Tips + Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="glass border-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent" />
                Security Tip of the Moment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div key={tipIdx} className="animate-slide-up">
                <h4 className="font-semibold text-lg">{tips[tipIdx].title}</h4>
                <p className="text-muted-foreground mt-2">{tips[tipIdx].desc}</p>
              </div>
              <div className="flex gap-1 mt-4">
                {tips.map((_, i) => (
                  <span key={i} className={`h-1 flex-1 rounded ${i === tipIdx ? "bg-accent" : "bg-muted"}`} />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-20 flex-col" onClick={() => navigate("/customer/check")}>
                <Search className="h-5 w-5 mb-1" /><span className="text-xs">Check Transaction</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col" onClick={() => navigate("/customer/report-sms")}>
                <MessageSquare className="h-5 w-5 mb-1" /><span className="text-xs">Report SMS</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col" onClick={() => navigate("/customer/alerts")}>
                <AlertTriangle className="h-5 w-5 mb-1" /><span className="text-xs">My Alerts</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col" onClick={() => navigate("/customer/settings")}>
                <Lock className="h-5 w-5 mb-1" /><span className="text-xs">Security Settings</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </CustomerLayout>
  );
};

export default CustomerDashboard;
