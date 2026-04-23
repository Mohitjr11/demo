import { useEffect, useState } from "react";
import { useRole } from "@/contexts/RoleContext";
import { Bell, Volume2, VolumeX, Activity, ChevronDown, Shield, RefreshCcw } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useNavigate } from "react-router-dom";

const SYSTEMS = [
  { name: "API Server", latency: 45, status: "operational" },
  { name: "Database", latency: 12, status: "operational" },
  { name: "AI Models", latency: 320, status: "operational" },
  { name: "Alert System", latency: 8, status: "operational" },
];

const HeaderControls = () => {
  const { voiceAlerts, setVoiceAlerts, notificationCount, resetNotifications, switchRole } = useRole();
  const navigate = useNavigate();
  const [latencies, setLatencies] = useState(SYSTEMS.map(s => s.latency));

  useEffect(() => {
    const t = setInterval(() => {
      setLatencies(prev => prev.map((l, i) => Math.max(5, l + Math.round((Math.random() - 0.5) * 20))));
    }, 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex items-center gap-2">
      {/* Voice toggle */}
      <button
        onClick={() => setVoiceAlerts(!voiceAlerts)}
        className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
        title={voiceAlerts ? "Voice alerts on" : "Voice alerts off"}
      >
        {voiceAlerts ? <Volume2 className="h-4 w-4 text-success" /> : <VolumeX className="h-4 w-4 text-muted-foreground" />}
      </button>

      {/* Bell with count */}
      <button onClick={resetNotifications} className="relative p-2 hover:bg-primary/10 rounded-lg transition-colors">
        <Bell className="h-4 w-4" />
        {notificationCount > 0 && (
          <span className="absolute -top-1 -right-1 h-4 min-w-[16px] px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center animate-pulse">
            {notificationCount}
          </span>
        )}
      </button>

      {/* System Status popover */}
      <Popover>
        <PopoverTrigger asChild>
          <button className="security-badge flex items-center gap-1 cursor-pointer hover-glow">
            <Shield className="h-4 w-4" />
            <span>System Online</span>
            <ChevronDown className="h-3 w-3" />
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-72 glass">
          <h4 className="font-semibold text-sm mb-3 flex items-center gap-2"><Activity className="h-4 w-4 text-success" />System Status</h4>
          <div className="space-y-2">
            {SYSTEMS.map((s, i) => (
              <div key={s.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-success rounded-full animate-pulse" />{s.name}
                </span>
                <span className="text-xs font-mono text-muted-foreground">{latencies[i]}ms</span>
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      {/* Switch role */}
      <button
        onClick={() => { switchRole(); navigate("/"); }}
        className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
        title="Switch role"
      >
        <RefreshCcw className="h-4 w-4" />
      </button>
    </div>
  );
};

export default HeaderControls;
