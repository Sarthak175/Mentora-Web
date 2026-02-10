import { useState } from "react";

function Help() {
  const [msg, setMsg] = useState("");

  function submit() {
    if (!msg.trim()) return alert("Enter feedback");
    alert("Feedback saved locally ✅");
    setMsg("");
  }

  return (
    <div>

      <h2>Help & Support</h2>

      <div className="ui-card">
        <h3>About Mentora</h3>
        <p>
          Mentora is a smart study productivity platform with
          assignments, streaks, gamification, planner,
          and AI-driven recommendations.
        </p>
      </div>

      <div className="ui-card">
        <h3>Send Feedback / Feature Request</h3>

        <textarea
          rows="4"
          value={msg}
          onChange={e => setMsg(e.target.value)}
          placeholder="Suggest features or report issues..."
        />

        <br />

        <button onClick={submit}>
          Submit
        </button>
      </div>

    </div>
  );
}

export default Help;
