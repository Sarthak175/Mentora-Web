import axios from "axios";

const API_KEY = "AIzaSyBtssM0Re5OuOKtyNRHNh7w34G7kOv2ZgE";

export async function searchStudyVideos(topic) {
  const res = await axios.get(
    "https://www.googleapis.com/youtube/v3/search",
    {
      params: {
        part: "snippet",
        q: topic + " study tutorial",
        maxResults: 6,
        type: "video",
        key: API_KEY
      }
    }
  );

  return res.data.items;
}
