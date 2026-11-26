# Sao lưu và khôi phục tiến độ

Speakroom lưu tiến độ theo địa chỉ trang trong hồ sơ trình duyệt. Địa chỉ ở đây gồm giao thức, tên máy chủ và cổng. Cùng tài khoản Sites hoặc GitHub vẫn có thể thấy tiến độ khác khi đổi trình duyệt, hồ sơ hoặc địa chỉ. Kho mã có nội dung bài học. Điểm, lịch sử, bản nháp của bạn và quyền truy cập mic thuộc về trình duyệt.

Chỉ dùng các đoạn lệnh bên dưới trên Speakroom do bạn sở hữu hoặc đã xác minh. Tệp sao lưu có thể chứa nội dung bạn đã viết. Giữ tệp trên máy hoặc trong kho cá nhân bảo mật và chỉ nhập tệp do chính bạn xuất. Một bản sao lưu của bên khác có thể chứa dữ liệu mà phiên bản này không kiểm tra đầy đủ.

## Xuất từ trình duyệt cũ

Mở Speakroom ở địa chỉ và hồ sơ trình duyệt trước đây. Lưu bài viết, kết thúc hoặc tạm ghi lại bài thi đang làm. Mở **Developer Tools → Console** và chạy đoạn sau. Tệp JSON sẽ được lưu qua trình quản lý tải xuống của trình duyệt.

```js
{
  const progressKeys = new Set([
    'speakroom-progress-v1',
    'speakroom-grammar-v1',
    'speakroom-literacy-v1',
    'speakroom-speaking-course',
    'speakroom-vocabulary-v1',
  ]);
  const resultPrefix = 'speakroom-grammar-exam-result-v1:';
  const local = Object.fromEntries(
    Object.keys(localStorage)
      .filter(key => progressKeys.has(key) || key.startsWith(resultPrefix))
      .map(key => [key, localStorage.getItem(key)]),
  );
  const examKey = 'speakroom-grammar-exam-session-v1';
  const timedExam = sessionStorage.getItem(examKey);
  const snapshot = { version: 1, savedAt: new Date().toISOString(), local, timedExam };
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' }),
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = `speakroom-progress-${snapshot.savedAt.slice(0, 10)}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
```

Mở tệp JSON bằng trình soạn thảo và xác nhận `version` bằng `1`, cùng các khóa bạn mong đợi trong `local`. Tệp có thể mang `local` rỗng nếu hồ sơ và địa chỉ này chưa có tiến độ.

## Nhập vào bản khôi phục

1. Mở bản Speakroom khôi phục trên trình duyệt hoặc địa chỉ mới. Nếu nơi này đã có dữ liệu, xuất một bản riêng theo các bước trên trước. Các khóa trùng trong tệp nhập sẽ thay thế giá trị hiện có. Dữ liệu hiện có ở các khóa khác vẫn được giữ.
2. Mở **Developer Tools → Console** tại trang đích và chạy đoạn sau. Một ô chọn tệp xuất hiện ở đầu trang. Chọn tệp do chính bạn đã xuất.
3. Sau khi Console báo xong, tải lại trang. Kiểm tra **Tiến độ**, **Luyện thi**, **Đọc** và **Viết**. Thao tác không gửi tệp JSON lên máy chủ.

```js
{
  const progressKeys = new Set([
    'speakroom-progress-v1',
    'speakroom-grammar-v1',
    'speakroom-literacy-v1',
    'speakroom-speaking-course',
    'speakroom-vocabulary-v1',
  ]);
  const resultPrefix = 'speakroom-grammar-exam-result-v1:';
  const examKey = 'speakroom-grammar-exam-session-v1';
  const examStatuses = new Set(['correct', 'incorrect', 'blank']);
  const checkExamResult = result => {
    if (!Array.isArray(result?.items) || !result.items.every(item =>
      examStatuses.has(item?.status)
      && (!item.source || (typeof item.source.url === 'string'
        && new URL(item.source.url).protocol === 'https:')),
    )) {
      throw new Error('Dữ liệu kết quả bài thi không hợp lệ.');
    }
  };
  const picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = '.json,application/json';
  picker.setAttribute('aria-label', 'Chọn bản sao lưu tiến độ Speakroom');
  document.body.prepend(picker);
  picker.addEventListener('change', async () => {
    try {
      const file = picker.files[0];
      if (!file) return;
      const backup = JSON.parse(await file.text());
      if (backup?.version !== 1 || !backup.local || typeof backup.local !== 'object'
          || Array.isArray(backup.local)) {
        throw new Error('Định dạng sao lưu không hợp lệ.');
      }
      const entries = Object.entries(backup.local);
      for (const [key, value] of entries) {
        if ((!progressKeys.has(key) && !key.startsWith(resultPrefix)) || typeof value !== 'string') {
          throw new Error('Tệp chứa khóa tiến độ không hợp lệ.');
        }
        const parsed = JSON.parse(value);
        if (key.startsWith(resultPrefix)) checkExamResult(parsed);
      }
      const restoreExam = typeof backup.timedExam === 'string'
        && confirm('Bạn muốn khôi phục trạng thái bài thi trong tab này?');
      if (restoreExam) {
        const timedExam = JSON.parse(backup.timedExam);
        if (timedExam?.review) checkExamResult(timedExam.review);
      }
      for (const [key, value] of entries) localStorage.setItem(key, value);
      if (restoreExam) sessionStorage.setItem(examKey, backup.timedExam);
      console.info(`Đã nhập ${entries.length} mục. Tải lại trang để mở tiến độ.`);
      picker.remove();
    } catch (error) {
      console.error('Chưa thể hoàn tất nhập. Giữ lại bản sao trước khi thử lại.', error);
    }
  });
}
```

Thời hạn bài thi là thời điểm tuyệt đối. Đồng hồ tiếp tục tính trong thời gian di chuyển, và bài thi có thể đã hết giờ khi mở lại. Trạng thái bài thi trong `sessionStorage` chỉ thuộc tab đã nhập. Tiến độ còn lại nằm trong `localStorage` và áp dụng cho các tab cùng địa chỉ.

Tệp tiến độ không chứa phiên đăng nhập, bí mật Gemini, quyền mic, cache mô hình Whisper hoặc âm thanh và bản chép lời của một phiên Gia sư Live. Các dữ liệu này dùng cơ chế của trình duyệt hoặc dịch vụ riêng.
