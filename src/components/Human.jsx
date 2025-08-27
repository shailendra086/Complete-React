import React from 'react'

const Human = ({name,age,mobile,address}) => {
  return (
    <div>
      <h2>Human Details</h2>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Mobile: {mobile}</p>
      <p>Address: {address}</p>
    </div>
  )
}

export default Human