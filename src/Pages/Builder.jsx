import React, { useState } from 'react'
const Builder = () => {

    const [name, setName] = useState("");
    const [bio, setBio] = useState("");
    const [skills, setSkills] = useState("");
    const [portfolio, setPortfolio]= useState(null);

    const handleGenerate =() => {
      console.log("button clicked")
      setPortfolio({
        name: name,
        bio: bio,
        skills: skills.split(",")
      });
    };

  return (
    <div className='builder'>

        <h1>Create Your Portfolio</h1>

        <input 
        type="text" 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder='Enter Your Name'
        />

         <input 
        type="text" 
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        placeholder='Write a short Bio...'
        />

        <input 
        type="text" 
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        placeholder='Enter skills (React, CSS, JS...)'
        />


        {/* <p>Your Name Is: {name}</p>
        <p>Your Bio: {bio}</p>
        <p>Your Skills: {skills}</p> */}
        <button onClick={handleGenerate}>Generate Portfolio</button>

        {portfolio && (
          <div className='portfolio-preview'>
            <h2>{portfolio.name}</h2>
            <p>{portfolio.bio}</p>
            <ul>
              {portfolio.skills.map((skill, index)=> (
                <li key={index}>{skill}</li>
              ))}
            </ul>
        </div>
        )}
    </div>
  )}

export default Builder;