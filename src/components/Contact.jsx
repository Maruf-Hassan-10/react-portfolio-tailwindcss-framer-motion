import React from 'react'
import { LuHandshake } from "react-icons/lu";
import { motion } from 'framer-motion';
import { fadeInUp, transitions } from '../utils/animations';

const Contact = () => {
  return (
    <section className='md:py-32 py-24  px-4 md:px-6 bg-[#0F0F0F]/70'>
        <div className='max-w-6xl mx-auto text-center'>
            <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{...transitions.default}}
            className='mb-12'>
              <div className='size-24 mx-auto bg-gray-900 rounded-full flex justify-center items-center mb-8'>
                <LuHandshake className='text-5xl text-gray-400'/>
              </div>

            <h2 className='text-3xl md:text-4xl lg:text-5xl font-semibold md:leading-14 mb-12'>
                <span className='bg-linear-to-r from-white via-gray-300 to-gray-500 text-transparent bg-clip-text '>Tell me about your next</span>
                <br className='md:block hidden'/>
                <span className='bg-linear-to-r from-white via-gray-400 to-gray-500 text-transparent bg-clip-text'> project</span>
            </h2>
            </motion.div>

            <motion.div 
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{...transitions.default, delay: 0.2}}
            className='flex flex-wrap justify-center gap-4'>
              <a href="mailto:help.yourassistant@gmail.com" className='inline-flex items-center px-8 py-3.5 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-colors hover:underline'>Email Me</a>
              <a href="https://wa.me/01632535258" target='_blank' className='inline-flex items-center px-8 py-3.5 text-white rounded-full border border-gray-700 hover:border-gray-500 transition-colors hover:underline'>WhatsApp</a>
            </motion.div>
        </div>
    </section>
  )
}

export default Contact
