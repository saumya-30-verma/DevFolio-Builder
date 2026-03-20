import React from 'react'

const Footer = () => {
  return (
    <footer className='footer'>
        <div className='footer-container'>
            <div className='footer-top'>
               <div className='footer-brand'>
             <h2>DevFolio</h2>
             <p>Build your developer portfolio in minutes.</p>
          </div>
          <div className='footer-links'>
            <h4>Quick Links</h4>
             <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Features</a></li>
                <li><a href="#">Pricing</a></li>
                <li><a href="#">Templates</a></li>
             </ul>
          </div>
          <div className='footer-resources'>
            <h4>Resources</h4>
            <ul>
                <li><a href="#">Contact</a></li>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          <div className='footer-social'>
            <h4>Follow Us</h4>

            <ul>
                <li><a href="#">LinkedIn</a></li>
                <li><a href="#">GitHub</a></li>
            </ul>
          </div>
            </div>
            <div className='footer-bottom'>
                  <p>© 2026 DevFolio. All rights reserved.</p>
                </div>
          
        </div>

    </footer>
  );
};

export default Footer;