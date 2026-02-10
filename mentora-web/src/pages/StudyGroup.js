import { useEffect, useState } from "react";
import "../styles/groups.css";

import {
  apiCreateGroup,
  apiGetGroups,
  apiPostGroupMessage,
  apiGetGroupMessages
} from "../services/api";

function StudyGroups() {

  const userId = localStorage.getItem("mentora_userId");

  const [groups, setGroups] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);

  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");

  const [msg, setMsg] = useState("");

  /* ===== load groups ===== */

  useEffect(() => {
    loadGroups();
  }, []);

  async function loadGroups() {
    const data = await apiGetGroups(userId);
    setGroups(data);
  }

  /* ===== create group ===== */

  async function createGroup() {
    if (!name) return;

    await apiCreateGroup({
      name,
      subject,
      description: "",
      ownerId: userId
    });

    setName("");
    setSubject("");

    loadGroups();
  }

  /* ===== open group ===== */

  async function openGroup(g) {
    setSelected(g);
    const msgs = await apiGetGroupMessages(g._id);
    setMessages(msgs);
  }

  /* ===== send message ===== */

  async function sendMessage() {
    if (!msg || !selected) return;

    await apiPostGroupMessage({
      groupId: selected._id,
      userId,
      text: msg
    });

    setMsg("");

    openGroup(selected);
  }

  return (
    <div>

      <h2>Study Groups</h2>

      {/* Create Group */}

      <div className="ui-card">
        <h3>Create Group</h3>

        <input
          placeholder="Group name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          placeholder="Subject"
          value={subject}
          onChange={e => setSubject(e.target.value)}
        />

        <button onClick={createGroup}>
          Create
        </button>
      </div>

      {/* Groups List */}

      <div className="ui-card">
        <h3>Your Groups</h3>

        {groups.map(g => (
          <div
            key={g._id}
            className="group-item"
            onClick={() => openGroup(g)}
          >
            <b>{g.name}</b>
            <div>{g.subject}</div>
          </div>
        ))}
      </div>

      {/* Chat */}

      {selected && (
        <div className="ui-card">

          <h3>{selected.name} Chat</h3>

          <div className="chat-box">
            {messages.map(m => (
              <div key={m._id} className="chat-msg">
                {m.text}
              </div>
            ))}
          </div>

          <input
            value={msg}
            onChange={e => setMsg(e.target.value)}
            placeholder="Type message"
          />

          <button onClick={sendMessage}>
            Send
          </button>

        </div>
      )}

    </div>
  );
}

export default StudyGroups;
