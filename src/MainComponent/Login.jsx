import React from 'react'
import SignUp from './Signup.jsx'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MyContext } from '../Context.jsx'
import { useContext } from 'react'

const Login = () => {
  let allValues=useContext(MyContext);
  console.log(allValues);
  let user=allValues[4];
  let setUser = allValues[5];
  console.log(user);
  console.log(setUser);
  
  
  let navigate = useNavigate()//useNavigate return one function that is navigate , It is used for navigate from one page to another page
  let[loginState,setLogin]=useState({
    email:"",
    password:"",
  })
  async function handleSubmit(e)
  {
     e.preventDefault();
     let res = await fetch(`https://69117c3e7686c0e9c20d9090.mockapi.io/api/users?email=${loginState.email}&password=${loginState.password}`);
     let oneUser = await res.json();
     console.log(typeof(oneUser));
     if(typeof oneUser =="object")
     {
      setUser(oneUser[0]);
      navigate("/")
     }
     
  }
  function handleInput(e)
  {
       setLogin({...loginState,[e.target.name]:e.target.value})
  }
  return (
    <div className='SignUp'>
       <form action="" onSubmit={handleSubmit}>
          <h1>Login</h1>
          <input type="email" placeholder='Enter Your Email' value={loginState.email}  name="email" onInput={handleInput}/>
          <input type="password" placeholder='Enter your Password' value={loginState.password} name='password' onInput={handleInput}/>
          <input type="submit" disabled={loginState.email && loginState.password ? false : true}/>
       </form>
    </div>
  )
}

export default Login
 