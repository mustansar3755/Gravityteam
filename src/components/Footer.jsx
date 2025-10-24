import React from 'react'
import assets from '../assets/assets'

const Footer = () => {
  return (
    <div className=' pt-40 pb-10 relative'>
      <hr className=' w-full h-1 text-gray-500 ' />
      <div className="flex justify-between px-20 pt-10 pb-20">
        <div className="left">
          <h3 className=' text-2xl font-semibold uppercase'>
            Gravity Team
          </h3>
          <ul className=' mt-5 flex flex-col gap-4'>
            <li>
              <a href="£">Contact Us</a>
            </li>
            <li>
              <a href="£">Work With Us</a>
            </li>
          </ul>
        </div>
        <div className="right">
          <img src={assets.Logo} alt="" />
        </div>
      </div>
      <div className="flex justify-between px-20 relative bottom-0">
        <p>
          Terms of Use & Privacy Policy
        </p>
        <p>
          ©2025 Gravity Team. All Rights Reserved
        </p>
      </div>
    </div>
  )
}

export default Footer