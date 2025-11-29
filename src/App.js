//import logo from './logo.svg';
import './App.css';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Product from './Product';
import Gallery from './Gallery';
import Contact from './Contacts';
import Footer from './Footer';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <Hero/>
      <About/>
      <Gallery/>
      <Product/>
      <Contact/>
      <Footer/>
     

    </div>
  );
}

export default App;
