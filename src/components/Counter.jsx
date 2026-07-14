import { useReducer } from "react";

function countReducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return state + 1;
    case "DECREMENT":
      return state - 1;
    case "DIVBY10":
      return state / 10;
    default:
      return state;
  }
}

export function Counter() {
  const [count, dispatch] = useReducer(countReducer, 10);

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>Increment</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>Decrement</button>
      <button onClick={() => dispatch({ type: "DIVBY10" })}>Div by 10</button>
    </>
  );
}

export default Counter;