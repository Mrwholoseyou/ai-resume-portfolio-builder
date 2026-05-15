import { Routes, Route } from 'react-router-dom';
import { ResumeProvider } from './context/ResumeContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import BuilderPage from './pages/BuilderPage';
import PreviewPage from './pages/PreviewPage';
import PortfolioPage from './pages/PortfolioPage';
import InterviewPage from './pages/InterviewPage';
import WorkspacePage from './pages/WorkspacePage';
import './App.css';

function App() {
  return (
    <ResumeProvider>
      <div className="app">
        <Routes>
          <Route path="/" element={<><Navbar /><LandingPage /></>} />
          <Route path="/builder" element={<><Navbar /><BuilderPage /></>} />
          <Route path="/preview" element={<><Navbar /><PreviewPage /></>} />
          <Route path="/interview" element={<><Navbar /><InterviewPage /></>} />
          <Route path="/workspace" element={<WorkspacePage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
        </Routes>
      </div>
    </ResumeProvider>
  );
}

export default App;

