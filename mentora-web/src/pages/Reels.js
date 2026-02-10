import { useEffect, useState, useContext } from "react";
import { searchStudyVideos } from "../services/youtubeService";
import { PreferenceContext } from "../context/PreferenceContext";

import "../styles/reels.css";

function Reels() {
  const [videos, setVideos] = useState([]);
  const { topic } = useContext(PreferenceContext);

  useEffect(() => {
    searchStudyVideos("quick " + topic + " tips")
      .then(setVideos);
  }, [topic]);

  return (
    <div>
      <h2>Study Reels — {topic}</h2>

      <div className="reels-list">
        {videos.map(v => (
          <div key={v.id.videoId} className="reel-card">
            <iframe
              width="260"
              height="160"
              src={`https://www.youtube.com/embed/${v.id.videoId}`}
              title={v.snippet.title}
              allowFullScreen
            ></iframe>

            <div className="reel-info">
              <div className="reel-title">
                {v.snippet.title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reels;
