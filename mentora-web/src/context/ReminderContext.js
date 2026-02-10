import { createContext, useEffect, useState } from "react";

export const ReminderContext = createContext();

export function ReminderProvider({ children }) {
  const [reminderTime, setReminderTime] = useState("18:00");

  // ask notification permission once
  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission();
    }
  }, []);

  // daily reminder checker
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hhmm = now.toTimeString().slice(0,5);

      if (hhmm === reminderTime) {
        notify("📘 Mentora Reminder", "Time for your study session");
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [reminderTime]);

  function notify(title, body) {
    if (Notification.permission === "granted") {
      new Notification(title, { body });
    }
  }

  return (
    <ReminderContext.Provider value={{
      reminderTime,
      setReminderTime,
      notify
    }}>
      {children}
    </ReminderContext.Provider>
  );
}
