import { CodeXml } from 'lucide'
import React from 'react'
import { motion } from 'framer-motion';
import { LuCodeXml } from "react-icons/lu";
import { LuRocket } from "react-icons/lu";
import { FiUsers } from "react-icons/fi";
import { LuLightbulb } from "react-icons/lu";
import { fadeInUp, transitions } from '../utils/animations';





const highlights = [
  {
    icon: <LuCodeXml className='w-6 h-6 text-emerald-500 '/>,
    title: "Clean Code",
    description: "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: <LuRocket className='w-6 h-6 text-emerald-500'/>,
    title: "Performance",
    description: "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: <FiUsers className='w-6 h-6 text-emerald-500'/>,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life",
  },
  {
    icon: <LuLightbulb className='w-6 h-6 text-emerald-500'/>,
    title: "Innovation",
    description: "Staying ahead with the latest technologies and best practices."
  },

]

// console.log(highlights)

const About = () => {
  return (
    <section  className='min-h-screen relative overflow-hidden lg:px-6 px-4'>
      <div className='max-w-375 mx-auto relative z-10 md:p-6'>
        <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        transition={{...transitions.default}}
        className='flex flex-col text-center justify-center my-2 md:py-2 mb-8 md:mb-16 '>
              <span className='text-cyan-600 text-lg font-medium tracking-wider uppercase mb-1'>About Me</span>
              <p className='text-md text-gray-400'>Create a compelling story for your brand...</p>
        </motion.div>
        <div className='grid lg:grid-cols-2 gap-16 items-center'>
          {/* left Column */}
          
          <div className='space-y-8'>
            
            <motion.h2
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{...transitions.default, delay: 0.2}}
            className='text-4xl md:text-5xl font-bold md:leading-tight text-green-700'>
              Building the future,
              <span className='font-serif italic font-normal text-white'> one component at a time.</span>
            </motion.h2>

            <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{...transitions.default, delay: 0.4}}
            className='space-y-4 text-gray-400'>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque voluptate eos id a maiores voluptas ut sint natus facilis, nemo dignissimos accusantium repellat! Ex dolorum doloremque iste incidunt, placeat sapiente doloribus, optio maxime voluptatum tempore sequi facere atque ratione id.
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque voluptate eos id a maiores voluptas ut sint natus facilis, nemo dignissimos accusantium repellat! Ex dolorum doloremque iste incidunt, placeat sapiente doloribus, optio facere atque ratione id.
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque voluptate eos id a maiores voluptas ut sint natus facilis, nemo dignissimos accusantium repellat! Ex dolorum doloremque iste incidunt, placeat sapiente  atque ratione id.
              </p>
            </motion.div>

            <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{...transitions.default, delay: 0.6}}
            className='shadow-lg shadow-green-950 border border-green-900 rounded-2xl p-6 '>
              <p className='text-lg font-medium italic '>
                "My mission is to create digital experiences that are not just functional, but truly delightful - products that users love to use and developers love to maintain."
              </p>
            </motion.div>
          </div>

          {/* Right Column - Hilighrs */}


          <div className='grid sm:grid-cols-2 gap-6 mb-8 md:mb-0'>
            {
              highlights.map((highlight, index) => (
                <motion.div
                variants={fadeInUp}
                initial="initial"
                animate="animate"
                transition={{...transitions.default, delay: index * 0.2}}
                key={index} className='p-6 bg-gray-900/30 rounded-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer'>
                  <div className='w-12 h-12 bg-green-900/10 rounded-md flex justify-center items-center hover:bg-green-800/20 transition-all mb-4'>
                    {highlight.icon}
                  </div>
                  <h3 className='text-xl font-semibold mb-2'>{highlight.title}</h3>
                  <p className='text-sm text-gray-400'>{highlight.description}</p>
                </motion.div>
              ))
            }
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

// {
//           highlights.map((highlight, index) => (
//             <img src={highlight.icon} alt="" className='w-12 h-12'/>
//           ))
//         }