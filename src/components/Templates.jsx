import React from 'react'
import TemplatesData from '../data/TemplatesData';

const Templates = () => {
  return (
    <section className='templates'>
        <div className='container'>

            <h2>Choose Your Portfolio Template</h2>

            <p>
                Pick from professionally designed templates and launch your
                portfolio in minutes.
            </p>
         
         <div className='template-grid'>
          {TemplatesData.map ((Template) => (
            <div className='template-card' key={Template.id}>
                <img src={Template.image} alt={Template.title} />

                <h3>{Template.title}</h3>
                <p>{Template.category}</p>

                <div className='template-btns'>
                    <button>Preview</button>
                    <button>Use Template</button>
                </div>

                </div>
          ))}

         </div>
        </div>
    </section>
  );
};

export default Templates;