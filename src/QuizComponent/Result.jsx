import React from 'react'
import { MyContext } from '../Context'
import { useContext } from 'react';
import "./Result.css";
const Result = () => {
    let[data]=useContext(MyContext);
    console.log(data);
    
  return (
    <div>
       {
        data.map((ele,i)=>{
            return(
            <div key={i} className={ele.correctAnswer==ele.yourAnswer?"correct":"wrong"}>
                <p>{ele.question}</p>
                 <div>
                    {ele.option.map((e)=>{
                        return (
                            <div>
                                <input type="radio" value={e} checked={ele.yourAnswer==e?true:false} disabled />
                                <label htmlFor="">{e}</label>
                            </div>
                        )
                    })}
                 </div>
                <h5>Correct Answer :{ele.correctAnswer}</h5>
                <h5>Your Answer :{ele.yourAnswer}</h5>
            </div>
            )
        })
       }
    </div>
  )
}

export default Result
