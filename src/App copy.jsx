// App.jsx
// This is the top-level 'Game' component.
// It holds the centralized state (history of moves) and controls the current move.

import { useState } from 'react';
import Board from './components/Board';

export default function App() {
  // TODO: Define State
  // 1. history: An array of arrays (e.g., [Array(9).fill(null)])
  // 2. currentMove: An integer (0, 1, 2...) tracking which turn we are viewing.

  // TODO: Derive 'xIsNext' from currentMove (even moves are X, odd are O).
  // const xIsNext = currentMove % 2 === 0;

  // TODO: Get the current board state from history.
  // const currentSquares = history[currentMove];

  // TODO: Implement 'handlePlay'
  function handlePlay(nextSquares) {
    // 1. Create a new history array that includes ONLY moves up to currentMove.
    //    (If we went back in time, we delete the "future").
    // 2. Append nextSquares to this new history.
    // 3. Update currentMove to point to the latest move.
  }

  // TODO: Implement 'jumpTo' for time travel
  function jumpTo(nextMove) {
    // Update currentMove.
  }

  // TODO: Map over 'history' to create a list of buttons
  // const moves = history.map((squares, move) => {
  //   const description = move > 0 ? 'Go to move #' + move : 'Go to game start';
  //   return (
  //     <li key={move}>
  //       <button onClick={() => jumpTo(move)}>{description}</button>
  //     </li>
  //   );
  // });

  return (
    <div className="game">
      <div className="game-board">
        {/* Render the Board component here */}
        {/* Pass props: xIsNext, squares={currentSquares}, onPlay={handlePlay} */}
        <Board />
      </div>
      <div className="game-info">
        <ol>{/* Render the 'moves' list here */}</ol>
      </div>
    </div>
  );
}
