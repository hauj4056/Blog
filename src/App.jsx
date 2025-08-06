import React from 'react'
import NavBar from './components/Header'
import Footer from './components/Footer'
import BlogCard from './components/BlogCard'
import { BrowserRouter as Router } from 'react-router-dom';
import AppRouter from './Router';

const App = () => {
  return (
    <Router>
    <NavBar/>   
     <AppRouter/>
    <Footer/>
    </Router>
    
  )
}

export default App