import { useContext } from "react";
import { ReminderContext } from "../context/ReminderContext";

function ReminderSettings() {
  const { reminderTime, setReminderTime, notify } =
    useContext(ReminderContext);

  return (
    <div>
      <h2>Reminder Settings</h2>

      <label>
        Daily Study Reminder Time:
      </label>

      <input
        type="time"
        value={reminderTime}
        onChange={e => setReminderTime(e.target.value)}
      />

      <br /><br />

      <button onClick={() =>
        notify("Mentora Test", "Reminder system working ✅")
      }>
        Test Notification
      </button>
    </div>
  );
}

export default ReminderSettings;
