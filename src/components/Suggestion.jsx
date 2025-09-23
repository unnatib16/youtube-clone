import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { getAllVideos } from "../Database";


const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

export default function Suggestion() {
  const [suggestedVideos, setSuggestedVideos] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const { result, error } = await getAllVideos();
      if (error) {
        console.error("Error fetching videos:", error);
      } else {
        setSuggestedVideos(result);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h2>Suggested Videos</h2>
      <ul>
        {suggestedVideos.map((video) => (
          <li key={video.id}>
            <h3>{video.title}</h3>
            <ReactPlayer
              url={video.url}
              width="100%"
              height="360px"
              controls
            />
          </li>
        ))}
      </ul>
    </div>
  );
}