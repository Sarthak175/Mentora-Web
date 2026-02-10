import { useContext } from "react";
import { PreferenceContext } from "../context/PreferenceContext";

function Settings() {

  const {
    darkMode,
    setDarkMode,
    notifications,
    setNotifications,
    focusMode,
    setFocusMode
  } = useContext(PreferenceContext);

  function toggleNotify(key) {
    setNotifications({
      ...notifications,
      [key]: !notifications[key]
    });
  }

  return (
    <div>

      <h2>Preferences & Settings</h2>

      {/* theme */}
      <div className="ui-card setting-row">
        <span>Dark Mode</span>
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
      </div>

      {/* focus */}
      <div className="ui-card setting-row">
        <span>Focus Mode</span>
        <input
          type="checkbox"
          checked={focusMode}
          onChange={() => setFocusMode(!focusMode)}
        />
      </div>

      {/* notifications */}
      <div className="ui-card">
        <h3>Content Notifications</h3>

        <label>
          <input
            type="checkbox"
            checked={notifications.reels}
            onChange={() => toggleNotify("reels")}
          />
          Reels Updates
        </label>

        <label>
          <input
            type="checkbox"
            checked={notifications.videos}
            onChange={() => toggleNotify("videos")}
          />
          Video Recommendations
        </label>

        <label>
          <input
            type="checkbox"
            checked={notifications.reminders}
            onChange={() => toggleNotify("reminders")}
          />
          Study Reminders
        </label>
      </div>

    </div>
  );
}

export default Settings;
