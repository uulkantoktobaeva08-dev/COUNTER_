import React, { useEffect, useState } from 'react'

const FuncCounter = ({onChangeKill}) => {
    const [counter,setCounter]=useState(11)
    const plus=()=>{
        setCounter(counter+1)
    }

    const minus=()=>{
        setCounter(counter-1)
    }
    useEffect(()=>{
        console.log('jaraldy je ozgordy');
        return ()=>{
            console.log('killed');
        }
    })

  return (
    <div>
        <h2>{counter}</h2>
        <button onClick={plus}>+</button>
        <button onClick={minus}>-</button>
        <button onClick={onChangeKill}>delete</button>
    </div>
  )
}

export default FuncCounter