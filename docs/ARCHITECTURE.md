# Kiến trúc Speakroom

Speakroom là ứng dụng luyện tiếng Anh A1–C1. Giao diện chạy bằng HTML, CSS và JavaScript ES modules trong `dist/`. Các bài học, câu hỏi và phần lớn âm thanh được lưu cùng mã nguồn. API chấm bài và Gia sư AI chạy trên Worker hỗ trợ Cloudflare Access và ChatGPT Sites.

## Các khu học

| Địa chỉ | Tính năng | Tệp chính |
| --- | --- | --- |
| `#course` | Lộ trình CEFR và điều hướng theo cấp độ | `dist/learning-course.js` |
| `#chat` | 68 tình huống có phản hồi soạn sẵn, câu trả lời mẫu và nhánh theo nội dung người học nhập | `dist/practice.js`, `dist/dialogue-chat-catalog.js` |
| `#voice` | Luyện nói theo tình huống, bài nói theo lộ trình và 120 bài luyện ngắn | `dist/practice.js`, `dist/speaking-course.js`, `dist/dialogue-catalog.js` |
| `#tutor` | Hội thoại tự do bằng Gemini Live, phát tiếng và hiện lời của cả hai bên | `dist/live-tutor.js`, `server/gemini-learning.mjs` |
| `#listen` | 36 bài nghe theo lộ trình, cùng mục nghe nhanh và phim | `dist/listening.js`, `dist/listening-course.js` |
| `#read`, `#write` | 26 bài đọc hiểu và luyện viết, có góp ý AI và bài mẫu | `dist/learning-course.js`, `dist/literacy-course-data.js`, `dist/literacy-course-extra.js` |
| `#vocabulary` | 36 chủ đề từ vựng, bài tập và mẫu diễn đạt | `dist/vocabulary-course.js`, `dist/vocabulary-data.js`, `dist/vocabulary-everyday.js`, `dist/vocabulary-advanced.js` |
| `#grammar`, `#exam` | 32 chuyên đề ngữ pháp và khu thi với ngân hàng 2.092 câu | `dist/grammar.js`, `dist/grammar-exam.js`, các tệp `dist/grammar-*-bank.js` và `dist/exam-*-bank.js` |
| `#review` | Ôn tập giãn cách từ sổ lỗi của người học và từ vựng đã thêm | `dist/review.js`, `dist/study-log.js` |
| `#progress` | Tiến độ, ngày học, lịch sử luyện tập, sao lưu và khôi phục | `dist/app.js`, `dist/study-log.js` |
| `#sources` | Tài liệu tham khảo, ghi công và điều khoản sử dụng | `dist/course-sources.js`, `dist/learning-course.js` |

`dist/app.js` chọn khu học từ phần sau dấu `#` và mở `#chat` mặc định. Các khu có bộ lọc cấp độ hỗ trợ địa chỉ như `#listen?level=B1`. `dist/answer-keys.js` xử lý Enter và giữ Shift+Enter để xuống dòng trong các ô soạn câu. Trong khu thi, Enter lưu câu đang nhập và chuyển tiêu điểm. Nút Nộp bài chốt lượt thi.

## Các cách luyện hội thoại

- **Luyện chat** dùng tình huống, câu mẫu và nhánh hội thoại soạn sẵn. Gemini chấm câu trả lời ở chế độ `guided_speaking`. Người học sửa câu ngay trong lượt hiện tại trước khi nhân vật phản hồi hoặc bài chuyển lượt. Khi API gián đoạn, bài giữ nguyên câu đang nhập, kể cả câu khớp mẫu.
- **Luyện nói** dùng cùng bước chấm với Luyện chat. Trình duyệt ưu tiên thu âm bằng `MediaRecorder` và chép lời bằng Whisper trong Web Worker. Bài tự gửi sau khoảng 5 giây im lặng sau khi nói. Người học cũng có thể bấm **Gửi ngay** hoặc gõ câu trả lời. Trong cả hai chế độ luyện theo tình huống, nút Cloudflare Access mở tab riêng để giữ câu đang nhập.
- **Gia sư AI** dẫn hội thoại bằng tiếng Anh Mỹ và dùng được tiếng Việt ngay trong cùng phiên. Người học có thể trả lời bằng tiếng Việt để được đưa câu tiếng Anh tương ứng, hoặc hỏi nghĩa câu của gia sư. Gia sư chỉ dùng hai ngôn ngữ này. Tin nhắn tiếng Việt đi thẳng tới gia sư, còn **Giúp tôi diễn đạt** chỉ mở khi bấm nút. Gia sư được hướng dẫn đưa câu sửa và đợi người học thử lại khi phát hiện lỗi thực sự. Với chat chữ, Worker chỉ gửi câu sửa kèm lời giải thích nếu Gemini phân loại lượt là cần sửa. Câu sai được ghi vào sổ lỗi và gửi lại cho gia sư ở các phiên sau để lặp lại đúng điểm yếu. Với hội thoại giọng nói, Worker cấp mã phiên ngắn hạn và trình duyệt gửi âm thanh trực tiếp đến Gemini Live qua WebSocket. Phiên Live gợi ý chép lời tiếng Anh và tiếng Việt. Bản chép lời ở lại trong giao diện khi khu Gia sư còn mở.

## Trợ lý diễn đạt

`dist/expression-help.js` gắn nút **Giúp tôi diễn đạt** vào các ô nhập tự do. Khi rõ ràng là tiếng Việt, trợ lý có thể mở sau khi người học ngừng gõ. Ở bài hội thoại, Gemini dùng câu hỏi và lượt gần đây để phân biệt từ khóa xin trợ giúp, câu trả lời ngắn hợp lệ và câu tiếng Anh đang thử trả lời. Ở ô điền có tính điểm, từ tiếng Anh ngắn được coi là đáp án dự kiến. Người học vẫn có thể chủ động mở trợ giúp.

Chỉ câu trả lời thực sự mới được gửi sang bước chấm hoặc tiếp tục hội thoại. **Dùng mẫu** điền bản nháp để người học sửa. Bài tính điểm dùng khung câu hoặc ví dụ khác để tránh tiết lộ đáp án. Bộ đếm thời gian vẫn chạy khi đang xin trợ giúp. Khi Gemini gián đoạn, giao diện phân biệt mẫu có sẵn của bài và yêu cầu cần AI hiểu ý.

## API của Speakroom

Worker trong `server/gemini-learning.mjs` kiểm tra phương thức và nguồn gửi yêu cầu. Worker nhận danh tính từ cổng đăng nhập Sites hoặc xác minh JWT của Cloudflare Access, tùy môi trường triển khai.

| Đường dẫn | Mục đích |
| --- | --- |
| `GET /api/speakroom-ai/status` | Trả trạng thái cấu hình chấm bài và Gia sư AI |
| `GET /api/speakroom-ai/sign-in` | Qua xác thực rồi quay về khu Gia sư |
| `POST /api/speakroom-ai/evaluate` | Gửi câu hỏi và câu trả lời dạng chữ lên Gemini. Luyện chat và Luyện nói gửi `gradingMode: 'guided_speaking'` để nhận danh sách lỗi và yêu cầu sửa trước khi đi tiếp. Bài nghe nhanh dùng cách chấm thông thường |
| `POST /api/speakroom-ai/express` | Xác định câu trả lời thật, câu cần hỏi lại hoặc yêu cầu gợi ý. Nhận bản nháp, câu hỏi, trình độ và tối đa sáu lượt gần đây. Bài có điểm gửi cờ `graded`, còn đáp án chính thức được giữ trong bài |
| `POST /api/speakroom-ai/chat` | Trả lời bằng chữ, nhận tối đa 24 tin trước đó và 6 lỗi gần đây. Trả thêm lời giải thích, bản dịch, cách nói tự nhiên hơn và gợi ý trả lời |
| `POST /api/speakroom-ai/writing` | Chấm bản nháp viết theo bốn tiêu chí, trích lỗi từ bài và đưa bước sửa tiếp theo |
| `POST /api/speakroom-ai/translate` | Dịch một lời của gia sư trong phiên nói sang tiếng Việt khi người học bấm **Dịch**. Ưu tiên `gemini-3.5-flash-lite`, dự phòng bằng `gemini-3.8-flash` |
| `POST /api/speakroom-ai/live-token` | Cấp mã dùng một lần để trình duyệt mở Gemini Live. Worker giữ khóa API dài hạn |

Biến môi trường `GEMINI_API_KEY` và `GEMINI_FREE_TIER_CONFIRMED` được quản lý ở môi trường chạy. Mã chọn `gemini-3.8-flash` cho chấm bài, gợi ý, góp ý bài viết và chat chữ, cùng `gemini-3.8-live` cho hội thoại bằng giọng nói. Khi mô hình chính quá 13 giây, hết hạn mức hoặc gặp lỗi máy chủ, Worker thử một lần với `gemini-3.5-flash-lite`. Tổng thời gian chờ là 22 giây. Bước chấm nhận thêm lượt trước, tên nhân vật, câu kịch bản kế tiếp và phản ứng gốc để nhân vật đáp đúng điều người học vừa nói. Tuyến trạng thái báo cấu hình của Worker. Dùng một lượt chấm, một tin nhắn và một phiên thoại thật để xác nhận từng đường gọi Gemini.

## Tiến độ và dữ liệu học

| Bộ nhớ | Khóa | Nội dung |
| --- | --- | --- |
| `localStorage` | `speakroom-progress-v1` | Hoàn thành bài chat và nói, ngày học, lịch sử |
| `localStorage` | `speakroom-grammar-v1` | Điểm cao nhất theo chuyên đề |
| `localStorage` | `speakroom-grammar-exam-result-v1:…` | Kết quả các bài thi gần đây |
| `sessionStorage` | `speakroom-grammar-exam-session-v1` | Bài thi đang làm, màn hình xem lại và lựa chọn đề trong tab |
| `localStorage` | `speakroom-literacy-v1` | Điểm đọc hiểu, bản nháp viết và trạng thái đã đối chiếu |
| `localStorage` | `speakroom-vocabulary-v1`, `speakroom-speaking-course` | Bài từ vựng và bài nói đã hoàn thành |
| `localStorage` | `speakroom-review-v1` | Sổ lỗi, thẻ từ vựng và lịch ôn |
| `localStorage` | `speakroom-tutor-level` | Trình độ đã chọn ở Gia sư |
| `localStorage` | `speakroom-listening-course-v1` | Câu trả lời của lần nộp gần nhất cho mỗi bài nghe CEFR để mở lại điểm và lời giải |

Dữ liệu này gắn với trình duyệt và địa chỉ trang. Khi mở bản khôi phục ở địa chỉ khác, tiến độ bắt đầu riêng. Kho mã giữ cấu trúc bài học và cách lưu. Tiến độ, bản nháp riêng, trạng thái phiên thi, lịch sử triển khai Sites và bí mật môi trường được quản lý tách khỏi kho mã. Speakroom lưu tiến độ học hoàn toàn trong bộ nhớ của trình duyệt.

## Tài nguyên và triển khai

- `dist/audio/` và `dist/voice/` chứa các bản thu đã tạo sẵn. `dist/media/` chứa video VOA và ảnh minh họa. Thông tin ghi công nằm trong `dist/listening-course-voa.js`, `dist/learning-course.js` và `dist/speaking-course-data.js`.
- Hai phim Blender được tải từ nguồn phát bên ngoài. Kho mã chứa phụ đề `dist/captions/` và giữ đường dẫn, ghi công CC BY 3.0 trong `dist/listening.js`. `dist/course-sources.js` có thêm liên kết và điều khoản của từng tài liệu. Các ví dụ ngữ pháp lấy từ Tatoeba ghi nguồn câu và giấy phép CC0 trong `dist/grammar-source-bank.js`.
- Google Fonts cung cấp Be Vietnam Pro. Lần đầu chạy Whisper, `dist/local-transcription-worker.js` tải Transformers.js qua jsDelivr. Worker phục vụ các tệp mô hình công khai theo phiên bản cố định từ Hugging Face qua `/transcription-model/*` để trình duyệt tải cùng địa chỉ Speakroom. Bản tĩnh tải mô hình trực tiếp từ Hugging Face. Whisper xử lý bản thu trong trình duyệt. Khi cần tạo lại giọng đọc, `scripts/generate-practice-voice.py` dùng trọng số và bộ giọng Kokoro cung cấp riêng.
- Phục vụ thư mục `dist/` qua HTTP để xem giao diện và tài liệu có sẵn. GitHub Pages có thể chạy phần tĩnh. Các API Gemini cần Worker và môi trường cung cấp danh tính đăng nhập.
- Bản Speakroom đang chạy trên Cloudflare Workers dùng `wrangler.jsonc`. Cloudflare Access bảo vệ `/api/speakroom-ai/*` và Wrangler giữ biến cấu hình khi triển khai. Với dự án ChatGPT Sites đang dùng cấu hình riêng, `scripts/build-sites-worker.mjs` tạo bản triển khai từ `dist/`, `server/gemini-learning.mjs` và `.openai/hosting.json`.
