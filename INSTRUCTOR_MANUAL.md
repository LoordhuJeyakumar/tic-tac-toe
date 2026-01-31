# Instructor Manual: React Tic-Tac-Toe

This manual guides you through the live coding session using the scaffolded environment.

## Getting Started

1.  Open the folder `tic-tac-toe-masterclass` in VS Code.
2.  Open the terminal and run `npm run dev`.
3.  Open `http://localhost:5173`. You should see a beautiful background with a floating glass panel, but no board yet.

---

## Lesson 1: The Square (Props)
**Open [src/components/Square.jsx](file:///home/loordhujeyakumar/.gemini/antigravity/playground/silver-plasma/tic-tac-toe-masterclass/src/components/Square.jsx)**

Explain that we need a button.
**Type the following:**

```jsx
export default function Square({ value, onSquareClick }) {
  // Add styling logic for X vs O
  const styleClass = value === 'X' ? 'square x' : value === 'O' ? 'square o' : 'square';

  return (
    <button className={styleClass} onClick={onSquareClick}>
      {value}
    </button>
  );
}
```

*Explain: "We are passing the `className` dynamically to make X pink and O blue."*

---

## Lesson 2: The Board (State Basics)
**Open [src/components/Board.jsx](file:///home/loordhujeyakumar/.gemini/antigravity/playground/silver-plasma/tic-tac-toe-masterclass/src/components/Board.jsx)**

First, let's just make the grid appear.
**Update the return statement:**

```jsx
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
```

Now, implement the [calculateWinner](file:///home/loordhujeyakumar/.gemini/antigravity/playground/silver-plasma/tic-tac-toe-masterclass/src/components/Board.jsx#56-69) logic at the bottom of the file (copy-paste suggested to save time):

```javascript
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
```

Finally, implement [handleClick](file:///home/loordhujeyakumar/.gemini/antigravity/playground/silver-plasma/tic-tac-toe-masterclass/src/components/Board.jsx#8-20):

```javascript
function handleClick(i) {
  if (calculateWinner(squares) || squares[i]) {
    return;
  }
  const nextSquares = squares.slice();
  nextSquares[i] = xIsNext ? "X" : "O";
  onPlay(nextSquares);
}
```

And the status logic:

```javascript
const winner = calculateWinner(squares);
let status;
if (winner) {
  status = "Winner: " + winner;
} else {
  status = "Next player: " + (xIsNext ? "X" : "O");
}
```

*Note: If you want to show the 'winner' glow effect, change the status div:*
`<div className={"status" + (winner ? " winner" : "")}>{status}</div>`

---

## Lesson 3: The Game (Time Travel)
**Open [src/App.jsx](file:///home/loordhujeyakumar/.gemini/antigravity/playground/silver-plasma/tic-tac-toe-masterclass/src/App.jsx)**

This is the big "Lift State Up" moment.

**Define State:**
```javascript
const [history, setHistory] = useState([Array(9).fill(null)]);
const [currentMove, setCurrentMove] = useState(0);
const xIsNext = currentMove % 2 === 0;
const currentSquares = history[currentMove];
```

**Implement [handlePlay](file:///home/loordhujeyakumar/.gemini/antigravity/playground/silver-plasma/tic-tac-toe-masterclass/src/App.jsx#19-26):**
```javascript
function handlePlay(nextSquares) {
  const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
  setHistory(nextHistory);
  setCurrentMove(nextHistory.length - 1);
}
```

**Implement [jumpTo](file:///home/loordhujeyakumar/.gemini/antigravity/playground/silver-plasma/tic-tac-toe-masterclass/src/App.jsx#27-31):**
```javascript
function jumpTo(nextMove) {
  setCurrentMove(nextMove);
}
```

**Render the Moves:**
```javascript
const moves = history.map((squares, move) => {
  let description;
  if (move > 0) {
    description = 'Go to move #' + move;
  } else {
    description = 'Go to game start';
  }
  return (
    <li key={move}>
      <button onClick={() => jumpTo(move)}>{description}</button>
    </li>
  );
});
```

**Final Return:**
```jsx
return (
  <div className="game">
    <div className="game-board">
      <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
    </div>
    <div className="game-info">
      <ol>{moves}</ol>
    </div>
  </div>
);
```

---

## CSS Class Reference
*   `.game`: The main glass container.
*   `.square`: Glass button.
*   `.square.x` / `.square.o`: Adds neon colors.
*   `.status.winner`: Makes the text glow green and pop.
