import React, { useReducer } from "react";
import Board from "./Board";
import winner from "./winner";
import "./Game.css";
import reducer, { initial } from "./reducer";

export default function Game() {
  const [state, dispatch] = useReducer(reducer, initial);
  const won = winner(state.board);
  const draw = !won && state.board.every(Boolean);
  return <>
    <h2>{won ? "Thắng: " + won : draw ? "Hòa"
      : "Lượt: " + (state.xIsNext ? "X" : "O")}</h2>
    <Board cells={state.board} gameOver={!!won || draw}
      onPlay={i => dispatch({ type: "PLAY", index: i })} />
    <button onClick={() => dispatch({ type: "RESET" })}>
      Chơi lại
    </button>
  </>;
}
