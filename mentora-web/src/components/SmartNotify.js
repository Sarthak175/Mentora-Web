import { useContext, useEffect } from "react";
import { PreferenceContext } from "../context/PreferenceContext";

function SmartNotify() {

  const { notifications } = useContext(PreferenceContext);

  useEffect(() => {

    if (!("Notification" in window)) return;

    if (Notification.permission === "default") {
      Notification.requestPermission();
    }

  }, []);

  useEffect(() => {

    if (!notifications?.videos) return;
    if (Notification.permission !== "granted") return;

    const timer = setTimeout(() => {
      new Notification(
        "Mentora Smart Suggestion",
        {
          body: "New recommended study videos available 📺"
        }
      );
    }, 20000);

    return () => clearTimeout(timer);

  }, [notifications]);

  return null;
}

export default SmartNotify;
