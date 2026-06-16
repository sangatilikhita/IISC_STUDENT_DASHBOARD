import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Courses from "./pages/Courses";
import Attendance from "./pages/Attendance";
import Results from "./pages/Results";
import Contact from "./pages/Contact";
import Curriculum from "./pages/Curriculum";
import Login from "./pages/Login";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container">
        <Routes>
  <Route path="/" element={<Login />} />
  <Route path="/home" element={<Home />} />
  <Route path="/profile" element={<Profile />} />
  <Route path="/courses" element={<Courses />} />
  <Route path="/attendance" element={<Attendance />} />
  <Route path="/results" element={<Results />} />
  <Route path="/curriculum" element={<Curriculum />} />
  <Route path="/contact" element={<Contact />} />
</Routes>
      </div>

      <Footer />
    </BrowserRouter>
  );
}

export default App;