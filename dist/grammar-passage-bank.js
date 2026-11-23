const reference = {
  title: 'British Council · LearnEnglish Grammar',
  url: 'https://learnenglish.britishcouncil.org/free-resources/grammar',
};
const levelOf = { A1: 'beginner', A2: 'beginner', B1: 'intermediate', B2: 'intermediate', C1: 'advanced' };

function passage(id, cefr, context, items) {
  return items.map(([group, topic, format, prompt, answers, explanation, distractors], index) => ({
    id: 'gp-' + id + '-' + (index + 1),
    level: levelOf[cefr], cefr, group, topic, format, context, prompt, answers, explanation,
    kind: distractors ? 'choice' : 'text',
    ...(distractors ? { options: [answers[0], ...Object.keys(distractors)], optionNotes: distractors } : {}),
    source: reference,
  }));
}

export const grammarPassageBank = [
  ...passage('new-class', 'A1', 'Nia sends her brother a message about the first day of a cooking class. The teacher is Mr Cole, and the students share equipment.', [
    ['verbs', 'To be', 'fill', 'Nia: The teacher ___ from Glasgow.', ['is'], 'The teacher là một người ở ngôi thứ ba số ít. Dùng is.'],
    ['words', 'A / an', 'context', 'I need ___ apron for Tuesday.', ['an'], 'Apron mở đầu bằng nguyên âm /eɪ/, nên dùng an.', { a: 'A đứng trước phụ âm, như a coat.', some: 'Some không đi trước apron số ít trong nghĩa này.' }],
    ['words', 'Tính từ sở hữu', 'fill', 'Maya sits next to me. ___ knife is on the table. (Maya’s)', ['Her'], 'Her cho biết con dao của Maya, một người nữ được nhắc ở câu trước.'],
    ['verbs', 'Hiện tại đơn', 'conjugate', 'Mr Cole ___ (teach) us how to chop onions.', ['teaches'], 'Chủ ngữ Mr Cole ở ngôi thứ ba số ít. Teach kết thúc bằng -ch nên thêm -es.'],
    ['modals', 'Can / can’t', 'rewrite', 'Rewrite using can’t. “We are not allowed to take the knives home.” → ___', ["We can’t take the knives home", 'We cannot take the knives home'], 'Dùng can’t + động từ nguyên thể để nói về điều không được phép.'],
    ['words', 'There is / there are', 'fill', '___ two sinks in our classroom. (Begin with There.)', ['There are'], 'Two sinks là danh từ số nhiều. Dùng there are để giới thiệu sự hiện diện của chúng.'],
  ]),
  ...passage('market-stall', 'A1', 'A volunteer is selling apples to raise money for the school. Customers can pay in cash or by card.', [
    ['words', 'Số nhiều', 'conjugate', 'There are three ___ (box) of apples under the table.', ['boxes'], 'Box thêm -es sau x để tạo dạng số nhiều.'],
    ['words', 'This / these', 'context', 'Pick up two apples and ask: How much are ___ apples here in my hand?', ['these'], 'These chỉ nhiều vật ở gần người nói.', { this: 'This dùng cho một vật ở gần.', those: 'Those chỉ nhiều vật xa người nói, trái với here in my hand.' }],
    ['verbs', 'Hiện tại đơn', 'fill', 'Our card machine ___ (work) until the battery is empty.', ['works'], 'Our card machine là chủ ngữ số ít. Work thêm -s.'],
    ['dialogue', 'Câu hỏi giá tiền', 'reorder', 'Put the words in order. “how / one bag / much / is” → ___?', ['How much is one bag'], 'How much đứng đầu câu hỏi giá. Is đứng trước chủ ngữ one bag.'],
    ['words', 'Giới từ phương thức', 'fill', 'You can pay ___ card at this stall.', ['by'], 'By card là cụm thông dụng để chỉ cách thanh toán.'],
    ['modals', 'Can / can’t', 'context', 'Choose the usual short reply to “Can I pay in cash?”', ['Yes, you can.'], 'Dùng can trong câu trả lời ngắn cho câu hỏi bắt đầu bằng can.', { 'Yes, you do.': 'Do không lặp lại trợ động từ của câu hỏi Can I …?', 'Yes, you are.': 'Are trả lời câu hỏi với be.' }],
  ]),
  ...passage('school-pickup', 'A1', 'Ivy’s aunt has just moved to the area. Ivy texts her where to meet after school.', [
    ['words', 'Giới từ thời gian', 'fill', 'Please meet me ___ 3:45 outside the gym.', ['at'], 'At đứng trước giờ cụ thể.'],
    ['words', 'Giới từ vị trí', 'context', 'A bench is on the left, the gym door is in the middle and a tree is on the right. The gym door is ___ the bench and the tree.', ['between'], 'Between chỉ vị trí nằm giữa hai mốc.', { behind: 'Behind nghĩa là ở phía sau.', under: 'Under nghĩa là ở phía dưới.' }],
    ['verbs', 'Hiện tại đơn', 'edit', 'Correct the verb only. “My brother finish at four.” → My brother ___ at four.', ['finishes'], 'My brother là ngôi thứ ba số ít. Finish kết thúc bằng -sh nên thêm -es.'],
    ['clauses', 'Mệnh lệnh', 'rewrite', 'Use a negative imperative. “You must not enter through the car park.” → ___', ["Don’t enter through the car park", 'Do not enter through the car park'], 'Don’t + động từ nguyên thể tạo chỉ dẫn phủ định.'],
    ['words', 'Đại từ tân ngữ', 'fill', 'My brother will wait by the tree. Please wait with ___ too. (my brother)', ['him'], 'Sau giới từ with, dùng đại từ tân ngữ him để chỉ người em hoặc anh trai.'],
    ['dialogue', 'Câu hỏi với Where', 'reorder', 'Put the words in order. “keys / my / where / are” → ___?', ['Where are my keys'], 'Where mở đầu câu hỏi nơi chốn. Are đứng trước my keys số nhiều.'],
  ]),
  ...passage('wrong-suitcase', 'A2', 'A train passenger realises he has taken a colleague’s suitcase and calls her from the station.', [
    ['verbs', 'Quá khứ đơn', 'conjugate', 'I ___ (take) your suitcase from the rack by mistake.', ['took'], 'Hành động đã xảy ra và kết thúc. Take có quá khứ bất quy tắc took.'],
    ['words', 'Đại từ sở hữu', 'fill', 'This grey suitcase is yours. The red one is ___ . (my suitcase)', ['mine'], 'Mine thay cả cụm my suitcase. My cần một danh từ đi sau.'],
    ['verbs', 'Hiện tại tiếp diễn', 'conjugate', 'I can see you now. You ___ (stand) by the ticket machine.', ["are standing", "'re standing"], 'Động từ be và V-ing chỉ điều đang thấy diễn ra ngay bây giờ.'],
    ['modals', 'Could để đề nghị', 'context', 'Choose the polite request. “___ meet me at the ticket office, please?”', ['Could you'], 'Could you + động từ nguyên thể là lời nhờ người nghe làm việc gì.', { 'Could you to': 'Could you đi thẳng với động từ nguyên thể.', 'Do you could': 'Không ghép do với trợ động từ could.' }],
    ['words', 'Tính từ so sánh', 'conjugate', 'The blue suitcase is ___ (heavy) than the grey one.', ['heavier'], 'Heavy đổi y thành i trước khi thêm -er.'],
    ['clauses', 'Mệnh đề thời gian', 'context', 'Wait by the exit ___ I come back with your suitcase.', ['until'], 'Until nối với thời điểm kết thúc của việc chờ.', { since: 'Since chỉ mốc bắt đầu kéo dài về sau.', because: 'Because nêu lý do, không cho biết phải chờ đến lúc nào.' }],
  ]),
  ...passage('guest-breakfast', 'A2', 'Linh has ordered two breakfasts to take away on the last day of a hotel stay. Reception sends a reminder.', [
    ['words', 'Some / any', 'context', 'We don’t have ___ paper cups left at reception today.', ['any'], 'Trong câu phủ định thông thường với don’t have, any chỉ một lượng bất kỳ.', { anyones: 'Anyone chỉ người và không dùng làm từ hạn định cho cups.', an: 'An không thể bổ nghĩa cho paper cups số nhiều.' }],
    ['words', 'How much / how many', 'fill', '___ bottles of water would you like with your breakfast?', ['How many'], 'Bottles of water là vật đếm được. Hỏi số lượng bằng how many.'],
    ['verbs', 'Be going to', 'conjugate', 'The kitchen ___ (be going to / prepare) the bags at six tomorrow.', ['is going to prepare'], 'Kế hoạch đã có. The kitchen số ít dùng is going to.'],
    ['words', 'Lượng từ', 'fill', 'There is only ___ coffee left. (Use a little or a few.)', ['a little'], 'Coffee ở đây chỉ lượng đồ uống, không đếm trực tiếp. Dùng a little.'],
    ['dialogue', 'Yêu cầu lịch sự', 'rewrite', 'Use would like + noun. “I want an extra bag.” → ___', ["I would like an extra bag", "I’d like an extra bag"], 'Would like + danh từ làm yêu cầu mềm hơn want.'],
    ['clauses', 'Mục đích với to', 'fill', 'Call reception ___ change the pickup time. (Complete with one word.)', ['to'], 'To change giải thích mục đích gọi lễ tân.'],
  ]),
  ...passage('bike-workshop', 'A2', 'A repair volunteer tells a friend how a Saturday bicycle workshop went.', [
    ['verbs', 'Quá khứ đơn', 'conjugate', 'We ___ (bring) two pumps and a small box of tools.', ['brought'], 'Bring có quá khứ bất quy tắc brought.'],
    ['words', 'Trạng từ cách thức', 'conjugate', 'The volunteer explained the steps ___ (slow) so we could follow.', ['slowly'], 'Slowly bổ nghĩa cho explained, diễn tả cách giải thích.'],
    ['clauses', 'Because / so', 'context', 'It started raining, ___ we moved the workshop indoors.', ['so'], 'So giới thiệu kết quả do trời mưa.', { because: 'Because sẽ khiến việc chuyển vào nhà trở thành nguyên nhân trời mưa.', before: 'Before chỉ thứ tự thời gian và không diễn đạt kết quả ở đây.' }],
    ['modals', 'Have to', 'rewrite', 'Use didn’t have to. “It wasn’t necessary for guests to bring tools.” → ___', ["Guests didn’t have to bring tools", 'Guests did not have to bring tools'], 'Didn’t have to diễn đạt việc không cần làm.'],
    ['verbs', 'Câu hỏi quá khứ', 'edit', 'Correct the verb after did. “What did you fixed first?” → What did you ___ first?', ['fix'], 'Did đã mang dấu hiệu quá khứ, nên động từ chính ở nguyên thể.'],
    ['words', 'Giới từ nơi chốn', 'fill', 'Someone left a wheel ___ the workshop wall. It was leaning there. (One word.)', ['against'], 'Against the wall nghĩa là tựa vào tường, phù hợp với leaning.'],
  ]),
  ...passage('missing-booking', 'B1', 'A conference guest has a confirmation email, but the name on it is slightly different from the one at the hotel desk.', [
    ['verbs', 'Hiện tại hoàn thành', 'conjugate', 'We ___ (check) the booking system three times today, but your name still isn’t there.', ['have checked', "'ve checked"], 'Today đang tiếp diễn, và kết quả hiện tại vẫn là không thấy tên.'],
    ['clauses', 'Mệnh đề quan hệ', 'fill', 'The colleague ___ surname appears on the booking is already upstairs.', ['whose'], 'Whose nối colleague với surname, biểu thị quan hệ sở hữu.'],
    ['clauses', 'Câu hỏi gián tiếp', 'edit', 'Apply statement word order after “tell me”. Could you tell me ___? (where / the booking reference / is)', ['where the booking reference is'], 'Trong câu hỏi gián tiếp, chủ ngữ đứng trước is.'],
    ['modals', 'Suy đoán hiện tại', 'context', 'There are two plausible explanations. It ___ be listed under the company name, though I’m not sure.', ['might'], 'Might cho thấy một khả năng chưa chắc chắn.', { 'must to': 'Must đi với nguyên thể không to.', "can't to": 'Can’t không đi với to và biểu thị điều được cho là không thể.' }],
    ['verbs', 'Bị động', 'rewrite', 'Start with “The confirmation”. “The travel office sent the confirmation last week.” → ___', ['The confirmation was sent by the travel office last week', 'The confirmation was sent last week by the travel office'], 'Tân ngữ thành chủ ngữ. Sự việc đã xong nên dùng was sent.'],
    ['dialogue', 'Đề xuất phương án', 'fill', 'How about ___ (check) the company name while I look at the email?', ['checking'], 'How about theo sau bằng danh từ hoặc V-ing để đề xuất.'],
  ]),
  ...passage('volunteer-rota', 'B1', 'A weekend volunteer schedule changed after a power cut. A coordinator explains the new plan in a follow-up message.', [
    ['verbs', 'Quá khứ tiếp diễn', 'conjugate', 'I ___ (print) the rota when the lights went out.', ['was printing'], 'Quá khứ tiếp diễn chỉ hoạt động đang diễn ra khi việc mất điện xen vào.'],
    ['verbs', 'Present perfect với since', 'conjugate', 'Mina ___ (manage) the Saturday team since March and will keep doing so.', ['has managed', 'has been managing'], 'Since March chỉ mốc bắt đầu và công việc vẫn tiếp tục. Cả dạng đơn và tiếp diễn đều phù hợp.'],
    ['clauses', 'Điều kiện loại 1', 'context', 'If the printers come back online, we ___ everyone a paper copy tomorrow. (A planned future result.)', ["will give"], 'If + hiện tại đơn có thể đi với will + nguyên thể cho kết quả tương lai.', { 'will giving': 'Sau will phải là give.', 'have gave': 'Have đi với quá khứ phân từ given và không diễn đạt dự định này.' }],
    ['words', 'Từ hạn định', 'fill', 'Neither of the two entrances ___ (be) open early on Sunday. Use formal singular agreement.', ['is'], 'Với yêu cầu hòa hợp số ít trang trọng, dùng neither of … is.'],
    ['clauses', 'Although / despite', 'rewrite', 'Start with “Despite”. Although the schedule changed, most volunteers arrived on time. → ___', ['Despite the schedule change, most volunteers arrived on time', 'Despite the change in the schedule, most volunteers arrived on time'], 'Despite đi với cụm danh từ hoặc V-ing. Ở đây schedule change giữ nguyên nội dung.'],
    ['dialogue', 'Nhắc ai làm gì', 'fill', 'Could you remind Jo ___ (bring) the spare keys?', ['to bring'], 'Remind + người + to-infinitive nêu việc người đó cần nhớ làm.'],
  ]),
  ...passage('library-report', 'B2', 'A library report describes a six-week evening opening trial. It counts visits but cannot say how many would have happened anyway.', [
    ['modals', 'Suy đoán quá khứ', 'fill', 'Some attendees ___ (might / visit) at another time if the branch had closed earlier.', ['might have visited'], 'Might have + phân từ diễn đạt một khả năng đã qua trong tình huống giả định.'],
    ['clauses', 'Điều kiện giả định quá khứ', 'conjugate', 'If we ___ (record) whether each visitor used the branch before, the committee would have had better evidence.', ['had recorded'], 'If + past perfect nói điều đã không xảy ra, trước kết quả giả định would have had.'],
    ['verbs', 'Bị động hoàn thành', 'rewrite', 'Start with “The figures”. “Staff have checked the figures twice.” → ___', ['The figures have been checked twice by staff', 'The figures have been checked by staff twice', 'The figures have been checked twice'], 'Hiện tại hoàn thành bị động có dạng have been + phân từ, chủ ngữ figures số nhiều.'],
    ['clauses', 'Mệnh đề rút gọn', 'context', 'The interviews ___ during the second week focused on shift workers.', ['conducted'], 'Conducted là phân từ quá khứ rút từ which were conducted.', { conducting: 'Conducting khiến interviews thực hiện hành động chủ động.', conduct: 'Conduct tạo thêm động từ chia thì trước focused mà không có từ nối.' }],
    ['clauses', 'Nhượng bộ', 'context', '___ the number of visits rose, the report does not identify how many visitors were new.', ['Although'], 'Although nối hai thông tin tương phản mà cả hai đều đúng.', { Despite: 'Despite cần cụm danh từ hoặc V-ing, không trực tiếp đi với chủ ngữ + động từ.', Unless: 'Unless tạo điều kiện phủ định, không nêu sự nhượng bộ giữa hai kết quả.' }],
    ['words', 'Countable / uncountable', 'edit', 'Correct the noun only. “We have fewer evidence than we expected” has two problems. Rewrite this phrase as “less ___ than we expected”.', ['evidence'], 'Evidence không đếm trực tiếp trong nghĩa bằng chứng chung. Dùng less evidence, không dùng fewer.'],
  ]),
  ...passage('workshop-delay', 'B2', 'An organiser writes to speakers after a workshop had to be moved from a building with a broken lift.', [
    ['verbs', 'Quá khứ hoàn thành', 'conjugate', 'By the time we heard from maintenance, several speakers ___ (already / arrive).', ['had already arrived'], 'Họ đã đến trước lúc nhận tin từ bộ phận bảo trì. Dùng past perfect.'],
    ['modals', 'Needn’t have / didn’t need to', 'fill', 'You paid for a new ticket, but the old one was valid. You ___ (need not / buy) another one.', ["needn’t have bought", "need not have bought"], 'Needn’t have bought cho biết người đó thực sự mua dù không cần.'],
    ['clauses', 'Câu tường thuật', 'rewrite', 'Report the question with if. “Can you hear me?” → “Maya asked ___.”', ['if I could hear her'], 'If mở đầu câu hỏi yes/no tường thuật. Can lùi thành could và ngôi thay đổi theo người kể.'],
    ['verbs', 'Have something done', 'fill', 'The organisers asked a contractor to fix the lift. They had the lift ___ (repair) that afternoon.', ['repaired'], 'Have + tân ngữ + phân từ quá khứ diễn đạt nhờ người khác làm việc.'],
    ['clauses', 'Mệnh đề quan hệ không xác định', 'context', 'The first speaker offered to present last, ___ let us keep the session running.', ['which'], 'Which sau dấu phẩy có thể chỉ toàn bộ hành động vừa nêu.', { what: 'What không dẫn mệnh đề quan hệ phụ chú ở đây.', that: 'That không mở mệnh đề quan hệ không xác định sau dấu phẩy.' }],
    ['dialogue', 'Cấu trúc mở đầu lời xin lỗi', 'edit', 'Correct the verb form. “I apologise for not tell you sooner.” → I apologise for not ___ you sooner.', ['telling'], 'Sau giới từ for, dùng V-ing, kể cả sau not.'],
  ]),
  ...passage('archive-caption', 'C1', 'A museum team is editing the captions for a map displayed with a modern overlay. They want to make the evidential limits explicit.', [
    ['clauses', 'Đảo ngữ phủ định', 'reorder', 'Reorder the underlined idea after Only then. “Visitors can distinguish the two layers only then.” → Only then ___.', ['can visitors distinguish the two layers'], 'Only then đầu câu khiến trợ động từ đứng trước chủ ngữ.'],
    ['clauses', 'Thức giả định', 'context', 'Use the mandative subjunctive. “The editor recommended that the map ___ a date label.”', ['carry'], 'Thức giả định yêu cầu dùng nguyên thể carry dù chủ ngữ số ít.', { carries: 'Carries là hiện tại đơn, không phải thức giả định được yêu cầu.', carried: 'Carried dùng quá khứ, không biểu đạt lời đề nghị ở đây.' }],
    ['verbs', 'Bị động với động từ tường thuật', 'fill', 'Researchers believe the survey was drawn in winter. “The survey is believed ___ (draw) in winter.”', ['to have been drawn'], 'Perfect passive infinitive đặt việc vẽ khảo sát trước nhận định hiện nay.'],
    ['words', 'Từ thay thế trong so sánh', 'context', 'The paths marked on the 1910 survey are less detailed than ___ on the later edition.', ['those'], 'Those thay cụm paths ở số nhiều để so sánh đúng hai tập đường đi.', { that: 'That thay danh từ số ít hoặc không đếm được.', this: 'This là số ít và không thay được paths.' }],
    ['clauses', 'Phân từ hoàn thành', 'rewrite', 'Use “Having”. “Because they had compared the scans, the editors noticed the missing label.” → ___', ['Having compared the scans, the editors noticed the missing label'], 'Having + phân từ thể hiện so sánh xảy ra trước khi nhận ra nhãn thiếu. Hai hành động cùng chủ thể.'],
    ['modals', 'Needn’t / mustn’t', 'context', 'The note is optional. You ___ reproduce it in the printed guide, though you may if it helps.', ['needn’t'], 'Needn’t nói không bắt buộc, phù hợp với việc có thể làm nếu thấy hữu ích.', { 'mustn’t': 'Mustn’t là cấm làm, mâu thuẫn với you may.', 'wouldn’t have': 'Wouldn’t have cần theo sau bằng phân từ, và không diễn đạt lựa chọn hiện tại.' }],
  ]),
  ...passage('field-interviews', 'C1', 'A research team is explaining why an interviewer and a supervisor disagree on how strongly to report a pattern.', [
    ['clauses', 'Điều kiện đảo ngữ', 'rewrite', 'Start with Had. “If we had interviewed night workers, we might have reached a different conclusion.” → ___', ['Had we interviewed night workers, we might have reached a different conclusion'], 'Had + chủ ngữ + phân từ thay if + past perfect trong câu giả định trang trọng.'],
    ['modals', 'Suy đoán với perfect modal', 'context', 'Which completion rules out a possibility? “Those respondents ___ taken the morning bus. The service was suspended that day.”', ['can’t have'], 'Can’t have + phân từ nói diễn tiến quá khứ được cho là không thể.', { 'might have': 'Might have giữ khả năng mở, không loại trừ.', 'should have': 'Should have diễn tả kỳ vọng hoặc nghĩa vụ trong quá khứ, không loại trừ.' }],
    ['clauses', 'Câu chẻ', 'rewrite', 'Begin with “What”. “We need a record of who declined an interview.” → ___', ['What we need is a record of who declined an interview'], 'What we need là mệnh đề danh từ, sau is đặt phần cần nhấn mạnh.'],
    ['verbs', 'Thức giả định', 'fill', 'Use the present subjunctive. “The protocol requires that each response ___ (be) checked twice.”', ['be'], 'Require that + chủ ngữ + nguyên thể là thức giả định. Bị động có dạng be checked.'],
    ['clauses', 'Liên từ nhượng bộ', 'context', '___ useful the interviews may be, they do not support a claim about every resident.', ['However'], 'However + tính từ + chủ ngữ + động từ biểu thị nhượng bộ với mức độ bất kỳ.', { Whenever: 'Whenever giới thiệu thời điểm, không dùng trước useful theo cấu trúc này.', Despite: 'Despite không thể mở đầu cấu trúc useful the interviews may be.' }],
    ['words', 'Mức độ và phạm vi phủ định', 'context', 'Choose the sentence that leaves room for some participants to agree.', ['Not all participants agreed.'], 'Not all phủ định tính toàn bộ và để ngỏ khả năng một số người đồng ý.', { 'None of the participants agreed.': 'None phủ định việc bất kỳ ai đồng ý.', 'No participant agreed.': 'No participant cũng có nghĩa không một người nào đồng ý.' }],
  ]),
];
