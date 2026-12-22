import React, { useState } from "react";
import Game from "./components/tic-tac-toe/Game";
import Photos from "./components/photos/Photos";
import "./App.css";

export default function App() {
  const [tab, setTab] = useState("game");
  const [opened, setOpened] = useState(false);

  function openPhotos() {
    setOpened(true);
    setTab("photos");
  }

  return (
    <main className="app">
      <h1>React Mini Projects</h1>
      <nav aria-label="Chọn ứng dụng">
        <button aria-pressed={tab === "game"}
          onClick={() => setTab("game")}>Tic-tac-toe</button>
        <button aria-pressed={tab === "photos"}
          onClick={openPhotos}>Photos App</button>
      </nav>
      <section hidden={tab !== "game"}>
        <Game />
      </section>
      <section hidden={tab !== "photos"}>
        {opened && <Photos />}
      </section>
    </main>
  );
}
