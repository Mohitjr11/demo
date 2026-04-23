import { useState } from "react";
import { Shield, Home, Search, MessageSquare, Bell, Settings, LogOut, RefreshCcw } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useRole } from "@/contexts/RoleContext";
import FloatingChat from "@/components/FloatingChat";

const CustomerLayout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { switchRole } = useRole();

  const items = [
    { name: "My Dashboard", href: "/customer", icon: Home },
    { name: "Check Transaction", href: "/customer/check", icon: Search },
    { name: "Report SMS", href: "/customer/report-sms", icon: MessageSquare },
    { name: "My Alerts", href: "/customer/alerts", icon: Bell },
    { name: "Security Settings", href: "/customer/settings", icon: Settings },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <div className="min-h-screen bg-background">
      <aside className={`fixed left-0 top-0 z-40 h-screen transition-all duration-300 ${sidebarOpen ? "w-64" : "w-16"} glass border-r border-accent/10`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-accent/10">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-accent to-primary rounded-lg glow-primary">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              {sidebarOpen && (
                <div>
                  <h1 className="text-xl font-bold text-gradient">Titanium</h1>
                  <p className="text-xs text-muted-foreground">My Protection</p>
                </div>
              )}
            </div>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            {items.map((item) => (
              <button
                key={item.name}
                onClick={() => navigate(item.href)}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 ${
                  isActive(item.href)
                    ? "bg-accent/20 text-accent border border-accent/30"
                    : "hover:bg-accent/10 text-muted-foreground hover:text-accent"
                }`}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {sidebarOpen && <span className="font-medium">{item.name}</span>}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-accent/10 space-y-2">
            <button
              onClick={() => { switchRole(); navigate("/"); }}
              className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-primary hover:bg-primary/10 transition-all duration-200"
            >
              <RefreshCcw className="h-5 w-5 flex-shrink-0" />
              {sidebarOpen && <span className="font-medium">Switch Role</span>}
            </button>
            <button
              onClick={() => { switchRole(); navigate("/"); }}
              className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-all duration-200"
            >
              <LogOut className="h-5 w-5 flex-shrink-0" />
              {sidebarOpen && <span className="font-medium">Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      <div className={`transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"}`}>
        <header className="h-16 glass border-b border-accent/10 flex items-center justify-between px-6">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-accent/10 rounded-lg">
            <Home className="h-5 w-5" />
          </button>
          <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-success/20 text-success text-sm font-medium">
            <Shield className="h-4 w-4" />
            <span>Account Secure</span>
          </div>
        </header>
        <main className="p-6">{children}</main>
      </div>

      <FloatingChat variant="customer" />
    </div>
  );
};

export default CustomerLayout;
