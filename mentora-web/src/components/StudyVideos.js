import { useContext, useEffect, useState } from "react";
import { GameContext } from "../context/GameContext";
import { searchStudyVideos } from "../services/youtubeService";

function StudyVideos({ topic }) {

  const { recordContentView } = useContext(GameContext);

  const [videos, setVideos] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    searchStudyVideos(topic)
      .then(setVideos)
      .catch(() => setVideos([]))
      .finally(() => setLoading(false));

  }, [topic]);

  return (
    <div>

      {loading && <div>Loading videos...</div>}

      {!loading && videos.length === 0 && (
        <div className="muted">No videos found</div>
      )}

      <div className="video-grid">

        {videos.map(v => (
          <div key={v.id.videoId} className="video-card">

            <img
              src={v.snippet.thumbnails.medium.url}
              alt=""
            />

            <div className="video-title">
              {v.snippet.title}
            </div>

            <button
              onClick={() => {
                recordContentView("video");
                setSelected(v.id.videoId);
              }}
            >
              ▶ Watch
            </button>

          </div>
        ))}

      </div>

      {selected && (
        <div style={{marginTop:20}}>
          <iframe
            width="100%"
            height="360"
            src={`https://www.youtube.com/embed/${selected}`}
            title="video"
            allowFullScreen
          />
        </div>
      )}

    </div>
  );
}

export default StudyVideos;
