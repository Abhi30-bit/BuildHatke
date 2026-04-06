import axios from 'axios';
import React, { useState } from 'react'
import { useParams } from 'react-router-dom';

function Bidform() {
    const [amount, setAmount] = useState("");
const [message, setMessage] = useState("");
const { id } = useParams().id;
// console.log(id);
const placeBid = async (e) => {
e.preventDefault()
const userId = localStorage.getItem("userId")
    const bid = {
    projectId:id,
    userId, 
    amount,
    message
  }
    // console.log("Sending:", bid)
  const res= await axios.post("http://localhost:3000/api/bid",bid );
if(res.data.msg=="success"){
  alert("Bid success");
}
};



  return (
   <>
  <form onSubmit={placeBid} className='mx-auto w-50 mt-5'>
     <input 
  type="text" 
  placeholder="Enter Amount"
  onChange={(e)=>setAmount(e.target.value)}
/>

<input 
  type="text" 
  placeholder="Message"
  onChange={(e)=>setMessage(e.target.value)}
/>

<button >
  Submit Bid
</button>
  </form>
   </>
  )
}

export default Bidform

