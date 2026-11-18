export const verbExamQuestions = [
  {
    id: 'verb-present-continuous-snow', level: 'beginner', group: 'verbs',
    topic: 'Hiện tại tiếp diễn', kind: 'choice',
    prompt: 'Look out the window! It ___ right now.',
    options: ['is snowing', 'are snowing', 'snow', 'was snowing'], answers: ['is snowing'],
    explanation: 'Right now cho biết tuyết đang rơi ngay lúc nói. Dùng it is + snowing.'
  },
  {
    id: 'verb-present-timetable', level: 'beginner', group: 'verbs',
    topic: 'Hiện tại đơn cho lịch cố định', kind: 'choice',
    prompt: 'Dùng hiện tại đơn để nói về lịch chiếu. According to the schedule, the film ___ at seven tonight.',
    options: ['start', 'starts', 'starting', 'started'], answers: ['starts'],
    explanation: 'Có thể dùng hiện tại đơn cho lịch cố định. The film là số ít, nên dùng starts.'
  },
  {
    id: 'verb-past-wallet', level: 'beginner', group: 'verbs',
    topic: 'Động từ quá khứ bất quy tắc', kind: 'text',
    prompt: 'Điền dạng quá khứ đơn của leave. I ___ my wallet at home yesterday.',
    answers: ['left'],
    explanation: 'Yesterday chỉ thời gian đã qua. Dạng quá khứ của leave là left.'
  },
  {
    id: 'verb-doesnt-mushrooms', level: 'beginner', group: 'verbs',
    topic: 'Phủ định với does not', kind: 'choice',
    prompt: 'Mia ___ like mushrooms, so she orders her pizza without them.',
    options: ['isn’t', 'aren’t', 'don’t', 'doesn’t'], answers: ['doesn’t'],
    explanation: 'Mia là ngôi thứ ba số ít. Câu phủ định ở hiện tại đơn dùng doesn’t + like nguyên mẫu.'
  },
  {
    id: 'verb-enjoy-playing', level: 'beginner', group: 'verbs',
    topic: 'Động từ sau enjoy', kind: 'choice',
    prompt: 'My brother enjoys ___ basketball after school.',
    options: ['play', 'playing', 'to play', 'plays'], answers: ['playing'],
    explanation: 'Khi nói thích làm một việc, dùng enjoy + V-ing.'
  },
  {
    id: 'verb-would-like-book', level: 'beginner', group: 'verbs',
    topic: 'Mẫu câu với would like', kind: 'choice',
    prompt: 'Hello. I’d like ___ a table for four, please.',
    options: ['booked', 'booking', 'book', 'to book'], answers: ['to book'],
    explanation: 'Would like to + động từ nguyên mẫu là cách lịch sự để nói mình muốn làm gì.'
  },
  {
    id: 'verb-present-perfect-since', level: 'intermediate', group: 'verbs',
    topic: 'Hiện tại hoàn thành với since', kind: 'choice',
    prompt: 'I ___ at this hotel since 2022, and I’m still on the front desk team.',
    options: ['worked', 'have worked', 'had worked', 'am working'], answers: ['have worked'],
    explanation: 'Since 2022 cho biết thời điểm bắt đầu. Người nói vẫn làm việc tại khách sạn, nên dùng hiện tại hoàn thành.'
  },
  {
    id: 'verb-present-continuous-arrangement', level: 'intermediate', group: 'verbs',
    topic: 'Hiện tại tiếp diễn cho lịch hẹn', kind: 'text',
    prompt: 'Điền hiện tại tiếp diễn của meet ở dạng đầy đủ. We ___ our new manager at three tomorrow. The appointment is confirmed.',
    answers: ['are meeting'],
    explanation: 'Hiện tại tiếp diễn diễn tả cuộc hẹn đã được thu xếp. We đi với are meeting.'
  },
  {
    id: 'verb-past-passive-bridge', level: 'intermediate', group: 'verbs',
    topic: 'Bị động ở quá khứ đơn', kind: 'choice',
    prompt: 'The old bridge ___ by local builders in 1932.',
    options: ['built', 'has built', 'was built', 'was building'], answers: ['was built'],
    explanation: 'Cây cầu là thứ được xây. In 1932 chỉ thời điểm quá khứ, nên dùng was + built.'
  },
  {
    id: 'verb-stop-purpose-map', level: 'intermediate', group: 'verbs',
    topic: 'Stop to do và stop doing', kind: 'choice',
    prompt: 'Mina đang lái xe và dừng lại để xem bản đồ. Mina stopped ___ the map.',
    options: ['to check', 'checking', 'check', 'checked'], answers: ['to check'],
    explanation: 'To check the map cho biết mục đích dừng xe, tức là để xem bản đồ.'
  },
  {
    id: 'verb-let-bare-infinitive', level: 'intermediate', group: 'verbs',
    topic: 'Let + tân ngữ + động từ nguyên mẫu', kind: 'choice',
    prompt: 'The librarian let us ___ the reading room after closing time.',
    options: ['to use', 'using', 'used', 'use'], answers: ['use'],
    explanation: 'Dùng let + người được cho phép + động từ nguyên mẫu. Us là người được phép dùng phòng đọc.'
  },
  {
    id: 'verb-causative-bicycle', level: 'intermediate', group: 'verbs',
    topic: 'Have something done', kind: 'choice',
    prompt: 'Một thợ sửa xe sẽ thay phanh xe đạp cho tôi. I’m going to have the brakes ___ tomorrow.',
    options: ['replace', 'replacing', 'replaced', 'to replace'], answers: ['replaced'],
    explanation: 'Have + vật + quá khứ phân từ diễn tả việc nhờ hoặc thuê người khác làm. Phanh xe là thứ được thay.'
  },
  {
    id: 'verb-passive-reporting-painting', level: 'advanced', group: 'verbs',
    topic: 'Bị động tường thuật với nguyên mẫu hoàn thành', kind: 'choice',
    prompt: 'The painting is believed ___ during the storm of 1912.',
    options: ['to have been lost', 'to be losing', 'having been lost', 'to have lost'], answers: ['to have been lost'],
    explanation: 'Bức tranh bị thất lạc trước thời điểm người ta đưa ra nhận định. Dùng to have been + lost để diễn tả sự việc xảy ra trước ở dạng bị động.'
  },
  {
    id: 'verb-past-perfect-continuous-ferry', level: 'advanced', group: 'verbs',
    topic: 'Quá khứ hoàn thành tiếp diễn', kind: 'text',
    prompt: 'Dùng quá khứ hoàn thành tiếp diễn của wait. By the time the ferry arrived, we ___ in the rain for over an hour.',
    answers: ['had been waiting'],
    explanation: 'Việc chờ kéo dài hơn một giờ trước khi phà đến. Had been waiting nhấn mạnh quá trình chờ tới mốc đó.'
  },
  {
    id: 'verb-unfulfilled-past-plan', level: 'advanced', group: 'verbs',
    topic: 'Kế hoạch quá khứ không thành với was to have', kind: 'choice',
    prompt: 'Chọn cấu trúc nhấn mạnh kế hoạch đã không thành. The new wing ___ in May, but funding fell through and construction stopped.',
    options: ['will have opened', 'is to open', 'must have opened', 'was to have opened'], answers: ['was to have opened'],
    explanation: 'Was to have + quá khứ phân từ nhấn mạnh kế hoạch đã đề ra nhưng không diễn ra. Khu nhà mới từng được dự kiến mở vào tháng Năm.'
  },
  {
    id: 'verb-perspective-tomorrow', level: 'advanced', group: 'verbs',
    topic: 'Tương lai trong quá khứ', kind: 'choice',
    prompt: 'Nhìn từ chiều thứ Sáu, cuộc bỏ phiếu vẫn ở phía trước. At Friday’s briefing, the chair said that the board ___ the following morning.',
    options: ['had voted', 'would vote', 'has voted', 'would have voted'], answers: ['would vote'],
    explanation: 'Would vote diễn tả điều sẽ xảy ra tính từ lúc người chủ tọa nói vào thứ Sáu. The following morning là sáng hôm sau.'
  },
  {
    id: 'verb-modal-progressive-past', level: 'advanced', group: 'verbs',
    topic: 'Suy đoán về hành động đang diễn ra trong quá khứ', kind: 'choice',
    prompt: 'Dùng might để nêu khả năng Linh đang gọi điện vào đúng lúc bạn ghé qua. When I knocked earlier, Linh ___ on a call.',
    options: ['might be speaking', 'might have spoken', 'might have been speaking', 'might speak'], answers: ['might have been speaking'],
    explanation: 'Might have been + V-ing diễn tả khả năng một hành động đang diễn ra tại một thời điểm đã qua.'
  },
  {
    id: 'verb-regret-formal-announce', level: 'advanced', group: 'verbs',
    topic: 'Regret to do và regret doing', kind: 'choice',
    prompt: 'Chọn cách mở đầu lịch sự khi sắp báo tin không vui. We regret ___ you that Friday’s performance has been canceled.',
    options: ['to inform', 'inform', 'having informed', 'to informing'], answers: ['to inform'],
    explanation: 'Regret to inform là cách trang trọng để báo tin không vui ngay lúc nói. Regret having informed diễn tả hối tiếc vì đã báo tin trước đó.'
  },
];
