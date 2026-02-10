import { useContext } from "react";
import { PreferenceContext } from "../context/PreferenceContext";
import "../styles/topic.css";

const topics = [
  "mathematics",
  "physics",
  "programming",
  "chemistry",
  "biology"
];

function TopicSelector() {
  const { topic, setTopic } = useContext(PreferenceContext);

  return (
    <div className="topic-row">
      {topics.map(t => (
        <button
          key={t}
          className={topic === t ? "topic-btn active" : "topic-btn"}
          onClick={() => setTopic(t)}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

export default TopicSelector;
