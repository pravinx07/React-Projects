import React from 'react'

const Button = (props) => {
  return (
    <div className='bg-blue-500 text-white px-3 py-2 rounded-full cursor-pointer hover:bg-blue-400 transition-all duration-300 ease-in-out'>
        {props.text}
    </div>
  )
}

export default Button