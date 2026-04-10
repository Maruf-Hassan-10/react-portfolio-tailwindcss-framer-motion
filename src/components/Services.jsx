import React from 'react'
import { LuPencil } from "react-icons/lu";
import { BsPhone } from "react-icons/bs";
import { MdOutlineDesignServices } from 'react-icons/md';
import { TbCode } from 'react-icons/tb';
import { motion } from 'framer-motion';
import { fadeInUp, transitions } from '../utils/animations';

const services = [
    {
        icon: <LuPencil className='text-2xl'/>,
        title: "UX & UI",
        description: "Designing interfaces that are intuitive, efficient, and enjoyable to use."
    },
    {
        icon: <BsPhone className='text-2xl'/>,
        title: "Web & Mobile App",
        description: "Transforming ideas into exceptional web and mobile app experiences."
    },
    {
        icon: <MdOutlineDesignServices className='text-2xl'/>,
        title: "Design & Creative",
        description: "Crafting visually stunning designs that connect with your audience."
    },
    {
        icon: <TbCode className='text-2xl'/>,
        title: "Development",
        description: "Bringing your vision to life with the latest technology and design trends."
    },
]

const Services = () => {
  return (
    <section className='py-20 px-4 md:px-6 bg-[#0D0D0D]'>
        <motion.div 
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        transition={{...transitions.default}}
        className='max-w-6xl mx-auto text-center mb-16'>
            <h2 className='text-2xl md:text-3xl mb-1 font-semibold'>
            <span className='bg-linear-to-r from-white via-gray-200 to-gray-300 text-transparent bg-clip-text'>Collaborate with brands</span>
            <span className='text-[28px] bg-linear-to-r from-gray-300 to-gray-500 text-transparent bg-clip-text'>and agencies to</span>      
        </h2>
        <p className='text-2xl md:text-3xl mb-1 font-semibold'><span className='text-[27px] bg-linear-to-r from-gray-100 via-gray-400 to-gray-500 text-transparent bg-clip-text'>create impactful results.</span></p>
        </motion.div>

        <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            {
                services.map((service, index) => (
                    <motion.div
                    variants={fadeInUp}
                    initial="initial"
                    animate="animate"
                    transition={{...transitions.default, delay: index * 0.2}}
                    key={index} 
                    className='bg-black/30 backdrop-blur-sm border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors '>
                        <div className='bg-gray-800/50 inline-block p-3 rounded-lg mb-4'>{service.icon}</div>
                        <h3 className='text-xl font-medium text-white mb-2'>{service.title}</h3>
                        <p className='text-gray-400 text-sm'>{service.description}</p>
                    </motion.div>
                ))
            }
        </div>
    </section>
  )
}

export default Services