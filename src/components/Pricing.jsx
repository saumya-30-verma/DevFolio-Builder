import React from 'react'
import PricingCard from './PricingCard';
import PricingData from '../data/PricingData';

function Pricing () {
  return (
    <section className='pricing'>
       <h2>Simple Pricing</h2>

       <div className='pricing-container'>
        {PricingData.map((plan,index) => (
          <PricingCard key={index} plan= {plan} />
        ))}
       
       </div>
    </section>
  );
}

export default Pricing