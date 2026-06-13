import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import './Algorithm.css';

const charMap = {
  'A': '10',
  'B': '110',
  'C': '00',
  'D': '01',
  '_': '111'
};

export default function AlgorithmHuffman() {
  const [inputText, setInputText] = useState('DAD_AB');
  
  const encoded = inputText.toUpperCase().split('').map(char => {
    return charMap[char] || '?';
  }).join(' ');

  return (
    <section id="huffman" className="section-container">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <h2 className="heading-md">Cây Huffman và Mã Huffman</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
          Mã hóa có độ dài thay đổi sử dụng cây nhị phân để tạo mã tiền tố (prefix-free code), giúp nén dữ liệu tối ưu.
        </p>

        <div className="algo-container reverse-layout">
          <div className="algo-controls glass-panel">
            <h3>Bảng mã Huffman</h3>
            <table style={{ width: '100%', marginBottom: '20px', borderCollapse: 'collapse', textAlign: 'center' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '8px' }}>Ký hiệu</th>
                  <th style={{ padding: '8px' }}>Tần suất</th>
                  <th style={{ padding: '8px' }}>Codeword</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td>A</td><td>0.35</td><td style={{ color: 'var(--primary)', fontFamily: 'monospace' }}>10</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td>B</td><td>0.10</td><td style={{ color: 'var(--primary)', fontFamily: 'monospace' }}>110</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td>C</td><td>0.20</td><td style={{ color: 'var(--primary)', fontFamily: 'monospace' }}>00</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td>D</td><td>0.20</td><td style={{ color: 'var(--primary)', fontFamily: 'monospace' }}>01</td>
                </tr>
                <tr>
                  <td>_</td><td>0.15</td><td style={{ color: 'var(--primary)', fontFamily: 'monospace' }}>111</td>
                </tr>
              </tbody>
            </table>

            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px' }}>
              <h4>Mô phỏng Mã hóa</h4>
              <input 
                type="text" 
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                style={{ width: '100%', padding: '10px', marginTop: '10px', background: 'var(--bg-dark)', color: '#fff', border: '1px solid var(--border)', borderRadius: '4px' }}
                placeholder="Nhập chuỗi..."
              />
              <div style={{ marginTop: '16px', fontFamily: 'monospace', fontSize: '1.2rem', color: 'var(--success)', wordBreak: 'break-all' }}>
                {encoded}
              </div>
            </div>
          </div>

          <div className="algo-visualizer glass-panel">
            {/* Simple static SVG of the tree matching the slides */}
            <svg viewBox="0 0 500 400" className="graph-svg" style={{ maxHeight: '400px' }}>
              <g stroke="rgba(255,255,255,0.2)" strokeWidth="2">
                <line x1="250" y1="50" x2="150" y2="120" />
                <line x1="250" y1="50" x2="350" y2="120" />
                
                <line x1="150" y1="120" x2="100" y2="220" />
                <line x1="150" y1="120" x2="200" y2="220" />
                
                <line x1="350" y1="120" x2="300" y2="220" />
                <line x1="350" y1="120" x2="400" y2="220" />

                <line x1="400" y1="220" x2="350" y2="320" />
                <line x1="400" y1="220" x2="450" y2="320" />
              </g>

              {/* Edge labels (0 left, 1 right) */}
              <g fill="var(--text-muted)" fontSize="12" fontWeight="bold">
                <text x="190" y="80">0</text> <text x="300" y="80">1</text>
                <text x="115" y="160">0</text> <text x="180" y="160">1</text>
                <text x="315" y="160">0</text> <text x="380" y="160">1</text>
                <text x="365" y="260">0</text> <text x="430" y="260">1</text>
              </g>

              {/* Nodes */}
              <g>
                <circle cx="250" cy="50" r="20" fill="var(--bg-dark)" stroke="var(--border)" strokeWidth="2" />
                <text x="250" y="55" fill="#fff" fontSize="12" textAnchor="middle">1.0</text>

                <circle cx="150" cy="120" r="20" fill="var(--bg-dark)" stroke="var(--border)" strokeWidth="2" />
                <text x="150" y="125" fill="#fff" fontSize="12" textAnchor="middle">0.4</text>

                <circle cx="350" cy="120" r="20" fill="var(--bg-dark)" stroke="var(--border)" strokeWidth="2" />
                <text x="350" y="125" fill="#fff" fontSize="12" textAnchor="middle">0.6</text>

                <circle cx="100" cy="220" r="25" fill="var(--primary)" stroke="#fff" strokeWidth="2" />
                <text x="100" y="215" fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle">C</text>
                <text x="100" y="230" fill="rgba(255,255,255,0.8)" fontSize="10" textAnchor="middle">0.2</text>

                <circle cx="200" cy="220" r="25" fill="var(--primary)" stroke="#fff" strokeWidth="2" />
                <text x="200" y="215" fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle">D</text>
                <text x="200" y="230" fill="rgba(255,255,255,0.8)" fontSize="10" textAnchor="middle">0.2</text>

                <circle cx="300" cy="220" r="25" fill="var(--primary)" stroke="#fff" strokeWidth="2" />
                <text x="300" y="215" fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle">A</text>
                <text x="300" y="230" fill="rgba(255,255,255,0.8)" fontSize="10" textAnchor="middle">0.35</text>

                <circle cx="400" cy="220" r="20" fill="var(--bg-dark)" stroke="var(--border)" strokeWidth="2" />
                <text x="400" y="225" fill="#fff" fontSize="12" textAnchor="middle">0.25</text>

                <circle cx="350" cy="320" r="25" fill="var(--primary)" stroke="#fff" strokeWidth="2" />
                <text x="350" y="315" fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle">B</text>
                <text x="350" y="330" fill="rgba(255,255,255,0.8)" fontSize="10" textAnchor="middle">0.1</text>

                <circle cx="450" cy="320" r="25" fill="var(--primary)" stroke="#fff" strokeWidth="2" />
                <text x="450" y="315" fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle">_</text>
                <text x="450" y="330" fill="rgba(255,255,255,0.8)" fontSize="10" textAnchor="middle">0.15</text>
              </g>
            </svg>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
