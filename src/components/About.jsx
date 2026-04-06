import React from 'react'
import { motion } from 'framer-motion'
import { aboutInfo, assets } from '../assets/assets'
import { data } from 'react-router-dom'
import { div } from 'framer-motion/client'

const About = () => {
  return (
    <motion.div
    initial = {{opacity:0 , y:50}}
    whileInView={{opacity:1 , y:0}}
    transition={{duration:0.6 , ease: 'easeInOut'}}
    viewport={{once: true}}
    id='about'
    className='py-20 bg-dark-200'
    >
        <div className='container mx-0 px-6'>
            {/* Heading */}
            <h2 className='text-3xl font-bold text-center mb-4'>About
                <span className='text-purple'>Me</span>
            </h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Get to know more 
                about my background and passion
            </p>

            {/* image + my journey */}
            <div className='flex flex-col md:flex-row items-center gap-12'>
                <div className='md:w-1/2 rounded-2xl overflow-hidden'>
                    <motion.img 
                    initial = {{opacity:0 , y:50}}
                    whileInView={{opacity:1 , y:0}}
                    transition={{duration:0.9 , ease: 'easeInOut'}}
                    viewport={{once: false , amount: 0.2}}
                    className='w-full h-full object-cover'
                    src={assets.profileImg} alt="Profile" />
                </div>

                <motion.div 
                initial = {{opacity:0 , y:50}}
                whileInView={{opacity:1 , y:0}}
                transition={{duration:0.9 , ease: 'easeInOut'}}
                viewport={{once: false , amount: 0.2}}
                className='md:w-1/2'
                >
                    <div className='rounded-2xl p-8'>
                        <h3 className='text-2xl font-semibold mb-6'>My Jounrey</h3>
                        <p className='text-gray-300 mb-6'>
                            My journey as a developer started with curiosity and 
                            a deep passion for technology. What began as learning 
                            the basics of programming soon turned into a strong 
                            interest in creating websites and applications that 
                            solve real-world problems. With every project, I 
                            discovered how much I enjoy turning ideas into functional 
                            and user-friendly solutions.
                        </p>
                        <p className='text-gray-300 mb-12'>
                            Driven by this passion, I have built my skills in Java, 
                            Data Structure and Algorithm, Spring Boot, HTML, CSS, JavaScript, React, 
                            and MySQL while continuously learning and improving 
                            every day. I am passionate about writing clean code, 
                            building impactful applications, and challenging myself 
                            to grow as a developer. For me, development is not just 
                            a skill—it is something I genuinely enjoy and want to 
                            pursue as a career.
                        </p>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            {
                                aboutInfo.map((data , index) => (
                                    <div key={index} className='bg-dark-300
                                    rounded-2xl p-6 transition-transform
                                    duration-300 hover:translate-y-2
                                    cursor-pointer'>
                                        <div className='text-purple text-4xl mb-4'>
                                            <data.icon/>
                                        </div>
                                        <h3 className='text-xl font-semibold mb-3'>{data.title}</h3>
                                        <p className='text-gray-400'>{data.description}</p>

                                    </div>
                                ))
                            }
                        </div>
                    </div>

                </motion.div>

            </div>

        </div>
      
    </motion.div>
  )
}

export default About
