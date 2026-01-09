import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  if (count === 5) {
    throw new Error("Count reached 5!");
  }

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
};

export default Counter;
