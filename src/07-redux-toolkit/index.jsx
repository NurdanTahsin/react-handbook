import React from 'react'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from './counterSlice';



function Toolkit() {

  const dispatch = useDispatch();

  const { count } = useSelector((store) => store.counter)
  console.log(count)

  return (
    <div>
      <div>{count}</div>
      <div><button onClick={() => dispatch(increment())}>Arttır</button></div>
      <div><button onClick={() => dispatch(decrement())}>Azalt</button></div>
    </div>
  )
}

export default Toolkit