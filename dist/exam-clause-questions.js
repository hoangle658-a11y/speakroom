const beginnerClauseQuestions = [
  {
    id: 'clause-beg-and-deliveries', level: 'beginner', group: 'clauses', topic: 'Nối hai ý bằng and',
    kind: 'choice', prompt: 'Câu nào nói rằng Nina vừa trả lời điện thoại vừa kiểm tra email?',
    options: [
      'Nina answered the phone or checked her email.',
      'Nina answered the phone and checked her email.',
      'Nina checked her email instead of answering the phone.',
      'Nina answered the phone, but she didn’t check her email.'
    ],
    answers: ['Nina answered the phone and checked her email.'],
    explanation: 'And nối hai hành động mà Nina đều thực hiện. Có thể dùng chung chủ ngữ Nina cho cả hai động từ.'
  },
  {
    id: 'clause-beg-but-store', level: 'beginner', group: 'clauses', topic: 'Nối hai ý trái nhau bằng but',
    kind: 'choice', prompt: 'Điền từ chỉ sự tương phản. I like this store, ___ the prices are too high.',
    options: ['or', 'so', 'because', 'but'], answers: ['but'],
    explanation: 'But nối hai ý tương phản. Người nói thích cửa hàng dù giá ở đó quá cao.'
  },
  {
    id: 'clause-beg-because-sandwich', level: 'beginner', group: 'clauses', topic: 'Nêu lý do bằng because',
    kind: 'choice', prompt: 'Hoàn thành câu bằng từ nêu lý do. I made a sandwich ___ I was hungry.',
    options: ['because', 'or', 'so', 'but'], answers: ['because'],
    explanation: 'Because mở đầu mệnh đề I was hungry để giải thích lý do người nói làm bánh mì kẹp.'
  },
  {
    id: 'clause-beg-so-library', level: 'beginner', group: 'clauses', topic: 'Nêu kết quả bằng so',
    kind: 'choice', prompt: 'Điền từ dẫn kết quả. The library was closed, ___ we went to a café.',
    options: ['before', 'because', 'so', 'or'], answers: ['so'],
    explanation: 'So dẫn kết quả của việc thư viện đóng cửa. Vì thế, họ đến quán cà phê.'
  },
  {
    id: 'clause-beg-when-destination', level: 'beginner', group: 'clauses', topic: 'Mệnh đề thời gian với when',
    kind: 'text', prompt: 'Điền một từ có nghĩa “khi”. Please text me ___ you get home.',
    answers: ['when'],
    explanation: 'When you get home chỉ thời điểm cần nhắn tin, nghĩa là khi bạn về đến nhà.'
  },
  {
    id: 'clause-beg-if-raincoat', level: 'beginner', group: 'clauses', topic: 'Nêu điều kiện bằng if',
    kind: 'text', prompt: 'Điền một từ có nghĩa “nếu”. Take an umbrella ___ it rains.',
    answers: ['if'],
    explanation: 'If it rains nêu điều kiện đi kèm lời nhắc mang ô.'
  }
];
const intermediateClauseQuestions = [
  {
    id: 'intermediate-clause-01',
    level: 'intermediate',
    group: 'clauses',
    topic: 'Mệnh đề quan hệ bổ sung',
    kind: 'choice',
    prompt: 'The aquarium, ___ reopened in May, now has a sea turtle exhibit.',
    options: ['that', 'where', 'which', 'who'],
    answers: ['which'],
    explanation: 'Mệnh đề giữa hai dấu phẩy bổ sung thông tin về the aquarium. Which thay cho vật và làm chủ ngữ của reopened.',
  },
  {
    id: 'intermediate-clause-02',
    level: 'intermediate',
    group: 'clauses',
    topic: 'Câu hỏi có hoặc không trong lời tường thuật',
    kind: 'choice',
    prompt: 'Tường thuật với lùi thì. “Are you bringing your laptop?” → Mateo asked me ___.',
    options: ['whether I was bringing my laptop', 'whether was I bringing my laptop', 'what I was bringing my laptop', 'that I was bringing my laptop'],
    answers: ['whether I was bringing my laptop'],
    explanation: 'Whether mở đầu câu hỏi có hoặc không được thuật lại. Chủ ngữ I đứng trước was và your đổi thành my theo người kể.',
  },
  {
    id: 'intermediate-clause-03',
    level: 'intermediate',
    group: 'clauses',
    topic: 'Mệnh đề điều kiện với unless',
    kind: 'choice',
    prompt: 'Chọn câu có nghĩa “Nếu không có thẻ thư viện, bạn sẽ không mượn được sách”.',
    options: [
      'You won’t be able to borrow books while you have a library card.',
      'You won’t be able to borrow books unless you have a library card.',
      'You won’t be able to borrow books if you have a library card.',
      'You won’t be able to borrow books because you have a library card.',
    ],
    answers: ['You won’t be able to borrow books unless you have a library card.'],
    explanation: 'Unless you have a library card có nghĩa là nếu bạn không có thẻ thư viện. Mệnh đề chính nêu hệ quả.',
  },
  {
    id: 'intermediate-clause-04',
    level: 'intermediate',
    group: 'clauses',
    topic: 'Mệnh đề thời gian với until',
    kind: 'choice',
    prompt: 'Keep the oven door closed ___ the timer goes off. Then open the door and check the bread.',
    options: ['since', 'after', 'as soon as', 'until'],
    answers: ['until'],
    explanation: 'Until đánh dấu thời điểm một việc ngừng lại. Cửa lò được giữ đóng cho đến lúc chuông reo.',
  },
  {
    id: 'intermediate-clause-05',
    level: 'intermediate',
    group: 'clauses',
    topic: 'Mệnh đề bổ ngữ với that',
    kind: 'text',
    prompt: 'Điền một từ nối để dẫn nội dung điều bạn biết. Chọn that, when hoặc which. I’m aware ___ the library is closed on Mondays.',
    answers: ['that'],
    explanation: 'That dẫn mệnh đề bổ ngữ cho aware. Cả mệnh đề nêu thông tin người nói biết, tức là thư viện đóng cửa vào thứ Hai.',
  },
  {
    id: 'intermediate-clause-06',
    level: 'intermediate',
    group: 'clauses',
    topic: 'Trật tự từ trong câu hỏi lồng',
    kind: 'text',
    prompt: 'Sắp xếp các từ how much / the ticket / costs để điền vào chỗ trống. I wonder ___.',
    answers: ['how much the ticket costs'],
    explanation: 'How much mở đầu câu hỏi lồng sau I wonder. Chủ ngữ the ticket đứng trước động từ costs.',
  },
];
const advancedClauseQuestions = [
  {
    id: 'clause-adv-whole-reference-ext', level: 'advanced', group: 'clauses', topic: 'Which thay cho cả mệnh đề',
    kind: 'choice', prompt: 'The museum extended its opening hours, which helped more families visit. Trong câu này, which nhắc lại thông tin nào?',
    options: ['Các gia đình', 'Việc bảo tàng mở cửa lâu hơn', 'Giờ mở cửa ban đầu', 'Tòa nhà bảo tàng'],
    answers: ['Việc bảo tàng mở cửa lâu hơn'],
    explanation: 'Which theo sau dấu phẩy và nhắc cả sự việc bảo tàng kéo dài giờ mở cửa. Việc đó giúp thêm nhiều gia đình đến tham quan.'
  },
  {
    id: 'clause-adv-what-cleft-quiet', level: 'advanced', group: 'clauses', topic: 'Câu chẻ với what',
    kind: 'choice', prompt: 'Chọn câu bắt đầu bằng What và nhấn mạnh thứ người nói cần. “I need a quiet place to talk.”',
    options: [
      'What do I need to talk about in a quiet place?',
      'What is quiet needs a place to talk.',
      'What a quiet place I need to talk!',
      'What I need is a quiet place to talk.'
    ],
    answers: ['What I need is a quiet place to talk.'],
    explanation: 'What I need làm chủ ngữ của câu. Phần sau is nêu rõ thứ người nói cần là một nơi yên tĩnh để nói chuyện.'
  },
  {
    id: 'clause-adv-concessive-no-matter', level: 'advanced', group: 'clauses', topic: 'Mệnh đề nhượng bộ với no matter how',
    kind: 'choice', prompt: 'Chọn cách nói “Dù phòng có yên tĩnh đến đâu, mình vẫn không tập trung được”.',
    options: [
      'No matter how quiet the room is, I still can’t concentrate.',
      'No matter how is the room quiet, I still can’t concentrate.',
      'No matter how quiet is the room, I still can’t concentrate.',
      'No matter the room how quiet is, I still can’t concentrate.'
    ],
    answers: ['No matter how quiet the room is, I still can’t concentrate.'],
    explanation: 'Sau no matter how + tính từ, dùng trật tự chủ ngữ + động từ. Vì vậy, đặt the room trước is.'
  },
  {
    id: 'clause-adv-not-until-inversion', level: 'advanced', group: 'clauses', topic: 'Đảo ngữ với not until',
    kind: 'choice', prompt: 'Not until the second interview ___ the full job description.',
    options: ['I saw', 'did I saw', 'did I see', 'I did see'],
    answers: ['did I see'],
    explanation: 'Not until đứng đầu làm đảo trợ động từ trong mệnh đề chính. Quá khứ đơn dùng did + chủ ngữ + see nguyên mẫu.'
  },
  {
    id: 'clause-adv-double-comparative', level: 'advanced', group: 'clauses', topic: 'Hai mệnh đề so sánh tương quan',
    kind: 'text', prompt: 'Dùng likely ở dạng so sánh hơn. The longer we wait, the ___ we are to miss the last bus.',
    answers: ['more likely'],
    explanation: 'Cấu trúc the longer …, the more likely … diễn tả hai thay đổi đi cùng nhau. Đợi càng lâu thì càng dễ lỡ xe.'
  },
  {
    id: 'clause-adv-whoever-free-relative', level: 'advanced', group: 'clauses', topic: 'Mệnh đề danh từ với whoever',
    kind: 'text', prompt: 'Điền một từ có nghĩa “bất kỳ ai”. ___ finds the missing key should bring it to the front desk.',
    answers: ['whoever', 'whosoever'],
    explanation: 'Whoever finds the missing key là chủ ngữ của should bring. Whoever có nghĩa là bất kỳ ai tìm thấy chìa khóa.'
  }
];

export const clauseExamQuestions = [
  ...beginnerClauseQuestions,
  ...intermediateClauseQuestions,
  ...advancedClauseQuestions
];
