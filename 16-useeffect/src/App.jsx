import React, { useEffect, useState } from 'react'

const App = () => {
  const [num,setNum] = useState(0)
  const [num2,setNum2] = useState(1)

  function changingA(){
    console.log("A value changes")
  }
  function changingB(){
    console.log("B value changes")
  }
  useEffect(function(){
    changingA()
  },[num])
  useEffect(function(){
    changingB()
  },[num2])
  return (
    <div>
      <div className='counters'>
        <h2>num is {num}</h2>
        <h2>num2 is {num2}</h2>
      </div>
      <button onClick={()=>{
        setNum(num+2)
      }}
      >A</button>
      <button onClick={()=>{
        setNum2(num2+2)
      }}>B</button>
    </div>
  )
}

export default App