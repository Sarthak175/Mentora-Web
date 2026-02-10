import groups from "../data/groupsData";
import GroupCard from "../groups/GroupCard";

function Groups() {
  return (
    <div>
      <h2>Study Groups</h2>

      {groups.map(g => (
        <GroupCard key={g.id} group={g} />
      ))}
    </div>
  );
}

export default Groups;
