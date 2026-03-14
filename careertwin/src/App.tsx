import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { OnlineAssessment } from './pages/OnlineAssessment';
import { Resume } from './pages/Resume';
import { InterviewSimulator } from './pages/InterviewSimulator';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white font-sans flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/oa" element={<OnlineAssessment />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/interview" element={<InterviewSimulator />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

