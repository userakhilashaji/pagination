import React, { useState } from 'react'

const UseState = () => {
    const[count,setCount] = useState([0]);

    const inc = () => {
     setCount([...count,count.length]);
    }

    const dec = () => {
        if(count.length>1){
          setCount(count.slice(0,-1));
        }
     
    }

  return (
    <div>
        <h3>Count:{count}</h3>
        <button onClick={inc}>Increment</button>
        <button onClick={dec}>Decrement</button>
    </div>
  )
}

export default UseState;