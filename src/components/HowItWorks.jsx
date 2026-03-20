import React from 'react'
import HowItWorksData from '../data/HowItworksData'

const HowItWorks = () => {
  return (
    <section className='how-it-works'>
        <h2>How DevFolio Works?</h2>

        <div className='steps-container'>
            {HowItWorksData.map ((step,index) => (
                <div className='step-card' key={index}>
                    <h3>{index+1}.{step.title}</h3>
                    <p>{step.description}</p>
                    </div>
            ))}

        </div>
    </section>
  )
}

export default HowItWorks