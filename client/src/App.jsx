import React from "react";
import AppRouter from "@/router";
import { AuthProvider } from "@/context/AuthContext";
import { SocketProvider } from "@/context/SocketContext";
import { ThemeProvider } from "@/context/ThemeContext";
import DemoNotice, { IS_DEMO } from "@/components/ui/DemoNotice";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SocketProvider>
          <AppRouter />
          {IS_DEMO && <DemoNotice />}
        </SocketProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
