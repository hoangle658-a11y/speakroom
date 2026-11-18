export const dialogueExamQuestions = [
  {
    id: 'dialogue-do-question-shuttle', group: 'dialogue', level: 'beginner', topic: 'Câu hỏi với do và does', kind: 'choice',
    prompt: 'Bạn hỏi giờ xe đưa đón thường chạy. What time ___ the airport shuttle leave?',
    options: ['does', 'do', 'is', 'has'], answers: ['does'],
    explanation: 'The airport shuttle là chủ ngữ số ít. Dùng does trước chủ ngữ và giữ leave ở dạng nguyên mẫu.'
  },
  {
    id: 'dialogue-be-inversion-lockers', group: 'dialogue', level: 'beginner', topic: 'Câu hỏi với to be', kind: 'text',
    prompt: 'Điền dạng đúng của be. ___ the lockers near the stairs?',
    answers: ['Are'],
    explanation: 'The lockers là danh từ số nhiều, nên dùng are. Đưa are lên trước chủ ngữ để đặt câu hỏi.'
  },
  {
    id: 'dialogue-wh-bus-ticket', group: 'dialogue', level: 'beginner', topic: 'Từ để hỏi', kind: 'choice',
    prompt: 'Bạn muốn hỏi giá vé. “___ is a day pass?” “It’s six dollars.”',
    options: ['How often', 'How many', 'How much', 'How long'], answers: ['How much'],
    explanation: 'Dùng How much is…? khi hỏi giá của một vật hoặc dịch vụ.'
  },
  {
    id: 'dialogue-negative-imperative-stairs', group: 'dialogue', level: 'beginner', topic: 'Câu mệnh lệnh phủ định', kind: 'text',
    prompt: 'Dùng câu mệnh lệnh phủ định. ___ touch that step. The paint is still wet.',
    answers: ["Don't", 'Do not'],
    explanation: 'Dùng Don’t hoặc Do not trước động từ nguyên mẫu để nhắc ai đó tránh làm một việc.'
  },
  {
    id: 'dialogue-can-request-charger', group: 'dialogue', level: 'beginner', topic: 'Xin phép với can', kind: 'choice',
    prompt: 'Bạn xin phép mượn bộ sạc. Chọn câu hỏi đúng.',
    options: ['Can I to borrow your charger?', 'Can I borrowed your charger?', 'Can borrow I your charger?', 'Can I borrow your charger?'],
    answers: ['Can I borrow your charger?'],
    explanation: 'Mẫu Can I + động từ nguyên mẫu? thường dùng để xin phép trong giao tiếp hằng ngày.'
  },
  {
    id: 'dialogue-imperative-elevator', group: 'dialogue', level: 'beginner', topic: 'Câu mệnh lệnh khẳng định', kind: 'text',
    prompt: 'Điền dạng đúng của press để chỉ cách dùng thang máy. Please ___ the green button.',
    answers: ['press'],
    explanation: 'Câu mệnh lệnh khẳng định dùng động từ nguyên mẫu và thường lược chủ ngữ. Thêm please để lời hướng dẫn lịch sự hơn.'
  },
  {
    id: 'dialogue-embedded-when-workshop', group: 'dialogue', level: 'intermediate', topic: 'Câu hỏi gián tiếp với when', kind: 'choice',
    prompt: 'Bạn hỏi lịch sự về giờ bắt đầu. Could you tell me ___?',
    options: ['when does the workshop start', 'when the workshop starts', 'when starts the workshop', 'when the workshop start'],
    answers: ['when the workshop starts'],
    explanation: 'Sau Could you tell me, phần bắt đầu bằng when có trật tự chủ ngữ rồi đến động từ. Không cần trợ động từ does.'
  },
  {
    id: 'dialogue-would-mind-closing-blinds', group: 'dialogue', level: 'intermediate', topic: 'Yêu cầu lịch sự với would you mind', kind: 'text',
    prompt: 'Dùng close để nhờ người bên cạnh kéo rèm. Would you mind ___ the blinds?',
    answers: ['closing'],
    explanation: 'Dùng Would you mind + V-ing? để nhờ người khác làm một việc.'
  },
  {
    id: 'dialogue-reported-whether-parking', group: 'dialogue', level: 'intermediate', topic: 'Tường thuật câu hỏi có/không', kind: 'choice',
    prompt: 'Nhân viên vừa hỏi “Can you park outside?” Chọn câu tường thuật đúng với whether.',
    options: ['She asked whether could I park outside.', 'She asked whether can I park outside.', 'She asked whether I could park outside.', 'She asked whether could park I outside.'],
    answers: ['She asked whether I could park outside.'],
    explanation: 'Sau asked whether, dùng chủ ngữ trước động từ. Trong lời tường thuật này, can có thể lùi thành could.'
  },
  {
    id: 'dialogue-tag-past-luggage', group: 'dialogue', level: 'intermediate', topic: 'Câu hỏi đuôi ở quá khứ', kind: 'text',
    prompt: 'Thêm câu hỏi đuôi phủ định để xác nhận. You left your bag at the counter, ___?',
    answers: ["didn't you", 'did you not'],
    explanation: 'Mệnh đề chính khẳng định và ở quá khứ đơn. Câu hỏi đuôi dùng didn’t và chủ ngữ you.'
  },
  {
    id: 'dialogue-lets-suggestion-lunch', group: 'dialogue', level: 'intermediate', topic: 'Đề xuất với let’s', kind: 'choice',
    prompt: 'Chọn câu rủ cả nhóm ăn sớm để tránh một buổi trưa bận rộn.',
    options: ['Let’s to eat before noon.', 'Let’s eating before noon.', 'Let’s eat before noon.', 'Let’s we eat before noon.'],
    answers: ['Let’s eat before noon.'],
    explanation: 'Let’s + động từ nguyên mẫu là mẫu đề xuất cùng làm một việc. Sau let’s không thêm to hay một chủ ngữ khác.'
  },
  {
    id: 'dialogue-embedded-how-long-wait', group: 'dialogue', level: 'intermediate', topic: 'Câu hỏi gián tiếp với how long', kind: 'text',
    prompt: 'Chuyển “How long will the wait be?” sang câu hỏi gián tiếp. Do you know how long ___?',
    answers: ['the wait will be'],
    explanation: 'Phần how long sau Do you know là mệnh đề hỏi gián tiếp. Đặt the wait trước will.'
  },
  {
    id: 'dialogue-embedded-who-subject', group: 'dialogue', level: 'advanced', topic: 'Hỏi về chủ ngữ trong mệnh đề lồng ghép', kind: 'choice',
    prompt: 'Bạn muốn biết ai trong nhóm có thể xử lý việc hoàn tiền. Chọn câu diễn đạt đúng.',
    options: ['Who do you think can process the refund?', 'Who do you think can they process the refund?', 'Who do you think does can process the refund?', 'Who do you think to process the refund?'],
    answers: ['Who do you think can process the refund?'],
    explanation: 'Who là chủ ngữ của can process. Do đứng với you think trong câu hỏi chính, còn chỗ sau think không cần chủ ngữ thứ hai hay trợ động từ do.'
  },
  {
    id: 'dialogue-reported-earlier-event', group: 'dialogue', level: 'advanced', topic: 'Lùi thì trong câu hỏi tường thuật', kind: 'text',
    prompt: 'Lời hỏi trực tiếp hôm qua là “When did you submit the form?” Hôm nay, tường thuật và lùi thì của submit. The coordinator asked me when ___.',
    answers: ['I had submitted the form', "I'd submitted the form"],
    explanation: 'Dùng trật tự I + had submitted trong câu hỏi tường thuật. Quá khứ hoàn thành làm rõ việc gửi biểu mẫu xảy ra trước lúc điều phối viên hỏi.'
  },
  {
    id: 'dialogue-nobody-tag-pass', group: 'dialogue', level: 'advanced', topic: 'Câu hỏi đuôi với nobody', kind: 'choice',
    prompt: 'Nobody has signed for the delivery, ___?',
    options: ['hasn’t he', 'have they', 'didn’t they', 'has he'],
    answers: ['have they'],
    explanation: 'Nobody mang nghĩa phủ định, nên câu hỏi đuôi ở dạng khẳng định. Đại từ they chỉ người chưa xác định và đi với have.'
  },
  {
    id: 'dialogue-request-reported-negative', group: 'dialogue', level: 'advanced', topic: 'Tường thuật yêu cầu phủ định', kind: 'text',
    prompt: 'Tường thuật lời nhờ “Please don’t send that attachment yet.” Dùng asked + tân ngữ. She asked me ___ that attachment yet.',
    answers: ['not to send'],
    explanation: 'Dùng ask + người được nhờ + not to + động từ để tường thuật lời yêu cầu ai đó đừng làm gì.'
  },
  {
    id: 'dialogue-whether-to-reschedule', group: 'dialogue', level: 'advanced', topic: 'Mệnh đề rút gọn với whether to', kind: 'choice',
    prompt: 'Chọn cách rút gọn “I can’t decide whether I should reschedule the call.”',
    options: ['I can’t decide whether rescheduling the call.', 'I can’t decide if to reschedule the call.', 'I can’t decide whether should reschedule the call.', 'I can’t decide whether to reschedule the call.'],
    answers: ['I can’t decide whether to reschedule the call.'],
    explanation: 'Khi người quyết định cũng là người làm hành động, có thể dùng whether to + động từ nguyên mẫu. Trong cấu trúc rút gọn này, dùng whether thay cho if.'
  },
  {
    id: 'dialogue-embedded-negative-tense', group: 'dialogue', level: 'advanced', topic: 'Câu hỏi gián tiếp có phủ định', kind: 'text',
    prompt: 'Chuyển “Why hasn’t the replacement arrived?” thành câu hỏi gián tiếp. Could you explain why ___?',
    answers: ["the replacement hasn't arrived", 'the replacement has not arrived'],
    explanation: 'Sau why, giữ trật tự chủ ngữ rồi đến has not arrived. Dạng rút gọn hasn’t cũng tự nhiên trong hội thoại.'
  }
];
