const addedQuestions = [];

function addQuestions(level, key, topic, explanation, rows) {
  rows.forEach(([prompt, accepted, wrong, specificExplanation], index) => {
    const answers = Array.isArray(accepted) ? accepted : [accepted];
    const question = {
      id: 'db-' + key + '-' + (index + 1),
      group: 'dialogue',
      level,
      topic,
      kind: wrong ? 'choice' : 'text',
      prompt,
      answers,
      explanation: specificExplanation ?? explanation,
    };
    if (wrong) {
      question.options = [...wrong];
      question.options.splice(index % (wrong.length + 1), 0, answers[0]);
    }
    addedQuestions.push(question);
  });
}

addQuestions('beginner', 'be', 'Câu hỏi và câu đáp với to be',
  'Đưa am, is hoặc are lên trước chủ ngữ để hỏi. Trong câu đáp ngắn, dùng lại dạng của be phù hợp với đại từ trả lời.', [
  ['___ that the bus to downtown?', 'Is', ['Are', 'Does', 'Has']],
  ['___ these seats free?', 'Are', ['Is', 'Do', 'Has']],
  ['Điền dạng đúng của be. ___ I in the right line?', 'Am'],
  ['___ your friends in town this week?', 'Are', ['Is', 'Does', 'Can']],
  ['Điền câu đáp khẳng định ngắn. “Are you here for the tour?” “Yes, ___.”', 'I am'],
  ['___ your package on the front porch?', 'Is', ['Are', 'Do', 'Have']],
  ['“Is your brother at home?” “Yes, ___.”', 'he is', ['he does', 'he are', 'he be']],
  ['Điền dạng đúng của be. “___ we late?” “No, you’re right on time.”', 'Are'],
  ['Điền câu đáp khẳng định ngắn. “Are the shops open?” “Yes, ___.”', 'they are'],
  ['Điền dạng đúng của be. ___ this your first time in Chicago?', 'Is'],
]);

addQuestions('beginner', 'do', 'Câu hỏi với do, does và did',
  'Dùng do hoặc does khi hỏi ở hiện tại đơn, did khi hỏi ở quá khứ đơn. Động từ chính đứng sau chủ ngữ ở dạng nguyên mẫu.', [
  ['___ they deliver pizza here on Sundays?', 'Do', ['Does', 'Are', 'Has']],
  ['___ your roommate work nights?', 'Does', ['Do', 'Is', 'Has']],
  ['Điền trợ động từ do ở dạng phù hợp. ___ we need a reservation for this restaurant?', 'Do'],
  ['___ you call the repair shop yesterday?', 'Did', ['Are', 'Were', 'Has']],
  ['Điền trợ động từ phù hợp. Where ___ Ana buy that jacket yesterday?', 'did'],
  ['What time ___ the bakery open its doors every morning?', 'does', ['is', 'do', 'did']],
  ['Điền dạng của use. Did you ___ my headphones this morning?', 'use'],
  ['Where ___ you usually buy vegetables?', 'do', ['does', 'are', 'has']],
  ['Điền trợ động từ phù hợp. How often ___ your bus get stuck in traffic?', 'does'],
  ['Điền dạng của close. What time does the library ___ on Friday?', 'close'],
]);

addQuestions('beginner', 'wh', 'Từ để hỏi trong hội thoại',
  'Chọn từ để hỏi dựa trên thông tin bạn cần, chẳng hạn nơi chốn, người, lý do, thời điểm, tần suất, khoảng cách, số lượng hoặc giá cả.', [
  ['“___ is my umbrella?” “By the front door.”', 'Where', ['Who', 'Why', 'When']],
  ['“___ called while I was out?” “Your sister.”', 'Who', ['Where', 'When', 'How often']],
  ['Điền từ hỏi nguyên nhân. “___ are you walking to work today?” “My bike has a flat tire.”', 'Why'],
  ['“___ is your dentist appointment?” “On Tuesday morning.”', 'When', ['Who', 'Why', 'How many']],
  ['Điền cụm từ hỏi tần suất. “___ do you make dinner at home?” “About twice a week.”', 'How often'],
  ['“___ is the post office from here?” “Only half a mile.”', 'How far', ['How old', 'How many', 'How often']],
  ['Điền cụm từ hỏi giá. “___ is that notebook?” “It’s four dollars.”', 'How much'],
  ['“___ people are coming over?” “Just two.”', 'How many', ['How far', 'How much', 'How often']],
  ['Điền cụm từ hỏi thời lượng. “___ does the movie last?” “An hour and a half.”', 'How long'],
  ['Điền từ hỏi bắt đầu bằng W để hỏi phương tiện. “___ bus goes to City Hall?” “The number 8.”', ['Which', 'What']],
]);

addQuestions('beginner', 'permission', 'Xin phép và nhờ giúp với can',
  'Dùng Can I + động từ nguyên mẫu để xin phép, hoặc Can you + động từ nguyên mẫu để nhờ người đang nói chuyện với mình.', [
  ['Bạn xin phép dùng ổ cắm. Chọn câu đúng.', 'Can I use this outlet?', ['Can I to use this outlet?', 'Can I uses this outlet?', 'Can use I this outlet?']],
  ['Bạn nhờ một người đọc tên phố giúp. Can you ___ this street name for me?', 'read', ['reads', 'reading', 'to read']],
  ['Dùng can để xin phép điền vào chỗ trống. ___ I bring my dog inside?', 'Can'],
  ['Bạn nhờ đồng nghiệp cầm cửa. Can you ___ the door for a second?', 'hold', ['to hold', 'held', 'holding']],
  ['Điền dạng của sit để xin phép. Can I ___ next to you?', 'sit'],
  ['Bạn xin phép thanh toán bằng thẻ. Chọn câu đúng.', 'Can I pay by card?', ['Can I to pay by card?', 'Can I paying by card?', 'Can I paid by card?']],
  ['Điền dạng đúng của open. Can you ___ the window a little?', 'open'],
  ['Bạn muốn hỏi xem cả nhóm có được vào chưa. Chọn câu đúng.', 'Can we go in now?', ['Can we going in now?', 'Can to go we in now?', 'Can we goes in now?']],
  ['Dùng can và đại từ chỉ người nghe để hoàn thành lời nhờ. ___ turn the music down a little?', 'Can you'],
  ['Dùng can và chủ ngữ we để xin phép. ___ leave our bags here for a minute?', 'Can we'],
]);

addQuestions('beginner', 'command', 'Câu mệnh lệnh khẳng định',
  'Lời chỉ dẫn khẳng định thường mở đầu bằng động từ nguyên mẫu. Thêm please trước hoặc sau lời chỉ dẫn để giọng lịch sự hơn.', [
  ['Bạn hướng dẫn khách quẹt thẻ. Please ___ your card here.', 'tap', ['to tap', 'tapping', 'taps']],
  ['Chỉ đường cho bạn. ___ right at the next corner.', 'Turn', ['Turns', 'Turning', 'To turn']],
  ['Điền dạng của wait trong lời nhắc. Please ___ outside until I call your name.', 'wait'],
  ['Bạn chỉ cách dùng máy giặt. ___ the lid before you start.', 'Close', ['Closes', 'Closing', 'To close']],
  ['Điền dạng của sign. Please ___ your name at the bottom.', 'sign'],
  ['Bạn dặn người giao hàng để gói đồ ở hiên. ___ the box by the front door, please.', 'Leave', ['Leaving', 'Left', 'Leaves']],
  ['Điền dạng của check trong lời hướng dẫn. ___ the address before you leave.', 'Check'],
  ['Bạn chỉ khách cách lấy số thứ tự. ___ a ticket and have a seat.', 'Take', ['Takes', 'Took', 'Taking']],
  ['Điền dạng của follow trong lời chỉ đường. Please ___ me to your table.', 'follow'],
  ['Điền dạng của choose trong hướng dẫn. ___ a password with at least eight characters.', 'Choose'],
]);

addQuestions('beginner', 'dont', 'Câu mệnh lệnh phủ định',
  'Dùng don’t hoặc do not trước động từ nguyên mẫu. Never cũng có thể mở đầu lời cấm mạnh hoặc lời dặn luôn phải tránh.', [
  ['Biển báo nhắc khách đừng chạm vào hiện vật. ___ touch the glass.', 'Do not', ['No are', 'Are not', 'Does not']],
  ['Bạn dặn bạn mình đừng quên vé. Don’t ___ your ticket.', 'forget', ['to forget', 'forgetting', 'forgot']],
  ['Điền dạng phủ định của do vào lời cảnh báo. ___ leave your phone on the table.', ["Don't", 'Do not']],
  ['Bạn dặn trẻ đừng chạy trong sảnh. Don’t ___ in the lobby.', 'run', ['running', 'runs', 'to run']],
  ['Điền dạng của feed trong biển báo. Do not ___ the birds.', 'feed'],
  ['Bạn cảnh báo không bao giờ chia sẻ mật khẩu. Never ___ your password with anyone.', 'share', ['shares', 'sharing', 'to share']],
  ['Điền dạng phủ định của do. Please ___ open the door while the bus is moving.', ["don't", 'do not']],
  ['Bạn nhắc khách tránh để ly gần máy tính. Don’t ___ your glass next to the keyboard.', 'put', ['puts', 'putting', 'to put']],
  ['Điền dạng của park. Do not ___ here between 8 a.m. and 4 p.m.', 'park'],
  ['Điền động từ start ở dạng dùng trong lời dặn. Don’t ___ the engine yet.', 'start'],
]);

addQuestions('intermediate', 'indirect-wh', 'Câu hỏi gián tiếp có từ để hỏi',
  'Giữ từ để hỏi ở đầu mệnh đề phụ, rồi dùng trật tự chủ ngữ + động từ. Bỏ do/does/did nếu chúng chỉ dùng để đặt câu hỏi trực tiếp.', [
  ['Bạn hỏi “Where is the ticket office?” lịch sự hơn. Could you tell me ___?', 'where the ticket office is', ['where is the ticket office', 'where does the ticket office be', 'where the ticket office']],
  ['Chuyển “When does boarding begin?” thành câu hỏi gián tiếp. Do you know ___?', 'when boarding begins', ['when does boarding begin', 'when boarding begin', 'when begins boarding']],
  ['Chuyển “How much does the pass cost?” thành câu hỏi gián tiếp. Can you tell me how much ___?', 'the pass costs'],
  ['“Which floor is the gym on?” → I’m not sure ___.', 'which floor the gym is on', ['which floor is the gym on', 'which gym the floor is on', 'which floor does the gym be on']],
  ['Chuyển “Where did I leave my keys?” thành câu hỏi gián tiếp. I can’t remember where ___.', 'I left my keys'],
  ['“Why is the train late?” → Do you know ___?', 'why the train is late', ['why is the train late', 'why does the train be late', 'why the train late']],
  ['Chuyển “When will the results come out?” thành câu hỏi gián tiếp. Do you know when ___?', 'the results will come out'],
  ['“What time does the café close?” → Any idea ___?', 'what time the café closes', ['what time does the café close', 'what time closes the café', 'what time the café close']],
  ['Chuyển “How long is the tour?” thành câu hỏi gián tiếp. Could you tell me how long ___?', 'the tour is'],
  ['Chuyển “Why did the alarm go off?” thành câu hỏi gián tiếp. Does anybody know why ___?', 'the alarm went off'],
]);

addQuestions('intermediate', 'indirect-if', 'Câu hỏi gián tiếp dùng if và whether',
  'Dùng if hoặc whether để dẫn câu hỏi có/không trong mệnh đề phụ. Sau đó giữ thứ tự chủ ngữ trước động từ.', [
  ['“Is the pool open?” → Could you check ___?', 'whether the pool is open', ['whether is the pool open', 'is the pool open', 'that is the pool open']],
  ['“Can I leave my suitcase here?” → I’d like to know ___.', 'if I can leave my suitcase here', ['if can I leave my suitcase here', 'if leave I can my suitcase here', 'that can I leave my suitcase here']],
  ['Điền từ nối câu hỏi có/không. I’m not sure ___ they take cash here.', ['if', 'whether']],
  ['“Does this train stop at Quincy?” → Can you tell me ___?', 'whether this train stops at Quincy', ['whether does this train stop at Quincy', 'that does this train stop at Quincy', 'whether stops this train at Quincy']],
  ['Chuyển “Is this charger yours?” sau Do you know. Do you know ___?', ['if this charger is yours', 'whether this charger is yours']],
  ['“Will it rain tonight?” → Let’s check ___ before we book the outdoor table.', 'if it will rain tonight', ['if will it rain tonight', 'that will it rain tonight', 'if it rain will tonight']],
  ['Dùng whether để nối “Does room service end at ten?” I’m trying to find out ___.', 'whether room service ends at ten'],
  ['“Are those seats reserved?” → Could you find out ___?', 'if those seats are reserved', ['if are those seats reserved', 'that those seats are reserved', 'if do those seats reserved']],
  ['Điền từ nối. Could you check ___ we have enough chairs?', ['if', 'whether']],
  ['Dùng if để nối “Can we pick it up tomorrow?” We need to know ___.', 'if we can pick it up tomorrow'],
]);

addQuestions('intermediate', 'mind', 'Nhờ và xin phép với mind',
  'Dùng Would you mind + V-ing khi nhờ người nghe làm việc gì. Nếu xin phép tự làm, dùng Would you mind if I + quá khứ đơn.', [
  ['Bạn nhờ bạn cùng tàu đổi chỗ. Would you mind ___ seats with me?', 'switching', ['switch', 'to switch', 'switched']],
  ['Bạn muốn tự mở cửa sổ. Would you mind if I ___ the window?', 'opened', ['opening', 'to open', 'opens']],
  ['Điền dạng của repeat. Would you mind ___ the last number?', 'repeating'],
  ['Bạn nhờ người khác không chặn cửa. Would you mind ___ the doorway?', 'not blocking', ['not block', 'not to block', 'don’t blocking']],
  ['Điền dạng quá khứ của move trong lời xin phép. Would you mind if I ___ my bag over here?', 'moved'],
  ['Bạn nhờ nhân viên in thêm một bản. Would you mind ___ me another copy?', 'printing', ['print', 'to print', 'printed']],
  ['Điền dạng của lower. Would you mind ___ the volume during the call?', 'lowering'],
  ['Bạn muốn tự chụp ảnh. Would you mind if I ___ a photo of the menu?', 'took', ['takes', 'taking', 'to take']],
  ['Điền dạng của hold. Would you mind ___ my coat for a moment?', 'holding'],
  ['Điền dạng của check. Would you mind ___ whether the room is ready?', 'checking'],
]);

addQuestions('intermediate', 'regular-tags', 'Câu hỏi đuôi thông dụng',
  'Giữ trợ động từ hoặc động từ to be của mệnh đề chính. Thường dùng đuôi phủ định sau mệnh đề khẳng định và đuôi khẳng định sau mệnh đề phủ định.', [
  ['You’re taking the early flight, ___?', 'aren’t you', ['don’t you', 'isn’t it', 'didn’t you']],
  ['Your sister doesn’t drive, ___?', 'does she', ['doesn’t she', 'is she', 'do you']],
  ['Thêm câu hỏi đuôi phủ định dạng rút gọn. They can make a copy for us, ___?', "can't they"],
  ['It didn’t take that long, ___?', 'did it', ['does it', 'didn’t it', 'was it']],
  ['Thêm câu hỏi đuôi phủ định dạng rút gọn. We have met before, ___?', "haven't we"],
  ['You’ll be there by ten, ___?', 'won’t you', ['wouldn’t you', 'don’t you', 'aren’t you']],
  ['Thêm câu hỏi đuôi khẳng định. Your phone isn’t charging, ___?', 'is it'],
  ['The store closes at six, ___?', 'doesn’t it', ['isn’t it', 'don’t it', 'didn’t it']],
  ['Thêm câu hỏi đuôi khẳng định. They weren’t waiting outside, ___?', 'were they'],
  ['Thêm đuôi phủ định dạng rút gọn. Dùng they khi chưa biết giới tính người lái xe. The driver called you, ___?', "didn't they"],
]);

addQuestions('intermediate', 'reported', 'Tường thuật câu hỏi thường gặp',
  'Sau ask, giữ từ hỏi hoặc thêm if/whether cho câu hỏi có/không. Dùng trật tự chủ ngữ + động từ và đổi đại từ theo người kể.', [
  ['Lee hỏi bạn “Where do you live?” Chọn câu kể với thì quá khứ.', 'Lee asked where I lived.', ['Lee asked where did I live.', 'Lee asked where I did lived.', 'Lee asked where lived I.']],
  ['Bạn kể lại câu hỏi “Are you busy?” và lùi thì. She asked ___ busy.', 'if I was', ['if was I', 'was I', 'if I were been']],
  ['Bạn kể lại “What do you want to drink?” và lùi thì. He asked me what I ___ to drink.', 'wanted'],
  ['Lễ tân hỏi bạn “Can you spell your name?” Chọn câu kể có could.', 'The clerk asked if I could spell my name.', ['The clerk asked if could I spell my name.', 'The clerk asked could I spell my name.', 'The clerk asked if I spell could my name.']],
  ['Chuyển “Are the children asleep?” sang câu kể với whether và lùi thì. Nana wanted to know ___.', 'whether the children were asleep'],
  ['Chọn câu tường thuật “Where is the entrance?” có lùi thì.', 'He asked where the entrance was.', ['He asked where was the entrance.', 'He asked where did the entrance was.', 'He asked where the entrance been.']],
  ['Sếp hỏi “When can you start?” Hãy lùi can thành could. She asked when I ___ start.', 'could'],
  ['Bạn nhận câu hỏi “Do you know the passcode?” Chọn câu kể đã lùi thì.', 'He asked if I knew the passcode.', ['He asked if did I know the passcode.', 'He asked if knew I the passcode.', 'He asked if I did knew the passcode.']],
  ['Tường thuật “Why are you upset?” ở quá khứ. My friend asked why I ___ upset.', 'was'],
  ['Tường thuật “How many people are coming?” và lùi thì. They asked how many people ___ coming.', 'were'],
]);

addQuestions('intermediate', 'reported-requests', 'Tường thuật lời nhờ và đề xuất',
  'Dùng ask/tell + người nhận + to-infinitive khi tường thuật lời nhờ hoặc lời dặn. Sau suggest có thể dùng V-ing để nêu một đề xuất.', [
  ['Chọn câu tường thuật “Please take a seat.”', 'She asked me to take a seat.', ['She asked me taking a seat.', 'She asked me take a seat.', 'She asked that me to take a seat.']],
  ['Chuyển “Call me when you arrive.” My dad told me ___ him when I arrived.', 'to call', ['called', 'calling', 'call']],
  ['Chuyển “Let’s meet at eight” với suggest và dạng -ing. Mia suggested ___ at eight.', 'meeting'],
  ['Tường thuật “Please bring your ID.” They asked us ___ our IDs.', 'to bring', ['bring', 'bringing', 'to bringing']],
  ['Tường thuật “Please email a receipt.” He asked me ___ a receipt.', 'to email'],
  ['Tường thuật “Let’s try a different route” với suggest. Caleb suggested ___ a different route.', 'trying', ['to try', 'try to', 'we to try']],
  ['Tường thuật “Keep this ticket safe.” They told us ___ this ticket safe.', 'to keep'],
  ['Tường thuật “Please show us the way.” We asked her ___ us the way.', 'to show', ['to showing', 'showing', 'showed']],
  ['Tường thuật “Let’s order something spicy” với suggest và dạng -ing. I suggested ___ something spicy.', 'ordering'],
  ['Tường thuật “Please come a little earlier.” They asked us ___ a little earlier.', 'to come'],
]);

addQuestions('advanced', 'special-tags', 'Câu hỏi đuôi với chủ ngữ hoặc cấu trúc đặc biệt',
  'Các từ như nobody, nothing và hardly có nghĩa phủ định nên thường đi với đuôi khẳng định. Dùng they để nhắc lại chủ ngữ chỉ người không xác định, it cho nothing và there cho chủ ngữ giả there.', [
  ['Thêm đuôi xác nhận. No one has checked the meter yet, ___?', 'have they', ['hasn’t he', 'haven’t they', 'did they']],
  ['Thêm đuôi xác nhận. There’s been a change of plan, ___?', 'hasn’t there', ['isn’t it', 'has there', 'won’t there']],
  ['Thêm đuôi khẳng định cho mệnh đề có hardly. She hardly ever takes the elevator, ___?', 'does she'],
  ['Thêm đuôi phủ định với they. Everyone understood the instructions, ___?', 'didn’t they', ['weren’t they', 'don’t they', 'did they']],
  ['Thêm đuôi khẳng định với it. Nothing was missing when you checked, ___?', 'was it'],
  ['Trong câu hỏi đuôi thông dụng, dạng rút gọn nào đi với I am? I’m next on the list, ___?', 'aren’t I', ['amn’t I', 'isn’t I', 'don’t I'], 'Với I am, câu hỏi đuôi phủ định dạng rút gọn thông dụng là aren’t I. Dạng đầy đủ là am I not.'],
  ['Thêm đuôi thường dùng với Let’s để đề nghị cùng làm. Let’s get a second opinion, ___?', 'shall we', null, 'Dùng shall we sau Let’s để hỏi người nghe có đồng ý cùng làm hay không.'],
  ['Thêm câu hỏi đuôi để xác nhận. There weren’t any messages on the desk, ___?', 'were there', ['weren’t there', 'were they', 'did there']],
  ['Thêm đuôi phủ định dạng rút gọn với they. Someone left the back door unlocked, ___?', "didn't they"],
  ['Thêm đuôi cho mệnh đề có never. The card has never worked at this machine, ___?', 'has it'],
]);

addQuestions('advanced', 'wh-clause', 'Xác định vai trò của từ hỏi trong câu phức',
  'Xác định từ để hỏi là chủ ngữ hay tân ngữ của mệnh đề phụ. Giữ vị trí đó bỏ trống, rồi đặt trợ động từ phù hợp trong mệnh đề hỏi chính.', [
  ['Bạn hỏi đồng nghiệp ai đã ký duyệt ngân sách. Chọn câu đúng.', 'Who do you think approved the budget?', ['Who do you think did approve they the budget?', 'Who do you think did approved the budget?', 'Who do you think they approved the budget?']],
  ['Bạn hỏi đồng nghiệp họ nghĩ Ava đã chọn nhà cung cấp nào. Chọn câu đúng.', 'Which supplier do you think Ava chose?', ['Which supplier do you think Ava chose it?', 'Which supplier do you think did Ava choose?', 'Which supplier Ava do you think chose?']],
  ['Dùng who, you think và động từ modal might để hoàn thành câu hỏi ai sẽ thay mặt nhóm gọi khách hàng. ___ call the client for us?', 'Who do you think might'],
  ['Hỏi vị trí người nghe nghĩ gói hàng đã được để lại. Chọn câu đúng.', 'Where do you think they left the package?', ['Where do you think did they leave the package?', 'Where do they think you left the package it?', 'Where they left the package do you think at?']],
  ['Hoàn thành sau did theo trật tự đúng. Which train did you say ___? (we / should / take)', 'we should take'],
  ['Hỏi người mà bạn cho rằng có thể biết mật mã. Chọn câu đúng.', 'Who do you think might know the code?', ['Who might do you think know the code?', 'Who do you think they might know the code?', 'Who do you think to might know the code?']],
  ['Hoàn thành câu hỏi về đồ vật bị để quên. What do you think ___ in the taxi? (Maya / left)', 'Maya left'],
  ['Hỏi người mà đồng nghiệp nghĩ đã gọi. Chọn câu đúng.', 'Who do you think called from the front desk?', ['Who do you think did called from the front desk?', 'Who did you think did called from the front desk?', 'Who you do think called from the front desk?']],
  ['Điền cụm từ để hỏi báo cáo nào trong số này cần cập nhật. ___ these reports do you think needs an update?', 'Which of'],
  ['Giữ dạng phủ định và dùng đúng thứ tự. Which item do you think ___? (we / shouldn’t / order)', ["we shouldn't order", 'we should not order']],
]);

addQuestions('advanced', 'embedded-complex', 'Mệnh đề hỏi gián tiếp có trợ động từ hoặc phủ định',
  'Trong mệnh đề hỏi gián tiếp, đưa chủ ngữ lên trước chuỗi trợ động từ. Giữ nguyên ý nghĩa, phủ định và thể bị động của câu hỏi ban đầu.', [
  ['“Why hasn’t the hall been cleaned yet?” → Could you tell me ___?', 'why the hall hasn’t been cleaned yet', ['why hasn’t the hall been cleaned yet', 'why the hall been hasn’t cleaned yet', 'why has the hall not been clean yet']],
  ['“Why can’t the loading gate be opened?” → I’d like to know ___.', 'why the loading gate can’t be opened', ['why can’t the loading gate be opened', 'why the loading gate opened can’t be', 'why the loading gate can’t opened']],
  ['Chuyển “Where have the files been stored?” thành câu hỏi gián tiếp. Do you know where ___?', 'the files have been stored'],
  ['“When should the backups be checked?” → Can you explain ___?', 'when the backups should be checked', ['when should the backups be checked', 'when the backups be should checked', 'when should checked the backups be']],
  ['Chuyển “Why couldn’t the card be verified?” thành câu hỏi gián tiếp. They won’t say why ___.', ["the card couldn't be verified", 'the card could not be verified']],
  ['“How long have we been waiting?” → I wonder ___.', 'how long we’ve been waiting', ['how long have we been waiting', 'how long have been waiting we', 'how long we been have waiting']],
  ['Chuyển “Why weren’t we told sooner?” thành câu hỏi gián tiếp. Can you tell me why ___?', ["we weren't told sooner", 'we were not told sooner']],
  ['“Where will the packages have been delivered by noon?” → Do you know ___?', 'where the packages will have been delivered by noon', ['where will the packages have been delivered by noon', 'where the packages have will been delivered by noon', 'where the packages will have delivered been by noon']],
  ['Chuyển “How long should we have been preparing?” thành câu hỏi gián tiếp. I’m not sure how long ___.', 'we should have been preparing'],
  ['Chuyển “Why shouldn’t the doors be locked?” thành câu hỏi gián tiếp. Could you explain why ___?', ["the doors shouldn't be locked", 'the doors should not be locked']],
]);

addQuestions('advanced', 'backshift', 'Lùi thì và đổi mốc thời gian khi tường thuật',
  'Khi kể lại từ một thời điểm khác, có thể lùi thì và đổi từ chỉ thời gian theo mốc của người nói ban đầu. Ví dụ tomorrow có thể thành the next day, will thành would.', [
  ['Sáng thứ Hai cô ấy hỏi “Will you be ready tomorrow?” Thứ Tư bạn kể lại và lùi thì. She wanted to know ___ ready the next day.', 'whether I would be', ['whether would I be', 'whether I will have', 'whether I would been']],
  ['Kể lại “Have you seen the invoice?” và lùi thì. The manager asked ___ the invoice.', 'whether I had seen', ['whether had I seen', 'whether I have saw', 'whether did I see']],
  ['Tường thuật “When did you last back up the server?” Dùng quá khứ hoàn thành. They asked when I ___ up the server.', 'had last backed'],
  ['Cô ấy hỏi “Can you send it by tomorrow?” Chọn câu tường thuật có lùi thì và đổi mốc thời gian đúng.', 'She asked whether I could send it by the following day.', ['She asked whether could I send it by the following day.', 'She asked whether I could send by it the following day.', 'She asked whether I could sent it by the following day.']],
  ['Tường thuật “How long have you been working here?” và lùi thì. He asked how long I ___ working there.', 'had been'],
  ['Chọn câu tường thuật “Had the package left the warehouse before noon?”', 'She asked whether the package had left the warehouse before noon.', ['She asked whether had the package left the warehouse before noon.', 'She asked whether the package had leave the warehouse before noon.', 'She asked whether the package before noon had had leave the warehouse.']],
  ['Hôm thứ Ba anh ấy hỏi “Why didn’t you reply yesterday?” Tường thuật với the day before và lùi thì. He asked why I ___ the day before.', ["hadn't replied", 'had not replied']],
  ['Tường thuật “What were you doing at noon?” và lùi thì. She asked what I ___ at noon.', 'had been doing', ['had have been doing', 'were I been doing', 'had been do']],
  ['Sáng thứ Hai người quản lý hỏi “Who will cover the evening shift tonight?” Chiều thứ Ba bạn kể, dùng would. The manager asked who ___ the evening shift that night.', 'would cover'],
  ['Tường thuật “Why are you meeting them tomorrow?” với dạng tiếp diễn đã lùi thì. She asked why I ___ them the following day.', 'was meeting'],
]);

addQuestions('advanced', 'report-negative', 'Tường thuật lời cấm, lời khuyên và đề nghị',
  'Ask, tell, warn và advise có thể đi với người nhận + not to + động từ để tường thuật yêu cầu phủ định. Trong tiếng Anh Mỹ, recommend, suggest và insist còn có thể dẫn mệnh đề that dùng động từ nguyên mẫu.', [
  ['Tường thuật “Please don’t unplug the router.” Chọn câu đúng.', 'She asked me not to unplug the router.', ['She asked me don’t unplug the router.', 'She asked not me unplug the router.', 'She asked me not unplug the router.']],
  ['Tường thuật “Don’t accept the parcel if the seal is broken.” The clerk warned us ___ the parcel if the seal was broken.', 'not to accept', ['not accept', 'to not accepting', 'don’t to accept']],
  ['Tường thuật “Please don’t mention the price yet.” He asked them ___ the price yet.', ['not to mention', 'to not mention']],
  ['Chuyển lời dặn “Never leave this door open overnight.” Chọn câu giữ mức độ nhấn mạnh của never.', 'They told us never to leave the door open overnight.', ['They told never us leaving the door open overnight.', 'They told us never leave to the door open overnight.', 'They told we never to leave the door open overnight.']],
  ['Tường thuật “Don’t travel without insurance.” The adviser advised me ___ without insurance.', ['not to travel', 'to not travel']],
  ['Dùng thức giả định với động từ nguyên mẫu sau that. The supervisor insisted that no one ___ the emergency exit.', 'block', ['blocks', 'blocked', 'to block']],
  ['Hoàn thành bằng dạng phủ định của thức giả định (dùng not và submit). They recommended that she ___ the form until Friday.', 'not submit'],
  ['Chuyển “You shouldn’t share the draft yet.” Chọn câu bắt đầu bằng I advised him.', 'I advised him not to share the draft yet.', ['I advised him not sharing the draft yet.', 'I advised him not share the draft yet.', 'I advised him not to sharing the draft yet.']],
  ['Tường thuật “Don’t be late for the briefing.” The organizer told us ___ late for the briefing.', ['not to be', 'to not be']],
  ['Dùng thức giả định phủ định với not và postpone. We suggested that the board ___ the vote.', 'not postpone'],
]);

addQuestions('advanced', 'wh-infinitive', 'Rút gọn mệnh đề hỏi với từ hỏi và to',
  'Có thể dùng từ hỏi + to + động từ để nói về lựa chọn hoặc cách làm. Với lựa chọn có/không, dùng whether to. Whom to là mẫu trang trọng khi hỏi về người nhận hành động.', [
  ['Rút gọn “I’m not sure whether I should accept the voucher.”', 'I’m not sure whether to accept the voucher.', ['I’m not sure if to accept the voucher.', 'I’m not sure whether accepting the voucher.', 'I’m not sure whether should accept the voucher.']],
  ['Rút gọn “Do you know how I can reset this?” và lược I can. Do you know ___?', 'how to reset this', ['how reset this', 'how to resetting this', 'how resetting this']],
  ['Rút gọn “Could you tell me where I should wait?” và lược I should. Could you tell me ___?', 'where to wait'],
  ['Rút gọn “We haven’t decided when we should announce the results.”', 'We haven’t decided when to announce the results.', ['We haven’t decided when announcing the results.', 'We haven’t decided when announce to the results.', 'We haven’t decided when to announcing the results.']],
  ['Rút gọn “I have no idea what I should write in that field.” và lược I should. I have no idea ___.', 'what to write in that field'],
  ['Diễn đạt “Cô ấy đã chỉ cho tôi nên hỏi ai” bằng cấu trúc trang trọng whom + to. She showed me ___.', 'whom to ask', ['whom to be ask', 'to whom ask', 'whom to asking']],
  ['Rút gọn “They’re trying to decide which meeting they should attend.” They’re trying to decide ___.', 'which meeting to attend'],
  ['Rút gọn “Please advise me whether I should renew it now or wait.”', 'Please advise me whether to renew it now or wait.', ['Please advise me if to renew it now or wait.', 'Please advise me whether renew to it now or wait.', 'Please advise me whether renewing it now or wait.']],
  ['Rút gọn “She explained how we could file a claim.” và lược we could. She explained ___.', 'how to file a claim'],
  ['Rút gọn “We need to figure out where we should send the spare key.” We need to figure out ___.', 'where to send the spare key'],
]);

export const dialogueExamBank = addedQuestions;
