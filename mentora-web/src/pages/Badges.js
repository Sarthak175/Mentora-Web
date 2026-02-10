import { useContext } from "react";
import { GameContext } from "../context/GameContext";
import "../styles/badges.css";

function Badges() {
  const { badges, points, streak } = useContext(GameContext);

  return (
    <div>
      <h2>Achievements & Badges</h2>

      <div className="stats-row">
        <div className="stat-box">
          ⭐ Points
          <div className="big">{points}</div>
        </div>

        <div className="stat-box">
          🔥 Streak
          <div className="big">{streak}</div>
        </div>
      </div>

      <h3>Unlocked Badges</h3>

      {badges.length === 0 && (
        <p>No badges yet — complete assignments to unlock.</p>
      )}

      <div className="badge-grid">
        {badges.map((b, i) => (
          <div key={i} className="badge-card">
            🏅 {b}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Badges;
