import { useState, useEffect } from "react";

const Kutchbhi = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count updated", count);
  }, [count]);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  );
}

export default Kutchbhi;