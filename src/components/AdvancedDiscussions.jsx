import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Lightbulb, Server, Navigation } from 'lucide-react';
import './AdvancedDiscussions.css';

const discussions = [
  {
    id: 1,
    title: "Thảo luận 1: Ranh giới giữa Đúng và Sai",
    icon: <MessageCircle size={28} color="var(--primary)" />,
    question: "Giả sử trong Kruskal, có 2 cạnh cùng trọng số nhỏ nhất. Chọn ngẫu nhiên có thay đổi kết quả không? Làm sao chứng minh tham lam là tối ưu mà không vét cạn?",
    answer: "Cấu trúc cây có thể khác nhau, nhưng tổng trọng số MST là duy nhất. Trong nghiên cứu, ta dùng Kỹ thuật Lập luận Hoán đổi (Exchange Argument): Giả sử tồn tại nghiệm tối ưu O, ta chứng minh có thể 'hoán đổi' một thành phần của O bằng thành phần của thuật toán Tham lam mà chi phí không xấu đi."
  },
  {
    id: 2,
    title: "Thảo luận 2: Tham lam trong thế giới NP-Hard",
    icon: <Server size={28} color="var(--primary)" />,
    question: "Bài toán Phủ tập (Set Cover) tại AWS: Tìm số máy chủ ít nhất để hỗ trợ N dịch vụ. Tham lam chọn máy hỗ trợ nhiều dịch vụ nhất có luôn tối ưu không?",
    answer: "Không! Ví dụ: Máy A cover {1,2,3,4,5,6}, B cover {1,2,3,7,8}, C cover {4,5,6,7,8}. Tham lam chọn A rồi buộc phải chọn B và C (3 máy). Tối ưu chỉ cần B và C (2 máy). Tuy nhiên, kỹ sư vẫn dùng Tham lam vì Tỷ số xấp xỉ (Approximation Ratio) là O(log n) - giải pháp 'đủ tốt' và nhanh trong Big Data."
  },
  {
    id: 3,
    title: "Thảo luận 3: Tối ưu hóa với Không gian Lớn",
    icon: <Navigation size={28} color="var(--primary)" />,
    question: "Dijkstra mở rộng 'vết dầu loang' ra mọi hướng. Với Google Maps, tìm đường HCM -> Hà Nội bằng Dijkstra sẽ duyệt cả mũi Cà Mau. Làm sao định hướng sự tham lam?",
    answer: "Ta cộng thêm một Hàm Heuristic ước lượng h(u): khoảng cách từ u đến đích (chim bay). Thay vì chọn đỉnh có d(u) nhỏ nhất, ta chọn f(u) = d(u) + h(u) nhỏ nhất. Đây là thuật toán A* (A-Star), kết hợp Tham lam và tính chính xác, là linh hồn của định tuyến hiện đại."
  }
];

export default function AdvancedDiscussions() {
  const [activeId, setActiveId] = useState(null);

  return (
    <section id="discussion" className="section-container">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="heading-md">Thảo luận chuyên sâu</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>
          Lập luận Toán học và Hệ thống Thực tế. Nhấn vào các câu hỏi Socratic để xem gợi ý phân tích từ Giảng viên.
        </p>

        <div className="discussions-grid">
          {discussions.map(disc => (
            <div 
              key={disc.id} 
              className={`discussion-card glass-panel ${activeId === disc.id ? 'active' : ''}`}
              onClick={() => setActiveId(activeId === disc.id ? null : disc.id)}
            >
              <div className="card-header">
                <div className="icon-wrapper">{disc.icon}</div>
                <h3>{disc.title}</h3>
              </div>
              <div className="card-question">
                <strong>Hỏi:</strong> {disc.question}
              </div>
              
              <AnimatePresence>
                {activeId === disc.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="card-answer-wrapper"
                  >
                    <div className="card-answer">
                      <Lightbulb size={20} color="var(--success)" style={{ flexShrink: 0 }} />
                      <div>
                        <strong>Gợi ý từ Giảng viên:</strong><br/>
                        {disc.answer}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className="card-footer">
                {activeId === disc.id ? 'Ẩn phân tích' : 'Xem phân tích'}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
