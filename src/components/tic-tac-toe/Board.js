import React from "react";
import Cell from "./Cell";

export default function Board({ cells, onPlay, gameOver }) {
  return <div className="board">
    {cells.map((value, i) => (
      <Cell key={i} index={i} value={value}
        disabled={Boolean(value) || gameOver}
        onClick={() => onPlay(i)} />
    ))}
  </div>;
}
