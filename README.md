# Portfolio-v2

Portfolio cá nhân của Nguyễn Thị Mai Linh, xây dựng bằng React, Vite và Tailwind CSS.

## Tính năng

- Giao diện responsive cho desktop, tablet và mobile
- Chế độ sáng/tối
- Thanh điều hướng cố định và cuộn đến từng section
- Đồng hồ thời gian thực, có thể ẩn/hiện
- Section kỹ năng chuyên môn, kỹ năng mềm và ngoại ngữ
- Tìm kiếm, lọc và xem danh sách dự án
- Popup mô tả dự án với badge công nghệ, điểm chính và khóa cuộn trang
- Hiển thị repository công khai từ GitHub
- Form liên hệ gửi dữ liệu qua Formspree
- Hỗ trợ điều hướng bàn phím và focus-visible
- Hỗ trợ reduced motion

## Công nghệ

- React 19
- Vite 8
- Tailwind CSS 4
- GitHub REST API
- Formspree

## Cấu trúc

```text
portfolio-react/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── App.jsx
│   ├── Clock.jsx
│   └── main.jsx
└── package.json
```

## Chạy dự án

Yêu cầu: Node.js 20 trở lên.

```bash
cd portfolio-react
npm install
npm run dev
```

Sau khi chạy, mở đường dẫn được Vite hiển thị trong terminal.

## Các lệnh khác

```bash
npm run build
npm run preview
npm run lint
```

## Tùy chỉnh nội dung

- Thông tin kỹ năng: `portfolio-react/src/components/Skills.jsx`
- Danh sách dự án: `portfolio-react/src/data/projects.js`
- Thông tin giới thiệu/avatar: `portfolio-react/src/components/Hero.jsx`
- Thanh điều hướng: `portfolio-react/src/components/Header.jsx`
- Form liên hệ: `portfolio-react/src/components/ContactForm.jsx`
- GitHub username: `portfolio-react/src/App.jsx`
