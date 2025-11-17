import React from 'react'
import "./SignUp.css"
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'
const SignUp = () => {
  let navigate = useNavigate();
  let[signUp,setSignUp]=useState({
    name:"",
    email:"",
    password:"",
    quiz:""
  });
  function handleInput(eve){
    setSignUp({...signUp,[eve.target.name]:eve.target.value})
  }
  async function handleSubmit(eve) {
    eve.preventDefault()
    let res = await fetch("https://69117c3e7686c0e9c20d9090.mockapi.io/api/users",{
      method:"POST",
      headers:{"content-type":"application/json"},
      body:JSON.stringify(signUp),
    });
    let userResult=await res.json();
   
    setSignUp({
      name:"",
      email:"",
      password:"",
      quiz:""
    })
     if(typeof userResult== "object")
    {
      navigate("/login")
    }
  }
  return (
    <div className='SignUp'>
      <form action="" onSubmit={handleSubmit}>
        <h1>Sign Up</h1>
         <input type="text" placeholder='Enter your UserName:' name='name' onInput={handleInput}/>
         <input type="email" placeholder='Enter Your Email' name='email' onInput={handleInput}/>
         <input type="password" placeholder='Enter your Password' name='password' onInput={handleInput}/>
         <input type="submit" disabled={
          signUp.email && signUp.name && signUp.password ? false:true
         }/>
      </form>
    </div>
  )
}

export default SignUp
