import React from 'react'

const Button = ({title}) => {
  return (
    <button className=' px-5 py-2 bg-gradient-3 w-40 h-12 font-bold text-xl cursor-pointer'>
        {title}
    </button>
  )
}

export default Button