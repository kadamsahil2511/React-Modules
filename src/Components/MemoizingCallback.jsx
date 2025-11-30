import React, { useState, useCallback } from "react";

const Child = React.memo(({ handleClick }) => {
    console.log("Child Rendered");
    return <button onClick={handleClick}>Click Me</button>;
});

function MemoizingCallback() {
    const [count, setCount] = useState(0);

    const handleClick = useCallback(() => {
        console.log("Button Clicked");
    }, []);

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
            <Child handleClick={handleClick} />
        </div>
    );
}

export default MemoizingCallback;
