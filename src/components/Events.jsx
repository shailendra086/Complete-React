import React from 'react'

const Events = () => {
    const handleClick = () => {
        alert("Button Clicked")
    }
    const addition = (a) => {
        alert(a + 5)
    }
    return (
        <div>
            <h1>We are learning the Events</h1>
            <button onMouseOver={handleClick}>Click this button</button>
            <button>button2</button>
            <button onClick={() => addition(10)}>button3</button>
            <button>button4</button>
        </div>

    )
}

export default Events