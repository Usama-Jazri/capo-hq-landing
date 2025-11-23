import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { ChevronRight } from 'lucide-react';

const navItems = [
  { name: 'HOME', href: '#' },
  { name: 'SOLUTIONS', href: '#services' },
  { name: 'CASE_STUDIES', href: '#case-studies' },
  { name: 'BLOGS', href: '#blogs' },
  { name: 'CONTACT', href: '#contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/80 backdrop-blur-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Logo />
        <nav className="flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="nav-link"
            >
              <ChevronRight className="w-4 h-4" />
              <span>{item.name}_</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}