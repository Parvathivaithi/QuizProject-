import React from 'react'
import './Welcome.css'
import { Link } from 'react-router-dom'
import { MyContext } from '../Context'
import { useContext } from 'react'
const Welcome = () => {
   let allValues=useContext(MyContext);
   let user= allValues[4];
   let setUser=allValues[5];
  return (
    <div className='welcome'>
       <section>
          <h1>{user && user.name}welcome to the Quiz App</h1>
         { user && (<Link to="quiz">
             <button>Start Quiz</button>
          </Link>)
         }
       </section>
    </div>
  )
} 
export default Welcome
