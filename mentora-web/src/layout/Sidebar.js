import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaTasks,
  FaMedal,
  FaVideo,
  FaChartBar,
  FaTrophy,
  FaUsers,
  FaBell,
  FaBrain
} from "react-icons/fa";

import "../styles/sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">Mentora</div>

      <nav className="nav">

        <NavLink to="/" end>
          <FaHome /> <span>Dashboard</span>
        </NavLink>

        <NavLink to="/assignments">
          <FaTasks /> <span>Assignments</span>
        </NavLink>

        <NavLink to="/badges">
          <FaMedal /> <span>Badges</span>
        </NavLink>

        <NavLink to="/reels">
          <FaVideo /> <span>Reels</span>
        </NavLink>

        <NavLink to="/analytics">
          <FaChartBar /> <span>Analytics</span>
        </NavLink>

        <NavLink to="/leaderboard">
          <FaTrophy /> <span>Leaderboard</span>
        </NavLink>

        <NavLink to="/groups">
          <FaUsers /> <span>Groups</span>
        </NavLink>

        <NavLink to="/reminders">
          <FaBell /> <span>Reminders</span>
        </NavLink>

        <NavLink to="/planner">
          <FaBrain /> <span>Planner</span>
        </NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <NavLink to="/settings">Settings</NavLink>

        <NavLink to="/help">Help</NavLink>
        
      </nav>
    </aside>
  );
}

export default Sidebar;
