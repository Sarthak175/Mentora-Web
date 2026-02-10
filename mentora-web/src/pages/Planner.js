import { useContext } from "react";
import { PreferenceContext } from "../context/PreferenceContext";
import { GameContext } from "../context/GameContext";
import { AssignmentContext } from "../context/AssignmentContext";

import { buildStudyPlan } from "../services/studyPlanner";

function Planner() {
  const { topic } = useContext(PreferenceContext);
  const { streak } = useContext(GameContext);
  const { assignments } = useContext(AssignmentContext);

  const plan = buildStudyPlan(assignments, topic, streak);

  return (
    <div>
      <h2>AI Study Planner</h2>

      {plan.map((p, i) => (
        <div key={i} style={{
          background: "white",
          padding: 14,
          borderRadius: 10,
          marginTop: 10
        }}>
          ✅ {p}
        </div>
      ))}
    </div>
  );
}

export default Planner;
