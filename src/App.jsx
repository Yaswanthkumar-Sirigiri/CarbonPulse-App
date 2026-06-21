import { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { ToastContainer } from './components/ui/Toast';

// Lazy load pages for optimization
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const Dashboard = lazy(() => import('./pages/Dashboard').then(m => ({ default: m.Dashboard })));
const Calculator = lazy(() => import('./pages/Calculator').then(m => ({ default: m.Calculator })));
const ActivityLog = lazy(() => import('./pages/ActivityLog').then(m => ({ default: m.ActivityLog })));
const EcoAdvisor = lazy(() => import('./pages/EcoAdvisor').then(m => ({ default: m.EcoAdvisor })));
const Community = lazy(() => import('./pages/Community').then(m => ({ default: m.Community })));
const Profile = lazy(() => import('./pages/Profile').then(m => ({ default: m.Profile })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));

/**
 * Renders the loading fallback spinner
 */
const LoadingSpinner = () => (
  <div className="flex items-center justify-center h-[calc(100vh-100px)] w-full">
    <div className="w-8 h-8 border-4 border-forest-500 border-t-transparent rounded-full animate-spin" aria-label="Loading page"></div>
  </div>
);

function AppContent() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-earth-50 dark:bg-gray-950 text-gray-800 dark:text-gray-150 transition-theme flex flex-col font-sans">
        <Header />
        
        <div className="flex flex-1 relative">
          <Routes>
            {/* Landing page with custom Suspense wrapper */}
            <Route 
              path="/" 
              element={
                <Suspense fallback={<LoadingSpinner />}>
                  <Home />
                </Suspense>
              } 
            />
            
            {/* Dashboard and inner app pages wrapped in layout template */}
            <Route
              path="/*"
              element={
                <div className="flex w-full">
                  <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
                  <main className="flex-1 min-w-0 overflow-y-auto bg-earth-50/30 dark:bg-gray-950/20">
                    <Suspense fallback={<LoadingSpinner />}>
                      <Routes>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/calculator" element={<Calculator />} />
                        <Route path="/log" element={<ActivityLog />} />
                        <Route path="/advisor" element={<EcoAdvisor />} />
                        <Route path="/community" element={<Community />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/about" element={<About />} />
                        {/* Fallback to dashboard */}
                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                      </Routes>
                    </Suspense>
                  </main>
                </div>
              }
            />
          </Routes>
        </div>

        {/* Floating alerts overlay container */}
        <ToastContainer />
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
