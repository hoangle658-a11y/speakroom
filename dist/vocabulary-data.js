function lesson(level, id, title, summary, goal, [scenarioEn, scenarioVi], rows, exercises, task, references) {
  const entries = rows.trim().split('\n').map(line => {
    const [kind, en, vi, use, example, exampleVi, alternative] = line.split('|').map(part => part.trim());
    if (!kind || !en || !vi || !use || !example || !exampleVi) throw new Error('Incomplete vocabulary row in ' + id);
    return { kind, en, vi, use, example, exampleVi, alternative };
  });
  return { level, id, title, summary, goal, scenarioEn, scenarioVi, entries, exercises, task, references };
}

const choice = (prompt, options, answer, explanation) => ({ kind: 'choice', prompt, options, answers: [answer], explanation });
const fill = (prompt, answers, explanation) => ({ kind: 'text', prompt, answers, explanation });
const task = (prompt, example, exampleVi, ...checklist) => ({ prompt, example, exampleVi, checklist });
const cam = (entry, name) => [`Cambridge · ${name ?? entry.replace(/-/g, ' ')}`, `https://dictionary.cambridge.org/dictionary/english/${entry}`];
const mw = entry => [`Merriam-Webster · ${entry}`, `https://www.merriam-webster.com/dictionary/${encodeURIComponent(entry)}`];

export const vocabularyLessons = [
  lesson('A1', 'vocab-meet-neighbor', 'Gặp người hàng xóm mới',
    'Giới thiệu tên, chỗ ở và kết thúc cuộc trò chuyện.',
    'Chào một người mới rồi trao đổi hai thông tin đơn giản.',
    ['You see a new neighbor by the elevator. Introduce yourself and ask which floor they live on.', 'Bạn gặp một người hàng xóm mới cạnh thang máy. Hãy giới thiệu rồi hỏi người đó ở tầng nào.'], `
phrase | Hi, I’m … | Chào bạn, mình là… | Dùng Hi trong lần gặp thân thiện. Sau I’m nói tên mình. | Hi, I’m Nhi. I just moved in. | Chào bạn, mình là Nhi. Mình vừa chuyển đến. | Hello, I’m Nhi. trung tính hơn một chút.
phrase | Nice to meet you. | Rất vui được gặp bạn. | Dùng ở lần giới thiệu đầu tiên. Thêm too khi bạn đáp lại câu này. | Nice to meet you, Jordan. | Rất vui được gặp bạn, Jordan. | Good to meet you. thân thiện và tự nhiên.
word | neighbor / neighbour | hàng xóm | Neighbor là chính tả Anh–Mỹ, neighbour là Anh–Anh. Dùng next-door neighbor nếu ở nhà hoặc căn hộ ngay bên cạnh. | Our next-door neighbor has a small dog. | Hàng xóm ngay bên cạnh có một chú chó nhỏ. |
collocation | live on the third floor | sống ở tầng ba | Dùng on trước tầng. Dùng in trước số căn hộ khi có từ apartment. | We live on the third floor, in apartment 308. | Chúng mình ở tầng ba, căn 308. |
contrast | where do you live? / where are you from? | Bạn sống ở đâu? / Bạn đến từ đâu? | Câu có live hỏi nơi đang ở. Câu có from hỏi quê quán hoặc nơi đến. | I’m from Huế, but I live in Portland now. | Mình quê ở Huế, nhưng hiện sống ở Portland. |
phrase | See you around. | Hẹn gặp lại nhé. | Lời chào lúc chia tay người có thể gặp lại trong khu vực. Không cần hẹn ngày giờ cụ thể. | I’ve got to go. See you around! | Mình phải đi rồi. Hẹn gặp lại nhé! | See you later. thân mật và cũng thường dùng khi chia tay.
    `, [
      choice('Bạn vừa gặp hàng xóm lần đầu. Chọn câu đáp lại “Nice to meet you.”', ['Nice to meet you, too.', 'See you around, too.', 'I live you, too.'], 'Nice to meet you, too.', 'Thêm too để đáp lại rằng bạn cũng rất vui được gặp họ.'),
      fill('Điền giới từ trước tầng. I live ___ the second floor.', ['on'], 'Dùng on để chỉ tầng trong tòa nhà.'),
      choice('Bạn muốn hỏi nơi Mei đang sống. Chọn câu phù hợp.', ['Where are you from?', 'Where do you live?', 'Where is your neighbor from?'], 'Where do you live?', 'Dùng live để hỏi chỗ ở hiện tại.')
    ], task('Tự giới thiệu tên, nói bạn sống ở tầng nào rồi hỏi người hàng xóm ở tầng mấy.',
      'Hi, I’m Linh. I live on the fourth floor. What floor do you live on?', 'Chào bạn, mình là Linh. Mình ở tầng bốn. Bạn ở tầng mấy?', 'Nói tên sau I’m.', 'Dùng on với tầng.', 'Kết thúc bằng một câu hỏi cho người nghe.'), [cam('neighbor'), cam('meet')]),

  lesson('A1', 'vocab-shop-produce', 'Mua trái cây và thanh toán',
    'Hỏi giá theo đơn vị, chọn số lượng và yêu cầu thanh toán.',
    'Mua hai món ở cửa hàng và kiểm tra mình trả bao nhiêu.',
    ['You’re at a fruit stand. You want three apples and a bag of oranges. Ask the seller about prices and pay by card.', 'Bạn ở quầy trái cây. Bạn muốn ba quả táo và một túi cam. Hãy hỏi giá và thanh toán bằng thẻ.'], `
phrase | How much are these? | Những món này bao nhiêu tiền? | Chỉ nhiều món ở gần và dùng are. Với một món, hỏi How much is this? | How much are these apples? | Mấy quả táo này giá bao nhiêu? |
word | each | mỗi cái | Dùng sau giá để nói giá từng món. Không thêm -s sau each. | The peaches are two dollars each. | Đào giá hai đô la một quả. | A dollar apiece. cách nói giá một đô mỗi cái.
collocation | a bag of oranges | một túi cam | Dùng a bag of + thứ trong túi. Cụm three oranges đếm quả, còn two bags of oranges đếm túi. | I’ll take a bag of oranges and three apples. | Cho tôi một túi cam và ba quả táo. |
contrast | price / cost | giá / có giá | Hỏi What’s the price? hoặc How much does it cost? Sau does giữ cost nguyên mẫu. | The price is on the label. That bag costs six dollars. | Giá có trên nhãn. Túi đó có giá sáu đô la. |
collocation | pay by card | trả bằng thẻ | Dùng by card để nói cách trả. Có thể nói pay with this card khi chỉ một thẻ cụ thể. | Can I pay by card here? | Tôi trả bằng thẻ ở đây được không? | Can I use my card? ngắn, tự nhiên.
phrase | That’s all, thanks. | Vậy là đủ rồi, cảm ơn. | Dùng khi người bán hỏi còn cần gì nữa không. Thanks giúp câu ngắn nghe thân thiện. | That’s all, thanks. I don’t need a bag. | Vậy là đủ rồi, cảm ơn. Tôi không cần túi. |
    `, [
      choice('Bạn chỉ vào hai quả đào. Chọn câu hỏi giá tự nhiên.', ['How much is these peaches?', 'What does these peaches cost?', 'How much are these peaches?'], 'How much are these peaches?', 'These peaches là số nhiều nên dùng are.'),
      fill('Dùng each để dịch “giá ba đô một quả”. The mangoes are three dollars ___.', ['each'], 'Each sau giá cho thấy đó là giá của từng quả.'),
      choice('Bạn cầm một thẻ cụ thể. Câu nào tự nhiên?', ['Can I pay with this card?', 'Can I pay in this card?', 'Can I cost with this card?'], 'Can I pay with this card?', 'With this card chỉ thẻ cụ thể. By card nói cách trả tiền nói chung.')
    ], task('Hỏi giá mỗi quả táo, chọn ba quả và hỏi xem cửa hàng có nhận thẻ không.',
      'How much are these apples? I’ll take three, please. Can I pay by card?', 'Táo này bao nhiêu tiền? Cho tôi ba quả nhé. Tôi trả bằng thẻ được không?', 'Hỏi giá với are khi chỉ nhiều quả.', 'Nói rõ số lượng.', 'Dùng pay by card hoặc một câu hỏi tương đương.'), [cam('each'), cam('cost')]),

  lesson('A1', 'vocab-find-bus', 'Tìm đúng trạm và đúng xe',
    'Hỏi vị trí, xác nhận tuyến và nhờ báo khi đến.',
    'Hỏi đường đến một địa điểm bằng phương tiện công cộng.',
    ['You want to go to the library by bus. Ask which bus to take and where to get off.', 'Bạn muốn đi xe buýt đến thư viện. Hãy hỏi nên đi xe nào và xuống ở đâu.'], `
phrase | Excuse me, where’s …? | Cho tôi hỏi… ở đâu? | Nói Excuse me để bắt đầu hỏi người lạ. Sau where’s dùng một địa điểm số ít. | Excuse me, where’s the bus stop? | Cho tôi hỏi trạm xe buýt ở đâu? |
collocation | take the number 8 bus | đi xe buýt số 8 | Take the … bus nói chọn tuyến nào để đi. Ride the bus diễn tả việc đi trên xe nói chung. | Take the number 8 bus to the library. | Đi xe số 8 đến thư viện nhé. |
phrase | Does this bus go to …? | Xe này có đi tới… không? | Dùng this bus khi xe ở ngay trước mình. Sau does dùng go, không thêm -es. | Does this bus go to City Hall? | Xe này có đi tới tòa thị chính không? |
phrasal | get off | xuống xe | Dùng get off với xe buýt, tàu và máy bay. Sau at nêu điểm xuống. | Get off at the next stop. | Xuống ở trạm kế tiếp nhé. | Leave the bus at the next stop. rõ nghĩa nhưng ít tự nhiên hơn.
contrast | station / stop | nhà ga / điểm dừng | Stop thường là nơi xe đón trả dọc đường. Station thường là nhà ga hoặc bến có công trình phục vụ hành khách. | The bus stop is across from the train station. | Điểm xe buýt ở đối diện nhà ga. |
phrase | Could you let me know when we get there? | Bạn báo mình khi tới nơi được không? | Could you mở đầu lời nhờ lịch sự. Let me know là báo cho mình biết. | Could you let me know when we get to the library? | Bạn báo mình khi đến thư viện được không? | Can you tell me when it’s my stop? thông dụng.
    `, [
      choice('Xe vừa tới. Hỏi xem xe này có đi đến thư viện không.', ['Where does this bus go the library?', 'Does this bus go to the library?', 'Is this bus get off the library?'], 'Does this bus go to the library?', 'Does this bus go to …? là câu hỏi có/không về điểm đến.'),
      fill('Điền một từ. “Xuống ở điểm kế tiếp” → Get ___ at the next stop.', ['off'], 'Get off diễn đạt xuống khỏi xe buýt hoặc tàu.'),
      choice('Bạn muốn tài xế báo khi tới điểm cần xuống. Chọn câu lịch sự.', ['Let me know you.', 'Are you my stop?', 'Could you let me know when we get there?'], 'Could you let me know when we get there?', 'Let me know dùng để nhờ báo thông tin.')
    ], task('Hỏi xe nào đi đến thư viện và xác nhận nơi cần xuống.',
      'Excuse me, which bus goes to the library? Do I get off at the park?', 'Cho tôi hỏi xe nào đi đến thư viện? Tôi xuống ở công viên phải không?', 'Mở lời lịch sự.', 'Nói tên điểm đến.', 'Dùng get off để hỏi điểm xuống.'), [cam('get-off'), cam('bus-stop')]),

  lesson('A1', 'vocab-cafe-order', 'Gọi món ở quán cà phê',
    'Chọn đồ uống, cỡ ly và cách dùng tại chỗ hoặc mang đi.',
    'Tự gọi được một đồ uống có yêu cầu cụ thể.',
    ['The café is busy. Order a small tea without sugar and ask for it to go.', 'Quán cà phê đang đông. Hãy gọi ly trà cỡ nhỏ không đường và dặn mang đi.'], `
phrase | I’d like …, please. | Cho tôi… nhé. | I’d like là cách lịch sự để gọi món. Sau đó nói tên món hoặc số lượng. | I’d like a small hot tea, please. | Cho tôi một ly trà nóng cỡ nhỏ nhé. | Can I get a small tea? thường nghe ở quán Anh–Mỹ.
word | iced | có đá hoặc được ướp lạnh | Iced đứng trước tên đồ uống. Iced tea là trà lạnh, còn tea with ice là yêu cầu thêm đá. | Do you have iced coffee? | Quán có cà phê đá không? |
collocation | without sugar | không đường | Dùng without để yêu cầu không thêm một nguyên liệu. No sugar, please là cách nói ngắn. | A green tea without sugar, please. | Cho một ly trà xanh không đường nhé. | No sugar, please. ngắn gọn và lịch sự khi có please.
contrast | for here / to go | dùng tại chỗ / mang đi | Quán ở Mỹ thường hỏi For here or to go? Tại Anh, nhiều quán hỏi Eat in or take away? | To go, please. I have to catch the bus. | Cho tôi mang đi nhé. Tôi phải bắt xe buýt. |
word | refill | phần châm thêm vào ly | Hỏi Can I get a refill? nếu muốn thêm cùng đồ uống. Tùy quán mà có thể tính phí. | Can I get a refill of water? | Tôi xin thêm nước lọc được không? |
phrase | Could I have the check? | Cho tôi xin hóa đơn thanh toán. | Trong nhà hàng Mỹ, check thường là hóa đơn cần trả. Bill dùng rộng rãi cả Anh và Mỹ. Receipt là biên nhận sau khi trả. | Could I have the check, please? | Cho tôi xin hóa đơn thanh toán nhé? | Could we have the bill, please? dùng được trong nhiều nơi.
    `, [
      choice('Bạn sẽ đem ly ra khỏi quán. Đáp thế nào khi được hỏi “For here or to go?”', ['For here, please.', 'To go, please.', 'Here you go.'], 'To go, please.', 'To go nghĩa là mang đi. Here you go dùng khi đưa thứ gì đó cho người khác.'),
      fill('Điền từ có nghĩa “không có”. I’d like a coffee ___ sugar.', ['without'], 'Without sugar cho người phục vụ biết không thêm đường.'),
      choice('Bạn đã thanh toán và cần giấy biên nhận. Hỏi gì?', ['Could I get a receipt?', 'Could I get a refill?', 'Could I eat in?'], 'Could I get a receipt?', 'Receipt là giấy xác nhận đã thanh toán.')
    ], task('Gọi một ly trà nhỏ theo sở thích. Nói có dùng đường không và dùng tại chỗ hay mang đi.',
      'I’d like a small iced tea without sugar, please. To go, thanks.', 'Cho tôi một ly trà đá cỡ nhỏ, không đường. Cho mang đi nhé, cảm ơn.', 'Nói loại đồ uống và kích cỡ.', 'Dặn nguyên liệu muốn bỏ hoặc thêm.', 'Chọn for here hoặc to go.'), [mw('to go'), cam('takeaway'), cam('receipt')]),
  lesson('A2', 'vocab-change-appointment', 'Đổi lịch hẹn qua điện thoại',
    'Mở lời, tìm giờ phù hợp và xác nhận lại thông tin.',
    'Thay đổi một lịch hẹn bằng hai cách nói lịch sự.',
    ['Your appointment is on Tuesday at ten, but your work schedule has changed. Call the clinic and move it to Thursday afternoon.', 'Lịch hẹn của bạn là thứ Ba lúc mười giờ, nhưng giờ làm đã đổi. Hãy gọi phòng khám để chuyển sang chiều thứ Năm.'], `
collocation | make an appointment | đặt lịch hẹn | Make/book an appointment nói việc đặt lịch. Dùng have an appointment để nói mình đã có lịch. | I’d like to make an appointment for next week. | Tôi muốn đặt lịch hẹn vào tuần sau. |
word | reschedule | đổi lịch | Dùng reschedule an appointment hoặc reschedule it for + thời điểm mới. | Could we reschedule it for Thursday afternoon? | Mình có thể đổi sang chiều thứ Năm không? | Could we move it to Thursday afternoon? đời thường và dễ hiểu.
phrase | Something came up. | Có việc đột xuất. | Cách nói trung tính khi không muốn giải thích chi tiết. Có thể thêm so I can’t make it. | Something came up at work, so I can’t make it on Tuesday. | Có việc đột xuất ở chỗ làm nên thứ Ba tôi không tới được. |
word | available | còn trống / rảnh | Dùng với người hoặc giờ hẹn. Is Thursday available? hỏi xem ngày đó còn chỗ. | Is there anything available after two? | Có giờ nào còn trống sau hai giờ không? | Do you have any openings after two? hay dùng khi đặt lịch.
contrast | cancel / postpone | hủy / dời lại | Cancel nghĩa là hủy lượt hẹn. Postpone nghĩa là hoãn sang lúc muộn hơn, đôi khi chưa có mốc mới. | I don’t want to cancel it. Could we postpone it until Thursday? | Tôi không muốn hủy. Mình có thể dời đến thứ Năm không? |
phrase | Let me make sure I have that right. | Cho tôi xác nhận lại xem mình nghe đúng không. | Dùng trước khi nhắc lại ngày, giờ hoặc địa điểm. | Let me make sure I have that right. Thursday at three, correct? | Cho tôi xác nhận lại nhé. Thứ Năm lúc ba giờ, đúng không? | Just to confirm, Thursday at three? ngắn hơn.
    `, [
      choice('Bạn muốn giữ cuộc hẹn nhưng đổi ngày. Chọn cách nói phù hợp.', ['Could we cancel it altogether?', 'Could we move it to Thursday?', 'I had an appointment last Thursday.'], 'Could we move it to Thursday?', 'Move it to Thursday đề nghị chuyển đúng ngày mới.'),
      fill('Dùng available để hỏi giờ còn trống. Is there anything ___ after three?', ['available'], 'Available chỉ giờ còn trống để đặt hẹn.'),
      choice('Người nghe báo lịch mới là ba giờ chiều thứ Năm. Câu nào kiểm tra bạn nghe đúng?', ['Just to confirm, Thursday at three?', 'Is my Tuesday appointment already over?', 'Something came up last week.'], 'Just to confirm, Thursday at three?', 'Nhắc lại ngày và giờ sau Just to confirm để tránh nhầm.')
    ], task('Gọi để đổi lịch thứ Ba sang chiều thứ Năm. Nêu lý do ngắn và xác nhận giờ hẹn mới.',
      'Hi, I have an appointment at ten on Tuesday, but something came up. Is there anything available on Thursday afternoon? Great, just to confirm, Thursday at three?', 'Chào bạn, tôi có lịch hẹn thứ Ba lúc mười giờ nhưng có việc đột xuất. Chiều thứ Năm còn giờ nào không? Tốt quá, cho tôi xác nhận lại, thứ Năm lúc ba giờ đúng không?', 'Nói lịch cũ trước.', 'Đưa ra khung giờ mới.', 'Nhắc lại lịch chốt.'), [cam('reschedule'), cam('appointment')]),

  lesson('A2', 'vocab-hotel-requests', 'Nhờ lễ tân hỗ trợ trong thời gian lưu trú',
    'Hỏi dịch vụ, nêu vấn đề và thống nhất giờ hỗ trợ.',
    'Mô tả vấn đề trong phòng và đặt một yêu cầu cụ thể.',
    ['You’re in room 305. The heater isn’t working, and you need an extra blanket before bedtime.', 'Bạn ở phòng 305. Máy sưởi không hoạt động và bạn cần thêm một chiếc chăn trước giờ ngủ.'], `
phrase | I’m in room 305. | Tôi ở phòng 305. | Dùng khi gọi lễ tân để nhân viên xác định phòng. Đọc 305 là three oh five trong giao tiếp thông thường. | Hi, I’m in room three oh five. | Xin chào, tôi ở phòng 305. |
collocation | an extra blanket | một chiếc chăn thêm | Extra đứng trước tên đồ vật. Dùng an trước extra do bắt đầu bằng âm nguyên âm. | Could I get an extra blanket? | Tôi xin thêm một chiếc chăn được không? | Could you send up another blanket? nhờ mang chăn lên.
phrase | It isn’t working. | Thiết bị không hoạt động. | Nêu tên thiết bị trước. Nếu thiết bị bật được nhưng không đủ ấm, nói It isn’t getting warm. | The heater isn’t working, and the room is cold. | Máy sưởi không hoạt động và phòng rất lạnh. |
phrasal | send someone up | cử người lên phòng | Lễ tân dùng send someone up khi cho nhân viên đến phòng. Khách có thể hỏi Can you send someone up? | I can send someone up to look at the heater. | Em có thể cử người lên kiểm tra máy sưởi. |
contrast | towel / bedding | khăn / đồ dùng trên giường | Towel dùng để lau người hoặc tay. Bedding gồm ga, chăn và những đồ trải hoặc phủ giường. | We have towels, but we could use some extra bedding. | Chúng tôi có khăn rồi, nhưng cần thêm đồ giường. |
phrase | How soon can someone come? | Sớm nhất bao lâu có người đến? | Dùng khi thời gian quan trọng. Nếu cần hỏi lịch cụ thể, dùng What time can someone come by? | How soon can someone come to check the heater? | Sớm nhất bao lâu có người đến xem máy sưởi ạ? |
    `, [
      choice('Máy sưởi bật được nhưng không làm phòng ấm. Câu nào mô tả đúng?', ['It isn’t getting warm.', 'It’s getting warmer now.', 'Could I get a towel instead?'], 'It isn’t getting warm.', 'Getting warm mô tả thay đổi nhiệt độ.'),
      fill('Điền từ còn thiếu để xin thêm một chiếc chăn. Could I get an ___ blanket?', ['extra'], 'Extra nghĩa là thêm ngoài những đồ đã có.'),
      choice('Bạn hỏi thời gian có nhân viên lên. Chọn câu phù hợp.', ['How long have you worked here?', 'How soon can someone come?', 'How does the heater look?'], 'How soon can someone come?', 'How soon hỏi khoảng chờ trước khi nhân viên tới.')
    ], task('Nêu số phòng, vấn đề với máy sưởi và nhờ mang thêm chăn. Hỏi thời điểm nhân viên đến.',
      'Hi, I’m in room three oh five. The heater isn’t getting warm. Could you send up an extra blanket? How soon can someone come to check the heater?', 'Xin chào, tôi ở phòng 305. Máy sưởi không ấm lên. Bạn mang thêm một chăn lên giúp tôi được không? Sớm nhất bao lâu có người đến xem máy sưởi?', 'Nêu số phòng.', 'Nói điều quan sát được.', 'Xin đúng món đồ và hỏi thời gian.'), [cam('blanket'), cam('bedding'), cam('extra')]),

  lesson('A2', 'vocab-return-purchase', 'Đổi hoặc trả món hàng',
    'Giải thích vấn đề, đưa biên nhận và xác nhận cách hoàn tiền.',
    'Yêu cầu đổi cỡ hoặc hoàn tiền dựa trên tình huống thực tế.',
    ['You bought shoes yesterday. They’re too small, and you still have the receipt. Ask for a larger size or a refund.', 'Bạn mua giày hôm qua. Giày quá nhỏ và bạn vẫn còn biên nhận. Hãy xin đổi cỡ lớn hơn hoặc hoàn tiền.'], `
phrasal | try on | mặc hoặc mang thử | Dùng với quần áo và giày. Với đại từ, đặt nó giữa try và on, như try them on. | Can I try them on before I exchange them? | Tôi thử đôi giày trước khi đổi được không? |
phrase | They’re a little tight. | Chúng hơi chật. | They dùng với shoes hoặc pants. Với áo khoác số ít, dùng It’s a little tight. | The shoes look good, but they’re a little tight. | Giày nhìn đẹp nhưng hơi chật. | These don’t fit me well. nhấn mạnh không vừa.
collocation | exchange it for a larger size | đổi sang cỡ lớn hơn | Exchange A for B. Dùng them nếu vật là một đôi giày hoặc nhiều món. | Could I exchange these for a size nine? | Tôi có thể đổi đôi này sang cỡ chín không? |
contrast | return / refund | trả hàng / hoàn tiền | Return nói việc đem món hàng trả lại. Refund là số tiền được trả lại hoặc hành động hoàn tiền. | I’d like to return the shoes and get a refund. | Tôi muốn trả đôi giày và nhận lại tiền. |
word | receipt | biên nhận mua hàng | Receipt chứng minh đã mua và thanh toán. Bill hoặc check dùng khi yêu cầu số tiền phải trả. | I have the receipt on my phone. | Tôi có biên nhận trên điện thoại. |
phrase | Will it go back on my card? | Tiền có hoàn về thẻ của tôi không? | It ở đây chỉ khoản tiền. Dùng khi hỏi hình thức hoàn tiền, không phải số tiền được hoàn. | Will the refund go back on my card? | Khoản hoàn có trở về thẻ của tôi không? | How will I receive the refund? trung tính và hỏi mọi hình thức.
    `, [
      choice('Bạn muốn thử một đôi giày. Câu nào đúng?', ['Can I try on them?', 'Can I try them on?', 'Can I try off them?'], 'Can I try them on?', 'Đại từ them đứng giữa try và on.'),
      fill('Dùng một giới từ. Can I exchange these ___ a larger size?', ['for'], 'Dùng exchange A for B để diễn tả món mới mình muốn đổi lấy.'),
      choice('Bạn muốn nhận lại tiền. Chọn yêu cầu phù hợp.', ['Can I get a refund?', 'Can I get a bigger bag?', 'Can you check the price tag?'], 'Can I get a refund?', 'Refund nói khoản tiền trả lại khi cửa hàng chấp nhận trả hàng.')
    ], task('Giải thích giày không vừa, đưa biên nhận và xin đổi cỡ. Nếu hết cỡ, hỏi cách nhận tiền hoàn.',
      'Hi, these shoes are a little tight. I have the receipt. Could I exchange them for a larger size? If you’re out of stock, could I get a refund on my card?', 'Chào bạn, đôi giày này hơi chật. Tôi có biên nhận. Tôi có thể đổi sang cỡ lớn hơn không? Nếu hết hàng, tôi có thể được hoàn tiền về thẻ không?', 'Nêu vấn đề bằng một câu ngắn.', 'Dùng exchange … for khi xin đổi.', 'Nêu lựa chọn khác nếu hết hàng.'), [cam('try-on'), cam('refund'), cam('exchange')]),

  lesson('A2', 'vocab-describe-symptoms', 'Nói triệu chứng khi đi khám',
    'Nêu vị trí, thời điểm bắt đầu và mức độ ảnh hưởng.',
    'Diễn đạt triệu chứng rõ ràng để nhân viên y tế đặt câu hỏi tiếp.',
    ['You’re speaking to a clinic receptionist. Your throat has been sore since yesterday and you want to explain what changed this morning.', 'Bạn đang nói với lễ tân phòng khám. Bạn đau họng từ hôm qua và muốn nói rõ sáng nay triệu chứng thay đổi ra sao.'], `
collocation | have a sore throat | bị đau họng | Tiếng Anh dùng have a sore throat. Có thể thay bằng My throat hurts để nói trực tiếp vị trí đau. | I have a sore throat and a cough. | Tôi đau họng và bị ho. |
phrase | It started yesterday. | Triệu chứng bắt đầu hôm qua. | Dùng quá khứ đơn với thời điểm đã qua cụ thể. Nói It started on Monday nếu nhắc ngày bắt đầu. | The pain started yesterday, after lunch. | Tôi bắt đầu thấy đau hôm qua, sau bữa trưa. |
contrast | since / for | kể từ / trong khoảng | Since đặt trước mốc bắt đầu. For đặt trước khoảng thời gian như two days. | I’ve had a cough since Monday. It’s been two days. | Tôi ho từ thứ Hai. Đến giờ đã hai ngày. |
contrast | dizzy / tired | chóng mặt / mệt | Dizzy là thấy quay cuồng hoặc mất thăng bằng. Tired nói thiếu sức hoặc muốn nghỉ. | I feel tired, but I don’t feel dizzy. | Tôi thấy mệt, nhưng không chóng mặt. |
collocation | get worse | trở nặng hơn | Dùng với triệu chứng hoặc cơn đau. Nếu đã đỡ, dùng get better. | My sore throat got worse this morning. | Cơn đau họng của tôi nặng hơn sáng nay. |
phrase | It hurts when I swallow. | Tôi đau khi nuốt. | Dùng It hurts when I + động từ để nói hoạt động làm cơn đau xuất hiện. | It hurts when I swallow or talk for a long time. | Tôi đau khi nuốt hoặc nói lâu. |
    `, [
      choice('Triệu chứng bắt đầu vào thứ Tư và vẫn còn. Câu nào dùng đúng mốc bắt đầu?', ['I’ve had a cough for Wednesday.', 'I’ve had a cough since Wednesday.', 'I’ve had a cough in Wednesday.'], 'I’ve had a cough since Wednesday.', 'Since đi với mốc bắt đầu.'),
      fill('Điền từ có nghĩa “chóng mặt”. I feel ___ when I stand up.', ['dizzy'], 'Dizzy dùng để nói cảm giác chóng mặt.'),
      choice('Bạn đau họng nặng hơn sáng nay. Chọn câu đúng ý.', ['My throat got better this morning.', 'I got tired of my throat this morning.', 'My sore throat got worse this morning.'], 'My sore throat got worse this morning.', 'Got worse diễn đạt thay đổi theo hướng nặng hơn.')
    ], task('Nói triệu chứng chính, thời điểm bắt đầu và một hành động làm bạn thấy đau.',
      'I’ve had a sore throat since yesterday. It got worse this morning, and it hurts when I swallow.', 'Tôi đau họng từ hôm qua. Sáng nay đau hơn và tôi thấy đau khi nuốt.', 'Gọi tên triệu chứng.', 'Nói mốc bằng since hoặc It started.', 'Mô tả điều làm bạn đau hơn.'), [cam('sore-throat'), cam('dizzy'), cam('worse')]),
  lesson('B1', 'vocab-work-handoff', 'Bàn giao công việc cuối ca',
    'Thuật lại việc đã xong, việc còn thiếu và người phụ trách.',
    'Bàn giao một vấn đề có trạng thái, mốc thời gian và hành động cụ thể.',
    ['You’re handing over a delayed order. The supplier replied, but you still need a delivery date. Explain what the next shift should do.', 'Bạn bàn giao một đơn hàng bị trễ. Nhà cung cấp đã trả lời nhưng chưa xác nhận ngày giao. Hãy nói ca sau cần làm gì.'], `
collocation | give someone an update | cập nhật tình hình cho ai | Dùng give + người + an update hoặc give an update on + việc. Update là thông tin mới giúp hiểu tình trạng hiện tại. | Can I give you a quick update on the delivery? | Mình cập nhật nhanh tình hình giao hàng nhé? | Here’s where things stand. tự nhiên khi mở đầu bàn giao.
phrasal | follow up with | liên hệ tiếp với | Dùng with + người hoặc bên liên quan. Dùng follow up on với vấn đề bạn đôn đốc. | I’ll follow up with the supplier tomorrow. | Mai mình sẽ liên hệ lại nhà cung cấp. |
contrast | due / overdue | đến hạn / quá hạn | Due on Friday nghĩa là hạn vào thứ Sáu. Overdue cho biết đã qua hạn mà chưa xong. | The invoice is due today. The delivery is already overdue. | Hóa đơn đến hạn hôm nay. Đơn giao thì đã quá hạn. |
collocation | confirm a delivery date | xác nhận ngày giao | Confirm khi cần kiểm tra hoặc chốt một thông tin. Dùng ask for a delivery date nếu chưa có ngày nào. | Please confirm a delivery date with the supplier by noon. | Nhờ bạn xác nhận ngày giao với nhà cung cấp trước hoặc lúc giữa trưa. |
phrase | Could you take it from here? | Bạn tiếp quản từ chỗ này được không? | Dùng khi chuyển phần việc còn lại cho người khác. Nên nói rõ bước tiếp theo đi kèm. | I’ve sent the first email. Could you take it from here? | Mình đã gửi email đầu tiên. Bạn tiếp quản từ chỗ này nhé? | Would you be able to handle the next step? trang trọng hơn.
idiom | keep someone in the loop | cập nhật cho ai để họ nắm tình hình | Dùng trong môi trường làm việc thân thiện. Cho người nghe biết muốn được cập nhật về việc nào. | Keep me in the loop if the supplier changes the date. | Nếu nhà cung cấp đổi ngày, bạn báo để mình nắm tình hình nhé. |
    `, [
      choice('Bạn cần liên hệ lại với nhà cung cấp. Chọn cụm phù hợp.', ['follow up on the supplier', 'follow up with the supplier', 'follow the supplier up on'], 'follow up with the supplier', 'Dùng with trước người hoặc bên mà bạn liên hệ.'),
      fill('Đơn phải giao ngày hôm qua mà vẫn chưa giao. Dùng từ chỉ tình trạng quá hạn. The delivery is ___.', ['overdue'], 'Overdue nghĩa là đã qua ngày hạn.'),
      choice('Câu nào nhờ đồng nghiệp cập nhật khi có tin mới?', ['Keep me in the loop.', 'Leave it as it is.', 'Keep the receipt on file.'], 'Keep me in the loop.', 'Thành ngữ này nhờ người nghe giúp bạn tiếp tục nắm thông tin.')
    ], task('Bàn giao một đơn hàng trễ bằng ba câu. Nêu việc đã xong, việc còn thiếu và hãy nhờ ca sau thực hiện một bước.',
      'The supplier replied this morning, but we still don’t have a delivery date. Could you follow up with them before noon? Please keep me in the loop if the date changes.', 'Nhà cung cấp đã trả lời sáng nay nhưng vẫn chưa có ngày giao. Bạn liên hệ lại trước giữa trưa được không? Nếu đổi ngày thì báo mình nhé.', 'Tách việc đã hoàn tất khỏi việc còn thiếu.', 'Nêu ai xử lý và khi nào.', 'Dùng ít nhất một cụm động từ đã học.'), [cam('follow-up'), cam('in-the-loop'), cam('overdue')]),

  lesson('B1', 'vocab-travel-connection', 'Đổi tuyến khi lỡ chuyến nối tiếp',
    'Giải thích sự cố và so sánh những lựa chọn đi tiếp.',
    'Nói rõ vì sao bị lỡ chuyến và hỏi tuyến thay thế phù hợp.',
    ['Your first flight landed late, so you missed your next flight. You need to reach your destination tonight and would prefer not to change planes again.', 'Chuyến đầu hạ cánh trễ nên bạn lỡ chuyến nối tiếp. Bạn cần đến nơi tối nay và muốn tránh đổi máy bay thêm lần nữa.'], `
collocation | miss a connecting flight | lỡ chuyến bay nối tiếp | Miss nghĩa là không kịp lên chuyến. Lose a ticket là làm mất vé, không diễn đạt lỡ chuyến. | I missed my connecting flight because the first plane landed late. | Tôi lỡ chuyến nối tiếp vì máy bay đầu hạ cánh muộn. |
contrast | delay / cancellation | chậm chuyến / hủy chuyến | Delay nghĩa là chuyến chạy muộn. Cancellation nghĩa là chuyến đó không chạy. | We had a two-hour delay, then the airline announced a cancellation. | Chúng tôi chờ trễ hai giờ, rồi hãng thông báo hủy chuyến. |
word | layover | chặng chờ giữa hai chuyến | Dùng a two-hour layover khi phải chờ hai giờ để nối chuyến. Trong Anh–Anh cũng gặp stopover, thường có thể chỉ thời gian dừng dài hơn. | There’s a ninety-minute layover in Dallas. | Có chặng chờ chín mươi phút ở Dallas. |
phrasal | put someone on a flight | xếp ai sang một chuyến bay | Nhân viên dùng put you on + chuyến khi đề xuất đặt lại. Khách nói Could you put me on …? | Could you put me on the next flight to Chicago? | Anh/chị xếp tôi sang chuyến Chicago kế tiếp được không? | Could you rebook me on the evening flight? trực tiếp hơn.
contrast | nonstop / direct | bay không dừng / chuyến giữ nguyên số hiệu | Nonstop chắc chắn không dừng. Direct thường được dùng trong giao tiếp với nghĩa đi thẳng, nhưng chuyến được bán là direct có thể dừng dọc đường. Hỏi nonstop nếu cần chắc chắn. | Is the evening flight nonstop, or does it stop somewhere? | Chuyến buổi tối có bay không dừng hay ghé đâu đó? |
phrase | What’s the earliest I can get there? | Sớm nhất tôi đến nơi lúc nào? | Hỏi thời điểm đến thay vì chỉ hỏi giờ khởi hành. Rất hữu ích khi so sánh các tuyến khác nhau. | What’s the earliest I can get to Boston tonight? | Tối nay sớm nhất tôi đến Boston lúc nào? |
    `, [
      choice('Bạn muốn biết chuyến không dừng dọc đường. Dùng từ nào?', ['canceled', 'nonstop', 'delayed'], 'nonstop', 'Nonstop loại trừ điểm dừng trung gian.'),
      fill('Dùng danh từ chỉ thời gian chờ nối chuyến. We have a three-hour ___ in Denver.', ['layover'], 'Layover là quãng dừng giữa hai chặng.'),
      choice('Chuyến đầu hạ cánh muộn làm bạn không kịp lên chuyến sau. Câu nào đúng?', ['I lost my next flight.', 'I took my connecting flight late.', 'I missed my connecting flight.'], 'I missed my connecting flight.', 'Miss a flight là không kịp đi chuyến đó.')
    ], task('Nêu lý do lỡ chuyến rồi nhờ xếp sang chuyến bay không dừng sớm nhất có thể.',
      'My first flight was delayed, so I missed my connecting flight. Could you rebook me on a nonstop flight? I need to get to Boston tonight. What’s the earliest I can get there?', 'Chuyến đầu của tôi bị trễ nên tôi lỡ chuyến nối tiếp. Anh/chị đổi tôi sang chuyến không dừng được không? Tôi cần đến Boston tối nay. Sớm nhất tôi đến lúc nào?', 'Nêu nguyên nhân và hệ quả.', 'Hỏi thông tin đến nơi.', 'Dùng nonstop khi yêu cầu không dừng.'), [mw('layover'), mw('nonstop'), cam('connecting-flight')]),

  lesson('B1', 'vocab-friends-plan-change', 'Thay đổi kế hoạch với bạn bè',
    'Giải thích thay đổi, đưa phương án khác và thống nhất cách giữ liên lạc.',
    'Từ chối một mốc hẹn mà vẫn giữ cuộc hẹn hoặc đề xuất phương án khác.',
    ['You planned to meet outside at six. The weather forecast has changed. Suggest a different place or a flexible plan.', 'Bạn đã hẹn gặp ngoài trời lúc sáu giờ. Dự báo thời tiết thay đổi. Hãy đề xuất chỗ khác hoặc kế hoạch linh hoạt.'], `
phrase | I’m afraid I can’t make it at six. | Mình e là không đến lúc sáu giờ được. | I’m afraid làm mềm tin không thuận lợi. Make it ở đây nghĩa là đến được cuộc hẹn. | I’m afraid I can’t make it at six, but I’m free at seven. | Mình e là không đến lúc sáu giờ được, nhưng bảy giờ thì rảnh. | Six won’t work for me. trực tiếp và vẫn lịch sự.
phrasal | push it back | lùi nó đến giờ muộn hơn | Dùng khi vẫn giữ kế hoạch nhưng chuyển muộn. Có thể nói push it back an hour để nêu mức thay đổi. | Can we push it back until seven? | Mình lùi đến bảy giờ được không? |
contrast | put off / call off | hoãn / hủy | Put off nói dời lại. Call off thông báo kế hoạch bị hủy. | Let’s put off the picnic until Sunday rather than call it off. | Mình dời buổi dã ngoại đến Chủ nhật thay vì hủy nhé. |
collocation | have a backup plan | có phương án dự phòng | Dùng a backup plan for + việc. Sau in case dùng mệnh đề chỉ điều có thể xảy ra. | We should have a backup plan in case it rains. | Mình nên có phương án dự phòng phòng khi trời mưa. |
idiom | play it by ear | tùy tình hình rồi tính | Thân mật. Phù hợp với kế hoạch linh hoạt, không phù hợp khi đối phương cần mốc chắc chắn. | Let’s play it by ear and see how the weather looks. | Mình tùy tình hình rồi tính, xem thời tiết thế nào nhé. |
phrase | Text me when you know. | Khi nào bạn biết thì nhắn mình nhé. | Dùng để thống nhất bước tiếp theo. Có thể nêu giờ chót nếu cần quyết định sớm. | Text me by five so I know whether to bring an umbrella. | Nhắn mình trước hoặc lúc năm giờ để mình biết có cần mang ô không nhé. | Could you let me know by five? lịch sự hơn.
    `, [
      choice('Bạn vẫn muốn gặp, nhưng cần lùi một giờ. Chọn câu đúng.', ['Can we push it back an hour?', 'Can we call it off now?', 'Can we meet an hour earlier?'], 'Can we push it back an hour?', 'Push back nghĩa là chuyển đến thời điểm muộn hơn.'),
      fill('Dùng thành ngữ vừa học. “Tùy tình hình rồi tính.” → Let’s play it by ___.', ['ear'], 'Play it by ear nghĩa là quyết định theo diễn biến thực tế.'),
      choice('Bạn cần nhận tin chậm nhất lúc năm giờ. Chọn câu đúng.', ['Text me at some point.', 'Text me by five.', 'Text me after five.'], 'Text me by five.', 'By five nghĩa là chậm nhất vào lúc năm giờ.')
    ], task('Nhắn bạn rằng bạn không đến được lúc sáu. Đề xuất bảy giờ và một địa điểm dự phòng.',
      'I’m afraid I can’t make it at six. Could we push it back until seven? If it’s still raining, let’s meet inside the library. Text me by five if that works.', 'Mình e là không đến lúc sáu được. Mình lùi đến bảy giờ nhé? Nếu trời còn mưa, gặp nhau trong thư viện. Nhắn mình trước hoặc lúc năm nếu bạn thấy ổn nhé.', 'Nêu thay đổi và phương án thay thế.', 'Dùng push back hoặc một cách đổi giờ khác.', 'Chốt cách xác nhận.'), [cam('put-off'), cam('call-off'), mw('play it by ear')]),

  lesson('B1', 'vocab-community-opinion', 'Nêu ý kiến trong buổi họp khu phố',
    'Nói điều mình đồng ý, điều còn lo và một đề xuất nhỏ.',
    'Thể hiện quan điểm có lý do và phản hồi lịch sự với người khác.',
    ['Your neighborhood is deciding whether to close one street to cars on Sundays. You like the idea but worry about access for residents.', 'Khu phố đang cân nhắc đóng một tuyến đường với ô tô vào Chủ nhật. Bạn thích ý tưởng nhưng lo về việc đi lại của cư dân.'], `
phrase | I’m in favor of … | Tôi ủng hộ… | Sau of dùng danh từ hoặc V-ing. In favor of nghe trung tính và phù hợp họp nhóm. | I’m in favor of making the street safer for cyclists. | Tôi ủng hộ việc làm tuyến đường an toàn hơn cho người đạp xe. | I’m for it. ngắn và thân mật hơn.
collocation | raise a concern | nêu mối lo | Dùng raise a concern about + vấn đề, rồi giải thích vì sao. Không dùng rise với nghĩa chủ động nêu lên. | I’d like to raise a concern about parking. | Tôi muốn nêu một mối lo về chỗ đỗ xe. |
contrast | affect / effect | ảnh hưởng đến / tác động | Affect thường là động từ. Effect thường là danh từ trong cấu trúc have an effect on. | It could affect deliveries. We should check the effect on local shops. | Việc này có thể ảnh hưởng giao hàng. Ta nên xem tác động lên cửa hàng trong khu. |
phrase | I see your point, but … | Tôi hiểu ý bạn, nhưng… | Thừa nhận điều người kia nói trước khi đưa ra quan điểm khác. Nói cụ thể phần mình chưa đồng ý. | I see your point, but residents still need to reach their homes. | Tôi hiểu ý bạn, nhưng cư dân vẫn cần về được nhà. |
collocation | run a trial | thử áp dụng có thời hạn | Dùng run a trial để nói thử trong thời gian giới hạn trước khi quyết định áp dụng lâu dài. | Could we run a trial for one month? | Ta thử áp dụng một tháng được không? |
phrase | How would that work in practice? | Điều đó sẽ diễn ra thế nào trong thực tế? | Dùng để hiểu chi tiết thực hiện. Tông giọng tò mò giúp tránh nghe như bác bỏ. | How would that work in practice for delivery drivers? | Trên thực tế điều đó sẽ diễn ra thế nào với tài xế giao hàng? |
    `, [
      choice('Chọn cách dùng đúng của affect.', ['The change could affect deliveries.', 'The change could an affect on deliveries.', 'The change could affect on deliveries.'], 'The change could affect deliveries.', 'Affect là động từ và nhận tân ngữ trực tiếp trong câu này.'),
      fill('Hoàn thành cụm “nêu một mối lo”. I’d like to ___ a concern about access.', ['raise'], 'Raise a concern là cụm cố định để nêu một mối lo.'),
      choice('Bạn đề xuất thử trước khi quyết định lâu dài. Chọn câu phù hợp.', ['We should make it permanent now.', 'Could we run a trial first?', 'I’d like to cancel the meeting.'], 'Could we run a trial first?', 'Run a trial nói thử trong phạm vi và thời gian giới hạn.')
    ], task('Ủng hộ mục tiêu, đưa một mối lo và đề xuất cách thử. Dùng cách diễn đạt lịch sự.',
      'I’m in favor of making the street safer, but I’d like to raise a concern about access for residents. Could we run a short trial and ask people how it affects their deliveries?', 'Tôi ủng hộ việc làm đường an toàn hơn, nhưng muốn nêu mối lo về lối đi của cư dân. Ta có thể thử một thời gian ngắn và hỏi mọi người xem điều đó ảnh hưởng thế nào đến giao hàng không?', 'Nói rõ điều bạn ủng hộ.', 'Nêu mối lo có lý do.', 'Đề xuất bước nhỏ để kiểm chứng.'), [cam('in-favour-of'), cam('affect'), cam('effect')]),
  lesson('B2', 'vocab-negotiate-scope', 'Thương lượng phạm vi và thời hạn',
    'Đặt giới hạn, đổi điều kiện và chốt cam kết mà vẫn giữ quan hệ.',
    'Thương lượng một thay đổi có giải pháp thực tế và xác nhận điểm đã thống nhất.',
    ['A client wants three extra reports by Friday. The team can deliver one by Friday and the other two on Tuesday. Find an agreement without promising more than the team can do.', 'Khách hàng muốn thêm ba báo cáo trước thứ Sáu. Nhóm có thể giao một báo cáo thứ Sáu và hai báo cáo kia thứ Ba. Hãy tìm phương án mà không hứa vượt khả năng.'], `
collocation | agree on the scope | thống nhất phạm vi công việc | Agree on dùng với điều cần quyết định, như scope hoặc deadline. Agree to dùng với đề xuất hoặc hành động bạn chấp nhận. | Before we move the deadline, let’s agree on the scope. | Trước khi đổi hạn, hãy thống nhất phạm vi. |
phrase | What would you prioritize? | Anh/chị ưu tiên phần nào? | Hỏi để xác định việc nào quan trọng nhất. Thêm if we could only do one để làm rõ ràng buộc. | If we could only finish one by Friday, what would you prioritize? | Nếu chỉ hoàn tất một báo cáo trước thứ Sáu, anh/chị ưu tiên báo cáo nào? |
word | trade-off | sự đánh đổi | Trade-off between A and B là khi cải thiện một mặt có thể làm giảm mặt khác. Nêu rõ đổi lấy điều gì. | The trade-off is speed versus depth. | Sự đánh đổi là tốc độ so với độ sâu. |
phrasal | push back on a request | phản hồi, phản đối một yêu cầu | Push back on a request nghĩa là đặt vấn đề trước yêu cầu. Push back a deadline nghĩa là lùi hạn. Giới từ on giúp phân biệt nghĩa. | I’d push back on adding work without moving the deadline. | Tôi sẽ không dễ chấp nhận thêm việc mà vẫn giữ nguyên hạn. | I’d raise a concern about the timing. mềm hơn.
phrase | We can do X, provided that Y. | Chúng tôi có thể làm X, với điều kiện Y. | Provided that phù hợp giao tiếp công việc và nêu điều kiện tương đối rõ. Trong giao tiếp, as long as thường tự nhiên hơn. | We can send one report by Friday, provided that you confirm which one today. | Chúng tôi giao một báo cáo trước thứ Sáu được nếu anh/chị xác nhận chọn báo cáo nào hôm nay. |
idiom | meet halfway | cả hai bên nhượng bộ để đạt thỏa thuận | Dùng khi các bên điều chỉnh kỳ vọng. Không nhất thiết chia đúng một nửa công việc. | Could we meet halfway and deliver the main report first? | Hai bên có thể nhượng bộ một chút và giao báo cáo chính trước không? |
    `, [
      choice('Bạn chấp nhận giao vào thứ Sáu nếu khách chọn ngay hôm nay. Chọn câu nêu rõ điều kiện.', ['We can deliver it Friday, provided that you confirm today.', 'We can deliver it Friday whether or not you confirm.', 'We won’t deliver it Friday even if you confirm.'], 'We can deliver it Friday, provided that you confirm today.', 'Provided that làm cho cam kết phụ thuộc vào xác nhận hôm nay.'),
      fill('Điền giới từ trong “thống nhất về phạm vi”. We need to agree ___ the scope first.', ['on'], 'Agree on đi với điều các bên cùng quyết định.'),
      choice('Bạn muốn nói nhóm có thể làm nhanh hơn nếu giảm chi tiết. Câu nào đúng ý?', ['There’s no limit on time or detail.', 'There’s a trade-off between speed and detail.', 'We’ve already covered the entire scope.'], 'There’s a trade-off between speed and detail.', 'Trade-off nói rõ được một lợi ích có thể phải bớt lợi ích khác.')
    ], task('Trả lời khách hàng muốn thêm ba báo cáo. Hỏi ưu tiên và đề nghị ngày giao cụ thể cho từng phần.',
      'Friday is possible for one report, provided that you tell us which one to prioritize today. We can deliver the other two on Tuesday. Does that meet your needs?', 'Thứ Sáu giao được một báo cáo nếu hôm nay anh/chị cho biết cần ưu tiên báo cáo nào. Hai báo cáo còn lại sẽ giao thứ Ba. Phương án đó đáp ứng nhu cầu của anh/chị không?', 'Nói rõ phần có thể làm.', 'Đặt một điều kiện hoặc nêu đánh đổi.', 'Chốt mốc cụ thể và mời khách xác nhận.'), [mw('trade-off'), cam('scope'), cam('provided-that', 'provided that')]),

  lesson('B2', 'vocab-reporting-results', 'Báo cáo kết quả thử nghiệm',
    'So sánh số liệu, chỉ rõ giới hạn và đề xuất bước tiếp.',
    'Trình bày kết quả có căn cứ và tránh nói chắc hơn dữ liệu cho phép.',
    ['A new sign-up form increased completion from 60% to 68% in a small trial. Explain the result and propose what to test next.', 'Mẫu đăng ký mới giúp tỷ lệ hoàn thành tăng từ 60% lên 68% trong một đợt thử nhỏ. Hãy giải thích kết quả và đề xuất bước thử tiếp theo.'], `
collocation | an increase of eight percentage points | mức tăng tám điểm phần trăm | Chênh lệch 68% trừ 60% là 8 điểm phần trăm. Nếu nói mức tăng tương đối so với 60%, con số là khoảng 13,3%. | We saw an increase of eight percentage points. | Chúng tôi ghi nhận mức tăng tám điểm phần trăm. |
phrase | The results suggest that … | Kết quả gợi ý rằng… | Suggest that giới thiệu kết luận có dấu hiệu hỗ trợ nhưng còn có thể thay đổi. Phù hợp với dữ liệu nhỏ hoặc ban đầu. | The results suggest that the shorter form is easier to finish. | Kết quả gợi ý rằng mẫu ngắn dễ hoàn thành hơn. | This may indicate that … nhấn mạnh vẫn còn khả năng khác.
contrast | evidence / proof | bằng chứng / sự chứng minh | Evidence là thông tin có sức hỗ trợ một nhận định. Proof thường mang mức chắc chắn cao hơn. Evidence thông thường không đếm được. | We have some evidence of improvement, but it isn’t proof that the form caused it. | Ta có một số bằng chứng cải thiện, nhưng chưa chứng minh mẫu là nguyên nhân. |
collocation | a small sample size | cỡ mẫu nhỏ | Sample size là số người hoặc quan sát trong mẫu. Dùng small khi con số ít và cho biết điều đó giới hạn kết luận thế nào. | A small sample size limits what we can conclude. | Cỡ mẫu nhỏ giới hạn kết luận ta có thể rút ra. |
phrasal | rule out | loại trừ một khả năng | Nói rule out an explanation khi có căn cứ bác bỏ. Dùng can’t rule out nếu chưa thể loại trừ. | We can’t rule out a seasonal effect. | Ta chưa thể loại trừ ảnh hưởng theo mùa. |
phrase | The next step would be to … | Bước tiếp theo có thể là… | Dùng trước đề xuất. Thêm phương pháp hoặc điều sẽ đo để đề xuất cụ thể. | The next step would be to repeat the test with more users. | Bước tiếp theo có thể là lặp lại thử nghiệm với nhiều người dùng hơn. |
    `, [
      choice('Tỷ lệ tăng từ 60% lên 68%. Chọn cách mô tả chênh lệch tuyệt đối.', ['an increase of sixty-eight points', 'an increase of eight percentage points', 'an increase of eight percent relative to 60%'], 'an increase of eight percentage points', 'Lấy 68 trừ 60 được 8 điểm phần trăm.'),
      fill('Hoàn thành cụm chỉ điều chưa loại trừ. We can’t rule ___ a seasonal effect.', ['out'], 'Rule out nghĩa là loại trừ một khả năng.'),
      choice('Cỡ mẫu nhỏ. Chọn câu báo cáo có mức chắc chắn phù hợp.', ['The results prove the change always works.', 'Everyone will finish the new form.', 'The results suggest an improvement, but we need more data.'], 'The results suggest an improvement, but we need more data.', 'Suggest trình bày dấu hiệu khả quan. Vế sau nêu giới hạn dữ liệu.')
    ], task('Viết bản cập nhật ba câu gồm số liệu, một hạn chế và bước thử tiếp theo.',
      'Completion rose from 60% to 68%, an increase of eight percentage points. The results are promising, but the small sample size limits what we can conclude. The next step would be to test the form with more users.', 'Tỷ lệ hoàn thành tăng từ 60% lên 68%, tức tám điểm phần trăm. Kết quả đáng khích lệ, nhưng cỡ mẫu nhỏ giới hạn kết luận. Bước tiếp theo có thể là thử mẫu với nhiều người hơn.', 'Dùng đúng đơn vị điểm phần trăm.', 'Nêu một hạn chế cụ thể.', 'Đề xuất một bước kiểm tra được.'), [cam('percentage-point'), cam('evidence'), cam('rule-out')]),

  lesson('C1', 'vocab-evidence-debate', 'Phản biện một đề xuất có nhiều bất định',
    'Đánh giá nguồn, nhượng bộ hợp lý và diễn đạt mức chắc chắn.',
    'Đưa ra phản biện có điều kiện, phân biệt điều kiện cần với điều thực sự đã biết.',
    ['A company wants to make a training tool compulsory after one team reports faster onboarding. You support testing it more widely but question whether the result can be generalized.', 'Một công ty muốn bắt buộc dùng công cụ đào tạo sau khi một nhóm báo nhân viên mới làm quen nhanh hơn. Bạn ủng hộ thử rộng hơn nhưng nghi ngờ có thể khái quát kết quả hiện tại.'], `
collocation | draw a firm conclusion | rút ra kết luận chắc chắn | Dùng firm khi kết luận có căn cứ vững. It would be premature to draw… diễn đạt kết luận lúc này còn sớm. | It would be premature to draw a firm conclusion from one team’s experience. | Còn quá sớm để rút kết luận chắc chắn từ trải nghiệm của một nhóm. |
contrast | anecdotal / representative | dựa vào trải nghiệm lẻ / có tính đại diện | Anecdotal mô tả thông tin dựa trên vài ví dụ hoặc lời kể. Representative mô tả mẫu phản ánh đáng kể nhóm lớn hơn. Không xem hai khái niệm là thước đo chân thật. | The feedback is encouraging, but it’s anecdotal rather than representative. | Ý kiến đó đáng khích lệ nhưng dựa vào vài trải nghiệm, nên chưa đại diện. |
phrase | That may be true. Even so, … | Điều đó có thể đúng. Dù vậy,… | Dùng để nhượng bộ một ý rồi quay lại vấn đề chính. Có thể tách thành hai câu để rõ khi trao đổi. | That may be true. Even so, we still need to compare onboarding across teams. | Điều đó có thể đúng. Dù vậy, ta vẫn cần so sánh quy trình làm quen giữa các nhóm. |
idiom | take something with a grain of salt | tiếp nhận một nhận định với sự dè dặt | Anh–Mỹ thường nói a grain of salt. Anh–Anh thường nói a pinch of salt. Dùng trong nói chuyện hoặc văn phong thân thiện. | I’d take that estimate with a grain of salt until we’ve checked the assumptions. | Tôi sẽ dè dặt với ước tính đó cho đến khi kiểm tra các giả định. | Treat that estimate with caution. phù hợp văn viết trang trọng.
collocation | account for differences | tính đến các khác biệt | Account for có thể nghĩa là giải thích hoặc tính đến. Với thiết kế thử nghiệm, nêu yếu tố cần kiểm soát hoặc so sánh. | The next study should account for differences in team size. | Nghiên cứu tiếp theo nên tính đến chênh lệch về quy mô nhóm. |
phrase | I’d support it on the condition that … | Tôi sẽ ủng hộ nếu đáp ứng điều kiện… | Cấu trúc này làm ranh giới ủng hộ rõ ràng. Dùng sau lời ghi nhận điểm tích cực, rồi nêu điều kiện đo được. | I’d support a wider pilot on the condition that we define success in advance. | Tôi sẽ ủng hộ thử rộng hơn với điều kiện thống nhất tiêu chí thành công trước. |
    `, [
      choice('Kết quả chỉ là lời kể của vài người. Chọn cách mô tả thận trọng.', ['a representative sample', 'anecdotal evidence', 'conclusive proof'], 'anecdotal evidence', 'Anecdotal evidence nói bằng chứng từ vài lời kể hoặc ví dụ riêng.'),
      fill('Dùng cụm có nghĩa “tính đến”. The analysis should ___ team size and prior experience.', ['account for'], 'Account for dùng khi muốn tính đến các yếu tố có thể ảnh hưởng kết quả.'),
      choice('Bạn viết báo cáo chính thức và muốn thay thành ngữ “take it with a grain of salt”. Chọn cách phù hợp.', ['Treat it with caution.', 'Throw the numbers away.', 'Take it personally.'], 'Treat it with caution.', 'Cụm này giữ sắc thái dè dặt và dùng được trong văn bản trang trọng.')
    ], task('Đáp lại đề xuất bắt buộc dùng công cụ. Ghi nhận một điểm mạnh, nêu một giới hạn và đưa một điều kiện để thử tiếp.',
      'The experience of the pilot team is encouraging. Even so, it would be premature to draw a firm conclusion from anecdotal evidence. I’d support a wider pilot if we account for differences in team size and agree on success criteria before it starts.', 'Trải nghiệm của nhóm thí điểm đáng khích lệ. Dù vậy, sẽ quá sớm để kết luận chắc chắn từ các trải nghiệm lẻ. Tôi ủng hộ thử rộng hơn nếu ta tính đến chênh lệch về quy mô nhóm và chốt tiêu chí thành công trước khi bắt đầu.', 'Ghi nhận bằng chứng hiện có.', 'Nêu vì sao chưa suy rộng được.', 'Đưa điều kiện cụ thể để thay đổi mức ủng hộ.'), [mw('anecdotal'), cam('representative'), mw('grain of salt')]),

  lesson('C1', 'vocab-precise-storytelling', 'Kể lại một quyết định đã thay đổi câu chuyện',
    'Thể hiện diễn biến, điểm ngoặt và suy ngẫm sau sự kiện.',
    'Kể chuyện bằng chi tiết chọn lọc và phân biệt trải nghiệm lúc đó với cách nhìn sau này.',
    ['You volunteered at a community event. A power cut interrupted the opening, and moving outside turned out to be the best part of the day. Retell what happened for a colleague who wasn’t there.', 'Bạn làm tình nguyện viên tại một sự kiện cộng đồng. Mất điện làm gián đoạn khai mạc, nhưng chuyển ra ngoài hóa ra lại là phần hay nhất trong ngày. Hãy kể lại cho đồng nghiệp vắng mặt.'], `
phrase | What began as X turned into Y. | Điều ban đầu là X lại trở thành Y. | Dùng để tóm tắt sự thay đổi có ý nghĩa. X và Y nên ngắn để người nghe theo được. | What began as an awkward delay turned into an outdoor concert. | Sự chậm trễ khó xử ban đầu lại thành một buổi hòa nhạc ngoài trời. |
collocation | a turning point | bước ngoặt | Chọn một thời điểm làm đổi hướng sự việc. Trong văn nói, The moment things changed was… là cách diễn giải trực tiếp. | The turning point came when a singer offered to perform outside. | Bước ngoặt đến khi một ca sĩ đề nghị biểu diễn ngoài trời. |
phrasal | come together | hình thành hoặc phối hợp thành công | Khi nói kế hoạch came together, các phần bắt đầu kết nối thành phương án khả thi. Khi chủ ngữ là people, có thể mang nghĩa cùng chung tay. | Once we moved the chairs outside, the plan started to come together. | Khi chuyển ghế ra ngoài, kế hoạch bắt đầu thành hình. |
contrast | eventually / possibly | cuối cùng / có thể | Eventually nói điều xảy ra sau một khoảng hoặc quá trình. Possibly chỉ khả năng chưa chắc. | We eventually found a place outside. It was possibly the best spot in town. | Cuối cùng chúng tôi tìm được một chỗ ngoài trời. Có lẽ đó là chỗ đẹp nhất thị trấn. |
idiom | make the best of a bad situation | tận dụng tốt nhất hoàn cảnh bất lợi | Dùng khi không thể bỏ khó khăn ngay, nhưng tìm cách tạo kết quả tốt. Không đồng nghĩa phủ nhận khó khăn. | We made the best of a bad situation by asking the acoustic duo to start first. | Chúng tôi tận dụng tốt tình thế bất lợi bằng cách nhờ bộ đôi acoustic mở màn. |
phrase | In hindsight, … | Nhìn lại thì… | Dùng để phân biệt suy nghĩ hiện tại với điều bạn biết lúc đó. Sau cụm này, nêu điều bạn nhận ra khi xem lại sự việc. | In hindsight, we should have had an outdoor plan from the start. | Nhìn lại thì chúng tôi nên chuẩn bị phương án ngoài trời ngay từ đầu. | Looking back, … tương đương và tự nhiên trong kể chuyện.
    `, [
      choice('Bạn muốn nói tìm được chỗ sau khi đã chờ đợi và tìm kiếm. Chọn từ phù hợp.', ['possibly', 'eventually', 'occasionally'], 'eventually', 'Eventually chỉ kết quả xảy ra sau một quá trình.'),
      fill('Hoàn thành cụm chỉ “bước ngoặt”. The ___ point came when the neighbors brought chairs.', ['turning'], 'Turning point nói thời điểm sự việc đổi hướng.'),
      choice('Chọn câu có suy ngẫm chỉ nhận ra sau sự kiện.', ['In hindsight, the delay gave us time to plan.', 'Possible delays include a power cut.', 'The event will start on time.'], 'In hindsight, the delay gave us time to plan.', 'In hindsight đánh dấu nhận định có được khi nhìn lại.')
    ], task('Kể lại một sự cố và quyết định đã cứu tình huống trong bốn đến sáu câu. Kết lại bằng điều bạn nhận ra khi nhìn lại.',
      'What began as a power cut turned into an outdoor concert. The turning point came when a singer offered to start without a microphone. We carried the chairs outside, and the plan started to come together. In hindsight, the audience remembered how we adapted more than they remembered the delay.', 'Việc ban đầu là một lần mất điện lại trở thành buổi hòa nhạc ngoài trời. Bước ngoặt đến khi một ca sĩ đề nghị hát mở màn không cần micro. Chúng tôi bê ghế ra ngoài và kế hoạch bắt đầu thành hình. Nhìn lại, khán giả nhớ cách chúng tôi ứng biến hơn là nhớ việc phải chờ.', 'Cho người nghe biết bối cảnh nhanh.', 'Chỉ ra một điểm ngoặt và hệ quả.', 'Tách thời điểm xảy ra khỏi suy ngẫm sau đó.'), [cam('turning-point'), cam('hindsight'), cam('eventually')])
];
