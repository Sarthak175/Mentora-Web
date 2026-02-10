import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./layout/AppLayout";

import Dashboard from "./pages/Dashboard";
import Assignments from "./pages/Assignments";
import Badges from "./pages/Badges";
import Reels from "./pages/Reels";
import Analytics from "./pages/Analytics";
import Leaderboard from "./pages/Leaderboard";
import Groups from "./pages/Groups";
import ReminderSettings from "./pages/ReminderSettings";
import Planner from "./pages/Planner";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Help from "./pages/Help";

function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/assignments" element={<Assignments />} />
        <Route path="/badges" element={<Badges />} />
        <Route path="/reels" element={<Reels />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/groups" element={<Groups />} />
        <Route path="/reminders" element={<ReminderSettings />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/help" element={<Help />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}

export default App;
