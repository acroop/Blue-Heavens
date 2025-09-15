import React, { useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';import Navbar from './components/Navbar';
// import { ErrorBoundary } from 'react-error-boundary';
// import Home from './pages/Home.tsx';
// import About from './pages/About';
// import Menu from './pages/Menu';
// import Blog from './pages/Blog';
// import Gallery from './pages/Gallery';
// import Contact from './pages/Contact';
import FloatingButtons from './components/FloatingButtons';
// import './App.css';

const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Menu = React.lazy(() => import('./pages/Menu'));
const Blog = React.lazy(() => import('./pages/Blog'));
const Gallery = React.lazy(() => import('./pages/Gallery'));
const Contact = React.lazy(() => import('./pages/Contact'));


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <div className="App">
        <ScrollToTop />
        <Navbar />
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
        <FloatingButtons />
      </div>
    </Router>
  );
}