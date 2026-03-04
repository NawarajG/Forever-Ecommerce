import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
            <img src={assets.logo} className='mb-5 w-32' alt="" />
            <p className='w-full md:w-2/3 text-gray-600'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident odio corrupti quam distinctio sapiente cupiditate excepturi. Laboriosam sit assumenda excepturi.
            </p>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>COMAPNY</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>+977-98342234434</li>
                <li>contact@foreveryou.com</li>
            </ul>
        </div>
      </div>

      <div>
        <hr />
        <p className='text-center text-sm py-5'> Copyright 2025@ foraver.com -All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
