// Square.jsx
// This component represents a single square on the Tic-Tac-Toe board.
// It receives a 'value' (either 'X', 'O', or null) and an 'onSquareClick' function as props.

export default function Square({ value, onSquareClick }) {
  // TODO: Implement the functional component
  // 1. Check if the value is 'X' or 'O' to apply a specific class for styling (e.g., `square x` or `square o`).
  //    - If value is 'X', className should be "square x"
  //    - If value is 'O', className should be "square o"
  //    - Otherwise, className is just "square"

  // 2. Return a <button> element with:
  //    - The className you determined above
  //    - An onClick handler that calls onSquareClick
  //    - The display text inside the button (the 'value' prop)

  /* 
     Example Pseudo-code:
     const styleClass = value === 'X' ? 'square x' : value === 'O' ? 'square o' : 'square';
     return (
       <button className={styleClass} onClick={...}>
         {value}
       </button>
     );
  */

  const styleClass = value === 'X' ? 'square x' : value === 'O' ? 'square o' : 'square';

  return (
    <button className={styleClass} onClick={onSquareClick}>
      {value}
    </button>
  );
}
