import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Role = "admin" | "customer" | null;

interface RoleContextType {
  role: Role;
  setRole: (r: Role) => void;
  switchRole: () => void;
  simulationMode: boolean;
  setSimulationMode: (b: boolean) => void;
  voiceAlerts: boolean;
  setVoiceAlerts: (b: boolean) => void;
  notificationCount: number;
  bumpNotification: () => void;
  resetNotifications: () => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRoleState] = useState<Role>(() => {
    if (typeof window === "undefined") return null;
    return (sessionStorage.getItem("titanium_role") as Role) || null;
  });
  const [simulationMode, setSimulationMode] = useState(false);
  const [voiceAlerts, setVoiceAlerts] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);

  const setRole = (r: Role) => {
    setRoleState(r);
    if (r) sessionStorage.setItem("titanium_role", r);
    else sessionStorage.removeItem("titanium_role");
  };

  const switchRole = () => {
    setRole(null);
  };

  const bumpNotification = () => setNotificationCount((c) => c + 1);
  const resetNotifications = () => setNotificationCount(0);

  return (
    <RoleContext.Provider
      value={{
        role,
        setRole,
        switchRole,
        simulationMode,
        setSimulationMode,
        voiceAlerts,
        setVoiceAlerts,
        notificationCount,
        bumpNotification,
        resetNotifications,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
};
