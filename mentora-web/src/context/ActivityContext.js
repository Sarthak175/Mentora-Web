import { createContext, useState } from "react";

export const ActivityContext = createContext();

export function ActivityProvider({ children }) {
  const [activities, setActivities] = useState([]);

  function logActivity(text) {
    setActivities(prev => [
      {
        text,
        time: new Date().toLocaleTimeString()
      },
      ...prev.slice(0, 20)
    ]);
  }

  return (
    <ActivityContext.Provider value={{
      activities,
      logActivity
    }}>
      {children}
    </ActivityContext.Provider>
  );
}
