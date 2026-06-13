import React, { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import './Header.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Giới thiệu', href: '#intro' },
    { name: 'Prim', href: '#prim' },
    { name: 'Kruskal', href: '#kruskal' },
    { name: 'Dijkstra', href: '#dijkstra' },
    { name: 'Huffman', href: '#huffman' },
    { name: 'Thảo luận', href: '#discussion' },
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <a href="#" className="logo">
          <Code2 size={28} color="var(--primary)" />
          <span>ThamLam<span style={{ color: 'var(--primary)' }}>.app</span></span>
        </a>
        
        <nav className="desktop-nav">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="nav-link">{link.name}</a>
          ))}
        </nav>

        <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mobile-nav glass-panel"
        >
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              {link.name}
            </a>
          ))}
        </motion.nav>
      )}
    </header>
  );
}
