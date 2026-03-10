import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from "../Pages/Home";
import Projects from "../Pages/Projects";
import ProjectDetails from "../Pages/ProjectDetails"; 
import Services from "../Pages/Services";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import NotFound from "../Pages/NotFound";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/project-details" element={<ProjectDetails />} /> 
    <Route path="/services" element={<Services />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;