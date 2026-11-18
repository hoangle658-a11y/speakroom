export const hospitalityLessons = [
  {
    id: 'hospitality-restaurant-welcome',
    track: 'hospitality',
    level: 'beginner',
    title: 'Đón khách tại nhà hàng',
    subtitle: 'Hỏi đặt bàn, sắp chỗ và báo thời gian chờ.',
    icon: 'hand',
    color: '#B8573A',
    minutes: 5,
    role: 'Nhân viên đón khách tại nhà hàng',
    partner: 'Sam · Khách mới đến',
    intro: 'Sam vừa đến ăn tối cùng một người bạn. Hãy hỏi xem khách đã đặt bàn chưa, báo thời gian chờ và hướng dẫn khách ngồi chờ.',
    turns: [
      {
        prompt: 'Hi! Do you have a table for two?',
        promptVi: 'Chào bạn! Nhà hàng còn bàn cho hai người không?',
        answer: 'Good evening! Do you have a reservation?',
        answerVi: 'Chào buổi tối ạ! Anh chị đã đặt bàn trước chưa?',
        hint: 'Chào khách rồi hỏi “Do you have a reservation?”.',
        matches: [/\b(?:do you have a (?:reservation|booking)|have you (?:booked|reserved)|did you (?:book|reserve)|name on the reservation|are you a walk[- ]in)\b/i],
        react: 'No, we’re just walking in.',
        reactVi: 'Chưa, chúng tôi ghé qua luôn.',
        glossary: {
          prompt: { 'a table for two': ['bàn cho hai người', 'table'] },
          answer: { reservation: ['lượt đặt bàn trước', 'reservation'] }
        }
      },
      {
        prompt: 'We’d love to sit outside if there’s room.',
        promptVi: 'Nếu còn chỗ thì chúng tôi muốn ngồi ngoài trời.',
        answer: 'Let me check if we have a table outside.',
        answerVi: 'Để em kiểm tra xem ngoài trời còn bàn không ạ.',
        hint: 'Dùng “Let me check…” để xin khách chờ trong lúc kiểm tra chỗ.',
        matches: [/\b(?:let me (?:check|see|look)|i[’']?ll (?:check|see|look)|outdoor table|table outside|outside seating)\b/i],
        react: 'Thanks, that’d be great.',
        reactVi: 'Cảm ơn, vậy thì tốt quá.',
        glossary: {
          prompt: { 'sit outside': ['ngồi ngoài trời', 'outside'], 'if there’s room': ['nếu còn chỗ', 'room'] },
          answer: { 'let me check': ['để tôi kiểm tra', 'check'] }
        }
      },
      {
        prompt: 'How long is the wait for an outdoor table?',
        promptVi: 'Chờ bàn ngoài trời khoảng bao lâu?',
        answer: 'It’ll be about ten minutes. Would you like to wait?',
        answerVi: 'Khoảng mười phút ạ. Anh chị có muốn đợi không?',
        hint: 'Thử “It’ll be about ten minutes” để báo thời gian chờ.',
        matches: [/\b(?:ten|10)\s*(?:minutes?|mins?)\b/i, /\b(?:wait is|takes?|wait time is|will be|it[’']?ll be)\s+(?:around |about |roughly )?\d+\s*(?:minutes?|mins?)\b/i],
        react: 'Ten minutes is fine.',
        reactVi: 'Mười phút thì được.',
        glossary: {
          prompt: { 'how long is the wait': ['phải chờ bao lâu', 'wait'], 'outdoor table': ['bàn ngoài trời', 'outdoor'] },
          answer: { 'about ten minutes': ['khoảng mười phút', 'about'] }
        }
      },
      {
        prompt: 'Where should we wait?',
        promptVi: 'Chúng tôi nên đợi ở đâu?',
        answer: 'You can wait by the entrance. I’ll let you know when your table is ready.',
        answerVi: 'Anh chị có thể đợi ở khu vực cạnh lối vào. Em sẽ báo khi có bàn ạ.',
        hint: 'Chỉ chỗ bằng “You can wait by…”, rồi dùng “I’ll let you know…” để hẹn báo khách.',
        matches: [/\b(?:wait (?:here|there|by|at|in|near)|have a seat|entrance|waiting area|let you know|call your name)\b/i],
        react: 'Sounds good. We’ll be right here.',
        reactVi: 'Được. Chúng tôi sẽ đợi ngay đây.',
        glossary: {
          prompt: { 'where should we wait': ['chúng tôi nên đợi ở đâu', 'wait'] },
          answer: { entrance: ['lối vào', 'entrance'], 'let you know': ['báo cho khách biết', 'let'], 'table is ready': ['đã có bàn', 'ready'] }
        }
      }
    ]
  },
  {
    id: 'hospitality-hotel-check-in',
    track: 'hospitality',
    level: 'beginner',
    title: 'Đón khách và nhận phòng',
    subtitle: 'Xác nhận đặt phòng và giới thiệu dịch vụ.',
    icon: 'bag',
    color: '#5C60A3',
    minutes: 6,
    role: 'Lễ tân khách sạn',
    partner: 'Sophie · Khách mới đến',
    intro: 'Sophie Reed vừa đến quầy lễ tân để nhận phòng cho ba đêm. Bữa sáng được phục vụ từ 7 đến 10 giờ, phòng của khách ở tầng ba.',
    turns: [
      {
        prompt: 'Hi, I’m here to check in. I have a booking for three nights.',
        promptVi: 'Xin chào, tôi đến nhận phòng. Tôi đặt phòng ba đêm.',
        answer: 'Welcome! May I have the name on the booking, please?',
        answerVi: 'Chào mừng chị ạ! Cho em xin tên người đứng đặt phòng được không?',
        hint: 'Dùng “May I have the name on the booking?” để hỏi tên người đặt.',
        matches: [/\b(?:name (?:on|for|under)|booking name|reservation name|what name|your (?:full |last )?name|who is it under)\b/i],
        react: 'Of course. It’s under Sophie Reed.',
        reactVi: 'Được chứ. Đặt phòng dưới tên Sophie Reed.',
        glossary: {
          prompt: { 'check in': ['làm thủ tục nhận phòng', 'check in'], 'a booking for three nights': ['đặt phòng cho ba đêm', 'booking'] },
          answer: { 'may i have': ['cho tôi xin … được không', 'have'], 'name on the booking': ['tên người đứng đặt phòng', 'booking'] }
        }
      },
      {
        prompt: 'Do you need to see my passport?',
        promptVi: 'Bạn có cần xem hộ chiếu của tôi không?',
        answer: 'Yes, please. May I see your passport?',
        answerVi: 'Dạ có. Cho em xem hộ chiếu của chị được không ạ?',
        hint: 'Dùng “May I see your passport?” để xin xem hộ chiếu một cách lịch sự.',
        matches: [/\b(?:yes(?:[,. ]+please)?|see your passport|your passport would be great|show (?:me )?your passport|see your (?:id|identification))\b/i],
        react: 'Sure, here you go.',
        reactVi: 'Được chứ, hộ chiếu của tôi đây.',
        glossary: {
          prompt: { passport: ['hộ chiếu', 'passport'] },
          answer: { 'may i see': ['cho tôi xem … được không', 'see'] }
        }
      },
      {
        prompt: 'What time is breakfast in the morning?',
        promptVi: 'Bữa sáng phục vụ lúc mấy giờ?',
        answer: 'Breakfast is served from seven to ten in the dining room.',
        answerVi: 'Bữa sáng phục vụ từ bảy đến mười giờ tại phòng ăn ạ.',
        hint: 'Dùng “Breakfast is served from… to…” để báo khoảng thời gian phục vụ.',
        matches: [/\b(?:7|seven)(?:\s*(?::00|am|a\.m\.|that morning))?(?:\s*(?:to|until|through|and|[-–]))\s*(?:10|ten)\b/i],
        react: 'Great, thanks. I’ll come down around eight.',
        reactVi: 'Tốt quá, cảm ơn bạn. Tôi sẽ xuống vào khoảng tám giờ.',
        glossary: {
          prompt: { 'what time is breakfast': ['bữa sáng bắt đầu lúc mấy giờ', 'breakfast'] },
          answer: { 'is served': ['được phục vụ', 'serve'], 'dining room': ['phòng ăn', 'dining room'] }
        }
      },
      {
        prompt: 'And once I have my key card, how do I get to my room?',
        promptVi: 'Sau khi nhận thẻ phòng, tôi lên phòng bằng lối nào?',
        answer: 'Here’s your key card. Take the elevator to the third floor.',
        answerVi: 'Thẻ phòng của chị đây ạ. Chị đi thang máy lên tầng ba nhé.',
        hint: 'Đưa thẻ phòng, rồi chỉ tầng bằng “Take the elevator to the third floor”.',
        matches: [/\b(?:third floor|3rd floor|floor (?:3|three)|take the (?:elevator|lift)|go up to the third)\b/i],
        react: 'Perfect. Thanks for your help!',
        reactVi: 'Tốt quá. Cảm ơn bạn đã giúp nhé!',
        glossary: {
          prompt: { 'key card': ['thẻ mở cửa phòng', 'key card'], 'how do i get to': ['đi lối nào để tới', 'get'] },
          answer: { 'take the elevator': ['đi thang máy', 'elevator'], 'third floor': ['tầng ba', 'third'] }
        }
      }
    ]
  },
  {
    id: 'hospitality-ordering',
    track: 'hospitality',
    level: 'beginner',
    title: 'Nhận món và hỏi về dị ứng',
    subtitle: 'Ghi món và kiểm tra thông tin với bếp.',
    icon: 'coffee',
    color: '#3C8266',
    minutes: 6,
    role: 'Nhân viên phục vụ bàn',
    partner: 'Morgan · Khách gọi món',
    intro: 'Morgan muốn gọi món và bị dị ứng với các loại hạt cây như hạt điều. Hãy nhận yêu cầu và nói rõ bạn cần kiểm tra với bếp về nguyên liệu và nguy cơ tiếp xúc chéo.',
    turns: [
      {
        prompt: 'We’re ready to order. Can we start with a bottle of still water?',
        promptVi: 'Chúng tôi sẵn sàng gọi món. Cho chúng tôi một chai nước không ga trước nhé?',
        answer: 'Of course. One bottle of still water for the table.',
        answerVi: 'Dạ được ạ. Một chai nước không ga cho cả bàn nhé.',
        hint: 'Xác nhận món bằng cách nhắc lại “one bottle of still water”.',
        matches: [/\b(?:still water|water without (?:gas|bubbles)|bottle of water|water for the table)\b/i],
        react: 'Thanks!',
        reactVi: 'Cảm ơn bạn!',
        glossary: {
          prompt: { 'ready to order': ['sẵn sàng gọi món', 'order'], 'still water': ['nước không ga', 'still'] },
          answer: { 'for the table': ['cho cả bàn', 'table'] }
        }
      },
      {
        prompt: 'I have a tree nut allergy. Does the pesto pasta contain nuts?',
        promptVi: 'Tôi dị ứng với các loại hạt cây. Mì sốt pesto có chứa hạt không?',
        answer: 'Thanks for telling me. I’ll check the ingredients with the kitchen.',
        answerVi: 'Cảm ơn anh chị đã báo. Em sẽ hỏi bếp về các nguyên liệu trong món ạ.',
        hint: 'Cảm ơn khách đã báo rồi nói “I’ll check with the kitchen”.',
        matches: [/\b(?:check|ask|confirm|find out|speak to|talk to)\b.{0,70}\b(?:kitchen|chef|ingredients|allergens?)\b/i],
        react: 'I appreciate you checking.',
        reactVi: 'Cảm ơn bạn đã kiểm tra giúp.',
        glossary: {
          prompt: { 'tree nut allergy': ['dị ứng với hạt cây', 'tree nut'], 'pesto pasta': ['mì Ý sốt pesto', 'pesto'], contain: ['có chứa', 'contain'] },
          answer: { 'check the ingredients': ['kiểm tra nguyên liệu', 'ingredient'], 'with the kitchen': ['với bộ phận bếp', 'kitchen'] }
        }
      },
      {
        prompt: 'Could you also ask if it touches the same pans or utensils as dishes with nuts?',
        promptVi: 'Bạn cũng hỏi giúp xem món này có dùng chung chảo hoặc dụng cụ với các món có hạt không nhé?',
        answer: 'Of course. I’ll ask the chef about the pans and utensils too.',
        answerVi: 'Dạ được ạ. Em sẽ hỏi đầu bếp cả về chảo và dụng cụ chế biến.',
        hint: 'Nói “I’ll ask the chef about…” rồi nêu chảo, dụng cụ hoặc nguy cơ tiếp xúc chéo.',
        matches: [/\b(?:ask|check|confirm|find out)\b.{0,90}\b(?:chef|kitchen|pans|utensils|cross[- ]contact|cross[- ]contamination)\b/i],
        react: 'Thanks, that helps.',
        reactVi: 'Cảm ơn bạn, vậy tôi yên tâm hơn.',
        glossary: {
          prompt: { 'the same pans': ['cùng một bộ chảo', 'pan'], utensils: ['dụng cụ chế biến', 'utensil'], 'dishes with nuts': ['món ăn có hạt', 'dish'] },
          answer: { 'ask the chef': ['hỏi đầu bếp', 'chef'] }
        }
      },
      {
        prompt: 'If the pesto isn’t an option, could I have the tomato pasta instead?',
        promptVi: 'Nếu không dùng được sốt pesto, tôi đổi sang mì sốt cà chua được không?',
        answer: 'I’ll ask if the kitchen can prepare the tomato pasta for you and come back with an answer.',
        answerVi: 'Em sẽ hỏi bếp xem có thể làm mì sốt cà chua phù hợp cho anh chị không, rồi quay lại báo ạ.',
        hint: 'Xác nhận món thay thế và cho khách biết bạn sẽ hỏi bếp rồi quay lại báo.',
        matches: [/\b(?:ask|check|confirm|find out)\b.{0,90}\b(?:tomato|kitchen|chef|prepare|option)\b/i],
        react: 'That’d be great. I’ll wait to hear what the kitchen says.',
        reactVi: 'Vậy thì tốt quá. Tôi sẽ đợi bếp xác nhận.',
        glossary: {
          prompt: { 'isn’t an option': ['không phải lựa chọn phù hợp', 'option'], 'instead': ['thay vào đó', 'instead'] },
          answer: { prepare: ['chế biến', 'prepare'], 'come back with an answer': ['quay lại báo kết quả', 'come back'] }
        }
      }
    ]
  },
  {
    id: 'hospitality-payment',
    track: 'hospitality',
    level: 'beginner',
    title: 'Trả phòng và thanh toán',
    subtitle: 'Đưa hóa đơn, nhận thẻ và gửi biên lai.',
    icon: 'bag',
    color: '#99711F',
    minutes: 5,
    role: 'Lễ tân hỗ trợ trả phòng',
    partner: 'Jamie · Khách trả phòng',
    intro: 'Jamie đến trả phòng 308. Hãy hỏi thông tin để mở hóa đơn, hướng dẫn trả bằng thẻ và hỗ trợ gửi biên lai.',
    turns: [
      {
        prompt: 'Good morning. I’d like to check out, please.',
        promptVi: 'Chào buổi sáng. Tôi muốn trả phòng ạ.',
        answer: 'Of course. May I have your room number, please?',
        answerVi: 'Dạ được ạ. Cho em xin số phòng của anh chị nhé?',
        hint: 'Hỏi “May I have your room number, please?” để tra đặt phòng.',
        matches: [/\b(?:room number|what room|which room|your (?:name|key card)|booking name)\b/i],
        react: 'It’s room three oh eight.',
        reactVi: 'Tôi ở phòng 308.',
        glossary: {
          prompt: { 'check out': ['làm thủ tục trả phòng', 'check out'] },
          answer: { 'room number': ['số phòng', 'number'] }
        }
      },
      {
        prompt: 'Could I see the bill before I pay?',
        promptVi: 'Tôi xem hóa đơn trước khi thanh toán được không?',
        answer: 'Absolutely. Here’s your bill. Please take a moment to check it.',
        answerVi: 'Dạ được ạ. Hóa đơn của anh chị đây. Anh chị xem qua giúp em nhé.',
        hint: 'Dùng “Here’s your bill” khi đưa hóa đơn và mời khách xem qua.',
        matches: [/\b(?:here[’']?s your (?:bill|invoice)|here is your (?:bill|invoice)|check it|look (?:at|over) (?:it|your bill)|let me (?:print|show))\b/i],
        react: 'Everything looks right.',
        reactVi: 'Tôi xem rồi, mọi khoản đều đúng.',
        glossary: {
          prompt: { bill: ['hóa đơn cần thanh toán', 'bill'], 'before i pay': ['trước khi tôi trả tiền', 'pay'] },
          answer: { 'take a moment': ['dành một chút thời gian', 'moment'], 'check it': ['kiểm tra hóa đơn', 'check'] }
        }
      },
      {
        prompt: 'Can I pay by card?',
        promptVi: 'Tôi thanh toán bằng thẻ được không?',
        answer: 'Yes, of course. You can tap your card right here.',
        answerVi: 'Dạ được ạ. Anh chị chạm thẻ vào máy ngay đây nhé.',
        hint: 'Xác nhận thẻ rồi dùng “tap your card” để hướng dẫn khách chạm thẻ.',
        matches: [/\b(?:tap|insert|swipe|we accept cards?|card is fine|pay by card)\b/i],
        react: 'Great, I’ve tapped it.',
        reactVi: 'Được rồi, tôi vừa chạm thẻ xong.',
        glossary: {
          prompt: { 'pay by card': ['trả bằng thẻ', 'card'] },
          answer: { 'tap your card': ['chạm thẻ vào máy', 'tap'], 'right here': ['ngay chỗ này', 'here'] }
        }
      },
      {
        prompt: 'Could you email me the receipt?',
        promptVi: 'Bạn gửi biên lai qua email giúp tôi được không?',
        answer: 'Certainly. Could I confirm your email address first?',
        answerVi: 'Dạ được ạ. Cho em xác nhận địa chỉ email của anh chị trước nhé?',
        hint: 'Hỏi hoặc xác nhận địa chỉ email trước khi gửi biên lai.',
        matches: [/\b(?:email address|your email|send (?:it|the receipt)|email (?:it|the receipt)|confirm your email)\b/i],
        react: 'Sure, I’ll confirm it with you now. Thanks for making checkout easy.',
        reactVi: 'Được chứ, tôi xác nhận ngay nhé. Cảm ơn bạn đã hỗ trợ trả phòng nhanh gọn.',
        glossary: {
          prompt: { 'email me': ['gửi cho tôi qua email', 'email'], receipt: ['biên lai sau khi thanh toán', 'receipt'] },
          answer: { 'confirm your email address': ['xác nhận địa chỉ email của khách', 'confirm'] }
        }
      }
    ]
  },
  {
    id: 'hospitality-long-stay',
    track: 'hospitality',
    level: 'beginner',
    title: 'Hỗ trợ khách lưu trú dài ngày',
    subtitle: 'Hẹn giờ dọn phòng và bổ sung đồ dùng.',
    icon: 'clock',
    color: '#387F87',
    minutes: 6,
    role: 'Nhân viên lễ tân hỗ trợ khách đang lưu trú',
    partner: 'Robin · Khách lưu trú dài ngày',
    intro: 'Robin ở khách sạn hai tuần và làm việc trong phòng vào buổi sáng. Hãy sắp xếp giờ dọn phòng, gửi thêm khăn và chỉ chỗ giặt đồ.',
    turns: [
      {
        prompt: 'I’m staying for two weeks. Could housekeeping come after lunch today?',
        promptVi: 'Tôi ở hai tuần. Hôm nay bộ phận buồng phòng có thể qua sau bữa trưa không?',
        answer: 'Of course. Would two this afternoon work for you?',
        answerVi: 'Dạ được ạ. Hai giờ chiều nay có tiện cho anh chị không?',
        hint: 'Đề xuất một giờ bằng “Would [giờ] work for you?”.',
        matches: [/\b(?:two|2|after lunch|this afternoon|later today|work for you|what time works)\b/i],
        react: 'Two works well. I’ll be out then.',
        reactVi: 'Hai giờ thì được. Lúc đó tôi sẽ ra ngoài.',
        glossary: {
          prompt: { 'staying for two weeks': ['lưu trú hai tuần', 'stay'], housekeeping: ['bộ phận buồng phòng', 'housekeeping'] },
          answer: { 'two this afternoon': ['hai giờ chiều nay', 'afternoon'], 'work for you': ['tiện cho khách', 'work'] }
        }
      },
      {
        prompt: 'Could they bring two extra towels when they come?',
        promptVi: 'Khi qua, họ có thể mang thêm hai chiếc khăn tắm không?',
        answer: 'Sure. I’ll ask them to leave two extra towels in your room.',
        answerVi: 'Dạ được. Em sẽ nhờ bộ phận buồng phòng để thêm hai khăn tắm trong phòng ạ.',
        hint: 'Nhắc lại số lượng và món đồ để xác nhận yêu cầu của khách.',
        matches: [/\b(?:two|2|extra|more|fresh)\s+(?:extra |fresh )?towels?\b/i, /\b(?:bring|leave|send)\b.{0,45}\btowels?\b/i],
        react: 'That’s just what I needed.',
        reactVi: 'Đúng thứ tôi đang cần, cảm ơn bạn.',
        glossary: {
          prompt: { 'extra towels': ['khăn tắm bổ sung', 'extra'] },
          answer: { 'leave two extra towels': ['để lại thêm hai chiếc khăn tắm', 'leave'] }
        }
      },
      {
        prompt: 'Is there somewhere I can do my laundry?',
        promptVi: 'Khách sạn có chỗ nào để tôi tự giặt đồ không?',
        answer: 'Yes, there’s a self-service laundry room on the second floor.',
        answerVi: 'Dạ có. Tầng hai có phòng giặt tự phục vụ ạ.',
        hint: 'Trả lời bằng “There’s a laundry room on…” rồi nêu tầng.',
        matches: [/\b(?:laundry room|self[- ]service laundry|second floor|2nd floor|floor (?:two|2))\b/i],
        react: 'Great, I’ll use that later.',
        reactVi: 'Tốt quá, lát nữa tôi sẽ lên đó giặt.',
        glossary: {
          prompt: { 'do my laundry': ['giặt đồ của tôi', 'laundry'] },
          answer: { 'self-service laundry room': ['phòng giặt tự phục vụ', 'self-service'], 'second floor': ['tầng hai', 'second'] }
        }
      },
      {
        prompt: 'Do I need to bring my own detergent?',
        promptVi: 'Tôi có cần mang nước giặt của mình không?',
        answer: 'You can buy a small pack of detergent at the front desk.',
        answerVi: 'Anh chị có thể mua một gói bột giặt nhỏ tại quầy lễ tân ạ.',
        hint: 'Nói khách có thể mua bột giặt ở đâu với “You can buy it at…”.',
        matches: [/\b(?:front desk|reception|detergent (?:at|here)|buy (?:it|detergent|a (?:small )?pack))\b/i],
        react: 'Perfect. I’ll pick some up on my way.',
        reactVi: 'Tốt quá. Trên đường đi tôi sẽ ghé mua.',
        glossary: {
          prompt: { 'bring my own': ['tự mang đồ của mình', 'own'], detergent: ['nước giặt hoặc bột giặt', 'detergent'] },
          answer: { 'a small pack': ['một gói nhỏ', 'pack'], 'front desk': ['quầy lễ tân', 'front desk'] }
        }
      }
    ]
  },
  {
    id: 'hospitality-extension',
    track: 'hospitality',
    level: 'beginner',
    title: 'Gia hạn và đổi đặt phòng',
    subtitle: 'Kiểm tra chỗ, báo giá và xác nhận ngày mới.',
    icon: 'phone',
    color: '#8561A0',
    minutes: 6,
    role: 'Lễ tân phụ trách đặt phòng',
    partner: 'Avery · Khách muốn ở thêm',
    intro: 'Avery muốn ở thêm hai đêm. Phòng hiện tại còn trống, giá là 80 đô la mỗi đêm và ngày trả phòng mới là thứ Bảy.',
    turns: [
      {
        prompt: 'I’m due to check out on Thursday. Is it possible to stay two more nights?',
        promptVi: 'Tôi dự kiến trả phòng vào thứ Năm. Tôi ở thêm hai đêm được không?',
        answer: 'Let me check if your room is available for two more nights.',
        answerVi: 'Để em kiểm tra xem phòng của anh chị có trống thêm hai đêm không ạ.',
        hint: 'Nói “Let me check…” rồi nhắc lại số đêm khách muốn ở thêm.',
        matches: [/\b(?:check|see|look up)\b.{0,80}\b(?:availability|available|room|nights|dates|booking)\b/i],
        react: 'Thanks for taking a look.',
        reactVi: 'Cảm ơn bạn đã kiểm tra giúp.',
        glossary: {
          prompt: { 'due to check out': ['dự kiến trả phòng', 'due'], 'stay two more nights': ['ở thêm hai đêm', 'stay'] },
          answer: { available: ['còn trống', 'available'] }
        }
      },
      {
        prompt: 'Can I stay in the same room? I’d rather not pack everything up.',
        promptVi: 'Tôi ở tiếp cùng phòng được không? Tôi muốn khỏi phải thu dọn đồ đạc.',
        answer: 'Yes, your room is available. You can keep the same room until Saturday.',
        answerVi: 'Dạ được ạ. Phòng còn trống nên anh chị có thể giữ nguyên phòng đến thứ Bảy.',
        hint: 'Xác nhận phòng còn trống rồi nói “You can keep the same room”.',
        matches: [/\b(?:same room|your room is available|keep your room|stay where you are|won[’']?t (?:have|need) to move)\b/i],
        react: 'Oh, that makes things much easier.',
        reactVi: 'Ồ, vậy thì tiện hơn nhiều.',
        glossary: {
          prompt: { 'the same room': ['phòng đang ở', 'same'], 'pack everything up': ['thu dọn hết đồ đạc', 'pack up'] },
          answer: { 'keep the same room': ['tiếp tục ở phòng hiện tại', 'keep'], 'until saturday': ['đến thứ Bảy', 'until'] }
        }
      },
      {
        prompt: 'How much are the extra nights?',
        promptVi: 'Hai đêm ở thêm có giá bao nhiêu?',
        answer: 'The rate is eighty dollars per night, so it’s a hundred and sixty dollars for both nights.',
        answerVi: 'Giá là 80 đô mỗi đêm, tổng cộng 160 đô cho cả hai đêm ạ.',
        hint: 'Dùng “The rate is eighty dollars per night” để báo giá mỗi đêm.',
        matches: [/\b(?:eighty|80|160|(?:one |a )?hundred (?:and )?sixty)\b/i],
        react: 'That’s fine. Let’s go ahead.',
        reactVi: 'Mức đó được. Bạn gia hạn giúp tôi nhé.',
        glossary: {
          prompt: { 'extra nights': ['những đêm ở thêm', 'extra'] },
          answer: { 'the rate': ['mức giá phòng', 'rate'], 'per night': ['mỗi đêm', 'per'], 'both nights': ['cả hai đêm', 'both'] }
        }
      },
      {
        prompt: 'Could you send me a confirmation with my new checkout date?',
        promptVi: 'Bạn gửi giúp tôi xác nhận ghi ngày trả phòng mới được không?',
        answer: 'Absolutely. I’ll email the updated confirmation. Your new checkout date is Saturday.',
        answerVi: 'Dạ được ạ. Em sẽ gửi email xác nhận mới. Anh chị sẽ trả phòng vào thứ Bảy.',
        hint: 'Hẹn gửi xác nhận và nhắc lại ngày trả phòng mới là thứ Bảy.',
        matches: [/\b(?:email|send)\b.{0,55}\b(?:confirmation|booking|date|update)\b/i, /\b(?:checkout|check[- ]out)\b.{0,45}\bsaturday\b/i],
        react: 'Great, thanks for sorting that out.',
        reactVi: 'Tốt quá. Cảm ơn bạn đã sắp xếp giúp.',
        glossary: {
          prompt: { confirmation: ['thông báo xác nhận đặt phòng', 'confirmation'], 'checkout date': ['ngày trả phòng', 'checkout'] },
          answer: { 'updated confirmation': ['xác nhận đã cập nhật', 'update'] }
        }
      }
    ]
  },
  {
    id: 'hospitality-service-recovery',
    track: 'hospitality',
    level: 'advanced',
    title: 'Xử lý phàn nàn của khách dài ngày',
    subtitle: 'Gỡ khó trước mắt và hẹn cập nhật rõ giờ.',
    icon: 'chat',
    color: '#A25342',
    minutes: 9,
    role: 'Lễ tân phụ trách phản hồi khách',
    partner: 'Taylor · Khách lưu trú dài ngày',
    intro: 'Taylor lưu trú ba tuần và đã báo Wi-Fi trong phòng bị rớt hai lần. Khách có cuộc gọi công việc lúc 9 giờ. Khách sạn có phòng làm việc yên tĩnh và kỹ thuật viên buổi sáng.',
    turns: [
      {
        prompt: 'The Wi-Fi dropped again last night. I’ve already reported it twice, and I still have another week here.',
        promptVi: 'Wi-Fi lại mất kết nối tối qua. Tôi đã báo hai lần rồi và còn ở đây thêm một tuần nữa.',
        answer: 'I’m sorry you’ve had to report this more than once. I’ll check the earlier reports and follow up with our technician.',
        answerVi: 'Em xin lỗi vì anh chị đã phải báo nhiều lần. Em sẽ xem lại các lần báo trước và trao đổi với kỹ thuật viên ạ.',
        hint: 'Thừa nhận việc khách phải báo lại, rồi nói rõ bạn sẽ kiểm tra với ai.',
        matches: [/\b(?:sorry|apologi[sz]e|frustrating|inconvenience)\b.{0,160}\b(?:check|follow up|look into|technician|resolve|investigate)\b/i],
        react: 'I’d appreciate that. It’s making it hard to work from my room.',
        reactVi: 'Cảm ơn bạn. Tình trạng này khiến tôi khó làm việc trong phòng.',
        glossary: {
          prompt: { 'the wi-fi dropped': ['Wi-Fi bị rớt kết nối', 'drop'], 'reported it twice': ['đã báo sự cố hai lần', 'report'] },
          answer: { 'more than once': ['hơn một lần', 'once'], 'earlier reports': ['các lần báo sự cố trước', 'report'], 'follow up with': ['trao đổi tiếp với', 'follow-up'], technician: ['kỹ thuật viên', 'technician'] }
        }
      },
      {
        prompt: 'I have a video call at nine. What can I do if the connection still isn’t fixed by then?',
        promptVi: 'Tôi có cuộc gọi video lúc chín giờ. Nếu đến lúc đó vẫn chưa sửa xong kết nối thì tôi làm sao?',
        answer: 'I can reserve a quiet workroom for your call. It has a separate Wi-Fi connection, and you’re welcome to test it first.',
        answerVi: 'Em có thể giữ một phòng làm việc yên tĩnh cho cuộc gọi của anh chị. Phòng đó dùng mạng Wi-Fi riêng và anh chị có thể thử kết nối trước ạ.',
        hint: 'Đưa ra một phương án dùng ngay trước cuộc gọi, rồi cho khách kiểm tra kết nối.',
        matches: [/\b(?:reserve|book|offer|use|arrange|set up)\b.{0,100}\b(?:work ?room|meeting room|business cent(?:er|re)|quiet room|workspace|hotspot|lobby)\b/i],
        react: 'That would help with the call.',
        reactVi: 'Cách đó sẽ giúp tôi gọi được.',
        glossary: {
          prompt: { 'video call': ['cuộc gọi video', 'video call'], 'by then': ['trước hoặc đến thời điểm đó', 'by'], 'connection still isn’t fixed': ['kết nối vẫn chưa được sửa', 'fix'] },
          answer: { 'reserve a quiet workroom': ['giữ một phòng làm việc yên tĩnh', 'reserve'], 'separate wi-fi connection': ['kết nối Wi-Fi riêng', 'separate'], 'you’re welcome to': ['anh chị có thể thoải mái', 'welcome'] }
        }
      },
      {
        prompt: 'Who’ll be looking into the connection in my room, and when should I expect an update?',
        promptVi: 'Ai sẽ kiểm tra kết nối trong phòng tôi và khi nào tôi sẽ được báo tình hình?',
        answer: 'Our technician can check the room this morning. I’ll message you by eleven with an update, even if the repair is still in progress.',
        answerVi: 'Kỹ thuật viên có thể kiểm tra phòng vào sáng nay. Em sẽ nhắn tình hình cho anh chị chậm nhất lúc mười một giờ, kể cả khi việc sửa chữa vẫn đang diễn ra ạ.',
        hint: 'Nêu người xử lý và một mốc cập nhật cụ thể. Dùng “I’ll update you by…”.',
        matches: [/\b(?:technician|maintenance|it team|engineer)\b.{0,130}\b(?:by|before|at)\s+(?:eleven|noon|\d{1,2})\b/i, /\b(?:update|message|call|text) you\b.{0,90}\b(?:by|before|at)\s+(?:eleven|noon|\d{1,2})\b/i],
        react: 'Eleven works. A text would be easiest for me.',
        reactVi: 'Mười một giờ thì được. Nhắn tin là tiện nhất cho tôi.',
        glossary: {
          prompt: { 'looking into': ['tìm hiểu nguyên nhân', 'look into'], 'expect an update': ['dự kiến được báo tình hình', 'update'] },
          answer: { 'by eleven': ['chậm nhất lúc mười một giờ', 'by'], 'still in progress': ['vẫn đang được xử lý', 'in progress'] }
        }
      },
      {
        prompt: 'If the connection keeps dropping tonight, can we talk about moving me to a different room?',
        promptVi: 'Nếu tối nay mạng tiếp tục rớt, mình có thể trao đổi về việc chuyển tôi sang phòng khác không?',
        answer: 'Absolutely. If it happens again, let us know. I’ll check which rooms are available and help arrange a move if that works for you.',
        answerVi: 'Dạ được ạ. Nếu sự cố lặp lại, anh chị báo giúp em. Em sẽ xem các phòng còn trống và hỗ trợ chuyển phòng nếu anh chị thấy phù hợp.',
        hint: 'Xác nhận có thể xem xét chuyển phòng và nói rõ cần kiểm tra phòng trống trước.',
        matches: [/\b(?:check|see|look up)\b.{0,100}\b(?:rooms?|availability|available)\b/i, /\b(?:arrange|help|offer)\b.{0,100}\b(?:move|room change|different room)\b/i],
        react: 'Thanks. I’m glad we have a plan if it happens again.',
        reactVi: 'Cảm ơn bạn. Tôi yên tâm hơn khi biết có phương án nếu sự cố lặp lại.',
        glossary: {
          prompt: { 'keeps dropping': ['liên tục rớt kết nối', 'drop'], 'moving me to a different room': ['chuyển tôi sang phòng khác', 'move'] },
          answer: { 'help arrange a move': ['hỗ trợ sắp xếp chuyển phòng', 'arrange'], 'if that works for you': ['nếu cách đó phù hợp với khách', 'work'] }
        }
      }
    ]
  },
  {
    id: 'hospitality-restaurant-recovery',
    track: 'hospitality',
    level: 'advanced',
    title: 'Xử lý món ăn giao nhầm',
    subtitle: 'Xin lỗi, đề xuất phương án và sửa hóa đơn.',
    icon: 'coffee',
    color: '#3D7864',
    minutes: 9,
    role: 'Nhân viên xử lý sự cố tại bàn',
    partner: 'Casey · Khách có lịch gấp',
    intro: 'Casey gọi mì chay nhưng nhận salad gà và phải rời đi sau hai mươi phút. Mì chay cần khoảng mười lăm phút, súp cà chua chay có thể phục vụ trong năm phút.',
    turns: [
      {
        prompt: 'Excuse me. I ordered the vegetarian pasta, but this looks like a chicken salad.',
        promptVi: 'Bạn ơi. Tôi gọi mì chay, mà món này hình như là salad gà.',
        answer: 'I’m sorry about the mix-up. I’ll take the salad back and check your pasta order with the kitchen.',
        answerVi: 'Em xin lỗi vì mang nhầm món. Em sẽ mang salad lại vào bếp và kiểm tra món mì anh chị đã gọi ạ.',
        hint: 'Xin lỗi về việc nhầm món, rồi nêu hành động bạn sẽ làm ngay.',
        matches: [/\b(?:sorry|apologi[sz]e|my apologies)\b.{0,170}\b(?:take (?:it|the salad) back|check|replace|bring|correct|fix|sort)\b/i],
        react: 'I’d appreciate that.',
        reactVi: 'Cảm ơn bạn đã xử lý giúp.',
        glossary: {
          prompt: { 'vegetarian pasta': ['mì Ý chay', 'vegetarian'], 'looks like': ['trông có vẻ là', 'look'] },
          answer: { 'the mix-up': ['sự nhầm lẫn', 'mix-up'], 'take the salad back': ['mang món salad lại vào bếp', 'take back'] }
        }
      },
      {
        prompt: 'We have to leave in twenty minutes. Will the pasta take long?',
        promptVi: 'Hai mươi phút nữa chúng tôi phải đi. Món mì có mất nhiều thời gian không?',
        answer: 'The pasta will take about fifteen minutes. We can bring out vegetarian tomato soup in five if you’d prefer something quicker.',
        answerVi: 'Món mì cần khoảng mười lăm phút. Nếu anh chị muốn món lên nhanh hơn, bếp có thể mang súp cà chua chay ra trong năm phút ạ.',
        hint: 'Báo thời gian thực tế cho món mì và đề xuất một món chay lên nhanh hơn.',
        matches: [/\b(?:fifteen|15)\b.{0,120}\b(?:five|5|tomato soup|quicker)\b/i, /\b(?:tomato soup|vegetarian soup)\b.{0,70}\b(?:five|5)\b/i],
        react: 'Five minutes would be much better.',
        reactVi: 'Năm phút thì tiện hơn nhiều.',
        glossary: {
          prompt: { 'leave in twenty minutes': ['rời đi sau hai mươi phút', 'leave'], 'take long': ['mất nhiều thời gian', 'take'] },
          answer: { 'bring out': ['mang món ra bàn', 'bring out'], 'something quicker': ['món nào lên nhanh hơn', 'quick'] }
        }
      },
      {
        prompt: 'I’ll take the soup. Can you confirm it’s vegetarian?',
        promptVi: 'Tôi chọn súp. Bạn xác nhận giúp đây là súp chay được không?',
        answer: 'Yes. I checked with the chef, and this soup is made with vegetable stock. I’ll send the order through now.',
        answerVi: 'Dạ, em đã hỏi đầu bếp. Món súp này dùng nước dùng rau củ. Em sẽ chuyển món vào bếp ngay ạ.',
        hint: 'Xác nhận với thông tin cụ thể từ bếp, chẳng hạn “The chef confirmed it’s made with vegetable stock”.',
        matches: [/\b(?:chef|kitchen|vegetable (?:stock|broth)|plant[- ]based stock|made without meat)\b/i],
        react: 'That’s great. Thanks for checking with the kitchen.',
        reactVi: 'Tốt quá. Cảm ơn bạn đã hỏi bếp giúp.',
        glossary: {
          prompt: { 'i’ll take the soup': ['tôi chọn món súp', 'take'], confirm: ['xác nhận', 'confirm'] },
          answer: { 'vegetable stock': ['nước dùng rau củ', 'stock'], 'send the order through': ['chuyển yêu cầu gọi món vào bếp', 'send through'] }
        }
      },
      {
        prompt: 'Could you make sure the original order is taken off the bill? We’ll need the check when the soup comes.',
        promptVi: 'Bạn nhớ bỏ món gọi ban đầu khỏi hóa đơn nhé? Chúng tôi cần hóa đơn khi súp được mang ra.',
        answer: 'Of course. I’ll remove the original order and bring your updated bill with the soup.',
        answerVi: 'Dạ được ạ. Em sẽ bỏ món gọi ban đầu và mang hóa đơn đã chỉnh cùng lúc với món súp.',
        hint: 'Xác nhận bỏ món cũ khỏi hóa đơn và mang hóa đơn mới ra cùng súp.',
        matches: [/\b(?:remove|take off|take (?:it|the (?:pasta|original order|salad)) off|correct|update|revised|updated)\b.{0,100}\b(?:bill|check|original order|salad|pasta)\b/i],
        react: 'Perfect. Thanks for sorting that out quickly.',
        reactVi: 'Tốt quá. Cảm ơn bạn đã xử lý nhanh nhé.',
        glossary: {
          prompt: { 'the original order': ['món đã gọi ban đầu', 'original'], 'taken off the bill': ['gỡ khỏi hóa đơn', 'take off'], 'the check': ['hóa đơn nhà hàng', 'check'] },
          answer: { 'updated bill': ['hóa đơn đã chỉnh', 'update'] }
        }
      }
    ]
  }
];
