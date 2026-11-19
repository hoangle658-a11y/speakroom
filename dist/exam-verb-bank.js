function verbTopic(level, slug, topic, exercises) {
  return exercises.map(([prompt, answer, distractors, explanation], index) => {
    const question = {
      id: `vb-${slug}-${String(index + 1).padStart(2, '0')}`,
      level,
      group: 'verbs',
      topic,
      kind: distractors.length ? 'choice' : 'text',
      prompt,
      answers: Array.isArray(answer) ? answer : [answer],
      explanation
    };
    if (distractors.length) {
      question.options = [...distractors];
      question.options.splice(index % 4, 0, answer);
    }
    return question;
  });
}

export const verbExamBank = [
  ...verbTopic('beginner', 'present-simple', 'Hiện tại đơn', [
    ['My uncle ___ the newspaper on his way to work.', 'buys', ['buy', 'buying', 'is buy'], 'My uncle là ngôi thứ ba số ít. Thói quen dùng buys.'],
    ['___ the museum open on Mondays?', 'Does', ['Do', 'Are', 'Has'], 'Dùng does trước chủ ngữ số ít the museum. Open giữ nguyên mẫu.'],
    ['I ___ sugar in my coffee. I prefer it black.', 'don’t take', ['doesn’t take', 'not take', 'am not take'], 'Chủ ngữ I dùng don’t + động từ take nguyên mẫu.'],
    ['Điền hiện tại đơn của wash. Kim ___ her bicycle every Saturday.', 'washes', [], 'Wash kết thúc bằng -sh, nên thêm -es với chủ ngữ Kim.'],
    ['Our classes ___ at nine every morning.', 'begin', ['begins', 'beginning', 'is beginning'], 'Our classes là số nhiều. Begin giữ nguyên dạng.'],
    ['Điền hiện tại đơn của carry. The delivery van ___ fresh fruit to the market each day.', 'carries', [], 'Carry đổi y thành i rồi thêm -es với chủ ngữ số ít.'],
    ['Who usually ___ the cooking at your house?', 'does', ['is do', 'doing', 'has do'], 'Who là chủ ngữ của does. Do the cooking nghĩa là lo việc nấu ăn.'],
    ['Which bus ___ to the library?', 'goes', ['go', 'does goes', 'going'], 'Which bus là chủ ngữ số ít. Dùng goes trong câu hỏi chủ ngữ này.'],
    ['Điền do hoặc does. Where ___ you keep the spare batteries?', 'do', [], 'Câu hỏi hiện tại đơn với you dùng do.'],
    ['The children ___ their own lunch to school on Fridays.', 'bring', ['brings', 'is bring', 'bringing'], 'The children là số nhiều, nên dùng bring.'],
    ['My phone ___ a headphone jack.', 'doesn’t have', ['doesn’t has', 'don’t have', 'no have'], 'Với my phone, dùng doesn’t và động từ have nguyên mẫu.'],
    ['Điền hiện tại đơn của have. The art studio ___ two large windows.', 'has', [], 'Have có dạng has với chủ ngữ số ít the art studio.']
  ]),
  ...verbTopic('beginner', 'past-simple', 'Quá khứ đơn', [
    ['The train ___ five minutes ago.', 'left', ['leaves', 'leaving', 'did left'], 'Five minutes ago chỉ thời gian đã qua. Leave đổi thành left.'],
    ['Điền quá khứ đơn của buy. We ___ some bread at the bakery yesterday.', 'bought', [], 'Buy có dạng quá khứ bất quy tắc bought.'],
    ['___ you see the lanterns at the festival last night?', 'Did', ['Do', 'Were', 'Are'], 'Dùng did để hỏi về quá khứ, sau đó dùng see nguyên mẫu.'],
    ['I forgot my library card, so I ___ borrow a book yesterday.', 'couldn’t', ['can’t to', 'wasn’t', 'don’t'], 'Couldn’t nói về việc đã không thể làm được trong quá khứ.'],
    ['Điền quá khứ đơn của stop. The driver ___ at the red light.', 'stopped', [], 'Stop gấp đôi p rồi thêm -ed để thành stopped.'],
    ['The lift was broken, so we ___ the stairs.', 'took', ['take', 'taking', 'did took'], 'Câu kể về quá khứ. Take đổi thành took.'],
    ['I didn’t ___ a jacket yesterday. It was quite warm.', 'wear', ['wore', 'wearing', 'worn'], 'Didn’t đã mang dấu hiệu quá khứ. Dùng wear nguyên mẫu.'],
    ['Điền quá khứ đơn của be. Lena and Omar ___ at home all evening.', 'were', [], 'Hai người là chủ ngữ số nhiều, nên dùng were.'],
    ['The little café ___ near here two years ago.', 'opened', ['opens', 'opening', 'is open'], 'Two years ago chỉ thời điểm đã qua. Dùng opened.'],
    ['Điền quá khứ đơn của catch. Mateo ___ the last bus home.', 'caught', [], 'Dạng quá khứ bất quy tắc của catch là caught.'],
    ['Why ___ you call me last night?', 'did', ['do', 'were', 'have'], 'Last night chỉ quá khứ. Dùng did trong câu hỏi rồi thêm call nguyên mẫu.'],
    ['The shop was closed, so I ___ go inside.', 'didn’t', ['don’t', 'wasn’t', 'haven’t'], 'Didn’t + go diễn tả việc đã không xảy ra lúc đó.']
  ]),
  ...verbTopic('beginner', 'present-continuous', 'Hiện tại tiếp diễn', [
    ['Please speak quietly. The baby ___ right now.', 'is sleeping', ['are sleeping', 'sleep', 'slept'], 'Right now chỉ việc đang diễn ra. The baby là số ít, nên dùng is sleeping.'],
    ['Điền hiện tại tiếp diễn của run. Look! The dogs ___ toward the gate.', 'are running', [], 'The dogs đi với are. Run gấp đôi n trước khi thêm -ing.'],
    ['Why ___ an umbrella indoors right now?', 'are you holding', ['you hold', 'is you holding', 'you holding'], 'Trong câu hỏi hiện tại tiếp diễn, are đứng trước you và holding theo sau.'],
    ['I can’t answer the door. I ___ a shower.', 'am taking', ['takes', 'is taking', 'took'], 'Việc tắm đang diễn ra lúc nói. I đi với am taking.'],
    ['Điền hiện tại tiếp diễn của write. Please wait. Mei ___ her name on the form.', 'is writing', [], 'Mei đi với is. Write bỏ e cuối rồi thêm -ing.'],
    ['What ___ the children making over there?', 'are', ['is', 'do', 'am'], 'The children là số nhiều, nên dùng are trong câu hỏi.'],
    ['Watch out! Water ___ from the ceiling!', 'is dripping', ['are dripping', 'dripping', 'did drip'], 'Nước đang nhỏ ngay lúc nói. Water đi với is dripping.'],
    ['Điền hiện tại tiếp diễn của sit. Look, your parents ___ next to each other.', 'are sitting', [], 'Your parents đi với are. Sit gấp đôi t trước khi thêm -ing.'],
    ['I’m at the stop now. Which bus ___ for?', 'are we waiting', ['we waiting', 'is we waiting', 'we wait'], 'Dùng are + we + waiting để hỏi đang chờ chuyến xe nào.'],
    ['Điền hiện tại tiếp diễn của make. The cooks ___ fresh noodles right now.', 'are making', [], 'The cooks là số nhiều. Make bỏ e trước -ing.'],
    ['She ___ using that computer now. You can sit there.', 'isn’t', ['doesn’t', 'don’t', 'aren’t'], 'Phủ định hiện tại tiếp diễn với she dùng isn’t + using.'],
    ['What ___ you listening to right now?', 'are', ['do', 'is', 'have'], 'You đi với are trong câu hỏi hiện tại tiếp diễn.']
  ]),
  ...verbTopic('beginner', 'modals', 'Động từ khuyết thiếu thông dụng', [
    ['Lina can ___ five kilometers without stopping.', 'swim', ['swims', 'swimming', 'to swim'], 'Sau can, dùng động từ swim nguyên mẫu.'],
    ['Điền can hoặc cannot để nói về điều không thể làm. I ___ see the screen without my glasses.', ['cannot', 'can’t', "can't"], [], 'Cannot và can’t đều diễn tả việc không nhìn thấy màn hình nếu thiếu kính.'],
    ['You look tired. You ___ take a short break.', 'should', ['must to', 'should to', 'can to'], 'Should + take là một lời khuyên. Động từ sau should giữ nguyên mẫu.'],
    ['Chọn cách hỏi xin phép lịch sự. ___ I sit here?', 'May', ['Must', 'Do', 'Am'], 'Dùng May I + động từ nguyên mẫu để hỏi xin phép.'],
    ['Visitors ___ touch the paintings. The museum sign says it’s forbidden.', 'must not', ['don’t have to', 'should', 'can'], 'Must not diễn tả quy định cấm chạm vào tranh.'],
    ['Điền dạng đúng của open. Could you ___ the window? It’s getting hot in here.', 'open', [], 'Could you open…? là cách lịch sự để nhờ người khác mở cửa sổ.'],
    ['I can’t reach the top shelf. ___ you help me, please?', 'Could', ['Were', 'Did', 'Are'], 'Could you help…? dùng để nhờ giúp đỡ lịch sự.'],
    ['Cho biết khách không cần tự mang khăn. Guests ___ bring a towel. We’ll provide one for everyone.', 'don’t have to', ['have to', 'must', 'should always'], 'Don’t have to cho biết khách không cần tự mang khăn.'],
    ['Điền dạng đúng của leave. We must ___ before the car park closes.', 'leave', [], 'Sau must, dùng động từ leave nguyên mẫu.'],
    ['He ___ speak Italian, but he can understand a little.', 'can’t', ['can’t to', 'don’t can', 'doesn’t can'], 'Can’t + speak diễn tả sự thiếu khả năng.'],
    ['Mời khách uống nước. ___ you like a glass of water?', 'Would', ['Are', 'Do', 'Must'], 'Would you like…? là cách mời ai dùng đồ ăn hoặc thức uống.'],
    ['Điền dạng đúng của take. You should ___ an umbrella if it looks like rain.', 'take', [], 'Động từ sau should ở dạng nguyên mẫu.']
  ]),
  ...verbTopic('beginner', 'verb-patterns', 'Động từ đi với to hoặc V-ing', [
    ['The children want ___ the new playground.', 'to visit', ['visit', 'visiting', 'visits'], 'Dùng want to + động từ nguyên mẫu để nói về điều muốn làm.'],
    ['Điền dạng đúng của read. Maya enjoys ___ on the train.', 'reading', [], 'Enjoy được theo sau bởi V-ing.'],
    ['He needs ___ the rent before Friday.', 'to pay', ['pay', 'pays', 'paying'], 'Dùng need to + động từ nguyên mẫu để nói về việc cần làm.'],
    ['We finished ___ the kitchen before our guests arrived.', 'cleaning', ['to clean', 'clean', 'cleaned'], 'Dùng finish + V-ing để nói đã hoàn thành một việc.'],
    ['Điền dạng đúng của learn. I hope ___ how to cook Thai food.', 'to learn', [], 'Dùng hope to + động từ nguyên mẫu khi nói về điều hy vọng mình làm được.'],
    ['Our hosts decided ___ dinner outdoors.', 'to serve', ['serve', 'serving', 'served'], 'Sau decide, dùng to + động từ nguyên mẫu.'],
    ['Would you mind ___ the music down?', 'turning', ['to turn', 'turn', 'turned'], 'Would you mind + V-ing là cách nhờ ai làm gì lịch sự.'],
    ['Điền dạng đúng của save. Do you plan ___ any money for the trip?', 'to save', [], 'Do you plan to + động từ nguyên mẫu dùng để hỏi về dự định.'],
    ['I’d love ___ your new puppy.', 'to meet', ['meet', 'meeting', 'met'], 'Would love to + động từ nguyên mẫu diễn tả mong muốn.'],
    ['They keep ___ the same mistake.', 'making', ['to make', 'make', 'made'], 'Keep + V-ing diễn đạt việc tiếp tục hoặc lặp lại một hành động.'],
    ['Điền dạng đúng của call. The receptionist offered ___ a taxi for us.', 'to call', [], 'Offer to + động từ nguyên mẫu diễn tả việc đề nghị giúp làm gì.'],
    ['She’s learning ___ a bicycle.', 'to ride', ['ride', 'riding', 'rode'], 'Learn to ride nghĩa là học cách đi xe đạp.']
  ]),
  ...verbTopic('intermediate', 'present-perfect', 'Hiện tại hoàn thành và quá khứ đơn', [
    ['I ___ that film twice so far this year.', 'have seen', ['see', 'have saw', 'had saw'], 'So far this year là khoảng thời gian kéo dài tới hiện tại. Dùng have seen.'],
    ['The bus ___ downtown at 6:30 yesterday morning.', 'arrived', ['has arrived', 'has been arriving', 'arrives'], 'Yesterday morning đặt sự việc ở thời điểm đã qua. Dùng arrived.'],
    ['Điền hiện tại hoàn thành của lose ở dạng đầy đủ. I ___ my keys, so I can’t unlock the door.', 'have lost', [], 'Sự việc đã xảy ra và ảnh hưởng tới hiện tại. Lost là quá khứ phân từ của lose.'],
    ['Điền since hoặc for. Hana has had the same desk ___ she joined the company.', 'since', [], 'Since chỉ thời điểm bắt đầu. Mệnh đề she joined the company cho biết mốc đó.'],
    ['Have you ___ traveled alone?', 'ever', ['yesterday', 'ago', 'then'], 'Dùng ever trong câu hỏi về trải nghiệm tính đến hiện tại.'],
    ['Gợi ý dùng hiện tại hoàn thành. My sister’s been in Da Nang all week. We ___ from her yet.', 'haven’t heard', ['hadn’t heard', 'aren’t hearing', 'haven’t hear'], 'Yet trong câu phủ định này nói rằng đến giờ vẫn chưa nghe tin. Dùng haven’t heard.'],
    ['Which hotel ___ at when you visited Hue last summer?', 'did you stay', ['have you stayed', 'do you stay', 'you have stayed'], 'Last summer là khoảng thời gian đã kết thúc. Dùng did + you + stay.'],
    ['Điền since hoặc for. The staff have worked here ___ a decade.', 'for', [], 'A decade là khoảng thời gian dài mười năm. Dùng for trước khoảng thời gian.'],
    ['The team ___ three tickets since the box office opened.', 'has sold', ['is selling', 'have sell', 'had sold'], 'Since nêu mốc bắt đầu. Dùng hiện tại hoàn thành has sold để đếm kết quả đến giờ.'],
    ['Before she moved here in 2020, Sara ___ two years in Seoul. Dùng quá khứ đơn của spend.', 'spent', [], 'Spend có dạng quá khứ bất quy tắc spent.'],
    ['Chọn hiện tại hoàn thành. Our printer is working again. The technician ___ it.', 'has fixed', ['has fix', 'had fixed', 'was fixing'], 'Has fixed cho biết việc sửa máy đã hoàn tất và kết quả còn thấy ở hiện tại.'],
    ['How long ___ these glasses? They look brand new.', 'have you had', ['you have had', 'did you had', 'are you have'], 'Hỏi khoảng thời gian đến hiện tại bằng hiện tại hoàn thành. Have you had giữ đúng trật tự câu hỏi.']
  ]),
  ...verbTopic('intermediate', 'past-narrative', 'Quá khứ đơn và quá khứ tiếp diễn', [
    ['I ___ a bath when someone rang the doorbell.', 'was taking', ['were taking', 'have been taking', 'am taking'], 'Việc tắm đang diễn ra khi chuông cửa reo. Dùng was taking cho hành động nền.'],
    ['Điền quá khứ tiếp diễn của snow. It ___ when we left the station.', 'was snowing', [], 'Tuyết đang rơi vào lúc người nói rời nhà ga. It đi với was snowing.'],
    ['Tối qua mất điện đột ngột. We were cooking when the lights suddenly ___.', 'went out', ['have gone out', 'go out', 'were going out'], 'Went out diễn tả lúc đèn tắt xen vào việc nấu ăn đang diễn ra.'],
    ['What ___ at eight last night? I heard music from upstairs.', 'were you doing', ['you were doing', 'are you doing', 'do you do'], 'Were you doing hỏi việc đang diễn ra tại một thời điểm trong quá khứ.'],
    ['Điền quá khứ đơn của fall. While she was fixing the shelf, a screwdriver ___ to the floor.', 'fell', [], 'Hành động rơi xen vào lúc sửa kệ. Fall đổi thành fell.'],
    ['Dùng hai chữ để nói về hành động đang diễn ra. While I was wiping the tables, my colleagues ___ the chairs. (stack)', 'were stacking', [], 'Hai việc đang diễn ra cùng lúc trong quá khứ. My colleagues đi với were stacking.'],
    ['At noon yesterday, the cooks ___ still preparing the buffet.', 'were', ['are', 'was', 'have'], 'The cooks là số nhiều. Dùng were preparing ở quá khứ.'],
    ['I ___ my phone while I was getting off the bus.', 'dropped', ['am dropping', 'have dropped', 'drop'], 'Dropped diễn tả một sự việc xảy ra lúc người nói đang xuống xe.'],
    ['Điền quá khứ tiếp diễn của cross. We ___ the street when we heard a loud crash.', 'were crossing', [], 'Việc băng qua đường đang diễn ra khi có tiếng va chạm.'],
    ['While he was carrying the box, he ___ over an open suitcase.', 'tripped', ['trips', 'has tripped', 'is tripping'], 'Dùng tripped cho sự việc xen vào việc mang hộp.'],
    ['Why ___ you waiting outside yesterday? The doors were unlocked.', 'were', ['did', 'are', 'do'], 'Were you waiting hỏi một hành động đang diễn ra trong quá khứ.'],
    ['Điền quá khứ tiếp diễn phủ định của listen, dạng đầy đủ. I ___ when you read out the address.', 'was not listening', [], 'Dùng was not + listening để nói người nói đang không chú ý lúc đó.']
  ]),
  ...verbTopic('intermediate', 'passive-voice', 'Câu bị động theo từng thì', [
    ['Breakfast ___ in the courtyard every morning in summer.', 'is served', ['serves', 'served', 'is serving'], 'Bữa sáng là thứ được phục vụ. Dùng is + served cho lịch thường xuyên.'],
    ['The shop windows ___ during the storm last night.', 'were broken', ['broke themselves', 'have broken', 'are breaking'], 'Cửa kính bị vỡ trong một sự việc đã qua. Dùng were + broken với chủ ngữ số nhiều.'],
    ['Dùng will ở dạng bị động. The winners ___ at noon tomorrow. (announce)', 'will be announced', [], 'Dùng will be + quá khứ phân từ cho việc người thắng cuộc sẽ được công bố.'],
    ['Your booking ___ by the hotel. You should see the email now.', 'has been confirmed', ['has confirmed', 'had confirming', 'is confirm'], 'Lượt đặt phòng đã được xác nhận và kết quả còn thấy ở hiện tại.'],
    ['All coats must ___ in the locker room.', 'be left', ['leave', 'left', 'been left'], 'Sau must ở dạng bị động, dùng be + quá khứ phân từ left.'],
    ['Điền bị động hiện tại tiếp diễn của repair. The elevators ___ right now.', 'are being repaired', [], 'Việc sửa thang máy đang diễn ra. Dùng are being + repaired.'],
    ['The museum ___ by thousands of visitors every summer.', 'is visited', ['is visiting', 'visits', 'were visited'], 'Bảo tàng là nơi được khách ghé thăm. Every summer diễn tả việc lặp lại.'],
    ['Điền bị động quá khứ đơn của invite. Both winners ___ to the opening night.', 'were invited', [], 'Both winners là hai người được mời. Dùng were + invited.'],
    ['The meals ___ by volunteers when we arrived.', 'were being packed', ['were packing', 'are packed', 'been packing'], 'Việc đóng gói đang diễn ra khi ta đến. Dùng were being packed.'],
    ['All guest names should ___ before the tour begins.', 'be checked', ['checked', 'are checking', 'have checking'], 'Các tên cần được kiểm tra. Dùng should be + checked.'],
    ['Dùng bị động hiện tại hoàn thành của send. The receipts ___ already. Check your email.', 'have been sent', [], 'The receipts là số nhiều. Dùng have been + sent cho biên lai đã được gửi.'],
    ['Dùng câu bị động. This model can ___ with a standard USB cable.', 'be charged', ['charge', 'charged', 'be charging'], 'Thiết bị là thứ được sạc. Dùng can be + charged.']
  ]),
  ...verbTopic('intermediate', 'nonfinite', 'Mẫu câu với động từ nguyên mẫu và V-ing', [
    ['To save time, we avoided ___ through the city center.', 'driving', ['to drive', 'drive', 'drove'], 'Avoid + V-ing diễn đạt việc chủ động tránh làm gì.'],
    ['Điền dạng đúng của solve. Leo managed ___ the problem before lunch.', 'to solve', [], 'Manage to + động từ nguyên mẫu nói về việc xoay xở làm được một việc.'],
    ['The museum allows visitors ___ photos without flash.', 'to take', ['taking', 'take', 'took'], 'Dùng allow + người + to + động từ để nói cho phép ai làm gì.'],
    ['The dentist recommended ___ a softer toothbrush.', 'using', ['to use', 'use', 'used'], 'Dùng recommend + V-ing khi lời khuyên được diễn đạt bằng một hành động.'],
    ['Điền dạng đúng của share. They agreed ___ the cost of the taxi.', 'to share', [], 'Agree to + động từ nguyên mẫu diễn đạt việc đồng ý làm gì.'],
    ['Would you consider ___ the meeting until Thursday?', 'moving', ['to move', 'move', 'moved'], 'Dùng consider + V-ing khi cân nhắc một hành động.'],
    ['Ren promised ___ me once the parcel arrived.', 'to call', ['calling', 'call', 'called'], 'Promise to + động từ nguyên mẫu diễn đạt việc hứa làm gì.'],
    ['Điền dạng đúng của wait. I don’t mind ___ a few more minutes.', 'waiting', [], 'Don’t mind + V-ing diễn tả việc sẵn lòng làm gì.'],
    ['Our teacher encouraged us ___ questions during the tour.', 'to ask', ['asking', 'ask', 'asked'], 'Dùng encourage + người + to + động từ khi khuyến khích ai làm gì.'],
    ['The backpack is worth ___ if you need something light.', 'buying', ['to buy', 'buy', 'bought'], 'Worth + V-ing nói một thứ hoặc việc đáng để làm.'],
    ['Điền dạng đúng của stay. The kids insisted on ___ up for the fireworks.', 'staying', [], 'Insist on đi với V-ing. Stay up nghĩa là thức khuya.'],
    ['We can’t afford ___ another taxi this week.', 'to take', ['taking', 'take', 'took'], 'Afford to + động từ nói về khả năng chi trả để làm việc gì.']
  ]),
  ...verbTopic('intermediate', 'future-forms', 'Cách nói về tương lai', [
    ['Quyết định giúp ngay. “My bag is too heavy.” “Don’t worry. I ___ it for you.”', 'will carry', ['am carrying', 'have carried', 'carried'], 'Dùng will + carry cho lời đề nghị được đưa ra ngay lúc nói.'],
    ['Dự đoán dựa trên dấu hiệu trước mắt bằng be going to. Look at those dark clouds! It ___. (rain)', 'is going to rain', [], 'Các đám mây là dấu hiệu hiện tại cho dự đoán. It đi với is going to rain.'],
    ['Dùng hiện tại tiếp diễn để nói về cuộc hẹn đã chốt. I ___ my dentist at 10 tomorrow.', 'am seeing', ['see', 'saw', 'will have seen'], 'Cuộc hẹn cá nhân đã được sắp xếp. Dùng am seeing để diễn đạt lịch đã chốt.'],
    ['Dùng hiện tại đơn trong mệnh đề chỉ thời gian. Text me when you ___ at the station. (arrive)', 'arrive', [], 'Dùng hiện tại đơn sau when để chỉ thời điểm trong tương lai.'],
    ['When ___ the last train leave tonight? Let’s check the timetable.', 'does', ['do', 'has', 'is'], 'Hỏi lịch cố định bằng hiện tại đơn. The last train đi với does.'],
    ['Don’t call around nine. We ___ dinner at that time. Dùng tương lai tiếp diễn.', 'will be having', ['will have had', 'will have', 'had'], 'Dùng will be having cho việc sẽ đang diễn ra ở thời điểm chín giờ.'],
    ['Dùng hiện tại đơn trong mệnh đề thời gian. I’ll stay until the technician ___. (come)', 'comes', [], 'Sau until, dùng hiện tại đơn để thông báo mốc tương lai. The technician đi với comes.'],
    ['The ladder is wobbling. You’re ___ fall!', 'going to', ['going', 'will', 'about'], 'You’re going to fall là dự đoán dựa trên dấu hiệu chiếc thang đang lung lay.'],
    ['Dùng will để đưa ra lời hứa. I ___ your charger tonight, I promise.', 'will return', ['returned', 'am returned', 'have returned'], 'Will + return có thể dùng để hứa sẽ làm một việc.'],
    ['Chọn hiện tại đơn sau as soon as. I’ll let you know as soon as the shop ___.', 'opens', ['will open', 'open', 'is openning'], 'Mệnh đề thời gian với as soon as dùng hiện tại đơn. The shop đi với opens.'],
    ['Dùng hiện tại tiếp diễn của leave ở dạng đầy đủ. We ___ at dawn tomorrow. The shuttle is already booked.', 'are leaving', [], 'Chuyến xe đã được đặt, nên are leaving diễn đạt kế hoạch đã sắp xếp.'],
    ['Dùng tương lai tiếp diễn. At noon tomorrow I ___ over the Pacific.', 'will be flying', ['have flown', 'am flown', 'would have flown'], 'Will be flying diễn tả việc sẽ đang diễn ra đúng lúc được nhắc đến.']
  ]),
  ...verbTopic('advanced', 'perfect-aspect', 'Thì hoàn thành và sắc thái tiếp diễn', [
    ['Dùng quá khứ hoàn thành của lock. By the time the fire crew arrived, someone ___ the side gate.', 'had locked', [], 'Khóa cổng là hành động hoàn tất trước khi đội cứu hỏa tới.'],
    ['Nhấn mạnh thời gian tập luyện trước cuộc thi. Before the tournament began, Ines ___ for six months.', 'had been training', ['has been training', 'will have trained', 'was trained'], 'Had been training nhấn mạnh quá trình kéo dài đến một mốc đã qua.'],
    ['This is the first time I ___ a meal on a camping stove.', 'have cooked', ['had cooked', 'would cook', 'will have cooked'], 'This is the first time giới thiệu trải nghiệm đầu tiên tính tới hiện tại. Dùng have cooked.'],
    ['Dùng tương lai hoàn thành của install. By Monday, the crew ___ all six new lights.', 'will have installed', [], 'Cả sáu đèn sẽ được lắp xong trước hoặc chậm nhất vào thứ Hai.'],
    ['Nhấn mạnh quá trình kéo dài tới mốc tương lai. Come October, we ___ this trail for two years.', 'will have been restoring', ['have been restoring', 'would restore', 'are restored'], 'Will have been restoring biểu thị quá trình tu sửa kéo dài đến tháng Mười.'],
    ['Nhấn mạnh hoạt động lặp lại tới hiện tại. The lights are still flashing. They ___ on and off all evening.', 'have been going', ['went', 'had gone', 'will go'], 'Have been going on and off nhấn mạnh việc đèn chập chờn lặp lại suốt buổi tối đến giờ.'],
    ['Dùng quá khứ hoàn thành của run out. At the end of the hike, we realized we ___ of water an hour earlier.', 'had run out', [], 'Việc hết nước xảy ra trước khi người nói nhận ra. Dùng had run out.'],
    ['Dùng hiện tại hoàn thành để nói về kết quả tính đến giờ. The volunteers ___ forty meals so far. (deliver)', 'have delivered', [], 'Have delivered dùng với con số kết quả đã đạt được tính đến hiện tại.'],
    ['It was the first interview he ___ in English, so he was nervous.', 'had ever given', ['has ever given', 'will ever give', 'has ever gave'], 'Was đặt câu chuyện trong quá khứ. Had ever given diễn tả trải nghiệm tính đến mốc đó.'],
    ['Dùng dạng tiếp diễn kéo dài đến một mốc trong quá khứ. At midnight we stopped. We ___ through the records since dawn.', 'had been looking', ['are looking', 'had looked', 'will have been looking'], 'Had been looking nhấn mạnh quá trình tra hồ sơ từ bình minh tới thời điểm dừng.'],
    ['Dùng tương lai hoàn thành của read. By tomorrow’s meeting, I ___ the entire proposal.', 'will have read', [], 'Toàn bộ đề xuất sẽ được đọc xong trước cuộc họp ngày mai.'],
    ['What a mess! ___ in my garden again? There’s mud everywhere.', 'Have you been digging', ['Had you dug', 'Did you been digging', 'Will you have dug'], 'Dấu vết hiện tại là bùn đất. Hiện tại hoàn thành tiếp diễn hướng sự chú ý đến hoạt động vừa xảy ra.']
  ]),
  ...verbTopic('advanced', 'modal-perfect', 'Động từ khuyết thiếu hoàn thành', [
    ['Suy luận chắc chắn. The door is open and her coat is gone. She ___ already.', 'must have left', ['must leave', 'must be leaving tomorrow', 'must had left'], 'Must have left thể hiện suy luận chắc chắn của người nói về việc đã xảy ra.'],
    ['Suy luận rằng điều này là không thể. Kai was abroad during the opening. He ___ there in person.', 'can’t have been', ['will have been', 'ought to have been', 'should have been'], 'Can’t have been thể hiện kết luận rằng Kai không thể có mặt tại đó trong quá khứ.'],
    ['Chỉ nêu một khả năng. I can’t find the invitation. I ___ it with yesterday’s recycling.', 'might have thrown away', ['must throw away', 'should throw away', 'might had thrown away'], 'Might have + quá khứ phân từ nói về một khả năng trong quá khứ.'],
    ['Điền should và dạng đúng của tell để trách một việc đã bị bỏ qua. You ___ us that the lift was out of order.', 'should have told', [], 'Should have told cho biết người nói cho rằng lẽ ra ai đó nên báo trước.'],
    ['Thật ra vé đã bao gồm bữa sáng, nhưng tôi vẫn mua thêm. I ___ breakfast separately.', 'needn’t have paid for', ['needn’t pay for', 'should have paid for', 'might pay for'], 'Needn’t have + quá khứ phân từ cho biết việc đã làm hóa ra không cần thiết.'],
    ['Dự đoán một việc lẽ ra đã xong bây giờ. The package left the depot three days ago. It ___ by now.', 'should have arrived', ['should arrive yesterday', 'must had arrived', 'should be arrived'], 'Should have arrived diễn tả kỳ vọng gói hàng đã đến vào thời điểm nói.'],
    ['Anh ấy có cơ hội gọi nhưng đã chọn không gọi. He ___ us, but he decided to wait.', 'could have called', ['must have called', 'could call yesterday', 'could have calling'], 'Could have called diễn tả một khả năng từng có nhưng đã không được thực hiện.'],
    ['Điền might với dạng hoàn thành tiếp diễn của wait. I wasn’t sure why nobody answered. They ___ outside at the time.', 'might have been waiting', [], 'Might have been waiting diễn đạt một khả năng về hành động đang diễn ra lúc đó.'],
    ['Suy luận chắc chắn về sự việc đang diễn ra lúc đó. The roads were empty and it was so quiet. Everyone ___ when the storm hit.', 'must have been sleeping', ['must sleep', 'must has slept', 'must be sleeping now'], 'Must have been sleeping là suy luận về một hành động đang diễn ra tại mốc quá khứ.'],
    ['Phê bình một việc đã làm. You ___ the venue before checking whether everyone could get there.', 'shouldn’t have booked', ['don’t book', 'shouldn’t be booking next week', 'can’t have booked'], 'Shouldn’t have booked diễn tả ý cho rằng đặt địa điểm lúc đó là một sai lầm.'],
    ['Điền could cùng dạng hoàn thành của win. She tripped on the last lap. She ___ the race otherwise.', 'could have won', [], 'Could have won nêu một kết quả từng có thể xảy ra nếu cô ấy không vấp ngã.'],
    ['Suy ra chắc chắn rằng không ai nhận được lời nhắc. The notification system was offline all afternoon. The staff ___ the alert then.', 'can’t have received', ['must have received', 'should receive', 'have to receive'], 'Can’t have received diễn đạt kết luận rằng thông báo đã không thể đến lúc đó.']
  ]),
  ...verbTopic('advanced', 'advanced-voice', 'Bị động, tường thuật và sai khiến', [
    ['The author is said ___ under a different name before her first book became popular.', 'to have written', ['to writing', 'have written', 'having written'], 'Said to have written nói về hoạt động viết xảy ra trước thời điểm đưa tin.'],
    ['Đổi sang bị động. The coach made us repeat the drill. → We were made ___ the drill.', 'to repeat', [], 'Make + người + động từ nguyên mẫu chuyển thành be made + to + động từ trong câu bị động.'],
    ['Two guards saw a man leave the building. The man was seen ___ the building.', 'to leave', ['leave', 'left', 'to have leaving'], 'Dùng was seen to leave để tường thuật toàn bộ hành động được nhìn thấy.'],
    ['Dùng cấu trúc sai khiến với have để nói sẽ thuê người thay kính. We need to ___ before winter.', 'have the cracked pane replaced', ['have the cracked pane replace', 'have replaced the cracked pane', 'the cracked pane have replaced'], 'Dùng have + vật + quá khứ phân từ để diễn tả việc sắp xếp cho người khác thực hiện.'],
    ['The details ___ before publication. Several of the numbers are now being challenged.', 'should have been checked', ['should have checked', 'should checking', 'should have being checked'], 'Details là thứ cần được kiểm tra. Dùng should have been + checked để nói việc lẽ ra phải làm trước đó.'],
    ['Dùng bị động quá khứ hoàn thành của remove. By the time we got to the platform, the safety barrier ___ already.', 'had been removed', [], 'Hàng rào đã được dỡ trước khi người nói tới. Dùng had been + removed.'],
    ['Chọn dạng bị động dùng get, thường gặp trong giao tiếp. The strap ___ caught in the door yesterday.', 'got', ['gets', 'has get', 'was get'], 'Got caught diễn tả dây bị mắc lại. Got đặt sự việc ở quá khứ.'],
    ['The manuscript is thought ___ in a locked cabinet for decades before its discovery.', 'to have been kept', ['being kept', 'to have kept', 'to have been keeping'], 'To have been kept là nguyên mẫu hoàn thành bị động, chỉ việc bản thảo đã được cất trước lúc nó được tìm thấy.'],
    ['The caterer misplaced the order. We’ll get the meals ___ again before the guests arrive.', 'prepared', ['preparing', 'prepare', 'to prepare'], 'Get + vật + quá khứ phân từ diễn đạt việc sắp xếp để người khác làm.'],
    ['Dùng bị động sau seems. The address seems ___ incorrectly on yesterday’s label. (print)', 'to have been printed', [], 'To have been printed diễn tả một việc có vẻ đã xảy ra trước đó ở dạng bị động.'],
    ['I object to ___ without a chance to explain.', 'being interrupted', ['interrupting me', 'been interrupted', 'be interrupted'], 'To trong object to là giới từ. Theo sau bằng being + quá khứ phân từ để nói mình bị ngắt lời.'],
    ['The security footage isn’t available. It may ___ by mistake during yesterday’s update.', 'have been deleted', ['have deleted', 'be deleting', 'been deleted'], 'May have been deleted diễn tả khả năng đoạn phim đã bị xóa trong quá khứ.']
  ]),
  ...verbTopic('advanced', 'nonfinite-nuance', 'Sắc thái của động từ đi với to hoặc V-ing', [
    ['Nhắc việc cần làm sau đó. Please remember ___ the freezer door before you go.', 'to close', ['closing', 'closed', 'to have closed'], 'Remember to close nghĩa là nhớ thực hiện việc đóng cửa.'],
    ['I clearly remember ___ this photo. We were on the ferry to the island.', 'taking', ['to take', 'take', 'taken'], 'Remember taking nói đến ký ức về việc chụp ảnh đã xảy ra.'],
    ['Gợi ý một cách khắc phục bằng try + V-ing của reset. If the screen freezes again, try ___ the device.', 'resetting', [], 'Try resetting là đề xuất thử đặt lại thiết bị để xem có khắc phục được vấn đề không.'],
    ['Dùng try và động từ nguyên mẫu có to để nhấn mạnh nỗ lực. I tried ___ the jar, but the lid wouldn’t budge.', 'to open', ['opening', 'opened', 'to opening'], 'Try to open diễn tả nỗ lực mở lọ. The lid wouldn’t budge cho biết nỗ lực không thành.'],
    ['Taking the earlier flight would mean ___ home before dawn.', 'leaving', ['to leave', 'leave', 'left'], 'Mean + V-ing diễn tả hệ quả đi kèm một lựa chọn.'],
    ['Điền dạng đúng của upset để nói không có ý làm ai buồn. I didn’t mean ___ you with my comment.', 'to upset', [], 'Mean to + động từ nói về ý định của người nói.'],
    ['Nêu việc cô ấy chuyển sang chủ đề khác. She discussed the budget, then went on ___ next year’s schedule.', 'to outline', ['outlining', 'outlined', 'to outlining'], 'Go on to outline chỉ việc tiếp theo sau khi thảo luận xong ngân sách.'],
    ['He went on ___ about the same delay for another half hour.', 'complaining', ['to complaining', 'complains', 'complained'], 'Go on + V-ing có nghĩa là tiếp tục hành động đang làm.'],
    ['Điền dạng đúng của say để nói hối tiếc về lời đã nói. I regret ___ that in front of the whole team.', ['saying', 'having said'], [], 'Regret + V-ing nói về hối tiếc đối với hành động đã xảy ra.'],
    ['Thói quen hiện tại đã quen. After three years in the night shift, I’m used to ___ in the morning.', 'sleeping', ['sleep', 'slept', 'have slept'], 'Be used to có nghĩa là đã quen với. Theo sau bằng danh từ hoặc V-ing.'],
    ['Jo dừng công việc để kiểm tra kết nối. When the app stalled, Jo stopped ___ whether the connection was working.', 'to check', ['checking', 'checks', 'to checking'], 'Stopped to check cho biết Jo tạm dừng việc đang làm để kiểm tra kết nối.'],
    ['Điền dạng đúng của interrupt để nói thôi ngắt lời. After we spoke to him, he stopped ___ people in meetings.', 'interrupting', [], 'Stopped interrupting nghĩa là đã chấm dứt thói quen ngắt lời.']
  ]),
  ...verbTopic('advanced', 'narrative-forms', 'Mốc thời gian trong văn kể và giả định', [
    ['Sắp đi thì có việc xen vào. I ___ leave when the power went out.', 'was about to', ['am about to', 'had about to', 'was about'], 'Was about to leave nói rằng người kể sắp rời đi ngay trước khi mất điện.'],
    ['Thêm một chi tiết kể lại việc diễn ra sau mốc năm 2001. The band played its first show in 2001. It ___ sell out arenas across the country.', 'would later', ['has already', 'will eventually have', 'was later'], 'Would later dùng để kể điều xảy ra sau một mốc đã qua.'],
    ['Chọn dạng diễn tả kế hoạch cũ không thành. The library ___ last June, but structural work took longer than expected.', 'was to have reopened', ['is to reopen', 'has been reopening', 'is to have reopened'], 'Was to have reopened nêu lịch mở cửa lại đã có trước đây nhưng bị lỡ.'],
    ['Dùng would và make để kể một thói quen lặp lại. Every Sunday that summer, my grandad ___ pancakes for the neighbors.', 'would make', [], 'Would + động từ nguyên mẫu có thể kể một hoạt động lặp lại trong quá khứ.'],
    ['The photographer still hadn’t published anything by 2020. In 2020, she ___ to publish her first collection.', 'had yet', ['has yet', 'was yet had', 'would yet have'], 'Had yet to publish diễn tả việc vẫn chưa diễn ra tính đến một mốc trong quá khứ.'],
    ['Rút gọn điều kiện loại ba bằng đảo ngữ. ___ the warning, the hikers would have turned back. (see)', ['had they seen', 'had the hikers seen'], [], 'Had + chủ ngữ + quá khứ phân từ thay cho if + chủ ngữ + had + quá khứ phân từ.'],
    ['Việc đã không xảy ra. If the weather had improved, we ___ the boat that evening.', 'would have taken', ['will have taken', 'would take it tomorrow', 'had taken'], 'Would have taken diễn tả kết quả tưởng tượng ở quá khứ.'],
    ['Nếu không hoãn buổi thử, hiện giờ đã biết kết quả. If we hadn’t postponed the trial, we ___ the results now.', 'would know', ['had known', 'had been known', 'would have known yesterday'], 'Điều kiện giả định nằm trong quá khứ. Kết quả giả định ở hiện tại, nên dùng would know cùng now.'],
    ['Dùng would rather với dạng hoàn thành của wait để diễn tả điều bạn muốn đã làm khác đi. I ___ another day before sending that email.', 'would rather have waited', [], 'Would rather have + quá khứ phân từ diễn tả lựa chọn được ưa hơn cho một việc đã qua.'],
    ['Dùng quá khứ giả định để thúc giục bây giờ. It’s high time we ___ this leak.', 'fixed', ['will fix', 'have fixed', 'fixes'], 'It’s high time + chủ ngữ + quá khứ đơn cho biết một việc bây giờ đã đến lúc phải làm.'],
    ['Giải thích điều người nói đã định làm trước đó. I ___ to bring my umbrella, but I forgot it when I rushed out.', 'had meant', ['will mean', 'have been meant', 'am meaning'], 'Had meant to bring nêu ý định có trước việc quên mang ô.'],
    ['Dùng quá khứ hoàn thành của back up để diễn tả tiếc nuối. If only I ___ the files before the drive failed.', 'had backed up', [], 'If only + quá khứ hoàn thành diễn tả tiếc nuối về một việc đã qua.']
  ])
];
