import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { AuthProvider } from "./context/AuthContext";
import { EventsProvider } from "./context/EventsContext";

// AuthProvider ve EventsProvider uygulamayı sarar
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <EventsProvider>
        <App />
      </EventsProvider>
    </AuthProvider>
  </StrictMode>,
);
