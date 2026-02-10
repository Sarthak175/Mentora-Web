export function buildStudyPlan(assignments, topic, streak) {
  if (!assignments.length) {
    return ["No assignments — revise core concepts for 30 minutes"];
  }

  // sort by urgency
  const order = { high: 3, medium: 2, low: 1 };

  const sorted = [...assignments].sort(
    (a, b) => order[b.urgency] - order[a.urgency]
  );

  const plan = sorted.slice(0, 3).map(a =>
    `Work on ${a.title} (${a.subject}) — 25 min`
  );

  if (streak >= 5) {
    plan.push("Bonus deep focus session — 20 min");
  }

  plan.push(`Quick revision — ${topic}`);

  return plan;
}
