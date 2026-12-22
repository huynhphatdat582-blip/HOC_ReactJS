import React from "react";

export default function Cell({ value, onClick, disabled, index }) {
  return (
    <button className={"cell " + (value || "")}
      aria-label={"Ô " + (index + 1) + ", " + (value || "trống")}
      onClick={onClick} disabled={disabled}>
      {value}
    </button>
  );
}
