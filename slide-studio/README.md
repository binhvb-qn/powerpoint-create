# Slide Studio

Công cụ tạo slide từ văn bản, Excel, Word: xem trước, trình chiếu mượt như web (Morph), xuất PowerPoint (.pptx).

## Chạy trên máy
Mở `index.html` bằng trình duyệt (Chrome, Edge, Safari, Firefox). Không cần cài đặt.

## Đưa lên GitHub Pages
1. Tạo repository mới trên GitHub (ví dụ `slide-studio`), chọn Public.
2. Bấm **Add file → Upload files**, kéo thả toàn bộ nội dung thư mục này (`index.html`, thư mục `lib`, `README.md`, `.nojekyll`), bấm **Commit changes**.
3. Vào **Settings → Pages**: Source chọn **Deploy from a branch**, Branch chọn `main` và thư mục `/ (root)`, bấm **Save**.
4. Sau 1–2 phút, trang chạy tại `https://<tên-tài-khoản>.github.io/slide-studio/`.

Hoặc dùng dòng lệnh:
```bash
git init && git add . && git commit -m "Slide Studio"
git branch -M main
git remote add origin https://github.com/<tên-tài-khoản>/slide-studio.git
git push -u origin main
```

## Khác biệt khi chạy ngoài Claude
- Hoạt động đầy đủ: dàn ý, nhập Excel/Word/CSV/TXT, template, nhập theme từ .pptx, logo, watermark, sửa và kéo thả trên slide, bảng/biểu đồ, trình chiếu, xuất .pptx.
- Không có: **Claude đề xuất** và **dịch tự động sang tiếng Nhật / tiếng Anh**, vì hai tính năng này dùng Claude bên trong claude.ai.
- Dữ liệu (nội dung, template đã nhập, logo) lưu trong trình duyệt của từng người dùng (localStorage), không gửi lên máy chủ.

## Thư viện kèm theo
- PptxGenJS (MIT) – tạo file PowerPoint
- JSZip (MIT / GPLv3) – đọc file .pptx, .docx
- SheetJS Community Edition (Apache 2.0) – đọc Excel, CSV

## Skill tích hợp
- Anthropic PPTX: https://github.com/anthropics/skills (pptx)
- Slides Skill: https://github.com/Rich627/slides-skill (MIT © 2026 Rich Liu): kèm bản gốc trong `skills/slides/`
- Research Slides: https://github.com/Chen-Po/research-slides-skill (MIT © 2026 Chen-Po Liao): kèm bản gốc trong `skills/research/`
- DERA Presentation: https://github.com/dev-rathor/dera-presentation-skill (repo không có file giấy phép nên chỉ dùng phần tóm tắt quy tắc, không kèm bản gốc)
