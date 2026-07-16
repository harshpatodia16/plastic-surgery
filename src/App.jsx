import React from 'react'
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Hero from "./pages/home/Hero";
import Testimonial from "./pages/home/Testimonial";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Testimonial />
      <Footer />
    </div>
  )
}

export default App