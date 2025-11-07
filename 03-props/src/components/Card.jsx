import React from 'react'

const Card = (prop) => {
  return (
    <div>
      <div className="card">
        <img src={prop.img} alt="" />
        <h1>{prop.user}</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates, temporibus.</p>
        <button>View Profile</button>
      </div>
    </div>
  )
}

export default Card
