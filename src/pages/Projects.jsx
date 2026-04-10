import React from 'react'
import { motion } from 'framer-motion'
import backgroundImage from '../assets/bg3.jpg'

import project1 from '../assets/project1.jpg'
import project2 from '../assets/project2.jpg'
import project3 from '../assets/project3.jpg'
import project4 from '../assets/project4.jpg'
import { fadeInUp, transitions } from '../utils/animations'


const projectsApi = [
  {
    image: project1,
    heading: "Cloud Migration for TechCorp",
    description: "Augue purus malesuada pulvinar faucibus vel id hac. Sed duis sit vitae platea nulla nunc egestas pellentesque et."
  },
  {
    image: project2,
    heading: "Cloud Migration for TechCorp",
    description: "Augue purus malesuada pulvinar faucibus vel id hac. Sed duis sit vitae platea nulla nunc egestas pellentesque et."
  },
  {
    image: project3,
    heading: "Cloud Migration for TechCorp",
    description: "Augue purus malesuada pulvinar faucibus vel id hac. Sed duis sit vitae platea nulla nunc egestas pellentesque et."
  },
  {
    image: project4,
    heading: "Cloud Migration for TechCorp",
    description: "Augue purus malesuada pulvinar faucibus vel id hac. Sed duis sit vitae platea nulla nunc egestas pellentesque et."
  },
]

// console.log(projectsApi)


const Projects = () => {
  return (
    <div className='min-h-screen w-full flex flex-col items-center bg-cover bg-center mx-auto lg:px-6 px-4' style={{backgroundImage: `url(${backgroundImage})`}}>
      <motion.div
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      transition={{...transitions.default}}
      className='flex flex-col items-center'
      >
        <motion.h2
        variants={fadeInUp}
      initial="initial"
      animate="animate"
      transition={{...transitions.default}}
        className='text-lg font-medium text-green-600 mt-4 md:mt-8 '>OUR PORTFOLIO</motion.h2>
      <motion.h2
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      transition={{...transitions.default, delay: 0.2}}
      className='text-3xl md:text-5xl text-cyan-500/80 md:w-3xl text-center py-3 md:py-6'>Explore Our Portfolio <span className='text-emerald-500/80 italic'>and Showcase Our Best Work</span></motion.h2>
      <motion.p
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      transition={{...transitions.default, delay: 0.4}}
      className='text-lg text-gray-300 lg:w-5xl text-center'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sed atque harum, fuga necessitatibus qui reprehenderit eius. Cupiditate dolorum nobis temporibus.</motion.p>
      </motion.div>

      <motion.div
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      transition={{...transitions.default, delay:  0.6}}
      className='max-w-375 md:p-8 mx-auto mt-8 md:mb-20 mb-8'>
        <div className=' grid grid-cols-1 md:grid-cols-2 gap-8'>
          {
          projectsApi.map((item, index) => (
            <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{...transitions.default, delay: index * 0.4}}
            key={index}
            className=' shadow-xl overflow-hidden shadow-black cursor-pointer'>
              <img src={item.image} alt='' className='w-full rounded-t-lg transition-all duration-300 hover:scale-105'/>

              <div className='bg-gray-600 p-6 rounded-b-lg'>
                <h2 className='text-2xl text-gray-100 font-medium mb-2'>{item.heading}</h2>
                <p className='text-md text-gray-300'>{item.description}</p>

                <button className='text-md text-green-500 font-medium transition-all hover:text-gray-200 hover:underline mt-6'>
                  <a href="#">VIEW CASE STUDY</a>
                </button>
              </div>
            </motion.div>
          ))
        }
        </div>
      </motion.div>
    </div>
  )
}

export default Projects