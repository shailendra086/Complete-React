import React from 'react'
import './laptop.css'
const Laptop = ({ brand, model, price, ram, rom, processor }) => {
    // const obj = {
    //     backgroundColor: 'white',
    //     color: 'black',
    //     borderRadius: '10px',
    //     border: '2px solid gray',
    //     padding: '20px',
    //     margin: '20px',
    //     textAlign: 'center'
    // }
    return (
        <>
            <div
                //style={obj}
                className='div'
            >

                <h2>Laptop Details</h2>
                <h3>Brand: {brand}</h3>
                <h3>Model: {model}</h3>
                <h3>Price: {price}</h3>
                <h3>RAM: {ram}</h3>
                <h3>ROM: {rom}</h3>
                <h3>Processor: {processor}</h3>
            </div>
        </>
    )
}

export default Laptop