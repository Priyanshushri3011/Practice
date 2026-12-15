import React, { useState } from 'react'

function Form() {
  const[data,setData]=useState({
    name:"",
    email:""
  })
  const handlechange= (e)=>{
    const{name,value}=e.target;

    setData((prev)=>({
      ...prev,
      [name]:value
    }));
  }
  const handlesubmit= (e)=>{
    setData({name:"",email:""})
    // console.log(data);

    
    const savedata = JSON.parse(localStorage.getItem('info')) || []
    const updatedata = [...savedata,data]
    localStorage.setItem('info',JSON.stringify((updatedata)))

    // console.log(updatedata);
    
  }

  return (
    <div>
      <label htmlFor="">Name</label>
      <input type="text" 
      name='name'
      value={data.name}
      onChange={handlechange}/>
      <label htmlFor="">email</label>
      <input type="text" 
      name='email'
      value={data.email}
      onChange={handlechange} />

      <button onClick={handlesubmit}>submit</button>
    </div>
  )
}

export default Form
