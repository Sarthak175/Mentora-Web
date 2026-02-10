import { useContext } from "react";
import { GameContext } from "../context/GameContext";
import "../styles/leaderboard.css";

function Leaderboard() {
  const { points, streak, badges } = useContext(GameContext);

  const myScore = points + streak * 10 + badges.length * 20;

  // sample peers — clearly marked demo
  const demoPeers = [
    { name: "Demo Student A", score: 320 },
    { name: "Demo Student B", score: 540 },
    { name: "Demo Student C", score: 210 }
  ];

  const board = [
    { name: "You", score: myScore },
    ...demoPeers
  ].sort((a, b) => b.score - a.score);

  return (
    <div>
      <h2>Leaderboard 🏆</h2>

      <table className="lb-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody>
          {board.map((u, i) => (
            <tr key={i} className={u.name === "You" ? "me" : ""}>
              <td>#{i + 1}</td>
              <td>{u.name}</td>
              <td>{u.score}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="lb-note">
        * Demo peers shown until multi-user backend is connected
      </p>
    </div>
  );
}

export default Leaderboard;
