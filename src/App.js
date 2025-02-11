import './App.css';
import Header from './header';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './home';
import Sign from './sign';
import Profile from './profile';
import top from './top.png';
import About from './about';
import Contact from './contact';
import Dashboard from './dashboard';
import Resouce from './resouce';
import Selfasses from './selfasses';
import Register from './register';
import Marketplace from './marketplace';
import FarmingGuidance from './farmingguidence';
import Kavulu from './kavulu';
import WasteManagement from './wastemanagement';
import AIInsights from './aiinsights';
import Buy from './buy';
import Sell from './sell';
import Buyying from './buyying';

function App() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', 
    });
  };


  return (
    <>
      <section id='main'>
        <Header />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sign" element={<Sign />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/about" element={<About />} /> 
            <Route path="/dashboard" element={<Dashboard />} /> 
            <Route path="/contact" element={<Contact />} /> 
            <Route path="/resouce" element={<Resouce/>} />
            <Route path="/selfasses" element={<Selfasses/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/marketplace" element={<Marketplace/>} />
        <Route path="/farmingguidance" element={<FarmingGuidance/>} />
        <Route path="/kavulu" element={<Kavulu/>} />
        <Route path="/waste" element={<WasteManagement/>} />
        <Route path="/aiinsights" element={<AIInsights/>} />
        <Route path="/buy" element={<Buy/>} />
        <Route path="/sell" element={<Sell/>} />
        <Route path="/buyying/:category" element={<Buyying/>} />

          </Routes>
        </BrowserRouter>
      </section>
      <div id="top" onClick={scrollToTop} title="Back to Top">
        <img 
          src={top} 
          alt="Back to Top" 
        />
      </div>
      

    </>
  );
}

export default App;
