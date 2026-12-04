import react from "react";

function Counter()
{
    const [count, setCount] = react.useState(0)

    return(
        <div>
            <h2>Counter</h2>
            <h3>Count : {count}</h3>
            <button onClick={()=>setCount(count + 1)} >increment</button>
            <button onClick={()=>setCount(count - 1)} >decrement</button>
        </div>
    )
}

export default Counter