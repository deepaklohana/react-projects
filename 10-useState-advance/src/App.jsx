import React, { useState } from 'react'

const App = () => {
  const [num,setNum]=useState({user:'Deepak',age:23})

  const onClicked=()=>{
    // const newNum = {...num}
    // newNum.user='Sonu'
    // newNum.age='20'
    // setNum(newNum)
    setNum(prev=>({...prev,age:50}))
  }
  return (

    <div>
      <h1>{num.user}, {num.age}</h1>
      <button onClick={onClicked}> Click Here</button>
    </div>
  )
}

export default App
