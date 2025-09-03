
import React from 'react';

const NavLink: React.FC<{ href: string; children: React.ReactNode; isActive?: boolean }> = ({ href, children, isActive = false }) => {
  const activeClass = isActive ? 'text-yellow-400' : 'text-white hover:text-yellow-400';
  return (
    <li>
      <a href={href} className={`text-sm font-bold uppercase tracking-wider transition-colors duration-300 ${activeClass}`}>
        {children}
      </a>
    </li>
  );
};


const Header: React.FC = () => {
  const navItems = ['HOME', 'ABOUT', 'FEATURES', 'WORKS', 'TEAM', 'PRICING', 'BLOG', 'CONTACTS'];
  
  return (
    <header className="absolute top-0 left-0 right-0 z-20">
      <nav className="container mx-auto px-6 py-8 flex justify-between items-center">
        <div className="text-3xl font-black tracking-wider">
          <span className="text-yellow-400">X</span>LACER2K
        </div>
        <ul className="hidden md:flex items-center space-x-8">
          {navItems.map((item, index) => (
            <NavLink key={item} href="#" isActive={index === 0}>
              {item}
            </NavLink>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;