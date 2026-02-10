import { createContext, useEffect, useState } from "react";

export const PreferenceContext = createContext();

export function PreferenceProvider({ children }) {

  const [topic, setTopic] = useState(
    localStorage.getItem("mentora_topic") || "mathematics"
  );

  const [interests, setInterests] = useState(
    JSON.parse(localStorage.getItem("mentora_interests") || "[]")
  );

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("mentora_dark") === "true"
  );

  const [notifications, setNotifications] = useState(
    JSON.parse(localStorage.getItem("mentora_notify") || `{
      "reels": true,
      "videos": true,
      "reminders": true
    }`)
  );

  const [focusMode, setFocusMode] = useState(
    localStorage.getItem("mentora_focus") === "true"
  );

  /* persistence */

  useEffect(() => {
    localStorage.setItem("mentora_topic", topic);
  }, [topic]);

  useEffect(() => {
    localStorage.setItem(
      "mentora_interests",
      JSON.stringify(interests)
    );
  }, [interests]);

  useEffect(() => {
    localStorage.setItem("mentora_dark", darkMode);
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem(
      "mentora_notify",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("mentora_focus", focusMode);
  }, [focusMode]);

  return (
    <PreferenceContext.Provider value={{
      topic,
      setTopic,
      interests,
      setInterests,
      darkMode,
      setDarkMode,
      notifications,
      setNotifications,
      focusMode,
      setFocusMode
    }}>
      {children}
    </PreferenceContext.Provider>
  );
}
