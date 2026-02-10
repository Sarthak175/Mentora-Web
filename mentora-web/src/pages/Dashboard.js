import { useContext } from "react";
import { GameContext } from "../context/GameContext";
import { PreferenceContext } from "../context/PreferenceContext";

import TopicSelector from "../components/TopicSelector";
import StudyVideos from "../components/StudyVideos";
import ActivityFeed from "../components/ActivityFeed";
import CourseTiles from "../components/CourseTiles";

import "../styles/dashboard2.css";
import "../styles/topicselector.css";

function Dashboard() {
  const { points, streak, badges } = useContext(GameContext);
  const { topic } = useContext(PreferenceContext);

  const progress = Math.min(points, 300);
  const progressPct = (progress / 300) * 100;

  return (
    <div className="dash2">

      {/* HERO */}
      <div className="ui-card hero-card">
        <div>
          <h2>Welcome back 👋</h2>
          <p className="muted">
            Stay consistent — your streak builds your success
          </p>
        </div>

        <div className="hero-stats">
          🔥 {streak} &nbsp; ⭐ {points} &nbsp; 🏅 {badges.length}
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="stat-grid">

        <div className="ui-card stat-card">
          <div className="stat-label">Current Streak</div>
          <div className="stat-value">
            {streak === 0 ? "Start 🚀" : streak}
          </div>
        </div>

        <div className="ui-card stat-card">
          <div className="stat-label">Total Points</div>
          <div className="stat-value">
            {points === 0 ? "--" : points}
          </div>
        </div>

        <div className="ui-card stat-card">
          <div className="stat-label">Badges Earned</div>
          <div className="stat-value">
            {badges.length}
          </div>
        </div>

      </div>

      {/* MAIN GRID */}
      <div className="dash2-grid">

        {/* LEFT COLUMN */}
        <div className="left-col">

          {/* PROGRESS CARD */}
          <div className="ui-card progress-card">
            <h3>Progress Target</h3>

            <div className="progress-big">
              {progress}/300
            </div>

            <div className="bar">
              <div
                className="bar-fill"
                style={{ width: progressPct + "%" }}
              />
            </div>

            <div className="muted">
              Based on completed assignments
            </div>
          </div>

          {/* TOPIC SELECTOR */}
          <div className="ui-card">
            <h3>Focus Topic</h3>
            <TopicSelector />
          </div>

          {/* COURSE TILES */}
          <div className="ui-card">
            <h3>Courses</h3>
            <CourseTiles />
          </div>

          {/* STUDY VIDEOS */}
          <div className="ui-card">
            <h3>Recommended Videos — {topic}</h3>
            <StudyVideos topic={topic} />
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="right-col">

          {/* TODAY FOCUS */}
          <div className="ui-card">
            <h3>Today Focus</h3>

            <div className="schedule-item">
              📘 Complete pending assignments
            </div>

            <div className="schedule-item">
              ⏱️ 25-minute focus block
            </div>

            <div className="schedule-item">
              🔁 Quick revision
            </div>
          </div>
{/* QUICK ACTIONS */}
<div className="ui-card">
  <h3>Quick Actions</h3>

  <div className="quick-actions">
    <button>Add Assignment</button>
    <button>Start Focus</button>
    <button>View Planner</button>
  </div>
</div>

          {/* ACTIVITY FEED */}
          <ActivityFeed />

        </div>

      </div>
    </div>
  );
}

export default Dashboard;
