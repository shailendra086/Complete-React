import React from 'react'

const Person3 = ({name,age,mobile,address,pancard}) => {
   if(age>18){
    console.log("Eligible for Voting");
   }else{
    console.log("Not Eligible for Voting");
   }
   age>18?console.log("Eligible for Voting"):console.log("Not Eligible for Voting");
  return (
<>  
    <h2>Person3 Details</h2>
    <h2>Name: {name}</h2>
    <h3>{age>18?"you can drive": "you cannot drive"}</h3>
    <h2>Mobile: {mobile}</h2>
    <h2>Address: {address}</h2>
    <h1>{pancard ==true ? "you can open account" : "not open bank"}</h1>
</>
  )
}

export default Person3