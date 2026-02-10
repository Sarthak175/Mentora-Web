import { apiCompleteTask } from "../services/api";

function AssignmentCard({ a }) {

  async function markDone() {

    const userId = localStorage.getItem("mentora_userId");

    await apiCompleteTask(userId);

    alert("Completed — points added ✅");
  }

  return (
    <div className="ui-card">

      <b>{a.title}</b>

      <button onClick={markDone}>
        Complete
      </button>

    </div>
  );
}

export default AssignmentCard;
