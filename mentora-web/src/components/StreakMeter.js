import { useContext } from "react";
import { GameContext } from "../context/GameContext";
import "../styles/streak.css";

function StreakMeter() {
  const { streak } = useContext(GameContext);

  const MAX = 20; // milestone target
  const percent = Math.min((streak / MAX) * 100, 100);

  let level = "Starter";
  if (streak >= 5) level = "Building";
  if (streak >= 10) level = "Strong";
  if (streak >= 20) level = "Unstoppable";

  return (
    <div className="streak-box">
      <div className="streak-header">
        🔥 Streak Level: {level}
      </div>

      <div className="streak-bar">
        <div
          className="streak-fill"
          style={{ width: percent + "%" }}
        />
      </div>

      <div className="streak-text">
        {streak} day streak — next milestone at {MAX}
      </div>
    </div>
  );
}

export default StreakMeter;
