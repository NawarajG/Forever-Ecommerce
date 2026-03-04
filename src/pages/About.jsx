import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

function About() {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img src={assets.about_img} className='w-full md:max-w-[450px]' alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis voluptatum, temporibus sit modi necessitatibus autem, nostrum atque labore rem molestiae officiis dolorum, hic laudantium eum. Fugiat ex, voluptatibus laborum odit delectus minima repellat explicabo? Maiores deserunt fugiat fugit distinctio quibusdam.</p>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Rem exercitationem excepturi corporis quod recusandae vel ipsa quia architecto, veritatis sapiente illum iure ducimus reiciendis, atque eaque harum odit possimus ipsum consequuntur quas! Nihil autem doloremque, voluptatibus quae optio suscipit nobis!</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. In maiores tempore cum quae exercitationem, excepturi quasi, laborum, aut reprehenderit quo natus consequuntur error dolorem reiciendis sequi modi repellat laboriosam? Hic.</p>
        </div>
      </div>

      <div className='py-4 text-xl'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 md:py-20 flex flex-col gap-5'>
          <b>Quality Assurance: </b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Porro, optio?</p>
        </div>
        <div className='border px-10 md:px-16 py-8 md:py-20 flex flex-col gap-5'>
          <b>Convenience: </b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Porro, optio?</p>
        </div>
        <div className='border px-10 md:px-16 py-8 md:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer: </b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Porro, optio?</p>
        </div>
      </div>
      <NewsLetterBox />
    </div>
  )
}

export default About
