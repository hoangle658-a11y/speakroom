import { cam, choice, fill, lesson, task } from './vocabulary-helpers.js';

export const everydayVocabulary = [
  lesson('A1', 'vocab-family-people', 'Kể về gia đình',
    'Giới thiệu người thân, tuổi, công việc và tính cách.',
    'Giới thiệu hai người thân bằng câu ngắn và đúng đại từ.',
    ['You show a new friend a photo of your family. Say who each person is and one thing about them.', 'Bạn cho một người bạn mới xem ảnh gia đình. Hãy nói từng người là ai và một điều về họ.'], `
word | parents | bố mẹ | Parents chỉ gồm bố và mẹ. Relatives là họ hàng nói chung. | My parents live in Đà Nẵng. | Bố mẹ mình sống ở Đà Nẵng. |
contrast | older / younger | lớn tuổi hơn / nhỏ tuổi hơn | Đặt trước brother hoặc sister để phân biệt anh với em. Tiếng Anh không có từ riêng cho anh và em. | I have an older brother and a younger sister. | Mình có một anh trai và một em gái. | My big brother thân mật hơn.
phrase | This is my … | Đây là … của mình. | Dùng khi giới thiệu người trong ảnh hoặc đang đứng cạnh. Không nói He is my mother khi chỉ vào mẹ. | This is my aunt, Hoa. | Đây là cô mình, cô Hoa. |
phrase | He’s / She’s … years old. | Anh ấy / Cô ấy … tuổi. | Nói tuổi bằng be, không dùng have. | She’s eight years old. | Em ấy tám tuổi. | She’s eight. ngắn gọn và rất thường dùng.
collocation | an only child | con một | Dùng an vì only bắt đầu bằng nguyên âm. | I’m an only child, but I have six cousins. | Mình là con một, nhưng có sáu anh chị em họ. |
collocation | get along with | hòa hợp với | Theo sau là người. Thêm well để nhấn mạnh quan hệ tốt. | I get along well with my cousins. | Mình khá thân với các anh chị em họ. |
phrase | What does he / she do? | Anh ấy / Cô ấy làm nghề gì? | Câu hỏi nghề nghiệp. Trả lời bằng He’s a… hoặc She works in… | What does your sister do? She’s a nurse. | Chị bạn làm nghề gì? Chị ấy là y tá. |
word | married | đã kết hôn | Nói be married to someone, không nói married with. | My brother is married to a teacher. | Anh mình lấy một cô giáo. |
    `, [
      choice('Chọn câu nói tuổi đúng.', ['My son has five years.', 'My son is five years old.', 'My son is five year old.'], 'My son is five years old.', 'Tuổi đi với be. Danh từ years có -s khi số lớn hơn một.'),
      fill('Điền giới từ. My aunt is married ___ a doctor.', ['to'], 'Married đi với to, dù tiếng Việt nói “cưới với”.'),
      choice('Bạn muốn hỏi nghề của bố Sam.', ['What does your father do?', 'What is your father doing?', 'How is your father?'], 'What does your father do?', 'What is he doing? hỏi việc đang làm lúc này.'),
      fill('Điền mạo từ. She is ___ only child.', ['an'], 'Only bắt đầu bằng âm nguyên âm nên dùng an.'),
      fill('Điền từ còn thiếu. I get ___ well with my sister.', ['along', 'on'], 'Get along with là hòa hợp. Tiếng Anh–Anh thường nói get on.')
    ], task('Giới thiệu hai người thân: họ là ai, bao nhiêu tuổi hoặc làm gì, và bạn thân với họ thế nào.',
      'This is my older sister, Mai. She’s twenty-six, and she works in a bank. This is my grandfather. He’s seventy, and we get along really well.', 'Đây là chị mình, chị Mai. Chị ấy hai mươi sáu tuổi và làm ở ngân hàng. Đây là ông mình. Ông bảy mươi tuổi và hai ông cháu rất thân.', 'Dùng be với tuổi.', 'Chọn đúng he hoặc she.', 'Mỗi người có ít nhất một chi tiết riêng.'), [cam('relative'), cam('get-along')]),

  lesson('A1', 'vocab-daily-routine', 'Một ngày của mình',
    'Nói giờ giấc, việc nhà và mức độ thường xuyên.',
    'Kể một ngày bình thường theo thứ tự thời gian.',
    ['A classmate asks what a normal weekday looks like for you. Describe your morning and evening.', 'Bạn cùng lớp hỏi một ngày trong tuần của bạn thế nào. Hãy kể buổi sáng và buổi tối.'], `
contrast | wake up / get up | thức giấc / ra khỏi giường | Wake up là mở mắt. Get up là rời giường. Hai việc có thể cách nhau khá lâu. | I wake up at six, but I get up at six thirty. | Mình tỉnh lúc sáu giờ nhưng sáu rưỡi mới dậy. |
collocation | have breakfast | ăn sáng | Không thêm a trước tên bữa ăn. Eat breakfast cũng đúng. | I have breakfast at seven. | Mình ăn sáng lúc bảy giờ. |
collocation | take a shower | tắm vòi sen | Anh–Mỹ dùng take, Anh–Anh hay dùng have. | I take a shower after work. | Mình tắm sau giờ làm. |
word | usually | thường | Đứng trước động từ thường và sau be. | I usually walk to school. I’m usually early. | Mình thường đi bộ đến trường. Mình thường đến sớm. |
collocation | do the dishes | rửa bát | Nhiều việc nhà đi với do như do the laundry, do homework. | My brother does the dishes on Mondays. | Em mình rửa bát vào các thứ Hai. | Wash the dishes cùng nghĩa.
collocation | get home | về đến nhà | Không dùng to trước home. | I get home around six. | Khoảng sáu giờ mình về đến nhà. |
collocation | go to bed | đi ngủ | Nói việc lên giường để ngủ. Fall asleep là lúc thật sự thiếp đi. | I go to bed at eleven. | Mình đi ngủ lúc mười một giờ. |
phrase | How often do you …? | Bạn … bao lâu một lần? | Trả lời bằng every day, twice a week hoặc never. | How often do you cook? Twice a week. | Bạn nấu ăn bao lâu một lần? Hai lần một tuần. |
    `, [
      choice('Chọn vị trí đúng của usually.', ['I drink usually tea.', 'I usually drink tea.', 'Usually I am drink tea.'], 'I usually drink tea.', 'Trạng từ tần suất đứng trước động từ thường.'),
      choice('Chọn câu đúng.', ['I get to home at six.', 'I get home at six.', 'I get at home six.'], 'I get home at six.', 'Home ở đây là trạng từ nên không cần to.'),
      fill('Điền động từ. I always ___ my homework after dinner.', ['do'], 'Homework đi với do, không đi với make.'),
      fill('Điền dạng đúng của have. She ___ breakfast at seven.', ['has'], 'Ngôi he, she, it dùng has.'),
      choice('“Twice a week” trả lời câu hỏi nào?', ['What time do you run?', 'How often do you run?', 'Where do you run?'], 'How often do you run?', 'How often hỏi mức độ thường xuyên.')
    ], task('Kể ngày thường của bạn trong bốn câu, có giờ cụ thể và một từ chỉ tần suất.',
      'I usually wake up at six. I have breakfast at seven and take the bus to work. I get home around six, and my husband does the dishes. I go to bed at eleven.', 'Mình thường tỉnh lúc sáu giờ. Bảy giờ mình ăn sáng rồi đi xe buýt đi làm. Khoảng sáu giờ mình về đến nhà, còn chồng mình rửa bát. Mười một giờ mình đi ngủ.', 'Dùng at với giờ.', 'Đặt usually đúng chỗ.', 'Kể theo thứ tự thời gian.'), [cam('usually'), cam('get-up')]),

  lesson('A1', 'vocab-weather-clothes', 'Thời tiết và quần áo',
    'Hỏi thời tiết, chọn đồ mặc và nhắc bạn mang theo.',
    'Tả thời tiết hôm nay và khuyên bạn mặc gì.',
    ['Your friend is visiting your city tomorrow. Tell them about the weather and what to bring.', 'Mai bạn của bạn đến thành phố bạn ở. Hãy nói về thời tiết và đồ cần mang.'], `
phrase | What’s the weather like? | Thời tiết thế nào? | Dùng like. Không nói How is the weather like? | What’s the weather like in Huế today? | Hôm nay thời tiết ở Huế thế nào? | How’s the weather? cũng đúng khi bỏ like.
phrase | It’s … | Trời … | Tả thời tiết luôn cần it làm chủ ngữ. | It’s hot and sunny. | Trời nóng và nắng. |
contrast | raining / rainy | đang mưa / hay mưa | It’s raining nói lúc này. Rainy là tính từ tả ngày hoặc mùa. | It’s raining now. July is a rainy month. | Giờ trời đang mưa. Tháng Bảy là tháng mưa nhiều. |
word | humid | ẩm, nồm | Hợp để tả cái nóng ở miền nhiệt đới. | Summers here are hot and humid. | Mùa hè ở đây nóng và ẩm. |
contrast | wear / put on | mặc (trạng thái) / mặc vào | Wear nói đang có trên người. Put on nói hành động mặc vào. | Put on your coat. Why are you wearing sandals? | Mặc áo khoác vào đi. Sao bạn lại đi dép? |
word | jacket | áo khoác ngắn | Coat thường dài và ấm hơn jacket. | Bring a light jacket for the evening. | Mang một áo khoác mỏng cho buổi tối nhé. |
collocation | a pair of shoes | một đôi giày | Dùng a pair of với shoes, socks, jeans, glasses. | I need a pair of waterproof shoes. | Mình cần một đôi giày chống nước. |
phrase | Don’t forget to … | Đừng quên … | Theo sau là to và động từ nguyên thể. | Don’t forget to bring an umbrella. | Đừng quên mang ô nhé. |
    `, [
      choice('Chọn câu hỏi đúng.', ['How is the weather like?', 'What’s the weather like?', 'What the weather is?'], 'What’s the weather like?', 'What… like? là mẫu hỏi miêu tả.'),
      fill('Điền chủ ngữ còn thiếu. ___ is cold this morning.', ['It'], 'Tiếng Anh cần it khi nói thời tiết, không bỏ chủ ngữ như tiếng Việt.'),
      choice('Bạn đang ở ngoài và nước rơi từ trên trời xuống.', ['It’s raining.', 'It rains.', 'It’s rain.'], 'It’s raining.', 'Việc đang diễn ra dùng be và động từ -ing.'),
      fill('Điền từ. I bought a ___ of jeans.', ['pair'], 'Jeans luôn ở số nhiều và đếm bằng a pair of.'),
      fill('Điền dạng đúng của bring. Don’t forget ___ a hat.', ['to bring'], 'Don’t forget đi với to và động từ nguyên thể.')
    ], task('Nhắn cho bạn: thời tiết ngày mai, nên mặc gì và một món đừng quên.',
      'Hi! It’s hot and humid here, and it’s going to rain in the afternoon. Wear light clothes, and don’t forget to bring an umbrella.', 'Chào bạn! Ở đây nóng, ẩm, chiều trời sẽ mưa. Mặc đồ mỏng thôi và đừng quên mang ô nhé.', 'Câu tả thời tiết có it.', 'Có một lời khuyên về quần áo.', 'Dùng don’t forget to.'), [cam('weather'), cam('wear')]),

  lesson('A1', 'vocab-home-rooms', 'Nhà ở và đồ đạc',
    'Tả phòng, chỉ vị trí đồ vật và nói món gì bị hỏng.',
    'Giúp khách tìm đồ trong nhà bạn.',
    ['A friend is staying at your apartment while you are out. Tell them where things are.', 'Một người bạn ở nhờ căn hộ của bạn khi bạn vắng nhà. Hãy chỉ chỗ để đồ.'], `
phrase | There’s / There are | Có … | There’s cho một vật, there are cho nhiều vật. Không dùng have để nói sự tồn tại. | There’s a table by the window. There are two chairs. | Có một cái bàn cạnh cửa sổ. Có hai cái ghế. |
word | fridge | tủ lạnh | Cách nói thường ngày của refrigerator. | There’s some juice in the fridge. | Trong tủ lạnh có nước trái cây. |
contrast | in / on / under | trong / trên bề mặt / dưới | In cho bên trong, on cho mặt trên có tiếp xúc, under cho phía dưới. | The keys are on the desk, not in the drawer. | Chìa khóa ở trên bàn, không phải trong ngăn kéo. |
collocation | next to | cạnh | Không nói next of hoặc near to. Near nói gần, next to nói sát bên. | The bathroom is next to the kitchen. | Phòng tắm ở cạnh bếp. |
collocation | turn on / turn off | bật / tắt | Dùng cho đèn, máy, nước. Không dùng open hay close với đèn. | Please turn off the lights when you leave. | Khi đi nhớ tắt đèn nhé. |
word | broken | bị hỏng | Be broken tả trạng thái. Với máy móc cũng nói doesn’t work. | The washing machine is broken. | Máy giặt bị hỏng. | The washing machine doesn’t work.
collocation | make the bed | dọn giường | Nghĩa là trải lại chăn ga cho gọn, không phải đóng giường. | You don’t need to make the bed. | Bạn không cần dọn giường đâu. |
phrase | Make yourself at home. | Cứ tự nhiên như ở nhà. | Lời mời thân thiện khi khách vừa đến. | Come in! Make yourself at home. | Vào đi! Cứ tự nhiên như ở nhà nhé. |
    `, [
      choice('Chọn câu tự nhiên.', ['In my room has a big window.', 'There is a big window in my room.', 'My room there is a big window.'], 'There is a big window in my room.', 'Tiếng Việt nói “trong phòng có”, tiếng Anh dùng there is.'),
      choice('Bạn muốn nhờ tắt đèn.', ['Please close the light.', 'Please turn off the light.', 'Please turn down the light on.'], 'Please turn off the light.', 'Đèn và máy dùng turn on, turn off.'),
      fill('Điền giới từ. The cat is sleeping ___ the table, on the floor.', ['under'], 'Con mèo nằm dưới sàn, phía dưới bàn.'),
      fill('Điền từ. There ___ three bedrooms upstairs.', ['are'], 'Three bedrooms là số nhiều nên dùng are.'),
      fill('Điền từ. The shop is next ___ the bank.', ['to'], 'Cụm cố định là next to.')
    ], task('Viết lời nhắn cho bạn ở nhờ: chỗ để hai món đồ, một thứ bị hỏng và một việc cần tắt.',
      'Make yourself at home! There’s food in the fridge, and the towels are in the closet next to the bathroom. The fan in the kitchen is broken. Please turn off the lights when you go out.', 'Cứ tự nhiên như ở nhà nhé! Trong tủ lạnh có đồ ăn, khăn ở tủ cạnh phòng tắm. Quạt trong bếp bị hỏng. Khi ra ngoài bạn tắt đèn giúp mình.', 'Dùng there is hoặc there are.', 'Chỉ vị trí bằng in, on hoặc next to.', 'Dùng turn off.'), [cam('fridge'), cam('turn-off')]),

  lesson('A2', 'vocab-hobbies-free-time', 'Sở thích và thời gian rảnh',
    'Nói thích gì, giỏi gì và rủ bạn cùng làm.',
    'Nói về một sở thích có lý do, rồi rủ người khác tham gia.',
    ['You meet someone at a weekend event. Find out what you both enjoy and suggest doing something together.', 'Bạn gặp một người ở sự kiện cuối tuần. Hãy tìm điểm chung và rủ họ làm gì đó cùng nhau.'], `
phrase | be into something | mê, thích | Thân mật. Theo sau là danh từ hoặc động từ -ing. | I’m really into photography these days. | Dạo này mình rất mê chụp ảnh. | I’m interested in photography. trung tính hơn.
phrase | be good at | giỏi về | Dùng at, không dùng in. Sau at là danh từ hoặc -ing. | She’s good at drawing. | Cô ấy vẽ giỏi. |
collocation | take up | bắt đầu một sở thích | Nói bắt đầu một hoạt động mới và làm đều. | I took up swimming last year. | Năm ngoái mình bắt đầu tập bơi. |
collocation | in my free time | lúc rảnh | Dùng in. In my spare time cùng nghĩa. | I bake in my free time. | Lúc rảnh mình làm bánh. |
phrase | I can’t stand … | Mình không chịu nổi … | Mạnh hơn don’t like. Theo sau là danh từ hoặc -ing. | I can’t stand waiting in line. | Mình không chịu nổi việc xếp hàng. |
contrast | bored / boring | cảm thấy chán / gây chán | Người bored vì việc gì đó boring. | I was bored because the game was boring. | Mình chán vì trò chơi đó nhạt. |
phrase | Do you feel like …? | Bạn có muốn … không? | Lời rủ thân mật. Sau like dùng -ing. | Do you feel like going for a walk? | Bạn có muốn đi dạo không? | Do you want to go for a walk?
phrase | It helps me unwind. | Việc đó giúp mình thư giãn. | Unwind là thả lỏng sau lúc căng thẳng. | Gardening helps me unwind after work. | Làm vườn giúp mình thư giãn sau giờ làm. |
    `, [
      choice('Chọn câu đúng.', ['I’m good in cooking.', 'I’m good at cooking.', 'I’m good at cook.'], 'I’m good at cooking.', 'Good at và sau giới từ dùng -ing.'),
      choice('Bộ phim làm bạn buồn ngủ. Bạn nói gì về phim?', ['The movie was bored.', 'The movie was boring.', 'The movie was bore.'], 'The movie was boring.', 'Thứ gây ra cảm giác dùng -ing.'),
      fill('Điền dạng đúng của watch. Do you feel like ___ a movie?', ['watching'], 'Feel like đi với -ing.'),
      fill('Điền từ. He took ___ running to get healthy.', ['up'], 'Take up nghĩa là bắt đầu một hoạt động mới.'),
      fill('Điền giới từ. What do you do ___ your free time?', ['in'], 'Cụm in your free time.')
    ], task('Nói về một sở thích: bắt đầu khi nào, vì sao thích, rồi rủ người nghe làm cùng.',
      'I took up cycling two years ago, and I’m really into it. It helps me unwind after work. Do you feel like going for a ride on Sunday?', 'Hai năm trước mình bắt đầu đạp xe và giờ rất mê. Nó giúp mình thư giãn sau giờ làm. Chủ nhật bạn có muốn đi đạp xe không?', 'Có thời điểm bắt đầu.', 'Có một lý do.', 'Kết bằng lời rủ có -ing.'), [cam('take-up'), cam('unwind')]),

  lesson('A2', 'vocab-eating-out', 'Đi ăn nhà hàng',
    'Đặt bàn, hỏi món, báo sự cố và chia hóa đơn.',
    'Đi trọn một bữa ăn từ lúc đặt bàn đến lúc trả tiền.',
    ['You take two friends to a restaurant. One of them does not eat meat. Order, fix a small problem and pay.', 'Bạn dẫn hai người bạn đi ăn. Một người không ăn thịt. Hãy gọi món, xử lý một trục trặc nhỏ rồi thanh toán.'], `
phrase | a table for three | bàn cho ba người | Dùng for với số người. | Hi, we’d like a table for three, please. | Chào bạn, cho chúng tôi bàn ba người. |
phrase | What do you recommend? | Bạn gợi ý món nào? | Hỏi nhân viên khi chưa biết chọn gì. | It all looks good. What do you recommend? | Món nào trông cũng ngon. Bạn gợi ý món nào? |
word | vegetarian | người ăn chay, đồ chay | Vegetarian không ăn thịt cá. Vegan không ăn cả trứng, sữa. | My friend is vegetarian. Does this have meat in it? | Bạn tôi ăn chay. Món này có thịt không? |
phrase | Does it come with …? | Món này có kèm … không? | Hỏi đồ ăn kèm đã tính trong giá. | Does it come with rice? | Món này có kèm cơm không? |
phrase | I’ll have … | Cho tôi … | Cách gọi món tự nhiên. Không nói I will eat. | I’ll have the grilled fish. | Cho tôi món cá nướng. | Could I get the grilled fish? lịch sự và cũng phổ biến.
phrase | This isn’t what I ordered. | Đây không phải món tôi gọi. | Thêm I’m sorry, but… ở đầu cho nhẹ. | I’m sorry, but this isn’t what I ordered. | Xin lỗi, đây không phải món tôi gọi. |
collocation | split the bill | chia hóa đơn | Mỗi người trả một phần. Anh–Mỹ hay nói check thay cho bill. | Can we split the bill three ways? | Chúng tôi chia hóa đơn làm ba được không? | Could we get separate checks?
phrase | It’s on me. | Để mình mời. | Nói khi bạn trả cho cả nhóm. | Put your wallet away. It’s on me. | Cất ví đi. Để mình mời. | My treat.
    `, [
      choice('Bạn gọi món mì. Câu nào tự nhiên nhất?', ['I will eat the noodles.', 'I’ll have the noodles, please.', 'Give me noodles.'], 'I’ll have the noodles, please.', 'I’ll have là cách gọi món thông dụng và lịch sự.'),
      choice('Nhân viên mang nhầm món.', ['I’m sorry, but this isn’t what I ordered.', 'You are wrong.', 'I don’t order you.'], 'I’m sorry, but this isn’t what I ordered.', 'Mở đầu nhẹ nhàng rồi nêu rõ vấn đề.'),
      fill('Điền giới từ. A table ___ four, please.', ['for'], 'Dùng for với số người.'),
      fill('Điền từ. Does the soup come ___ bread?', ['with'], 'Come with nghĩa là có kèm theo.'),
      choice('“It’s on me” nghĩa là gì?', ['Món ăn đổ lên người tôi.', 'Tôi sẽ trả tiền.', 'Đó là lỗi của tôi.'], 'Tôi sẽ trả tiền.', 'Trong bữa ăn, câu này là lời mời.')
    ], task('Đóng vai khách: xin bàn, hỏi về một món cho bạn ăn chay, gọi món và xin chia hóa đơn.',
      'Hi, a table for three, please. My friend is vegetarian. Does the curry have meat in it? Great, she’ll have that, and I’ll have the grilled fish. Could we split the bill, please?', 'Chào bạn, cho bàn ba người. Bạn tôi ăn chay. Món cà ri có thịt không? Tuyệt, cô ấy dùng món đó, còn tôi lấy cá nướng. Chúng tôi chia hóa đơn được không?', 'Hỏi rõ thành phần món.', 'Dùng I’ll have hoặc she’ll have.', 'Có lời đề nghị lịch sự với could.'), [cam('vegetarian'), cam('split')]),

  lesson('A2', 'vocab-phone-internet', 'Điện thoại và mạng',
    'Nói mất kết nối, hết pin và nhờ hướng dẫn.',
    'Mô tả lỗi thiết bị đủ rõ để người khác giúp được.',
    ['Your video call keeps freezing. Explain the problem to a friend and try two simple fixes.', 'Cuộc gọi video của bạn cứ bị đứng. Hãy giải thích cho bạn mình và thử hai cách khắc phục.'], `
phrase | You’re breaking up. | Tiếng bạn bị ngắt quãng. | Nói khi nghe chập chờn. Giữa hai người yêu nhau, break up lại là chia tay. | Sorry, you’re breaking up. Can you say that again? | Xin lỗi, tiếng bạn bị ngắt. Bạn nói lại được không? |
collocation | run out of battery | hết pin | Run out of dùng được với tiền, thời gian, sữa. | I’m about to run out of battery. | Máy mình sắp hết pin. | My phone’s about to die. rất thân mật.
collocation | charge your phone | sạc điện thoại | Bộ sạc là charger. | Can I charge my phone here? | Mình sạc điện thoại ở đây được không? |
word | freeze | đứng hình | Quá khứ là froze. Dùng cho màn hình và cuộc gọi. | The screen froze again. | Màn hình lại đứng rồi. |
collocation | restart the app | khởi động lại ứng dụng | Re- nghĩa là làm lại. | Try restarting the app. | Thử khởi động lại ứng dụng xem. |
phrase | Try turning it off and on again. | Thử tắt rồi bật lại xem. | Try và -ing nghĩa là thử một cách xem có hiệu quả không. | Try turning the router off and on again. | Thử tắt bộ phát rồi bật lại xem. |
collocation | log in to | đăng nhập vào | Viết rời khi là động từ. Login viết liền là danh từ. | I can’t log in to my account. | Mình không đăng nhập được vào tài khoản. |
phrase | I’ll call you back. | Mình gọi lại sau nhé. | Đặt you giữa call và back. | The signal is bad here. I’ll call you back. | Chỗ này sóng yếu. Mình gọi lại sau nhé. |
    `, [
      choice('Bạn nghe tiếng người kia chập chờn.', ['You’re breaking up.', 'You’re broken.', 'You’re breaking down.'], 'You’re breaking up.', 'Break up nói tiếng bị ngắt. Break down nói xe hoặc máy hỏng.'),
      fill('Điền từ. We’ve run out ___ milk.', ['of'], 'Run out of nghĩa là hết thứ gì.'),
      choice('Chọn trật tự đúng.', ['I’ll call back you.', 'I’ll call you back.', 'I’ll back call you.'], 'I’ll call you back.', 'Đại từ phải đứng giữa call và back.'),
      fill('Điền dạng đúng của restart. Have you tried ___ it?', ['restarting'], 'Try và -ing: thử một cách khắc phục.'),
      fill('Điền quá khứ của freeze. My screen ___ during the call.', ['froze'], 'Freeze, froze, frozen.')
    ], task('Nhắn cho người hỗ trợ: lỗi gì, xảy ra khi nào, bạn đã thử gì.',
      'Hi, my video call keeps freezing after a few minutes. I tried restarting the app, but it didn’t help. Should I try turning the router off and on again?', 'Chào bạn, cuộc gọi video của mình cứ vài phút lại đứng. Mình đã thử khởi động lại ứng dụng nhưng không được. Mình có nên tắt bật lại bộ phát không?', 'Nêu lỗi và thời điểm.', 'Nói cách đã thử.', 'Kết bằng một câu hỏi cụ thể.'), [cam('break-up'), cam('run-out')]),

  lesson('A2', 'vocab-past-weekend', 'Kể lại cuối tuần vừa rồi',
    'Dùng từ nối và phản ứng khi nghe chuyện.',
    'Kể một chuyện ngắn có mở đầu, diễn biến và cảm xúc.',
    ['It is Monday morning. A coworker asks about your weekend. Tell a short story and react to theirs.', 'Sáng thứ Hai, đồng nghiệp hỏi cuối tuần của bạn. Hãy kể một chuyện ngắn và phản ứng với chuyện của họ.'], `
phrase | How was your weekend? | Cuối tuần của bạn thế nào? | Câu mở chuyện quen thuộc đầu tuần. Trả lời rồi hỏi lại. | How was your weekend? It was great, thanks. How about yours? | Cuối tuần bạn thế nào? Vui lắm, cảm ơn. Còn bạn? |
collocation | go away for the weekend | đi chơi xa cuối tuần | Away nói rời khỏi nơi mình sống. | We went away for the weekend. | Cuối tuần chúng mình đi chơi xa. |
contrast | at first / first of all | lúc đầu / trước hết | At first báo trước sẽ có thay đổi. First of all mở đầu một danh sách. | At first I was nervous, but then I had fun. | Lúc đầu mình hồi hộp, nhưng rồi thấy vui. |
word | suddenly | bỗng nhiên | Dùng cho điều bất ngờ giữa câu chuyện. | Suddenly, all the lights went out. | Bỗng nhiên tất cả đèn tắt hết. |
phrase | end up doing | rốt cuộc lại làm gì | Nói kết quả khác dự tính. Theo sau là -ing. | We missed the bus and ended up walking home. | Chúng mình lỡ xe buýt nên rốt cuộc đi bộ về. |
phrase | It was worth it. | Rất đáng. | Nói dù tốn công hay tiền vẫn hài lòng. | The hike was hard, but it was worth it. | Leo núi mệt thật nhưng rất đáng. |
phrase | No way! | Không thể nào! | Phản ứng ngạc nhiên, thân mật. | You met him at the airport? No way! | Bạn gặp anh ấy ở sân bay á? Không thể nào! | Really?
phrase | That sounds … | Nghe … nhỉ. | Theo sau là tính từ. Sound like đi với danh từ. | That sounds amazing. | Nghe tuyệt nhỉ. | That sounds like fun.
    `, [
      choice('Chọn từ hợp chỗ trống. ___ I didn’t like the food, but now I love it.', ['At first', 'First of all', 'Firstly'], 'At first', 'At first đi với sự thay đổi về sau.'),
      fill('Điền dạng đúng của stay. It rained, so we ended up ___ home.', ['staying'], 'End up đi với -ing.'),
      choice('Bạn bè kể vừa trúng vé xem hòa nhạc. Chọn phản ứng hợp.', ['No way! That sounds amazing.', 'No way. I don’t want.', 'It was worth.'], 'No way! That sounds amazing.', 'No way ở đây là ngạc nhiên thích thú.'),
      fill('Điền từ. The ticket was expensive, but it was worth ___.', ['it'], 'It was worth it là cụm cố định.'),
      fill('Điền quá khứ của go. We ___ away for the weekend.', ['went'], 'Go, went, gone.')
    ], task('Kể cuối tuần của bạn trong bốn đến năm câu, có một điều bất ngờ và cảm xúc cuối cùng.',
      'We went away for the weekend. At first the weather was perfect. Suddenly, it started to rain, and we ended up playing cards in a tiny café. We got wet, but it was worth it. How was your weekend?', 'Cuối tuần chúng mình đi chơi xa. Lúc đầu trời đẹp tuyệt. Bỗng nhiên trời mưa và rốt cuộc chúng mình ngồi đánh bài trong một quán nhỏ. Bị ướt nhưng rất đáng. Cuối tuần bạn thế nào?', 'Động từ kể chuyện ở quá khứ.', 'Có một điểm bất ngờ.', 'Hỏi lại người nghe.'), [cam('end-up'), cam('worth')]),

  lesson('B1', 'vocab-job-search', 'Tìm việc và phỏng vấn',
    'Nói kinh nghiệm, điểm mạnh và hỏi về công việc.',
    'Trả lời hai câu phỏng vấn thường gặp bằng ví dụ thật.',
    ['You have an interview for an office job. Explain your experience and ask one thoughtful question.', 'Bạn phỏng vấn một công việc văn phòng. Hãy trình bày kinh nghiệm và hỏi một câu có chiều sâu.'], `
collocation | apply for a job | nộp đơn xin việc | Apply for công việc, apply to công ty. | I applied for three jobs last month. | Tháng trước tôi nộp đơn ba nơi. |
collocation | be responsible for | chịu trách nhiệm về | Theo sau là danh từ hoặc -ing. | I was responsible for training new staff. | Tôi phụ trách đào tạo nhân viên mới. | I was in charge of training. cùng nghĩa.
word | strength | điểm mạnh | Trái nghĩa trong phỏng vấn là weakness. | One of my strengths is staying calm under pressure. | Một điểm mạnh của tôi là giữ bình tĩnh khi áp lực. |
collocation | meet a deadline | kịp hạn | Miss a deadline là trễ hạn. | We met every deadline last year. | Năm ngoái chúng tôi kịp mọi thời hạn. |
phrase | I have experience in … | Tôi có kinh nghiệm về … | Experience nghĩa này không đếm được. Không nói many experiences. | I have three years of experience in sales. | Tôi có ba năm kinh nghiệm bán hàng. |
phrasal | deal with | xử lý | Dùng cho vấn đề và cả khách hàng. | I dealt with complaints every day. | Ngày nào tôi cũng xử lý khiếu nại. |
phrase | What does a typical day look like? | Một ngày làm việc thường ra sao? | Câu hỏi tốt để hỏi ngược nhà tuyển dụng. | What does a typical day look like in this role? | Một ngày ở vị trí này thường ra sao ạ? |
phrase | I’m looking to … | Tôi đang muốn … | Nói mục tiêu nghề nghiệp, tự nhiên và chủ động. | I’m looking to grow into a team lead role. | Tôi muốn phát triển lên vị trí trưởng nhóm. |
    `, [
      choice('Chọn câu đúng.', ['I have many experiences in marketing.', 'I have a lot of experience in marketing.', 'I have a lot experience of marketing.'], 'I have a lot of experience in marketing.', 'Kinh nghiệm làm việc là danh từ không đếm được.'),
      fill('Điền giới từ. She applied ___ the manager position.', ['for'], 'Apply for một vị trí.'),
      fill('Điền dạng đúng của manage. I was responsible for ___ the budget.', ['managing'], 'Sau giới từ for dùng -ing.'),
      choice('Bạn hoàn thành đúng hạn. Cụm nào đúng?', ['catch the deadline', 'meet the deadline', 'reach the deadline time'], 'meet the deadline', 'Kết hợp từ tự nhiên là meet a deadline.'),
      fill('Điền từ. I had to deal ___ difficult customers.', ['with'], 'Deal with nghĩa là xử lý.')
    ], task('Trả lời “Tell me about yourself” trong bốn câu, có một ví dụ cụ thể và một mục tiêu.',
      'I have three years of experience in customer service. In my last job, I was responsible for a team of four, and we cut waiting times by a third. One of my strengths is staying calm when things get busy. I’m looking to move into training.', 'Tôi có ba năm kinh nghiệm chăm sóc khách hàng. Ở công việc gần nhất tôi phụ trách nhóm bốn người và chúng tôi giảm được một phần ba thời gian chờ. Một điểm mạnh của tôi là bình tĩnh khi đông việc. Tôi muốn chuyển sang mảng đào tạo.', 'Có số liệu hoặc ví dụ thật.', 'Dùng experience ở dạng không đếm được.', 'Nêu mục tiêu ở câu cuối.'), [cam('apply'), cam('responsible'), cam('deadline')]),

  lesson('B1', 'vocab-money-budget', 'Tiền bạc và chi tiêu',
    'Nói về tiết kiệm, giá trị và quyết định mua.',
    'Giải thích một quyết định chi tiêu và cho lời khuyên.',
    ['A friend spends too much each month and asks for advice. Discuss what to cut and what is worth paying for.', 'Một người bạn tháng nào cũng tiêu quá tay và hỏi ý kiến. Hãy bàn xem nên cắt gì và gì đáng tiền.'], `
collocation | stick to a budget | bám theo ngân sách | Stick to nghĩa là giữ đúng điều đã định. | I find it hard to stick to a budget. | Mình thấy khó bám theo ngân sách. |
collocation | save up for | để dành tiền cho | Có mục tiêu cụ thể sau for. | I’m saving up for a new laptop. | Mình đang để dành mua máy tính mới. |
phrase | can afford | đủ tiền, đủ khả năng | Theo sau là danh từ hoặc to và động từ. | We can’t afford to eat out every day. | Chúng mình không đủ tiền ngày nào cũng ăn ngoài. |
phrasal | cut back on | cắt giảm | Giảm bớt chứ không bỏ hẳn. | I’m cutting back on coffee shops. | Mình đang bớt đi cà phê. | Cut down on cũng dùng được.
contrast | borrow / lend | mượn / cho mượn | Người nhận thì borrow from, người đưa thì lend to. | Can I borrow twenty dollars? Sure, I can lend you twenty. | Cho mình mượn hai mươi đô nhé? Được, mình cho mượn. |
idiom | cost an arm and a leg | đắt cắt cổ | Thân mật, có ý phóng đại. | That jacket cost an arm and a leg. | Cái áo đó đắt cắt cổ. |
phrase | good value for money | đáng đồng tiền | Giá có thể cao nhưng chất lượng tương xứng. Cheap thì chỉ nói giá thấp. | The pass is good value for money if you ride daily. | Vé tháng đáng tiền nếu ngày nào bạn cũng đi. |
collocation | an impulse buy | món mua bốc đồng | Món không định mua từ trước. | The blender was an impulse buy. | Cái máy xay là mua bốc đồng. |
    `, [
      choice('Bạn cần tiền từ bạn mình.', ['Can you borrow me some money?', 'Can you lend me some money?', 'Can I lend some money from you?'], 'Can you lend me some money?', 'Người đưa tiền là người lend.'),
      fill('Điền dạng đúng của buy. We can’t afford ___ a car this year.', ['to buy'], 'Afford đi với to và động từ.'),
      choice('Bạn uống ít trà sữa hơn trước nhưng chưa bỏ.', ['I’ve cut back on milk tea.', 'I’ve cut off milk tea.', 'I’ve cut out of milk tea.'], 'I’ve cut back on milk tea.', 'Cut back on là giảm bớt.'),
      fill('Điền giới từ. I’m saving up ___ a trip to Japan.', ['for'], 'Save up for một mục tiêu.'),
      choice('Đôi giày hai trăm đô nhưng đi được mười năm. Nhận xét nào hợp?', ['They were cheap.', 'They were good value for money.', 'They were an impulse buy.'], 'They were good value for money.', 'Giá cao nhưng xứng đáng với thời gian dùng.')
    ], task('Khuyên một người bạn chi tiêu quá tay: một khoản nên giảm, một khoản đáng giữ, kèm lý do.',
      'I’d cut back on delivery, because the fees add up quickly. I’d keep the gym, though. If you go three times a week, it’s good value for money. Once you stick to a budget for a month, saving up for your trip will feel easier.', 'Mình sẽ bớt gọi đồ ăn, vì phí giao cộng lại khá nhiều. Nhưng mình sẽ giữ phòng gym. Đi ba buổi một tuần thì đáng tiền. Bám ngân sách được một tháng rồi thì để dành cho chuyến đi sẽ dễ hơn.', 'Phân biệt giảm với bỏ hẳn.', 'Mỗi lời khuyên có lý do.', 'Dùng I’d để khuyên nhẹ nhàng.'), [cam('afford'), cam('budget'), cam('lend')]),

  lesson('B1', 'vocab-health-habits', 'Sức khỏe và thói quen',
    'Nói về giấc ngủ, căng thẳng và thay đổi lối sống.',
    'Kể một thói quen đã đổi và ảnh hưởng của nó.',
    ['You have been tired for weeks. Talk with a friend about your habits and agree on one realistic change.', 'Mấy tuần nay bạn mệt mỏi. Hãy nói với bạn mình về thói quen và chọn một thay đổi khả thi.'], `
phrase | feel run down | thấy kiệt sức | Mệt kéo dài, dễ ốm. Khác với tired sau một ngày. | I’ve been feeling run down lately. | Dạo này mình thấy kiệt sức. |
collocation | get enough sleep | ngủ đủ | Enough đứng trước danh từ và sau tính từ. | I don’t get enough sleep on weekdays. | Ngày thường mình ngủ không đủ. |
collocation | get into the habit of | tập thành thói quen | Sau of dùng -ing. Break a habit là bỏ thói quen. | I got into the habit of checking my phone in bed. | Mình quen kiểu nằm giường xem điện thoại. |
contrast | used to do / be used to doing | từng làm / đã quen với | Used to do nói quá khứ nay không còn. Be used to đi với -ing, nói sự quen. | I used to skip breakfast. Now I’m used to eating early. | Trước đây mình hay bỏ bữa sáng. Giờ mình quen ăn sớm rồi. |
phrasal | give up | từ bỏ | Theo sau là danh từ hoặc -ing. | He gave up smoking last spring. | Anh ấy bỏ thuốc mùa xuân năm ngoái. |
collocation | work out | tập thể dục | Nghĩa này không cần tân ngữ. Danh từ viết liền là workout. | I work out twice a week. | Mình tập hai buổi mỗi tuần. |
phrase | It’s taking a toll on me. | Việc đó đang bào mòn mình. | Nói ảnh hưởng xấu tích lại theo thời gian. | The night shifts are taking a toll on me. | Ca đêm đang bào mòn mình. |
idiom | take it easy | nghỉ ngơi, thả lỏng | Cũng dùng để khuyên ai bớt căng. | You should take it easy this weekend. | Cuối tuần này bạn nên nghỉ ngơi. |
    `, [
      choice('Trước đây bạn hút thuốc, giờ không. Chọn câu đúng.', ['I am used to smoke.', 'I used to smoke.', 'I use to smoking.'], 'I used to smoke.', 'Used to và động từ nguyên thể nói thói quen đã hết.'),
      fill('Điền dạng đúng của get. She’s used to ___ up early.', ['getting'], 'Be used to đi với danh từ hoặc -ing.'),
      choice('Chọn trật tự đúng.', ['I don’t get sleep enough.', 'I don’t get enough sleep.', 'I don’t enough get sleep.'], 'I don’t get enough sleep.', 'Enough đứng trước danh từ.'),
      fill('Điền dạng đúng của eat. He gave up ___ sugar.', ['eating'], 'Give up đi với -ing.'),
      fill('Điền từ. The long hours are taking a ___ on her.', ['toll'], 'Take a toll on nghĩa là gây ảnh hưởng xấu dần dần.')
    ], task('Kể một thói quen bạn từng có, vì sao thay đổi và giờ bạn thấy thế nào.',
      'I used to work until midnight, and it was taking a toll on me. I felt run down all the time. Then I got into the habit of turning my laptop off at nine. Now I get enough sleep, and I’m even used to waking up without an alarm.', 'Trước đây mình làm đến nửa đêm và việc đó bào mòn mình. Lúc nào mình cũng kiệt sức. Rồi mình tập tắt máy tính lúc chín giờ. Giờ mình ngủ đủ và còn quen dậy không cần báo thức.', 'Dùng used to cho việc trong quá khứ.', 'Nêu nguyên nhân thay đổi.', 'So sánh với hiện tại.'), [cam('used-to'), cam('toll')]),

  lesson('B1', 'vocab-study-skills', 'Học tập và ghi nhớ',
    'Nói về cách học, tiến bộ và chỗ mắc kẹt.',
    'Giải thích cách học hiệu quả với mình và xin góp ý.',
    ['Your study group is choosing a plan before an exam. Explain what works for you and what you struggle with.', 'Nhóm học đang chọn kế hoạch trước kỳ thi. Hãy nói cách nào hợp với bạn và bạn vướng chỗ nào.'], `
phrasal | figure out | tìm ra, hiểu ra | Hiểu sau khi suy nghĩ. Đại từ đứng giữa: figure it out. | I finally figured out why I kept getting it wrong. | Cuối cùng mình cũng hiểu vì sao cứ làm sai. |
phrasal | fall behind | bị tụt lại | Fall behind with bài vở. Trái nghĩa là keep up. | I fell behind after I got sick. | Sau khi ốm mình bị tụt lại. |
phrasal | catch up on | bù lại phần đã lỡ | Theo sau là việc hoặc bài chưa làm. | I need a day to catch up on reading. | Mình cần một ngày để đọc bù. |
collocation | learn by heart | học thuộc lòng | Memorize là một từ thay thế. | We had to learn the poem by heart. | Chúng mình phải học thuộc bài thơ. |
contrast | study / learn | học (bỏ công) / học được | Study là hoạt động ngồi học. Learn nói kết quả là biết thêm. | I studied for hours but didn’t learn much. | Mình học hàng giờ mà chẳng vào mấy. |
collocation | make progress | tiến bộ | Progress không đếm được, không nói a progress. | You’ve made a lot of progress this month. | Tháng này bạn tiến bộ nhiều. |
phrase | I struggle with … | Mình chật vật với … | Theo sau là danh từ hoặc -ing. Nghe chín chắn hơn I’m bad at. | I struggle with listening to fast speech. | Mình chật vật khi nghe nói nhanh. |
phrase | What works for me is … | Cách hợp với mình là … | Chia sẻ kinh nghiệm mà không áp đặt. | What works for me is testing myself every evening. | Cách hợp với mình là tối nào cũng tự kiểm tra. |
    `, [
      choice('Chọn câu đúng.', ['I made a big progress.', 'I made a lot of progress.', 'I did many progresses.'], 'I made a lot of progress.', 'Progress là danh từ không đếm được và đi với make.'),
      choice('Bạn nghỉ ốm và giờ làm bù bài.', ['I’m catching up on homework.', 'I’m falling behind homework.', 'I’m figuring out homework.'], 'I’m catching up on homework.', 'Catch up on nghĩa là làm bù phần đã lỡ.'),
      fill('Điền đại từ đúng chỗ. The puzzle was hard, but we figured ___ out.', ['it'], 'Đại từ phải nằm giữa figure và out.'),
      fill('Điền giới từ. Many learners struggle ___ articles.', ['with'], 'Struggle with một khó khăn.'),
      choice('Chọn từ hợp. I ___ a new word from that song.', ['studied', 'learned', 'memorized by'], 'learned', 'Nói kết quả biết thêm được một từ.')
    ], task('Chia sẻ một cách học hợp với bạn, một chỗ còn chật vật và xin góp ý.',
      'What works for me is explaining the lesson out loud. I’ve made a lot of progress with vocabulary that way. I still struggle with writing, and I’ve fallen behind on the essays. How do you usually catch up?', 'Cách hợp với mình là giảng lại bài thành tiếng. Nhờ vậy từ vựng của mình tiến bộ nhiều. Mình vẫn chật vật với phần viết và đang chậm mấy bài luận. Bạn thường học bù thế nào?', 'Có một ví dụ về cách học.', 'Dùng progress không đếm được.', 'Kết bằng câu hỏi xin góp ý.'), [cam('figure-out'), cam('catch-up'), cam('progress')]),
];
