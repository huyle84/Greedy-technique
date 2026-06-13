import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, SkipForward, RotateCcw } from 'lucide-react';
import './Algorithm.css';

const nodes = [
  { id: 'a', x: 50, y: 150 },
  { id: 'b', x: 250, y: 50 },
  { id: 'c', x: 450, y: 50 },
  { id: 'd', x: 450, y: 250 },
  { id: 'e', x: 250, y: 250 },
  { id: 'f', x: 250, y: 150 },
];

const edges = [
  { id: 'a-b', u: 'a', v: 'b', weight: 3 },
  { id: 'a-e', u: 'a', v: 'e', weight: 6 },
  { id: 'a-f', u: 'a', v: 'f', weight: 5 },
  { id: 'b-c', u: 'b', v: 'c', weight: 1 },
  { id: 'b-f', u: 'b', v: 'f', weight: 4 },
  { id: 'c-d', u: 'c', v: 'd', weight: 6 },
  { id: 'c-f', u: 'c', v: 'f', weight: 4 },
  { id: 'd-e', u: 'd', v: 'e', weight: 8 },
  { id: 'd-f', u: 'd', v: 'f', weight: 5 },
  { id: 'e-f', u: 'e', v: 'f', weight: 2 },
];

const steps = [
  { msg: "Bắt đầu từ đỉnh a", activeNodes: ['a'], activeEdges: [] },
  { msg: "Chọn cạnh nhỏ nhất kề a: (a,b) trọng số 3", activeNodes: ['a', 'b'], activeEdges: ['a-b'] },
  { msg: "Chọn cạnh kề {a,b}: (b,c) trọng số 1", activeNodes: ['a', 'b', 'c'], activeEdges: ['a-b', 'b-c'] },
  { msg: "Chọn cạnh kề {a,b,c}: (b,f) hoặc (c,f) trọng số 4. Chọn (b,f)", activeNodes: ['a', 'b', 'c', 'f'], activeEdges: ['a-b', 'b-c', 'b-f'] },
  { msg: "Chọn cạnh kề {a,b,c,f}: (f,e) trọng số 2", activeNodes: ['a', 'b', 'c', 'f', 'e'], activeEdges: ['a-b', 'b-c', 'b-f', 'e-f'] },
  { msg: "Chọn cạnh kề {a,b,c,f,e}: (d,f) trọng số 5", activeNodes: ['a', 'b', 'c', 'f', 'e', 'd'], activeEdges: ['a-b', 'b-c', 'b-f', 'e-f', 'd-f'] },
  { msg: "Hoàn tất! Cây khung nhỏ nhất (MST) có tổng trọng số = 15", activeNodes: ['a', 'b', 'c', 'f', 'e', 'd'], activeEdges: ['a-b', 'b-c', 'b-f', 'e-f', 'd-f'], done: true }
];

export default function AlgorithmPrim() {
  const [stepIdx, setStepIdx] = useState(0);
  const currentStep = steps[stepIdx];

  return (
    <section id="prim" className="section-container">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <h2 className="heading-md">Thuật toán Prim</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
          Ý tưởng tham lam: Xây dựng MST bằng cách lần lượt thêm đỉnh gần nhất chưa thuộc cây vào cây hiện tại.
        </p>

        <div className="algo-container">
          <div className="algo-visualizer glass-panel">
            <svg viewBox="0 0 500 300" className="graph-svg">
              {/* Draw Edges */}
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
                    />
                    <text 
                      x={(uNode.x + vNode.x)/2} 
                      y={(uNode.y + vNode.y)/2 - 5}
                      className="edge-weight"
                    >
                      {edge.weight}
                    </text>
                  </g>
                );
              })}
              
              {/* Draw Nodes */}
              {nodes.map(node => {
                const isActive = currentStep.activeNodes.includes(node.id);
                return (
                  <g key={node.id}>
                    <circle 
                      cx={node.x} cy={node.y} r="18" 
                      className={`graph-node ${isActive ? 'active' : ''}`}
                    />
                    <text x={node.x} y={node.y} className="node-label">{node.id}</text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="algo-controls glass-panel">
            <h3>Từng bước thực hiện</h3>
            <div className="step-message">
              <strong>Bước {stepIdx + 1}:</strong> {currentStep.msg}
            </div>
            
            <div className="control-buttons">
              <button 
                className="btn btn-outline" 
                onClick={() => setStepIdx(0)}
                disabled={stepIdx === 0}
              >
                <RotateCcw size={16} /> Làm lại
              </button>
              <button 
                className="btn" 
                onClick={() => setStepIdx(s => Math.min(steps.length - 1, s + 1))}
                disabled={stepIdx === steps.length - 1}
              >
                Tiếp theo <SkipForward size={16} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
