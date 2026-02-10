import { useState } from "react";
import "../styles/groups.css";

function GroupCard({ group }) {
  const [resources, setResources] = useState([]);
  const [text, setText] = useState("");

  function addResource() {
    if (!text.trim()) return;

    setResources(r => [
      ...r,
      { text, time: new Date().toLocaleString() }
    ]);

    setText("");
  }

  return (
    <div className="group-card">
      <h3>{group.name}</h3>
      <p>📘 Topic: {group.topic}</p>
      <p>👥 Members: {group.members.join(", ")}</p>

      <div className="resource-box">
        <h4>Shared Resources</h4>

        {resources.map((r, i) => (
          <div key={i} className="resource-item">
            {r.text}
            <span>{r.time}</span>
          </div>
        ))}

        <div className="resource-input">
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Share link or note..."
          />
          <button onClick={addResource}>
            Share
          </button>
        </div>
      </div>
    </div>
  );
}

export default GroupCard;
