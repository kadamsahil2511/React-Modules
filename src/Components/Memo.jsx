import React, {useState, useMemo} from 'react';

function ExpensiveComponent({num}) {
    const expensiveCalculation = (num) => {
        console.log("Calculating...");
        return num * 1000;
        };
    
    const result = useMemo(() => expensiveCalculation(num), [num]);
    return <div>{result}</div>;
}

function App() {
    const [count, setCount] = useState(1);
    return (
        <div>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <ExpensiveComponent num={count} />
        </div>
    );
}

export default App;