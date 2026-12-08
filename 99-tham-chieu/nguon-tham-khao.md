# Nguồn tham khảo & quy tắc trích dẫn

## Quy tắc bắt buộc (toàn dự án)

1. Mọi nội dung **tham khảo / lấy từ bên ngoài** (công thức, API, bài viết, docs sản phẩm, đề bài…) **phải ghi rõ link nguồn** ngay tại chỗ dùng hoặc trong mục “Nguồn” của file đó.
2. **Không** viết công thức, số liệu, quy trình “mồ côi” không có nguồn.
3. Nếu **tự suy ra / thích nghi** từ nguồn (vd. đổi tên chỉ số cho đúng xưởng may), vẫn phải:
   - ghi link nguồn gốc, và  
   - ghi chú phần nào là **áp dụng / bổ sung của nhóm**.
4. Link nội bộ repo dùng đường dẫn file; link ngoài dùng URL đầy đủ `https://...`.
5. Khi thêm nguồn mới → cập nhật bảng dưới đây.

## Danh mục nguồn đã dùng

| # | Nội dung dùng trong đồ án | Nguồn | Ghi chú |
|---|---|---|---|
| 1 | Đề tài QL32-W (MVP, mức Tốt, demo, rủi ro…) | File PDF đề MAN104 (lưu local / Drive nhóm) + bản trích `99-tham-chieu/trich-de-QL32-W.md` | Đề bài học phần |
| 2 | Công thức năng suất lao động (nền tảng NS = đầu ra / giờ công; may mặc; đạt chuẩn) | https://vti-solutions.vn/cong-thuc-tinh-nang-suat-lao-dong/ | Áp dụng → NS chuyền, NS đơn, hiệu suất định mức trong Cổng 0 |
| 3 | CommandCode Provider API / API Keys / CLI | https://commandcode.ai/docs/provider · https://commandcode.ai/docs/studio · https://commandcode.ai/docs/quickstart · https://commandcode.ai/docs/headless | Chatbot LLM |
| 4 | Cấu trúc tài liệu mẫu ĐACS (cách tổ chức thư mục đặc tả) | `D:\QTCuaTruc\DuAn\File MauDoDan\892818388Bieu mau Do an Co so\Bieu mau Do an Co so` | Tham chiếu quy trình viết tài liệu, không copy đề ĐACS |
| 5 | Mô hình phân nhánh GitFlow (`main`, `develop`, `feature`, `release`, `hotfix`) | https://nvie.com/posts/a-successful-git-branching-model/ · https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow | Áp dụng gắn mã Jira & tag `v0.1/v0.2/v1.0` trong `00-ke-hoach/QUY-UOC-GITFLOW.md` |
| 6 | Mẫu Tôn chỉ dự án & Biểu mẫu SOW (Statement of Work 4 trang — Time & Materials) | Slide Bài 2: Quản lý phạm vi dự án (HUTECH, MAN104) & Biểu mẫu SOW 4 trang chuẩn hợp đồng theo yêu cầu lớp | Áp dụng trong `02-ho-so-qlda/D01-ton-chi-du-an.md`, `02-ho-so-qlda/SOW-tuyen-bo-cong-viec.md` & `SOW-Tuyen-Bo-Cong-Viec-QL32-W.docx` |
| 7 | Mẫu Phát biểu bài toán & Tôn chỉ dự án (ThS. Nguyễn Hữu Trung), mẫu bảng Project Charter 11 mục, Luật Bảo vệ dữ liệu cá nhân 2025 & Bộ luật Lao động 2019 | Mẫu `Phát biểu bài toán (ngắn gọn).docx` & `Tôn chỉ dự án (Project Charter)...docx` (ThS. Nguyễn Hữu Trung, HUTECH) · https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Luat-Bao-ve-du-lieu-ca-nhan-2025-91-2025-QH15-625628.aspx · Bộ luật Lao động 2019 (45/2019/QH14, Điều 95–96) | Áp dụng trong `02-ho-so-qlda/Phat-bieu-bai-toan.md`, `02-ho-so-qlda/D01-ton-chi-du-an.md` & các bản `.docx` tương ứng |
| 8 | Tham chiếu WBS MS Project (`WBS_QLHS_HyVong v2 Optimized.mpp`), chuẩn MS Project XML (MSPDI) & Đơn giá thực tế thị trường IT TP.HCM / Render / Tên miền `.com` `25.000đ` 2026 | File `.mpp` mẫu nhóm Hy Vọng (`OneDrive_2026-12-01/`) · TopDev/ITviec mức lương IT TP.HCM 2025–2026 · https://render.com/pricing · https://tenten.vn · https://www.matbao.net | Áp dụng đồng bộ trong `02-ho-so-qlda/MSProject-WBS-8-Sprints-QL32-W.xml` & `Nhom12-TBK-WBS-Ke-Hoach-Chi-Phi-8-Sprints-QL32-W.xlsx` |

## File liên quan trong repo

- Công thức NS chi tiết: `00-ke-hoach/THONG-TIN-NGHIEP-VU.md` §7.4  
- CommandCode: `99-tham-chieu/commandcode-provider-api.md`  
- Trích đề: `99-tham-chieu/trich-de-QL32-W.md`  
