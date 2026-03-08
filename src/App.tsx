import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import WorkoutPlan from './pages/WorkoutPlan';
import Nutrition from './pages/Nutrition';
import BodyFatGuide from './pages/BodyFatGuide';
import FollowCreators from './pages/FollowCreators';
import ScrollToTopButton from './components/common/ScrollToTopButton';
import ScrollToTopOnNavigate from './components/common/ScrollToTopOnNavigate';

function App() {
  return (
    <Router>
      <ScrollToTopOnNavigate />
      <div className="flex flex-col min-h-screen bg-white text-neutral-900 font-sans selection:bg-emerald-500/20">
        <Navbar />
        <main className="flex-grow flex flex-col pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/plan" element={<WorkoutPlan />} />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route path="/body-fat" element={<BodyFatGuide />} />
            <Route path="/creators" element={<FollowCreators />} />
          </Routes>
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </Router>
  );
}

export default App;
