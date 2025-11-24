import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Properties from './components/Properties';
import Lots from './components/Lots';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PropertyDetails from './components/PropertyDetails';
import FinancingSimulator from './components/FinancingSimulator';
import PropertiesAlugar from './components/PropertiesAlugar';

const HomePage = () => (
  <>
    <Hero />
    <Properties />
    <PropertiesAlugar />
    <Lots />
    <About />
    <Contact />
  </>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={
            <>
              <Header />
              <HomePage />
              <Footer />
            </>
          } />
          <Route path="/imovel/:id" element={<PropertyDetails />} />
          <Route path="/simulador" element={<FinancingSimulator />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;