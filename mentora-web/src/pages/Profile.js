import { useContext } from "react";
import { GameContext } from "../context/GameContext";
import { PreferenceContext } from "../context/PreferenceContext";

function Profile() {

  const { points, streak, badges } = useContext(GameContext);
  const { interests, setInterests } = useContext(PreferenceContext);

  const topics = [
    "mathematics",
    "physics",
    "programming",
    "chemistry",
    "biology"
  ];

  function toggleInterest(name) {
    if (interests.includes(name)) {
      setInterests(interests.filter(i => i !== name));
    } else {
      setInterests([...interests, name]);
    }
  }

  function shareAchievement() {
    alert("Sharing will be enabled with backend integration 🚀");
  }

  return (
    <div>

      <h2>Profile & Achievements</h2>

      {/* stats */}
      <div className="stat-grid">

        <div className="ui-card">
          <h3>Points</h3>
          <div className="stat-value">{points}</div>
        </div>

        <div className="ui-card">
          <h3>Streak</h3>
          <div className="stat-value">{streak}</div>
        </div>

        <div className="ui-card">
          <h3>Badges</h3>
          <div className="stat-value">{badges.length}</div>
        </div>

      </div>

      {/* badges */}
      <div className="ui-card">
        <h3>Badges Earned</h3>

        {badges.length === 0 && (
          <div className="muted">No badges yet</div>
        )}

        <div className="badge-list">
          {badges.map(b => (
            <div key={b} className="badge-pill">
              🏅 {b}
            </div>
          ))}
        </div>

        <button onClick={shareAchievement}>
          Share Achievements
        </button>
      </div>

      {/* interests */}
      <div className="ui-card">
        <h3>Study Interests</h3>

        <div className="topic-row">
          {topics.map(t => (
            <button
              key={t}
              className={
                interests.includes(t)
                  ? "topic-btn active"
                  : "topic-btn"
              }
              onClick={() => toggleInterest(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Profile;
