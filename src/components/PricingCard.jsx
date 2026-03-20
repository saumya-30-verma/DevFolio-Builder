import React from 'react'

function PricingCard ({plan}) {
  return (
    <div className='PricingCard'>

        <h3>{plan.title}</h3>
        <h2>{plan.price}</h2>
        <p>{plan.description}</p>
        <button>Choose Plan</button>
    </div>
  );
}

export default PricingCard