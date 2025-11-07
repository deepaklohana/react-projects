import React from 'react'
import Card from './components/Card';

const App = () => {
  return (
    <div className='parent'>
      <Card user='Aman Singh' img='https://images.unsplash.com/photo-1757952400950-f8c04fd7a104?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687'/>
      <Card user='Deepak' img='https://images.unsplash.com/photo-1730754275537-c8985a93ad53?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500'/>
    </div>
  )
}

export default App;
