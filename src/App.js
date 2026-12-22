import './App.css';
import { Routes, Route } from 'react-router-dom';
import About from './pages/About';
import Home from './pages/Home';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Contact from './pages/Contact';
import Samples from './pages/Samples';
import Inquiry from './pages/Inquiry';

function App() {
  return (
    <div className="App">
      <Navbar/>
     <Routes>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="samples" element={<Samples />} />
        <Route path="inquiry" element={<Inquiry />} />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
