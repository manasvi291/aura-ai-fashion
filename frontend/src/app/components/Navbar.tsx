'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Camera, CalendarHeart } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', path: '/', icon: <Sparkles size={18} /> },
    { name: 'Style Analyzer', path: '/style-analyzer', icon: <Camera size={18} /> },
    { name: 'Weekly Picks', path: '/weekly-picks', icon: <CalendarHeart size={18} /> },
    { name: 'Analytics', path: '/analytics', icon: <Sparkles size={18} /> },
  ];

  return (
    <nav className="navbar fade-in">
      <div className="nav-logo">
        <span className="text-gradient">AURA AI FASHION</span>
      </div>
      <div className="nav-links">
        {navLinks.map((link) => {
          const isActive = pathname === link.path;
          return (
            <Link 
              key={link.path} 
              href={link.path}
              className={`nav-link ${isActive ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: isActive ? 1 : 0.7 }}
            >
              {link.icon}
              {link.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
