import React from 'react'
import Background from "./components/background/Background"
import Hero from "./components/hero/Hero"
import Navbar from "./components/navbar/Navbar"
import Section_1 from './components/section_1/Section_1'
import Section_2 from './components/section_2/Section_2'
import Section_3 from './components/section_3/Section_3'
import Section_4 from './components/section_4/Section_4'
import Actuality from './components/section_actuality/Actuality'

export default function App() {

  
  return(
    <>
     
      <Navbar/>

      <div className='hero-container'>
        <Hero />
        <Background />
      </div>
      <Actuality/>
      <div id="section1"><Section_1/></div>
      <div id="section2"><Section_2/></div>
      <div id="section3"><Section_3/></div>
      <div id="section4"><Section_4/></div>
      
      
      

    
    </>
    
    
    

    
  );
}


