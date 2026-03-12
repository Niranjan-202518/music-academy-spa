import { Routes, Route, Link } from "react-router-dom";
import Home from "./assets/components/Home";
import Courses from "./assets/components/Courses";
import About from "./assets/components/About";



export default function App() {
  return (
    <>
      <header className="nav">
        <h2>Melody Music Academy</h2>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <footer className="footer">
        © 2026 Melody Music Academy
      </footer>
    </>
  );
}
