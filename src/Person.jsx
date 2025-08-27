import React from 'react'
import Superman from './Superman';
const Person = () => {
    const name = 'React';
    const age = 5;
    const person = {
        name: "shailendra",
        age: "17",
        hobby: "coding",
        pincode: "123456"
    };
    const product = {
        title: "Iphone",
        model: "Iphone 12",
        price: "1000"

    }
    return (
        <>
            <div>

                <h1>Name : {person.name}</h1>
                <p>Pincode : {person.pincode}</p>
                <h1>{Math.random().toFixed(2)}</h1>
                <h1>{person.name}, {person.age}, {person.hobby}</h1>
            </div>
            <div>
                <h1>Product Details</h1>
                <p>Title: {product.title}</p>
                <p>Model: {product.model}</p>
                <p>Price: {product.price}</p>
            </div>
            <Superman />
        </>
    )
}

export default Person