import React from 'react'

import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Login() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
const navigate = useNavigate();
  const logcode = async (e) => {
    e.preventDefault();
    const user = {email,pass};
    // console.log(user);
 const res = await axios.post('http://localhost:3000/api/reg/login',user)

//  console.log(res)
  if (res.data.msg === "success") {
        toast.success("Login success");
        if(res.data.user){
    localStorage.setItem("userId", res.data.user._id);
  }
         if(res.data.role=="Contractor"){
                  navigate('/condash');
        }else{
             navigate('/udash')
        }
      } 
      else if (res.data.msg === "user not found") {
        toast.error("User not found");
      } 
    else{
        toast.error("Wrong password");
}

  }
  return (
   
   <>
   <h4 className='text-center'>Login </h4>
   <form onSubmit={logcode} className='mx-auto w-25 my-5 '>
    <label htmlFor="">Email </label>
    <input type="email" placeholder='Enter a email...' className='form-control' value={email} onChange={(e)=>setEmail(e.target.value)}/>
    <br /><br />
    <label htmlFor="">Password</label>
    <input type="password" placeholder='Enter a password...' className='form-control' value={pass} onChange={(e)=>setPass(e.target.value)}/> <br /><br />
    <button type='submit' className='btn btn-success mx-auto w-25 mt-2 d-flex justify-content-center'>Login</button>
   </form>
   </>
  )
}

export default Login
