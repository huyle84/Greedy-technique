import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="glow-orb primary-orb"></div>
        <div className="glow-orb secondary-orb"></div>
      </div>
      
      <div className="section-container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="badge">THIẾT KẾ THUẬT TOÁN NÂNG CAO</div>
          <h1 className="hero-title">
            Kỹ thuật <span className="text-gradient">Tham Lam</span><br/>
            (Greedy Technique)
          </h1>
          <p className="hero-subtitle">
            Học thuật toán một cách trực quan, sinh động. Xây dựng nghiệm tối ưu hóa thông qua một chuỗi các bước cục bộ không hối tiếc.
          </p>
          
          <div className="hero-actions">
            <a href="#intro" className="btn btn-large">
              Bắt đầu học <ArrowRight size={20} />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <a href="#intro">
          <ChevronDown size={32} color="var(--text-muted)" className="bounce" />
        </a>
      </div>
    </section>
  );
}
