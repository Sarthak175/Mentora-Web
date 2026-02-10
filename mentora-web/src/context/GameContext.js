import { createContext, useEffect, useState } from "react";

export const GameContext = createContext();

export function GameProvider({ children }) {

  /* =========================
     Persistent Base State
  ========================== */

  const [completedCount, setCompletedCount] = useState(
    () => Number(localStorage.getItem("mentora_completed") || 0)
  );

  const [streak, setStreak] = useState(
    () => Number(localStorage.getItem("mentora_streak") || 0)
  );

  const [badges, setBadges] = useState(
    () => JSON.parse(localStorage.getItem("mentora_badges") || "[]")
  );

  const [contentCount, setContentCount] = useState(
    () => Number(localStorage.getItem("mentora_content") || 0)
  );

  const [lastBadge, setLastBadge] = useState(null);

  const POINTS_PER_TASK = 50;

  /* =========================
     Persistence Sync
  ========================== */

  useEffect(() => {
    localStorage.setItem("mentora_completed", completedCount);
  }, [completedCount]);

  useEffect(() => {
    localStorage.setItem("mentora_streak", streak);
  }, [streak]);

  useEffect(() => {
    localStorage.setItem(
      "mentora_badges",
      JSON.stringify(badges)
    );
  }, [badges]);

  useEffect(() => {
    localStorage.setItem("mentora_content", contentCount);
  }, [contentCount]);

  /* =========================
     Activity Logger
  ========================== */

  function logActivity(text) {
    const prev = JSON.parse(
      localStorage.getItem("mentora_activity") || "[]"
    );

    prev.unshift({
      text,
      time: new Date().toLocaleTimeString()
    });

    localStorage.setItem(
      "mentora_activity",
      JSON.stringify(prev.slice(0, 25))
    );
  }

  /* =========================
     Assignment Completion
  ========================== */

  function completeAssignment() {
    setCompletedCount(prev => {
      const newCount = prev + 1;

      setStreak(s => s + 1);
      logActivity("Completed an assignment");

      checkAssignmentBadges(newCount);

      return newCount;
    });
  }

  /* =========================
     Assignment Badge Rules
  ========================== */

  function checkAssignmentBadges(count) {
    let newBadge = null;

    if (count === 1) newBadge = "First Win";
    if (count === 5) newBadge = "Consistent Starter";
    if (count === 10) newBadge = "Focus Master";
    if (count === 20) newBadge = "Streak Pro";

    if (newBadge && !badges.includes(newBadge)) {
      unlockBadge(newBadge);
    }
  }

  /* =========================
     Content Tracking (Videos/Reels)
  ========================== */

  function recordContentView(type) {
    setContentCount(c => {
      const newC = c + 1;

      logActivity(`Viewed ${type} content`);

      if (newC === 3) unlockBadge("Content Explorer");
      if (newC === 10) unlockBadge("Knowledge Seeker");

      return newC;
    });
  }

  /* =========================
     Badge Unlock Helper
  ========================== */

  function unlockBadge(name) {
    if (!badges.includes(name)) {
      setBadges(prev => [...prev, name]);
      setLastBadge(name);
      logActivity(`Unlocked badge: ${name}`);
    }
  }

  /* =========================
     Derived Values
  ========================== */

  const points = completedCount * POINTS_PER_TASK;

  /* =========================
     Provider
  ========================== */

  return (
    <GameContext.Provider value={{
      points,
      streak,
      badges,
      lastBadge,
      setLastBadge,
      completeAssignment,
      recordContentView
    }}>
      {children}
    </GameContext.Provider>
  );
}
