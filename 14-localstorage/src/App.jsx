import React from 'react'

const App = () => {

// localStorage.setItem("key", "value");  // Save data
// localStorage.getItem("key");           // Get data
// localStorage.removeItem("key");        // Remove data
// localStorage.clear();                  // Clear all data



  const user={
    id:23123,
    username:'deepak',
    city:'hyd'
  }
  const userTwo={
    id:35434,
    username:'sonu',
    city:'hyd'
  }
  localStorage.setItem('user',JSON.stringify(user))
  localStorage.setItem('userTwo',JSON.stringify(userTwo))

  const getUser = JSON.parse(localStorage.getItem('user'))
  console.log(getUser)

  return (
    <div>
      App
    </div>
  )
}

export default App
