import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Services from './pages/Services';
import References from './pages/References';
import Contact from './pages/Contact';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminResource from './pages/admin/AdminResource';

function App() {
  return (
    <BrowserRouter>
      <header>
        <Link className="logo" to="/" aria-label="Natnael Getachew home">
          <img src="/logo.png" alt="NG Logo" />
        </Link>
        <div className="site-title">
          <h1>Natnael Getachew</h1>
          <p>Digital Health Engineer</p>
        </div>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About Me</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/references">References</NavLink>
          <NavLink to="/contact">Contact Me</NavLink>
          <NavLink className="admin-nav-link" to="/admin">Admin Dashboard</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/references" element={<References />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/projects" element={<AdminResource resource="projects" />} />
          <Route path="/admin/services" element={<AdminResource resource="services" />} />
          <Route path="/admin/references" element={<AdminResource resource="references" />} />
          <Route path="/admin/users" element={<AdminResource resource="users" />} />
          <Route path="*" element={<section className="admin-page"><h2>Page not found</h2><Link to="/">Return home</Link></section>} />
        </Routes>
      </main>
      <footer className="site-footer"><p>© {new Date().getFullYear()} Natnael Getachew. All rights reserved.</p></footer>
    </BrowserRouter>
  );
}

export default App;
