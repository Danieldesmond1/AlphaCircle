import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AppDetails from './pages/AppDetails';
import RequestApp from './pages/RequestApp';
import Categories from './pages/Categories';
import { appsMockData } from './data/appsMockData';

function App() {
  // 1. Establish state to track which tab view is currently mounted
  const [currentView, setCurrentView] = useState('home'); // 'home', 'categories', 'request'
  const [selectedApp, setSelectedApp] = useState(null);

  // Helper helper to locate app objects based on unique id keys
  const handleSelectApp = (appId) => {
    const app = appsMockData.find(a => a.id === appId);
    setSelectedApp(app);
  };

  // 2. Central layout router callback
  const handleNavigate = (viewName) => {
    setCurrentView(viewName);
    setSelectedApp(null); // Clear active item view when clicking around navigation tabs
  };

  // 3. Dynamic Switcher Logic
  const renderMainContent = () => {
    // Deep link page takes absolute render priority if an asset card is active
    if (selectedApp) {
      return <AppDetails app={selectedApp} onBack={() => setSelectedApp(null)} />;
    }

    switch (currentView) {
      case 'home':
        return <Home onAppClick={handleSelectApp} />;
      case 'request':
        return <RequestApp />;
      case 'categories':
        return <Categories />;
      default:
        return <Home onAppClick={handleSelectApp} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      {/* 4. Pass navigation control flags down to the navbar component */}
      <Navbar currentView={currentView} onNavigate={handleNavigate} />
      
      {/* Dynamic Route View Switching Workspace Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-fadeIn">
          {renderMainContent()}
        </div>
      </main>
    </div>
  );
}

export default App;