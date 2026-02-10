import { useContext } from "react";
import { GameContext } from "../context/GameContext";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function Analytics() {
  const { points, streak, badges } = useContext(GameContext);

  const data = [
    { name: "Points", value: points },
    { name: "Streak", value: streak },
    { name: "Badges", value: badges.length }
  ];

  return (
    <div>
      <h2>Study Analytics</h2>

      <div style={{ width: "100%", height: 320 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Analytics;
