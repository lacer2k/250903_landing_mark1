
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';

const App: React.FC = () => {
  return (
    <div className="relative w-full min-h-screen bg-gray-900 text-white font-sans">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')" }}
      ></div>
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 pattern-overlay"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex items-center">
          <Hero />
        </main>
      </div>
    </div>
  );
};

export default App;
