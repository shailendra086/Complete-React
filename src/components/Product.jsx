import React from 'react'

const Product = ({ title, model, price, ram, rom, camera }) => {

    return (
        <>
            <h1>Product Details</h1>
            <p>Title: {title}</p>
            <p>Model: {model}</p>
            <p>Price: {price}</p>
            <p>RAM: {ram}</p>
            <p>ROM: {rom}</p>
            <p>Camera: {camera}</p>

        </>
    )
}

export default Product