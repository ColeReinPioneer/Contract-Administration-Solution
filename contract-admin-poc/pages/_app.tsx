import type { AppProps } from "next/app";
import "../styles/globals.css";
import Navbar from "../components/Navbar";
import ControlPanel from "../components/ControlPanel";
import { ControlPanelProvider, useControlPanel } from "../contexts/ControlPanelContext";

function MainContent({ Component, pageProps }: AppProps) {
  const { panelWidth } = useControlPanel();
  
  return (
    <div 
      style={{ 
        marginRight: `${panelWidth}px`, 
        transition: "margin-right 0.3s ease",
        minHeight: "calc(100vh - 4rem)"
      }}
    >
      <Component {...pageProps} />
    </div>
  );
}

export default function App(appProps: AppProps) {
  return (
    <ControlPanelProvider>
      <Navbar />
      <div className="relative">
        <MainContent {...appProps} />
        <ControlPanel />
      </div>
    </ControlPanelProvider>
  );
}

