/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, FileText, Activity } from 'lucide-react';

const story = [
  {
    id: 'intro',
    title: 'Câu chuyện bắt đầu',
    icon: <BookOpen className="w-5 h-5" />,
    content: (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold">Khi yêu cầu trở nên mơ hồ</h3>
        <p>Khách hàng nói: <em>"Tôi muốn một hệ thống đăng nhập đơn giản."</em></p>
        <p>Đây là tình huống kinh điển mà mọi ITBA đều gặp phải. Nếu chỉ dừng lại ở đó, đội ngũ kỹ thuật sẽ đối mặt với hàng loạt câu hỏi:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>"Đơn giản" là bao gồm những gì?</li>
          <li>Có cần quên mật khẩu không?</li>
          <li>Có cần xác thực 2 lớp (2FA) không?</li>
          <li>Xử lý lỗi như thế nào?</li>
        </ul>
        <p>Vai trò của ITBA là <strong>"dịch"</strong> những yêu cầu mơ hồ đó thành tài liệu kỹ thuật chi tiết, giúp đội ngũ phát triển xây dựng đúng sản phẩm mà khách hàng mong đợi.</p>
      </div>
    )
  },
  {
    id: 'usecase',
    title: 'Usecase Specification',
    icon: <FileText className="w-5 h-5" />,
    content: (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold">Đặc tả Use Case: Đăng nhập (UC-01)</h3>
        <p>Đây là mẫu đặc tả Use Case chuẩn mực, đầy đủ và chuyên nghiệp:</p>
        
        <div className="bg-[#141414] text-[#E4E3E0] p-8 rounded-xl font-mono text-sm space-y-4 overflow-x-auto">
          <p><strong className="text-emerald-400">Usecase name:</strong> Đăng nhập hệ thống</p>
          <p><strong className="text-emerald-400">Actor:</strong> Người dùng</p>
          <p><strong className="text-emerald-400">Description:</strong> Người dùng xác thực tài khoản để truy cập vào hệ thống.</p>
          <p><strong className="text-emerald-400">Trigger:</strong> Người dùng nhấn nút "Đăng nhập" trên thanh menu hoặc truy cập trực tiếp vào trang đăng nhập.</p>
          <p><strong className="text-emerald-400">Pre-conditions:</strong></p>
          <p className="pl-4">- Người dùng đã có tài khoản hợp lệ trong hệ thống.</p>
          <p className="pl-4">- Hệ thống đang hoạt động bình thường, kết nối database ổn định.</p>
          <p><strong className="text-emerald-400">Post-condition:</strong></p>
          <p className="pl-4">- Thành công: Session được tạo, người dùng được chuyển hướng đến trang chủ, thông tin đăng nhập được ghi log.</p>
          <p className="pl-4">- Thất bại: Không có session được tạo, thông tin lỗi được ghi log, người dùng vẫn ở trang đăng nhập.</p>
          
          <p><strong className="text-emerald-400">Happy path:</strong></p>
          <p className="pl-4">1. Người dùng truy cập trang đăng nhập.</p>
          <p className="pl-4">2. Hệ thống hiển thị form đăng nhập (Username, Password, checkbox "Ghi nhớ đăng nhập", icon "Hiện/Ẩn mật khẩu").</p>
          <p className="pl-4">3. Người dùng nhập username và password.</p>
          <p className="pl-4">4. (Optional) Người dùng chọn "Ghi nhớ đăng nhập".</p>
          <p className="pl-4">5. (Optional) Người dùng nhấn icon "Hiện/Ẩn mật khẩu" để kiểm tra nội dung.</p>
          <p className="pl-4">6. Người dùng nhấn nút "Đăng nhập".</p>
          <p className="pl-4">7. Hệ thống xác thực username và password trong database.</p>
          <p className="pl-4">8. Hệ thống tạo session cho người dùng (nếu chọn "Ghi nhớ", tạo persistent cookie).</p>
          <p className="pl-4">9. Hệ thống chuyển hướng người dùng vào trang chủ.</p>

          <p><strong className="text-emerald-400">Alternative path:</strong></p>
          <p className="pl-4">1. Người dùng chọn "Đăng nhập bằng Google".</p>
          <p className="pl-4">2. Hệ thống chuyển hướng người dùng đến trang xác thực của Google.</p>
          <p className="pl-4">3. Người dùng xác thực thành công với Google.</p>
          <p className="pl-4">4. Hệ thống kiểm tra tài khoản Google trong database.</p>
          <p className="pl-4">5. Hệ thống tạo session cho người dùng.</p>
          <p className="pl-4">6. Hệ thống chuyển hướng người dùng vào trang chủ.</p>

          <p><strong className="text-emerald-400">Exception path:</strong></p>
          <p className="pl-4">0. Người dùng đã đăng nhập và truy cập trang đăng nhập:</p>
          <p className="pl-8">1. Hệ thống tự động chuyển hướng người dùng về trang chủ.</p>
          <p className="pl-4">3a. Người dùng để trống trường Username hoặc Password:</p>
          <p className="pl-8">1. Hệ thống báo lỗi "Vui lòng nhập đầy đủ thông tin".</p>
          <p className="pl-4">3b. Người dùng nhập sai username/password:</p>
          <p className="pl-8">1. Hệ thống báo lỗi "Sai thông tin đăng nhập".</p>
          <p className="pl-8">2. Hệ thống ghi nhận số lần đăng nhập sai.</p>
          <p className="pl-8">3. Nếu sai quá 5 lần, khóa tài khoản tạm thời trong 30 phút.</p>
          <p className="pl-4">3c. Người dùng quên mật khẩu:</p>
          <p className="pl-8">1. Người dùng nhấn "Quên mật khẩu".</p>
          <p className="pl-8">2. Hệ thống chuyển hướng đến trang khôi phục mật khẩu.</p>
          <p className="pl-4">3d. Lỗi kết nối hệ thống (Database/Network):</p>
          <p className="pl-8">1. Hệ thống báo lỗi "Hệ thống đang bận, vui lòng thử lại sau".</p>

          <p><strong className="text-emerald-400">Business rule:</strong></p>
          <p className="pl-4">- Username phải là email hợp lệ.</p>
          <p className="pl-4">- Password phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt.</p>
          <p className="pl-4">- Tài khoản bị khóa sau 5 lần đăng nhập sai liên tiếp.</p>
          <p className="pl-4">- Tài khoản phải ở trạng thái "Active" mới được phép đăng nhập.</p>

          <p><strong className="text-emerald-400">Non-function:</strong></p>
          <p className="pl-4">- Thời gian phản hồi của hệ thống khi xác thực không quá 2 giây.</p>
          <p className="pl-4">- Hệ thống phải bảo mật thông tin mật khẩu bằng cách mã hóa (hashing - ví dụ: bcrypt).</p>
          <p className="pl-4">- Giao diện phải tương thích với các trình duyệt phổ biến (Chrome, Firefox, Safari, Edge).</p>
          <p className="pl-4">- Giao diện phải tuân thủ tiêu chuẩn truy cập (Accessibility - WCAG 2.1).</p>
          <p className="pl-4">- Hệ thống phải sử dụng giao thức bảo mật HTTPS.</p>
          <p className="pl-4">- Hệ thống phải có cơ chế chống tấn công CSRF (Cross-Site Request Forgery).</p>
        </div>
      </div>
    )
  },
  {
    id: 'activity',
    title: 'Activity Diagram',
    icon: <Activity className="w-5 h-5" />,
    content: (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold">Hướng dẫn vẽ Activity Diagram</h3>
        <p>Activity Diagram giúp hình dung luồng nghiệp vụ. Dưới đây là hướng dẫn để bạn tự vẽ sơ đồ chuẩn:</p>
        
        <div className="space-y-4">
          <h4 className="text-xl font-semibold">1. Các thành phần cốt lõi</h4>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Initial Node:</strong> Hình tròn đặc (đen) - Điểm bắt đầu.</li>
            <li><strong>Action:</strong> Hình chữ nhật bo góc - Các bước công việc.</li>
            <li><strong>Decision Node:</strong> Hình thoi - Điểm rẽ nhánh (Đúng/Sai).</li>
            <li><strong>Partition/Swimlane:</strong> Các cột dọc - Phân chia trách nhiệm.</li>
            <li><strong>Final Node:</strong> Hình tròn đặc trong vòng tròn rỗng - Kết thúc.</li>
          </ul>

          <h4 className="text-xl font-semibold">2. Quy trình 5 bước</h4>
          <ol className="list-decimal pl-5 space-y-2">
            <li><strong>Xác định Swimlanes:</strong> Kẻ cột cho Người dùng, Hệ thống, Google...</li>
            <li><strong>Điểm bắt đầu:</strong> Đặt Initial Node ở cột Người dùng.</li>
            <li><strong>Luồng chính:</strong> Nối các Action theo trình tự thời gian.</li>
            <li><strong>Rẽ nhánh:</strong> Thêm Decision Node cho các tình huống ngoại lệ.</li>
            <li><strong>Kết thúc:</strong> Dẫn mọi luồng về Final Node.</li>
          </ol>

          <h4 className="text-xl font-semibold">3. Công cụ khuyên dùng</h4>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Draw.io (diagrams.net):</strong> Miễn phí, dễ dùng, có sẵn mẫu UML.</li>
            <li><strong>Lucidchart:</strong> Chuyên nghiệp, hỗ trợ cộng tác tốt.</li>
            <li><strong>PlantUML:</strong> Dành cho người thích vẽ bằng code.</li>
          </ul>
        </div>
      </div>
    )
  }
];

export default function App() {
  const [activeConcept, setActiveConcept] = useState(story[0]);

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans flex">
      <aside className="w-80 border-r border-[#141414] p-8 flex flex-col bg-[#DCDAD7]">
        <h1 className="text-2xl font-serif italic mb-12">ITBA Story</h1>
        <nav className="space-y-2">
          {story.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveConcept(c)}
              className={`w-full flex items-center gap-4 p-4 rounded-lg transition-all text-left ${
                activeConcept.id === c.id ? 'bg-[#141414] text-[#E4E3E0]' : 'hover:bg-[#141414]/10'
              }`}
            >
              <div className="flex-shrink-0">{c.icon}</div>
              <span className="text-sm font-medium leading-tight">{c.title}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-16 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeConcept.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <div className="max-w-3xl">
              {activeConcept.content}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
