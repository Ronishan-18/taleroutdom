import './App.css';
import Nav from './componends/navbar';
import Footer from './componends/footer';
import './assets/css/animate.css';
import './assets/css/flex-slider.css'
import './assets/css/fontawesome.css'
import './assets/css/templatemo-tale-seo-agency.css'
import Home from './pages/Home';
import About from './pages/AboutUs';
import Faq from './pages/Faq';
import Contact from './pages/Contact';
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
 
      <div className="App">
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
        </Routes>
        <Footer />
      </div>
  
  );
}

export default App;
