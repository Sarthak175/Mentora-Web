import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { GameProvider } from "./context/GameContext";
import { PreferenceProvider } from "./context/PreferenceContext";
import { ReminderProvider } from "./context/ReminderContext";
import { AssignmentProvider } from "./context/AssignmentContext";
import "./styles/ui.css";
import { ActivityProvider } from "./context/ActivityContext";

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <ActivityProvider>
  <ReminderProvider>
    <AssignmentProvider>
      <PreferenceProvider>
        <GameProvider>
          <App />
        </GameProvider>
      </PreferenceProvider>
    </AssignmentProvider>
  </ReminderProvider>
</ActivityProvider>

);
