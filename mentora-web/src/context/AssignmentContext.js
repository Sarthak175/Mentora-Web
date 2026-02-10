import { createContext, useEffect, useState } from "react";

export const AssignmentContext = createContext();

export function AssignmentProvider({ children }) {

  const [assignments, setAssignments] = useState(() =>
    JSON.parse(localStorage.getItem("mentora_assignments") || "[]")
  );

  useEffect(() => {
    localStorage.setItem(
      "mentora_assignments",
      JSON.stringify(assignments)
    );
  }, [assignments]);

  function addAssignment(a) {
    setAssignments(prev => [a, ...prev]);
  }

  return (
    <AssignmentContext.Provider value={{
      assignments,
      addAssignment
    }}>
      {children}
    </AssignmentContext.Provider>
  );
}
