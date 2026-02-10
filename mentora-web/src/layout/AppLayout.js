import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import AchievementPopup from "../components/AchievementPopup";

function AppLayout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", margin: 0 }}>

      <Sidebar />

      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        margin: 0
      }}>
        <Topbar />

        <div style={{
          padding: "20px",
          margin: 0
        }}>
          {children}
        </div>
      </div>

      <AchievementPopup />
    </div>
  );
}

export default AppLayout;
