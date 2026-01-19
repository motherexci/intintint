
import React from 'react';

interface HeaderProps {
  onLogoClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <button 
          onClick={onLogoClick}
          className="flex items-center space-x-2 group"
        >
          <div className="bg-stone-900 text-white p-2 rounded-lg transform group-hover:rotate-12 transition-transform">
            <i className="fas fa-print"></i>
          </div>
          <span className="font-display text-xl font-bold tracking-tight">PressLogic</span>
        </button>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-stone-600">
          <button onClick={onLogoClick} className="hover:text-stone-900 transition-colors">Services</button>
          <a href="#" className="hover:text-stone-900 transition-colors">Pricing</a>
          <a href="#" className="hover:text-stone-900 transition-colors">Support</a>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="bg-stone-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-stone-800 transition-colors shadow-sm">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
