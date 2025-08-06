import {Route,Routes} from "react-router-dom";
import React from 'react'
import Home from "./pages/Home";
import About from "./pages/About";
import Saved from "./pages/Saved";
import BloogDetail from "./pages/BloogDetail";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/Saved" element={<Saved />} />
      <Route path="/blog/:id" element={<BloogDetail />} />
    </Routes>
  )
}

export default AppRouter