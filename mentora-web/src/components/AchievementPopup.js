import { useContext, useEffect, useState } from "react";
import { GameContext } from "../context/GameContext";
import "../styles/popup.css";

function AchievementPopup() {
  const { lastBadge, setLastBadge } = useContext(GameContext);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (lastBadge) {
      setShow(true);

      const t = setTimeout(() => {
        setShow(false);
        setLastBadge(null);
      }, 3000);

      return () => clearTimeout(t);
    }
  }, [lastBadge, setLastBadge]);

  if (!show || !lastBadge) return null;

  return (
    <div className="popup">
      🎉 Achievement Unlocked: {lastBadge}
    </div>
  );
}

export default AchievementPopup;
