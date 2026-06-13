import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import AlgorithmPrim from './components/AlgorithmPrim';
import AlgorithmKruskal from './components/AlgorithmKruskal';
import AlgorithmDijkstra from './components/AlgorithmDijkstra';
import AlgorithmHuffman from './components/AlgorithmHuffman';
import AdvancedDiscussions from './components/AdvancedDiscussions';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <Introduction />
        <AlgorithmPrim />
        <AlgorithmKruskal />
        <AlgorithmDijkstra />
        <AlgorithmHuffman />
        <AdvancedDiscussions />
      </main>
      <footer style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', marginTop: '40px' }}>
        <p>Học phần: THIẾT KẾ THUẬT TOÁN NÂNG CAO - Giảng viên: Lê Quốc Huy</p>
      </footer>
    </div>
  );
}

export default App;
