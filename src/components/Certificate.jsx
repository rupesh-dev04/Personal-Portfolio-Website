import React from 'react'
import { motion } from 'framer-motion'
import { certificate } from '../assets/assets'
import CertificateCard from './CertificateCard'
import { FaArrowRight } from 'react-icons/fa'

const Certificate = () => {
  return (
    <motion.div
    initial = {{opacity:0 , y:50}}
    whileInView={{opacity:1 , y:0}}
    transition={{duration:1 , ease: 'easeOut'}}
    viewport={{once: false , amount: 0.2}}
    id='certificate'
    className='py-20 bg-dark-200'
    >

        <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center mb-4'>
                My <span className='text-purple'>Certification</span>
            </h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
                These certifications showcase my dedication to continuous learning, 
                technical growth, and building industry-ready skills.
            </p>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
                {/* Project card */}
                {
                    certificate.map((certificate, index) => (
                        <CertificateCard key={index} {...certificate}/>
                    ))
                }
            </div>
            <div className='text-center mt-12'>
                <a href="#" className='inline-flex items-center px-3 py-6 border border-purple
                rounded-lg font-medium hover:bg-purple/20 transition duration-300'>
                    <span>View More Certification</span>
                    <FaArrowRight className='ml-2'/>
                </a>
            </div>
        </div>
      
    </motion.div>
  )
}

export default Certificate
