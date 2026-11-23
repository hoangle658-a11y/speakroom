export const speakingFormats = {
  repeat: 'Nghe và nhắc lại',
  shadow: 'Shadowing',
  pronunciation: 'Phát âm từ và câu',
  read: 'Đọc đoạn văn',
  photo: 'Miêu tả hình ảnh',
  retell: 'Kể lại câu chuyện',
  open: 'Trả lời câu hỏi mở',
  opinion: 'Trình bày quan điểm',
  role: 'Nhập vai thực tế',
  interview: 'Phỏng vấn xin việc',
  present: 'Thuyết trình ngắn'
};

export const speakingLevels = {
  A1: 'Dùng câu ngắn để nêu thông tin và xử lý việc quen thuộc.',
  A2: 'Nối câu để kể việc thường ngày và xử lý yêu cầu đơn giản.',
  B1: 'Kể chuyện liền mạch, giải thích lựa chọn và đưa ví dụ.',
  B2: 'Sắp xếp lập luận, phản hồi phản biện và làm rõ đánh đổi.',
  C1: 'Trình bày vấn đề phức tạp, cân nhắc mức độ chắc chắn và điều chỉnh cho người nghe.'
};

export const speakingSources = {
  cefr: ['Hội đồng châu Âu · Thang mô tả CEFR', 'https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors'],
  council: ['British Council · Speaking', 'https://learnenglish.britishcouncil.org/free-resources/speaking'],
  voa: ['VOA Learning English · How to Pronounce', 'https://learningenglish.voanews.com/z/6042/about'],
  stress: ['VOA Learning English · Word Stress', 'https://learningenglish.voanews.com/a/6231065.html'],
  star: ['National Careers Service · The STAR method', 'https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method'],
  kokoro: ['Kokoro v1.0 · Giọng đọc tổng hợp', 'https://huggingface.co/hexgrad/Kokoro-82M'],
};

export const speakingCourse = [
  {
    id: 'pickup-time', level: 'A1', format: 'repeat', title: 'Đổi giờ đón ở ga',
    goal: 'Nhắc lại một lời nhắn ngắn và báo chính xác giờ, địa điểm gặp.',
    material: 'The train gets in at five thirty. Can you meet me by the main entrance? I’ll be next to the ticket machines.',
    materialVi: 'Tàu đến lúc năm giờ rưỡi. Bạn gặp mình cạnh lối vào chính được không? Mình sẽ đứng cạnh máy bán vé.',
    exercise: ['Nghe một lượt để nhận ra giờ và chỗ gặp.', 'Nghe từng câu, dừng và nhắc lại. Nhấn “five thirty” và “main entrance”.', 'Tự để lại lời nhắn mới. Đổi giờ hoặc chỗ gặp, rồi nhắc lại thông tin quan trọng ở cuối.'],
    words: [['get in', 'đến nơi, nói về tàu hoặc xe', 'The bus gets in at six.'], ['main entrance', 'lối vào chính', 'Wait at the main entrance.'], ['by', 'ngay cạnh hoặc gần', 'I’m by the ticket machines.']],
    structures: [['Can you meet me by …?', 'Nhờ người nghe ra gặp ở một mốc dễ tìm.'], ['I’ll be next to …', 'Nói rõ mình sẽ đứng cạnh đâu.']],
    models: [['My train gets in at six fifteen. Can you meet me outside the station?', 'Tàu mình đến lúc sáu giờ mười lăm. Bạn gặp mình ngoài ga nhé?'], ['I’ll be by the ticket machines at five thirty. See you there!', 'Mình sẽ đứng cạnh máy bán vé lúc năm giờ rưỡi. Gặp bạn ở đó nhé!'], ['Can we meet at the main entrance at seven? I’ll wait inside if it rains.', 'Mình gặp ở lối vào chính lúc bảy giờ nhé? Nếu mưa mình sẽ đợi bên trong.']],
    checks: ['Người nghe có thể nhắc lại đúng giờ mình nói không?', 'Mình đã dùng một mốc dễ tìm để hẹn gặp chưa?'], sources: ['council']
  },
  {
    id: 'teen-or-ty', level: 'A1', format: 'pronunciation', title: 'Vé số 13 hay 30?',
    goal: 'Phân biệt đuôi -teen và -ty khi xác nhận số bàn, số phòng hoặc giá.',
    material: 'Thirteen. Thirty. Fifteen. Fifty. Sixteen. Sixty. Is that thirteen or thirty? Room fifteen, please. The ticket costs sixty dollars.',
    materialVi: 'Mười ba. Ba mươi. Mười lăm. Năm mươi. Mười sáu. Sáu mươi. Là mười ba hay ba mươi? Phòng mười lăm nhé. Vé giá sáu mươi đô la.',
    exercise: ['Khi đọc riêng, nói thirTEEN rồi THIRty. Giữ âm /n/ cuối của -teen.', 'Nói các cặp 15–50 và 16–60, rồi đặt số vào một câu để nghe khác biệt.', 'Đóng vai khách không nghe rõ một con số. Hỏi lại bằng “Did you say … or …?”.'],
    words: [['thirteen / thirty', '13 / 30', 'Is that thirteen dollars or thirty?'], ['fifteen / fifty', '15 / 50', 'The code starts with fifteen.'], ['sixty', '60', 'That’s sixty dollars in total.']],
    structures: [['Did you say … or …?', 'Đưa hai số dễ nhầm để hỏi lại.'], ['That’s …, right?', 'Nhắc lại số mình nghe để xác nhận.']],
    models: [['Did you say table thirteen or table thirty?', 'Bạn nói bàn mười ba hay bàn ba mươi ạ?'], ['That’s fifty dollars, right? Five zero?', 'Năm mươi đô đúng không ạ? Năm, không?'], ['I’m in room sixteen. That’s one six.', 'Tôi ở phòng mười sáu. Số một, số sáu.']],
    checks: ['Đuôi -teen có âm /n/ rõ không?', 'Khi số quan trọng, mình có thể đọc từng chữ số để xác nhận không?'], sources: ['stress', 'voa']
  },
  {
    id: 'things-in-a-bag', level: 'A1', format: 'pronunciation', title: 'Nghe rõ số nhiều ở cuối từ',
    goal: 'Nói rõ ba đuôi số nhiều /s/, /z/ và /ɪz/ trong một danh sách đồ vật.',
    material: 'Maps. Keys. Boxes. I have two maps, three keys, and four boxes. The maps are in my bag. The keys are on the desk.',
    materialVi: 'Bản đồ. Chìa khóa. Hộp. Mình có hai bản đồ, ba chìa khóa và bốn cái hộp. Bản đồ ở trong túi. Chìa khóa ở trên bàn.',
    exercise: ['Nghe maps /mæps/, keys /kiːz/ và boxes /ˈbɑːksɪz/ trong giọng Mỹ. Boxes có thêm một âm tiết.', 'Đọc lại cả danh sách. Để hơi ra nhẹ với /s/ và giữ tiếng rung với /z/.', 'Nhìn quanh và kể có bao nhiêu đồ vật. Chọn ít nhất hai từ có kiểu âm cuối khác nhau.'],
    words: [['map', 'bản đồ', 'There are two maps in the drawer.'], ['key', 'chìa khóa', 'I can’t find my keys.'], ['box', 'hộp', 'These boxes are empty.']],
    structures: [['There are two …', 'Giới thiệu nhiều đồ vật nhìn thấy.'], ['The … are in / on …', 'Nói vị trí của đồ vật số nhiều.']],
    models: [['There are two maps and three pens on the table.', 'Có hai bản đồ và ba cây bút trên bàn.'], ['My keys are inside one of these boxes.', 'Chìa khóa của mình ở trong một trong những chiếc hộp này.'], ['I put the cups and dishes next to the sink.', 'Mình để cốc và đĩa cạnh bồn rửa.']],
    checks: ['Mình nghe được khác biệt giữa maps và map khi nghe lại không?', 'Mình có thêm âm tiết ở boxes mà vẫn giữ keys một âm tiết không?'], sources: ['voa']
  },
  {
    id: 'morning-shift', level: 'A1', format: 'read', title: 'Buổi sáng trước ca làm',
    goal: 'Đọc bốn câu liên tiếp theo cụm và tự nói về lịch buổi sáng.',
    material: 'I open the bakery at seven. I take the first bus and get there at half past six. Before the doors open, I make coffee and put fresh bread on the shelves. My coworker Lee gets the tables ready.',
    materialVi: 'Tôi mở tiệm bánh lúc bảy giờ. Tôi đi chuyến xe buýt đầu tiên và tới nơi lúc sáu giờ rưỡi. Trước khi mở cửa, tôi pha cà phê và đặt bánh mới lên kệ. Đồng nghiệp Lee chuẩn bị bàn.',
    exercise: ['Đọc thầm, tìm thời gian và ba việc cần làm.', 'Đọc thành tiếng và dừng nhẹ sau cụm “Before the doors open”.', 'Rời trang mẫu và kể lịch buổi sáng của bạn bằng ba câu ngắn.'],
    words: [['bakery', 'tiệm bánh', 'The bakery opens at seven.'], ['half past six', 'sáu giờ rưỡi', 'I start work at half past six.'], ['get … ready', 'chuẩn bị cho sẵn', 'We get the room ready before class.']],
    structures: [['I … at + giờ.', 'Nói lịch thường ngày bằng hiện tại đơn.'], ['Before …, I …', 'Xếp hai việc theo thứ tự.']],
    models: [['I get to the café at seven. Before we open, I turn on the lights and check the tables.', 'Mình đến quán lúc bảy giờ. Trước khi mở cửa, mình bật đèn và kiểm tra bàn.'], ['My class starts at eight. I pack my bag and eat breakfast before I leave.', 'Lớp mình bắt đầu lúc tám giờ. Mình chuẩn bị túi và ăn sáng trước khi đi.'], ['I work from home. First, I make tea. Then I open my laptop and check my calendar.', 'Mình làm việc tại nhà. Đầu tiên mình pha trà. Sau đó mình mở máy và xem lịch.']],
    checks: ['Các khoảng dừng của mình có nằm giữa các ý không?', 'Người nghe có thể kể lại việc đầu tiên mình làm không?'], sources: ['council']
  },
  {
    id: 'market-photo', level: 'A1', format: 'photo', title: 'Một quầy rau quả trong chợ',
    goal: 'Nêu đồ vật, màu sắc và vị trí trong ảnh bằng ba câu ngắn.',
    material: 'Look at the market stall. Name two things you can see. Say where one thing is. Which item would you buy?',
    materialVi: 'Nhìn quầy hàng. Kể tên hai thứ bạn thấy. Nói vị trí của một thứ. Bạn sẽ mua món nào?',
    photo: {
      file: 'market-stall.jpg',
      alt: 'Quầy chợ trong nhà với nhiều hàng rau củ và trái cây. Có ớt, cà tím, dưa leo, rau lá và táo.',
      source: 'https://commons.wikimedia.org/wiki/File:Produce_stand_displays_vegetables_and_fruit_at_an_indoor_market.jpg',
      author: 'Shixart1985', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
    },
    exercise: ['Mở ảnh và nhìn từ gần đến xa. Chọn hai thứ bạn thực sự thấy.', 'Dùng “I can see…” và “There are…”. Thêm một cụm chỉ vị trí.', 'Nói thêm thứ bạn sẽ mua. Nêu một lý do ngắn nếu có thể.'],
    words: [['stall', 'quầy hàng trong chợ', 'There’s a fruit stall near the entrance.'], ['row', 'hàng được xếp theo đường', 'The vegetables are in rows.'], ['on display', 'bày ra để khách xem', 'There are peppers on display.']],
    structures: [['I can see …', 'Nêu vật nhìn thấy.'], ['There are … next to …', 'Nêu vị trí tương đối.']],
    models: [['I can see apples and green vegetables. The food is in rows. I’d buy some apples.', 'Mình thấy táo và rau xanh. Đồ được xếp thành hàng. Mình sẽ mua ít táo.'], ['There are peppers and cucumbers on the stall. I’d buy cucumbers for a salad.', 'Trên quầy có ớt và dưa leo. Mình sẽ mua dưa leo làm salad.'], ['I can see fruit next to the vegetables. It looks like an indoor market. I’d buy some greens.', 'Mình thấy trái cây cạnh rau củ. Có vẻ là chợ trong nhà. Mình sẽ mua ít rau lá.']],
    checks: ['Mình đã nói ít nhất hai chi tiết có trong ảnh chưa?', 'Câu cuối có cho biết mình định mua gì không?'], sources: ['cefr']
  },
  {
    id: 'weekday-bag', level: 'A1', format: 'open', title: 'Bạn mang gì khi ra khỏi nhà?',
    goal: 'Trả lời một câu hỏi mở bằng hai vật và một lý do riêng.',
    material: 'What do you take with you on a busy day? Tell me about one thing you use a lot and one thing you sometimes forget.',
    materialVi: 'Bạn mang gì theo vào ngày bận? Kể một thứ bạn dùng nhiều và một thứ bạn đôi khi quên.',
    exercise: ['Nghĩ hai món thật trong túi hoặc túi áo, rồi nói thành câu.', 'Nêu công dụng của một món bằng “I use it to…”.', 'Kể điều bạn làm để nhớ món hay quên.'],
    words: [['take … with me', 'mang theo mình', 'I take a bottle of water with me.'], ['charger', 'bộ sạc', 'My charger is by the door.'], ['leave … at home', 'để quên hoặc để lại ở nhà', 'I sometimes leave my umbrella at home.']],
    structures: [['I usually take …', 'Nói đồ vật thường mang theo.'], ['I use it to …', 'Giải thích công dụng.']],
    models: [['I take my phone and a notebook. I use my phone to check the bus times. I sometimes forget my pen.', 'Mình mang điện thoại và sổ. Mình xem giờ xe buýt bằng điện thoại. Đôi khi mình quên bút.'], ['I carry a water bottle every day. I often forget my umbrella, so I leave it by the door.', 'Mình mang bình nước mỗi ngày. Mình hay quên ô nên để cạnh cửa.'], ['I bring a charger because I’m out all day. I sometimes forget my lunch in the fridge.', 'Mình đem sạc vì ở ngoài cả ngày. Đôi khi mình quên cơm trưa trong tủ lạnh.']],
    checks: ['Mình trả lời đủ hai phần của câu hỏi chưa?', 'Một lý do có giúp người nghe hiểu thói quen của mình không?'], sources: ['council']
  },
  {
    id: 'community-pool', level: 'A1', format: 'role', title: 'Hỏi đường trong trung tâm thể thao',
    goal: 'Tìm phòng thay đồ và xác nhận một chỉ dẫn trước khi rời quầy.',
    material: 'Hi! The pool is through those doors. The changing rooms are down the hall, on the left. Is there anything else you need?',
    materialVi: 'Xin chào! Hồ bơi ở sau những cánh cửa đó. Phòng thay đồ nằm dọc hành lang, phía bên trái. Bạn còn cần gì không?',
    exercise: ['Bạn đến lần đầu. Hãy mở lời và hỏi xem mình có đi đúng hướng không.', 'Nhắc lại một chi tiết chỉ đường. Hỏi thêm vị trí tủ đựng đồ hoặc nhà vệ sinh.', 'Kết thúc bằng lời cảm ơn ngắn.'],
    words: [['changing room', 'phòng thay đồ', 'Where are the changing rooms?'], ['down the hall', 'đi dọc hành lang', 'The lockers are down the hall.'], ['on the left', 'ở bên trái', 'It’s the first door on the left.']],
    structures: [['Did you say …?', 'Hỏi để xác nhận lại một chi tiết.'], ['Is there a … near …?', 'Hỏi xem gần đó có vị trí hoặc tiện ích không.']],
    models: [['So the changing rooms are on the left? Are there lockers there too?', 'Vậy phòng thay đồ ở bên trái đúng không? Ở đó có tủ đựng đồ luôn không?'], ['Did you say down the hall? Is there a restroom near the changing rooms?', 'Bạn nói đi dọc hành lang đúng không? Gần phòng thay đồ có nhà vệ sinh không?'], ['I’ll go through those doors for the pool. Do I need a coin for the locker? Thanks!', 'Mình sẽ đi qua cửa đó để tới hồ bơi. Có cần đồng xu cho tủ không? Cảm ơn nhé!']],
    checks: ['Mình đã nhắc lại một chi tiết thay vì chỉ nói “OK” chưa?', 'Câu hỏi tiện ích của mình có thể trả lời nhanh không?'], sources: ['council']
  },
  {
    id: 'early-checkin', level: 'A2', format: 'shadow', title: 'Đón khách đến sớm',
    goal: 'Bắt nhịp một lời giải thích lịch sự khi phòng chưa sẵn sàng.',
    material: 'Welcome in. Your room should be ready at two. If you’d like, we can keep your bags here while you get some lunch. I can send you a message as soon as the room’s ready.',
    materialVi: 'Xin chào. Phòng của anh chị dự kiến sẵn sàng lúc hai giờ. Nếu muốn, anh chị có thể gửi hành lý ở đây trong lúc đi ăn trưa. Em có thể nhắn ngay khi phòng sẵn sàng.',
    exercise: ['Nghe trọn đoạn. Nhận ra ba ý là thời gian, cách giúp trước mắt và cách báo.', 'Phát lại chậm. Nói đuổi ngay sau giọng mẫu khoảng một hoặc hai từ. Giữ nguyên khoảng dừng sau “If you’d like”.', 'Thử làm lễ tân và đưa ra một lựa chọn khác cho khách đang chờ.'],
    words: [['be ready', 'sẵn sàng để dùng', 'Your table should be ready soon.'], ['keep your bags', 'giữ giúp hành lý', 'We can keep your bags at reception.'], ['as soon as', 'ngay khi', 'I’ll call as soon as I know.']],
    structures: [['If you’d like, we can …', 'Đề nghị mà vẫn để khách chọn.'], ['I’ll … as soon as …', 'Nêu hành động sẽ làm ngay khi có kết quả.']],
    models: [['Check-in starts at two. If you’d like, you can wait in the lounge and I’ll come find you.', 'Giờ nhận phòng bắt đầu lúc hai. Nếu muốn, anh chị có thể chờ ở phòng khách và em sẽ tới báo.'], ['Your room is almost ready. We can hold your luggage while you go for a walk.', 'Phòng của anh chị sắp xong. Chúng em có thể giữ hành lý trong lúc anh chị đi dạo.'], ['I’ll check with housekeeping. In the meantime, would you like a map of the area?', 'Em sẽ hỏi bộ phận buồng phòng. Trong lúc chờ, anh chị có muốn lấy bản đồ khu vực không?']],
    checks: ['Mình có bắt được nhịp của cả cụm thay vì đọc rời từng từ không?', 'Lời đề nghị có cho khách một việc có thể làm ngay không?'], sources: ['council', 'voa']
  },
  {
    id: 'school-collection', level: 'A2', format: 'read', title: 'Thông báo đổi điểm đón học sinh',
    goal: 'Đọc thông báo rõ ràng và nói lại thay đổi cho phụ huynh.',
    material: 'From Monday to Wednesday, the school’s front gate will be closed while workers fix the pavement. Please pick up children at the side gate on Oak Street. Teachers will be there from three fifteen. If you need to collect a child earlier, call the school office before you arrive.',
    materialVi: 'Từ thứ Hai đến thứ Tư, cổng trước của trường sẽ đóng trong lúc sửa vỉa hè. Vui lòng đón học sinh tại cổng bên trên phố Oak. Giáo viên sẽ có mặt từ ba giờ mười lăm. Nếu phải đón sớm hơn, hãy gọi văn phòng trường trước khi tới.',
    exercise: ['Gạch ba ý về ngày, cổng và giờ. Đọc thành tiếng như đang đọc thông báo cho phụ huynh.', 'Nhấn rõ “side gate on Oak Street” và nghỉ trước câu bắt đầu bằng “If”.', 'Nói lại cho một người chỉ có vài giây để nghe, vẫn giữ chi tiết quan trọng.'],
    words: [['pick up', 'đón ai tại một nơi', 'I’ll pick up my son at three.'], ['side gate', 'cổng bên', 'Use the side gate this week.'], ['collect', 'đón, thường gặp trong tiếng Anh–Anh', 'Who’s collecting Sam today?']],
    structures: [['From … to …', 'Nêu rõ khoảng thời gian có thay đổi.'], ['If you need to …, call …', 'Chỉ cách xử lý trường hợp khác thường.']],
    models: [['The front gate is closed until Wednesday. Use the Oak Street gate to pick up children.', 'Cổng trước đóng hết thứ Tư. Hãy dùng cổng phố Oak để đón trẻ.'], ['Pick-up is at the side gate from three fifteen. Call the office if you need to come earlier.', 'Đón trẻ ở cổng bên từ ba giờ mười lăm. Hãy gọi văn phòng nếu cần đến sớm hơn.'], ['For the first three days of the week, meet the teachers at the Oak Street gate. The regular pick-up time is unchanged.', 'Ba ngày đầu tuần, hãy gặp giáo viên ở cổng phố Oak. Giờ đón thông thường vẫn giữ nguyên.']],
    checks: ['Người nghe xác định được đúng cổng không?', 'Mình nói chậm hơn ở những thông tin dễ nghe nhầm chưa?'], sources: ['cefr']
  },
  {
    id: 'bus-backpack', level: 'A2', format: 'retell', title: 'Chiếc ba lô đi thêm một vòng',
    goal: 'Kể lại một chuyện nhỏ với ba mốc thời gian và một kết thúc rõ.',
    material: 'Maya got off the bus outside her college. At the entrance she reached for her student card and realized her backpack was still on the bus. She knew the route number, so she called the bus company. The driver found the bag under a seat. After one more trip around town, he brought it back to the college stop. Maya made it to class ten minutes late, with her lunch still in the bag.',
    materialVi: 'Maya xuống xe buýt ngoài cổng trường. Tới lối vào, cô tìm thẻ sinh viên và nhận ra ba lô vẫn trên xe. Cô biết số tuyến nên gọi cho hãng xe. Tài xế tìm được túi dưới ghế. Sau một vòng nữa quanh thị trấn, chú mang túi trở lại trạm ở trường. Maya vào lớp muộn mười phút, hộp đồ ăn trưa vẫn trong túi.',
    exercise: ['Nghe hoặc đọc, sau đó ghi ba từ khóa về sự cố, cách xử lý và kết quả.', 'Gấp phần văn bản lại. Kể theo thứ tự bằng “First”, “Then” và “In the end”.', 'Kể lại lần hai như thể chính bạn là Maya. Đổi đại từ và giữ nguyên sự việc.'],
    words: [['get off', 'xuống xe', 'We get off at the next stop.'], ['realize', 'nhận ra', 'I realized my card was missing.'], ['bring … back', 'mang trở lại', 'The driver brought the bag back.']],
    structures: [['When she …, she realized …', 'Gắn sự cố với lúc nhân vật nhận ra.'], ['In the end, …', 'Đưa người nghe đến kết quả.']],
    models: [['Maya left her bag on the bus. She called the bus company, and the driver found it. He brought it back after another trip, so she was only ten minutes late.', 'Maya để quên túi trên xe buýt. Cô gọi hãng xe và tài xế tìm được. Chú mang lại sau một vòng nữa nên cô chỉ trễ mười phút.'], ['I knew something was wrong when I couldn’t find my student card. I called the bus company and met the driver at the college stop. In the end, I got my bag back.', 'Tôi biết có chuyện không ổn khi không tìm thấy thẻ sinh viên. Tôi gọi hãng xe và gặp tài xế ở trạm trước trường. Cuối cùng tôi lấy lại túi.'], ['First she noticed her backpack was missing. Then she used the route number to get help. The driver found it under a seat and returned it the next time he passed the college.', 'Đầu tiên cô phát hiện mất ba lô. Sau đó cô dùng số tuyến để tìm trợ giúp. Tài xế tìm dưới ghế và trả lại lần kế tiếp chạy qua trường.']],
    checks: ['Mình nêu rõ vì sao Maya gọi hãng xe chưa?', 'Câu chuyện có một kết thúc và đúng trình tự không?'], sources: ['cefr']
  },
  {
    id: 'rain-from-bus', level: 'A2', format: 'photo', title: 'Một ngày mưa nhìn từ xe buýt',
    goal: 'Mô tả ảnh theo từng lớp và nói cảm nhận bằng chi tiết quan sát.',
    material: 'Describe what you can see through the bus window. What tells you about the weather? Would you get off here or stay on the bus a little longer?',
    materialVi: 'Mô tả những gì bạn thấy qua cửa kính xe buýt. Chi tiết nào cho biết thời tiết? Bạn sẽ xuống xe ở đây hay đi tiếp một chút?',
    photo: {
      file: 'london-rain.jpg',
      alt: 'Nhìn từ trong xe ra một xe buýt đỏ phía trước, qua cửa kính phủ đầy giọt mưa ở London.',
      source: 'https://commons.wikimedia.org/wiki/File:London_Rain_From_The_Bus_(38237894).jpeg',
      author: 'Tim Hyde', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
    },
    exercise: ['Nhìn phần gần cửa kính rồi nhìn phía ngoài đường. Ghi hai chi tiết.', 'Dùng “through the window” để nói mình đang nhìn từ đâu. Giải thích vì sao biết trời mưa.', 'Đưa ra lựa chọn xuống xe hay ở lại, rồi giải thích một lý do.'],
    words: [['through the window', 'qua cửa kính', 'I can see the street through the window.'], ['indoors', 'ở trong nhà hoặc nơi có mái che', 'Let’s stay indoors until it stops raining.'], ['get off', 'xuống phương tiện', 'We’ll get off at the next stop.']],
    structures: [['It’s probably … because …', 'Đưa ra nhận xét dựa trên dấu hiệu nhìn thấy.'], ['I’d stay / get off because …', 'Chọn một phương án và giải thích ngắn.']],
    models: [['We’re looking out of a bus window onto a London street. It’s raining, so I’d stay on the bus if my stop was still ahead.', 'Mình đang nhìn qua cửa xe buýt ra phố London. Trời đang mưa nên mình sẽ đi tiếp nếu chưa đến trạm.'], ['I can see a red bus through the drops on the window. I’d get off here if I had my umbrella.', 'Mình thấy một xe buýt đỏ qua những giọt nước trên cửa kính. Có ô thì mình sẽ xuống ở đây.'], ['The photo shows the city from inside the bus. It looks wet outside, so I’d wait until I reached a stop near somewhere indoors.', 'Ảnh cho thấy thành phố nhìn từ trong xe. Bên ngoài có vẻ ướt, nên mình sẽ đợi đến trạm gần nơi có mái che.']],
    checks: ['Người nghe có hình dung được mình đang nhìn từ đâu không?', 'Mình đã gắn một nhận xét với chi tiết nhìn thấy chưa?'], sources: ['cefr']
  },
  {
    id: 'rainy-meetup', level: 'A2', format: 'open', title: 'Hẹn nhau khi trời sắp mưa',
    goal: 'Đề xuất một địa điểm hẹn phù hợp ngân sách và có phương án nếu trời mưa.',
    material: 'A friend is visiting your town for two hours. Rain is expected, and they don’t want to spend much. Where would you take them, and what would you do if that place was closed?',
    materialVi: 'Một người bạn ghé thành phố của bạn trong hai tiếng. Trời có thể mưa và bạn ấy không muốn tiêu nhiều. Bạn sẽ dẫn họ đi đâu và làm gì nếu chỗ đó đóng cửa?',
    exercise: ['Chọn nơi có thể đến trong hai tiếng, rồi nghĩ chi phí.', 'Đề xuất bằng “We could…”. Nêu một lý do thật.', 'Cho phương án dự phòng bằng “If it’s closed, we can…”.'],
    words: [['free entry', 'vào cửa miễn phí', 'The gallery has free entry on Sundays.'], ['nearby', 'ở gần', 'There’s a café nearby.'], ['backup plan', 'phương án dự phòng', 'Let’s have a backup plan in case it rains.']],
    structures: [['We could … because …', 'Đề xuất và giải thích tại sao phù hợp.'], ['If it’s closed, we can …', 'Nêu phương án nếu địa điểm không mở cửa.']],
    models: [['We could visit the library because it’s free and close to the station. If it’s closed, we can get tea at the café nearby.', 'Mình có thể ghé thư viện vì miễn phí và gần ga. Nếu đóng cửa thì tới quán gần đó uống trà.'], ['I’d take them to the covered market. We can look around without buying much. If it’s closed, we can try the small gallery next door.', 'Mình sẽ dẫn bạn đi chợ có mái che, đi dạo mà không cần mua nhiều. Nếu đóng cửa thì ghé phòng tranh nhỏ bên cạnh.'], ['Let’s meet at the museum. It has a free ground floor. If that doesn’t work, we can sit in the station café until the train leaves.', 'Mình gặp ở bảo tàng nhé. Tầng trệt vào miễn phí. Nếu không được thì ngồi ở quán trong ga đến giờ tàu chạy.']],
    checks: ['Kế hoạch có vừa thời gian và ngân sách không?', 'Mình nói rõ sẽ làm gì nếu chỗ đầu tiên đóng cửa không?'], sources: ['council']
  },
  {
    id: 'pickup-parcel', level: 'A2', format: 'role', title: 'Nhận bưu kiện thay người nhà',
    goal: 'Giải thích mình đến nhận hộ, hỏi giấy tờ cần thiết và cân nhắc bước tiếp theo.',
    material: 'Hi there. Is the parcel in your name? If you’re collecting it for someone else, I can check what ID and permission we need.',
    materialVi: 'Xin chào. Bưu kiện đứng tên bạn à? Nếu nhận hộ người khác, tôi có thể kiểm tra cần giấy tờ và ủy quyền gì.',
    exercise: ['Bạn đến lấy hộ người nhà. Lịch sự nói tên người đứng trên bưu kiện và cho biết bạn có mã nhận hàng.', 'Hỏi quầy về giấy tờ hoặc tin nhắn ủy quyền.', 'Nếu thiếu giấy tờ, hỏi có thể quay lại hoặc giữ bưu kiện đến ngày mai không.'],
    words: [['collect a parcel', 'đến nhận bưu kiện', 'I’m here to collect a parcel.'], ['pick-up code', 'mã nhận hàng', 'Do you need the pick-up code?'], ['permission', 'sự đồng ý hoặc ủy quyền', 'I have her permission to collect it.']],
    structures: [['I’m collecting it for …', 'Nói rõ mình đến lấy hộ ai.'], ['Would a … be enough?', 'Hỏi liệu giấy tờ cụ thể có đủ không.']],
    models: [['I’m collecting it for my sister. I have her pick-up code. Do I need to show my ID as well?', 'Tôi nhận hộ em gái. Tôi có mã nhận hàng. Tôi có cần trình cả giấy tờ của mình không?'], ['It’s in my father’s name. Would a message from him be enough, or does he need to come in?', 'Bưu kiện đứng tên bố tôi. Tin nhắn của ông có đủ không hay ông phải đến?'], ['I don’t have his permission in writing yet. Could you hold the parcel until tomorrow while I get it?', 'Tôi chưa có giấy ủy quyền của anh ấy. Bạn giữ hộ bưu kiện đến mai để tôi bổ sung được không?']],
    checks: ['Nhân viên biết mình nhận cho ai chưa?', 'Mình đặt được câu hỏi rõ ràng về bước tiếp theo chưa?'], sources: ['council']
  },
  {
    id: 'past-endings', level: 'A2', format: 'pronunciation', title: 'Nói rõ đuôi -ed trong lời kể',
    goal: 'Phân biệt /t/, /d/ và /ɪd/ của động từ quá khứ trong cùng đoạn ngắn.',
    material: 'Packed. Called. Waited. I packed my bag and called a taxi. I waited outside, and the driver arrived a few minutes later.',
    materialVi: 'Đã xếp đồ. Đã gọi. Đã đợi. Tôi xếp túi và gọi taxi. Tôi đợi bên ngoài, vài phút sau tài xế đến.',
    exercise: ['Nghe packed /pækt/, called /kɔːld/ và waited /ˈweɪtɪd/. Sau /t/ hoặc /d/, đuôi -ed tạo thêm âm tiết như waited.', 'Đọc lại thành cụm. Giữ packed và called một âm tiết khi nói chậm.', 'Kể ba hành động mình đã làm hôm qua bằng các động từ có đuôi -ed khác nhau.'],
    words: [['pack', 'xếp đồ vào túi', 'I packed my bag before dinner.'], ['call a taxi', 'gọi taxi', 'We called a taxi at seven.'], ['wait outside', 'đợi bên ngoài', 'She waited outside the station.']],
    structures: [['Yesterday, I …, … and …', 'Kể một chuỗi việc đã làm bằng quá khứ đơn.'], ['A few minutes later, …', 'Đưa người nghe sang sự việc tiếp theo.']],
    models: [['I walked to the stop, checked the time, and waited for the bus.', 'Mình đi bộ tới trạm, xem giờ và đợi xe buýt.'], ['We cleaned the room, moved the chairs, and started the meeting.', 'Chúng mình dọn phòng, chuyển ghế rồi bắt đầu họp.'], ['He opened the shop, counted the cash, and helped the first customer.', 'Anh ấy mở cửa hàng, đếm tiền và giúp khách đầu tiên.']],
    checks: ['Mình có thêm một âm tiết ở waited và giữ packed một âm tiết không?', 'Người nghe có biết các hành động đã xảy ra không?'], sources: ['voa']
  },
  {
    id: 'cancelled-ferry', level: 'B1', format: 'shadow', title: 'Thông báo chuyến phà bị hủy',
    goal: 'Nói đuổi thông báo tự nhiên, rồi truyền đạt lựa chọn thực tế cho khách.',
    material: 'We’re sorry, but the four fifteen ferry won’t be running today because of strong winds. If you’ve already bought a ticket, you can use it on the next service or ask for a refund at the desk. We’ll post an update at five. In the meantime, the waiting room will stay open.',
    materialVi: 'Chúng tôi rất tiếc phải báo chuyến phà bốn giờ mười lăm hôm nay sẽ không chạy vì gió mạnh. Nếu đã mua vé, quý khách có thể dùng cho chuyến kế tiếp hoặc yêu cầu hoàn tiền tại quầy. Chúng tôi sẽ cập nhật lúc năm giờ. Trong lúc đó, phòng chờ vẫn mở.',
    exercise: ['Nghe để tìm các cụm chia thông tin. Đánh dấu chỗ dừng trước mỗi lựa chọn.', 'Nói đuổi theo bản chậm, sau đó thử ở tốc độ thường. Nhấn “next service”, “refund” và “at five”.', 'Chuyển lời thông báo thành hướng dẫn trực tiếp cho một khách chỉ muốn biết nên làm gì ngay.'],
    words: [['won’t be running', 'sẽ không hoạt động hoặc không chạy', 'The shuttle won’t be running tonight.'], ['ask for a refund', 'yêu cầu hoàn tiền', 'You can ask for a refund at the desk.'], ['in the meantime', 'trong lúc chờ', 'In the meantime, you can sit inside.']],
    structures: [['If you’ve already …, you can …', 'Nêu lựa chọn dành cho người đã thực hiện một việc.'], ['We’ll post an update at …', 'Hẹn thời điểm báo thêm.']],
    models: [['Your ferry has been cancelled. You can keep your ticket for the next one or get a refund at that desk.', 'Chuyến phà của anh chị đã hủy. Anh chị có thể giữ vé đi chuyến sau hoặc hoàn tiền ở quầy kia.'], ['We’ll know more at five. You’re welcome to wait inside until then.', 'Lúc năm giờ chúng tôi sẽ biết thêm. Anh chị có thể đợi bên trong tới lúc đó.'], ['If you can’t wait for the next service, take your ticket to the desk and ask about a refund.', 'Nếu không thể đợi chuyến tiếp, hãy mang vé tới quầy để hỏi về hoàn tiền.']],
    checks: ['Mình có nói rõ đâu là lựa chọn của khách và đâu là thời gian cập nhật không?', 'Người nghe có thể làm theo chỉ dẫn của mình ngay không?'], sources: ['council', 'voa']
  },
  {
    id: 'wrong-stop-detour', level: 'B1', format: 'retell', title: 'Lỡ trạm và kịp buổi tập',
    goal: 'Kể một sự cố theo quan hệ nguyên nhân–kết quả và chọn chi tiết quan trọng.',
    material: 'Jo was taking the tram to a rehearsal when it stopped early because of roadworks. She followed the crowd off and assumed the replacement bus would stop outside the theatre. The driver explained that the bus would only go as far as the library. Jo texted the director, borrowed a bike near the library, and reached the theatre just as the group was starting. Afterward, she shared the updated route with the rest of the cast, several of whom were coming in the same way the next day.',
    materialVi: 'Jo đi tàu điện tới buổi tập thì tàu dừng sớm vì sửa đường. Cô xuống cùng mọi người và tưởng xe buýt thay thế sẽ đỗ trước nhà hát. Tài xế giải thích xe chỉ chạy đến thư viện. Jo nhắn đạo diễn, mượn xe đạp gần thư viện và tới đúng lúc nhóm vừa bắt đầu. Sau đó cô chia sẻ tuyến mới với dàn diễn viên vì một số người sẽ đi cùng đường ngày hôm sau.',
    exercise: ['Nghe và ghi các mốc: gián đoạn, giả định, lựa chọn, kết quả.', 'Kể lại trong khoảng một phút. Dùng because và so để kết nối sự việc.', 'Kể lại cho một người sẽ đi tuyến đó ngày mai. Thay trọng tâm sang thông tin họ cần biết.'],
    words: [['roadworks', 'việc sửa hoặc thi công đường', 'The tram stopped because of roadworks.'], ['replacement bus', 'xe buýt chạy thay phương tiện bị gián đoạn', 'Take the replacement bus to the library.'], ['just as', 'đúng vào lúc', 'I arrived just as the rehearsal started.']],
    structures: [['She assumed …, but …', 'Nêu kỳ vọng rồi nói điều xảy ra thực tế.'], ['Because …, she decided to …', 'Nối lý do với lựa chọn.']],
    models: [['The tram stopped early because of roadworks. Jo thought the replacement bus would go to the theatre, but it only went to the library. She texted the director, found a bike and made it just in time.', 'Tàu điện dừng sớm vì sửa đường. Jo tưởng xe thay thế tới nhà hát nhưng xe chỉ tới thư viện. Cô nhắn đạo diễn, tìm xe đạp và đến vừa kịp.'], ['If you’re coming to the theatre tomorrow, check the route before you leave. Jo had to switch from the tram to a bus and get off at the library. A bike was the fastest option from there that day.', 'Nếu mai đến nhà hát, hãy kiểm tra tuyến trước khi đi. Jo phải đổi từ tàu điện sang xe buýt rồi xuống ở thư viện. Hôm đó đi xe đạp từ đó là nhanh nhất.'], ['Jo arrived as the rehearsal started, even though her tram stopped early. When she learned the bus only went to the library, she let the director know and borrowed a bike for the rest of the trip. She shared the route with the cast afterward.', 'Jo đến đúng lúc buổi tập bắt đầu dù tàu dừng sớm. Khi biết xe chỉ tới thư viện, cô báo đạo diễn và mượn xe đạp đi nốt. Sau đó cô chia sẻ tuyến với dàn diễn viên.']],
    checks: ['Người nghe hiểu Jo thay đổi phương tiện vì sao không?', 'Ở lượt kể thứ hai, mình đã giữ những chi tiết người nghe cần nhất chưa?'], sources: ['cefr']
  },
  {
    id: 'interview-busy-shift', level: 'B1', format: 'interview', title: 'Phỏng vấn về một ca bận',
    goal: 'Kể ví dụ từ công việc hoặc trường học theo bối cảnh, nhiệm vụ, hành động và kết quả.',
    material: 'Tell me about a time you had to help several people at once. What did you do first, and how did it turn out?',
    materialVi: 'Hãy kể về lần bạn phải giúp nhiều người cùng lúc. Bạn làm gì trước và kết quả ra sao?',
    exercise: ['Chọn một trải nghiệm thật. Ghi nhanh bốn ý STAR là tình huống, nhiệm vụ, hành động và kết quả.', 'Trả lời trong khoảng 45–60 giây. Nói rõ phần việc chính bạn làm bằng “I…”.', 'Tự hỏi “What would you do differently next time?” rồi trả lời một câu.'],
    words: [['prioritize', 'xếp theo mức ưu tiên', 'I prioritized the requests that couldn’t wait.'], ['keep someone updated', 'thường xuyên báo ai biết tình hình', 'I kept the guests updated while they waited.'], ['turn out', 'diễn biến và có kết quả', 'It turned out better than we expected.']],
    structures: [['I was responsible for …', 'Nêu trách nhiệm của riêng mình.'], ['I … first, so …', 'Nối quyết định đầu tiên với kết quả.']],
    models: [['Three groups reached the hotel together. I welcomed everyone, confirmed who only needed to drop off bags, and helped that group first. Then I checked in the other two groups one at a time. Nobody had to wait without knowing what would happen next.', 'Ba nhóm tới khách sạn cùng lúc. Tôi chào khách, xác nhận nhóm nào chỉ cần gửi đồ rồi giúp nhóm đó trước. Sau đó tôi làm thủ tục lần lượt cho hai nhóm. Không ai phải đợi mà không biết bước tiếp theo.'], ['At a school event, several visitors asked for directions while I was setting up the projector. I gave my colleague the projector checklist and stayed by the entrance. The visitors found their rooms and we started on time.', 'Ở sự kiện trường, nhiều khách hỏi đường trong lúc tôi lắp máy chiếu. Tôi đưa đồng nghiệp danh sách thao tác và ở lại lối vào. Khách tìm được phòng và buổi họp bắt đầu đúng giờ.'], ['During a lunch shift, two tables needed help and a new coworker was unsure what to do. I asked her to bring water while I sorted out an incorrect order. Once the kitchen confirmed the replacement, I updated both tables. That kept things moving.', 'Trong ca trưa, hai bàn cần giúp và đồng nghiệp mới chưa rõ phải làm gì. Tôi nhờ bạn đem nước trong lúc xử lý món nhầm. Khi bếp xác nhận món thay, tôi báo cả hai bàn. Nhờ vậy công việc tiếp tục trôi chảy.']],
    checks: ['Mình đã nói rõ điều chính mình làm thay vì chỉ nói “we” chưa?', 'Kết quả có cụ thể và gắn với hành động của mình không?'], sources: ['star', 'cefr']
  },
  {
    id: 'messages-after-hours', level: 'B1', format: 'opinion', title: 'Có nên nhắn việc sau giờ làm?',
    goal: 'Nêu quan điểm, lý do và một ngoại lệ phù hợp.',
    material: 'Should work messages wait until the next morning? Think about routine questions, people on different schedules, and genuine emergencies.',
    materialVi: 'Tin nhắn công việc có nên đợi đến sáng hôm sau? Hãy nghĩ đến câu hỏi thường, người có lịch khác nhau và tình huống khẩn cấp thật sự.',
    exercise: ['Chọn quy tắc nhanh có thể áp dụng cho nhóm của bạn.', 'Đưa một lý do và ví dụ, rồi thừa nhận một ngoại lệ.', 'Nói khoảng 45 giây. Sau đó thử nói lại với người có lịch khác mình.'],
    words: [['after hours', 'ngoài giờ làm việc', 'I mute the group chat after hours.'], ['leave it until', 'để việc đến một thời điểm sau', 'Let’s leave it until the morning.'], ['urgent', 'gấp đến mức cần xử lý ngay', 'Only call if the problem is urgent.']],
    structures: [['In most cases, I’d … because …', 'Nêu quy tắc chung và lý do.'], ['The exception would be …', 'Nêu trường hợp có thể xử lý khác.']],
    models: [['I’d keep routine messages until morning so people can stop thinking about work at night. A real emergency is different. The team should have one number to call for that.', 'Mình sẽ để tin thường đến sáng để mọi người nghỉ đầu óc buổi tối. Việc khẩn cấp xử lý khác. Nhóm nên có một số riêng để gọi.'], ['It’s fine to write a message at night if nobody expects a reply. I’d schedule it to arrive during the receiver’s workday whenever possible.', 'Viết tin buổi tối vẫn được nếu không ai kỳ vọng có phản hồi ngay. Nếu được, mình sẽ hẹn gửi trong giờ làm của người nhận.'], ['I work evenings, so a strict ban would make my day harder. I’d agree on quiet hours for each person and use a phone call only for genuine emergencies.', 'Mình làm buổi tối nên cấm tuyệt đối sẽ khiến công việc khó hơn. Mình sẽ thống nhất giờ yên tĩnh theo từng người và chỉ gọi khi thật sự khẩn cấp.']],
    checks: ['Quan điểm của mình có thể tóm tắt bằng một câu không?', 'Ngoại lệ của mình có rõ tới mức người khác biết áp dụng khi nào không?'], sources: ['council', 'cefr']
  },
  {
    id: 'neighborhood-book-swap', level: 'B1', format: 'present', title: 'Giới thiệu buổi đổi sách cuối tuần',
    goal: 'Thuyết trình ngắn có mở, ba ý về cách tham gia và lời mời cuối.',
    material: 'You have one minute to introduce a neighborhood book swap. It starts at ten on Saturday in the community center. People can bring up to three books and leave with up to three. Children can join with an adult. Ask listeners to volunteer or spread the word.',
    materialVi: 'Bạn có một phút giới thiệu buổi đổi sách khu phố. Bắt đầu lúc mười giờ thứ Bảy tại trung tâm cộng đồng. Mọi người được mang và lấy tối đa ba cuốn. Trẻ em có thể tham gia cùng người lớn. Mời người nghe tình nguyện hoặc giới thiệu cho người khác.',
    exercise: ['Mở đầu bằng lợi ích hoặc một câu hỏi gần gũi.', 'Nêu thời gian, địa điểm và cách đổi sách trong hai hoặc ba cụm. Dành thời gian cho lời mời cuối.', 'Thử trình bày lại 45–75 giây mà không đọc thuộc lòng.'],
    words: [['book swap', 'buổi trao đổi sách', 'We’re holding a book swap this weekend.'], ['up to', 'tối đa đến mức nêu', 'You can bring up to three books.'], ['spread the word', 'lan truyền thông tin, giới thiệu cho người khác', 'Please spread the word to your neighbors.']],
    structures: [['Here’s how it works.', 'Đưa người nghe từ mở bài vào cách tham gia.'], ['If you’d like to help, …', 'Kết bằng lời mời cụ thể.']],
    models: [['Have you got a good book sitting unread on a shelf? Bring it to our book swap at the community center at ten on Saturday. You can bring and take up to three books. Children are welcome with an adult. If you’d like to help, please tell a neighbor about it.', 'Bạn có sách hay đang nằm trên kệ không? Mang tới buổi đổi sách lúc mười giờ thứ Bảy tại trung tâm cộng đồng. Bạn có thể mang và lấy tối đa ba cuốn. Trẻ em đi cùng người lớn được tham gia. Nếu muốn giúp, hãy báo một người hàng xóm.'], ['We’re holding a free book swap on Saturday. Here’s how it works. Bring up to three books to the community center at ten and choose up to three to take home. We could use a hand sorting the books, so please let me know if you can volunteer.', 'Thứ Bảy có buổi đổi sách miễn phí. Cách tham gia thế này. Hãy mang tối đa ba cuốn tới trung tâm cộng đồng lúc mười giờ rồi chọn tối đa ba cuốn mang về. Nhóm cần người xếp sách, hãy báo mình nếu có thể giúp.'], ['Saturday’s book swap is a chance to find new stories and meet your neighbors. We’ll be at the community center from ten. Bring no more than three books, and bring an adult if you’re under eighteen. Please share the details with someone who might enjoy it.', 'Buổi đổi sách thứ Bảy là dịp tìm truyện mới và gặp hàng xóm. Nhóm có mặt ở trung tâm cộng đồng từ mười giờ. Mang không quá ba cuốn. Trẻ em đi cùng người lớn. Hãy chia sẻ thông tin với người có thể thích.']],
    checks: ['Mình có nói giờ và địa điểm đủ rõ để ghi lại không?', 'Câu kết mời người nghe làm một việc cụ thể không?'], sources: ['cefr']
  },
  {
    id: 'neighbor-noise', level: 'B1', format: 'role', title: 'Nhờ hàng xóm vặn nhỏ nhạc',
    goal: 'Góp ý về tiếng ồn mà vẫn giữ giọng hợp tác và đề nghị cách giải quyết cụ thể.',
    material: 'Hi, I didn’t realize you could hear the music from upstairs. We’re having a small birthday dinner. Is it the music or the people talking that’s bothering you?',
    materialVi: 'Chào bạn, mình không biết tầng trên nghe được nhạc. Nhà mình đang ăn sinh nhật nhỏ. Nhạc hay tiếng nói chuyện làm phiền bạn?',
    exercise: ['Nêu điều bạn nghe thấy và lý do nó ảnh hưởng đến bạn.', 'Đưa một yêu cầu cụ thể có thể làm ngay, như giảm âm lượng hoặc đóng cửa hướng ra sân.', 'Tập phản hồi nếu hàng xóm nói họ chỉ cần thêm nửa tiếng.'],
    words: [['turn it down', 'vặn âm lượng nhỏ lại', 'Could you turn it down a bit?'], ['carry', 'truyền đi, nói về âm thanh', 'The sound carries through the walls.'], ['meet halfway', 'mỗi bên nhường một chút', 'Could we meet halfway on the time?']],
    structures: [['I think it’s mainly …', 'Nói nguyên nhân quan sát được, tránh quy kết.'], ['Would it be possible to …?', 'Đề nghị lịch sự một thay đổi cụ thể.']],
    models: [['It’s mostly the bass. I can feel it through the floor and I have an early shift tomorrow. Could you turn the music down a bit now?', 'Chủ yếu là tiếng bass. Mình cảm nhận được qua sàn mà mai có ca sớm. Bạn vặn nhạc nhỏ lại một chút ngay bây giờ được không?'], ['I think the sound is coming through the open patio door. Would it be possible to close it while you eat?', 'Mình nghĩ âm thanh vọng qua cửa mở ra sân. Bạn đóng cửa đó trong lúc ăn được không?'], ['I can wait another half hour if you keep the volume low now. Could you turn it off at ten?', 'Mình có thể đợi thêm nửa tiếng nếu bạn giảm âm lượng ngay. Mười giờ tắt nhạc được không?']],
    checks: ['Mình mô tả tiếng ồn cụ thể, tránh đánh giá người đối diện chưa?', 'Mình đề nghị việc người nghe có thể làm ngay chưa?'], sources: ['council']
  },
  {
    id: 'contrastive-stress', level: 'B1', format: 'pronunciation', title: 'Nhấn đúng chỗ khi đính chính',
    goal: 'Đổi trọng âm câu để làm nổi bật người, giờ hoặc vật cần đính chính.',
    material: 'I ordered the blue folder, not the green one. We need it by Tuesday, not Thursday. I sent it to Nina, not Mina. Could you check the email address again?',
    materialVi: 'Mình gọi bìa xanh dương, không phải xanh lá. Nhóm cần trước hoặc trong thứ Ba, không phải thứ Năm. Mình gửi Nina, không phải Mina. Bạn kiểm tra lại địa chỉ email được không?',
    exercise: ['Nghe xem các cặp blue–green, Tuesday–Thursday và Nina–Mina nổi lên thế nào.', 'Nói lại bằng cách kéo nhẹ từ cần sửa và xuống giọng ở phần còn lại. Tránh tăng âm lượng cả câu.', 'Tự tạo một tình huống nhầm lẫn. Đính chính một chi tiết và đề nghị bước tiếp theo.'],
    words: [['folder', 'bìa kẹp hồ sơ', 'I put the invoice in the blue folder.'], ['by Tuesday', 'muộn nhất thứ Ba', 'We need the form by Tuesday.'], ['double-check', 'kiểm tra lại cho chắc', 'Please double-check the address.']],
    structures: [['I meant …, not …', 'Đính chính từ khóa bằng đối chiếu.'], ['Could you check … again?', 'Đề nghị xác minh sau khi nêu chi tiết.']],
    models: [['The delivery is for room fourteen, not forty. Could you double-check the label?', 'Đơn giao cho phòng mười bốn, không phải bốn mươi. Bạn kiểm tra lại nhãn nhé?'], ['We moved the meeting to ten, not eleven. Could you update the calendar?', 'Nhóm dời cuộc họp sang mười giờ, không phải mười một. Bạn cập nhật lịch được không?'], ['I meant send the draft to Jamie. Alex can review it later.', 'Ý mình là gửi bản nháp cho Jamie. Alex có thể xem sau.']],
    checks: ['Khi nghe lại, mình nghe rõ từ nào cần được đính chính không?', 'Ngữ điệu có mềm khi đề nghị người kia kiểm tra không?'], sources: ['stress', 'voa']
  },
  {
    id: 'accessible-bus-stop', level: 'B2', format: 'photo', title: 'Một trạm xe buýt dễ tiếp cận?',
    goal: 'Phân biệt điều nhìn thấy, suy luận thận trọng và câu hỏi cần kiểm chứng.',
    material: 'Describe the Maida Vale bus stop from the point of view of a first-time visitor. What can you tell from the photo about shelter and orientation? What would you check before commenting on wheelchair access?',
    materialVi: 'Mô tả trạm Maida Vale từ góc nhìn người lần đầu đến. Từ ảnh có thể biết gì về mái che và cách định hướng? Bạn sẽ kiểm tra gì trước khi nhận xét về khả năng tiếp cận xe lăn?',
    photo: {
      file: 'maida-vale.jpg',
      alt: 'Trạm xe buýt có mái che trên một phố ở Maida Vale, London. Ảnh cho thấy vỉa hè và các tòa nhà quanh điểm chờ.',
      source: 'https://commons.wikimedia.org/wiki/File:Bus_stop_and_shelter_on_Maida_Vale,_London_W9_-_geograph.org.uk_-_5317818.jpg',
      author: 'JThomas / Geograph Britain and Ireland', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/'
    },
    exercise: ['Nói rõ hai chi tiết bạn nhìn thấy, rồi nêu một câu suy luận có “seems” hoặc “may”.', 'Đặt mình vào vị trí du khách, người dùng xe lăn hoặc người bế trẻ. Nêu cụ thể điều bạn còn cần kiểm tra.', 'Đề xuất một cải thiện có thể kiểm tra sau khi tới hiện trường.'],
    words: [['shelter', 'mái hoặc nhà chờ', 'There’s a shelter at the bus stop.'], ['clearance', 'khoảng trống cần để đi qua', 'We need enough clearance for a wheelchair.'], ['boarding point', 'vị trí hành khách bước lên xe', 'Check the width of the boarding point.']],
    structures: [['From this angle, it appears that …', 'Giới hạn nhận xét theo góc chụp.'], ['I’d verify whether … before …', 'Nêu điều cần kiểm tra trước khi kết luận.']],
    models: [['A visitor could use the shelter as a landmark. I can see that it offers a covered waiting area, but I’d measure the gap between the shelter and the curb before commenting on wheelchair access.', 'Khách có thể dùng nhà chờ làm mốc. Tôi thấy khu chờ có mái che, nhưng sẽ đo khoảng cách từ nhà chờ đến mép đường trước khi nhận xét về lối xe lăn.'], ['From this angle, I can identify the waiting area. I can’t tell whether the timetable can be read from a seated position. I’d check its height in person and test the route from the pavement to the boarding point.', 'Từ góc này tôi xác định được chỗ chờ. Tôi chưa thể biết người ngồi có đọc được bảng giờ không. Tôi sẽ xem độ cao thực tế và thử lối từ vỉa hè đến điểm lên xe.'], ['The shelter gives the stop a clear location, but I’d ask a first-time visitor to find the correct bus and direction without help. That test would tell us whether the signs work as well as they look.', 'Nhà chờ giúp nhận ra vị trí trạm, nhưng tôi sẽ nhờ khách lần đầu tự tìm chuyến đúng và hướng đi. Kết quả sẽ cho biết biển chỉ dẫn có dễ dùng như vẻ ngoài không.']],
    checks: ['Mình phân biệt quan sát và suy luận bằng cách diễn đạt nào?', 'Điều cần kiểm tra có đủ cụ thể để người khác làm theo không?'], sources: ['cefr']
  },
  {
    id: 'curb-spaces', level: 'B2', format: 'opinion', title: 'Chỗ đỗ ô tô hay làn xe đạp?',
    goal: 'Đề xuất chính sách có điều kiện và trả lời phản biện từ người bị ảnh hưởng.',
    material: 'The city could replace ten curbside car spaces with a protected cycle lane. Shop owners are worried about deliveries. Cyclists say the street is unsafe at busy times. What would you propose, and how would you judge whether it worked?',
    materialVi: 'Thành phố có thể dùng chỗ đỗ ven đường của mười ô tô để mở làn xe đạp có bảo vệ. Chủ cửa hàng lo việc giao hàng. Người đi xe đạp nói đường thiếu an toàn giờ đông. Bạn đề xuất gì và đánh giá hiệu quả thế nào?',
    exercise: ['Chọn đề xuất rõ ràng. Công nhận một quan ngại từ phía còn lại.', 'Giải thích cách hạn chế tác động. Đặt một mốc đánh giá và nêu hai chỉ số.', 'Phản hồi câu “A trial still costs us money.” bằng một câu hợp tác và một thay đổi khả thi.'],
    words: [['curbside space', 'chỗ ven đường sát mép vỉa hè', 'We’re reviewing curbside spaces on King Street.'], ['loading bay', 'chỗ xe dừng bốc dỡ hàng', 'Keep one loading bay for morning deliveries.'], ['trade-off', 'điều phải đánh đổi', 'The trade-off is fewer parking spaces near the shops.']],
    structures: [['I take the point about …, so I’d …', 'Thừa nhận quan ngại rồi nêu cách xử lý.'], ['If …, I’d be prepared to …', 'Nêu điều kiện khiến mình thay đổi quan điểm.']],
    models: [['I’d test a protected lane for three months and keep two nearby loading spaces open before ten. I take the point about delivery costs, so I’d ask shops to log missed deliveries. We’d track near misses as well, and change the layout if either problem got worse.', 'Tôi sẽ thử làn bảo vệ ba tháng và giữ hai chỗ giao hàng gần đó trước mười giờ. Tôi hiểu lo ngại chi phí nên sẽ nhờ cửa hàng ghi lượt giao bị lỡ. Ta cũng theo dõi tình huống suýt va chạm và chỉnh bố trí nếu một vấn đề xấu đi.'], ['I’d start with the junction where riders have the most trouble. Protecting that stretch would cost fewer parking spaces. If the first month showed a clear improvement in safety without major delivery delays, I’d consider extending the lane.', 'Tôi sẽ bắt đầu từ giao lộ người đi xe hay gặp khó nhất. Bảo vệ đoạn đó mất ít chỗ đỗ hơn. Nếu tháng đầu an toàn cải thiện rõ mà giao hàng không chậm nhiều, tôi sẽ cân nhắc kéo dài làn.'], ['I’d first ask how many of those ten spaces are actually used for deliveries. If most are used for long-stay parking, there’s room to rethink the layout. I’d negotiate a separate loading point and share the trial results with both groups.', 'Tôi sẽ hỏi trong mười chỗ có bao nhiêu chỗ thật sự dùng giao hàng. Nếu phần lớn là đỗ lâu, ta có thể bố trí lại. Tôi sẽ thương lượng điểm dỡ hàng riêng và gửi kết quả thử cho cả hai nhóm.']],
    checks: ['Mình phản hồi một lo ngại thật của bên còn lại chưa?', 'Các chỉ số cho biết khi nào nên đổi hướng không?'], sources: ['council', 'cefr']
  },
  {
    id: 'community-shuttle', level: 'B2', format: 'present', title: 'Báo cáo thử tuyến xe cộng đồng',
    goal: 'Trình bày số liệu chính, giới hạn của phép so sánh và bước đề xuất trong 90 giây.',
    material: 'In a fictional four-week shuttle trial, weekly passenger journeys rose from 180 to 240. Saturday accounted for most of the increase. Weekday rides changed very little. The trial coincided with a local festival in the final week. Brief the community board on what the numbers show and what they don’t show.',
    materialVi: 'Trong thử nghiệm tuyến xe giả định kéo dài bốn tuần, lượt đi mỗi tuần tăng từ 180 lên 240. Thứ Bảy đóng góp phần lớn mức tăng. Lượt ngày thường thay đổi rất ít. Tuần cuối trùng một lễ hội địa phương. Hãy báo hội đồng điều thấy được từ số liệu và giới hạn của kết quả.',
    exercise: ['Mở bằng một câu nêu con số và xu hướng đáng chú ý nhất.', 'Phân biệt mức tăng tổng và thay đổi ngày thường. Nêu lễ hội là lời giải thích có thể có.', 'Kết bằng đề xuất hành động cụ thể và cách kiểm tra lại.'],
    words: [['account for', 'chiếm hoặc giải thích một phần của tổng số', 'Saturday accounted for most of the increase.'], ['coincide with', 'xảy ra trùng thời điểm', 'The trial coincided with a festival.'], ['baseline', 'mốc ban đầu để so sánh', 'Use the first week as a baseline.']],
    structures: [['The headline figure is …', 'Dẫn số liệu nổi bật trước khi giải thích.'], ['It’s too early to tell whether …', 'Nói rõ điều chưa thể kết luận.']],
    models: [['Weekly journeys rose from 180 to 240, and most of that rise was on Saturdays. The festival may have increased demand in the last week, so I wouldn’t use that number as our normal baseline. I’d extend Saturday service for a month and count trips on ordinary weekends.', 'Lượt tuần tăng từ 180 lên 240, chủ yếu vào thứ Bảy. Lễ hội có thể đã làm nhu cầu tuần cuối cao hơn, nên tôi sẽ không lấy số đó làm mốc thường. Tôi đề xuất chạy thứ Bảy thêm một tháng và đếm lượt vào cuối tuần bình thường.'], ['The weekly total increased by sixty journeys, but weekday demand barely moved. That suggests we should examine the weekend timetable first. Before investing in more vehicles, I’d compare the next four Saturdays with the days outside the festival.', 'Tổng lượt tuần tăng 60, còn ngày thường gần như không đổi. Điều đó gợi ý nên xem lịch cuối tuần trước. Trước khi đầu tư xe, tôi sẽ so sánh bốn thứ Bảy tiếp theo với các ngày ngoài lễ hội.'], ['We know more people used the shuttle by the end of the trial. We don’t know whether they’ll keep doing so when the festival is over. My recommendation is to hold the timetable steady for now and break down the next report by day and stop.', 'Ta biết cuối kỳ nhiều người dùng xe hơn. Ta chưa biết họ có tiếp tục sau lễ hội không. Tôi đề xuất tạm giữ lịch và tách số liệu báo cáo tới theo ngày và điểm dừng.']],
    checks: ['Mình phân biệt mức tăng 60 lượt với tỷ lệ tăng chưa?', 'Mình có tránh khẳng định lễ hội là nguyên nhân đã được chứng minh không?'], sources: ['cefr']
  },
  {
    id: 'interview-tradeoffs', level: 'C1', format: 'interview', title: 'Phỏng vấn về một quyết định thiếu dữ liệu',
    goal: 'Giải thích cách đặt ngưỡng quyết định, nhận trách nhiệm và phản ánh điều sẽ làm khác.',
    material: 'Tell me about a decision you made with incomplete information that didn’t work as expected. Which assumptions did you make, what did you communicate in advance, and how did you adapt when those assumptions failed?',
    materialVi: 'Hãy kể về một quyết định bạn đưa ra khi thiếu thông tin và không đạt kỳ vọng. Bạn dựa trên giả định nào, trao đổi trước điều gì và điều chỉnh ra sao khi giả định sai?',
    exercise: ['Chọn một câu chuyện có hậu quả thật và nói rõ quyền quyết định của bạn.', 'Trình bày lựa chọn và giả định, rồi nói thông tin mới đã làm thay đổi quyết định thế nào.', 'Kết bằng một bước kiểm tra hoặc ngưỡng dừng bạn sẽ đặt trước lần sau.'],
    words: [['reversible decision', 'quyết định có thể đảo lại', 'We treated the trial as a reversible decision.'], ['signal early', 'báo sớm dấu hiệu hoặc quan ngại', 'I should have signaled the risk earlier.'], ['escalation threshold', 'ngưỡng cần chuyển vấn đề lên người có thẩm quyền', 'We set an escalation threshold before opening bookings.']],
    structures: [['I proceeded on the assumption that …', 'Nêu giả định thực sự được dùng.'], ['In hindsight, I’d have …', 'Nhìn lại và nêu cách xử lý khác.']],
    models: [['I moved our suppliers to a single delivery window because the first week’s records suggested we could handle the volume. I told the team it was a trial, but I didn’t agree on when to reverse it. When late shipments started backing up, I reopened a second window and contacted the affected suppliers. In hindsight, I’d set a clear queue threshold and a review date up front.', 'Tôi chuyển nhà cung cấp sang một khung giao vì số liệu tuần đầu cho thấy có thể xử lý đủ. Tôi báo đây là thử nghiệm nhưng chưa thống nhất khi nào quay lại. Khi hàng muộn ùn lại, tôi mở khung thứ hai và báo các nhà cung cấp bị ảnh hưởng. Nhìn lại, tôi sẽ đặt trước ngưỡng tồn và ngày đánh giá.'], ['I published a volunteer rota before two groups had confirmed. I assumed they’d accept the slots they’d used the previous month, and I told the organizers only that the timetable was provisional. When one group withdrew, I found temporary cover myself and made the open slots visible. Now I separate confirmed and unconfirmed bookings before sharing any schedule.', 'Tôi công bố lịch tình nguyện trước khi hai nhóm xác nhận. Tôi cho rằng họ sẽ nhận giờ của tháng trước và chỉ báo ban tổ chức lịch còn tạm. Khi một nhóm rút, tôi tự tìm người thay tạm và công khai các giờ còn trống. Giờ tôi tách lịch đã và chưa xác nhận trước khi chia sẻ.'], ['I approved a small equipment purchase on the assumption that our building could support it. I warned the group that installation costs might vary, but I underestimated the lead time for approval. I paused the order as soon as that changed and negotiated a hold with the vendor. Next time I’d ask facilities for written clearance before committing funds.', 'Tôi duyệt mua thiết bị nhỏ vì giả định tòa nhà dùng được. Tôi báo phí lắp có thể thay đổi nhưng đánh giá thấp thời gian xin duyệt. Tôi tạm dừng khi có thông tin mới và thương lượng giữ đơn với bên bán. Lần sau tôi sẽ xin xác nhận bằng văn bản từ ban cơ sở vật chất trước khi cam kết chi.']],
    checks: ['Mình có nhận trách nhiệm về một bước cụ thể không?', 'Biện pháp lần sau có giải quyết đúng giả định đã sai không?'], sources: ['star', 'cefr']
  },
  {
    id: 'theatre-schedule-brief', level: 'C1', format: 'retell', title: 'Tóm tắt một quyết định đổi giờ công diễn',
    goal: 'Kể lại cùng một sự kiện cho hai nhóm người nghe có nhu cầu khác nhau.',
    material: 'A small theatre moved its Friday performance from seven to eight after the lighting crew lost access to the hall for an hour. The box office offered refunds to anyone unable to stay, and the front-of-house team arranged a space for early arrivals. An automated email went out with the new time, but people who bought tickets in person weren’t on the list. Staff called the small number they could identify, and they put a notice by the entrance. The show opened at eight and most seats were filled. On Monday, the manager proposed a single contact log for all ticket sales, with permission to send show updates.',
    materialVi: 'Một nhà hát nhỏ dời buổi thứ Sáu từ bảy sang tám giờ sau khi tổ ánh sáng không vào được sảnh trong một giờ. Quầy vé hoàn tiền cho người không thể chờ, còn nhóm đón khách bố trí chỗ cho người đến sớm. Email tự động báo giờ mới, nhưng người mua trực tiếp không có trong danh sách. Nhân viên gọi những người ít ỏi họ liên hệ được và đặt thông báo ở lối vào. Buổi diễn mở đúng tám giờ và hầu hết ghế có người. Thứ Hai, quản lý đề xuất sổ liên hệ chung cho mọi vé bán, kèm sự đồng ý nhận cập nhật buổi diễn.',
    exercise: ['Tách sự kiện và quyết định bằng ba động từ: changed, notified, proposed.', 'Tóm tắt cho khách mua vé trong 30 giây, ưu tiên giờ mới và lựa chọn của họ.', 'Báo cho quản lý trong 60–90 giây, ưu tiên lỗ hổng liên hệ và cách khắc phục.'],
    words: [['front of house', 'bộ phận đón và hỗ trợ khán giả', 'Ask front of house where early guests can wait.'], ['ticket holders', 'những người có vé', 'We notified ticket holders by email.'], ['contact log', 'sổ hoặc danh sách ghi thông tin liên hệ', 'We’ll keep one contact log, with consent.']],
    structures: [['What you need to know is …', 'Đưa thông tin hữu ích nhất cho người nghe lên đầu.'], ['The immediate fix was … The remaining gap is …', 'Phân biệt giải pháp trước mắt và vấn đề còn lại.']],
    models: [['Friday’s performance now starts at eight. If the later time doesn’t work for you, the box office can offer a refund. If you’re here early, staff can show you where to wait.', 'Buổi diễn thứ Sáu giờ bắt đầu lúc tám. Nếu giờ muộn không phù hợp, quầy vé có thể hoàn tiền. Nếu đến sớm, nhân viên sẽ chỉ chỗ chờ.'], ['The lighting delay pushed the show back by an hour. The team managed arrivals and refunds, but the email missed customers who had booked in person. The priority is one consent-based contact log so we can reach people consistently next time.', 'Việc chậm lắp đèn làm buổi diễn lùi một giờ. Nhóm xử lý đón khách và hoàn tiền, nhưng email bỏ sót khách mua trực tiếp. Ưu tiên là sổ liên hệ chung có sự đồng ý để lần tới báo nhất quán.'], ['The team reduced the impact by calling the people they could and putting a sign at the door. Most seats were still filled at eight. That outcome doesn’t tell us how many people missed the message, so I’d review the ticket records before judging the response.', 'Nhóm giảm tác động bằng cách gọi người có thể liên hệ và đặt biển ở cửa. Lúc tám hầu hết ghế vẫn có người. Kết quả đó chưa cho biết bao nhiêu người không nhận được tin, nên tôi sẽ xem lại hồ sơ bán vé trước khi đánh giá cách xử lý.']],
    checks: ['Mình thay đổi thứ tự thông tin theo nhu cầu người nghe chưa?', 'Mình có giữ sai sót trong liên hệ rõ ràng mà không phóng đại hậu quả không?'], sources: ['cefr']
  },
  {
    id: 'publish-wait-times', level: 'C1', format: 'opinion', title: 'Công bố dữ liệu khi mẫu còn lệch',
    goal: 'Bảo vệ cách công bố có điều kiện trước các yêu cầu về minh bạch và độ tin cậy.',
    material: 'A council wants to publish average wait times for its advice centers. One center recorded every arrival, while another recorded only appointments. Community groups want the figures quickly. How would you balance public transparency with the risk of an unfair comparison?',
    materialVi: 'Hội đồng muốn công bố thời gian chờ trung bình ở các trung tâm tư vấn. Một nơi ghi mọi lượt đến, còn nơi kia chỉ ghi lịch hẹn. Các nhóm cộng đồng muốn có số liệu nhanh. Bạn cân bằng minh bạch và nguy cơ so sánh thiếu công bằng thế nào?',
    exercise: ['Nêu điều bạn sẽ công bố ngay và điều phải ghi chú hoặc chờ dữ liệu mới.', 'Trả lời phản biện “Any caveat just lets poorly performing centers off the hook.”', 'Chốt tiêu chí có thể công bố bảng so sánh và một thời điểm cập nhật.'],
    words: [['coverage gap', 'lỗ hổng về phần dữ liệu được ghi nhận', 'Walk-ins reveal the largest coverage gap.'], ['like-for-like comparison', 'so sánh dựa trên phạm vi hoặc điều kiện tương đương', 'Use appointments for a like-for-like comparison.'], ['caveat', 'lưu ý giới hạn của một nhận định', 'We’ll publish a caveat alongside the figures.']],
    structures: [['I’d publish … provided that …', 'Đề xuất công bố với điều kiện rõ.'], ['The figures support …, but they don’t establish …', 'Phân biệt kết luận có cơ sở và kết luận còn quá sớm.']],
    models: [['I’d release the figures with the coverage definitions attached and leave out a combined ranking. The public can see changes within each center, provided the method hasn’t changed there. I’d publish a like-for-like comparison next month, once both centers are recording all arrivals.', 'Tôi sẽ công bố cùng định nghĩa phạm vi và bỏ bảng xếp hạng chung. Công chúng có thể xem thay đổi trong từng trung tâm nếu phương pháp tại đó không đổi. Tháng tới, khi cả hai nơi ghi mọi lượt, tôi sẽ công bố so sánh tương đương.'], ['I’d publish a separate appointments-only table now and show walk-in waits for the center that tracks them. That gives residents something useful right away. To avoid hiding poor performance, I’d state which group is missing and publish a deadline for filling the gap.', 'Tôi sẽ công bố riêng bảng lịch hẹn ngay và thêm thời gian chờ khách vãng lai ở nơi có ghi. Người dân có thông tin dùng được ngay. Để tránh che hiệu quả kém, tôi sẽ nêu nhóm còn thiếu và thời hạn bổ sung.'], ['I’d publish the collection methods and the raw counts before issuing a league table. I understand the concern that caveats can be used to deflect criticism, which is why I’d pair each caveat with an action and a date. A center with missing records should have to explain when it will correct them.', 'Tôi sẽ công bố phương pháp thu thập và số lượt trước khi lập bảng xếp hạng. Tôi hiểu lo ngại rằng chú thích có thể dùng để né phê bình, nên sẽ ghép mỗi chú thích với một việc và mốc thời gian. Nơi thiếu dữ liệu cần giải thích khi nào khắc phục.']],
    checks: ['Mình có cho người nghe biết phần dữ liệu nào đủ để trả lời câu hỏi nào không?', 'Mình đưa ra trách nhiệm cụ thể chứ không chỉ kêu gọi thận trọng không?'], sources: ['cefr']
  }
];
