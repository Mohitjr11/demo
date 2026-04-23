import { useState } from "react";
import CustomerLayout from "@/components/CustomerLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, AlertTriangle, CheckCircle, Info, ChevronDown } from "lucide-react";

interface CAlert {
  id: number;
  title: string;
  type: "info" | "warning" | "danger";
  time: string;
  message: string;
  guidance: string;
}

const initial: CAlert[] = [
  { id: 1, title: "New device login detected", type: "info", time: "2 hours ago", message: "Someone signed in to your account from a new phone in Bangalore.", guidance: "If this was you, no action needed. If not, change your password immediately and call your bank to freeze the card." },
  { id: 2, title: "Suspicious transaction blocked", type: "danger", time: "Yesterday", message: "We blocked a ₹45,000 attempted transaction from an unknown merchant.", guidance: "We've already protected your money. Review the transaction in your bank app and report to your bank if you didn't initiate it." },
  { id: 3, title: "Weak password detected", type: "warning", time: "3 days ago", message: "Your password hasn't been updated in 6 months and is weak.", guidance: "Go to Security Settings and update your password. Use 12+ characters with numbers, symbols, and mixed case." },
];

const CustomerAlerts = () => {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [alerts, setAlerts] = useState(initial);

  const dismiss = (id: number) => setAlerts(prev => prev.filter(a => a.id !== id));

  const config = (t: string) => {
    if (t === "danger") return { icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10 border-destructive/30" };
    if (t === "warning") return { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10 border-warning/30" };
    return { icon: Info, color: "text-accent", bg: "bg-accent/10 border-accent/30" };
  };

  return (
    <CustomerLayout>
      <div className="space-y-6 animate-slide-up max-w-3xl">
        <div>
          <h1 className="text-3xl font-bold text-gradient">My Alerts</h1>
          <p className="text-muted-foreground mt-2">Important notifications about your account safety</p>
        </div>

        {alerts.length === 0 && (
          <Card className="glass">
            <CardContent className="p-12 text-center">
              <CheckCircle className="h-16 w-16 text-success mx-auto mb-4" />
              <h3 className="text-xl font-semibold">All Clear!</h3>
              <p className="text-muted-foreground mt-2">No alerts right now. Your account is safe and protected.</p>
            </CardContent>
          </Card>
        )}

        {alerts.map(alert => {
          const c = config(alert.type);
          const Icon = c.icon;
          const isOpen = expanded === alert.id;
          return (
            <Card key={alert.id} className={`glass border ${c.bg} transition-all`}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Icon className={`h-6 w-6 ${c.color} flex-shrink-0 mt-1`} />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-lg">{alert.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => dismiss(alert.id)}>Dismiss</Button>
                    </div>
                    <p className="mt-3">{alert.message}</p>
                    <button
                      onClick={() => setExpanded(isOpen ? null : alert.id)}
                      className="mt-3 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                    >
                      What should I do? <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && (
                      <div className="mt-3 p-4 rounded-lg bg-card/50 border border-primary/10 animate-slide-up">
                        <p className="text-sm">{alert.guidance}</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </CustomerLayout>
  );
};

export default CustomerAlerts;
