import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface ControlPanelContextType {
  isCollapsed: boolean;
  toggleCollapse: () => void;
  panelWidth: number;
}

const ControlPanelContext = createContext<ControlPanelContextType | undefined>(undefined);

export function ControlPanelProvider({ children }: { children: ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const savedState = localStorage.getItem("controlPanelCollapsed");
    if (savedState !== null) {
      setIsCollapsed(savedState === "true");
    }
  }, []);

  const toggleCollapse = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    localStorage.setItem("controlPanelCollapsed", String(newState));
  };

  const panelWidth = isCollapsed ? 64 : 256; // 16 = 64px (w-16), 64 = 256px (w-64)

  return (
    <ControlPanelContext.Provider value={{ isCollapsed, toggleCollapse, panelWidth }}>
      {children}
    </ControlPanelContext.Provider>
  );
}

export function useControlPanel() {
  const context = useContext(ControlPanelContext);
  if (context === undefined) {
    throw new Error("useControlPanel must be used within a ControlPanelProvider");
  }
  return context;
}

