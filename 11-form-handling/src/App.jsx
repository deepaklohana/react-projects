// import React from 'react'

// const App = () => {
//   const onSubmited=(e)=>{
//     e.preventDefault()
//     console.log("Form Submitted")
//   }
//   return (
//     <div>
//       <form onSubmit={(e)=>{
//         onSubmited(e)
//       }}>
//         <input type="text" placeholder='Enter your name' />
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default App
import React from 'react'

const App = () => {
  return (
    <div>
      <form >
        <input type="text" placeholder='Enter your name' />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
App