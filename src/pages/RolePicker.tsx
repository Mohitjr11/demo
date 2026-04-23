import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Wrench, UserCheck, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useRole } from "@/contexts/RoleContext";

const RolePicker = () => {
  const navigate = useNavigate();
  const { setRole } = useRole();

  const choose = (r: "admin" | "customer") => {
    setRole(r);
    navigate(r === "admin" ? "/dashboard" : "/customer");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-security">
      <div className="text-center mb-12 animate-slide-up">
        <div className="inline-flex p-4 bg-gradient-primary rounded-2xl glow-primary mb-6">
          <Shield className="h-12 w-12 text-primary-foreground" />
        </div>
        <h1 className="text-5xl font-bold text-gradient mb-3">Titanium</h1>
        <p className="text-lg text-muted-foreground">AI-Powered Fraud Protection</p>
        <p className="text-sm text-muted-foreground mt-2">Choose how you'll use the platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
        <Card
          className="glass hover-glow cursor-pointer group transition-all duration-300 hover:scale-105 border-primary/20"
          onClick={() => choose("admin")}
        >
          <CardContent className="p-8 space-y-4">
            <div className="inline-flex p-4 bg-primary/20 rounded-xl group-hover:bg-primary/30 transition-colors">
              <Wrench className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">I'm an Admin / Organization</h2>
            <p className="text-muted-foreground">
              Bank, fintech, or enterprise managing fraud detection systems. Full access to AI models, system metrics, and security controls.
            </p>
            <Button variant="hero" className="w-full mt-4">
              Enter as Admin <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <Card
          className="glass hover-glow cursor-pointer group transition-all duration-300 hover:scale-105 border-accent/20"
          onClick={() => choose("customer")}
        >
          <CardContent className="p-8 space-y-4">
            <div className="inline-flex p-4 bg-accent/20 rounded-xl group-hover:bg-accent/30 transition-colors">
              <UserCheck className="h-10 w-10 text-accent" />
            </div>
            <h2 className="text-2xl font-bold">I'm a Customer / User</h2>
            <p className="text-muted-foreground">
              Individual checking account safety, transaction security, and reporting suspicious activity. Simple personal protection.
            </p>
            <Button variant="hero" className="w-full mt-4 bg-gradient-to-r from-accent to-primary">
              Enter as Customer <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <p className="text-xs text-muted-foreground mt-8">
        Demo mode — no login required. Your selection is saved for this session.
      </p>
    </div>
  );
};

export default RolePicker;
