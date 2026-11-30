# Portfolio React

Website portfolio cá nhân được xây dựng bằng React, Vite và Tailwind CSS.

## Tính năng

- Giao diện responsive
- Chế độ sáng/tối
- Điều hướng section và thanh navigation cố định
- Đồng hồ thời gian thực
- Kỹ năng chuyên môn, kỹ năng mềm và ngoại ngữ
- Tìm kiếm và lọc dự án
- Modal mô tả dự án bằng HTML `<dialog>`
- Hiển thị repository GitHub
- Form liên hệ qua Formspree
- Hỗ trợ bàn phím, focus-visible và reduced motion

## Công nghệ

- React 19
- Vite 8
- Tailwind CSS 4
- Formspree
- GitHub REST API

## Chạy dự án

```bash
npm install
npm run dev
```

## Kiểm tra

```bash
npm run lint
npm run build
npm run preview
```

## Chỉnh sửa nội dung

- `src/App.jsx`: bố cục trang và GitHub username
- `src/components/Header.jsx`: các mục thanh điều hướng
- `src/components/Hero.jsx`: giới thiệu và avatar
- `src/components/Skills.jsx`: kỹ năng
- `src/data/projects.js`: danh sách dự án
- `src/components/ContactForm.jsx`: form liên hệ
