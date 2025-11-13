import React from 'react'

const RightCardContent = (props) => {
  return (
    <div>
      <div className='absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between'>
            <h3 className='bg-white text-xl font-semibold rounded-full h-12 w-12 flex justify-center items-center'>{props.id+1}</h3>
            <p className='text-shadow-2xs text-xl leading-relexed text-white pt-[35vh]'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Illum repudiandae necessitatibus eveniet doloribus! Eveniet, nostrum?</p>
            <div className='flex justify-between '>
                <button style={{backgroundColor:props.color}} className=' text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
                <button style={{backgroundColor:props.color}} className=' text-white font-medium px-4 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
            </div>
        </div>
    </div>
  )
}

export default RightCardContent
