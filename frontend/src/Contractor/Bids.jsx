import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Bids() {
    const [bids, setbids]= useState([]);
    const getBids = async () => {
  const res = await axios.get(`http://localhost:3000/api/bid/${id}`);
  console.log(res);
        if(res.data.msg=="success"){
            setbids(res.data.Bids);
        }
};
useEffect(()=>{
getBids();
},[])
  return (
   <>
    <table class="table">
  <thead>
    <tr>
      <th scope="col">Sr No</th>
      <th scope="col">amount</th>
      <th scope="col">message</th>
      
      

    </tr>
  </thead>
  <tbody>
  {
    bids.map((e,i)=>(
        <tr key={i}>
      <th scope="row" >{i+1}</th>
      <td>{e.amount}</td>
      <td>{e.message}</td>
    
    </tr>
    ))
  }
  </tbody>
</table>

   </>
  )
}

export default Bids
