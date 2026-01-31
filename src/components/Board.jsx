// Board.jsx
// This component displays the 3x3 grid and handles the game display logic.
// It receives 'xIsNext' (boolean), 'squares' (array), and 'onPlay' (function) as props.

import Square from './Square';

export default function Board({ xIsNext, squares, onPlay }) {
    // TODO: Implement the click handler function
    function handleClick(i) {
        // 1. Check if the square is already filled OR if there is a winner.
        //    If true, return early (don't allow the move).

        // 2. Create a copy of the squares array (Immutability is key!).
        //    const nextSquares = squares.slice();

        // 3. Update the specific square index 'i' with 'X' or 'O' based on xIsNext.

        // 4. Call onPlay(nextSquares) to update the Game state.
        onPlay(nextSquares);
        
    }

    // TODO: Use the calculateWinner function (helper is at the bottom)
    // const winner = calculateWinner(squares);

    // TODO: Construct the status message
    // let status;
    // if (winner) {
    //   status = "Winner: " + winner;
    // } else {
    //   status = "Next player: " + (xIsNext ? "X" : "O");
    // }

    // TODO: Return the Board UI
    // Structure:
    // - A <div> with className="status" (conditionally add " winner" class if there is a winner!)
    // - Three <div>s with className="board-row"
    // - Inside each row, render 3 <Square /> components
    //   - Pass 'value' (squares[0], squares[1]...)
    //   - Pass 'onSquareClick={() => handleClick(0)}', etc.

    const winner = calculateWinner(squares);
    let status;
    if (winner) {
      status = "Winner: " + winner;
    } else {
      status = "Next player: " + (xIsNext ? "X" : "O");
    }
    

    return (
        <>
        <div className="status">{status}</div>
        <div className="board-row">
          <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
          <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
          <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
        </div>
        <div className="board-row">
          <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
          <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
          <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
        </div>
        <div className="board-row">
          <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
          <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
          <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
        </div>
      </>
    );
}

// TODO: Helper function to determine the winner
function calculateWinner(squares) {
    /*
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
      [0, 4, 8], [2, 4, 6]             // Diagonals
    ];
    // Iterate through 'lines' and check if squares[a] && squares[a] === squares[b] && ...
    // Return 'X', 'O', or null.
    */
    return null;
}
