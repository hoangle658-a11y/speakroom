# Speakroom

Speakroom là ứng dụng học tiếng Anh A1–C1 bằng tiếng Việt. Kho GitHub này được tạo từ phiên bản Sites 15, commit `86612687c260f15e8e04d40e929080c3d667fa29`. Giao diện, nội dung học và tài nguyên nằm trong `dist/`. Phần máy chủ nằm trong `server/`, còn `scripts/` chứa lệnh kiểm tra và đóng gói. Git theo dõi cả thư mục `dist/` để bản sao có đủ tệp khôi phục.

- [Kiến trúc, tính năng và nguồn tài nguyên](docs/ARCHITECTURE.md)
- [Sao lưu và khôi phục tiến độ từ trình duyệt](docs/PROGRESS-BACKUP.md)

## Chạy trên máy tính

Cần Git để lấy mã, Python 3 để phục vụ tệp qua HTTP và Node.js 22 trở lên để chạy kiểm tra hoặc chuẩn bị Worker. Phần giao diện không có bước cài phụ thuộc.

```sh
git clone https://github.com/hoangle658-a11y/speakroom.git
cd speakroom
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Trên Windows, có thể dùng `py -3` thay cho `python3`. Mở [http://127.0.0.1:8000](http://127.0.0.1:8000) trong trình duyệt. Dùng cùng địa chỉ và cổng giữa các lần chạy để mở lại tiến độ đã lưu. Xem thử bài chat, làm bài ngữ pháp, mở bài nghe có âm thanh và nộp một câu trả lời. Khi triển khai để dùng mic trên thiết bị khác, phục vụ qua HTTPS. Trình duyệt vẫn cần cấp quyền mic.

Máy chủ Python phục vụ phần tĩnh. Luyện chat, giáo trình, ngữ pháp, thi, từ vựng, đọc, viết và phản hồi soạn sẵn của luyện nghe chạy theo dữ liệu đi kèm. Trong Luyện chat và Luyện nói theo kịch bản, Gemini phải chấp nhận câu đúng ngữ pháp và ngữ cảnh trước khi chuyển lượt. Khi API không hoạt động, bài giữ nguyên câu hiện tại, kể cả khi khớp mẫu. Gia sư hỗ trợ chat chữ độc lập với mic nhưng cả chat và Live cần backend Gemini. Lần đầu bật chép lời Whisper cần mạng để tải thư viện và mô hình.

## Kiểm tra và tiếp tục phát triển

```sh
node scripts/check-learning-content.mjs
git switch -c ten-nhanh-cua-ban
```

Trình kiểm tra đối chiếu 30 tình huống hội thoại gốc, 120 bài luyện nói ngắn, ngân hàng đề gốc, dữ liệu nghe và các tệp MP3 mà tập dữ liệu tham chiếu. Các mô-đun giáo trình và ngân hàng mở rộng được liệt kê trong [tài liệu kiến trúc](docs/ARCHITECTURE.md). Khi thêm bài học hoặc câu hỏi, giữ ID cũ để tiến độ đang lưu vẫn trỏ tới bài tương ứng. Giữ thông tin ghi công cạnh các nguồn tham khảo. Trong Codex, kết nối tài khoản GitHub đã được cấp quyền cho repository Private, mở repository này và tạo nhánh riêng cho thay đổi.

## Triển khai trên hosting riêng

### Giao diện và nội dung học

Đưa toàn bộ nội dung `dist/` lên hosting HTTPS và đặt `index.html` làm trang mặc định. Giữ đường dẫn tương đối của các mô-đun, thư mục media và phụ đề. Cấu hình MIME cho JavaScript, MP3, MP4 và VTT. Với âm thanh và video, bật HTTP Range để người học có thể tua. Phần đường dẫn sau dấu `#` do trình duyệt xử lý nên không cần tạo một tuyến máy chủ riêng cho từng bài.

### Worker và Gemini

Nếu chỉ cần phần tĩnh, có thể dừng ở bước trên. Trợ lý diễn đạt trong bản tĩnh chỉ hiện mẫu có sẵn khi phù hợp và báo khi cần Gemini. Để phục hồi đầy đủ, phục vụ giao diện và các tuyến `/api/speakroom-ai/*` trên cùng origin:

1. Dùng runtime hỗ trợ ES module Worker và các API chuẩn `Request`, `Response`, `fetch`. Trên Cloudflare Workers, đặt `server/gemini-learning.mjs` làm hoặc nhập vào entrypoint và cấu hình Workers Static Assets trỏ tới `./dist` với binding tên `ASSETS`. Bảo đảm tuyến `/api/speakroom-ai/*` chạy qua Worker, và dùng cùng hostname cho giao diện lẫn API.
2. Cung cấp xác thực cho API. Worker gốc dựa vào `oai-authenticated-user-id` do Sites cung cấp. Trên hosting riêng, dùng lớp xác thực phía máy chủ, chẳng hạn Cloudflare Access với kiểm tra chữ ký, issuer, audience và thời hạn JWT. Loại bỏ header danh tính đến từ trình duyệt, xác minh quyền của người dùng rồi mới chuyển danh tính xác thực bằng header nội bộ cho Worker. Chặn đường truy cập trực tiếp bỏ qua lớp xác thực. Giữ kiểm tra cùng origin, giới hạn yêu cầu và bổ sung hạn mức gọi API phù hợp.
3. Đặt `GEMINI_API_KEY` trong kho bí mật của hosting. Chỉ đặt `GEMINI_FREE_TIER_CONFIRMED=true` sau khi xác nhận dự án Gemini phù hợp. Worker dùng `generateContent` để chấm và cấp mã phiên ngắn hạn cho trình duyệt kết nối Gemini Live. Kiểm tra hai model được cấu hình trong `server/gemini-learning.mjs` còn khả dụng với tài khoản Gemini. Nếu phải đổi model, thử cả phản hồi chấm và phiên Live trên bản sao trước khi đưa lên hosting riêng.
4. Kiểm tra truy cập API không đăng nhập trả 401 và yêu cầu POST khác origin bị từ chối. Tiếp theo kiểm tra trạng thái khi đã đăng nhập, thử một lượt chấm bài, một gợi ý diễn đạt và một phiên Live. Cấu hình CSP và kết nối mạng theo danh sách dưới đây.

ChatGPT Sites quản lý công bố, quyền truy cập và bí mật cho bản gốc. `.openai/hosting.json` trong kho lưu cấu hình của bản gốc để đối chiếu. Khi phục hồi thành một dự án Sites riêng, dùng ID của dự án được tạo cho lần phục hồi trong cấu hình của bản đó. Lệnh chuẩn bị gói Worker cho Sites chỉ tạo tệp trên máy:

```sh
node scripts/build-sites-worker.mjs /duong-dan-tuyet-doi/thu-muc-trong
```

### Các dịch vụ cần cấu hình lại

| Thành phần | Khi chạy ngoài Sites |
| --- | --- |
| Gemini | Tạo và lưu khóa máy chủ riêng. Xác minh mô hình chấm, mô hình Live và quyền dùng API. Cho phép kết nối WebSocket Gemini từ trình duyệt nếu dùng Gia sư. |
| Whisper | Trình duyệt tải Transformers.js từ jsDelivr và mô hình Whisper Tiny English từ Hugging Face theo cấu hình `dist/local-transcription-worker.js`. Nếu cần chạy ngoại tuyến hoàn toàn, phục vụ lại các tệp được phép phân phối trên hosting của mình và cấu hình trình nạp trên bản sao. |
| Tổng hợp giọng nói | MP3 dựng sẵn đã có trong kho. Trình duyệt có thể dùng giọng hệ thống làm dự phòng. Chạy lại `scripts/generate-practice-voice.py` cần Python, Kokoro và các tệp mô hình, bộ giọng được script yêu cầu. |
| Phông chữ, phim và tra cứu | Giao diện gọi Google Fonts, liên kết đến Merriam‑Webster và mở một số phim bên ngoài. Xem nguồn cấp phép trong tài liệu kiến trúc trước khi tự lưu trữ. |
| Tiến độ | Khôi phục từ trình duyệt cũ theo [hướng dẫn lưu dữ liệu học](docs/PROGRESS-BACKUP.md). |

Repository Private quản lý quyền xem và phát triển bản sao. Khi chuyển sang tài khoản Codex khác, cấp quyền repository cho tài khoản GitHub của người cần truy cập.

## Triển khai bản sửa AI

Dùng `wrangler.jsonc` tại gốc repo để triển khai Worker và static assets cùng nhau. Thiết lập bí mật `GEMINI_API_KEY` trong Cloudflare Workers, không đưa khóa vào repository. Sau khi xác minh hạn mức, khai báo `GEMINI_FREE_TIER_CONFIRMED=true`. Bật `SPEAKROOM_AUTH_MODE=access` với `SPEAKROOM_ACCESS_TEAM_DOMAIN=https://YOURTEAM.cloudflareaccess.com` và `SPEAKROOM_ACCESS_AUD` của ứng dụng Cloudflare Access; bảo vệ route `/api/speakroom-ai/*` qua Cloudflare Access. Không dùng `SPEAKROOM_AUTH_MODE=sites` trên Worker công khai vì danh tính qua header có thể bị giả mạo.

Chạy `node --test tests/*.test.mjs` và `node scripts/check-learning-content.mjs`. Ngoài kiểm thử tự động, cần kiểm tra thực tế một câu sai ngữ pháp không chuyển lượt, chat bằng chữ trả lời được, giọng nói nghe/nói hai chiều, token Live thật và trạng thái 429/503. Không merge vào `main` trước khi các kiểm tra thực tế này đạt. GitHub không chứa và không xác minh được bí mật Cloudflare/Gemini.
