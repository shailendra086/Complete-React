import React from 'react'
import { useState } from 'react';
const Counter = () => {

    const [counter, setCounter] = useState(10);
    const increment = () => {

        setCounter(counter + 1);
        console.log(counter);

    }
    const decrement = () => {

        setCounter(counter - 1);
        console.log(counter);

    }
    return (
        <div>
            <h1>counter Apps</h1>
            <button onClick={increment}>Increase</button>
            <button onClick={decrement}>Decrease</button>
            <h1>{counter}</h1>
        </div>
    )
}

export default Counter