import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, AlertTriangle } from 'lucide-react';
import './Introduction.css';

export default function Introduction() {
  const [amount, setAmount] = useState(48);
  const [coinsStr, setCoinsStr] = useState('25, 10, 5, 1');
  
  const coins = coinsStr.split(',').map(c => parseInt(c.trim())).filter(c => !isNaN(c) && c > 0).sort((a,b) => b-a);
  
  const calculateGreedy = () => {
    let remaining = amount;
    let steps = [];
    let totalCoins = 0;
    
    for (const coin of coins) {
      if (remaining === 0) break;
      const count = Math.floor(remaining / coin);
      if (count > 0) {
        steps.push({ coin, count });
        totalCoins += count;
        remaining -= count * coin;
      }
    }
    
    return { steps, remaining, totalCoins };
  };

  const result = calculateGreedy();

  return (
    <section id="intro" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="heading-md">Giới thiệu về Kỹ thuật Tham lam</h2>
        
        <div className="glass-panel info-box">
          <Info size={24} color="var(--primary)" />
          <div>
            <h3>Định nghĩa</h3>
            <p>Kỹ thuật Tham lam xây dựng nghiệm cho bài toán tối ưu hóa thông qua một <strong>chuỗi các bước</strong>, mỗi bước mở rộng nghiệm được xây dựng từng phần cho đến khi có nghiệm đầy đủ.</p>
            <ul className="requirements-list">
              <li><strong>Khả thi (Feasible)</strong>: Thỏa mãn ràng buộc bài toán.</li>
              <li><strong>Tối ưu cục bộ (Locally optimal)</strong>: Lựa chọn tốt nhất hiện tại.</li>
              <li><strong>Không hối tiếc (Irrevocable)</strong>: Không thay đổi ở các bước sau.</li>
            </ul>
          </div>
        </div>

        <div className="demo-container glass-panel">
          <h3>Interactive Demo: Bài toán Đổi tiền (Coin Change)</h3>
          <p className="demo-desc">Đổi n xu bằng số đồng xu ít nhất với các mệnh giá cho trước.</p>
          
          <div className="demo-controls">
            <div className="input-group">
              <label>Số tiền cần đổi (n):</label>
              <input 
                type="number" 
                value={amount} 
                onChange={e => setAmount(parseInt(e.target.value) || 0)}
                min="0"
              />
            </div>
            <div className="input-group">
              <label>Mệnh giá (cách nhau bởi dấu phẩy):</label>
              <input 
                type="text" 
                value={coinsStr} 
                onChange={e => setCoinsStr(e.target.value)}
              />
            </div>
          </div>

          <div className="demo-results">
            <h4>Kết quả thuật toán Tham lam:</h4>
            {coins.length === 0 ? (
              <p>Vui lòng nhập mệnh giá hợp lệ.</p>
            ) : (
              <div className="coin-steps">
                {result.steps.map((step, idx) => (
                  <div key={idx} className="coin-step">
                    <div className="coin-circle">{step.coin}¢</div>
                    <div className="coin-count">x {step.count}</div>
                  </div>
                ))}
                {result.remaining > 0 && (
                  <div className="coin-step warning">
                    <AlertTriangle size={24} color="var(--danger)" />
                    <div className="coin-count">Dư: {result.remaining}¢</div>
                  </div>
                )}
              </div>
            )}
            <p className="total-coins">Tổng số đồng xu: <strong>{result.totalCoins}</strong></p>
          </div>

          <div className="alert-box">
            <AlertTriangle size={20} color="var(--primary)" />
            <div>
              <strong>Lưu ý:</strong> Thuật toán tham lam không phải lúc nào cũng tối ưu! 
              Hãy thử với số tiền <strong>30</strong> và mệnh giá <strong>25, 10, 1</strong>. 
              Tham lam sẽ ra 6 đồng (25+1x5), nhưng tối ưu chỉ là 3 đồng (10x3).
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
