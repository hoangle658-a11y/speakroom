const beginnerExamQuestions = [
  {
    id: 'be-checkout-keys', level: 'beginner', topic: 'Động từ to be', kind: 'choice',
    prompt: 'The keys to room 204 ___ on the front desk.',
    options: ['am', 'is', 'are', 'be'], answers: ['are'],
    explanation: 'Chủ ngữ chính là keys, số nhiều. Room 204 chỉ cho biết chìa khóa của phòng nào.'
  },
  {
    id: 'article-umbrella', level: 'beginner', topic: 'Mạo từ', kind: 'choice',
    prompt: 'Điền mạo từ khi lần đầu nhắc đến một vật. It’s raining. Do you have ___ umbrella?',
    options: ['an', 'a', 'the', 'some'], answers: ['an'],
    explanation: 'Umbrella là danh từ số ít chưa xác định và bắt đầu bằng âm nguyên âm, nên dùng an.'
  },
  {
    id: 'simple-present-delivery', level: 'beginner', topic: 'Hiện tại đơn', kind: 'choice',
    prompt: 'Leo ___ bread to the café every Monday.',
    options: ['deliver', 'is deliver', 'delivering', 'delivers'], answers: ['delivers'],
    explanation: 'Every Monday chỉ thói quen. Leo là ngôi thứ ba số ít, nên động từ deliver thêm -s.'
  },
  {
    id: 'simple-past-receipt', level: 'beginner', topic: 'Quá khứ đơn', kind: 'choice',
    prompt: 'Did you ___ the receipt yesterday?',
    options: ['kept', 'keep', 'keeping', 'keeps'], answers: ['keep'],
    explanation: 'Did đã thể hiện thời quá khứ. Dùng keep nguyên mẫu sau chủ ngữ.'
  },
  {
    id: 'preposition-bus-stop', level: 'beginner', topic: 'Giới từ nơi chốn', kind: 'choice',
    prompt: 'Chọn giới từ diễn đạt điểm hẹn. Let’s meet ___ the bus stop after class.',
    options: ['at', 'onto', 'between', 'toward'], answers: ['at'],
    explanation: 'Dùng at khi xem trạm xe buýt là một điểm hẹn cụ thể.'
  },
  {
    id: 'comparing-tickets', level: 'beginner', topic: 'So sánh hơn', kind: 'choice',
    prompt: 'This ticket costs $12. That one costs $20. The first ticket is ___ than the second one.',
    options: ['cheapest', 'the cheaper', 'cheaper', 'more cheap'], answers: ['cheaper'],
    explanation: 'Dùng cheaper để so sánh giá hai vé. Than đứng trước đối tượng được đem ra so sánh.'
  },
  {
    id: 'quantity-sandwiches', level: 'beginner', topic: 'Từ chỉ số lượng', kind: 'choice',
    prompt: 'How ___ sandwiches should we make for the picnic?',
    options: ['much', 'many', 'any', 'some'], answers: ['many'],
    explanation: 'Sandwiches là danh từ đếm được số nhiều, nên dùng how many để hỏi số lượng.'
  },
  {
    id: 'continuous-neighbors', level: 'beginner', topic: 'Hiện tại tiếp diễn', kind: 'text',
    prompt: 'Dùng hiện tại tiếp diễn của paint. Look! Our neighbors ___ the front door right now.',
    answers: ['are painting'],
    explanation: 'Right now cho biết việc đang diễn ra. Our neighbors là số nhiều, nên dùng are painting.'
  },
  {
    id: 'polite-instructions', level: 'beginner', topic: 'Câu mệnh lệnh', kind: 'text',
    prompt: 'Hoàn thành lời nhắc bằng dạng rút gọn của do not và động từ feed. Please ___ the birds.',
    answers: ["don't feed", 'don’t feed'],
    explanation: 'Dùng don’t + feed nguyên mẫu để nhắc người nghe đừng cho chim ăn.'
  },
  {
    id: 'future-door', level: 'beginner', topic: 'Tương lai với will', kind: 'text',
    prompt: 'Dùng will và open ở dạng đầy đủ để đề nghị giúp ngay. Your hands are full. I ___ the door for you.',
    answers: ['will open'],
    explanation: 'Will + open diễn đạt quyết định giúp người nghe ngay lúc nói.'
  },
  {
    id: 'past-continuous-gate', level: 'beginner', topic: 'Quá khứ tiếp diễn', kind: 'choice',
    prompt: 'At six yesterday, Omar ___ for his flight when his sister called.',
    options: ['was waiting', 'is waiting', 'have waited', 'wait'], answers: ['was waiting'],
    explanation: 'Việc chờ đang diễn ra tại một mốc quá khứ và có cuộc gọi xen vào. Dùng was waiting với Omar.'
  },
  {
    id: 'possessive-pronoun-scarf', level: 'beginner', topic: 'Đại từ sở hữu', kind: 'choice',
    prompt: 'This is my scarf. The blue one belongs to Maya. It’s ___.',
    options: ['her', 'their', 'hers', 'she'], answers: ['hers'],
    explanation: 'Hers thay cho her scarf, nên đứng một mình mà không cần thêm danh từ.'
  },
  {
    id: 'present-negative-email', level: 'beginner', topic: 'Phủ định ở hiện tại đơn', kind: 'choice',
    prompt: 'The manager ___ check email on weekends.',
    options: ['isn’t', 'don’t', 'doesn’t checks', 'doesn’t'], answers: ['doesn’t'],
    explanation: 'The manager là chủ ngữ số ít. Dùng doesn’t để phủ định rồi giữ check ở dạng nguyên mẫu.'
  },
  {
    id: 'future-intention-dinner', level: 'beginner', topic: 'Dự định với be going to', kind: 'choice',
    prompt: 'Chọn cách nói dự định bằng be going to. We bought the ingredients this morning. We ___ pasta tonight.',
    options: ['going to make', 'are going to make', 'are going make', 'go to making'], answers: ['are going to make'],
    explanation: 'Dùng chủ ngữ we + are going to + make cho dự định đã có từ trước.'
  },
  {
    id: 'plural-tooth', level: 'beginner', topic: 'Số nhiều bất quy tắc', kind: 'text',
    prompt: 'Điền dạng số nhiều của tooth. I brush my ___ twice a day.',
    answers: ['teeth'],
    explanation: 'Số nhiều của tooth là teeth. Đây là dạng bất quy tắc nên không thêm -s.'
  }
];
const intermediateExamQuestions = [
  {
    id: 'intermediate-exam-01',
    level: 'intermediate',
    topic: 'Hiện tại hoàn thành và quá khứ đơn',
    kind: 'choice',
    prompt: 'My grandparents ___ to Phoenix in 2016.',
    options: ['have been moving', 'move', 'moved', 'have moved'],
    answers: ['moved'],
    explanation: 'In 2016 chỉ thời điểm đã qua cụ thể. Dùng quá khứ đơn moved.',
  },
  {
    id: 'intermediate-exam-02',
    level: 'intermediate',
    topic: 'Quá khứ hoàn thành',
    kind: 'choice',
    prompt: 'By the time the firefighters arrived, everyone ___ the building.',
    options: ['had already left', 'has already left', 'is already leaving', 'will have already left'],
    answers: ['had already left'],
    explanation: 'Mọi người rời tòa nhà trước lúc lính cứu hỏa đến. Dùng had + quá khứ phân từ left.',
  },
  {
    id: 'intermediate-exam-03',
    level: 'intermediate',
    topic: 'Hiện tại hoàn thành tiếp diễn',
    kind: 'text',
    prompt: 'Dùng hiện tại hoàn thành tiếp diễn của paint. Chỉ điền phần trống. Sofia ___ the room all morning, and she still has one wall left.',
    answers: ['has been painting'],
    explanation: 'Việc sơn phòng kéo dài từ buổi sáng đến bây giờ và vẫn chưa xong. Sofia đi với has been painting.',
  },
  {
    id: 'intermediate-exam-04',
    level: 'intermediate',
    topic: 'Động từ khuyết thiếu chỉ sự cấm đoán',
    kind: 'choice',
    prompt: 'Chọn câu có nghĩa “Không được đỗ xe trước lối thoát hiểm”.',
    options: [
      'You don’t have to park in front of the emergency exit.',
      'You might not park in front of the emergency exit.',
      'You shouldn’t park in front of the emergency exit.',
      'You must not park in front of the emergency exit.',
    ],
    answers: ['You must not park in front of the emergency exit.'],
    explanation: 'Must not diễn tả quy định cấm. Shouldn’t chỉ khuyên nên tránh.',
  },
  {
    id: 'intermediate-exam-05',
    level: 'intermediate',
    topic: 'Câu bị động và động từ khuyết thiếu',
    kind: 'choice',
    prompt: 'The form must ___ before noon.',
    options: ['submit', 'be submitted', 'be submitting', 'been submitted'],
    answers: ['be submitted'],
    explanation: 'Biểu mẫu là thứ được nộp. Dùng must + be + quá khứ phân từ submitted.',
  },
  {
    id: 'intermediate-exam-06',
    level: 'intermediate',
    topic: 'Câu hỏi tường thuật',
    kind: 'choice',
    prompt: 'Tường thuật với lùi thì. “Does the ferry stop here?” → The tourist asked ___.',
    options: [
      'did the ferry stop there',
      'where did the ferry stop',
      'whether the ferry stopped there',
      'whether did the ferry stop there',
    ],
    answers: ['whether the ferry stopped there'],
    explanation: 'Câu hỏi có hoặc không dùng whether theo sau bởi chủ ngữ và động từ. Khi lùi thì, stops chuyển thành stopped và here thành there nếu kể lại ở chỗ khác.',
  },
  {
    id: 'intermediate-exam-07',
    level: 'intermediate',
    topic: 'Mệnh đề quan hệ chỉ sở hữu',
    kind: 'text',
    prompt: 'Điền một từ quan hệ chỉ sự sở hữu. The runner ___ shoes came untied finished second.',
    answers: ['whose'],
    explanation: 'Whose shoes nghĩa là đôi giày của người chạy. Whose đứng trước danh từ để chỉ sở hữu.',
  },
  {
    id: 'intermediate-exam-08',
    level: 'intermediate',
    topic: 'Câu điều kiện loại 2',
    kind: 'choice',
    prompt: 'Jules không có ô tô. Chọn câu diễn tả điều anh ấy sẽ làm nếu có ô tô.',
    options: [
      'If Jules had a car, he would visit his parents more often.',
      'If Jules has a car, he visits his parents more often.',
      'If Jules had had a car, he would have visited his parents more often.',
      'If Jules will have a car, he would visit his parents more often.',
    ],
    answers: ['If Jules had a car, he would visit his parents more often.'],
    explanation: 'Tình huống giả định ở hiện tại dùng if + quá khứ đơn và would + động từ nguyên mẫu.',
  },
  {
    id: 'intermediate-exam-09',
    level: 'intermediate',
    topic: 'Danh động từ sau giới từ',
    kind: 'text',
    prompt: 'Điền dạng đúng của send. Please double-check the address before ___ the package.',
    answers: ['sending'],
    explanation: 'Before làm giới từ trong cụm này. Dùng V-ing nếu theo sau là một động từ.',
  },
  {
    id: 'intermediate-exam-10',
    level: 'intermediate',
    topic: 'Động từ nguyên mẫu chỉ mục đích',
    kind: 'choice',
    prompt: 'Naomi went to the bank ___ some cash.',
    options: ['withdrawing', 'withdraw', 'to withdrawing', 'to withdraw'],
    answers: ['to withdraw'],
    explanation: 'To withdraw diễn tả mục đích đi đến ngân hàng, tức là để rút tiền mặt.',
  },
  {
    id: 'intermediate-exam-11',
    level: 'intermediate',
    topic: 'Hòa hợp chủ ngữ và động từ',
    kind: 'choice',
    prompt: 'Each of the applicants ___ to bring a photo ID.',
    options: ['need', 'needing', 'needs', 'have needed'],
    answers: ['needs'],
    explanation: 'Chủ ngữ chính là each, chỉ từng ứng viên một. Dùng động từ số ít needs dù applicants ở số nhiều.',
  },
  {
    id: 'intermediate-exam-12',
    level: 'intermediate',
    topic: 'Câu hỏi gián tiếp',
    kind: 'choice',
    prompt: 'Bạn muốn hỏi giờ bắt đầu buổi hòa nhạc. Could you tell me ___?',
    options: ['what time does the concert start', 'does the concert start at eight', 'what time is the concert starts', 'what time the concert starts'],
    answers: ['what time the concert starts'],
    explanation: 'Trong câu hỏi gián tiếp, dùng chủ ngữ the concert trước động từ starts và bỏ trợ động từ does.',
  },
  {
    id: 'intermediate-exam-13',
    level: 'intermediate',
    topic: 'Câu hỏi đuôi',
    kind: 'text',
    prompt: 'Điền câu hỏi đuôi theo mẫu trợ động từ + đại từ. Dùng đại từ he cho Theo. Theo rarely drives to work, ___?',
    answers: ['does he'],
    explanation: 'Rarely mang nghĩa phủ định là hiếm khi. Câu hỏi đuôi vì thế ở dạng khẳng định. Drives là hiện tại đơn với he nên dùng does he.',
  },
  {
    id: 'intermediate-exam-14',
    level: 'intermediate',
    topic: 'Mệnh đề thời gian chỉ tương lai',
    kind: 'choice',
    prompt: 'I’ll send you the photos as soon as I ___ home tonight.',
    options: ['get', 'will get', 'would get', 'got'],
    answers: ['get'],
    explanation: 'Sau as soon as, dùng hiện tại đơn để nói đến mốc trong tương lai. Will nằm ở mệnh đề chính, I’ll send you the photos.',
  },
  {
    id: 'intermediate-exam-15',
    level: 'intermediate',
    topic: 'Tính từ và trạng từ chỉ cách thức',
    kind: 'choice',
    prompt: 'Even though she was nervous, Jade answered all the questions ___.',
    options: ['confident', 'confidently', 'confidence', 'more confident'],
    answers: ['confidently'],
    explanation: 'Confidently là trạng từ mô tả cách Jade trả lời. Confident là tính từ mô tả người hoặc trạng thái.',
  },
];
const advancedExamQuestions = [
  {
    id: 'mixed-conditional-backup', level: 'advanced', topic: 'Câu điều kiện hỗn hợp', kind: 'choice',
    prompt: 'Hôm qua tôi không lưu bản sao. Giờ tôi không thể gửi lại tệp. If I had saved a copy yesterday, I ___ it to you now.',
    options: ['will have sent', 'could send', 'had been sending', 'had sent'], answers: ['could send'],
    explanation: 'Điều kiện trái thực tế nằm trong quá khứ. Kết quả tưởng tượng nằm ở hiện tại, nên dùng could send cùng now.'
  },
  {
    id: 'modal-perfect-announcement', level: 'advanced', topic: 'Suy đoán về quá khứ', kind: 'choice',
    prompt: 'Someone says Mia heard the announcement. She left before it was made. Choose the strongest deduction. She ___ it.',
    options: ['should have heard', 'must have heard', 'might have heard', 'can’t have heard'], answers: ['can’t have heard'],
    explanation: 'Mia đã rời đi trước thông báo. Can’t have heard diễn đạt suy luận rằng việc cô ấy nghe thấy là không thể.'
  },
  {
    id: 'inversion-validation', level: 'advanced', topic: 'Đảo ngữ với only after', kind: 'choice',
    prompt: 'Only after the team checked the records ___ the source of the error.',
    options: ['did they find', 'they did find', 'did they found', 'they found'], answers: ['did they find'],
    explanation: 'Only after đứng đầu làm đảo trợ động từ trong mệnh đề chính. Dùng did they + find nguyên mẫu.'
  },
  {
    id: 'participle-payment', level: 'advanced', topic: 'Mệnh đề phân từ', kind: 'choice',
    prompt: 'Nora đã thanh toán trước khi rời quầy. Chọn cụm phân từ hoàn thành. ___ the bill, Nora left the counter.',
    options: ['Having been paid', 'Paid', 'Having paid', 'To pay'], answers: ['Having paid'],
    explanation: 'Having paid là phân từ hoàn thành chủ động. Nora là người đã thanh toán trước khi rời quầy.'
  },
  {
    id: 'subjunctive-filing', level: 'advanced', topic: 'Giả định thức Anh–Mỹ', kind: 'choice',
    prompt: 'Dùng giả định thức để nêu yêu cầu. The policy requires that each visitor ___ a form before entering.',
    options: ['files', 'file', 'will file', 'filing'], answers: ['file'],
    explanation: 'Sau requires that với nghĩa yêu cầu, file ở dạng nguyên mẫu dù chủ ngữ each visitor là số ít.'
  },
  {
    id: 'cleft-emphasis-budget', level: 'advanced', topic: 'Câu chẻ để nhấn mạnh', kind: 'choice',
    prompt: 'Câu nào nhấn mạnh rằng ngân sách là thứ nhóm cần xem lại?',
    options: ['It’s the budget that we need to review.', 'It’s Friday when we need to review the budget.', 'It’s the finance team that needs to review the budget.', 'It’s in the meeting room that we need to review the budget.'],
    answers: ['It’s the budget that we need to review.'],
    explanation: 'Câu chẻ đặt phần cần nhấn mạnh ngay sau It’s. Ở đây phần đó là the budget.'
  },
  {
    id: 'connectors-concession', level: 'advanced', topic: 'Liên từ nhượng bộ', kind: 'choice',
    prompt: '___ having almost no time to prepare, the speaker gave a clear presentation.',
    options: ['Even though she', 'Whereas', 'However', 'Despite'], answers: ['Despite'],
    explanation: 'Despite đứng trước cụm V-ing having almost no time. Even though cần một mệnh đề có chủ ngữ và động từ chia thì.'
  },
  {
    id: 'future-perfect-applications', level: 'advanced', topic: 'Tương lai hoàn thành', kind: 'text',
    prompt: 'Dùng tương lai hoàn thành ở dạng đầy đủ với review. By the time the interviews begin, the panel ___ all the applications.',
    answers: ['will have reviewed'],
    explanation: 'Việc xem hồ sơ sẽ hoàn tất trước khi bắt đầu phỏng vấn. Dùng will have + reviewed.'
  },
  {
    id: 'relative-entire-clause', level: 'advanced', topic: 'Mệnh đề quan hệ bổ sung', kind: 'text',
    prompt: 'Điền đại từ quan hệ nhắc đến toàn bộ sự việc trước dấu phẩy. The payment system went offline, ___ delayed check-in.',
    answers: ['which'],
    explanation: 'Which nhắc đến sự việc hệ thống thanh toán ngừng hoạt động và giới thiệu hệ quả của nó.'
  },
  {
    id: 'past-wish-confirmation', level: 'advanced', topic: 'Câu ước về quá khứ', kind: 'text',
    prompt: 'Dùng confirm ở dạng đầy đủ để diễn tả điều ước trái với quá khứ. I wish we ___ the meeting time before we left.',
    answers: ['had confirmed'],
    explanation: 'Việc xác nhận đã không xảy ra trước lúc rời đi. Dùng wish + had + confirmed để diễn đạt tiếc nuối.'
  },
  {
    id: 'conditional-inversion-reservations', level: 'advanced', topic: 'Đảo ngữ điều kiện', kind: 'choice',
    prompt: 'Giữ nghĩa của “If we had booked sooner, we would have had better seats.” ___ sooner, we would have had better seats.',
    options: ['Were we to book', 'Had we booked', 'Should we book', 'If had we booked'], answers: ['Had we booked'],
    explanation: 'Khi bỏ if trong điều kiện loại 3, đảo had lên trước chủ ngữ. Had we booked tương đương If we had booked.'
  },
  {
    id: 'modal-perfect-unnecessary-purchase', level: 'advanced', topic: 'Việc đã làm nhưng không cần thiết', kind: 'choice',
    prompt: 'You bought extra batteries, but I already had plenty. You ___ more.',
    options: ['had to buy', 'should have bought', 'couldn’t have bought', 'didn’t need to buy'], answers: ['didn’t need to buy'],
    explanation: 'Didn’t need to buy cho biết việc mua thêm là không cần thiết. Câu trước cho biết người nghe vẫn đã mua.'
  },
  {
    id: 'whom-after-preposition', level: 'advanced', topic: 'Giới từ đứng trước đại từ quan hệ', kind: 'choice',
    prompt: 'Dùng dạng trang trọng. The consultant to ___ I sent the contract replied today.',
    options: ['whom', 'whose', 'that', 'which'], answers: ['whom'],
    explanation: 'Khi to đứng trước đại từ quan hệ chỉ người trong văn phong trang trọng, dùng to whom.'
  },
  {
    id: 'past-participle-reduced-relative', level: 'advanced', topic: 'Rút gọn mệnh đề quan hệ bị động', kind: 'choice',
    prompt: 'Chọn dạng rút gọn của “the photos that were taken during the interview.” The photos ___ during the interview were added to the report.',
    options: ['were taken', 'taking', 'taken', 'took'], answers: ['taken'],
    explanation: 'Trong cụm quan hệ bị động, có thể lược that were và giữ quá khứ phân từ taken.'
  },
  {
    id: 'future-perfect-duration-hotel', level: 'advanced', topic: 'Tương lai hoàn thành tiếp diễn', kind: 'text',
    prompt: 'Dùng tương lai hoàn thành tiếp diễn của manage. By next April, Rosa ___ the hotel for ten years.',
    answers: ['will have been managing'],
    explanation: 'Will have been managing nhấn mạnh mười năm điều hành khách sạn kéo dài đến mốc tháng Tư năm sau.'
  }
];

export const grammarExamQuestions = [
  ...beginnerExamQuestions,
  ...intermediateExamQuestions,
  ...advancedExamQuestions
];
