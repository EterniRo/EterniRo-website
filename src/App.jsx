import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import FieldForce from './pages/FieldForce';
import Career from './pages/Career';
import Contact from './pages/Contact';
import AboutUs from './pages/AboutUs';
import Privacy from './pages/Privacy';
import DeleteAccount from './pages/DeleteAccount';
import NotFound from './pages/NotFound';

import ScrollToTop from './components/ScrollToTop';

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/field-force" element={<FieldForce />} />
          <Route path="/career" element={<Career />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/delete-account" element={<DeleteAccount />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
