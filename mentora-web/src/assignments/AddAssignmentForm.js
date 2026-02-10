import { useState } from "react";

function AddAssignmentForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [due, setDue] = useState("");
  const [urgency, setUrgency] = useState("medium");

  function submit(e) {
    e.preventDefault();

    if (!title || !subject) return;

    onAdd({
      id: Date.now(),
      title,
      subject,
      due,
      urgency,
      completed: false,
      subtasks: []
    });

    setTitle("");
    setSubject("");
    setDue("");
    setUrgency("medium");
  }

  return (
    <form onSubmit={submit} style={{marginBottom: 20}}>
      <h3>Add Assignment</h3>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        placeholder="Subject"
        value={subject}
        onChange={e => setSubject(e.target.value)}
      />

      <input
        placeholder="Due (e.g. 2 days)"
        value={due}
        onChange={e => setDue(e.target.value)}
      />

      <select
        value={urgency}
        onChange={e => setUrgency(e.target.value)}
      >
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <button type="submit">
        Add
      </button>
    </form>
  );
}

export default AddAssignmentForm;
