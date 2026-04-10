import React from 'react'
import profileImg from '../assets/maruf.jpeg'
import {motion} from 'framer-motion'
import { fadeInUp, nameTagAnimation, transitions } from '../utils/animations'

const Hero = () => {
  
  return (
    <div className='min-h-[70vh] flex flex-col justify-center items-center text-center'>
        {/* image and name animation */}
        <div className=''>
          <div className='relative inset-0 bg-linear-to-b from-white/10 to-transparent rounded-full'>
            {/* gradient effect */}
            <div className='absolute'></div>

            {/* static portfolio image */}
            <div className='relative'>
              <img src={profileImg} alt="profile-image" className='w-36 h-36 rounded-full relative z-10 mb-4'/>
            </div>

            {/* animated name tag */}
            <motion.div 
            initial={nameTagAnimation.initial}
            animate={nameTagAnimation.animate}
            transition={nameTagAnimation.transitions}
            style={{
              transformOrigin: "center center"
            }}
            className='bg-white text-black px-4 py-2 rounded-full shadow-lg absolute top-5 -right-26 z-30 -rotate-6'>
              <p className='text-sm font-medium '>Maruf Hasan 👋🏼 </p>
            </motion.div>
          </div>
        </div>

        {/* heading or title */}
        <motion.h1
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        transition={{...transitions.default, delay: 0.4}}
        className='text-3xl md:text-5xl px-2 md:px-0 font-medium mb-4 max-w-xl md:leading-13'>
          <span className='bg-linear-to-r from-white via-gray-300 to-gray-500 text-transparent bg-clip-text'>Building digital</span> <br />
          <span className='bg-linear-to-r from-gray-300 via-gray-400 to-gray-500 text-transparent bg-clip-text'>products, brands, and</span> <br />
          <span className='bg-linear-to-r from-gray-200 via-gray-400 to-gray-500 text-transparent bg-clip-text'>experience.</span>
        </motion.h1>

        {/* button */}
        <motion.button
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        transition={{...transitions.default, delay: 0.6}}
        className='mt-8 px-12 py-4 border border-gray-600 hover:border-gray-400 text-gray-500 bg-[#1A1A1A] hover:text-white text-md transition-colors font-medium rounded-full cursor-pointer'>Latest Work</motion.button>
    </div>
  )
}

export default Hero