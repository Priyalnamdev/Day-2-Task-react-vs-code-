import React from 'react'

const Cart = (props) => {
  return (
    <div className=' flax'>
        <img src={props.img} className='h-70 w-70  rounded-full my-8 mx-5 gap-3' ></img>
       
        <h2 className='text-white text-center mx-3'>{props.user}</h2>
        <h3 className='text-gray-300 text-center'>{props.position}</h3>
      
    </div>
  )
}

export default Cart