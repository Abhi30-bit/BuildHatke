import axios from 'axios';
import React, { useEffect } from 'react'
import { useState } from 'react';
import { Link, Links, Outlet } from 'react-router-dom'
import { toast } from 'react-toastify';

function UserDash() {
    const [location,setLocation]= useState('');
    const [plotsize,setPlotsize]= useState('');
    const [budget,setBudget]= useState('');
    const [material,setMaterial]= useState('');
    const [timeline,setTimeline]= useState('');

const projectcode = async (e)=>{
e.preventDefault()
const project ={location,plotsize,budget,material,timeline};
    const res = await axios.post("http://localhost:3000/api/user/project",project)
    if(res.data.msg=="success"){
        toast.success("project success");
    }
    else{
        toast.error("somthing went wrong");
    }
}

 const [projectData ,setProjectData]=useState([]);

    const getprojectData= async ()=>{
      const res = await axios.get('http://localhost:3000/api/user/project')
      // console.log(res);
    if(res.data.msg=="success"){
      setProjectData(res.data.project)
    }
    }

    useEffect(()=>{
getprojectData();
    },[])
    
  return (
   <>
   <div className="container-fluid">
    <div className="row">
        <div className="col-lg-4">
            <Link>Dash</Link>
        </div>
        <div className="col-lg-8">
          user  dashBoard
          {/* Location Details
          City
Full Address
Pincode


Plot Details
Plot Size (sq ft / sq yard)
Number of Floors
Facing Direction (optional)


Budget Details
Min Budget
Max Budget


Timeline
Expected Start Date
Expected Completion Time (months)

Construction Preferences
Material Quality
→ Basic / Standard / Premium
Design Type
→ Modern / Traditional / Custom

Document Upload
Plot papers (PDF)
Design file (optional) */}

        <h4>  Project create </h4>
        <form  className='mx-start w-50' onSubmit={projectcode}>
        <label htmlFor="">Location</label>
        <input type="text" className='form-control ' value={location} onChange={(e)=>setLocation(e.target.value)}/>
        <br />
       
        <label htmlFor="">Plot Size</label>
        <input type="text" name="" id="" className='form-control ' value={plotsize} onChange={(e)=>setPlotsize(e.target.value)}/>
        <br /> 
        <label htmlFor="">Budget Details</label>
        <input type="text" className='form-control ' value={budget} onChange={(e)=>setBudget(e.target.value)}/>
        <br />
        <label htmlFor="">Timeline</label>
        <input type="text"className='form-control ' value={timeline} onChange={(e)=>setTimeline(e.target.value)}/>
        <br /> 
        <label htmlFor="">Material Quality</label>
        <select className='form-control ' value={material} onChange={(e)=>setMaterial(e.target.value)}>
            <option >Basic </option>
            <option>Standard</option>
            <option>Premium</option>
        </select>
<br />
        <button type='submit' className='btn btn-success w-50 d-flex justify-content-center'>Save</button>
        </form>
        </div>


          <table class="table">
  <thead>
    <tr>
      <th scope="col">Sr No</th>
      <th scope="col">location</th>
      <th scope="col">plotsize</th>
      <th scope="col">budget</th>
      <th scope="col">timeline</th>
      <th scope="col">material</th>
      <th scope="col">Action</th>
      

    </tr>
  </thead>
  <tbody>
  {
    projectData.map((e,i)=>(
        <tr key={i}>
      <th scope="row" >{i+1}</th>
      <td>{e.location}</td>
      <td>{e.plotsize}</td>
      <td>{e.budget}</td>
      <td>{e.timeline}</td>
      <td>{e.material}</td>
 
{/* <td style={{color:`${e.status=='accepted'? "green" : "red"}`}}>{e.status=="accepted"?"Accept":"Reject"}</td> */}
   
   <td>
  {e.status === "accepted" && (
    <Link to={`bid/${e._id}`} className="btn btn-primary">
      Place Bid
    </Link>
  )}
</td>
   
    </tr>
    ))
  }
  </tbody>
</table>

<Outlet />

    </div>
   </div>
   </>
  )
}

export default UserDash
