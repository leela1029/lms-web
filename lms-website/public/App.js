import React, { useState } from "react";
import "./styles.css";

const videos = [
  {
    id: 1,
    title: "Introduction to React",
    url: "https://www.youtube.com/embed/dGcsHMXbSOA",
    description: "Learn the basics of React in this introductory video."
  },
  {
    id: 2,
    title: "JavaScript Fundamentals",
    url: "https://www.youtube.com/embed/PkZNo7MFNFg",
    description: "A crash course on JavaScript fundamentals."
  },
  {
    id: 3,
    title: "CSS Flexbox Guide",
    url: "https://www.youtube.com/embed/JJSoEo8JSnc",
    description: "Master CSS Flexbox with this comprehensive guide."
  }
];

function App() {
  const [selected, setSelected] = useState(videos[0]);

  return (
    <div className="container">
      <aside className="sidebar">
        <h2>LMS Tube</h2>
        <ul>
          {videos.map((video) => (
            <li
              key={video.id}
              className={selected.id === video.id ? "active" : ""}
              onClick={() => setSelected(video)}
            >
              {video.title}
            </li>
          ))}
        </ul>
      </aside>
      <main className="main-content">
        <div className="video-player">
          <iframe
            width="100%"
            height="400"
            src={selected.url}
            title={selected.title}
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
        <h3>{selected.title}</h3>
        <p>{selected.description}</p>
      </main>
    </div>
  );
}

export default App;