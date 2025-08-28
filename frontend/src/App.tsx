import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';

// Components
import Navbar from './components/Navbar.tsx';
import Sidebar from './components/Sidebar.tsx';

// Pages
import Dashboard from './pages/Dashboard.tsx';
import Employees from './pages/Employees.tsx';
import Onboarding from './pages/Onboarding.tsx';
import Analytics from './pages/Analytics.tsx';
import AIChat from './pages/AIChat.tsx';

// Create a client
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 p-6">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/employees" element={<Employees />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/ai-chat" element={<AIChat />} />
              </Routes>
            </main>
          </div>
          <Toaster position="top-right" />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
