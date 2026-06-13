import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SkipForward, RotateCcw } from 'lucide-react';
import './Algorithm.css';

const nodes = [
  { id: 'a', x: 50, y: 150 },
  { id: 'b', x: 250, y: 50 },
  { id: 'c', x: 450, y: 50 },
  { id: 'd', x: 250, y: 250 },
  { id: 'e', x: 450, y: 250 },
];

const edges = [
  { id: 'a-b', u: 'a', v: 'b', weight: 3 },
  { id: 'a-d', u: 'a', v: 'd', weight: 7 },
  { id: 'b-c', u: 'b', v: 'c', weight: 4 },
  { id: 'b-d', u: 'b', v: 'd', weight: 2 },
  { id: 'd-e', u: 'd', v: 'e', weight: 4 },
  { id: 'c-e', u: 'c', v: 'e', weight: 5 },
  { id: 'b-e', u: 'b', v: 'e', weight: 6 },
];

const steps = [
  { 
    msg: "Khởi tạo khoảng cách: a=0, các đỉnh khác=\u221E", 
    activeNodes: ['a'], activeEdges: [],
    dists: { a: 0, b: '\u221E', c: '\u221E', d: '\u221E', e: '\u221E' }
  },
  { 
    msg: "Thêm a vào cây. Cập nhật kề: d_b = min(\u221E, 0+3) = 3; d_d = min(\u221E, 0+7) = 7", 
    activeNodes: ['a', 'b'], activeEdges: ['a-b'],
    dists: { a: 0, b: 3, c: '\u221E', d: 7, e: '\u221E' }
  },
  { 
    msg: "Đỉnh gần nhất ngoài cây là b (d=3). Thêm b. Cập nhật: d_c=3+4=7, d_d=min(7, 3+2)=5, d_e=3+6=9", 
    activeNodes: ['a', 'b', 'd'], activeEdges: ['a-b', 'b-d'],
    dists: { a: 0, b: 3, c: 7, d: 5, e: 9 }
  },
  { 
    msg: "Đỉnh gần nhất là d (d=5). Thêm d. Cập nhật kề d: d_e=min(9, 5+4)=9 (không đổi)", 
    activeNodes: ['a', 'b', 'd', 'c'], activeEdges: ['a-b', 'b-d', 'b-c'],
    dists: { a: 0, b: 3, c: 7, d: 5, e: 9 }
  },
  { 
    msg: "Đỉnh gần nhất là c (d=7). Thêm c. Cập nhật kề c: d_e=min(9, 7+5)=9 (không đổi)", 
    activeNodes: ['a', 'b', 'd', 'c', 'e'], activeEdges: ['a-b', 'b-d', 'b-c', 'd-e'],
    dists: { a: 0, b: 3, c: 7, d: 5, e: 9 }
  },
  { 
    msg: "Đỉnh cuối cùng là e (d=9). Thuật toán hoàn tất!", 
    activeNodes: ['a', 'b', 'd', 'c', 'e'], activeEdges: ['a-b', 'b-d', 'b-c', 'd-e'],
    dists: { a: 0, b: 3, c: 7, d: 5, e: 9 }, done: true
  }
];

export default function AlgorithmDijkstra() {
  const [stepIdx, setStepIdx] = useState(0);
  const currentStep = steps[stepIdx];

  return (
    <section id="dijkstra" className="section-container">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <h2 className="heading-md">Thuật toán Dijkstra</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
          Bài toán đường đi ngắn nhất một nguồn. Luôn chọn đỉnh có khoảng cách ước lượng nhỏ nhất (trọng số không âm).
        </p>

        <div className="algo-container">
          <div className="algo-visualizer glass-panel">
            <svg viewBox="0 0 500 300" className="graph-svg">
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="28" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="var(--text-muted)" />
                </marker>
                <marker id="arrowhead-active" markerWidth="10" markerHeight="7" refX="28" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="var(--primary)" />
                </marker>
              </defs>

              {edges.map(edge => {
                const uNode = nodes.find(n => n.id === edge.u);
                const vNode = nodes.find(n => n.id === edge.v);
                const isActive = currentStep.activeEdges.includes(edge.id);
                
                return (
                  <g key={edge.id}>
                    <line 
                      x1={uNode.x} y1={uNode.y} 
                      x2={vNode.x} y2={vNode.y} 
                      className={`graph-edge ${isActive ? 'active' : ''}`}
                      markerEnd={`url(#arrowhead${isActive ? '-active' : ''})`}
                    />
                    <text 
                      x={(uNode.x + vNode.x)/2} 
                      y={(uNode.y + vNode.y)/2 - 10}
                      className="edge-weight"
                    >
                      {edge.weight}
                    </text>
                  </g>
                );
              })}
              
              {nodes.map(node => {
                const isActive = currentStep.activeNodes.includes(node.id);
                return (
                  <g key={node.id}>
                    <circle 
                      cx={node.x} cy={node.y} r="18" 
                      className={`graph-node ${isActive ? 'active' : ''}`}
                    />
                    <text x={node.x} y={node.y} className="node-label">{node.id}</text>
                    <text x={node.x} y={node.y + 35} className="node-dist" fill={isActive ? "var(--primary)" : "var(--text-muted)"} fontSize="14" fontWeight="bold" textAnchor="middle">
                      d={currentStep.dists[node.id]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="algo-controls glass-panel">
            <h3>Bảng khoảng cách</h3>
            <table style={{ width: '100%', marginBottom: '20px', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '8px', textAlign: 'left' }}>Đỉnh</th>
                  <th style={{ padding: '8px', textAlign: 'left' }}>$d_v$</th>
                </tr>
              </thead>
              <tbody>
                {nodes.map(n => (
                  <tr key={n.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '8px' }}>{n.id}</td>
                    <td style={{ padding: '8px', color: currentStep.activeNodes.includes(n.id) ? 'var(--primary)' : 'inherit', fontWeight: 'bold' }}>
                      {currentStep.dists[n.id]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="step-message">
              <strong>Bước {stepIdx + 1}:</strong> {currentStep.msg}
            </div>
            
            <div className="control-buttons">
              <button className="btn btn-outline" onClick={() => setStepIdx(0)} disabled={stepIdx === 0}>
                <RotateCcw size={16} /> Làm lại
              </button>
              <button className="btn" onClick={() => setStepIdx(s => Math.min(steps.length - 1, s + 1))} disabled={stepIdx === steps.length - 1}>
                Tiếp theo <SkipForward size={16} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
