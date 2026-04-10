import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, transitions } from '../utils/animations'

const Footer = () => {
  return (
    <motion.footer 
    variants={fadeInUp}
    initial="initial"
    animate="animate"
    transition={{...transitions.default, delay: 0.4}}
    className='py-8 px-4 md:px-6 border-t border-gray-300/50 bg-[#0F0F0F]/70'>
        <div className='max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-md text-gray-400'>
            <p>© 2026 All rights reserved.</p>

            <div className='flex gap-4 mt-4 md:mt-0'>
                <a href="#" className='hover:text-white transition-colors hover:underline'>LinkedIn</a>
                <span>/</span>
                <a href="#" className='hover:text-white transition-colors hover:underline'>Dribbble</a>
                <span>/</span>
                <a href="#" className='hover:text-white transition-colors hover:underline'>instagram</a>
            </div>
        </div>
    </motion.footer>
  )
}

export default Footer