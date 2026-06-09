import React from 'react'
import Navbar from './Navbar';
import "./App.css"
import Footer from './Footer';
import Content from './Content';
 function App()  {

  return (
    <div className='container'>
      <h1>React Layout</h1>
      <Navbar/>
      <Content/>
      <Footer/>
      </div>
      
  )
  
}
export default App;