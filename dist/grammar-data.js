const beginnerTopics = [
  {
    id: 'pronouns-be', level: 'beginner', title: 'Đại từ và động từ to be',
    summary: 'Giới thiệu bản thân, mô tả người hoặc vật và nói vị trí.',
    rules: [
      'Dùng I am, he/she/it is và you/we/they are. Danh từ số ít đi với is, danh từ số nhiều đi với are.',
      'Đặt not sau am/is/are để phủ định. Các dạng rút gọn thường gặp là I’m, she’s, we’re, isn’t và aren’t.',
      'Đưa am/is/are lên trước chủ ngữ để đặt câu hỏi. Trả lời ngắn bằng Yes, I am hoặc No, I’m not.'
    ],
    examples: [
      { en: 'I’m Linh. I’m from Vietnam.', vi: 'Mình là Linh. Mình đến từ Việt Nam.' },
      { en: 'They aren’t at home.', vi: 'Họ không có ở nhà.' },
      { en: 'Is she your teacher?', vi: 'Cô ấy là giáo viên của bạn à?' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'My sister ___ a student.', options: ['is', 'am', 'are'], answers: ['is'], explanation: 'My sister là một người, tương đương she, nên dùng is.' },
      { kind: 'choice', prompt: '___ you from Hanoi?', options: ['Do', 'Is', 'Are'], answers: ['Are'], explanation: 'You đi với are. Đảo are lên trước you để hỏi.' },
      { kind: 'text', prompt: 'Điền dạng phủ định rút gọn. We ___ late.', answers: ['aren’t', "aren't"], explanation: 'We are not rút gọn thành We aren’t.' }
    ]
  },
  {
    id: 'plural-possessive', level: 'beginner', title: 'Danh từ số nhiều và sở hữu',
    summary: 'Nói số lượng, dùng this/these và chỉ đồ vật thuộc về ai.',
    rules: [
      'Phần lớn danh từ thêm -s. Sau -s, -sh, -ch hoặc -x thường thêm -es. Phụ âm + y thường đổi thành -ies như city → cities.',
      'Một số dạng số nhiều cần học riêng, chẳng hạn child → children, person → people và tooth → teeth.',
      'This/that đi với danh từ số ít, these/those đi với danh từ số nhiều. Dùng my, your, his, her, its, our hoặc their trước danh từ.',
      'Dùng ’s với người sở hữu số ít và dùng dấu nháy sau danh từ số nhiều đã có -s. Ví dụ the teacher’s desk và the teachers’ room.'
    ],
    examples: [
      { en: 'These are my keys.', vi: 'Đây là chìa khóa của mình.' },
      { en: 'Two children are in the park.', vi: 'Có hai đứa trẻ trong công viên.' },
      { en: 'That is Anna’s backpack.', vi: 'Kia là ba lô của Anna.' }
    ],
    exercises: [
      { kind: 'choice', prompt: '___ shoes are too small for me.', options: ['This', 'These', 'That'], answers: ['These'], explanation: 'Shoes là số nhiều. These dùng cho vật số nhiều ở gần.' },
      { kind: 'choice', prompt: 'The room belongs to one teacher. It’s the ___ room.', options: ['teachers', 'teachers’', 'teacher’s'], answers: ['teacher’s'], explanation: 'Chỉ có một giáo viên. Thêm ’s sau teacher để chỉ sở hữu.' },
      { kind: 'text', prompt: 'Điền số nhiều của city. We visited three ___.', answers: ['cities'], explanation: 'City có phụ âm t trước y. Đổi y thành i rồi thêm -es.' }
    ]
  },
  {
    id: 'articles-quantity', level: 'beginner', title: 'Mạo từ và từ chỉ số lượng',
    summary: 'Chọn a, an, the, some, any, much và many trong tình huống hằng ngày.',
    rules: [
      'Dùng a/an để nhắc đến một đối tượng chưa xác định. Chọn theo âm đầu khi đọc, như an hour và a university.',
      'Dùng the khi người nghe có thể xác định bạn đang nói đến đối tượng nào. Có thể bỏ mạo từ khi nói chung về danh từ số nhiều hoặc không đếm được.',
      'Dùng many với danh từ số nhiều đếm được và much với danh từ không đếm được. A lot of dùng được với cả hai.',
      'Some thường xuất hiện trong câu khẳng định và lời mời. Any thường dùng trong câu hỏi và câu phủ định.'
    ],
    examples: [
      { en: 'I saw a dog. The dog was very friendly.', vi: 'Mình thấy một chú chó. Chú chó ấy rất thân thiện.' },
      { en: 'How much water do you drink?', vi: 'Bạn uống bao nhiêu nước?' },
      { en: 'Would you like some tea?', vi: 'Bạn có muốn uống chút trà không?' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'She needs ___ hour to finish.', options: ['a', 'an', 'many'], answers: ['an'], explanation: 'Hour bắt đầu bằng âm nguyên âm vì h không được phát âm.' },
      { kind: 'choice', prompt: 'How ___ eggs do we need?', options: ['much', 'any', 'many'], answers: ['many'], explanation: 'Eggs đếm được và đang ở số nhiều. Dùng how many.' },
      { kind: 'text', prompt: 'Điền mạo từ xác định. I bought a book. ___ book is on my desk.', answers: ['the'], explanation: 'Người nghe biết bạn nhắc lại quyển sách vừa mua, nên dùng the.' }
    ]
  },
  {
    id: 'present-simple', level: 'beginner', title: 'Hiện tại đơn và thói quen',
    summary: 'Nói về lịch sinh hoạt và những điều thường đúng.',
    rules: [
      'Dùng hiện tại đơn cho thói quen, lịch cố định và sự thật chung.',
      'Với I/you/we/they, dùng động từ nguyên mẫu. Với he/she/it, thường thêm -s hoặc -es. Have đổi thành has.',
      'Trạng từ như usually/often/never thường đứng trước động từ chính và sau to be.'
    ],
    examples: [
      { en: 'I walk to school every day.', vi: 'Mình đi bộ đến trường mỗi ngày.' },
      { en: 'He goes to work at eight.', vi: 'Anh ấy đi làm lúc tám giờ.' },
      { en: 'She is usually early.', vi: 'Cô ấy thường đến sớm.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'My brother ___ breakfast at seven every day.', options: ['have', 'has', 'having'], answers: ['has'], explanation: 'My brother tương đương he. Have đổi thành has.' },
      { kind: 'choice', prompt: 'Câu nào có vị trí trạng từ tự nhiên?', options: ['They usually eat at home.', 'They eat usually at home.', 'They are usually eat at home.'], answers: ['They usually eat at home.'], explanation: 'Usually đứng trước động từ chính eat.' },
      { kind: 'text', prompt: 'Chia study ở hiện tại đơn. Minh ___ English after work.', answers: ['studies'], explanation: 'Minh là chủ ngữ số ít. Study đổi y thành i rồi thêm -es.' }
    ]
  },
  {
    id: 'present-continuous', level: 'beginner', title: 'Hiện tại tiếp diễn',
    summary: 'Nói việc đang xảy ra và phân biệt với thói quen.',
    rules: [
      'Dùng am/is/are + động từ thêm -ing cho việc đang diễn ra hoặc tình huống tạm thời.',
      'Bỏ e câm trước -ing như make → making. Với một số động từ ngắn, gấp đôi phụ âm cuối như run → running.',
      'Động từ chỉ trạng thái như know, believe và want thường dùng ở hiện tại đơn, kể cả khi nói về hiện tại.'
    ],
    examples: [
      { en: 'I’m making lunch right now.', vi: 'Bây giờ mình đang làm bữa trưa.' },
      { en: 'He takes the bus every day, but he’s walking today.', vi: 'Anh ấy đi xe buýt hằng ngày, nhưng hôm nay anh ấy đi bộ.' },
      { en: 'Do you know her name?', vi: 'Bạn có biết tên cô ấy không?' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'Be quiet. The baby ___ right now.', options: ['sleep', 'sleeps', 'is sleeping'], answers: ['is sleeping'], explanation: 'Right now cho biết hành động đang diễn ra. The baby đi với is.' },
      { kind: 'choice', prompt: 'I ___ the answer now.', options: ['know', 'am know', 'am knowing'], answers: ['know'], explanation: 'Know chỉ trạng thái biết, nên dùng hiện tại đơn ở đây.' },
      { kind: 'text', prompt: 'Chia run ở hiện tại tiếp diễn. They ___ in the park right now.', answers: ['are running'], explanation: 'They đi với are. Run gấp đôi n trước -ing.' }
    ]
  },
  {
    id: 'past-simple', level: 'beginner', title: 'Quá khứ đơn',
    summary: 'Kể lại sự việc đã kết thúc và hỏi về chuyện đã qua.',
    rules: [
      'Dùng quá khứ đơn cho sự việc đã kết thúc, thường có thời điểm như yesterday, last week hoặc in 2023.',
      'Nhiều động từ thêm -ed. Một số động từ bất quy tắc thường gặp là go → went, see → saw và buy → bought.',
      'Dùng did hoặc didn’t + động từ nguyên mẫu để hỏi hoặc phủ định. Với to be, dùng was/were và đặt not sau chúng khi phủ định.'
    ],
    examples: [
      { en: 'I watched a movie last night.', vi: 'Tối qua mình xem một bộ phim.' },
      { en: 'We went to the park yesterday.', vi: 'Hôm qua chúng mình đi công viên.' },
      { en: 'Did you buy the tickets?', vi: 'Bạn mua vé chưa?' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'We ___ our friends at the café yesterday.', options: ['meet', 'met', 'meeting'], answers: ['met'], explanation: 'Yesterday chỉ thời điểm đã qua. Quá khứ của meet là met.' },
      { kind: 'choice', prompt: 'Did you ___ the game last night?', options: ['watched', 'watch', 'watching'], answers: ['watch'], explanation: 'Did đã mang dấu hiệu quá khứ, nên dùng watch ở dạng nguyên mẫu.' },
      { kind: 'text', prompt: 'Điền dạng đầy đủ của be + not. She ___ at home yesterday.', answers: ['was not'], explanation: 'She đi với was ở quá khứ. Thêm not để phủ định.' }
    ]
  },
  {
    id: 'past-continuous', level: 'beginner', title: 'Quá khứ tiếp diễn và quá khứ đơn',
    summary: 'Kể một việc đang diễn ra thì có việc khác xảy đến.',
    rules: [
      'Dùng was/were + V-ing để diễn tả việc đang diễn ra tại một thời điểm trong quá khứ.',
      'Dùng quá khứ tiếp diễn cho hoạt động đang diễn ra và quá khứ đơn cho sự kiện xảy đến giữa chừng.',
      'While thường giới thiệu hoạt động đang diễn ra. When thường giới thiệu sự kiện xen vào. Hãy xác định việc nào đang diễn ra và việc nào xảy đến trước khi chọn thì.'
    ],
    examples: [
      { en: 'At nine last night, I was studying.', vi: 'Lúc chín giờ tối qua, mình đang học.' },
      { en: 'We were having dinner when the phone rang.', vi: 'Chúng mình đang ăn tối thì điện thoại reo.' },
      { en: 'While I was cooking, my brother was washing the dishes.', vi: 'Trong khi mình nấu ăn, em trai mình đang rửa bát.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'It started to rain during our walk. We ___ home when it started to rain.', options: ['walk', 'were walking', 'have walked'], answers: ['were walking'], explanation: 'Đi bộ là việc đang diễn ra thì trời bắt đầu mưa. Chủ ngữ we đi với were + walking.' },
      { kind: 'choice', prompt: 'The alarm went off in the middle of our class. We were taking a test when the alarm ___.', options: ['went off', 'go off', 'has gone off'], answers: ['went off'], explanation: 'Chuông reo là sự kiện xen vào hoạt động đang diễn ra. Quá khứ của go là went.' },
      { kind: 'text', prompt: 'Dùng quá khứ tiếp diễn của read. At eight last night, Maya ___ a book.', answers: ['was reading'], explanation: 'Maya đang đọc tại mốc tám giờ tối qua. Dùng was reading.' }
    ]
  },
  {
    id: 'future-plans', level: 'beginner', title: 'Tương lai và kế hoạch',
    summary: 'Dùng will, be going to và hiện tại tiếp diễn để nói việc sắp tới.',
    rules: [
      'Dùng will + động từ nguyên mẫu cho lời hứa, đề nghị giúp và quyết định ngay lúc nói.',
      'Dùng am/is/are going to + động từ nguyên mẫu cho dự định sẵn có hoặc dự đoán dựa trên dấu hiệu hiện tại.',
      'Có thể dùng hiện tại tiếp diễn cho một cuộc hẹn đã sắp xếp, thường kèm thời gian hoặc địa điểm.'
    ],
    examples: [
      { en: 'The phone is ringing. I’ll get it.', vi: 'Điện thoại đang reo. Mình nghe cho.' },
      { en: 'Look at those clouds. It’s going to rain.', vi: 'Nhìn những đám mây kia kìa. Trời sắp mưa rồi.' },
      { en: 'We’re meeting at the library at three.', vi: 'Chúng mình đã hẹn gặp ở thư viện lúc ba giờ.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'Chọn cách diễn đạt dự đoán bằng going to. Look at those clouds. It ___.', options: ['is going to rain', 'going to rain', 'is going rain'], answers: ['is going to rain'], explanation: 'Cấu trúc đầy đủ là is going to + rain. Mây là dấu hiệu hiện tại.' },
      { kind: 'choice', prompt: 'Câu nào dùng hiện tại tiếp diễn để nói cuộc hẹn đã sắp xếp?', options: ['We’re meeting Sam at noon tomorrow.', 'We meet Sam every Friday.', 'We met Sam at noon.'], answers: ['We’re meeting Sam at noon tomorrow.'], explanation: 'We’re meeting kết hợp với mốc tương lai at noon tomorrow để nói lịch hẹn.' },
      { kind: 'text', prompt: 'Điền will và động từ help ở dạng đầy đủ. Don’t worry. I ___ you.', answers: ['will help'], explanation: 'Dùng will help để đưa ra lời hứa giúp đỡ.' }
    ]
  },
  {
    id: 'comparisons', level: 'beginner', title: 'So sánh hơn, nhất và bằng',
    summary: 'So sánh giá cả, khoảng cách, đồ vật và trải nghiệm.',
    rules: [
      'Tính từ ngắn thường thêm -er/-est. Với tính từ dài hơn, thường dùng more/most. Dùng than sau dạng so sánh hơn để nêu đối tượng so sánh.',
      'Dùng the với dạng so sánh nhất. Good có hai dạng bất quy tắc better/best, bad có worse/worst.',
      'Dùng as + tính từ + as cho so sánh bằng. Dùng not as … as nếu một bên kém hơn.'
    ],
    examples: [
      { en: 'This shirt is cheaper than that one.', vi: 'Áo này rẻ hơn áo kia.' },
      { en: 'It’s the most comfortable chair in the room.', vi: 'Đó là chiếc ghế thoải mái nhất phòng.' },
      { en: 'This bag is as light as mine.', vi: 'Túi này nhẹ bằng túi của mình.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'The train is ___ than the bus.', options: ['fastest', 'faster', 'more fast'], answers: ['faster'], explanation: 'Fast là tính từ ngắn, nên dùng faster + than.' },
      { kind: 'choice', prompt: 'Of all four cafés, this one has the ___ coffee.', options: ['good', 'better', 'best'], answers: ['best'], explanation: 'So sánh với cả nhóm dùng so sánh nhất. Good có dạng bất quy tắc best.' },
      { kind: 'text', prompt: 'Hoàn thành cấu trúc so sánh bằng. This room is as bright ___ the kitchen.', answers: ['as'], explanation: 'So sánh bằng dùng as bright as.' }
    ]
  },
  {
    id: 'questions-negatives', level: 'beginner', title: 'Câu hỏi và câu phủ định',
    summary: 'Hỏi có/không, hỏi thông tin và nói mình không làm gì.',
    rules: [
      'Dùng Do/Does + chủ ngữ + động từ nguyên mẫu để hỏi ở hiện tại đơn. Dùng do not/don’t hoặc does not/doesn’t để phủ định.',
      'Đặt what, where, when, why hoặc how trước trợ động từ khi hỏi thông tin. Với to be, đảo to be trực tiếp mà không thêm do.',
      'Khi who là chủ ngữ, hỏi thẳng Who + động từ, như Who lives here? Khi who là tân ngữ, dùng trợ động từ, như Who do you live with?'
    ],
    examples: [
      { en: 'Does she speak English?', vi: 'Cô ấy nói được tiếng Anh không?' },
      { en: 'I don’t drink coffee at night.', vi: 'Mình không uống cà phê buổi tối.' },
      { en: 'Where are the keys?', vi: 'Chìa khóa ở đâu?' }
    ],
    exercises: [
      { kind: 'choice', prompt: '___ he work from home?', options: ['Do', 'Does', 'Is'], answers: ['Does'], explanation: 'He dùng does ở câu hỏi hiện tại đơn, sau đó là work nguyên mẫu.' },
      { kind: 'choice', prompt: 'Bạn muốn biết ai làm việc ở đây. Câu nào tự nhiên?', options: ['Who works here?', 'Who does work here?', 'Who working here?'], answers: ['Who works here?'], explanation: 'Who là chủ ngữ nên đứng trước works mà không cần does trong câu hỏi trung tính.' },
      { kind: 'text', prompt: 'Điền trợ động từ phủ định rút gọn. She ___ like tea.', answers: ['doesn’t', "doesn't"], explanation: 'She đi với doesn’t, sau đó dùng like nguyên mẫu.' }
    ]
  },
  {
    id: 'imperatives-requests', level: 'beginner', title: 'Câu mệnh lệnh và lời nhờ lịch sự',
    summary: 'Chỉ dẫn, nhắc nhở và nhờ người khác làm giúp một việc.',
    rules: [
      'Bắt đầu câu mệnh lệnh bằng động từ nguyên mẫu, thường lược bỏ you. Có thể đặt please đầu hoặc cuối câu để nói lịch sự.',
      'Dùng Don’t + động từ nguyên mẫu để yêu cầu người nghe tránh làm gì. Don’t be late nghĩa là đừng đến muộn.',
      'Dùng Could you hoặc Can you + động từ nguyên mẫu để nhờ ai làm gì. Dùng Could I + động từ nguyên mẫu khi muốn xin phép hoặc xin một thứ.'
    ],
    examples: [
      { en: 'Please turn left at the next traffic light.', vi: 'Xin hãy rẽ trái ở đèn giao thông tiếp theo.' },
      { en: 'Don’t forget your keys.', vi: 'Đừng quên chìa khóa nhé.' },
      { en: 'Could you say that again, please?', vi: 'Bạn có thể nói lại giúp mình được không?' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'Bạn đang chỉ đường. ___ straight for two blocks.', options: ['Going', 'Goes', 'Go'], answers: ['Go'], explanation: 'Câu chỉ dẫn bắt đầu bằng go nguyên mẫu để yêu cầu người nghe đi thẳng.' },
      { kind: 'choice', prompt: 'Bạn muốn nhờ nhân viên mở cửa giúp. Chọn câu hỏi lịch sự.', options: ['Could you open the door, please?', 'Could you opening the door, please?', 'Could you to open the door, please?'], answers: ['Could you open the door, please?'], explanation: 'Dùng Could you + open nguyên mẫu để nhờ người nghe mở cửa.' },
      { kind: 'text', prompt: 'Dùng Don’t và touch để viết lời nhắc trên bảng. ___ the paintings.', answers: ["don't touch", 'don’t touch'], explanation: 'Don’t touch có nghĩa là đừng chạm vào. Sau Don’t dùng touch nguyên mẫu.' }
    ]
  },
  {
    id: 'time-place-prepositions', level: 'beginner', title: 'Giới từ thời gian và nơi chốn',
    summary: 'Nói giờ, ngày, tháng và vị trí thường gặp.',
    rules: [
      'Dùng at với giờ, on với ngày và in với tháng, năm hoặc phần lớn các buổi. Ghi nhớ at night và on Monday morning.',
      'Với nơi chốn, at thường chỉ một điểm, in chỉ bên trong không gian và on chỉ trên bề mặt. In dùng với thành phố hoặc quốc gia.',
      'Dùng next to khi ở cạnh, between khi ở giữa các điểm xác định và across from khi ở đối diện.'
    ],
    examples: [
      { en: 'Let’s meet at three on Friday.', vi: 'Mình gặp nhau lúc ba giờ thứ Sáu nhé.' },
      { en: 'My keys are in the bag on the chair.', vi: 'Chìa khóa của mình nằm trong túi trên ghế.' },
      { en: 'The bank is across from the library.', vi: 'Ngân hàng ở đối diện thư viện.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'The class starts ___ 9 a.m.', options: ['at', 'in', 'on'], answers: ['at'], explanation: 'Dùng at trước giờ cụ thể.' },
      { kind: 'choice', prompt: 'The poster is hanging ___ the wall.', options: ['in', 'on', 'between'], answers: ['on'], explanation: 'Poster nằm trên bề mặt tường, nên dùng on.' },
      { kind: 'text', prompt: 'Điền giới từ cho tháng. My birthday is ___ November.', answers: ['in'], explanation: 'Dùng in trước tên tháng.' }
    ]
  }
];
const intermediateTopics = [
  {
    id: 'subject-verb-agreement', level: 'intermediate', title: 'Hòa hợp chủ ngữ và động từ',
    summary: 'Xác định chủ ngữ chính để dùng đúng động từ số ít hoặc số nhiều.',
    rules: [
      'Tìm từ chính của chủ ngữ. Danh từ sau of hoặc trong cụm giới từ thường chỉ làm rõ nghĩa, nên động từ vẫn hòa hợp với từ chính.',
      'Dùng động từ số ít với everyone, someone, nobody, each và every khi các từ này làm chủ ngữ hoặc đứng đầu cụm chủ ngữ tương ứng.',
      'Hai chủ ngữ nối bằng and thường dùng động từ số nhiều. Trong văn viết, dùng there is trước danh từ số ít và there are trước danh từ số nhiều.',
      'The number of + danh từ số nhiều dùng động từ số ít vì nói về một con số. A number of + danh từ số nhiều dùng động từ số nhiều vì nói về nhiều người hoặc vật.'
    ],
    examples: [
      { en: 'The box of shoes is under the bed.', vi: 'Hộp giày nằm dưới giường.' },
      { en: 'Everyone has a ticket.', vi: 'Ai cũng có vé.' },
      { en: 'A number of customers have asked for a refund.', vi: 'Nhiều khách hàng đã yêu cầu hoàn tiền.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'The list of names ___ on my desk.', options: ['are', 'is', 'be'], answers: ['is'], explanation: 'Chủ ngữ chính là the list số ít. Of names chỉ cho biết nội dung danh sách.' },
      { kind: 'choice', prompt: 'Each of the students ___ a different answer.', options: ['have', 'having', 'has'], answers: ['has'], explanation: 'Each làm chủ ngữ số ít, nên động từ have đổi thành has.' },
      { kind: 'text', prompt: 'Điền is hoặc are. There ___ three more seats in the front row.', answers: ['are'], explanation: 'Three more seats là số nhiều. Dùng there are trong câu này.' }
    ]
  },
  {
    id: 'present-perfect-vs-past',
    level: 'intermediate',
    title: 'Hiện tại hoàn thành và quá khứ đơn',
    summary: 'Kể về trải nghiệm, kết quả hiện tại và những việc có mốc quá khứ rõ ràng.',
    rules: [
      'Dùng have hoặc has + quá khứ phân từ (V3) cho trải nghiệm tính đến hiện tại, thường đi với ever hoặc never.',
      'Dùng hiện tại hoàn thành khi kết quả còn liên quan tới lúc nói. Just thường đứng trước V3, còn yet thường ở cuối câu hỏi hoặc câu phủ định.',
      'Dùng quá khứ đơn khi nêu một mốc đã qua như yesterday, last week hoặc in 2023.',
    ],
    examples: [
      { en: 'Have you ever been to Chicago?', vi: 'Bạn đã từng đến Chicago chưa?' },
      { en: 'I lost my keys yesterday.', vi: 'Hôm qua tôi làm mất chìa khóa.' },
      { en: 'I haven’t found my keys yet.', vi: 'Tôi vẫn chưa tìm thấy chìa khóa.' },
    ],
    exercises: [
      { kind: 'choice', prompt: 'We ___ the museum last Saturday.', options: ['have visited', 'visited', 'have been visiting'], answers: ['visited'], explanation: 'Last Saturday là mốc đã qua. Dùng quá khứ đơn visited.' },
      { kind: 'choice', prompt: 'She’s still at the office. She ___ her work yet.', options: ['finished', 'never finished', 'hasn’t finished'], answers: ['hasn’t finished'], explanation: 'Việc chưa hoàn thành tính đến hiện tại. Dùng hasn’t + V3 với yet.' },
      { kind: 'text', prompt: 'Điền have hoặc has. ___ you ever tried surfing?', answers: ['Have'], explanation: 'Chủ ngữ you đi với have. Ever hỏi về một trải nghiệm tính đến hiện tại.' },
    ],
  },
  {
    id: 'past-perfect',
    level: 'intermediate',
    title: 'Quá khứ hoàn thành',
    summary: 'Làm rõ việc nào xảy ra trước trong một câu chuyện ở quá khứ.',
    rules: [
      'Dùng had + V3 cho một hành động đã hoàn tất trước một mốc hay hành động khác trong quá khứ.',
      'Phủ định dùng had not hoặc hadn’t + V3. Câu hỏi đưa had lên trước chủ ngữ.',
      'Dùng quá khứ đơn khi chỉ kể các việc theo thứ tự. Khi before hoặc after đã làm rõ thứ tự, đôi lúc cả hai mệnh đề đều dùng quá khứ đơn được.',
    ],
    examples: [
      { en: 'By the time I arrived, the movie had already started.', vi: 'Khi tôi đến thì phim đã bắt đầu rồi.' },
      { en: 'I hadn’t met her before the trip.', vi: 'Trước chuyến đi, tôi chưa từng gặp cô ấy.' },
      { en: 'She got home, took off her shoes, and made dinner.', vi: 'Cô ấy về nhà, cởi giày rồi nấu bữa tối.' },
    ],
    exercises: [
      { kind: 'choice', prompt: 'By 8 a.m. yesterday, Mei ___ the report.', options: ['has sent', 'had already sent', 'will have sent'], answers: ['had already sent'], explanation: 'Việc gửi báo cáo đã hoàn tất trước mốc 8 giờ sáng hôm qua.' },
      { kind: 'choice', prompt: 'Chọn câu có nghĩa “Khi tôi gọi thì Ben đã rời đi rồi”.', options: ['When I called, Ben was leaving.', 'Ben left after I called.', 'When I called, Ben had already left.'], answers: ['When I called, Ben had already left.'], explanation: 'Had already left cho biết Ben đã đi trước lúc tôi gọi.' },
      { kind: 'text', prompt: 'Dùng quá khứ hoàn thành của eat. They ___ before they boarded the plane.', answers: ['had eaten'], explanation: 'Quá khứ phân từ của eat là eaten. Việc ăn xong xảy ra trước lúc lên máy bay.' },
    ],
  },
  {
    id: 'perfect-continuous',
    level: 'intermediate',
    title: 'Các thì hoàn thành tiếp diễn',
    summary: 'Nhấn mạnh quá trình hoặc thời lượng của một hoạt động kéo dài đến một mốc.',
    rules: [
      'Dùng have hoặc has + been + V-ing khi hoạt động bắt đầu trong quá khứ và vẫn tiếp tục, hoặc vừa dừng và còn dấu hiệu ở hiện tại.',
      'Dùng had + been + V-ing nếu mốc tham chiếu cũng ở quá khứ.',
      'For đi với khoảng thời gian. Since đi với mốc bắt đầu. Với động từ chỉ trạng thái như know, thường dùng hoàn thành đơn.',
    ],
    examples: [
      { en: 'I’ve been studying for two hours.', vi: 'Tôi học suốt hai tiếng nay rồi.' },
      { en: 'Her sleeves are wet because she’s been washing the dishes.', vi: 'Tay áo cô ấy ướt vì cô ấy vừa rửa chén.' },
      { en: 'We had been waiting for an hour when the bus finally arrived.', vi: 'Chúng tôi đã đợi suốt một tiếng thì xe buýt mới đến.' },
    ],
    exercises: [
      { kind: 'choice', prompt: 'Chọn câu nhấn mạnh việc đợi kéo dài liên tục đến bây giờ.', options: ['I waited for 30 minutes yesterday.', 'I’ve been waiting for 30 minutes.', 'I’ll wait for 30 minutes.'], answers: ['I’ve been waiting for 30 minutes.'], explanation: 'Have been waiting nhấn mạnh thời lượng tính đến hiện tại.' },
      { kind: 'choice', prompt: 'Nina has been working here ___ March.', options: ['for', 'ago', 'since'], answers: ['since'], explanation: 'March là mốc bắt đầu. Dùng since + mốc thời gian.' },
      { kind: 'text', prompt: 'Dùng quá khứ hoàn thành tiếp diễn của drive. He ___ for six hours when he stopped for dinner.', answers: ['had been driving'], explanation: 'Dùng had been driving cho quá trình lái xe kéo dài đến lúc anh ấy dừng ăn tối.' },
    ],
  },
  {
    id: 'modals-obligation-advice-possibility',
    level: 'intermediate',
    title: 'Nghĩa vụ, lời khuyên và khả năng',
    summary: 'Dùng động từ khuyết thiếu để phân biệt điều bắt buộc, gợi ý và điều có thể xảy ra.',
    rules: [
      'Must và have to diễn tả nghĩa vụ. Ở quá khứ, dùng had to để nói một việc đã bắt buộc phải làm.',
      'Mustn’t là cấm làm. Don’t have to nghĩa là việc đó không bắt buộc.',
      'Should dùng cho lời khuyên. May, might và could đều có thể nói về khả năng. Sau các động từ khuyết thiếu này, dùng động từ nguyên mẫu không có to.',
    ],
    examples: [
      { en: 'Visitors must sign in at the front desk.', vi: 'Khách phải đăng ký tại quầy lễ tân.' },
      { en: 'You don’t have to bring anything.', vi: 'Bạn không cần mang gì cả.' },
      { en: 'It might rain later, so you should take an umbrella.', vi: 'Lát nữa có thể mưa, nên bạn nên mang ô.' },
    ],
    exercises: [
      { kind: 'choice', prompt: 'Chọn câu có nghĩa “Bạn không bắt buộc phải in vé”.', options: ['You don’t have to print your ticket.', 'You mustn’t print your ticket.', 'You have to print your ticket.'], answers: ['You don’t have to print your ticket.'], explanation: 'Don’t have to = không bắt buộc. Mustn’t = không được phép.' },
      { kind: 'choice', prompt: 'Chọn từ dùng để khuyên. You ___ rest if you’re tired.', options: ['mustn’t', 'should', 'might not'], answers: ['should'], explanation: 'Should + rest đưa ra lời khuyên nên nghỉ ngơi.' },
      { kind: 'text', prompt: 'Điền một từ diễn tả khả năng. I’m not sure, but the shop ___ still be open.', answers: ['may', 'might', 'could'], explanation: 'May, might và could đều diễn tả khả năng cửa hàng còn mở.' },
    ],
  },
  {
    id: 'passive-voice',
    level: 'intermediate',
    title: 'Câu bị động',
    summary: 'Đưa người hoặc vật chịu tác động lên làm chủ ngữ.',
    rules: [
      'Cấu trúc cơ bản là be + V3. Chia be theo thì và chủ ngữ, còn V3 giữ nguyên.',
      'Dùng by + tác nhân nếu ai làm việc đó là thông tin quan trọng. Có thể bỏ khi tác nhân đã rõ hoặc không cần nêu.',
      'Sau một động từ khuyết thiếu, dùng be + V3, chẳng hạn can be fixed hoặc must be returned.',
    ],
    examples: [
      { en: 'Breakfast is served until ten.', vi: 'Bữa sáng được phục vụ đến 10 giờ.' },
      { en: 'The bridge was built in 1998.', vi: 'Cây cầu được xây năm 1998.' },
      { en: 'This file can be downloaded for free.', vi: 'Bạn có thể tải tệp này miễn phí.' },
    ],
    exercises: [
      { kind: 'choice', prompt: 'The packages ___ yesterday.', options: ['are delivered', 'was delivered', 'were delivered'], answers: ['were delivered'], explanation: 'Yesterday cần thì quá khứ. Chủ ngữ packages số nhiều đi với were + delivered.' },
      { kind: 'choice', prompt: 'Chọn câu bị động phù hợp với thông báo ở thư viện.', options: ['Books must return by Friday.', 'Books must be returned by Friday.', 'Books must be return by Friday.'], answers: ['Books must be returned by Friday.'], explanation: 'Sau must, bị động dùng be + V3. V3 của return là returned.' },
      { kind: 'text', prompt: 'Điền dạng đúng của be ở hiện tại đơn. This cake ___ made with almond flour.', answers: ['is'], explanation: 'This cake là chủ ngữ số ít. Dùng is made để nói bánh được làm bằng bột hạnh nhân.' },
    ],
  },
  {
    id: 'reported-speech',
    level: 'intermediate',
    title: 'Câu tường thuật',
    summary: 'Thuật lại lời nói, câu hỏi và yêu cầu của người khác.',
    rules: [
      'Dùng say (that) + mệnh đề hoặc tell + người nghe + (that) + mệnh đề. Đổi đại từ theo người đang kể.',
      'Khi kể lại với động từ dẫn ở quá khứ, thường lùi thì. Ví dụ, is thành was và will thành would. Có thể giữ thì nếu điều được kể vẫn đúng.',
      'Với câu hỏi, dùng ask + từ để hỏi, if hoặc whether, rồi dùng trật tự chủ ngữ + động từ. Với yêu cầu, dùng ask hoặc tell + người nghe + to + động từ.',
    ],
    examples: [
      { en: 'Ana said she was tired.', vi: 'Ana nói cô ấy mệt.' },
      { en: 'He asked me where the restroom was.', vi: 'Anh ấy hỏi tôi nhà vệ sinh ở đâu.' },
      { en: 'She asked me to close the door.', vi: 'Cô ấy nhờ tôi đóng cửa.' },
    ],
    exercises: [
      { kind: 'choice', prompt: '“Where is the station?” → She asked me ___.', options: ['where was the station', 'where the station was', 'where did the station be'], answers: ['where the station was'], explanation: 'Câu hỏi tường thuật dùng trật tự the station was, giống câu kể.' },
      { kind: 'choice', prompt: '“Please wait here.” → He asked us ___ there.', options: ['wait', 'waiting', 'to wait'], answers: ['to wait'], explanation: 'Tường thuật yêu cầu dùng ask + người nghe + to + động từ.' },
      { kind: 'text', prompt: 'Lùi thì của will khi kể lại. “I’ll call you.” → Mia said she ___ call me.', answers: ['would'], explanation: 'Khi lùi thì, will đổi thành would. I và you cũng đổi cho phù hợp với người kể.' },
    ],
  },
  {
    id: 'relative-clauses',
    level: 'intermediate',
    title: 'Mệnh đề quan hệ',
    summary: 'Mô tả rõ người, đồ vật hoặc nơi chốn ngay trong cùng một câu.',
    rules: [
      'Dùng who cho người, which cho vật, whose chỉ sở hữu và where cho nơi chốn. Trong mệnh đề xác định, that dùng được cho người hoặc vật.',
      'Mệnh đề xác định cho biết chính xác người hoặc vật đang nói đến. Có thể lược who, which hoặc that khi từ đó làm tân ngữ trong mệnh đề.',
      'Mệnh đề bổ sung đứng sau dấu phẩy và thêm thông tin. Mệnh đề này giữ từ quan hệ và không dùng that.',
    ],
    examples: [
      { en: 'The woman who lives upstairs is a teacher.', vi: 'Người phụ nữ sống ở tầng trên là giáo viên.' },
      { en: 'The book I borrowed is on my desk.', vi: 'Cuốn sách tôi mượn đang ở trên bàn.' },
      { en: 'My sister, who lives in Seattle, is visiting us next week.', vi: 'Chị tôi sống ở Seattle và sẽ đến thăm chúng tôi vào tuần sau.' },
    ],
    exercises: [
      { kind: 'choice', prompt: 'I met a student ___ mother works here.', options: ['who', 'whose', 'which'], answers: ['whose'], explanation: 'Whose mother nghĩa là mẹ của sinh viên đó. Whose chỉ sở hữu.' },
      { kind: 'choice', prompt: 'The museum, ___ opened last year, is free on Fridays.', options: ['that', 'who', 'which'], answers: ['which'], explanation: 'Mệnh đề có dấu phẩy chỉ thêm thông tin về bảo tàng. Dùng which cho vật.' },
      { kind: 'text', prompt: 'Điền who hoặc where. This is the café ___ we first met.', answers: ['where'], explanation: 'Where nối một nơi chốn với mệnh đề chỉ sự việc xảy ra ở đó.' },
    ],
  },
  {
    id: 'conditionals-zero-first-second',
    level: 'intermediate',
    title: 'Câu điều kiện loại 0, 1 và 2',
    summary: 'Nói về quy luật, khả năng trong tương lai và tình huống giả định.',
    rules: [
      'Loại 0 nêu quy luật hoặc thói quen. Mẫu phổ biến là if + hiện tại đơn, hiện tại đơn.',
      'Loại 1 nói về khả năng thực tế trong tương lai. Mẫu phổ biến là if + hiện tại đơn, will + động từ nguyên mẫu.',
      'Loại 2 nêu tình huống khó xảy ra hoặc trái thực tế ở hiện tại. Mẫu phổ biến là if + quá khứ đơn, would + động từ nguyên mẫu. If I were you là cách mở đầu một lời khuyên.',
    ],
    examples: [
      { en: 'If you press this button, the light turns on.', vi: 'Nếu bạn nhấn nút này, đèn sẽ bật.' },
      { en: 'If it rains tomorrow, we’ll stay home.', vi: 'Nếu ngày mai trời mưa thì chúng tôi sẽ ở nhà.' },
      { en: 'If I had more time, I’d learn to play the guitar.', vi: 'Nếu có thêm thời gian, tôi sẽ học chơi guitar.' },
    ],
    exercises: [
      { kind: 'choice', prompt: 'Chọn câu nêu quy luật chung.', options: ['If water freezes, it expands.', 'If he calls tonight, I’ll pick up.', 'If I had a garden, I would grow tomatoes.'], answers: ['If water freezes, it expands.'], explanation: 'Hai mệnh đề hiện tại đơn nêu một quy luật, nước nở ra khi đóng băng.' },
      { kind: 'choice', prompt: 'Mai có khả năng thật sự lỡ chuyến xe ngày mai. If she ___ the bus tomorrow, she’ll call a taxi.', options: ['missed', 'will miss', 'misses'], answers: ['misses'], explanation: 'Câu điều kiện loại 1 dùng hiện tại đơn ở mệnh đề if. She đi với misses.' },
      { kind: 'text', prompt: 'Dùng be ở dạng giả định trang trọng. If I ___ you, I would ask her directly.', answers: ['were'], explanation: 'If I were you là mẫu câu điều kiện loại 2 thường dùng để cho lời khuyên.' },
    ],
  },
  {
    id: 'tags-indirect-questions', level: 'intermediate', title: 'Câu hỏi đuôi và câu hỏi gián tiếp',
    summary: 'Xác nhận thông tin và hỏi lịch sự bằng trật tự từ tự nhiên.',
    rules: [
      'Để xác nhận thông tin, câu khẳng định thường có đuôi phủ định và câu phủ định thường có đuôi khẳng định.',
      'Dùng lại trợ động từ và thay chủ ngữ bằng đại từ trong phần đuôi. Nếu câu kể chưa có trợ động từ, dùng do/does/did theo thì và chủ ngữ.',
      'Trong câu hỏi gián tiếp với Could you tell me hoặc Do you know, giữ trật tự chủ ngữ + động từ ở phần thông tin theo sau.',
      'Dùng if hoặc whether để dẫn phần thông tin khi câu hỏi gốc có dạng có/không.'
    ],
    examples: [
      { en: 'You live near here, don’t you?', vi: 'Bạn sống gần đây, đúng không?' },
      { en: 'Could you tell me where the station is?', vi: 'Bạn có thể cho mình biết nhà ga ở đâu không?' },
      { en: 'Do you know whether the store is open?', vi: 'Bạn có biết cửa hàng có mở cửa không?' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'Câu kể là phủ định. You aren’t leaving yet, ___?', options: ['aren’t you', 'are you', 'do you'], answers: ['are you'], explanation: 'Câu kể dùng aren’t, nên đuôi khẳng định dùng are + you.' },
      { kind: 'choice', prompt: 'Could you tell me ___?', options: ['when does the bus leave', 'when the bus leaves', 'when leaves the bus'], answers: ['when the bus leaves'], explanation: 'Trong phần câu hỏi gián tiếp, đặt the bus trước leaves và không dùng does.' },
      { kind: 'text', prompt: 'Điền một từ để tường thuật câu hỏi có/không. Do you know ___ the museum has an elevator?', answers: ['if', 'whether'], explanation: 'If và whether đều dùng được để dẫn câu hỏi gián tiếp có/không.' }
    ]
  },
  {
    id: 'gerunds-and-infinitives',
    level: 'intermediate',
    title: 'Danh động từ và động từ nguyên mẫu',
    summary: 'Chọn V-ing hoặc to + động từ theo từ đứng trước và ý muốn nói.',
    rules: [
      'Sau enjoy, avoid, finish và suggest, dùng V-ing. Sau want, decide, hope và plan, thường dùng to + động từ.',
      'Sau giới từ, dùng V-ing. Trong look forward to, từ to là giới từ, nên dùng mẫu look forward to seeing you.',
      'Một số động từ đổi nghĩa tùy cấu trúc. Stop doing là ngừng việc đang làm. Stop to do là dừng lại để làm một việc khác.',
    ],
    examples: [
      { en: 'I enjoy cooking for my friends.', vi: 'Tôi thích nấu ăn cho bạn bè.' },
      { en: 'We decided to take the train.', vi: 'Chúng tôi quyết định đi tàu.' },
      { en: 'I stopped to answer a call.', vi: 'Tôi dừng lại để nghe điện thoại.' },
    ],
    exercises: [
      { kind: 'choice', prompt: 'We finished ___ the kitchen before dinner.', options: ['clean', 'to clean', 'cleaning'], answers: ['cleaning'], explanation: 'Sau finish, dùng V-ing. Finished cleaning nghĩa là đã dọn dẹp xong.' },
      { kind: 'choice', prompt: 'Chọn câu có nghĩa “Anh ấy dừng lại để kiểm tra bản đồ”.', options: ['He stopped checking the map.', 'He stopped to check the map.', 'He stopped check the map.'], answers: ['He stopped to check the map.'], explanation: 'Stop to check diễn tả dừng một việc đang làm để kiểm tra bản đồ.' },
      { kind: 'text', prompt: 'Điền đúng dạng của meet. I’m looking forward to ___ your team.', answers: ['meeting'], explanation: 'To trong look forward to là giới từ, nên động từ theo sau có dạng V-ing.' },
    ],
  },
];
const advancedTopics = [
  {
    id: 'third-mixed-conditionals', level: 'advanced', title: 'Câu điều kiện loại 3 và hỗn hợp',
    summary: 'Nói điều đáng lẽ đã xảy ra và liên hệ chuyện quá khứ với hiện tại.',
    rules: [
      'Loại 3 dùng if + had + V3, rồi would have + V3 để nói về một kết quả quá khứ trái thực tế.',
      'Dùng if + had + V3, rồi would + động từ nguyên mẫu khi một việc quá khứ tạo ra kết quả tưởng tượng ở hiện tại.',
      'Có thể dùng if + dạng quá khứ, rồi would have + V3 khi một tình trạng hiện tại hoặc lâu dài được giả định là nguyên nhân của một kết quả quá khứ.'
    ],
    examples: [
      { en: 'If I had left earlier, I would have caught the train.', vi: 'Nếu lúc đó mình đi sớm hơn thì đã kịp chuyến tàu.' },
      { en: 'If I had bought a ticket last week, I would be at the concert now.', vi: 'Nếu tuần trước mình mua vé thì giờ mình đã ở buổi hòa nhạc.' },
      { en: 'If I weren’t afraid of heights, I would have joined you on that hike.', vi: 'Nếu mình không sợ độ cao thì đã đi chuyến leo núi đó với bạn.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'The car ran out of gas yesterday. If we ___ before the trip, we wouldn’t have been stranded.', options: ['had filled the tank', 'will fill the tank', 'have filled the tank'], answers: ['had filled the tank'], explanation: 'Giả định ngược với quá khứ dùng if + had + V3. Kết quả quá khứ là wouldn’t have been stranded.' },
      { kind: 'choice', prompt: 'Mình đã bỏ lỡ buổi hướng dẫn, nên giờ vẫn không biết dùng ứng dụng. If I had attended, I ___ how to use the app now.', options: ['had known', 'would know', 'would have known yesterday'], answers: ['would know'], explanation: 'Điều kiện ở quá khứ, còn now đưa kết quả về hiện tại. Dùng would know.' },
      { kind: 'text', prompt: 'Dùng would have và dạng đúng của arrive. If the train had left on time, we ___ before noon yesterday.', answers: ['would have arrived'], explanation: 'Kết quả tưởng tượng đã qua dùng would have + arrived.' }
    ]
  },
  {
    id: 'modal-perfect', level: 'advanced', title: 'Động từ khiếm khuyết về quá khứ',
    summary: 'Diễn đạt suy đoán, tiếc nuối và khả năng trong quá khứ.',
    rules: [
      'Dùng modal + have + V3 để nói về việc đã qua, như must have missed hoặc might have missed.',
      'Must have diễn tả suy luận có căn cứ. May/might/could have có thể diễn tả một khả năng. Can’t have cho thấy người nói tin rằng việc đó không thể đã xảy ra.',
      'Should have thường cho biết đáng lẽ nên làm gì. Could have cũng có thể nói đến cơ hội đã không được tận dụng, tùy ngữ cảnh.'
    ],
    examples: [
      { en: 'The lights are off. They must have left already.', vi: 'Đèn tắt hết. Chắc họ đã rời đi rồi.' },
      { en: 'I might have left my keys at the café.', vi: 'Có thể mình đã để quên chìa khóa ở quán cà phê.' },
      { en: 'We should have checked the address.', vi: 'Đáng lẽ chúng mình nên kiểm tra địa chỉ.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'Bạn không chắc mình để quên thẻ ở đâu. I ___ it on the bus.', options: ['might have left', 'should have left', 'can’t have left'], answers: ['might have left'], explanation: 'Might have left nêu một khả năng trong quá khứ mà người nói chưa chắc chắn.' },
      { kind: 'choice', prompt: 'Bạn thấy đáng lẽ nên xin lỗi sớm hơn. I ___ sooner.', options: ['can’t have apologized', 'should have apologized', 'must have apologized'], answers: ['should have apologized'], explanation: 'Should have + V3 diễn đạt việc đã không làm dù lẽ ra nên làm.' },
      { kind: 'text', prompt: 'Dùng must và miss để suy luận về quá khứ. His seat is empty and the train has left. He ___ the train.', answers: ['must have missed'], explanation: 'Must have missed diễn đạt suy luận mạnh dựa vào việc tàu đã rời ga mà ghế vẫn trống.' }
    ]
  },
  {
    id: 'negative-inversion', level: 'advanced', title: 'Đảo ngữ phủ định và giới hạn',
    summary: 'Nhấn mạnh bằng never, not until, only after và hardly.',
    rules: [
      'Khi cụm phủ định hoặc giới hạn như never, rarely, under no circumstances hay only then đứng đầu, đặt trợ động từ trước chủ ngữ trong mệnh đề chính.',
      'Nếu mệnh đề chính ở hiện tại đơn hoặc quá khứ đơn mà chưa có trợ động từ, thêm do/does/did và đưa động từ chính về dạng nguyên mẫu.',
      'Với only after hoặc not until theo sau bởi một mệnh đề, giữ trật tự thường trong mệnh đề phụ. Đảo trợ động từ trong mệnh đề chính.'
    ],
    examples: [
      { en: 'Never have I seen such a long line.', vi: 'Chưa bao giờ mình thấy hàng chờ dài đến vậy.' },
      { en: 'Only after I read the email did I understand the problem.', vi: 'Chỉ sau khi đọc email mình mới hiểu vấn đề.' },
      { en: 'Hardly had we sat down when the lights went out.', vi: 'Chúng mình vừa ngồi xuống thì đèn tắt.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'Never ___ such a quiet airport.', options: ['I have seen', 'have I seen', 'I seen'], answers: ['have I seen'], explanation: 'Khi never đứng đầu để nhấn mạnh, đưa have lên trước I.' },
      { kind: 'choice', prompt: 'Only after the meeting ___ why she was upset.', options: ['he understand', 'did he understand', 'did he understood'], answers: ['did he understand'], explanation: 'Đảo did trong mệnh đề chính. Sau did dùng understand nguyên mẫu.' },
      { kind: 'text', prompt: 'Điền trợ động từ. Not until yesterday ___ we learn the news.', answers: ['did'], explanation: 'Yesterday đặt sự việc vào quá khứ. Đảo did trước we, sau đó dùng learn.' }
    ]
  },
  {
    id: 'emphasis-clefts', level: 'advanced', title: 'Câu chẻ và cấu trúc nhấn mạnh',
    summary: 'Làm nổi bật người, thời điểm hoặc thông tin quan trọng.',
    rules: [
      'Câu chẻ It + be + thông tin nhấn mạnh + that/who … giúp tập trung vào một người, vật, nơi chốn hay thời điểm.',
      'Dùng What + mệnh đề + be + thông tin nhấn mạnh để nêu rõ điều mình cần, muốn hoặc quan tâm.',
      'Dùng do/does/did + động từ nguyên mẫu trong câu khẳng định để nhấn mạnh hoặc đính chính. Did mang dấu hiệu quá khứ, nên động từ sau nó về dạng nguyên mẫu.'
    ],
    examples: [
      { en: 'It was Maya who booked the room.', vi: 'Chính Maya là người đặt phòng.' },
      { en: 'What we need is a clear deadline.', vi: 'Điều chúng ta cần là một hạn chót rõ ràng.' },
      { en: 'I did send the email yesterday.', vi: 'Mình có gửi email hôm qua thật.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'Câu nào nhấn mạnh Maya là người đặt phòng?', options: ['It was Maya who booked the room.', 'It was the room that Maya booked.', 'It was yesterday that Maya booked the room.'], answers: ['It was Maya who booked the room.'], explanation: 'Vị trí ngay sau It was chứa thông tin được nhấn mạnh. Ở đây, thông tin cần nhấn mạnh là Maya.' },
      { kind: 'choice', prompt: 'Bạn muốn khẳng định đã gửi email. I did ___ the email on Monday.', options: ['sending', 'sent', 'send'], answers: ['send'], explanation: 'Sau did nhấn mạnh dùng động từ nguyên mẫu send.' },
      { kind: 'text', prompt: 'Điền từ mở đầu cấu trúc nhấn mạnh điều cần thiết. ___ we need is more time.', answers: ['what'], explanation: 'What we need có nghĩa là điều chúng ta cần. More time là thông tin được nhấn mạnh.' }
    ]
  },
  {
    id: 'participle-clauses', level: 'advanced', title: 'Mệnh đề phân từ',
    summary: 'Rút gọn ý phụ chỉ thời gian, nguyên nhân hoặc tình trạng.',
    rules: [
      'Dùng V-ing khi chủ thể thực hiện hành động trong ý phụ, như Walking home, I called Sam.',
      'Dùng V3 khi chủ thể ở trạng thái bị tác động. Dùng having + V3 để chỉ hành động đã hoàn thành trước hành động chính.',
      'Trong cấu trúc thông dụng này, chủ ngữ mệnh đề chính cũng là chủ thể của cụm phân từ. Nếu chủ thể khác nhau, diễn đạt bằng mệnh đề đầy đủ để tránh hiểu nhầm.'
    ],
    examples: [
      { en: 'Walking home, I called Sam.', vi: 'Trong lúc đi bộ về nhà, mình gọi cho Sam.' },
      { en: 'Written in plain English, the guide is easy to follow.', vi: 'Vì được viết bằng tiếng Anh đơn giản, hướng dẫn này dễ làm theo.' },
      { en: 'Having finished the report, Nina took a break.', vi: 'Sau khi hoàn thành báo cáo, Nina nghỉ một lát.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'Câu nào cho biết chính Mia đang đi bộ về nhà?', options: ['Walking home, Mia saw a rainbow.', 'Walking home, a rainbow appeared.', 'Walked home, Mia saw a rainbow.'], answers: ['Walking home, Mia saw a rainbow.'], explanation: 'Mia là chủ ngữ của mệnh đề chính và cũng là người thực hiện walking.' },
      { kind: 'choice', prompt: 'Biểu mẫu được thiết kế cho điện thoại. ___ for mobile phones, the form is easy to use on a small screen.', options: ['Designing', 'Designed', 'Having designed'], answers: ['Designed'], explanation: 'Biểu mẫu là đối tượng được thiết kế. Dùng quá khứ phân từ designed để diễn đạt ý bị động.' },
      { kind: 'text', prompt: 'Dùng having và dạng phù hợp của finish. ___ the report, Nina took a break.', answers: ['having finished'], explanation: 'Having finished trình bày việc hoàn thành báo cáo xảy ra trước lúc Nina nghỉ.' }
    ]
  },
  {
    id: 'subjunctive-wishes', level: 'advanced', title: 'Giả định thức và câu ước',
    summary: 'Diễn đạt đề nghị, yêu cầu trang trọng và điều trái thực tế.',
    rules: [
      'Trong tiếng Anh–Mỹ, sau suggest, insist, recommend hoặc cấu trúc it is essential that, dùng that + chủ ngữ + động từ nguyên mẫu khi nêu yêu cầu hoặc đề nghị.',
      'Động từ ở dạng giả định giữ nguyên với mọi ngôi, kể cả be. Phủ định bằng not + động từ nguyên mẫu.',
      'Dùng wish + dạng quá khứ cho điều trái với hiện tại, và wish + had + V3 cho điều tiếc nuối về quá khứ. Were thường dùng trong văn phong trang trọng với điều giả định.'
    ],
    examples: [
      { en: 'I recommend that she apply today.', vi: 'Tôi đề nghị cô ấy nộp đơn hôm nay.' },
      { en: 'It’s essential that everyone be on time.', vi: 'Điều thiết yếu là mọi người đều phải đúng giờ.' },
      { en: 'I wish I had saved the document.', vi: 'Ước gì khi đó mình đã lưu tài liệu.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'Chọn giả định thức dùng khi đề nghị. I suggest that Ben ___ the instructions again.', options: ['reads', 'read', 'reading'], answers: ['read'], explanation: 'Sau suggest that với nghĩa đề nghị, dùng read nguyên mẫu kể cả khi chủ ngữ là Ben.' },
      { kind: 'choice', prompt: 'I deleted the file by mistake. I wish I ___ a backup.', options: ['had made', 'will make', 'have made'], answers: ['had made'], explanation: 'Việc làm bản sao đã không xảy ra trong quá khứ. Dùng wish + had made.' },
      { kind: 'text', prompt: 'Điền dạng giả định thức của be. It’s important that the information ___ accurate.', answers: ['be'], explanation: 'Be giữ nguyên trong cấu trúc giả định thức, dù information là chủ ngữ số ít.' }
    ]
  },
  {
    id: 'advanced-connectors', level: 'advanced', title: 'Liên kết lập luận và nhượng bộ',
    summary: 'Dùng although, despite, however, therefore và whereas đúng cấu trúc.',
    rules: [
      'Although/even though đi với mệnh đề có chủ ngữ và động từ. Despite/in spite of đi với danh từ, V-ing hoặc the fact that + mệnh đề.',
      'However và therefore có thể nối ý giữa hai câu. Trong bài này, đặt chúng đầu câu mới và dùng dấu phẩy theo sau.',
      'Whereas cho thấy hai sự việc tương phản. Therefore giới thiệu kết quả của thông tin trước đó.'
    ],
    examples: [
      { en: 'Although the sample was small, the result was promising.', vi: 'Mặc dù mẫu nhỏ, kết quả vẫn đầy triển vọng.' },
      { en: 'Despite the delay, we finished on time.', vi: 'Dù có chậm trễ, chúng tôi vẫn hoàn thành đúng hạn.' },
      { en: 'The form was too long. Therefore, we removed two questions.', vi: 'Biểu mẫu quá dài. Vì vậy, chúng tôi bỏ hai câu hỏi.' }
    ],
    exercises: [
      { kind: 'choice', prompt: '___ the heavy rain, the game continued.', options: ['Although', 'Despite', 'Because'], answers: ['Despite'], explanation: 'The heavy rain là một cụm danh từ, nên dùng despite để diễn đạt nhượng bộ.' },
      { kind: 'choice', prompt: 'The sample was small. ___, we need a larger test before drawing a conclusion.', options: ['Therefore', 'Whereas', 'Despite'], answers: ['Therefore'], explanation: 'Cần thử nghiệm lớn hơn là kết quả của việc mẫu hiện tại còn nhỏ. Therefore nối hai ý đó.' },
      { kind: 'text', prompt: 'Điền từ có nghĩa “trong khi” để đối chiếu hai sự việc. Anna prefers to work alone, ___ Ben prefers to work in a group.', answers: ['whereas', 'while'], explanation: 'Cả whereas và while đều có thể diễn đạt sự đối chiếu này.' }
    ]
  },
  {
    id: 'advanced-relative-clauses', level: 'advanced', title: 'Mệnh đề quan hệ nâng cao',
    summary: 'Dùng mệnh đề bổ sung, giới từ trong mệnh đề quan hệ và which chỉ cả ý.',
    rules: [
      'Mệnh đề quan hệ bổ sung được ngăn bằng dấu phẩy. Dùng who cho người và which cho vật. Giữ đại từ quan hệ trong cấu trúc này.',
      'Trong văn phong trang trọng, có thể đặt giới từ trước whom hoặc which, như to whom hay in which. Trong hội thoại, giới từ thường đứng cuối mệnh đề.',
      'Which sau dấu phẩy có thể nhắc lại cả sự việc ở mệnh đề trước. Cấu trúc này diễn đạt nhận xét hoặc kết quả về sự việc đó.'
    ],
    examples: [
      { en: 'The library, which opened in 2010, serves the whole town.', vi: 'Thư viện, mở cửa từ năm 2010, phục vụ cả thị trấn.' },
      { en: 'The person to whom I spoke sent me the form.', vi: 'Người mà tôi đã nói chuyện gửi cho tôi biểu mẫu.' },
      { en: 'The flight was delayed, which gave us time to get lunch.', vi: 'Chuyến bay bị hoãn, nên chúng mình có thời gian ăn trưa.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'Our café, ___ opened last year, now serves lunch.', options: ['that', 'which', 'where'], answers: ['which'], explanation: 'Mệnh đề bổ sung sau dấu phẩy nói về our café, nên chọn which.' },
      { kind: 'choice', prompt: 'Chọn dạng trang trọng sau giới từ. The guest to ___ I replied confirmed the booking.', options: ['whom', 'that', 'which'], answers: ['whom'], explanation: 'Khi giới từ to đứng trước đại từ quan hệ chỉ người, dùng to whom trong văn phong trang trọng.' },
      { kind: 'text', prompt: 'Điền đại từ nhắc đến cả sự việc đứng trước. The power went out, ___ interrupted our meeting.', answers: ['which'], explanation: 'Which nhắc lại sự việc mất điện, nguyên nhân làm cuộc họp gián đoạn.' }
    ]
  },
  {
    id: 'future-perfect', level: 'advanced', title: 'Tương lai hoàn thành và tiếp diễn',
    summary: 'Mô tả việc sẽ hoàn tất trước một mốc và việc đang diễn ra tại mốc đó.',
    rules: [
      'Dùng will have + V3 cho việc sẽ hoàn tất vào hoặc trước một mốc tương lai. By Friday nghĩa là chậm nhất vào thứ Sáu.',
      'Dùng will be + V-ing cho hoạt động sẽ đang diễn ra tại một thời điểm trong tương lai.',
      'Dùng will have been + V-ing để nhấn mạnh khoảng thời gian kéo dài đến mốc tương lai.'
    ],
    examples: [
      { en: 'By Friday, we’ll have finished the report.', vi: 'Chậm nhất vào thứ Sáu, chúng tôi sẽ hoàn thành báo cáo.' },
      { en: 'At three tomorrow, I’ll be meeting the new team.', vi: 'Lúc ba giờ ngày mai, tôi sẽ đang họp với nhóm mới.' },
      { en: 'By June, she’ll have been teaching here for ten years.', vi: 'Đến tháng Sáu, cô ấy sẽ dạy ở đây tròn mười năm.' }
    ],
    exercises: [
      { kind: 'choice', prompt: 'Chọn tương lai hoàn thành. By noon tomorrow, we ___ all the forms.', options: ['will have checked', 'will be checking', 'have checked'], answers: ['will have checked'], explanation: 'By noon đặt mốc muộn nhất phải hoàn tất. Dùng will have checked.' },
      { kind: 'choice', prompt: 'Chọn dạng nhấn mạnh việc đang diễn ra tại một mốc tương lai. At 9 a.m. tomorrow, I ___ to Chicago.', options: ['will have driven', 'will be driving', 'have been driving'], answers: ['will be driving'], explanation: 'Will be driving cho biết lúc chín giờ người nói sẽ đang lái xe.' },
      { kind: 'text', prompt: 'Viết tương lai hoàn thành tiếp diễn của work. By August, they ___ here for five years.', answers: ['will have been working'], explanation: 'Will have been working nhấn mạnh năm năm làm việc kéo dài đến tháng Tám.' }
    ]
  }
];

export const grammarTopics = [...beginnerTopics, ...intermediateTopics, ...advancedTopics];
