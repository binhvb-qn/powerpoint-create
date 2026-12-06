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
- **Claude đề xuất** và **Dịch tự động** cần kết nối Claude: mở **⚙ Skill → 🔌 Kết nối Claude**, chọn một trong hai cách bên dưới.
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

## Kết nối Claude (để dùng Claude đề xuất và Dịch ngoài claude.ai)

### Cách 1: API key của bạn (dùng cá nhân)
1. Tạo API key tại https://console.anthropic.com/settings/keys và đặt giới hạn chi tiêu.
2. Trong công cụ: **⚙ Skill → 🔌 Kết nối Claude** → chọn "API key Anthropic của tôi" → dán key → **Lưu và kiểm tra kết nối**.
- Key chỉ lưu trong trình duyệt của bạn (localStorage), không nằm trong repository, được gửi thẳng tới api.anthropic.com.
- Không dùng cách này trên máy dùng chung.

### Cách 2: Proxy Cloudflare Worker (khi chia sẻ công cụ cho nhiều người)
1. Đăng nhập https://dash.cloudflare.com → **Workers & Pages → Create → Worker**, đặt tên ví dụ `slide-studio-proxy`, bấm Deploy.
2. **Edit code**, xóa mã mẫu, dán toàn bộ nội dung `proxy/worker.js`, bấm Deploy.
3. **Settings → Variables and Secrets**:
   - `ANTHROPIC_API_KEY` (loại Secret): API key của tổ chức.
   - `ALLOWED_ORIGINS`: địa chỉ trang GitHub Pages, ví dụ `https://ten-tai-khoan.github.io`.
   - (tuỳ chọn) `MODEL`, `MAX_TOKENS`.
4. Trong công cụ: **⚙ Skill → 🔌 Kết nối Claude** → chọn "Proxy của tổ chức" → dán địa chỉ `https://slide-studio-proxy.<tên>.workers.dev` → **Lưu và kiểm tra kết nối**.
- Key nằm phía máy chủ, người dùng không thấy. Proxy chỉ nhận yêu cầu từ các địa chỉ trong `ALLOWED_ORIGINS`; chi phí API tính vào key của tổ chức.

Tài liệu API: https://docs.claude.com
