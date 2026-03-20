import './App.css'
import {Route, Routes } from 'react-router-dom';
import { Link } from 'react-router-dom';
import MainLayout from './Layouts/MainLayout';
import Home from './Pages/Home';
import Templates from './components/Templates';
import Footer from './components/Footer';
import Builder from './Pages/Builder';

function App() {
  
  return (
    <>
    <MainLayout>
      <Routes>
        <Route path="/" element= {
          <>
          <Home /> 
        <Templates />
        <Footer />
        <section className='builder-teaser'>
          <h2>Build Your Portfolio</h2>
          <p>Create your professional portfolio in minutes with our easy builder.</p>
          <Link to= "/builder">
            <button>Try Builder</button>
          </Link>
        </section>
          </>
        }
        />


        <Route path="/builder" element={<Builder />} />
        <Route path="/home" element={<Home />} />
      </Routes>
        
    </MainLayout>
    </>  
  );
}

export default App
