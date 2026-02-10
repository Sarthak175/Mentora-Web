import { useEffect, useState } from "react";
import {
  apiCreateReminder,
  apiGetReminders
} from "../services/api";

import "../styles/reminders.css";

function Reminders() {

  const userId = localStorage.getItem("mentora_userId");

  const [list, setList] = useState([]);
  const [text, setText] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await apiGetReminders(userId);
    setList(data);
  }

  async function create() {
    if (!text || !time) return;

    await apiCreateReminder({
      userId,
      text,
      remindAt: new Date(time)
    });

    setText("");
    setTime("");
    load();
  }

  return (
    <div>

      <h2>Reminders</h2>

      {/* Create */}

      <div className="ui-card">

        <input
          placeholder="Reminder text"
          value={text}
          onChange={e => setText(e.target.value)}
        />

        <input
          type="datetime-local"
          value={time}
          onChange={e => setTime(e.target.value)}
        />

        <button onClick={create}>
          Add Reminder
        </button>

      </div>

      {/* List */}

      <div className="ui-card">

        <h3>Your Reminders</h3>

        {list.map(r => (
          <div key={r._id} className="reminder-item">
            <div>{r.text}</div>
            <small>
              {new Date(r.remindAt).toLocaleString()}
            </small>
            {r.sent && (
              <span className="reminder-sent">
                Sent
              </span>
            )}
          </div>
        ))}

      </div>

    </div>
  );
}

export default Reminders;
