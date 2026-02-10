const BASE = "http://localhost:5000/api";

/* AUTH */

export async function apiLogin(data) {
  const r = await fetch(BASE + "/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return r.json();
}

/* ASSIGNMENTS */

export async function apiCreateAssignment(data) {
  const r = await fetch(BASE + "/assignments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return r.json();
}

export async function apiGetAssignments(userId) {
  const r = await fetch(BASE + "/assignments/" + userId);
  return r.json();
}

/* GAMIFICATION */

export async function apiCompleteTask(userId) {
  const r = await fetch(BASE + "/game/complete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId })
  });
  return r.json();
}
/* ========== GROUPS ========== */

export async function apiCreateGroup(data) {
  const r = await fetch(BASE + "/groups", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return r.json();
}

export async function apiGetGroups(userId) {
  const r = await fetch(BASE + "/groups/user/" + userId);
  return r.json();
}

export async function apiJoinGroup(data) {
  const r = await fetch(BASE + "/groups/join", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return r.json();
}

export async function apiPostGroupMessage(data) {
  const r = await fetch(BASE + "/groups/message", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return r.json();
}

export async function apiGetGroupMessages(groupId) {
  const r = await fetch(BASE + "/groups/messages/" + groupId);
  return r.json();
}
/* ========== REMINDERS ========== */

export async function apiCreateReminder(data) {
  const r = await fetch(BASE + "/reminders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return r.json();
}

export async function apiGetReminders(userId) {
  const r = await fetch(BASE + "/reminders/" + userId);
  return r.json();
}
/* ========== ACTIVITY ========== */

export async function apiGetActivity(userId) {
  const r = await fetch(
    BASE + "/activity/feed/" + userId,
    {
      headers: {
        Authorization:
          localStorage.getItem("mentora_token")
      }
    }
  );
  return r.json();
}


export async function apiLogActivity(data) {
  const r = await fetch(BASE + "/activity/log", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return r.json();
}
