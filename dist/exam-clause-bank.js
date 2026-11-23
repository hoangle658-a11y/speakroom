function clauseSet(level, idPrefix, topic, cases, build) {
  return cases.map((item, index) => ({
    id: `cb-${idPrefix}-${index + 1}`,
    level,
    group: 'clauses',
    topic,
    ...build(item, index)
  }));
}

function clauseChoice(prompt, answer, distractors, explanation, index) {
  const position = index % 4;
  const options = [...distractors.slice(0, position), answer, ...distractors.slice(position)];
  return { kind: 'choice', prompt, options, answers: [answer], explanation };
}

function clauseFill(prompt, answers, explanation) {
  return { kind: 'text', prompt, answers, explanation };
}

const beginnerClauseBank = [
  ...clauseSet('beginner', 'b-coordinate', 'Bổ sung hoặc lựa chọn', [
    ['Người nói làm cả hai việc.', 'I wiped the counter ___ I washed the cups.', 'and'],
    ['Khách chỉ chọn một trong hai món.', 'Would you like soup ___ would you prefer salad?', 'or'],
    ['Cả hai việc đều xảy ra.', 'Hana fed the dog ___ she took it outside.', 'and'],
    ['Người nghe được chọn một ngày hẹn.', 'We can meet on Thursday ___ we can meet on Friday.', 'or'],
    ['Cả hai việc đều đã làm xong.', 'The mechanic changed the oil ___ she checked the tires.', 'and'],
    ['Hành khách chỉ chọn một phương tiện.', 'You can take the ferry ___ you can take the bus.', 'or'],
    ['Cả hai người đều có mặt.', 'Ben came early ___ Julia arrived before noon, too.', 'and'],
    ['Khách chọn một trong hai cách nhận đồ.', 'We can mail the order ___ you can pick it up here.', 'or'],
    ['Người nói kể hai việc làm trong buổi sáng.', 'I made coffee ___ I packed my lunch.', 'and'],
    ['Người nghe được chọn giữa hai giờ.', 'Should we leave at eight ___ should we wait until nine?', 'or']
  ], ([context, sentence, answer], index) => clauseChoice(
    `${context} ${sentence}`, answer, [answer === 'and' ? 'or' : 'and', 'because', 'but'],
    answer === 'and' ? 'And nối hai ý cùng đúng hoặc hai việc cùng xảy ra.' : 'Or giới thiệu sự lựa chọn giữa hai phương án.',
    index
  )),
  ...clauseSet('beginner', 'b-contrast', 'Mệnh đề tương phản với but', [
    ['I called twice, ___ nobody answered.', 'gọi hai lần nhưng không ai nghe máy'],
    ['We have chairs, ___ we don’t have a table.', 'có ghế nhưng thiếu bàn'],
    ['The bag is light, ___ it’s hard to carry.', 'túi nhẹ nhưng khó xách'],
    ['Olivia can swim, ___ her brother can’t.', 'Olivia biết bơi nhưng em trai cô thì không'],
    ['The hotel is close, ___ we can’t walk there in this rain.', 'khách sạn gần nhưng trời mưa nên không thể đi bộ'],
    ['I like orange juice, ___ I don’t want any right now.', 'thích nước cam nhưng lúc này không muốn uống'],
    ['The book is short, ___ the ending is hard to understand.', 'sách ngắn nhưng phần kết khó hiểu'],
    ['The kitchen is clean, ___ the living room is still messy.', 'bếp sạch nhưng phòng khách còn bừa bộn'],
    ['The bike is old, ___ it works well.', 'xe đạp cũ nhưng vẫn chạy tốt'],
    ['The desk looks small, ___ my laptop fits on it.', 'bàn trông nhỏ nhưng vẫn đặt vừa máy tính']
  ], ([sentence, contrast], index) => clauseChoice(
    `Điền từ nêu ý tương phản. ${sentence}`, 'but', ['and', 'or', 'because'],
    `But nối hai ý trái với điều ta có thể dự đoán. Ở đây, ${contrast}.`, index
  )),
  ...clauseSet('beginner', 'b-reason-result', 'Lý do và kết quả', [
    ['I closed the window ___ the street was noisy.', 'because', 'tiếng ồn ngoài phố là lý do đóng cửa sổ'],
    ['The printer was out of paper, ___ Ava added more.', 'so', 'việc thêm giấy là kết quả của việc máy in hết giấy'],
    ['We brought towels ___ we were going to the pool.', 'because', 'đi đến bể bơi là lý do mang theo khăn'],
    ['The bus was full, ___ we waited for the next one.', 'so', 'việc chờ chuyến sau là kết quả của việc xe đã đầy'],
    ['I chose the salad ___ I wanted something light.', 'because', 'muốn ăn nhẹ là lý do chọn salad'],
    ['The floor was wet, ___ I put up a sign.', 'so', 'việc đặt biển là kết quả của việc sàn bị ướt'],
    ['Mia turned on the lamp ___ the room was dark.', 'because', 'phòng tối là lý do bật đèn'],
    ['We missed the last train, ___ we called a taxi.', 'so', 'việc gọi taxi là kết quả của việc lỡ chuyến tàu cuối'],
    ['I wrote the address down ___ I didn’t want to forget it.', 'because', 'không muốn quên địa chỉ là lý do ghi lại'],
    ['The music was too loud, ___ Leo lowered the volume.', 'so', 'việc vặn nhỏ âm lượng là kết quả của việc nhạc quá to']
  ], ([sentence, answer, context]) => clauseFill(
    `Chọn because hoặc so. ${sentence}`, [answer],
    `${answer === 'because' ? 'Because dẫn lý do' : 'So dẫn kết quả'}. Trong câu, ${context}.`
  )),
  ...clauseSet('beginner', 'b-time-order', 'Thứ tự việc với before và after', [
    ['Đầu tiên kiểm tra danh sách, sau đó đặt hàng.', 'Check the list ___ you place the order.', 'before'],
    ['Đầu tiên dọn đĩa, sau đó lau bàn.', 'Wipe the table ___ you clear the plates.', 'after'],
    ['Đầu tiên sạc điện thoại, sau đó ra khỏi nhà.', 'Charge your phone ___ you leave home.', 'before'],
    ['Đầu tiên khách trả phòng, sau đó dọn phòng.', 'Clean the room ___ the guests check out.', 'after'],
    ['Đầu tiên làm nóng lò, sau đó cho bánh mì vào.', 'Heat the oven ___ you put the bread in.', 'before'],
    ['Đầu tiên điền đơn, sau đó ký tên.', 'Sign the form ___ you fill it out.', 'after'],
    ['Đầu tiên đọc hướng dẫn, sau đó bật máy.', 'Read the instructions ___ you turn on the machine.', 'before'],
    ['Đầu tiên lấy vé, sau đó đi đến cửa ra máy bay.', 'Go to the gate ___ you pick up your ticket.', 'after'],
    ['Đầu tiên rửa tay, sau đó cắt rau.', 'Wash your hands ___ you chop the vegetables.', 'before'],
    ['Đầu tiên ăn xong, sau đó yêu cầu tính tiền.', 'Ask for the check ___ you finish eating.', 'after']
  ], ([context, sentence, answer], index) => clauseChoice(
    `${context} ${sentence}`, answer, [answer === 'before' ? 'after' : 'before', 'because', 'and'],
    answer === 'before' ? 'Before đứng trước việc xảy ra sau, tương đương “trước khi”.' : 'After đứng trước việc xảy ra trước, tương đương “sau khi”.',
    index
  )),
  ...clauseSet('beginner', 'b-time-when-while', 'Mệnh đề thời gian với when và while', [
    ['Điền từ có nghĩa “khi”.', 'Put your coat on ___ you go outside.', 'when'],
    ['Điền từ có nghĩa “trong lúc”.', 'I listened to a podcast ___ I folded the laundry.', 'while'],
    ['Điền từ có nghĩa “khi”.', 'Call the front desk ___ you need help.', 'when'],
    ['Điền từ có nghĩa “trong lúc”.', 'Sam drew pictures ___ his sister did her homework.', 'while'],
    ['Điền từ có nghĩa “khi”.', 'Wave to me ___ you see me.', 'when'],
    ['Điền từ có nghĩa “trong lúc”.', 'I watched the bags ___ my friend bought tickets.', 'while'],
    ['Điền từ có nghĩa “khi”.', 'Tell me ___ the bell rings.', 'when'],
    ['Điền từ có nghĩa “trong lúc”.', 'We talked ___ we waited for the elevator.', 'while'],
    ['Điền từ có nghĩa “khi”.', 'Put the milk away ___ you finish your breakfast.', 'when'],
    ['Điền từ có nghĩa “trong lúc”.', 'Nina looked at the map ___ Alex drove.', 'while']
  ], ([context, sentence, answer]) => clauseFill(
    `Chọn when hoặc while. ${context} ${sentence}`, answer === 'while' ? ['while', 'when'] : ['when'],
    answer === 'when' ? 'When nghĩa là “khi”. Mệnh đề sau when cho biết thời điểm cần làm việc chính.' : 'While nhấn rõ hai hành động diễn ra cùng lúc. When cũng có thể dẫn mệnh đề chỉ thời gian trong câu này.'
  )),
  ...clauseSet('beginner', 'b-complete-main', 'Chủ ngữ và động từ trong câu kể', [
    ['The dog', 'sits', 'by the door'],
    ['Kayla', 'works', 'at the bakery'],
    ['Our train', 'leaves', 'at noon'],
    ['The baby', 'sleeps', 'in the next room'],
    ['The bus driver', 'waits', 'by the gate'],
    ['Dan', 'eats', 'lunch outside'],
    ['My sister', 'studies', 'at the library'],
    ['The café', 'opens', 'at seven'],
    ['Mr. Chen', 'lives', 'across the street'],
    ['The cat', 'drinks', 'water from a bowl']
  ], ([subject, verb, ending], index) => clauseChoice(
    `Chọn câu kể đầy đủ chủ ngữ và động từ chính để dùng độc lập. Nội dung nói về “${subject}”.`,
    `${subject} ${verb} ${ending}.`,
    [`${subject} ${ending}.`, `And ${subject} ${ending}.`, `Because ${subject.replace(/^(The|Our|My) /, word => word.toLowerCase())} ${verb} ${ending}.`],
    `${subject} là chủ ngữ và ${verb} là động từ chính. Cụm bắt đầu bằng because cần thêm mệnh đề chính để hoàn thành ý.`,
    index
  ))
];
const intermediateClauseBank = (() => {
  const questions = [];
  const add = (topic, prompt, answers, explanation, options) => {
    questions.push({
      id: 'cb-i-' + String(questions.length + 1).padStart(2, '0'),
      level: 'intermediate',
      group: 'clauses',
      topic,
      kind: options ? 'choice' : 'text',
      prompt,
      ...(options ? { options } : {}),
      answers,
      explanation,
    });
  };

  const relativeOptions = ['who', 'whose', 'where', 'which'];
  const relativeReasons = {
    who: 'Who thay cho người và làm chủ ngữ của hành động ngay sau chỗ trống.',
    whose: 'Whose đứng trước danh từ để cho biết danh từ đó thuộc về người được nhắc đến.',
    where: 'Where nối một địa điểm với mệnh đề nêu sự việc xảy ra ở địa điểm ấy.',
    which: 'Which chỉ vật và làm chủ ngữ của mệnh đề bổ sung giữa hai dấu phẩy.',
  };
  for (const [prompt, answer] of [
    ['The mechanic ___ fixed my bike used to work with my sister.', 'who'],
    ['The inn ___ we stayed last winter has reopened.', 'where'],
    ['I called the neighbor ___ dog was barking by the gate.', 'whose'],
    ['The ferry, ___ leaves at six, has room for two more cars.', 'which'],
    ['The nurse ___ showed me to the exam room was very friendly.', 'who'],
    ['I joined a gym ___ I can work out before my shift.', 'where'],
    ['The guitarist ___ strings broke finished the show with a borrowed guitar.', 'whose'],
    ['These gloves, ___ come in three sizes, are machine washable.', 'which'],
    ['The chef ___ developed this recipe grew up in New Orleans.', 'who'],
    ['We passed the soccer field ___ our kids practice on Mondays.', 'where'],
  ]) {
    add('Từ nối trong mệnh đề quan hệ', prompt, [answer], relativeReasons[answer], relativeOptions);
  }

  for (const [stem, parts, answer, subject, verb] of [
    ['Do you know', 'has arrived / whether / the delivery', 'whether the delivery has arrived', 'the delivery', 'has arrived'],
    ['I wonder', 'charges / how much / the repair shop', 'how much the repair shop charges', 'the repair shop', 'charges'],
    ['Could you tell me', 'ends / when / the parking restriction', 'when the parking restriction ends', 'the parking restriction', 'ends'],
    ['Can you find out', 'the two hiking trails / where / meet', 'where the two hiking trails meet', 'the two hiking trails', 'meet'],
    ['I’m not sure', 'has / any window seats left / the flight / whether', 'whether the flight has any window seats left', 'the flight', 'has'],
    ['Please explain', 'the sauce / why / turned bitter', 'why the sauce turned bitter', 'the sauce', 'turned bitter'],
    ['Could you check', 'still takes cash / the ticket machine / whether', 'whether the ticket machine still takes cash', 'the ticket machine', 'still takes cash'],
    ['I’d like to know', 'the community pool / how often / opens', 'how often the community pool opens', 'the community pool', 'opens'],
    ['Tell me', 'your family / where / last summer / went', 'where your family went last summer', 'your family', 'went'],
    ['We need to figure out', 'keeps turning off / the coffee maker / why', 'why the coffee maker keeps turning off', 'the coffee maker', 'keeps turning off'],
  ]) {
    add(
      'Trật tự từ trong câu hỏi lồng',
      'Dùng mỗi cụm một lần để điền vào chỗ trống. Các cụm gồm ' + parts + '. ' + stem + ' ___' + (/^(Do|Could|Can)\b/.test(stem) ? '?' : '.'),
      [answer],
      'Trong câu hỏi lồng, cụm mở đầu đứng trước chủ ngữ ' + subject + '. Động từ ' + verb + ' theo sau chủ ngữ.',
    );
  }

  for (const [condition, outcome, gloss] of [
    ['we water these seedlings regularly', 'they won’t survive the summer', 'không tưới cây con thường xuyên'],
    ['you attach a receipt', 'you won’t get a refund', 'không đính kèm biên lai'],
    ['the café adds more tables', 'we won’t be able to sit together', 'quán cà phê không kê thêm bàn'],
    ['we leave before sunrise', 'we’ll miss the first ferry', 'không khởi hành trước lúc mặt trời mọc'],
    ['the technician replaces the battery', 'the sensor will keep failing', 'kỹ thuật viên không thay pin'],
    ['the weather improves', 'the roof repair will have to wait', 'thời tiết không khá lên'],
    ['you ask for a printed copy', 'you’ll only receive an email', 'không yêu cầu bản in'],
    ['I hear from the clinic today', 'I’ll call again tomorrow', 'hôm nay không nhận được tin từ phòng khám'],
    ['the musicians take a break', 'they’ll be too tired to finish rehearsal', 'các nhạc công không nghỉ một lát'],
    ['we bring reusable bags', 'the store will charge us for bags', 'không mang theo túi tái sử dụng'],
  ]) {
    const answer = 'Unless';
    add(
      'Mệnh đề điều kiện với unless',
      'Chọn từ diễn tả điều kiện ngoại lệ. ___ ' + condition + ', ' + outcome + '.',
      [answer],
      'Unless mở đầu điều kiện có nghĩa “nếu không”. Ở đây, điều được nói đến là ' + gloss + '.',
      ['While', 'Unless', 'Although', 'Because'],
    );
  }

  const timeOptions = ['until', 'once', 'while', 'by the time'];
  const timeReasons = {
    until: 'Until đánh dấu mốc kết thúc của việc đang tiếp diễn.',
    once: 'Once cho biết việc ở mệnh đề chính có thể bắt đầu sau khi việc kia đã xảy ra.',
    while: 'While nối hai việc diễn ra cùng lúc.',
    'by the time': 'By the time chỉ mốc mà đến lúc đó việc trong mệnh đề chính đã hoàn tất hoặc đã xảy ra.',
  };
  for (const [prompt, answer, cue] of [
    ['Keep the leftovers in the fridge ___ you’re ready to eat them.', 'until', 'Diễn tả giới hạn “cho đến khi”.'],
    ['You can enter the lab ___ the supervisor has checked your ID.', 'once', 'Chỉ vào phòng sau khi việc kiểm tra đã xong.'],
    ['The students took notes ___ the guest speaker was describing the experiment.', 'while', 'Hai hoạt động diễn ra đồng thời.'],
    ['Most visitors had left ___ the lights came back on.', 'by the time', 'Hầu hết khách đã rời đi tính đến lúc đèn bật lại.'],
    ['We waited under the awning ___ the heavy rain stopped.', 'until', 'Việc chờ kéo dài đến lúc mưa tạnh.'],
    ['You’ll be able to edit the document ___ you’ve accepted the invitation.', 'once', 'Chấp nhận lời mời xong thì mới chỉnh sửa được.'],
    ['My brother chopped the vegetables ___ I was making the sauce.', 'while', 'Hai người làm việc cùng lúc.'],
    ['The roads will have iced over ___ the plows get here.', 'by the time', 'Đường sẽ đóng băng trước lúc xe dọn tuyết đến.'],
    ['Stay on the line ___ an agent answers.', 'until', 'Giữ máy đến khi nhân viên trả lời.'],
    ['I dropped off a package ___ I was waiting for my prescription.', 'while', 'Việc gửi gói hàng diễn ra trong lúc chờ lấy thuốc.'],
  ]) {
    add('Mệnh đề thời gian', cue + ' ' + prompt, [answer], timeReasons[answer], timeOptions);
  }

  for (const [stem, clause, answer] of [
    ['The team confirmed', 'the new entrance was wheelchair accessible', 'that'],
    ['The coach hasn’t decided', 'both goalkeepers will play', 'whether'],
    ['We discovered', 'our passports were still in the hotel safe', 'that'],
    ['The owners are debating', 'the bakery should open on Mondays', 'whether'],
    ['Maya pointed out', 'the online map still showed the old bus routes', 'that'],
    ['I’m wondering', 'the farmers market accepts credit cards', 'whether'],
    ['The teacher explained', 'the quiz would be open-book', 'that'],
    ['We need to determine', 'the broken pane can be repaired', 'whether'],
    ['The dentist mentioned', 'the appointment should take about half an hour', 'that'],
    ['We’re trying to figure out', 'the hammock will fit on our porch', 'whether'],
  ]) {
    const isStatement = answer === 'that';
    const prompt = (isStatement ? 'Điền từ để dẫn một nội dung được khẳng định. ' : 'Điền từ để dẫn một điều chưa biết có hay không. ')
      + 'Chọn that hoặc whether. ' + stem + ' ___ ' + clause + '.';
    const explanation = isStatement
      ? 'That dẫn mệnh đề nêu nội dung đã được xác nhận, phát hiện hoặc thông báo.'
      : 'Whether dẫn câu hỏi lồng có nghĩa “liệu … hay không”, với trật tự chủ ngữ rồi đến động từ.';
    add('Mệnh đề bổ ngữ với that và whether', prompt, [answer], explanation);
  }

  for (const [clause, fragment, main] of [
    ['the auditorium was small', 'the small auditorium', 'the band sounded great'],
    ['the tires were worn', 'the worn tires', 'the truck made it to the garage'],
    ['the instructions were unclear', 'the unclear instructions', 'we managed to build the shelf'],
    ['the recipe took two hours', 'the long cooking time', 'I’d make the dish again'],
    ['the river was high', 'the high water', 'the crew finished repairing the dock'],
    ['the hotel was fully booked', 'the lack of vacancies', 'the receptionist helped us find a room nearby'],
    ['the lights were dim', 'the dim lighting', 'we could still read the exhibit labels'],
    ['the speakers had different opinions', 'their different opinions', 'they found one proposal they both supported'],
    ['the market was crowded', 'the crowd', 'we managed to find the stall selling fresh peaches'],
    ['the sewing machine was old', 'the age of the sewing machine', 'it worked just fine'],
  ]) {
    const options = [
      'Although ' + clause,
      'Despite ' + clause,
      'Even though ' + fragment,
      'In spite of ' + clause,
    ];
    const answer = options[0];
    const offset = questions.length % options.length;
    add(
      'Mệnh đề nhượng bộ và cụm giới từ',
      '___, ' + main + '.',
      [answer],
      'Although dẫn một mệnh đề có chủ ngữ và động từ. Even though cũng cần mệnh đề, còn despite và in spite of thường theo sau bằng cụm danh từ hoặc V-ing.',
      [...options.slice(offset), ...options.slice(0, offset)],
    );
  }

  return questions;
})();
const advancedClauseBank = [
  ...clauseSet('advanced', 'a-negative-inversion', 'Đảo ngữ phủ định và giới hạn', [
    ['Only after the courier left', 'did we notice', 'we noticed', 'did we noticed', 'we did notice', 'that the box was damaged.'],
    ['Never before', 'had I seen', 'I had seen', 'had I saw', 'I had saw', 'so many empty desks at once.'],
    ['Under no circumstances', 'should you share', 'you should share', 'should you shares', 'you share should', 'your access code.'],
    ['Not until the bill arrived', 'did Lena realize', 'Lena realized', 'did Lena realized', 'Lena did realize', 'how much the repairs had cost.'],
    ['Rarely', 'does Omar arrive', 'Omar arrives', 'does Omar arrives', 'Omar does arrives', 'late for a client meeting.'],
    ['Only then', 'did the staff discover', 'the staff discovered', 'did the staff discovered', 'the staff did discover', 'that two guests had the same room number.'],
    ['At no point', 'was the entrance blocked', 'the entrance was blocked', 'did the entrance blocked', 'was blocked the entrance', 'during the drill.'],
    ['Little', 'did Maya know', 'Maya knew', 'did Maya knew', 'Maya did know', 'that her test result had already arrived.'],
    ['On no account', 'may visitors enter', 'visitors may enter', 'may visitors enters', 'visitors enter may', 'the storage area.'],
    ['Not once', 'has the printer failed', 'the printer has failed', 'has the printer fail', 'has failed the printer', 'since it was repaired.']
  ], ([lead, answer, a, b, c, ending], index) => clauseChoice(
    `${lead} ___ ${ending}`, answer, [a, b, c],
    `Khi ${lead} đứng ở vị trí nhấn mạnh đầu câu, đưa trợ động từ lên trước chủ ngữ. Cụm điền đúng là ${answer}.`,
    index
  )),
  ...clauseSet('advanced', 'a-cleft-focus', 'Nhấn mạnh thông tin trong câu chẻ', [
    ['It was Priya who approved the schedule yesterday.', 'Priya', 'the schedule', 'yesterday', 'approved', 'người đã phê duyệt lịch'],
    ['It was the emergency exit that the inspector checked before lunch.', 'the emergency exit', 'the inspector', 'before lunch', 'checked', 'đối tượng mà thanh tra đã kiểm tra'],
    ['It was after midnight that the lights came back on.', 'after midnight', 'the lights', 'back on', 'came', 'thời điểm có điện trở lại'],
    ['It was in the west wing that we found the missing chairs.', 'in the west wing', 'the missing chairs', 'we', 'found', 'nơi chúng tôi tìm thấy ghế'],
    ['It was my assistant who sent the revised contract to the client.', 'my assistant', 'the revised contract', 'the client', 'sent', 'người đã gửi hợp đồng'],
    ['It was the delivery fee that surprised me most about the invoice.', 'the delivery fee', 'the invoice', 'me', 'most', 'khoản phí gây bất ngờ'],
    ['It was on the final day that we collected the survey results.', 'on the final day', 'the survey results', 'we', 'collected', 'ngày chúng tôi thu kết quả khảo sát'],
    ['It was outside the bakery that I last saw the missing dog.', 'outside the bakery', 'the missing dog', 'I', 'last', 'vị trí người nói nhìn thấy chú chó lần cuối'],
    ['It was a broken valve that caused the leak upstairs.', 'a broken valve', 'the leak', 'upstairs', 'caused', 'nguyên nhân gây rò rỉ'],
    ['It was because of the road closure that we changed our route.', 'because of the road closure', 'our route', 'we', 'changed', 'lý do đổi đường']
  ], ([sentence, answer, a, b, c, focus], index) => clauseChoice(
    `Cụm nào được nhấn mạnh trong câu chẻ sau? “${sentence}”`, answer, [a, b, c],
    `Câu chẻ đặt ${answer} sau It was để nhấn mạnh ${focus}.`, index
  )),
  ...clauseSet('advanced', 'a-reduced-relative', 'Mệnh đề quan hệ rút gọn', [
    ['The guests', 'who are waiting by the lobby door', 'waiting by the lobby door', 'will be served first', 'chủ động', 'bỏ who are và giữ waiting'],
    ['The brochures', 'that were printed last week', 'printed last week', 'are already out of date', 'bị động', 'bỏ that were và giữ printed'],
    ['Anyone', 'who needs a parking pass', 'needing a parking pass', 'should check in at the front desk', 'chủ động', 'dùng needing thay cho who needs'],
    ['The equipment', 'that is stored upstairs', 'stored upstairs', 'must be inspected tomorrow', 'bị động', 'bỏ that is và giữ stored'],
    ['Passengers', 'who are traveling with infants', ['traveling with infants', 'travelling with infants'], 'may board now', 'chủ động', 'bỏ who are và giữ traveling (Anh–Mỹ) hoặc travelling (Anh–Anh)'],
    ['The samples', 'that were collected before sunrise', 'collected before sunrise', 'are in the refrigerator', 'bị động', 'bỏ that were và giữ collected'],
    ['Students', 'who are preparing for the debate', 'preparing for the debate', 'can use the library after school', 'chủ động', 'bỏ who are và giữ preparing'],
    ['The room', 'that was reserved for the workshop', 'reserved for the workshop', 'has a projector', 'bị động', 'bỏ that was và giữ reserved'],
    ['Anyone', 'who wants a copy of the report', 'wanting a copy of the report', 'can email our office', 'chủ động', 'dùng wanting thay cho who wants'],
    ['The packages', 'that were delivered this morning', 'delivered this morning', 'belong to the finance team', 'bị động', 'bỏ that were và giữ delivered']
  ], ([subject, full, short, ending, voice, note]) => clauseFill(
    `Viết phần mệnh đề quan hệ rút gọn ${voice} từ cụm trong ngoặc. ${subject} ___ ${ending}. (${full})`,
    Array.isArray(short) ? short : [short], `Đây là mệnh đề quan hệ ${voice}. Hãy ${note}.`
  )),
  ...clauseSet('advanced', 'a-conditional-inversion', 'Đảo ngữ trong câu điều kiện', [
    ['If we had read', 'Had we read', 'Were we to read', 'Did we read', 'Should we read', 'the label, we would have stored the medicine differently.'],
    ['If the train should be delayed', 'Should the train be delayed', 'Had the train been delayed', 'Were the train delayed yesterday', 'Did the train delay', ', we’ll take a taxi instead.'],
    ['If the contract were to expire', 'Were the contract to expire', 'Had the contract expired', 'Should the contract had expired', 'Did the contract expire', ' tomorrow, we would lose access to the office.'],
    ['If she had known', 'Had she known', 'Did she know', 'Were she to know', 'Should she know', 'the museum was closing, she would have taken an earlier bus.'],
    ['If you should find', 'Should you find', 'Did you find', 'Had you found', 'Do you find', 'an error on the form, please let us know.'],
    ['If I were in charge', 'Were I in charge', 'Had I been in charge', 'Was I in charge earlier', 'Did I charge', ', I would move the meeting to Tuesday.'],
    ['If they had left', 'Had they left', 'Were they to leave', 'Did they leave', 'Should they leave', 'a little sooner, they could have caught the last train.'],
    ['If any questions should arise', 'Should any questions arise', 'Had any questions arisen', 'Did any questions arise', 'Were any questions arisen', ', call the project lead.'],
    ['If a staff member were to lose', 'Were a staff member to lose', 'Had a staff member lost', 'Did a staff member lose', 'Were a staff member lost', 'the key, we would need to replace the lock.'],
    ['If he had packed', 'Had he packed', 'Were he to pack', 'Should he pack', 'Did he pack', 'a charger, he could have worked on the train.']
  ], ([ordinary, answer, a, b, c, rest], index) => clauseChoice(
    `Chọn dạng đảo ngữ giữ nguyên nghĩa của cụm “${ordinary}”. ___${rest.startsWith(',') ? '' : ' '}${rest.trimStart()}`,
    answer, [a, b, c],
    `Bỏ if rồi đưa ${answer.split(' ')[0].toLowerCase()} lên trước chủ ngữ. Cụm tương đương là ${answer}.`, index
  )),
  ...clauseSet('advanced', 'a-concessive-wh', 'Mệnh đề nhượng bộ với no matter', [
    ['Dù hội trường có ồn đến đâu, cô ấy vẫn giữ bình tĩnh.', 'noisy', 'the hall got', 'she stayed calm.'],
    ['Dù lịch giao hàng thay đổi bao nhiêu lần, họ vẫn có thể xoay xở.', 'many times', 'the delivery schedule changes', 'they can manage.'],
    ['Dù mình giải thích cẩn thận đến đâu, khách vẫn không hiểu.', 'carefully', 'I explained it', 'the guest didn’t understand.'],
    ['Dù chúng ta bắt đầu sớm đến đâu, đường vẫn luôn đông.', 'early', 'we start', 'the roads are always busy.'],
    ['Dù sếp có đi xa đến đâu, cô ấy vẫn gọi về mỗi ngày.', 'far', 'the manager travels', 'she calls every day.'],
    ['Dù họ gửi thêm bao nhiêu lời nhắc, cuộc họp vẫn chẳng đông lên.', 'many reminders', 'they send', 'attendance doesn’t improve.'],
    ['Dù vé có rẻ đến đâu, họ vẫn không muốn đi.', 'cheap', 'the tickets are', 'they don’t want to go.'],
    ['Dù báo cáo có ngắn đến đâu, tôi vẫn đọc hai lần.', 'short', 'the report is', 'I read it twice.'],
    ['Dù nhóm có luyện tập thường xuyên đến đâu, họ vẫn hỏi xin góp ý.', 'often', 'the team practices', 'they still ask for feedback.'],
    ['Dù bài hướng dẫn rõ đến đâu, người mới vẫn có thể có câu hỏi.', 'clear', 'the tutorial is', 'beginners may still have questions.']
  ], ([meaning, degree, clause, result]) => clauseFill(
    `${meaning} Hoàn thành phần sau “No matter how”, dùng các từ trong ngoặc. No matter how ___, ${result} (${degree} / ${clause})`,
    [`${degree} ${clause}`], `Sau no matter how, đưa phần chỉ mức độ hoặc số lượng lên trước mệnh đề. Giữ trật tự chủ ngữ rồi đến động từ trong ${clause}.`
  )),
  ...clauseSet('advanced', 'a-correlative-comparison', 'So sánh tương quan giữa hai mệnh đề', [
    ['The more often you practice', 'the clearer', 'your pronunciation becomes', 'phát âm càng rõ'],
    ['The earlier we leave', 'the less likely', 'we are to get stuck in traffic', 'càng ít khả năng bị kẹt xe'],
    ['The more data the team collects', 'the more accurate', 'the forecast becomes', 'dự báo càng chính xác'],
    ['The less sugar you add', 'the more bitter', 'the sauce tastes', 'nước xốt càng đắng'],
    ['The stronger the wind gets', 'the harder', 'it is to hear the guide', 'càng khó nghe hướng dẫn viên'],
    ['The more tickets they sell', 'the more crowded', 'the lobby gets', 'tiền sảnh càng đông'],
    ['The longer the line gets', 'the less patient', 'the customers become', 'khách càng mất kiên nhẫn'],
    ['The fewer forms guests need to fill out', 'the faster', 'they can check in', 'khách nhận phòng càng nhanh'],
    ['The closer we get to the deadline', 'the more urgent', 'every decision feels', 'mọi quyết định càng cấp bách'],
    ['The more carefully you compare the plans', 'the easier', 'it is to choose one', 'càng dễ chọn một phương án']
  ], ([lead, answer, tail, meaning], index) => {
    const grade = answer.slice(4);
    return clauseChoice(
      `Điền cụm diễn đạt “${meaning}”. ${lead}, ___ ${tail}.`, answer,
      [grade, `a ${grade}`, `than ${grade}`],
      `Hai mệnh đề cùng dùng the + dạng so sánh hơn để nói hai thay đổi đi cùng nhau. Vế sau bắt đầu bằng ${answer}.`,
      index
    );
  })
];

export const clauseExamBank = [
  ...beginnerClauseBank,
  ...intermediateClauseBank,
  ...advancedClauseBank
];
