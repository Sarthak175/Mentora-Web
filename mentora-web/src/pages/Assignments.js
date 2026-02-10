import { useEffect, useState } from "react";
import { apiGetAssignments } from "../services/api";

function Assignments() {

  const [list, setList] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("mentora_userId");

    apiGetAssignments(userId).then(setList);

  }, []);

  return (
    <div>
      <h2>Assignments</h2>

      {list.map(a => (
        <div key={a._id} className="ui-card">
          <b>{a.title}</b>
          <div>{a.subject}</div>
          <div>Due: {a.dueDate}</div>
        </div>
      ))}
    </div>
  );
}

export default Assignments;
