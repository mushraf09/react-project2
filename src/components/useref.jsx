import { useRef } from "react";

function UseRef() {
  const countRef = useRef(0);

  function handleClick() {
    countRef.current += 1;
    console.log("Clicked:", countRef.current);
  }

  return <button onClick={handleClick}>Click me</button>;
}

export default UseRef;
