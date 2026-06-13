import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SkipForward, RotateCcw } from 'lucide-react';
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
  { id: 'b-c', u: 'b', v: 'c', weight: 1 },
  { id: 'e-f', u: 'e', v: 'f', weight: 2 },
  { id: 'a-b', u: 'a', v: 'b', weight: 3 },
  { id: 'b-f', u: 'b', v: 'f', weight: 4 },
  { id: 'c-f', u: 'c', v: 'f', weight: 4 },
  { id: 'a-f', u: 'a', v: 'f', weight: 5 },
  { id: 'd-f', u: 'd', v: 'f', weight: 5 },
  { id: 'a-e', u: 'a', v: 'e', weight: 6 },
  { id: 'c-d', u: 'c', v: 'd', weight: 6 },
  { id: 'd-e', u: 'd', v: 'e', weight: 8 },
];

const steps = [
  { msg: "Sắp xếp cạnh tăng dần. Tập cạnh MST rỗng.", activeEdges: [], rejectedEdges: [] },
  { msg: "Xét (b,c) w=1: Thêm vì không tạo chu trình.", activeEdges: ['b-c'], rejectedEdges: [] },
  { msg: "Xét (e,f) w=2: Thêm vì không tạo chu trình.", activeEdges: ['b-c', 'e-f'], rejectedEdges: [] },
  { msg: "Xét (a,b) w=3: Thêm vì không tạo chu trình.", activeEdges: ['b-c', 'e-f', 'a-b'], rejectedEdges: [] },
  { msg: "Xét (b,f) w=4: Thêm vì không tạo chu trình.", activeEdges: ['b-c', 'e-f', 'a-b', 'b-f'], rejectedEdges: [] },
  { msg: "Xét (c,f) w=4: Bỏ qua vì tạo chu trình b-c-f-b.", activeEdges: ['b-c', 'e-f', 'a-b', 'b-f'], rejectedEdges: ['c-f'] },
  { msg: "Xét (a,f) w=5: Bỏ qua vì tạo chu trình a-b-f-a.", activeEdges: ['b-c', 'e-f', 'a-b', 'b-f'], rejectedEdges: ['c-f', 'a-f'] },
  { msg: "Xét (d,f) w=5: Thêm vì không tạo chu trình.", activeEdges: ['b-c', 'e-f', 'a-b', 'b-f', 'd-f'], rejectedEdges: ['c-f', 'a-f'] },
  { msg: "Đã có V-1 = 5 cạnh. Dừng. Tổng = 15.", activeEdges: ['b-c', 'e-f', 'a-b', 'b-f', 'd-f'], rejectedEdges: ['c-f', 'a-f'], done: true }
];

export default function AlgorithmKruskal() {
  const [stepIdx, setStepIdx] = useState(0);
  const currentStep = steps[stepIdx];

  return (
    <section id="kruskal" className="section-container">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <h2 className="heading-md">Thuật toán Kruskal</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
          Ý tưởng tham lam: Sắp xếp cạnh tăng dần, lần lượt thêm nếu không tạo chu trình (sử dụng Union-Find).
        </p>

        <div className="algo-container reverse-layout">
          <div className="algo-controls glass-panel">
            <h3>Danh sách cạnh (đã sắp xếp)</h3>
            <div className="edge-list">
              {edges.slice(0, 7).map(e => {
                const isActive = currentStep.activeEdges.includes(e.id);
                const isRejected = currentStep.rejectedEdges.includes(e.id);
                let statusClass = '';
                if (isActive) statusClass = 'accepted';
                if (isRejected) statusClass = 'rejected';
                
                return (
                  <div key={e.id} className={`edge-item ${statusClass}`}>
                    <span>({e.u},{e.v})</span>
                    <span>w={e.weight}</span>
                  </div>
                );
              })}
              <div className="edge-item" style={{ opacity: 0.5 }}>...các cạnh còn lại</div>
            </div>

            <div className="step-message" style={{ marginTop: '20px' }}>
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

          <div className="algo-visualizer glass-panel">
            <svg viewBox="0 0 500 300" className="graph-svg">
              {edges.map(edge => {
                const uNode = nodes.find(n => n.id === edge.u);
                const vNode = nodes.find(n => n.id === edge.v);
                const isActive = currentStep.activeEdges.includes(edge.id);
                const isRejected = currentStep.rejectedEdges.includes(edge.id);
                
                let edgeClass = 'graph-edge';
                if (isActive) edgeClass += ' active';
                if (isRejected) edgeClass += ' rejected';

                return (
                  <g key={edge.id}>
                    <line x1={uNode.x} y1={uNode.y} x2={vNode.x} y2={vNode.y} className={edgeClass} />
                    <text x={(uNode.x + vNode.x)/2} y={(uNode.y + vNode.y)/2 - 5} className="edge-weight">
                      {edge.weight}
                    </text>
                  </g>
                );
              })}
              
              {nodes.map(node => (
                <g key={node.id}>
                  <circle cx={node.x} cy={node.y} r="18" className="graph-node active" />
                  <text x={node.x} y={node.y} className="node-label">{node.id}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
