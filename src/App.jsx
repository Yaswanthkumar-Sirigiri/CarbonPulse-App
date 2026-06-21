import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { ToastContainer } from './components/ui/Toast';

// Pages
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { Calculator } from './pages/Calculator';
import { ActivityLog } from './pages/ActivityLog';
import { EcoAdvisor } from './pages/EcoAdvisor';
import { Community } from './pages/Community';
import { Profile } from './pages/Profile';
import { About } from './pages/About';

function AppContent() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-earth-50 dark:bg-gray-950 text-gray-800 dark:text-gray-150 transition-theme flex flex-col font-sans">
        <Header />
        
        <div className="flex flex-1 relative">
          <Routes>
            {/* Landing page has no sidebar */}
            <Route path="/" element={<Home />} />
            
            {/* Dashboard and inner app pages have the layout template */}
            <Route
              path="/*"
              element={
                <div className="flex w-full">
                  <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
                  <main className="flex-1 min-w-0 overflow-y-auto bg-earth-50/30 dark:bg-gray-950/20">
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
