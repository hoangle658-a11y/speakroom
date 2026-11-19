const models = (...pairs) => pairs.map(([en, vi]) => ({ en, vi }));

export const everydayAlternatives = {
  introductions: [
    models(['Hello! My name is Minh.', 'Xin chào! Mình tên là Minh.'], ['Hey, I’m An. Good to meet you.', 'Chào bạn, mình là An. Rất vui được gặp bạn.']),
    models(['I’m from Da Nang, in central Vietnam.', 'Mình đến từ Đà Nẵng, ở miền Trung Việt Nam.'], ['I grew up in Hanoi. What about you?', 'Mình lớn lên ở Hà Nội. Còn bạn?']),
    models(['I work at a small hotel.', 'Mình làm ở một khách sạn nhỏ.'], ['I’m studying computer science.', 'Mình đang học ngành khoa học máy tính.']),
    models(['I usually play badminton with friends.', 'Mình thường chơi cầu lông với bạn bè.'], ['I enjoy cooking new dishes.', 'Mình thích nấu thử các món mới.'])
  ],
  coffee: [
    models(['A hot chocolate for me, please.', 'Cho mình một ly sô-cô-la nóng nhé.'], ['Can I get an iced tea?', 'Cho mình một ly trà đá được không?']),
    models(['I’ll have a medium.', 'Mình chọn ly cỡ vừa.'], ['Could I get a large one?', 'Cho mình ly cỡ lớn được không?']),
    models(['For here, thanks.', 'Mình dùng tại chỗ, cảm ơn.'], ['Can I get that to go?', 'Cho mình mang đi được không?']),
    models(['I have cash. Here you are.', 'Mình có tiền mặt. Gửi bạn này.'], ['Can I tap my phone here?', 'Mình chạm điện thoại ở đây được không?'])
  ],
  directions: [
    models(['Yes, where’s the train station?', 'Có ạ, cho mình hỏi ga tàu ở đâu?'], ['I’m looking for the train station. Could you point me in the right direction?', 'Mình đang tìm ga tàu. Bạn chỉ hướng giúp mình được không?']),
    models(['Yes, could you repeat it a bit more slowly?', 'Vâng, bạn có thể nói lại chậm hơn một chút không?'], ['No, thanks. Straight ahead, then left. I’ve got it.', 'Thôi, cảm ơn. Đi thẳng rồi rẽ trái. Mình hiểu rồi.']),
    models(['How far is it from here?', 'Từ đây đến đó bao xa?'], ['Is it within walking distance?', 'Từ đây đi bộ đến đó được không?']),
    models(['Thanks a lot. That was really helpful.', 'Cảm ơn bạn nhiều. Bạn giúp mình nhiều lắm.'], ['I appreciate it. Have a nice day!', 'Mình rất cảm kích. Chúc bạn một ngày vui vẻ!'])
  ],
  shopping: [
    models(['I’m looking for a shirt like this one. What’s the price?', 'Mình đang tìm một chiếc áo như thế này. Giá bao nhiêu nhỉ?'], ['How much does this shirt cost?', 'Chiếc áo này giá bao nhiêu?']),
    models(['I usually wear a small.', 'Mình thường mặc cỡ nhỏ.'], ['Could I see a size large, please?', 'Cho mình xem chiếc cỡ lớn được không?']),
    models(['Sure. May I try it on here?', 'Có ạ. Mình mặc thử ở đây được không?'], ['I’d like to try it on. Is the fitting room free?', 'Mình muốn mặc thử. Phòng thử đồ có trống không?']),
    models(['I’m good for now, thanks.', 'Tạm thời mình đủ rồi, cảm ơn bạn.'], ['Could you also check if it comes in blue?', 'Bạn cũng kiểm tra giúp mình xem có màu xanh dương không nhé?'])
  ],
  'daily-life': [
    models(['I wake up at six on weekdays.', 'Ngày thường mình thức dậy lúc sáu giờ.'], ['Around eight, unless I have an early shift.', 'Khoảng tám giờ, trừ khi mình phải làm ca sớm.']),
    models(['No. I get something to eat on the way.', 'Không. Mình mua thứ gì đó ăn trên đường đi.'], ['Most days, yes. I make toast and coffee.', 'Hầu hết các ngày đều vậy. Mình làm bánh mì nướng và pha cà phê.']),
    models(['I often go to the gym with a coworker.', 'Mình thường đi tập với một đồng nghiệp.'], ['I pick up my daughter and we walk home together.', 'Mình đón con gái rồi hai mẹ con đi bộ về nhà.']),
    models(['I’m usually in bed by ten.', 'Mình thường lên giường muộn nhất lúc mười giờ.'], ['Around midnight on Fridays.', 'Thứ Sáu thì khoảng nửa đêm.'])
  ],
  weekend: [
    models(['I’m busy in the morning, but I’m free after lunch.', 'Sáng mình bận, nhưng sau bữa trưa thì rảnh.'], ['Sorry, I can’t do Saturday. How about Sunday?', 'Thứ Bảy mình không đi được. Chủ nhật thì sao?']),
    models(['Could we do Sunday morning?', 'Mình gặp nhau sáng Chủ nhật được không?'], ['How about four on Saturday?', 'Bốn giờ thứ Bảy thì sao?']),
    models(['We could watch a movie.', 'Mình có thể đi xem phim.'], ['How about taking a walk in the park?', 'Mình đi dạo trong công viên nhé?']),
    models(['Let’s meet at the bus station.', 'Mình gặp nhau ở bến xe buýt nhé.'], ['I can meet you outside the café.', 'Mình gặp bạn ở ngoài quán cà phê nhé.'])
  ],
  airport: [
    models(['Sure. Here you are.', 'Vâng. Hộ chiếu của tôi đây.'], ['Certainly. Here’s my passport.', 'Vâng ạ. Hộ chiếu của tôi đây.']),
    models(['No, I only have a carry-on.', 'Không ạ, tôi chỉ có hành lý xách tay.'], ['I need to check in two suitcases.', 'Tôi cần ký gửi hai va-li.']),
    models(['I’d prefer an aisle seat, if there’s one available.', 'Tôi muốn ghế cạnh lối đi nếu còn chỗ.'], ['Either is fine with me.', 'Ghế nào cũng được ạ.']),
    models(['Which gate is it, please?', 'Cho tôi hỏi ở cửa nào ạ?'], ['Could you tell me when boarding begins?', 'Cho tôi hỏi mấy giờ bắt đầu lên máy bay được không?'])
  ],
  phone: [
    models(['Hello. Could I book an appointment to see a doctor?', 'Xin chào. Tôi đặt lịch khám được không ạ?'], ['I’m calling to schedule a visit.', 'Tôi gọi để đặt lịch đến khám ạ.']),
    models(['Tuesday at ten would be great.', 'Mười giờ thứ Ba thì rất tiện.'], ['I can come on Wednesday at two.', 'Tôi có thể đến lúc hai giờ thứ Tư.']),
    models(['It’s Nguyen Thu Ha.', 'Tôi là Nguyễn Thu Hà.'], ['The name is Mai Tran.', 'Tôi tên là Trần Mai.']),
    models(['Could you repeat the time for me?', 'Bạn nhắc lại giờ giúp tôi nhé?'], ['Yes, what’s the clinic’s address?', 'Có ạ, cho tôi hỏi địa chỉ phòng khám?'])
  ],
  interview: [
    models(['I’ve worked in event operations for three years. I’m interested in applying those planning skills to longer projects.', 'Tôi đã làm công việc vận hành sự kiện ba năm. Tôi muốn áp dụng kỹ năng lập kế hoạch vào các dự án dài hơn.'], ['I coordinated schedules and budgets at a nonprofit. This role appeals to me because I could do similar work across multiple departments.', 'Tôi từng điều phối lịch và ngân sách ở một tổ chức phi lợi nhuận. Vị trí này thu hút tôi vì tôi có thể làm công việc tương tự với nhiều bộ phận.']),
    models(['Testing took longer than planned. I updated the schedule, moved two tasks to another team, and let the client know what would ship first.', 'Khâu kiểm thử mất nhiều thời gian hơn dự kiến. Tôi cập nhật lịch, chuyển hai việc cho nhóm khác và báo khách phần nào sẽ giao trước.'], ['When a designer fell ill, I checked which deliverables we could simplify. The team met the deadline by cutting one optional section.', 'Khi một nhân viên thiết kế bị ốm, tôi kiểm tra xem có thể đơn giản hóa hạng mục nào. Nhóm kịp hạn sau khi bỏ một phần tùy chọn.']),
    models(['I ask both teams which deadlines are fixed. Then I suggest a plan that protects the most urgent work.', 'Tôi hỏi cả hai nhóm hạn nào cố định. Sau đó tôi đề xuất kế hoạch giữ được những việc gấp nhất.'], ['I compare the impact of each request and share the trade-offs before asking the project owner to decide.', 'Tôi so sánh tác động của từng yêu cầu, nêu các đánh đổi rồi nhờ người phụ trách dự án quyết định.']),
    models(['I’m improving my budget forecasts. I compare them with actual spending each month so I can spot patterns.', 'Tôi đang cải thiện khả năng dự báo ngân sách. Mỗi tháng tôi so sánh với chi tiêu thực tế để tìm ra quy luật.'], ['I’m working on giving clearer feedback. I write down one specific example before each check-in.', 'Tôi đang tập góp ý rõ ràng hơn. Trước mỗi buổi trao đổi, tôi ghi ra một ví dụ cụ thể.']),
    models(['Which departments would I work with most often?', 'Tôi sẽ thường xuyên làm việc với những bộ phận nào?'], ['How does the team handle changes to project scope?', 'Nhóm xử lý thay đổi phạm vi dự án thế nào?'])
  ],
  opinions: [
    models(['I’d support a trial, especially for people who need quiet time to concentrate.', 'Mình ủng hộ việc thử, nhất là đối với người cần thời gian yên tĩnh để tập trung.'], ['I have reservations. It’s easier to resolve urgent issues when everyone is together.', 'Mình hơi băn khoăn. Khi mọi người cùng có mặt, việc xử lý vấn đề gấp dễ hơn.']),
    models(['We could pair every new hire with a mentor who’s available on chat.', 'Ta có thể ghép mỗi người mới với một người hướng dẫn sẵn sàng hỗ trợ qua tin nhắn.'], ['I’d schedule short check-ins during the first two weeks so nobody has to wait for help.', 'Mình sẽ xếp các buổi trao đổi ngắn trong hai tuần đầu để không ai phải chờ hỗ trợ.']),
    models(['I’d give people the choice as long as someone from each team is available in person.', 'Mình sẽ cho mọi người tự chọn miễn là mỗi nhóm có người làm việc trực tiếp.'], ['Shared days make more sense for us. We could use them for work that’s easier face to face.', 'Ngày chung hợp với nhóm hơn. Ta có thể dành ngày đó cho những việc dễ làm trực tiếp.']),
    models(['I’d survey the team and check whether projects are still meeting their deadlines.', 'Mình sẽ khảo sát cả nhóm và xem dự án có còn đúng hạn không.'], ['We could track how long it takes people to get help and compare that with the month before.', 'Ta có thể theo dõi thời gian mọi người cần để được hỗ trợ rồi so sánh với tháng trước.']),
    models(['I’d propose a short pilot for one team, with a review date already on the calendar.', 'Mình đề xuất thử trong thời gian ngắn với một nhóm và đặt sẵn lịch đánh giá.'], ['Let’s ask the team for feedback on the draft, then choose a start date.', 'Mình lấy ý kiến cả nhóm về bản dự thảo rồi chọn ngày bắt đầu nhé.'])
  ],
  presentation: [
    models(['About four in ten visitors left the form unfinished. We tested a shorter version to see whether that helped.', 'Khoảng bốn trên mười người rời đi khi chưa điền xong. Nhóm thử mẫu ngắn hơn để xem có cải thiện không.'], ['The sign-up process asked for a lot of information up front. We wanted to see whether fewer fields made it easier to finish.', 'Khâu đăng ký yêu cầu quá nhiều thông tin ngay từ đầu. Nhóm muốn biết liệu ít trường hơn có giúp người dùng điền xong dễ hơn không.']),
    models(['Seventy-two percent completed the new form, up from sixty percent with the old one.', 'Bảy mươi hai phần trăm điền xong mẫu mới, so với sáu mươi phần trăm ở mẫu cũ.'], ['We saw a twelve percentage point increase in completions, from 60% to 72%.', 'Tỷ lệ hoàn tất tăng mười hai điểm phần trăm, từ 60% lên 72%.']),
    models(['I’d be cautious about generalizing from this sample. The next test should include more mobile users.', 'Tôi sẽ thận trọng trước khi khái quát từ mẫu này. Lần thử tiếp theo nên có thêm người dùng thiết bị di động.'], ['It’s encouraging, but too early to call it conclusive. I’d test again with a more diverse sample.', 'Kết quả đáng khích lệ, nhưng còn quá sớm để kết luận. Tôi sẽ thử lại với một mẫu đa dạng hơn.']),
    models(['It could increase the support team’s workload if they have to ask for details later.', 'Khối lượng công việc của nhóm hỗ trợ có thể tăng nếu họ phải hỏi lại thông tin sau đó.'], ['Yes. I’d track how often staff need to contact customers to fill in missing information.', 'Có. Tôi sẽ theo dõi tần suất nhân viên cần liên hệ khách để bổ sung thông tin còn thiếu.']),
    models(['I’d define what counts as success, then agree with support on which requests to track.', 'Tôi sẽ xác định thế nào là thành công rồi thống nhất với nhóm hỗ trợ những yêu cầu nào cần theo dõi.'], ['I’d plan a larger test and decide up front how we’ll measure both sign-ups and support workload.', 'Tôi sẽ lập kế hoạch thử nghiệm lớn hơn, đồng thời thống nhất trước cách đo cả lượt đăng ký lẫn khối lượng hỗ trợ.'])
  ]
};

function turn([prompt, promptVi], responses, hint, match, [react, reactVi], glossary) {
  const [{ en: answer, vi: answerVi }, ...alternatives] = responses;
  return { prompt, promptVi, answer, answerVi, alternatives, hint, matches: [match], react, reactVi, ...(glossary && { glossary }) };
}

export const everydayExtensions = {
  introductions: [
    turn(['Oh, before you go, is this your first English class here?', 'À, trước khi bạn đi, đây có phải lớp tiếng Anh đầu tiên của bạn ở đây không?'],
      models(['Yes, it’s my first class here.', 'Ừ, đây là buổi đầu của mình.'], ['No, I took a class here last year.', 'Không, năm ngoái mình từng học ở đây.'], ['I’ve been here once before.', 'Mình từng đến đây một lần rồi.']),
      'Dùng “It’s my first…” hoặc kể bạn đã học ở đây khi nào.', /\b(?:yes|no|first|class|here|before)\b/i, ['I hope you like it.', 'Hy vọng bạn thích lớp này.']),
    turn(['What made you decide to study English?', 'Điều gì khiến bạn quyết định học tiếng Anh?'],
      models(['I want to talk to people when I travel.', 'Mình muốn trò chuyện với mọi người khi đi du lịch.'], ['I need it for my job at a hotel.', 'Mình cần tiếng Anh cho công việc khách sạn.'], ['I’d love to watch movies without subtitles.', 'Mình rất muốn xem phim mà không cần phụ đề.']),
      'Nói lý do bằng “I want to…” hoặc “I need it for…”.', /\b(?:want|need|love|travel|job|subtitles|work|because)\b/i, ['That’s a good reason.', 'Lý do hay đấy.']),
    turn(['What’s hardest for you in English right now?', 'Lúc này phần nào của tiếng Anh khó nhất với bạn?'],
      models(['Speaking is hard for me.', 'Mình thấy nói khó.'], ['I find listening hard when people talk fast.', 'Mình thấy nghe khó khi mọi người nói nhanh.'], ['I get stuck when I have to use the past tense.', 'Mình hay bí khi phải dùng thì quá khứ.']),
      'Nêu một kỹ năng hoặc tình huống bằng “I find … hard”.', /\b(?:speaking|listening|reading|writing|grammar|tense|words|pronunciation|hard)\b/i, ['I know the feeling.', 'Mình hiểu cảm giác đó.']),
    turn(['The teacher says we need a partner. Want to practice together?', 'Giáo viên bảo mình cần làm theo cặp. Bạn muốn luyện cùng mình không?'],
      models(['Sure, let’s work together.', 'Được chứ, mình làm cùng nhau nhé.'], ['Yes, thanks for asking!', 'Có chứ, cảm ơn bạn đã rủ!'], ['I already have a partner, but we can practice later.', 'Mình có bạn cùng cặp rồi, nhưng lát nữa có thể luyện cùng nhau.']),
      'Nhận lời bằng “Sure, let’s…” hoặc đề xuất lúc khác.', /\b(?:sure|yes|together|partner|later|let[’']?s)\b/i, ['Sounds good to me.', 'Mình thấy được đấy.']),
    turn(['Is there a day you could practice after class?', 'Bạn có thể luyện thêm sau giờ học vào ngày nào không?'],
      models(['I’m free after class on Tuesday.', 'Mình rảnh sau giờ học thứ Ba.'], ['Thursday works best for me.', 'Thứ Năm tiện nhất cho mình.'], ['How about next Monday?', 'Thứ Hai tới thì sao?']),
      'Nêu ngày rảnh bằng “I’m free on…” hoặc “How about…?”.', /\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekend)\b/i, ['I’ll check my schedule.', 'Để mình xem lại lịch nhé.']),
    turn(['Can I message you through the class group?', 'Mình nhắn bạn qua nhóm lớp được không?'],
      models(['Sure, just look for Linh in the group.', 'Được, bạn tìm tên Linh trong nhóm nhé.'], ['Yes, I’ll send you a message first.', 'Được, mình nhắn cho bạn trước.'], ['I’m not in the group yet. Can you add me?', 'Mình chưa vào nhóm. Bạn thêm mình được không?']),
      'Xác nhận hoặc nhờ thêm vào nhóm bằng “Can you add me?”.', /\b(?:yes|sure|group|message|add me)\b/i, ['Great. Talk soon!', 'Tốt quá. Nói chuyện sau nhé!'])
  ],
  coffee: [
    turn(['Before I start your drink, can I get a name for the order?', 'Trước khi pha, cho mình xin tên để ghi vào đơn nhé?'],
      models(['It’s Linh.', 'Mình tên Linh.'], ['Put it under Minh, please.', 'Ghi tên Minh giúp mình nhé.'], ['The name is An.', 'Mình tên An.']),
      'Cho tên bằng “It’s…” hoặc “Put it under…”.', /\b(?:it[’']?s|under|name|linh|minh|an)\b/i, ['Thanks, I’ve got it.', 'Cảm ơn, mình ghi rồi.']),
    turn(['Would you like regular milk or oat milk?', 'Bạn muốn sữa thường hay sữa yến mạch?'],
      models(['Oat milk, please.', 'Cho mình sữa yến mạch nhé.'], ['Regular milk is fine.', 'Sữa thường được rồi.'], ['Can I have it without milk?', 'Mình gọi không sữa được không?']),
      'Chọn sữa hoặc dùng “without milk” để gọi không sữa.', /\b(?:milk|without|oat|regular)\b/i, ['I’ll mark that on the order.', 'Mình sẽ ghi vào đơn.']),
    turn(['Do you want anything from the bakery case while you wait?', 'Bạn có muốn gọi thêm gì trong tủ bánh trong lúc chờ không?'],
      models(['Yes, I’ll take a blueberry muffin.', 'Có, cho mình một bánh muffin việt quất.'], ['Could I add one croissant?', 'Cho mình thêm một bánh sừng bò được không?'], ['No, just the drink, thanks.', 'Không, mình chỉ lấy đồ uống thôi, cảm ơn.']),
      'Gọi thêm bằng “Could I add…?” hoặc nói “Just the drink”.', /\b(?:muffin|croissant|pastry|cake|drink|add|no|nothing)\b/i, ['All right.', 'Được rồi.']),
    turn(['Would you like a printed receipt?', 'Bạn có muốn lấy hóa đơn giấy không?'],
      models(['Yes, please. I need it for work.', 'Có, mình cần để nộp cho chỗ làm.'], ['No, thanks. I don’t need a receipt.', 'Không, cảm ơn, mình không cần hóa đơn.'], ['Could you email it to me instead?', 'Bạn gửi qua email cho mình được không?']),
      'Nói có, không, hoặc hỏi “Could you email it?”.', /\b(?:yes|no|receipt|email|print)\b/i, ['No problem.', 'Được thôi.']),
    turn(['You can pick up your drink at the far end of the counter. Can you see it from here?', 'Bạn lấy đồ uống ở đầu quầy bên kia. Từ đây bạn có thấy chỗ đó không?'],
      models(['Yes, I see it next to the napkins.', 'Có, mình thấy chỗ đó cạnh khăn giấy.'], ['Do you mean the end by the window?', 'Ý bạn là đầu quầy cạnh cửa sổ à?'], ['I’m not sure. Could you point it out?', 'Mình chưa chắc. Bạn chỉ giúp mình nhé?']),
      'Xác nhận hoặc nhờ chỉ bằng “Could you point it out?”.', /\b(?:yes|see|napkins|window|point|where|counter)\b/i, ['It’s just beside the napkins.', 'Ngay cạnh khăn giấy nhé.'], { prompt: { 'pick up': ['đến lấy đồ đã gọi', 'pick up'], 'far end': ['đầu bên kia', 'end'] } }),
    turn(['Your drink’s ready. Do you need a straw or anything else?', 'Đồ uống của bạn xong rồi. Bạn có cần ống hút hay gì thêm không?'],
      models(['A straw would be great, thanks.', 'Cho mình một ống hút nhé, cảm ơn.'], ['Could I get a napkin, please?', 'Cho mình một tờ khăn giấy được không?'], ['No, I’m all set. Thanks!', 'Không, mình đủ rồi. Cảm ơn nhé!']),
      'Xin thêm một món bằng “Could I get…?” hoặc từ chối lịch sự.', /\b(?:straw|napkin|no|thanks|all set)\b/i, ['Enjoy your drink!', 'Chúc bạn uống ngon miệng!'])
  ],
  directions: [
    turn(['Wait, if you’ve got a suitcase, would you prefer a route with no stairs?', 'Khoan, nếu bạn có va-li, bạn có muốn đi đường không có cầu thang không?'],
      models(['Yes, a route with no stairs would help.', 'Có, đường không có cầu thang sẽ tiện hơn.'], ['No, stairs are fine for me.', 'Không, mình đi cầu thang được.'], ['Is there an elevator near the entrance?', 'Gần lối vào có thang máy không?']),
      'Xác nhận nhu cầu hoặc hỏi vị trí thang máy.', /\b(?:yes|no|stairs|elevator|lift|route)\b/i, ['Either way, there’s a step-free entrance on the main road.', 'Dù sao thì cũng có lối vào không bậc thang ở đường lớn.'], { prompt: { 'with no stairs': ['không có cầu thang', 'stairs'] } }),
    turn(['The main road is just ahead. Do you see the pharmacy on the corner?', 'Đường lớn ở ngay phía trước. Bạn có thấy hiệu thuốc ở góc đường không?'],
      models(['Yes, the one with the green sign.', 'Có, chỗ có biển màu xanh lá.'], ['Is it the shop on the left?', 'Có phải cửa hàng bên trái không?'], ['I don’t see it yet. Can you point to it?', 'Mình chưa thấy. Bạn chỉ giúp mình được không?']),
      'Mô tả dấu hiệu nhận biết hoặc nhờ chỉ hiệu thuốc.', /\b(?:yes|see|sign|left|right|point|pharmacy|shop)\b/i, ['Look for the green sign on the left.', 'Tìm biển màu xanh lá bên trái nhé.']),
    turn(['Walk past the pharmacy and keep going. Is there anything you want to double-check?', 'Đi qua hiệu thuốc và tiếp tục đi. Bạn có muốn kiểm tra lại điều gì không?'],
      models(['Do I need to cross the road there?', 'Đến đó có cần sang đường không?'], ['Should I stay on this side of the street?', 'Mình cứ đi bên này đường à?'], ['Can I cross at the lights?', 'Mình sang đường ở chỗ đèn giao thông được không?']),
      'Xác nhận cách sang đường bằng “Do I need to cross…?”.', /\b(?:cross|road|street|side|lights)\b/i, ['Yes, cross at the lights and stay on that side.', 'Đúng rồi, sang ở chỗ đèn giao thông rồi đi tiếp bên đó.']),
    turn(['The station has two entrances. Which one do you think you’ll see first?', 'Nhà ga có hai lối vào. Bạn nghĩ mình sẽ thấy lối nào trước?'],
      models(['Probably the entrance on the main road.', 'Chắc là lối vào trên đường lớn.'], ['Is it the entrance by the bank?', 'Có phải lối vào cạnh ngân hàng không?'], ['I’ll look for the entrance with the ramp.', 'Mình sẽ tìm lối vào có đường dốc.']),
      'Nhắc lại vị trí hoặc dấu hiệu bạn sẽ tìm.', /\b(?:entrance|main road|bank|ramp)\b/i, ['Exactly. The one by the bank has a ramp.', 'Chính xác. Lối cạnh ngân hàng có đường dốc.']),
    turn(['Once you’re inside, the ticket machines are on your right. Are you buying a ticket there?', 'Vào bên trong, máy bán vé ở bên phải. Bạn định mua vé ở đó à?'],
      models(['Yes, can I pay by card at the machine?', 'Có, mình trả bằng thẻ ở máy được không?'], ['I already have a ticket on my phone.', 'Mình có vé trên điện thoại rồi.'], ['I’ll buy one there. Is the screen in English?', 'Mình sẽ mua ở đó. Màn hình có tiếng Anh không?']),
      'Nói bạn đã có vé hoặc hỏi cách dùng máy bán vé.', /\b(?:yes|ticket|machine|card|english|screen)\b/i, ['The machines have an English option and take cards.', 'Máy có lựa chọn tiếng Anh và nhận thẻ.']),
    turn(['Can you tell me the route back in your own words?', 'Bạn nhắc lại đường đi theo cách của mình được không?'],
      models(['Straight ahead, then left at the lights. The station is by the bank.', 'Đi thẳng, rồi rẽ trái ở đèn giao thông. Ga ở cạnh ngân hàng.'], ['I’ll pass the pharmacy and look for the ramp near the bank.', 'Mình sẽ đi qua hiệu thuốc và tìm đường dốc cạnh ngân hàng.'], ['I cross at the lights and use the entrance on the main road.', 'Mình sang ở đèn giao thông rồi vào lối trên đường lớn.']),
      'Dùng một hoặc hai mốc như “the lights”, “the pharmacy”, hoặc “the bank”.', /\b(?:lights|pharmacy|bank|entrance|main road|ramp)\b/i, ['You’ve got it. Safe travels!', 'Bạn nhớ đúng rồi. Chúc đi đường an toàn!'])
  ],
  shopping: [
    turn(['How does the shirt fit now that you’ve tried it on?', 'Sau khi mặc thử, bạn thấy áo vừa thế nào?'],
      models(['It’s a little tight around the shoulders.', 'Áo hơi chật ở vai.'], ['It fits well, but the sleeves are a bit long.', 'Áo vừa, chỉ có tay áo hơi dài.'], ['It feels too loose for me.', 'Mình thấy áo rộng quá.']),
      'Mô tả áo bằng “tight”, “loose” hoặc “It fits well”.', /\b(?:tight|loose|fit|fits|sleeves|long|short)\b/i, ['Thanks for letting me know.', 'Cảm ơn bạn đã nói nhé.'], { prompt: { 'how does the shirt fit': ['áo mặc có vừa không', 'fit'], 'tried it on': ['đã mặc thử', 'try on'] } }),
    turn(['Would you like to try another size or style?', 'Bạn muốn thử cỡ hoặc kiểu khác không?'],
      models(['Could I try one size up?', 'Mình thử lớn hơn một cỡ được không?'], ['I’d like to try a different style.', 'Mình muốn thử kiểu khác.'], ['Can I see the same shirt in a smaller size?', 'Cho mình xem cùng kiểu áo này cỡ nhỏ hơn được không?']),
      'Đề nghị bằng “Could I try one size up?” hoặc nêu kiểu khác.', /\b(?:size|style|smaller|bigger|larger|try)\b/i, ['I’ll check what we have on the rack.', 'Để mình xem trên giá còn mẫu nào nhé.']),
    turn(['This style also comes in navy and white. Which would you like to see?', 'Kiểu này còn có màu xanh đậm và trắng. Bạn muốn xem màu nào?'],
      models(['Could I see the navy one?', 'Cho mình xem chiếc xanh đậm được không?'], ['White would go better with my jeans.', 'Màu trắng sẽ hợp quần jeans của mình hơn.'], ['May I see both before I choose?', 'Mình xem cả hai trước khi chọn được không?']),
      'Chọn “navy”, “white” hoặc xin xem cả hai với “both”.', /\b(?:navy|white|both|blue|color|colour)\b/i, ['Here are the two colors side by side.', 'Đây là hai màu đặt cạnh nhau nhé.']),
    turn(['Have you decided which one you’ll take?', 'Bạn đã chọn lấy chiếc nào chưa?'],
      models(['Yes, I’ll take the navy shirt.', 'Có, mình lấy áo xanh đậm.'], ['I think I’ll buy the white one.', 'Mình nghĩ sẽ mua chiếc màu trắng.'], ['I’ll stick with the first one I tried.', 'Mình lấy chiếc đầu tiên đã thử.']),
      'Chốt lựa chọn bằng “I’ll take…” hoặc “I think I’ll buy…”.', /\b(?:take|buy|navy|white|stick with|first)\b/i, ['I can ring that up for you.', 'Mình tính tiền cho bạn nhé.']),
    turn(['Before you pay, do you have any questions about exchanges?', 'Trước khi thanh toán, bạn có muốn hỏi về đổi hàng không?'],
      models(['How long do I have to exchange it?', 'Mình được đổi trong bao lâu?'], ['Do I need to keep the receipt?', 'Mình có cần giữ hóa đơn không?'], ['Could I exchange it for a different size later?', 'Sau này mình đổi sang cỡ khác được không?']),
      'Hỏi thời hạn hoặc điều kiện đổi hàng.', /\b(?:exchange|return|receipt|how long|size)\b/i, ['You have thirty days. Keep the receipt and tags.', 'Bạn có ba mươi ngày. Nhớ giữ hóa đơn và thẻ áo.']),
    turn(['Would you like a bag for the shirt?', 'Bạn có muốn lấy túi đựng áo không?'],
      models(['Yes, a small bag would be great.', 'Có, cho mình một túi nhỏ nhé.'], ['No, thanks. I brought my own bag.', 'Không, cảm ơn. Mình có túi riêng rồi.'], ['A paper bag, please, if you have one.', 'Cho mình túi giấy nếu có nhé.']),
      'Xác nhận bạn có cần túi hoặc muốn loại túi nào.', /\b(?:yes|no|bag|paper|thanks)\b/i, ['All set. Have a good afternoon!', 'Xong rồi nhé. Chúc bạn buổi chiều vui!'])
  ],
  'daily-life': [
    turn(['I’m curious about the rest of your day. How do you get to work or school?', 'Mình tò mò về phần còn lại trong ngày của bạn. Bạn đi làm hoặc đi học bằng gì?'],
      models(['I take the bus to work.', 'Mình đi làm bằng xe buýt.'], ['I cycle when the weather’s nice.', 'Trời đẹp thì mình đạp xe.'], ['I live close by, so I usually walk.', 'Mình ở gần nên thường đi bộ.']),
      'Dùng “I take…”, “I cycle” hoặc “I walk”.', /\b(?:take|bus|train|bike|cycle|walk|drive|car|ride)\b/i, ['That gives me a picture of your morning.', 'Mình hình dung ra buổi sáng của bạn rồi.']),
    turn(['How long does it usually take you to get there?', 'Bạn thường mất bao lâu để tới đó?'],
      models(['It takes about twenty minutes.', 'Mất khoảng hai mươi phút.'], ['About half an hour when there’s traffic.', 'Khoảng nửa tiếng khi đông xe.'], ['It’s only a ten-minute walk.', 'Đi bộ chỉ mất mười phút.']),
      'Dùng “It takes about…” cùng số phút.', /\b(?:minutes?|half an hour|hour|takes about|ten[- ]minute)\b/i, ['Got it.', 'Mình hiểu rồi.']),
    turn(['Do you usually bring lunch or buy it somewhere?', 'Bạn thường mang cơm trưa hay mua ở đâu đó?'],
      models(['I bring lunch from home most days.', 'Hầu hết các ngày mình mang cơm từ nhà.'], ['I buy lunch near the office.', 'Mình mua đồ ăn trưa gần văn phòng.'], ['I bring leftovers when I have them.', 'Có đồ ăn còn lại thì mình mang đi.']),
      'Trả lời bằng “I bring lunch…” hoặc “I buy lunch…”.', /\b(?:lunch|bring|buy|leftovers|office|canteen)\b/i, ['Nice. I usually bring something from home too.', 'Hay đấy. Mình cũng thường mang đồ ăn từ nhà.']),
    turn(['What chores do you usually do during the week?', 'Bạn thường làm việc nhà nào trong tuần?'],
      models(['I do the dishes after dinner.', 'Mình rửa bát sau bữa tối.'], ['I take out the trash every other day.', 'Cách một ngày mình lại đổ rác.'], ['I do laundry on Wednesday evenings.', 'Mình giặt đồ vào tối thứ Tư.']),
      'Kể một việc như “do the dishes” hoặc “take out the trash”.', /\b(?:dishes|trash|rubbish|laundry|clean|sweep|vacuum|chores)\b/i, ['It helps to have a routine.', 'Có lịch sinh hoạt cố định cũng tiện.'], { answer: { 'do the dishes': ['rửa bát', 'dish'] } }),
    turn(['Is your routine different on Sundays?', 'Chủ nhật lịch sinh hoạt của bạn có khác không?'],
      models(['Yes, I sleep in on Sundays.', 'Có, Chủ nhật mình ngủ dậy muộn.'], ['I usually visit my parents on Sundays.', 'Chủ nhật mình thường thăm bố mẹ.'], ['Not much. I still get up early.', 'Không khác mấy. Mình vẫn dậy sớm.']),
      'Nêu hoạt động ngày Chủ nhật hoặc nói lịch không thay đổi nhiều.', /\b(?:yes|sunday|sleep in|visit|get up|not much|same|different)\b/i, ['Sundays do have their own rhythm.', 'Chủ nhật đúng là có nhịp riêng.']),
    turn(['Is there one habit you’d like to change next week?', 'Tuần tới bạn muốn thay đổi thói quen nào không?'],
      models(['I’d like to go to bed earlier.', 'Mình muốn đi ngủ sớm hơn.'], ['I want to walk for twenty minutes after lunch.', 'Mình muốn đi bộ hai mươi phút sau bữa trưa.'], ['I’m going to spend less time on my phone.', 'Mình sẽ bớt dùng điện thoại.']),
      'Dùng “I’d like to…” hoặc “I’m going to…” và nói việc cụ thể.', /\b(?:like to|want to|going to|habit|earlier|exercise|less time)\b/i, ['Good luck with it. Let’s check in next week.', 'Chúc bạn làm được. Tuần sau mình hỏi thăm nhé.'])
  ],
  weekend: [
    turn(['Hey, it’s Robin again. The forecast says rain tomorrow. Should we make a backup plan?', 'Này, Robin đây. Dự báo ngày mai mưa. Mình nên lên phương án dự phòng không?'],
      models(['Yes, let’s go somewhere indoors if it rains.', 'Ừ, nếu mưa thì mình đến chỗ nào trong nhà nhé.'], ['We could watch a movie instead.', 'Mình có thể đi xem phim thay vào đó.'], ['Let’s keep the plan unless it rains hard.', 'Mình giữ kế hoạch trừ khi mưa to nhé.']),
      'Đề xuất phương án bằng “We could…” hoặc “Let’s…”.', /\b(?:yes|indoors|rain|instead|could|let[’']?s|backup)\b/i, ['Good idea. I’ll check what’s nearby.', 'Ý hay đấy. Để mình xem gần đó có gì.'], { prompt: { 'backup plan': ['phương án dự phòng', 'backup'] } }),
    turn(['There’s a café and a cinema near our meeting spot. Which would you prefer?', 'Gần chỗ hẹn có quán cà phê và rạp phim. Bạn thích chỗ nào hơn?'],
      models(['I’d prefer the café. It’ll be easier to talk.', 'Mình thích quán cà phê hơn. Ở đó dễ nói chuyện.'], ['Let’s go to the cinema if there’s a good movie.', 'Nếu có phim hay thì mình đi rạp nhé.'], ['Either is fine. Which one’s cheaper?', 'Chỗ nào cũng được. Chỗ nào rẻ hơn?']),
      'Chọn một chỗ với “I’d prefer…” hoặc hỏi thêm trước khi chọn.', /\b(?:café|cafe|cinema|movie|either|prefer|cheaper)\b/i, ['Let’s decide when we see the weather.', 'Xem thời tiết rồi mình quyết nhé.']),
    turn(['Can we still meet at the same time?', 'Mình vẫn gặp vào giờ cũ được không?'],
      models(['Yes, the same time works for me.', 'Ừ, giờ cũ mình vẫn tiện.'], ['Could we meet half an hour later?', 'Mình gặp muộn hơn nửa tiếng được không?'], ['I can make it, but I might be a few minutes late.', 'Mình đến được, nhưng có thể muộn vài phút.']),
      'Xác nhận hoặc đề nghị giờ khác bằng “Could we meet…?”.', /\b(?:yes|same time|works|later|late|minutes|meet)\b/i, ['Thanks for letting me know.', 'Cảm ơn bạn báo nhé.']),
    turn(['I might invite my friend Jo. Would that be okay with you?', 'Mình có thể rủ thêm bạn Jo. Bạn thấy được không?'],
      models(['Of course. It’d be nice to meet Jo.', 'Được chứ. Mình cũng muốn gặp Jo.'], ['Sure. Does Jo know where we’re meeting?', 'Được. Jo biết mình gặp nhau ở đâu chưa?'], ['Could it just be the two of us this time?', 'Lần này chỉ hai đứa mình được không?']),
      'Đồng ý hoặc nêu mong muốn bằng một câu nhẹ nhàng.', /\b(?:course|sure|okay|jo|two of us|just us|yes)\b/i, ['Thanks for being honest.', 'Cảm ơn bạn đã nói thật nhé.']),
    turn(['What should we do if one of us gets there first?', 'Nếu một người đến trước thì mình làm gì?'],
      models(['Send me a text when you get there.', 'Bạn tới nơi thì nhắn mình nhé.'], ['The first one there can get a table.', 'Ai tới trước thì tìm bàn.'], ['Let’s wait by the entrance.', 'Mình đợi nhau cạnh lối vào nhé.']),
      'Thống nhất cách nhắn nhau hoặc chỗ đợi.', /\b(?:text|message|table|wait|entrance|first)\b/i, ['Okay, that’s easy enough.', 'Được, vậy dễ nhớ.']),
    turn(['Could you send me a quick message with our plan?', 'Bạn nhắn mình một tin ngắn tóm tắt kế hoạch nhé?'],
      models(['Same time as planned. If it rains, we’ll head indoors.', 'Vẫn giờ đã hẹn. Nếu mưa, mình sẽ vào chỗ nào trong nhà.'], ['We’ll meet at the usual spot and decide what to do there.', 'Mình gặp ở chỗ quen rồi quyết định làm gì.'], ['I’ll text you when I leave, and we’ll pick a place if it rains.', 'Mình sẽ nhắn bạn lúc đi, rồi chọn chỗ nếu trời mưa.']),
      'Tóm tắt thời gian, địa điểm hoặc phương án khi mưa.', /\b(?:time|meet|spot|rain|text|place)\b/i, ['Perfect. See you this weekend!', 'Tuyệt. Cuối tuần gặp nhé!'])
  ],
  airport: [
    turn(['One quick thing before you go. Is that small backpack coming on board with you?', 'Cho tôi hỏi nhanh trước khi bạn đi. Bạn sẽ mang ba lô nhỏ đó lên máy bay chứ?'],
      models(['Yes, it’s my carry-on bag.', 'Vâng, đó là hành lý xách tay của tôi.'], ['Yes, it should fit under the seat.', 'Vâng, chắc nó vừa dưới ghế.'], ['Could I check it in instead?', 'Tôi ký gửi nó thay vì mang lên được không?']),
      'Dùng “carry-on” để nói hành lý xách tay hoặc hỏi về ký gửi.', /\b(?:yes|carry[- ]on|under the seat|check it in|backpack)\b/i, ['Thanks for letting me know.', 'Cảm ơn bạn đã báo.']),
    turn(['Your gate is past security. Do you need directions to the security checkpoint?', 'Cửa lên máy bay ở sau khu an ninh. Bạn có cần chỉ đường tới chốt an ninh không?'],
      models(['Yes, where do I go from here?', 'Có ạ. Từ đây tôi đi hướng nào?'], ['Is it at the end of this hall?', 'Có phải ở cuối sảnh này không ạ?'], ['No, thanks. I can see the security signs.', 'Không, cảm ơn. Tôi thấy biển chỉ đường tới khu an ninh rồi.']),
      'Hỏi đường hoặc xác nhận bạn đã thấy biển chỉ dẫn.', /\b(?:yes|no|where|hall|security|signs|direction)\b/i, ['Follow the blue signs at the end of the hall.', 'Bạn đi theo biển xanh ở cuối sảnh nhé.']),
    turn(['Do you have your boarding pass on your phone, or would you like a paper copy?', 'Bạn có thẻ lên máy bay trên điện thoại hay muốn lấy bản giấy?'],
      models(['I have it on my phone, thanks.', 'Tôi có trên điện thoại rồi, cảm ơn.'], ['A paper copy would be helpful.', 'Cho tôi thêm bản giấy sẽ tiện hơn.'], ['Could I have both, just in case?', 'Cho tôi cả hai để phòng khi cần được không?']),
      'Chọn “on my phone”, “a paper copy”, hoặc “both”.', /\b(?:phone|paper|copy|print|both)\b/i, ['Of course.', 'Được chứ.']),
    turn(['The gate can change. Do you know where to check for updates?', 'Cửa lên máy bay có thể đổi. Bạn biết xem cập nhật ở đâu không?'],
      models(['Can I check the screens after security?', 'Tôi xem màn hình sau khu an ninh được không?'], ['I’ll check the airline app.', 'Tôi sẽ xem ứng dụng của hãng.'], ['Could you show me where the flight screens are?', 'Bạn chỉ giúp tôi màn hình thông tin chuyến bay ở đâu được không?']),
      'Nhắc màn hình “flight screens” hoặc ứng dụng của hãng.', /\b(?:check|screens?|app|where|updates)\b/i, ['Yes, the flight screens show the latest gate information.', 'Đúng rồi, màn hình hiển thị thông tin cửa mới nhất.']),
    turn(['You have some time before boarding. Is there anything else you need to find?', 'Bạn còn chút thời gian trước giờ lên máy bay. Bạn cần tìm chỗ nào nữa không?'],
      models(['Where can I fill my water bottle?', 'Tôi có thể lấy thêm nước vào chai ở đâu?'], ['Is there a restroom near the gate?', 'Gần cửa lên máy bay có nhà vệ sinh không?'], ['I’m looking for somewhere to charge my phone.', 'Tôi đang tìm chỗ sạc điện thoại.']),
      'Dùng “Where can I…?” để hỏi chỗ lấy nước hoặc sạc điện thoại.', /\b(?:water|restroom|bathroom|charge|where|find|toilet)\b/i, ['There’s a seating area with charging points and signs for water and restrooms near the gate.', 'Gần cửa có khu ghế ngồi với ổ sạc và biển chỉ chỗ lấy nước cùng nhà vệ sinh.']),
    turn(['Just to check, where will you go first?', 'Để xác nhận lại, bạn sẽ đi đâu trước?'],
      models(['I’ll go through security first.', 'Tôi sẽ qua khu an ninh trước.'], ['I’ll follow the blue signs to security.', 'Tôi đi theo biển xanh tới khu an ninh.'], ['Security first, then I’ll check the gate number.', 'Qua an ninh trước, rồi tôi xem số cửa.']),
      'Dùng “I’ll go through security first” để nhắc lại bước đầu.', /\b(?:security|blue signs|checkpoint)\b/i, ['That’s right. Have a smooth trip!', 'Đúng rồi. Chúc bạn có chuyến đi thuận lợi!'])
  ],
  phone: [
    turn(['Before you hang up, would you like a text reminder?', 'Trước khi bạn cúp máy, bạn có muốn nhận tin nhắn nhắc lịch không?'],
      models(['Yes, a text reminder would help.', 'Có, tin nhắn nhắc lịch sẽ tiện cho tôi.'], ['Could you send me an email instead?', 'Bạn gửi email thay vào đó được không?'], ['No, thanks. I’ll put it in my calendar.', 'Không, cảm ơn. Tôi sẽ thêm vào lịch.']),
      'Chọn nhận SMS, email hoặc từ chối lịch sự.', /\b(?:yes|no|text|reminder|email|calendar)\b/i, ['Of course. I’ll note your preference.', 'Dạ được. Tôi sẽ ghi lựa chọn của bạn.']),
    turn(['Is this your first visit to our clinic?', 'Đây là lần đầu bạn đến phòng khám của chúng tôi à?'],
      models(['Yes, this will be my first visit.', 'Vâng, đây sẽ là lần đầu tôi tới.'], ['No, I came in last year.', 'Không, tôi đã tới năm ngoái.'], ['I’ve been there once before.', 'Tôi từng đến đó một lần rồi.']),
      'Nói “It’s my first visit” hoặc cho biết lần trước bạn đã đến.', /\b(?:yes|no|first|visit|last year|before|been)\b/i, ['Thanks, that’s helpful.', 'Cảm ơn bạn, vậy thì tôi rõ rồi.']),
    turn(['Could you arrive ten minutes early for check-in?', 'Bạn đến sớm mười phút để làm thủ tục được không?'],
      models(['Yes, I can arrive ten minutes early.', 'Vâng, tôi có thể đến sớm mười phút.'], ['Sure. I’ll leave a little earlier.', 'Được, tôi sẽ đi sớm hơn một chút.'], ['I’ll try. What should I do if I’m running late?', 'Tôi sẽ cố. Nếu có nguy cơ đến muộn thì tôi nên làm gì?']),
      'Xác nhận giờ đến hoặc hỏi cách báo nếu sắp trễ.', /\b(?:yes|sure|early|earlier|late|arrive|ten minutes)\b/i, ['If you’re running late, please call the front desk.', 'Nếu có nguy cơ đến muộn, bạn gọi quầy lễ tân giúp tôi nhé.']),
    turn(['Please bring a photo ID. Do you need directions to the clinic?', 'Bạn vui lòng mang giấy tờ có ảnh. Bạn có cần hướng dẫn đường tới phòng khám không?'],
      models(['Yes, which entrance should I use?', 'Có, tôi nên dùng lối vào nào?'], ['Is the clinic near the bus stop?', 'Phòng khám có gần trạm xe buýt không?'], ['No, I know where it is. I’ll bring my ID.', 'Không, tôi biết chỗ rồi. Tôi sẽ mang giấy tờ.']),
      'Hỏi lối vào hoặc xác nhận bạn đã biết đường và sẽ mang giấy tờ.', /\b(?:yes|no|entrance|clinic|bus stop|id|directions)\b/i, ['Use the main entrance on Green Street. Reception is just inside.', 'Dùng lối vào chính trên phố Green. Quầy lễ tân ở ngay bên trong.']),
    turn(['Is there anything you’d like to ask about changing the appointment?', 'Bạn có muốn hỏi gì về việc đổi lịch hẹn không?'],
      models(['How do I reschedule if I need to?', 'Nếu cần đổi thì tôi làm thế nào?'], ['Can I call this number to change the time?', 'Tôi gọi số này để đổi giờ được không?'], ['How much notice do you need if I can’t come?', 'Nếu tôi không tới được, cần báo trước bao lâu?']),
      'Dùng “reschedule” để hỏi đổi lịch hoặc “how much notice” để hỏi thời hạn báo.', /\b(?:reschedule|change|notice|cancel|call|can[’']?t come)\b/i, ['Just call this number as soon as you know you need to change it.', 'Bạn gọi số này ngay khi biết cần đổi lịch nhé.'], { answer: { reschedule: ['đổi sang lịch mới', 'reschedule'] } }),
    turn(['Anything you’d like me to repeat before we finish?', 'Có điều gì bạn muốn tôi nhắc lại trước khi kết thúc không?'],
      models(['Could you repeat the address, please?', 'Bạn nhắc lại địa chỉ giúp tôi nhé?'], ['I’m all set. Thanks for your help.', 'Tôi nắm được rồi. Cảm ơn bạn đã giúp.'], ['Just the arrival time, please.', 'Bạn nhắc lại giờ cần tới giúp tôi nhé.']),
      'Hỏi lại một chi tiết hoặc kết thúc bằng lời cảm ơn.', /\b(?:repeat|address|arrival|time|thanks|all set|thank you)\b/i, ['Green Street, and ten minutes before your appointment. See you then.', 'Phố Green, đến trước lịch hẹn mười phút nhé. Hẹn gặp bạn.'])
  ],
  interview: [
    turn(['We have a few minutes left. How would you respond if a client asked for extra work right before launch?', 'Ta còn vài phút. Bạn sẽ phản hồi thế nào nếu khách yêu cầu thêm việc ngay trước ngày ra mắt?'],
      models(['I’d confirm what they need, then explain the impact on the deadline and ask whether it can wait for the next release.', 'Tôi sẽ xác nhận nhu cầu, giải thích ảnh hưởng tới thời hạn và hỏi có thể dời sang đợt phát hành sau không.'], ['I’d bring the request to the project owner with an estimate of time and cost.', 'Tôi sẽ trình yêu cầu với người phụ trách dự án cùng ước tính thời gian và chi phí.'], ['If it’s urgent, I’d propose trading it for a lower-priority item instead of adding work without adjusting the plan.', 'Nếu việc gấp, tôi sẽ đề xuất đổi với một hạng mục ít ưu tiên hơn để giữ kế hoạch khả thi.']),
      'Cân nhắc mục đích, tác động đến phạm vi và người duyệt thay đổi.', /\b(?:deadline|release|time and cost|project owner|impact|request|priority|scope|plan)\b/i, ['Thanks. That gives me a sense of how you’d handle the conversation.', 'Cảm ơn, tôi hình dung được cách bạn sẽ trao đổi trong tình huống đó.']),
    turn(['Tell me about a time you spotted a problem before it affected the project.', 'Hãy kể về lần bạn phát hiện vấn đề trước khi nó ảnh hưởng tới dự án.'],
      models(['Two bookings overlapped. I caught it in the shared calendar and arranged another room before the guests arrived.', 'Hai lượt đặt trùng nhau. Tôi thấy trong lịch chung và sắp xếp phòng khác trước khi khách đến.'], ['I noticed invoices were running above budget. I checked the estimates and flagged a duplicate charge before payment.', 'Tôi thấy hóa đơn vượt ngân sách. Tôi đối chiếu dự toán và báo khoản tính trùng trước khi thanh toán.'], ['During a rehearsal, I spotted a missing file and arranged a backup before the presentation.', 'Trong lúc chạy thử, tôi thấy thiếu một tệp và chuẩn bị bản dự phòng trước buổi thuyết trình.']),
      'Nêu dấu hiệu bạn phát hiện, cách xử lý và vấn đề đã tránh được.', /\b(?:caught|noticed|spotted|flagged|before|backup|overlapped|duplicate)\b/i, ['That’s the sort of detail we look for.', 'Đó là loại chi tiết chúng tôi muốn nghe.']),
    turn(['How would you tell the team if a deadline needed to move?', 'Bạn sẽ thông báo cho cả nhóm thế nào nếu phải dời thời hạn?'],
      models(['I’d explain why the deadline has shifted and share the new date alongside any changed priorities.', 'Tôi sẽ giải thích lý do dời hạn và thông báo ngày mới cùng những ưu tiên thay đổi.'], ['I’d tell affected people first, then update the shared plan so everyone has the same information.', 'Tôi sẽ báo những người bị ảnh hưởng trước rồi cập nhật kế hoạch chung để cả nhóm có cùng thông tin.'], ['I’d ask the team to flag any commitments affected by the new date and follow up in writing.', 'Tôi sẽ nhờ nhóm báo các cam kết bị ảnh hưởng bởi ngày mới rồi xác nhận lại bằng văn bản.']),
      'Nêu thông tin cần báo, kênh thông báo và bước xác nhận.', /\b(?:date|deadline|team|update|notify|affected|priorities|writing|follow up)\b/i, ['Clear communication matters a lot in this role.', 'Giao tiếp rõ ràng rất quan trọng ở vị trí này.']),
    turn(['If we made an offer, how much notice would you need before starting?', 'Nếu chúng tôi gửi đề nghị, bạn cần bao lâu trước khi bắt đầu?'],
      models(['I’d need to give my current employer two weeks’ notice.', 'Tôi cần báo trước hai tuần cho công ty hiện tại.'], ['I could start next month, once my current project wraps up.', 'Tôi có thể bắt đầu tháng tới, khi dự án hiện tại kết thúc.'], ['I’m available immediately and can work around your onboarding schedule.', 'Tôi có thể bắt đầu ngay và sắp xếp theo lịch hướng dẫn nhân viên mới của công ty.']),
      'Nêu thời gian có thể bắt đầu hoặc khoảng báo trước hiện tại.', /\b(?:notice|start|weeks?|month|available|immediately|onboarding)\b/i, ['Thanks, I’ll note your availability.', 'Cảm ơn, tôi sẽ lưu lại thời gian bạn có thể bắt đầu.'], { prompt: { 'how much notice': ['cần báo trước bao lâu', 'notice'] } }),
    turn(['That’s everything from me. We expect to be in touch early next week.', 'Tôi không còn câu hỏi nào. Chúng tôi dự kiến liên hệ đầu tuần tới.'],
      models(['Thank you for your time. I’d be happy to send any other information you need.', 'Cảm ơn bạn đã dành thời gian. Tôi sẵn lòng gửi thêm thông tin nếu cần.'], ['I appreciate the conversation. It was helpful to hear how your team works.', 'Tôi trân trọng buổi trao đổi. Việc được nghe cách nhóm làm việc rất hữu ích.'], ['Thanks for meeting with me. I look forward to hearing from you.', 'Cảm ơn bạn đã gặp tôi. Tôi mong nhận được phản hồi.']),
      'Cảm ơn và thể hiện sẵn sàng trao đổi tiếp.', /\b(?:thank|thanks|appreciate|look forward|happy to send)\b/i, ['It was good to meet you. We’ll be in touch.', 'Rất vui được gặp bạn. Chúng tôi sẽ liên hệ lại.'])
  ],
  opinions: [
    turn(['Before we brief the team, should the trial include people who need to be on site most days?', 'Trước khi báo cả nhóm, thử nghiệm có nên bao gồm người phải có mặt hầu hết các ngày không?'],
      models(['Yes, I’d ask them which tasks could be done remotely and offer flexibility where that’s practical.', 'Có, mình sẽ hỏi việc nào có thể làm từ xa và linh hoạt ở phần phù hợp.'], ['I’d give those roles shorter remote blocks and check whether that puts extra work on the people on site.', 'Mình sẽ cho những vị trí đó các khoảng làm từ xa ngắn hơn và kiểm tra xem người làm tại chỗ có thêm việc không.'], ['Let’s involve them in planning, even if their schedules won’t change. They’ll notice effects we might miss.', 'Mình hãy mời họ lên kế hoạch, kể cả khi lịch không đổi. Họ sẽ thấy những tác động ta có thể bỏ sót.']),
      'Đề xuất cách đưa nhóm phải làm trực tiếp vào thử nghiệm công bằng.', /\b(?:roles|flexibility|tasks|on site|remotely|involve|planning|schedules|include)\b/i, ['Right, the policy has to work for people on site as well.', 'Đúng, chính sách cũng phải phù hợp với người làm tại chỗ.']),
    turn(['A manager has proposed tracking individual online hours. What would you say to that?', 'Có quản lý đề xuất theo dõi giờ trực tuyến của từng người. Bạn sẽ nói gì?'],
      models(['I’d focus on outcomes such as work completed on time. Hours online don’t tell us whether collaboration improved.', 'Mình sẽ tập trung vào kết quả như việc hoàn thành đúng hạn. Giờ trực tuyến không nói được sự phối hợp có tốt hơn không.'], ['I’d ask what decision the data would support and whether team-level figures could answer the same question.', 'Mình sẽ hỏi dữ liệu dùng cho quyết định nào và số liệu cấp nhóm có trả lời được không.'], ['I’d explain the privacy concern and suggest a short voluntary survey instead.', 'Mình sẽ nêu lo ngại về quyền riêng tư và đề xuất khảo sát tự nguyện ngắn.']),
      'Phản hồi về chỉ số trực tuyến và đưa ra một cách đo khác.', /\b(?:outcomes|privacy|survey|figures|hours|measure|data|team[- ]level|metrics)\b/i, ['That gives us a way to raise the concern constructively.', 'Ta có thể nêu lo ngại theo cách xây dựng như vậy.']),
    turn(['How should we handle a week when the whole team needs to be in for a launch?', 'Nếu có tuần cả nhóm cần đến văn phòng để ra mắt sản phẩm thì xử lý thế nào?'],
      models(['We could agree on exceptions in advance and give everyone enough notice to rearrange their plans.', 'Ta có thể thống nhất ngoại lệ từ trước và báo đủ sớm để mọi người sắp xếp lại kế hoạch.'], ['I’d set the on-site days when the launch date is confirmed and review individual conflicts privately.', 'Mình sẽ chốt ngày có mặt khi xác nhận ngày ra mắt và trao đổi riêng nếu ai vướng lịch.'], ['Let’s ask who actually needs to be there and keep the regular schedule for the rest of the team.', 'Mình xác định ai thực sự cần có mặt và giữ lịch bình thường cho những người còn lại.']),
      'Nêu điều kiện áp dụng ngoại lệ và cách báo trước.', /\b(?:exceptions?|notice|conflicts|schedule|launch|in advance|on[- ]site|needs? to be)\b/i, ['That sounds workable for a busy week.', 'Cách đó có vẻ khả thi cho một tuần bận.']),
    turn(['If the results are mixed, what would make you adjust the trial rather than end it?', 'Nếu kết quả có cả tốt lẫn xấu, điều gì sẽ khiến bạn điều chỉnh thay vì dừng thử nghiệm?'],
      models(['If productivity held steady but onboarding took longer, I’d change the mentoring setup and run another month.', 'Nếu năng suất ổn nhưng hướng dẫn người mới mất lâu hơn, mình sẽ chỉnh cách kèm cặp và thử thêm một tháng.'], ['If one team struggled and the others did well, I’d find out what was different before changing the whole policy.', 'Nếu chỉ một nhóm gặp khó, mình sẽ tìm hiểu điều khác biệt trước khi đổi chính sách chung.'], ['I’d extend it only if we can name one change to test and agree on how to measure it.', 'Mình chỉ kéo dài khi xác định được một thay đổi để thử và thống nhất cách đo.']),
      'Đưa một tình huống kết quả hỗn hợp và tiêu chí quyết định điều chỉnh.', /\b(?:if|adjust|change|extend|measure|onboarding|productivity|team)\b/i, ['That’s a clear basis for making the decision.', 'Đó là cơ sở rõ ràng để ra quyết định.']),
    turn(['Could you summarize the proposal in two sentences for the team?', 'Bạn tóm tắt đề xuất cho cả nhóm trong hai câu được không?'],
      models(['We’d like to try two remote days a week for one month. We’ll review deadlines, collaboration and team feedback before deciding whether to continue.', 'Ta muốn thử làm từ xa hai ngày mỗi tuần trong một tháng. Ta sẽ xem tiến độ, mức phối hợp và phản hồi trước khi quyết định tiếp tục.'], ['Let’s test a flexible schedule with one shared office day each week. We’ll compare the results with last month and ask everyone what worked.', 'Mình thử lịch linh hoạt với một ngày chung ở văn phòng mỗi tuần. Ta sẽ so sánh với tháng trước và hỏi mọi người điều gì hiệu quả.'], ['I propose a month-long pilot with clear rules for on-site work. We’ll share the results and decide together what to keep.', 'Mình đề xuất thử một tháng với quy định rõ về việc có mặt. Ta sẽ chia sẻ kết quả và cùng quyết định nên giữ điều gì.']),
      'Tóm tắt việc đem ra thử và cách nhóm sẽ đánh giá.', /\b(?:try|test|pilot|review|compare|month|feedback|results)\b/i, ['Thanks. We can use that in the team note.', 'Cảm ơn. Ta có thể dùng phần đó trong thông báo cho nhóm.'])
  ],
  presentation: [
    turn(['One quick follow-up. How would you make sure the shorter form caused the improvement?', 'Cho mình hỏi thêm một ý. Làm sao bạn xác định biểu mẫu ngắn hơn tạo ra mức cải thiện?'],
      models(['I’d randomly assign visitors to the old and new forms during the same period.', 'Tôi sẽ chia ngẫu nhiên khách truy cập vào mẫu cũ và mới trong cùng thời gian.'], ['I’d run an A/B test and keep the traffic sources and sign-up steps the same across groups.', 'Tôi sẽ chạy thử nghiệm A/B và giữ nguồn truy cập cùng các bước đăng ký giống nhau giữa hai nhóm.'], ['We could test both versions in parallel to rule out differences caused by seasonal traffic.', 'Ta có thể thử hai phiên bản song song để loại trừ khác biệt do lượng truy cập theo mùa.']),
      'Đề xuất cách so sánh hai phiên bản trong điều kiện tương đương.', /\b(?:randomly|a\/b|parallel|groups|versions|same period|traffic|compare)\b/i, ['A comparison like that would make the result easier to interpret.', 'Cách so sánh đó sẽ giúp kết quả dễ diễn giải hơn.']),
    turn(['Which users or devices would you check separately in that test?', 'Trong thử nghiệm đó, bạn sẽ xem riêng nhóm người dùng hoặc thiết bị nào?'],
      models(['I’d compare mobile and desktop visitors because typing can be harder on a small screen.', 'Tôi sẽ so sánh khách dùng điện thoại và máy tính vì nhập liệu trên màn hình nhỏ có thể khó hơn.'], ['We should look at returning visitors separately from people signing up for the first time.', 'Ta nên xem riêng người quay lại và người đăng ký lần đầu.'], ['I’d compare visits from search and referrals to see whether the change helps both groups.', 'Tôi sẽ so sánh lượt đến từ tìm kiếm và giới thiệu để xem thay đổi có giúp cả hai nhóm không.']),
      'Nêu một cách chia nhóm và lý do có thể cho kết quả khác nhau.', /\b(?:mobile|desktop|devices?|returning|first time|referrals?|search|groups|segment)\b/i, ['Good. An overall average could hide important differences.', 'Hay đấy. Trung bình chung có thể che đi khác biệt quan trọng.']),
    turn(['What would make you pause the test before it finishes?', 'Điều gì sẽ khiến bạn tạm dừng trước khi thử nghiệm kết thúc?'],
      models(['I’d pause it if a required field stopped working or we saw a sharp rise in support tickets.', 'Tôi sẽ tạm dừng nếu trường bắt buộc bị lỗi hoặc yêu cầu hỗ trợ tăng đột biến.'], ['We should agree on a limit for serious errors and stop if either form goes above that threshold.', 'Ta nên thống nhất giới hạn lỗi nghiêm trọng và dừng nếu một mẫu vượt ngưỡng.'], ['If users can’t submit the form on a common device, I’d revert the change and fix it before restarting.', 'Nếu người dùng không gửi được mẫu trên thiết bị phổ biến, tôi sẽ khôi phục bản cũ rồi sửa trước khi chạy lại.']),
      'Nêu lỗi, ngưỡng hoặc tác động cụ thể dẫn tới tạm dừng.', /\b(?:pause|errors?|threshold|stop|revert|support tickets|can[’']?t submit|limit)\b/i, ['Let’s agree on those pause criteria before the test starts.', 'Ta thống nhất các điều kiện tạm dừng trước khi bắt đầu nhé.']),
    turn(['If more people sign up but fewer stay active after a week, how would you present that result?', 'Nếu nhiều người đăng ký hơn nhưng ít người còn hoạt động sau một tuần hơn, bạn trình bày kết quả ra sao?'],
      models(['I’d report both measures and show whether the number of active users actually went up or down.', 'Tôi sẽ báo cả hai chỉ số và cho thấy số người hoạt động thực tế tăng hay giảm.'], ['I’d show the sign-up gain alongside the drop in one-week retention, then explain what we still need to investigate.', 'Tôi sẽ đặt mức tăng đăng ký cạnh mức giảm giữ chân sau một tuần rồi giải thích điều cần tìm hiểu thêm.'], ['I’d break it down by group and look at where new users stopped using the product before recommending a rollout.', 'Tôi sẽ tách theo nhóm và xem người mới ngừng dùng ở đâu trước khi đề xuất triển khai rộng.']),
      'Nêu cả lợi ích và chi phí thể hiện ở số liệu, rồi chỉ ra bước phân tích tiếp.', /\b(?:both|measures|active users|retention|drop|group|rollout|investigate|down)\b/i, ['That would give the team a fuller picture.', 'Cách đó sẽ giúp nhóm thấy bức tranh đầy đủ hơn.']),
    turn(['What decision are you asking us to make today?', 'Hôm nay bạn muốn chúng tôi đưa ra quyết định gì?'],
      models(['I’m asking for approval to run a larger two-week test before we make the new form the default.', 'Tôi xin duyệt thử nghiệm lớn hơn trong hai tuần trước khi dùng biểu mẫu mới làm mặc định.'], ['I’d like us to agree on success criteria and assign someone from support to help review the results.', 'Tôi muốn ta thống nhất tiêu chí thành công và cử một người từ nhóm hỗ trợ cùng xem kết quả.'], ['Please approve the next comparison test and a follow-up meeting to review both sign-ups and retention.', 'Xin duyệt đợt so sánh tiếp theo và một buổi họp để xem cả lượt đăng ký lẫn tỷ lệ giữ chân.']),
      'Chốt bằng một đề nghị cụ thể, có bước tiếp theo.', /\b(?:approval|approve|asking|agree|criteria|test|follow[- ]up|two[- ]week)\b/i, ['Thanks. That gives us a specific decision to make.', 'Cảm ơn. Vậy là chúng tôi có một quyết định cụ thể để cân nhắc.'])
  ]
};
