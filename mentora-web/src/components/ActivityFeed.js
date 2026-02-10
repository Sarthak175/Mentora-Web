import { useEffect, useState } from "react";

function ActivityFeed() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("mentora_activity") || "[]"
    );
    setActivities(data);
  }, []);

  return (
    <div className="ui-card">
      <h3>Activity Feed</h3>

      {activities.length === 0 && (
        <div className="muted">No activity yet</div>
      )}

      {activities.map((a, i) => (
        <div key={i} className="activity-row">
          <div>{a.text}</div>
          <div className="small">{a.time}</div>
        </div>
      ))}
    </div>
  );
}

export default ActivityFeed;
