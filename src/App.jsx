
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increaseByAmount, increment } from './redux/features/counterSlice'

function App() {

  const dispatch = useDispatch()
  const count = useSelector((state) => state.counter.value)

  const [num, setNum] = useState()
  return (
    <div>
      <h1>{count}</h1>
      <button style={{margin: "10px"}} onClick={()=>{
        dispatch(increment())

      }}>Increment</button>
      <button style={{margin: "10px"}}  onClick={()=>{
        dispatch(decrement())

      }}>Decrement</button>
      <input 
      style={{margin: "10px"}} 
      placeholder='Amount' 
      type="number" 
      value={num} 
      onChange={(e)=>{
        setNum(e.target.value)
      }} />

      <button onClick={()=>{
        dispatch(increaseByAmount(Number(num)))

      }}>Increase By Amount</button>
    </div>
  )
}

export default App
