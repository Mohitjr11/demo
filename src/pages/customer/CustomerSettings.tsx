import { useState } from "react";
import CustomerLayout from "@/components/CustomerLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Lock, Smartphone, Monitor, LogOut, Download, CreditCard } from "lucide-react";
import { toast } from "sonner";

const CustomerSettings = () => {
  const [twoFA, setTwoFA] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);

  const sessions = [
    { id: 1, device: "Chrome on Windows", location: "Mumbai", current: true, time: "Active now" },
    { id: 2, device: "Safari on iPhone", location: "Mumbai", current: false, time: "2 hours ago" },
    { id: 3, device: "Chrome on Android", location: "Pune", current: false, time: "Yesterday" },
  ];

  const linkedAccounts = [
    { bank: "HDFC Bank", type: "Savings", last4: "4567" },
    { bank: "ICICI Bank", type: "Credit Card", last4: "8821" },
    { bank: "Axis Bank", type: "UPI", last4: "—" },
  ];

  return (
    <CustomerLayout>
      <div className="space-y-6 animate-slide-up max-w-3xl">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Security Settings</h1>
          <p className="text-muted-foreground mt-2">Manage your account security and notification preferences</p>
        </div>

        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Lock className="h-5 w-5 text-primary" />Two-Factor Authentication</CardTitle>
            <CardDescription>Extra protection on every login</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">2FA via SMS</p>
                <p className="text-sm text-muted-foreground">Get a code on your phone for every login</p>
              </div>
              <Switch checked={twoFA} onCheckedChange={(v) => { setTwoFA(v); toast.success(v ? "2FA enabled" : "2FA disabled"); }} />
            </div>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader><CardTitle>Notification Preferences</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Email alerts", val: emailNotif, set: setEmailNotif },
              { label: "SMS alerts", val: smsNotif, set: setSmsNotif },
              { label: "Push notifications", val: pushNotif, set: setPushNotif },
            ].map(n => (
              <div key={n.label} className="flex items-center justify-between">
                <Label>{n.label}</Label>
                <Switch checked={n.val} onCheckedChange={n.set} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader><CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5 text-accent" />Linked Accounts</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {linkedAccounts.map((a, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-primary/10">
                <div>
                  <p className="font-medium">{a.bank}</p>
                  <p className="text-sm text-muted-foreground">{a.type} {a.last4 !== "—" && `••••${a.last4}`}</p>
                </div>
                <Button variant="ghost" size="sm">Manage</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader><CardTitle>Active Sessions</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {sessions.map(s => (
              <div key={s.id} className="flex items-center justify-between p-3 rounded-lg border border-primary/10">
                <div className="flex items-center gap-3">
                  {s.device.includes("iPhone") || s.device.includes("Android") ? <Smartphone className="h-5 w-5" /> : <Monitor className="h-5 w-5" />}
                  <div>
                    <p className="font-medium">{s.device} {s.current && <span className="text-xs text-success">(Current)</span>}</p>
                    <p className="text-xs text-muted-foreground">{s.location} • {s.time}</p>
                  </div>
                </div>
                {!s.current && (
                  <Button variant="ghost" size="sm" onClick={() => toast.success("Session ended")}>
                    <LogOut className="h-3 w-3 mr-1" />Log Out
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <Button variant="outline" className="w-full" onClick={() => toast.success("Security report downloaded", { description: "Check your downloads folder." })}>
          <Download className="mr-2 h-4 w-4" />Download My Security Report
        </Button>
      </div>
    </CustomerLayout>
  );
};

export default CustomerSettings;
