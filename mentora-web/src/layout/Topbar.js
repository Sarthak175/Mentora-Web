import { useContext } from "react";
import { GameContext } from "../context/GameContext";

function Topbar() {
  const { points, badges, streak } = useContext(GameContext);

  return (
    
    <div style={{
  padding: "15px",
  background: "white",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  position: "sticky",
  top: 0,
  zIndex: 5
}}>

      <div>Mentora Study Engine 🚀</div>

      <div>
        🔥 Streak: {streak} | ⭐ Points: {points} | 🏅 Badges: {badges.length}
      </div>
    </div>
  );
}

export default Topbar;
