import { useEffect, useState } from "react";
import { apiGetActivity } from "../services/api";
import "../styles/activity.css";

function Activity() {

  const [list, setList] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("mentora_userId");

    if (!userId) return;

    apiGetActivity(userId)
      .then(setList)
      .catch(() => setList([]));

  }, []);

  return (
    <div>

      <h2>Activity Feed</h2>

      <div className="ui-card">

        {list.length === 0 && (
          <div>No activity yet</div>
        )}

        {list.map(a => (
          <div key={a._id} className="activity-row">

            <div className="activity-text">
              {a.text}
            </div>

            <div className="activity-time">
              {new Date(a.createdAt)
                .toLocaleString()}
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Activity;
