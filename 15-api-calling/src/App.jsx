import React, { useState } from 'react'
import axios from 'axios'

const App = () => {
  const [data, setData]= useState([])
  const getData = async () =>{
    const response =await axios.get('https://picsum.photos/v2/list')
    setData(response.data)
    console.log(response.data)
  }
  return (
    <div>
      <button onClick={getData} >Click Here</button>
      <div>
        {data.map(function(elem,idx){

          return <div key={idx}>
            <h3>ID: {elem.id}</h3>
             <h3>Author Name: {elem.author}</h3> 
          </div>
        })}
      </div>
    </div>
  )
}

export default App
App