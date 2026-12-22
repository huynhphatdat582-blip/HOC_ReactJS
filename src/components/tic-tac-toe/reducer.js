import winner from "./winner";

export const initial = { board: Array(9).fill(null), xIsNext: true };
export default function reducer(state, action) {
  if (action.type === "RESET") return initial;
  if (action.type !== "PLAY") return state;
  const i = action.index;
  if (state.board[i] || winner(state.board)) return state;
  const board = [...state.board];
  board[i] = state.xIsNext ? "X" : "O";
  return { board, xIsNext: !state.xIsNext };
}
