import React from 'react'
import "./Quiz.css"
import { useContext } from 'react'
import { MyContext } from '../Context'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const Quiz = () => {
  let navigate = useNavigate();
  let [timer,setTimer]=useState(10)
  useEffect(()=>{
    if(timer===0)
    {
      navigate("/result")
      return;
    }
    let interval=setInterval(()=>{
      setTimer(timer-1)
    },1000)
    return()=>{
      clearInterval(interval)
    }


  },[timer])
  let [data, setData, index, setIndex] = useContext(MyContext);
  console.log(data);
  console.log(index);
  let oneQues = data[index];
  console.log(oneQues);

  function handleInput(eve)
  {
      oneQues.yourAnswer=eve.target.value;   //whenever choose any radio button , it will store the your answer property

      setData([...data])
  }
  return (
    <div className='Quiz'>
      <header>
        <div><h5>UserName</h5></div>
        <div><h5>{timer}</h5></div>
      </header>
      <main>
        <div>{oneQues.id}. {oneQues.question}</div>
        <div>
          {
            oneQues.option.map((e) => {

              return (
                <div key={e}>
                  <input type="radio" name="opt" value={e} onChange={handleInput}  checked={oneQues.yourAnswer==e?true:false}/>
                  <label>{e}</label>
                </div>
              );
            })


          }

        </div>
        <div>{data.map((e,i) => {
          return (

            <button key={e.id} onClick={()=>{
              setIndex(i)
            }}>
              {e.id}
            </button>

          )
        })}</div>
      </main>
      <footer>
        <div>
          <button onClick={()=>{
            if(index>0)
            {
              setIndex(index-1)
            }
          }}>Previous</button>
          <button onClick={()=>{
            if(index<data.length-1)
            {
                  setIndex(index+1)
            }
         
          }}>Next</button>
        </div>
        <div>
         
            <button onClick={()=>{
              let confirmation = confirm("Are you really want to submit");   // Confirm return boolean value , ok means true ,cancel means false

              if(confirmation)
              {
                navigate("/result")
              }
            }}>Submit</button>
           
        </div>
      </footer>
    </div>
  )
}
//Link tag did not check anything if we want to check the condition we will go to navigate

export default Quiz
