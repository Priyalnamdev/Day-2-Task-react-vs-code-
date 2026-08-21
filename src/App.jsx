import React from 'react'
import Cart from './Components/Cart'

const App = () => {
 const arr = [

  {
    user:'Priyal Namdev',
    img : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXNET4fvk1zMIyY7w9BHnysjKAwcznTGp3nv45NL5L4w&s',
    position : 'software developer'
  },

  {
    user:'Nitin Kataria',
    img : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0cn6OyjIh30kNcEZYdIoaoBlzgntNzsFK4bEuQ4v1Xg&s=10',
    position : 'Autocad developer'
  },
  {
    user:'Jahanvi giri',
    img : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXNET4fvk1zMIyY7w9BHnysjKAwcznTGp3nv45NL5L4w&s',
    position : 'software developer'
  },
  {
    user: 'Sneha Patel',
    position: 'Data Scientist',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQjwwyPmmUBNtEfc7kxXwZuPzxTBbt4I7e0EF2ZZgxLQ&s=10' },
  {
    user:'Aradhya Namdev',
    img : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1ToUHUWzgJIIsiIUGqizjNCwSzHRhZd-QEvvhMllhdg&s=10',
     position : 'Python Developer'
  },
  {
    user:'Sonali Namdev',
    img : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRntMoVMIi4u7sctZtbWxLKFJR1HWcV_4Fn_WxnvP3d6Q&s=10',
      position : 'MERN developer'
  },
  {
    user: 'Dipali Namdev',
    position: 'Data Scientist',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUNb1ZToZg9VJsMsp9zq-kSgXu11J4-NM1tCv9b4WXtw&s=10'}
 
 ]


  return (
    <div className='flex bg-gray-800 h-full w-full gap-5 flex-wrap '>
      {arr.map(function(elem){
        return <Cart user={elem.user} position={elem.position} img={elem.img}/>
      })}
      
    </div>
  )
}

export default App