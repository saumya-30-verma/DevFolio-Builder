const featuresData = [
{
    title: "Ready Templates",
    description: "Create portfolios quickly using modern templates."
},

{
    title: "No Design SKills Needed",
    description: "Focus on coding while we handle the design."
},

{
    title: "Easy Deployment",
    description: "Publish your portfolio in minutes."
},

{
    title: "Custom Domains",
    description: "Connect your own domain easily."
}
];

function Features () {
   return (
     <section className="features">
        <h2>Why Choose DevFolio?</h2>
 
     <div className="features-container">

        {featuresData.map((feature, index) => (
            <div className="feature-card" key={index}>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
             </div>   
        ))}

     </div>

     </section>

);
}
export default Features;