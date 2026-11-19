function alt(first, firstVi, second, secondVi) {
  return [{ en: first, vi: firstVi }, { en: second, vi: secondVi }];
}

export const hospitalityExtensions = {
  'hospitality-restaurant-welcome': [
    {
      prompt: 'Should I give you a name for the waitlist?',
      promptVi: 'Tôi có cần để lại tên trong danh sách chờ không?',
      answer: 'Yes, please. May I have your last name?',
      answerVi: 'Dạ có ạ. Cho em xin họ của anh chị được không?',
      alternatives: alt('Sure. What name should I put on the list?', 'Dạ, em ghi tên nào vào danh sách ạ?', 'Could I get your name for the waitlist, please?', 'Cho em xin tên để ghi vào danh sách chờ nhé?'),
      hint: 'Hỏi tên khách bằng “May I have your last name?” hoặc “What name should I put on the list?”.',
      matches: [/\b(?:your (?:last |first |full )?name|what name|name should|name for the (?:waitlist|list))\b/i],
      react: 'Chen. Sam Chen, if you need my full name.',
      reactVi: 'Họ Chen. Nếu cần cả họ tên thì tôi là Sam Chen.',
      glossary: { prompt: { waitlist: ['danh sách chờ', 'wait-list'] }, answer: { 'last name': ['họ', 'last name'] } }
    },
    {
      prompt: 'My friend is running late. Can I sit down before they get here?',
      promptVi: 'Bạn tôi đến muộn một chút. Tôi có thể vào bàn ngồi trước khi bạn tôi đến không?',
      answer: 'Yes. We can seat you as soon as the table is ready.',
      answerVi: 'Dạ được. Bên em sẽ đưa anh chị vào bàn ngay khi có chỗ ạ.',
      alternatives: alt('Of course. You can sit down while you wait for your friend.', 'Dạ được ạ. Anh chị có thể vào ngồi trong lúc đợi bạn.', 'No problem. We’ll show you to your table when it’s ready.', 'Không sao ạ. Có bàn rồi bên em sẽ dẫn anh chị vào.'),
      hint: 'Cho khách biết họ có thể vào ngồi trước. Thử “We can seat you when…”.',
      matches: [/\b(?:seat you|sit down|take your seat|take you to (?:your|the) table|show you to (?:your|the) table)\b/i],
      react: 'Great. I’ll text them to meet me there.',
      reactVi: 'Tốt quá. Tôi sẽ nhắn bạn ấy vào bàn gặp tôi.',
      glossary: { prompt: { 'running late': ['đến muộn', 'late'] }, answer: { 'as soon as': ['ngay khi', 'soon'] } }
    },
    {
      prompt: 'I heard you call my name. Is the table ready now?',
      promptVi: 'Tôi nghe bạn gọi tên. Bàn của tôi đã sẵn sàng chưa?',
      answer: 'Yes, your table is ready. Right this way, please.',
      answerVi: 'Dạ, bàn đã sẵn sàng rồi. Mời anh chị đi lối này ạ.',
      alternatives: alt('It is! Follow me to the patio, please.', 'Dạ rồi ạ! Mời anh chị theo em ra khu ngoài trời.', 'Yes, we have your table. Please come this way.', 'Dạ, đã có bàn cho anh chị rồi. Mời đi lối này ạ.'),
      hint: 'Xác nhận đã có bàn rồi mời khách đi theo bằng “Right this way, please”.',
      matches: [/\b(?:table is ready|table[’']?s ready|follow me|this way|we have your table|ready for you)\b/i],
      react: 'Perfect. Thanks!',
      reactVi: 'Tốt quá. Cảm ơn bạn!',
      glossary: { prompt: { 'call my name': ['gọi tên tôi', 'name'] }, answer: { 'right this way': ['mời đi lối này', 'way'] } }
    },
    {
      prompt: 'Could I sit a little farther from the speakers?',
      promptVi: 'Tôi có thể ngồi xa loa một chút không?',
      answer: 'Of course. This table by the railing is quieter.',
      answerVi: 'Dạ được. Bàn cạnh lan can này yên tĩnh hơn ạ.',
      alternatives: alt('Sure. I can offer you a quieter table over here.', 'Dạ, bên em có bàn yên tĩnh hơn ở đây ạ.', 'Yes, there’s a table farther from the speakers on this side.', 'Dạ có ạ. Bên này có bàn xa loa hơn.'),
      hint: 'Chỉ một bàn yên tĩnh hơn bằng “This table is quieter” hoặc “There’s a table farther from…”.',
      matches: [/\b(?:quieter|quiet(?:er)? (?:spot|table)|by the railing|farther from the speakers|away from the speakers)\b/i],
      react: 'This spot is much better.',
      reactVi: 'Chỗ này dễ chịu hơn nhiều.',
      glossary: { prompt: { 'farther from': ['xa hơn so với', 'farther'] }, answer: { 'by the railing': ['cạnh lan can', 'railing'] } }
    },
    {
      prompt: 'Could I see the drinks menu while I wait for my friend?',
      promptVi: 'Trong lúc đợi bạn, tôi xem thực đơn đồ uống được không?',
      answer: 'Of course. Here’s the drinks menu.',
      answerVi: 'Dạ được. Thực đơn đồ uống đây ạ.',
      alternatives: alt('Certainly. I’ll bring you a drinks menu now.', 'Dạ, em sẽ mang thực đơn đồ uống ra ngay ạ.', 'Sure, you can look at our drink list while you wait.', 'Dạ được. Anh chị có thể xem danh sách đồ uống trong lúc đợi ạ.'),
      hint: 'Đưa thực đơn bằng “Here’s the drinks menu” hoặc hẹn mang ra bằng “I’ll bring…”.',
      matches: [/\b(?:drinks? (?:menu|list)|beverage (?:menu|list)|menu for drinks)\b/i],
      react: 'Thanks. I’ll take a look.',
      reactVi: 'Cảm ơn bạn. Tôi xem qua nhé.',
      glossary: { prompt: { 'while i wait': ['trong lúc tôi đợi', 'while'] }, answer: { 'drinks menu': ['thực đơn đồ uống', 'menu'] } }
    },
    {
      prompt: 'Do I order with you or with someone else?',
      promptVi: 'Tôi gọi món với bạn hay với người khác?',
      answer: 'Your server will come by shortly to take your order.',
      answerVi: 'Nhân viên phục vụ sẽ ghé bàn trong ít phút để nhận món ạ.',
      alternatives: alt('A server will be with you in a moment to take your order.', 'Nhân viên phục vụ sẽ đến nhận món trong giây lát ạ.', 'You can order with your server. They’ll be here soon.', 'Anh chị gọi với nhân viên phục vụ nhé. Bạn ấy sẽ sớm đến ạ.'),
      hint: 'Giới thiệu nhân viên phục vụ bằng “Your server will be with you shortly”.',
      matches: [/\b(?:server|waiter|waitress)\b.{0,75}\b(?:order|shortly|minute|moment|soon|come by)\b/i, /\b(?:order with|order from)\b.{0,40}\b(?:server|waiter|waitress)\b/i],
      react: 'Great. My friend just walked in, so the timing is perfect.',
      reactVi: 'Tốt quá. Bạn tôi vừa đến, vừa đúng lúc.',
      glossary: { prompt: { 'someone else': ['người khác', 'else'] }, answer: { 'come by shortly': ['ghé qua trong ít phút', 'shortly'], 'take your order': ['nhận món khách gọi', 'order'] } }
    }
  ],
  'hospitality-hotel-check-in': [
    {
      prompt: 'Could someone help me with this suitcase? It’s a little heavy.',
      promptVi: 'Có ai giúp tôi mang chiếc va li này được không? Nó hơi nặng.',
      answer: 'Of course. I’ll ask someone to carry it up to your room.',
      answerVi: 'Dạ được. Em sẽ nhờ người mang va li lên phòng cho chị ạ.',
      alternatives: alt('Certainly. I can get someone to help with your luggage.', 'Dạ, em có thể nhờ người hỗ trợ chị chuyển hành lý ạ.', 'Yes, our porter can bring your suitcase upstairs.', 'Dạ, nhân viên hành lý có thể mang va li của chị lên tầng ạ.'),
      hint: 'Đề nghị nhờ người giúp bằng “I’ll ask someone to carry it up”.',
      matches: [/\b(?:carry it up|carry your (?:luggage|suitcase)|help with (?:your|the) (?:luggage|suitcase)|porter|bring your suitcase)\b/i],
      react: 'I’d really appreciate that.',
      reactVi: 'Vậy thì cảm ơn bạn nhiều.',
      glossary: { prompt: { suitcase: ['va li', 'suitcase'] }, answer: { 'carry it up': ['mang đồ lên tầng', 'carry'] } }
    },
    {
      prompt: 'Where’s the elevator, by the way?',
      promptVi: 'À, thang máy ở đâu vậy?',
      answer: 'It’s just past the front desk, on your left.',
      answerVi: 'Chị đi qua quầy lễ tân một chút là thấy bên tay trái ạ.',
      alternatives: alt('Go past the front desk. The elevator is on the left.', 'Chị đi qua quầy lễ tân. Thang máy nằm bên trái ạ.', 'The elevator is just to the left after you pass the front desk.', 'Qua quầy lễ tân là thấy thang máy ngay bên trái ạ.'),
      hint: 'Chỉ đường bằng “past the front desk” và “on your left”.',
      matches: [/\b(?:past|pass)\b.{0,42}\b(?:front desk|reception)\b/i, /\b(?:on (?:your|the) left|to the left)\b/i],
      react: 'Oh, I see it now.',
      reactVi: 'À, tôi thấy rồi.',
      glossary: { prompt: { 'by the way': ['à, nhân tiện', 'by the way'] }, answer: { 'past the front desk': ['đi qua quầy lễ tân', 'past'] } }
    },
    {
      prompt: 'Is there Wi-Fi in the room? Where can I find the password?',
      promptVi: 'Trong phòng có Wi-Fi không? Tôi xem mật khẩu ở đâu?',
      answer: 'Yes, it’s free. The password is printed on your key card holder.',
      answerVi: 'Dạ có, Wi-Fi miễn phí. Mật khẩu được in trên bìa đựng thẻ phòng ạ.',
      alternatives: alt('We have free Wi-Fi. You’ll find the password on the card sleeve.', 'Bên em có Wi-Fi miễn phí. Chị xem mật khẩu trên bìa đựng thẻ nhé.', 'Yes. The Wi-Fi password is on the sleeve that came with your room key.', 'Dạ có. Mật khẩu Wi-Fi nằm trên bìa đi kèm thẻ phòng ạ.'),
      hint: 'Báo có Wi-Fi và chỉ vị trí mật khẩu trên bìa thẻ bằng “The password is on…”.',
      matches: [/\bpassword\b.{0,88}\b(?:key card holder|(?:card )?sleeve|card envelope)\b/i, /\b(?:key card holder|(?:card )?sleeve)\b.{0,60}\bpassword\b/i],
      react: 'Found it. Thanks!',
      reactVi: 'Tôi thấy rồi. Cảm ơn bạn!',
      glossary: { prompt: { password: ['mật khẩu', 'password'] }, answer: { 'key card holder': ['bìa đựng thẻ phòng', 'holder'] } }
    },
    {
      prompt: 'I have an early train tomorrow. Could you give me a wake-up call at six?',
      promptVi: 'Mai tôi có chuyến tàu sớm. Bạn gọi đánh thức tôi lúc sáu giờ được không?',
      answer: 'Certainly. I’ll set up a wake-up call for six tomorrow morning.',
      answerVi: 'Dạ được. Em sẽ đặt lịch gọi đánh thức chị lúc sáu giờ sáng mai ạ.',
      alternatives: alt('Of course. We’ll call your room at six in the morning.', 'Dạ được. Bên em sẽ gọi lên phòng chị lúc sáu giờ sáng ạ.', 'I’ve scheduled your wake-up call for six a.m.', 'Em đã đặt lịch gọi đánh thức chị lúc sáu giờ sáng ạ.'),
      hint: 'Xác nhận sẽ gọi đánh thức và nhắc lại giờ để tránh nhầm lẫn.',
      matches: [/\b(?:wake[- ]?up call|call your room|give you a call|call you)\b.{0,60}\b(?:six|6)(?!\d)/i, /\b(?:six|6)\b.{0,35}\bwake[- ]?up call\b/i],
      react: 'Six is perfect. Thank you.',
      reactVi: 'Sáu giờ là vừa. Cảm ơn bạn.',
      glossary: { prompt: { 'wake-up call': ['cuộc gọi đánh thức', 'wake-up call'] }, answer: { 'set up': ['sắp xếp, đặt lịch', 'set up'] } }
    },
    {
      prompt: 'Should I bring this card back when I check out?',
      promptVi: 'Tôi có cần đem thẻ này trả lại khi trả phòng không?',
      answer: 'Yes, please return your key card to the front desk at checkout.',
      answerVi: 'Dạ có. Khi trả phòng chị gửi lại thẻ ở quầy lễ tân giúp em nhé.',
      alternatives: alt('Please drop it off at reception when you check out.', 'Khi trả phòng chị gửi lại thẻ ở quầy lễ tân giúp em ạ.', 'Yes, just leave the card with us at the front desk on your way out.', 'Dạ có. Lúc rời khách sạn chị cứ để lại thẻ cho bên em ở quầy lễ tân ạ.'),
      hint: 'Nói “Please return your key card…” hoặc “Please drop it off…”.',
      matches: [/\b(?:return|drop (?:it|the card) off|leave|bring|hand)\b.{0,92}\b(?:front desk|reception|check[- ]?out|card|key)\b/i],
      react: 'Okay, I’ll bring it down.',
      reactVi: 'Được, tôi sẽ đem thẻ xuống.',
      glossary: { prompt: { 'bring this card back': ['đem thẻ này trả lại', 'bring back'] }, answer: { 'at checkout': ['lúc trả phòng', 'checkout'] } }
    },
    {
      prompt: 'If I need anything, how do I call the front desk from my room?',
      promptVi: 'Nếu tôi cần gì, gọi từ phòng xuống quầy lễ tân thế nào?',
      answer: 'Just dial zero on the room phone to reach us.',
      answerVi: 'Chị bấm số không trên điện thoại trong phòng là gọi được cho bên em ạ.',
      alternatives: alt('Press zero on your room phone and you’ll get the front desk.', 'Chị bấm số không trên điện thoại phòng là gặp lễ tân ạ.', 'You can reach reception by dialing zero from your room.', 'Chị có thể gọi lễ tân bằng cách bấm số không từ phòng ạ.'),
      hint: 'Hướng dẫn “Dial zero on the room phone” để khách biết số cần bấm.',
      matches: [/\b(?:dial(?:ing|ling)?|press(?:ing)?|call)\s+(?:number\s+)?(?:zero|0)\b/i],
      react: 'Got it. I think I’m all set now.',
      reactVi: 'Tôi hiểu rồi. Vậy là đầy đủ thông tin rồi.',
      glossary: { prompt: { 'from my room': ['từ phòng của tôi', 'from'] }, answer: { 'dial zero': ['bấm số không để gọi', 'dial'] } }
    }
  ],
  'hospitality-ordering': [
    {
      prompt: 'Thanks for coming back. What did the chef say about the pesto?',
      promptVi: 'Cảm ơn bạn quay lại báo. Đầu bếp nói gì về sốt pesto vậy?',
      answer: 'The chef confirmed that the pesto contains cashews.',
      answerVi: 'Đầu bếp xác nhận sốt pesto có hạt điều ạ.',
      alternatives: alt('I checked with the chef. There are cashews in the pesto.', 'Em đã hỏi đầu bếp. Trong sốt pesto có hạt điều ạ.', 'The kitchen says the pesto is made with cashews.', 'Bếp báo sốt pesto được làm với hạt điều ạ.'),
      hint: 'Nói rõ bếp đã xác nhận có hạt điều. Dùng “The chef confirmed…” rồi nêu nguyên liệu.',
      matches: [/\b(?:pesto|contain(?:s)?|has|with)\b.{0,70}\bcashews?\b/i, /\bcashews?\b.{0,60}\bpesto\b/i],
      react: 'Thanks for checking. I’ll skip the pesto, then.',
      reactVi: 'Cảm ơn bạn đã kiểm tra. Vậy tôi bỏ qua món pesto nhé.',
      glossary: { prompt: { 'what did the chef say': ['đầu bếp nói gì', 'say'] }, answer: { cashews: ['hạt điều', 'cashew'], confirmed: ['đã xác nhận', 'confirm'] } }
    },
    {
      prompt: 'Can the kitchen use a clean pan for the tomato pasta?',
      promptVi: 'Bếp có thể dùng chảo sạch cho mì sốt cà chua không?',
      answer: 'Yes, the chef can use a clean pan and clean utensils, but it’s still a shared kitchen.',
      answerVi: 'Dạ, đầu bếp có thể dùng chảo và dụng cụ sạch, nhưng vẫn là bếp dùng chung ạ.',
      alternatives: alt('They can use clean pans and utensils. Other dishes with nuts are prepared in the same kitchen.', 'Bếp có thể dùng chảo và dụng cụ sạch. Các món có hạt vẫn được làm trong cùng khu bếp ạ.', 'The kitchen can use a clean pan. We can’t rule out cross-contact in our shared kitchen.', 'Bếp có thể dùng chảo sạch. Bên em vẫn không thể loại trừ nguy cơ tiếp xúc chéo trong bếp chung ạ.'),
      hint: 'Nhắc rõ bếp có chảo sạch và nói thêm rằng đây vẫn là bếp dùng chung.',
      matches: [/\bclean (?:pans?|equipment|utensils)\b.{0,170}\b(?:shared kitchen|same kitchen|cross[- ]contact|cross[- ]contamination)\b/i, /\b(?:shared kitchen|same kitchen)\b.{0,130}\bclean (?:pans?|equipment|utensils)\b/i],
      react: 'I appreciate the heads-up. I’ll skip the pasta today.',
      reactVi: 'Cảm ơn bạn đã báo trước. Hôm nay tôi sẽ không gọi mì.',
      glossary: { prompt: { 'a clean pan': ['một chiếc chảo sạch', 'pan'] }, answer: { 'a shared kitchen': ['khu bếp dùng chung', 'share'] } }
    },
    {
      prompt: 'I saw a packaged fruit cup in the cooler. Could I check the label?',
      promptVi: 'Tôi thấy có cốc trái cây đóng sẵn trong tủ mát. Tôi xem nhãn được không?',
      answer: 'Of course. I’ll bring you the sealed fruit cup so you can read the label.',
      answerVi: 'Dạ được. Em sẽ mang cốc trái cây còn nguyên niêm phong để anh chị đọc nhãn ạ.',
      alternatives: alt('Certainly. I’ll bring it over unopened so you can check the label yourself.', 'Dạ, em sẽ đem cốc còn nguyên nắp để anh chị tự xem nhãn ạ.', 'Yes. You can look at the label before deciding. I’ll get a sealed cup.', 'Dạ được. Anh chị xem nhãn trước khi quyết định nhé. Em sẽ lấy một cốc còn nguyên niêm phong ạ.'),
      hint: 'Đề nghị mang cốc còn nguyên nắp để khách tự kiểm tra nhãn.',
      matches: [/\b(?:bring|get|look|check|read)\b.{0,100}\b(?:label|unopened|sealed)\b/i, /\b(?:sealed|unopened)\b.{0,70}\b(?:fruit cup|label)\b/i],
      react: 'Thanks. Let me take a look.',
      reactVi: 'Cảm ơn bạn. Để tôi xem thử nhé.',
      glossary: { prompt: { cooler: ['tủ mát', 'cooler'], 'check the label': ['kiểm tra nhãn', 'label'] }, answer: { sealed: ['còn nguyên niêm phong', 'seal'] } }
    },
    {
      prompt: 'I’ve checked the label. I’ll have this fruit cup and another glass for the water, please.',
      promptVi: 'Tôi đã kiểm tra nhãn rồi. Cho tôi cốc trái cây này và thêm một ly uống nước nhé.',
      answer: 'Certainly. One fruit cup, and I’ll get you another glass for the water.',
      answerVi: 'Dạ, một cốc trái cây. Em sẽ lấy thêm ly uống nước cho anh chị ạ.',
      alternatives: alt('Of course. I’ll add the fruit cup and bring you an extra glass.', 'Dạ được. Em sẽ thêm cốc trái cây vào món gọi và mang thêm một ly ạ.', 'One fruit cup coming up. I’ll bring a second glass as well.', 'Dạ, một cốc trái cây. Em sẽ mang thêm một ly nữa ạ.'),
      hint: 'Nhắc lại món để xác nhận, rồi nói sẽ mang thêm ly.',
      matches: [/\bfruit cup\b.{0,92}\b(?:another|extra|second) glass\b/i, /\b(?:another|extra|second) glass\b.{0,85}\bfruit cup\b/i],
      react: 'Perfect. That’s everything for me.',
      reactVi: 'Tốt quá. Phần tôi chỉ vậy thôi.',
      glossary: { prompt: { 'another glass': ['thêm một chiếc ly', 'glass'] }, answer: { 'for the water': ['dùng để uống nước', 'water'] } }
    },
    {
      prompt: 'Could you note my tree nut allergy on the order, please?',
      promptVi: 'Bạn ghi chú việc tôi dị ứng hạt cây vào phiếu gọi món giúp tôi nhé?',
      answer: 'Absolutely. I’ll mark the tree nut allergy on your order and let the kitchen know.',
      answerVi: 'Dạ được. Em sẽ ghi chú dị ứng hạt cây vào đơn và báo cho bếp ạ.',
      alternatives: alt('Yes. I’ll add an allergy note to your order for the kitchen.', 'Dạ, em sẽ thêm ghi chú dị ứng vào đơn để bếp thấy ạ.', 'Of course. I’ll put the tree nut allergy on the ticket and tell the chef.', 'Dạ, em sẽ ghi dị ứng hạt cây trên phiếu và báo đầu bếp ạ.'),
      hint: 'Xác nhận sẽ ghi chú dị ứng trên phiếu và báo bếp.',
      matches: [/\b(?:mark|add|put|note|flag|write)\b.{0,75}\b(?:allergy|allergen|tree nuts?)\b/i, /\b(?:allergy|allergen)\b.{0,70}\b(?:order|ticket|kitchen|chef)\b/i],
      react: 'Thanks for making a note of it.',
      reactVi: 'Cảm ơn bạn đã ghi lại.',
      glossary: { prompt: { 'on the order': ['trên phiếu gọi món', 'order'] }, answer: { 'let the kitchen know': ['báo cho bộ phận bếp biết', 'let'] } }
    },
    {
      prompt: 'Could you leave the fruit cup sealed when you bring it over?',
      promptVi: 'Lúc mang ra bạn để cốc trái cây nguyên niêm phong giúp tôi nhé?',
      answer: 'Of course. I’ll bring you this same cup without opening it.',
      answerVi: 'Dạ được. Em sẽ mang đúng cốc này ra và để nguyên nắp ạ.',
      alternatives: alt('Certainly. I’ll leave the cup sealed for you.', 'Dạ, em sẽ để nguyên niêm phong cho anh chị ạ.', 'Yes, I’ll serve it unopened just as it is.', 'Dạ, em sẽ mang ra nguyên như vậy, chưa mở nắp ạ.'),
      hint: 'Xác nhận món sẽ được mang ra nguyên nắp bằng “I’ll leave it sealed” hoặc “I’ll serve it unopened”.',
      matches: [/\b(?:sealed|unopened|without opening|won[’']?t open|leave the (?:lid|seal) on)\b/i],
      react: 'Great. I really appreciate your help.',
      reactVi: 'Tốt quá. Tôi rất cảm ơn bạn đã hỗ trợ.',
      glossary: { prompt: { 'bring it over': ['mang món ra bàn', 'bring'] }, answer: { 'without opening it': ['giữ nguyên, không mở', 'open'] } }
    }
  ],
  'hospitality-service-recovery': [
    {
      prompt: 'Do I need to stay in the room to let the technician in?',
      promptVi: 'Tôi có cần ở lại trong phòng để mở cửa cho kỹ thuật viên không?',
      answer: 'You don’t need to stay. With your permission, I can arrange for the technician to enter while you’re in the workroom.',
      answerVi: 'Anh chị không cần ở lại ạ. Nếu anh chị cho phép, em có thể sắp xếp cho kỹ thuật viên vào phòng khi anh chị đang ở phòng làm việc.',
      alternatives: alt('You can head to the workroom. We’ll only enter your room if you give us permission.', 'Anh chị cứ sang phòng làm việc ạ. Bên em chỉ vào phòng nếu anh chị đồng ý.', 'You don’t have to be there. If you authorize it, the technician can go in while you’re downstairs.', 'Anh chị không cần có mặt ạ. Nếu được anh chị cho phép, kỹ thuật viên có thể vào lúc anh chị ở tầng dưới.'),
      hint: 'Nói khách không cần có mặt và xin phép trước khi sắp xếp cho kỹ thuật viên vào phòng.',
      matches: [/\b(?:permission|authori[sz]e|consent|give us the go[- ]ahead)\b/i],
      react: 'That works. You have my permission to let them in.',
      reactVi: 'Được. Tôi đồng ý để kỹ thuật viên vào phòng.',
      glossary: { prompt: { 'let the technician in': ['mở cửa cho kỹ thuật viên vào', 'let in'] }, answer: { 'with your permission': ['nếu được anh chị cho phép', 'permission'] } }
    },
    {
      prompt: 'Could you ask them to leave my laptop and cables where they are?',
      promptVi: 'Bạn nhờ kỹ thuật viên giữ nguyên vị trí máy tính và dây cáp của tôi được không?',
      answer: 'Of course. I’ll add that to the work order and ask the technician to contact me if anything needs to be moved.',
      answerVi: 'Dạ được. Em sẽ ghi chú vào phiếu sửa chữa và dặn kỹ thuật viên liên hệ em nếu cần di chuyển món đồ nào ạ.',
      alternatives: alt('I’ll make a note that the laptop and cables should stay put. We’ll check with you first if that changes.', 'Em sẽ ghi chú giữ nguyên máy tính và dây cáp. Nếu cần thay đổi, bên em sẽ hỏi anh chị trước ạ.', 'I’ll pass that on to the technician. They’ll leave your equipment untouched unless we get your approval.', 'Em sẽ chuyển lời cho kỹ thuật viên. Họ sẽ giữ nguyên thiết bị trừ khi bên em được anh chị đồng ý ạ.'),
      hint: 'Xác nhận sẽ chuyển yêu cầu cho kỹ thuật viên, rồi nói bên nào sẽ hỏi lại nếu cần di chuyển thiết bị.',
      matches: [/\b(?:add|note|make a note|pass that on|tell|ask)\b.{0,120}\b(?:work order|stay put|technician|untouched|cables|equipment)\b/i, /\b(?:leave|keep)\b.{0,65}\b(?:untouched|in place|where they are)\b/i],
      react: 'Thanks. I’ve got a few devices plugged in and would rather leave them that way.',
      reactVi: 'Cảm ơn bạn. Tôi đang cắm vài thiết bị và muốn giữ nguyên như vậy.',
      glossary: { prompt: { 'where they are': ['ở nguyên vị trí hiện tại', 'where'] }, answer: { 'work order': ['phiếu yêu cầu sửa chữa', 'work order'] } }
    },
    {
      prompt: 'Can I use the workroom for a while after my nine o’clock call too?',
      promptVi: 'Sau cuộc gọi lúc chín giờ, tôi dùng tiếp phòng làm việc thêm một lúc được không?',
      answer: 'Yes, I’ll reserve the workroom for you until noon. If you need it longer, I can check the schedule again.',
      answerVi: 'Dạ được. Em sẽ giữ phòng làm việc cho anh chị đến trưa. Nếu cần thêm thời gian, em có thể kiểm tra lại lịch ạ.',
      alternatives: alt('The room is yours until noon. Let me know if you’d like me to check whether it’s free later.', 'Anh chị dùng phòng đến trưa nhé. Nếu muốn dùng lâu hơn, anh chị báo để em xem phòng còn trống không ạ.', 'I can hold the workroom until twelve. After that, I’ll need to confirm availability.', 'Em có thể giữ phòng làm việc đến mười hai giờ. Sau đó em cần kiểm tra xem phòng còn trống không ạ.'),
      hint: 'Báo có thể giữ phòng đến trưa và đề nghị kiểm tra lịch nếu khách cần thêm thời gian.',
      matches: [/\b(?:until|through|till|up to)\s+(?:noon|twelve|12)\b/i],
      react: 'Noon is plenty. I’ll be done by then.',
      reactVi: 'Đến trưa là đủ rồi. Đến lúc đó tôi sẽ xong.',
      glossary: { prompt: { 'for a while': ['thêm một lúc', 'while'] }, answer: { 'check the schedule': ['kiểm tra lịch', 'schedule'] } }
    },
    {
      prompt: 'I got your eleven o’clock text. What did the technician find?',
      promptVi: 'Tôi nhận được tin nhắn lúc mười một giờ rồi. Kỹ thuật viên phát hiện điều gì vậy?',
      answer: 'The technician found a faulty access point and replaced it. They’re testing the connection now.',
      answerVi: 'Kỹ thuật viên phát hiện bộ phát Wi-Fi bị lỗi và đã thay. Họ đang kiểm tra kết nối ạ.',
      alternatives: alt('One of the Wi-Fi access points was faulty. It’s been replaced, and the technician is running tests now.', 'Một bộ phát Wi-Fi bị lỗi và đã được thay. Kỹ thuật viên đang kiểm tra ạ.', 'The technician replaced a faulty Wi-Fi unit. We’re still checking whether the connection is stable.', 'Kỹ thuật viên đã thay bộ Wi-Fi bị lỗi. Bên em vẫn đang kiểm tra xem kết nối có ổn định không ạ.'),
      hint: 'Nêu bộ phát bị lỗi đã được thay và cho khách biết bên kỹ thuật đang kiểm tra kết nối.',
      matches: [/\b(?:faulty|access point|wi[- ]?fi unit|replaced)\b.{0,140}\b(?:testing|running tests|checking|stable|tests)\b/i, /\b(?:testing|checking)\b.{0,150}\b(?:faulty|access point|replaced)\b/i],
      react: 'Okay. I’ll try it from my room after lunch as well.',
      reactVi: 'Được. Sau bữa trưa tôi cũng sẽ thử kết nối trong phòng.',
      glossary: { prompt: { 'what did the technician find': ['kỹ thuật viên phát hiện gì', 'find'] }, answer: { 'faulty access point': ['bộ phát Wi-Fi bị lỗi', 'access point'], testing: ['đang kiểm tra', 'test'] } }
    },
    {
      prompt: 'If it works after lunch, do you want me to let you know so you can close the report?',
      promptVi: 'Nếu sau bữa trưa mạng chạy tốt, tôi có cần báo để bạn đóng phiếu sự cố không?',
      answer: 'No need. I’ll keep the report open through this evening. If the Wi-Fi drops again, just reply to my text.',
      answerVi: 'Anh chị không cần báo ạ. Em sẽ giữ phiếu mở cho đến hết tối nay. Nếu Wi-Fi lại rớt, anh chị cứ trả lời tin nhắn của em nhé.',
      alternatives: alt('I’ll leave the ticket open until tonight. Please text me only if the issue comes back.', 'Em sẽ giữ phiếu mở đến tối nay. Anh chị nhắn em nếu sự cố quay lại nhé.', 'You don’t need to check in again if it’s working. The report will stay open this evening in case you need to get back in touch.', 'Nếu mạng hoạt động thì anh chị không cần báo lại ạ. Phiếu vẫn được giữ mở tối nay để anh chị có thể liên hệ tiếp khi cần.'),
      hint: 'Nói thời điểm giữ phiếu mở và cách khách báo nếu kết nối lại gặp sự cố.',
      matches: [/\b(?:keep|leave|stay)\b.{0,68}\bopen\b.{0,70}\b(?:evening|tonight)\b/i, /\b(?:text|reply)\b.{0,75}\b(?:comes back|again|recurs|drops)\b/i],
      react: 'That’s easy enough. I’ll reply if it cuts out again.',
      reactVi: 'Vậy thì tiện. Nếu lại mất mạng tôi sẽ nhắn lại.',
      glossary: { prompt: { 'close the report': ['đóng phiếu báo sự cố', 'report'] }, answer: { 'keep the report open': ['giữ phiếu sự cố ở trạng thái mở', 'open'], 'reply to my text': ['trả lời tin nhắn của tôi', 'reply'] } }
    },
    {
      prompt: 'If I do need to move tonight, can someone help with my bags? And would my rate stay the same?',
      promptVi: 'Nếu tối nay thật sự phải chuyển phòng, có ai giúp tôi chuyển hành lý không? Giá phòng có giữ nguyên không?',
      answer: 'Yes. For an equivalent room, we’ll keep your current rate and arrange someone to help with your bags.',
      answerVi: 'Dạ có ạ. Nếu chuyển sang phòng cùng hạng, bên em sẽ giữ giá hiện tại và cử người hỗ trợ chuyển hành lý.',
      alternatives: alt('We can send someone to help you move your luggage. An equivalent room would be at the same rate.', 'Bên em có thể cử người hỗ trợ chuyển hành lý. Phòng cùng hạng sẽ có giá như cũ ạ.', 'We’ll help with the luggage and confirm the same rate before moving you to an equivalent room.', 'Bên em sẽ hỗ trợ hành lý và xác nhận giá giữ nguyên trước khi chuyển anh chị sang phòng cùng hạng ạ.'),
      hint: 'Trả lời cả hai ý: có người hỗ trợ hành lý và giữ nguyên giá nếu chuyển sang phòng cùng hạng.',
      matches: [/\b(?:rate|price)\b.{0,110}\b(?:bags?|luggage)\b/i, /\b(?:bags?|luggage)\b.{0,110}\b(?:rate|price)\b/i],
      react: 'That answers my questions. Hopefully the repair does the trick.',
      reactVi: 'Vậy là tôi rõ rồi. Hy vọng sửa xong sẽ hết lỗi.',
      glossary: { prompt: { 'stay the same': ['giữ nguyên', 'same'] }, answer: { 'an equivalent room': ['phòng cùng hạng', 'equivalent'] } }
    }
  ],
  'hospitality-payment': [
    {
      prompt: 'Thanks. When should the email arrive?',
      promptVi: 'Cảm ơn bạn. Khi nào tôi nhận được email?',
      answer: 'It should arrive in a few minutes. Please check your spam folder if you don’t see it.',
      answerVi: 'Email sẽ tới trong vài phút ạ. Nếu chưa thấy, anh chị kiểm tra giúp em mục thư rác nhé.',
      hint: 'Báo “in a few minutes” và chỉ chỗ kiểm tra nếu chưa thấy biên lai.',
      matches: [/\b(?:few minutes|couple of minutes|minute or two|shortly|spam folder|junk mail)\b/i],
      react: 'All right, I’ll keep an eye on my inbox.',
      reactVi: 'Được rồi, tôi sẽ để ý hộp thư đến.',
      alternatives: alt('You should get it in a minute or two.', 'Anh chị sẽ nhận được trong một hai phút nữa ạ.', 'It should be there shortly. You can check your junk mail as well.', 'Email sẽ đến ngay thôi ạ. Anh chị cũng có thể kiểm tra mục thư rác.'),
      glossary: { prompt: { 'when should the email arrive': ['khi nào email sẽ tới', 'arrive'] }, answer: { 'in a few minutes': ['trong vài phút nữa', 'minute'], 'spam folder': ['mục thư rác', 'spam'] } }
    },
    {
      prompt: 'Also, can you validate my parking ticket before I leave?',
      promptVi: 'Bạn xác nhận vé gửi xe giúp tôi trước khi tôi đi được không?',
      answer: 'Yes, please hand me your parking ticket and I’ll validate it for you.',
      answerVi: 'Dạ được ạ. Anh chị đưa em vé gửi xe để em xác nhận giúp nhé.',
      hint: 'Dùng “please hand me your parking ticket” để xin nhận vé.',
      matches: [/\b(?:hand me|may i see|give me|validate|stamp)\b.{0,48}\b(?:ticket|it)\b/i],
      react: 'Here you go. I wasn’t sure where to do that.',
      reactVi: 'Vé đây. Tôi chưa rõ phải xác nhận ở đâu.',
      alternatives: alt('May I see the ticket? I can validate it right here.', 'Cho em xem vé nhé? Em xác nhận ngay tại đây được ạ.', 'Of course. I’ll stamp your parking ticket now.', 'Dạ được. Em sẽ đóng dấu xác nhận vé gửi xe ngay.'),
      glossary: { prompt: { 'validate my parking ticket': ['xác nhận vé gửi xe', 'validate'] }, answer: { 'hand me': ['đưa cho tôi', 'hand'] } }
    },
    {
      prompt: 'Do I use the ticket at the exit gate?',
      promptVi: 'Tôi dùng vé ở cổng ra đúng không?',
      answer: 'Yes. Scan the ticket at the exit gate and the barrier will open.',
      answerVi: 'Dạ, anh chị quét vé ở cổng ra thì thanh chắn sẽ mở ạ.',
      hint: 'Xác nhận rồi dùng “scan the ticket” để hướng dẫn quét vé.',
      matches: [/\b(?:scan (?:your |the )?ticket|use (?:it|the ticket) at|exit (?:gate|barrier|scanner))\b/i],
      react: 'Got it. That sounds easy enough.',
      reactVi: 'Tôi hiểu rồi. Vậy cũng dễ.',
      alternatives: alt('That’s right. Use the ticket at the gate on your way out.', 'Dạ đúng rồi ạ. Anh chị dùng vé ở cổng khi lái xe ra.', 'Just scan your ticket at the exit scanner.', 'Anh chị chỉ cần quét vé ở máy quét tại cổng ra ạ.'),
      glossary: { prompt: { 'exit gate': ['cổng ra', 'exit'] }, answer: { 'scan the ticket': ['quét vé', 'scan'], barrier: ['thanh chắn', 'barrier'] } }
    },
    {
      prompt: 'Could you hold my suitcase until three this afternoon?',
      promptVi: 'Bạn giữ vali giúp tôi đến ba giờ chiều được không?',
      answer: 'Of course. We can store your suitcase until three. Here’s your luggage tag.',
      answerVi: 'Dạ được ạ. Khách sạn có thể giữ vali đến ba giờ. Thẻ nhận hành lý của anh chị đây.',
      hint: 'Xác nhận thời gian giữ hành lý. Có thể đưa thêm “a luggage tag”.',
      matches: [/\b(?:store|hold|keep|leave)\b.{0,65}\b(?:suitcase|bag|luggage|three|3)\b/i, /\bluggage tag\b/i],
      react: 'Perfect. I can walk around without dragging it everywhere.',
      reactVi: 'Tuyệt. Vậy tôi có thể đi dạo mà khỏi kéo vali theo khắp nơi.',
      alternatives: alt('Yes, we can hold your bag here until three this afternoon.', 'Dạ, khách sạn có thể giữ túi của anh chị tại đây đến ba giờ chiều.', 'You’re welcome to leave your luggage with us until three. Please keep this tag.', 'Anh chị có thể gửi hành lý tại đây đến ba giờ. Anh chị giữ giúp em thẻ này nhé.'),
      glossary: { prompt: { 'hold my suitcase': ['giữ vali giúp tôi', 'hold'] }, answer: { 'store your suitcase': ['cất giữ vali của khách', 'store'], 'luggage tag': ['thẻ gửi nhận hành lý', 'luggage'] } }
    },
    {
      prompt: 'Where should I go to pick it up later?',
      promptVi: 'Lát nữa tôi quay lại đâu để nhận vali?',
      answer: 'Come back to the front desk and show us your luggage tag.',
      answerVi: 'Anh chị quay lại quầy lễ tân và đưa thẻ nhận hành lý cho em xem nhé.',
      hint: 'Chỉ khách quay lại “the front desk” và mang thẻ gửi nhận hành lý.',
      matches: [/\b(?:front desk|reception|show (?:us |me )?(?:your |the )?tag|bring (?:your |the )?(?:claim |luggage )?tag)\b/i],
      react: 'I’ll put the tag with my keys so I don’t lose it.',
      reactVi: 'Tôi sẽ để thẻ cùng chìa khóa để khỏi làm mất.',
      alternatives: alt('Please come to reception with your luggage tag.', 'Anh chị mang theo thẻ nhận hành lý đến quầy lễ tân nhé.', 'Just bring your claim tag back to this desk.', 'Anh chị mang thẻ nhận hành lý lại quầy này là được ạ.'),
      glossary: { prompt: { 'pick it up': ['quay lại lấy vali', 'pick up'] }, answer: { 'come back to': ['quay lại', 'come back'], 'show us': ['cho nhân viên xem', 'show'] } }
    },
    {
      prompt: 'Am I all set for checkout now?',
      promptVi: 'Vậy tôi đã làm xong thủ tục trả phòng chưa?',
      answer: 'Yes, you’re all checked out. Thanks for staying with us, and have a safe trip!',
      answerVi: 'Dạ, anh chị đã trả phòng xong rồi. Cảm ơn anh chị đã lưu trú tại khách sạn và chúc anh chị đi đường bình an ạ!',
      hint: 'Nói khách đã trả phòng xong rồi chúc khách lên đường an toàn.',
      matches: [/\b(?:all checked out|checkout is (?:complete|done)|all set|safe (?:trip|travels)|check[- ]?out is complete)\b/i],
      react: 'Thank you. See you when I’m back for my bag!',
      reactVi: 'Cảm ơn bạn. Lát nữa tôi quay lại lấy vali nhé!',
      alternatives: alt('Yes, your checkout is complete. Enjoy the rest of your day!', 'Dạ, anh chị đã trả phòng xong. Chúc anh chị một ngày vui ạ!', 'You’re all set. Thanks for visiting and safe travels!', 'Mọi thứ đã xong xuôi rồi ạ. Cảm ơn anh chị đã ghé và chúc anh chị đi đường bình an!'),
      glossary: { prompt: { 'all set': ['đã xong xuôi', 'all set'] }, answer: { 'all checked out': ['đã hoàn tất trả phòng', 'check out'], 'have a safe trip': ['chúc đi đường bình an', 'trip'] } }
    },
  ],
  'hospitality-long-stay': [
    {
      prompt: 'Do the washing machines take cards or coins?',
      promptVi: 'Máy giặt nhận thẻ hay tiền xu?',
      answer: 'They take cards. Just tap your card on the reader next to the machine.',
      answerVi: 'Máy nhận thẻ ạ. Anh chị chạm thẻ vào máy đọc ở cạnh máy giặt nhé.',
      hint: 'Nói máy nhận thẻ rồi giải thích thao tác “tap your card”.',
      matches: [/\b(?:take cards?|accept cards?|tap (?:your |the )?card|pay by card|card reader)\b/i],
      react: 'Great. I never seem to have coins when I need them.',
      reactVi: 'Tốt quá. Lúc cần thì tôi chẳng mấy khi có tiền xu.',
      alternatives: alt('You can pay by card at the machine.', 'Anh chị có thể trả bằng thẻ ngay tại máy giặt.', 'The washers accept cards. The reader is beside each one.', 'Các máy giặt nhận thẻ ạ. Mỗi máy có máy đọc thẻ ở bên cạnh.'),
      glossary: { prompt: { 'washing machines': ['máy giặt', 'washing machine'], coins: ['tiền xu', 'coin'] }, answer: { 'tap your card': ['chạm thẻ', 'tap'], reader: ['máy đọc thẻ', 'reader'] } }
    },
    {
      prompt: 'What time does the laundry room close?',
      promptVi: 'Phòng giặt đóng cửa lúc mấy giờ?',
      answer: 'It closes at ten every night. Please start your last wash by nine.',
      answerVi: 'Phòng giặt đóng cửa lúc mười giờ mỗi tối. Anh chị bắt đầu lượt giặt cuối muộn nhất lúc chín giờ nhé.',
      hint: 'Dùng “It closes at ten”, rồi nói thêm giờ bắt đầu lượt giặt cuối nếu muốn.',
      matches: [/\b(?:closes? at (?:ten|10)|open until (?:ten|10)|(?:ten|10)\s*(?:p\.?(?:\s*)m\.?|at night|every night|in the evening))\b/i],
      react: 'That gives me plenty of time after work.',
      reactVi: 'Vậy tôi vẫn có nhiều thời gian sau giờ làm.',
      alternatives: alt('It’s open until ten at night.', 'Phòng giặt mở đến mười giờ tối ạ.', 'The laundry room closes at ten, so try to start by nine.', 'Phòng giặt đóng cửa lúc mười giờ, nên anh chị cố gắng bắt đầu trước hoặc đúng chín giờ nhé.'),
      glossary: { prompt: { 'what time does': ['lúc mấy giờ', 'time'] }, answer: { 'last wash': ['lượt giặt cuối', 'wash'], 'by nine': ['muộn nhất lúc chín giờ', 'by'] } }
    },
    {
      prompt: 'I have an online meeting tomorrow. Is there anywhere quiet I can work?',
      promptVi: 'Ngày mai tôi có cuộc họp trực tuyến. Có chỗ nào yên tĩnh để tôi làm việc không?',
      answer: 'Yes. There’s a quiet work area next to the lobby, and it has Wi-Fi.',
      answerVi: 'Dạ có ạ. Cạnh sảnh có khu làm việc yên tĩnh và có Wi-Fi.',
      hint: 'Chỉ chỗ làm việc cạnh sảnh bằng “next to the lobby”.',
      matches: [/\b(?:quiet (?:work |working )?(?:area|space|room)|work(?:ing)? (?:area|space)|business cent(?:er|re)|next to the lobby|beside the lobby|by the lobby)\b/i],
      react: 'I’ll take a look before my meeting.',
      reactVi: 'Tôi sẽ qua xem trước cuộc họp.',
      alternatives: alt('You can use the quiet work area beside the lobby.', 'Anh chị có thể dùng khu làm việc yên tĩnh cạnh sảnh.', 'Try the workspace by the lobby. The Wi-Fi is available there too.', 'Anh chị thử khu làm việc cạnh sảnh nhé. Ở đó cũng có Wi-Fi.'),
      glossary: { prompt: { 'online meeting': ['cuộc họp trực tuyến', 'meeting'], 'anywhere quiet': ['chỗ nào yên tĩnh', 'quiet'] }, answer: { 'work area': ['khu làm việc', 'area'], lobby: ['sảnh khách sạn', 'lobby'] } }
    },
    {
      prompt: 'If I work in my room instead, how can I make sure nobody knocks?',
      promptVi: 'Nếu tôi làm việc trong phòng thì làm sao để không có ai gõ cửa?',
      answer: 'Please hang the Do Not Disturb sign on the outside of your door.',
      answerVi: 'Anh chị treo biển “Xin đừng làm phiền” bên ngoài cửa phòng nhé.',
      hint: 'Hướng dẫn khách dùng biển “Do Not Disturb”.',
      matches: [/\b(?:do not disturb|dnd sign|hang the sign|sign on (?:your |the )?door)\b/i],
      react: 'Oh, I saw that sign by the door. I’ll put it out.',
      reactVi: 'À, tôi thấy biển đó cạnh cửa rồi. Tôi sẽ treo ra ngoài.',
      alternatives: alt('Just put the Do Not Disturb sign on your door handle.', 'Anh chị chỉ cần treo biển “Xin đừng làm phiền” lên tay nắm cửa ạ.', 'You can hang the sign on your door until the meeting is over.', 'Anh chị có thể treo biển đó lên cửa đến khi họp xong.'),
      glossary: { prompt: { instead: ['thay vào đó', 'instead'], 'nobody knocks': ['không có ai gõ cửa', 'knock'] }, answer: { 'do not disturb sign': ['biển xin đừng làm phiền', 'disturb'], 'on the outside': ['ở mặt ngoài', 'outside'] } }
    },
    {
      prompt: 'Can I move tomorrow’s room cleaning to three, just in case the meeting runs late?',
      promptVi: 'Tôi dời lịch dọn phòng ngày mai sang ba giờ được không, phòng khi cuộc họp kéo dài?',
      answer: 'Of course. I’ll reschedule tomorrow’s room cleaning for three in the afternoon.',
      answerVi: 'Dạ được ạ. Em sẽ dời lịch dọn phòng ngày mai sang ba giờ chiều.',
      hint: 'Xác nhận ngày và giờ mới bằng “I’ll reschedule … for three”.',
      matches: [/\b(?:reschedule|move|schedule|arrange|book|clean)\b.{0,85}\b(?:three|3)(?:\b|:00)/i, /\b(?:three|3)\s*(?:in the afternoon|p\.?m\.?|tomorrow afternoon)\b/i],
      react: 'Thanks. That takes one thing off my mind.',
      reactVi: 'Cảm ơn bạn. Vậy là tôi bớt được một điều phải lo.',
      alternatives: alt('Yes, I’ll move tomorrow’s cleaning to three p.m.', 'Dạ, em sẽ dời lịch dọn phòng ngày mai sang ba giờ chiều.', 'I’ll arrange for housekeeping to come at three tomorrow afternoon.', 'Em sẽ sắp xếp để bộ phận buồng phòng qua lúc ba giờ chiều mai.'),
      glossary: { prompt: { 'just in case': ['phòng khi', 'in case'], 'runs late': ['kéo dài hơn dự tính', 'run'] }, answer: { reschedule: ['dời lịch', 'reschedule'], 'for three in the afternoon': ['sang lúc ba giờ chiều', 'afternoon'] } }
    },
    {
      prompt: 'If I need more towels another day, should I call you from the room?',
      promptVi: 'Hôm khác nếu cần thêm khăn tắm, tôi gọi cho lễ tân từ phòng được không?',
      answer: 'Yes. Press the front desk button on your room phone and we’ll help.',
      answerVi: 'Dạ được ạ. Anh chị nhấn nút gọi lễ tân trên điện thoại trong phòng, bên em sẽ hỗ trợ.',
      hint: 'Giải thích cách gọi lễ tân từ điện thoại trong phòng.',
      matches: [/\b(?:front desk button|room phone|call (?:us|reception|the front desk)|press (?:the )?reception button)\b/i],
      react: 'Perfect. I’m all set for now. Thanks for your help!',
      reactVi: 'Tuyệt. Hiện giờ tôi không cần thêm gì nữa. Cảm ơn bạn đã hỗ trợ nhé!',
      alternatives: alt('Absolutely. You can call the front desk from your room phone.', 'Dạ được. Anh chị có thể gọi quầy lễ tân bằng điện thoại trong phòng.', 'Just press the reception button and tell us what you need.', 'Anh chị nhấn nút gọi lễ tân rồi báo em biết cần gì là được ạ.'),
      glossary: { prompt: { 'another day': ['hôm khác', 'another'], 'from the room': ['từ trong phòng', 'room'] }, answer: { 'press the front desk button': ['nhấn nút gọi lễ tân', 'press'], 'room phone': ['điện thoại trong phòng', 'phone'] } }
    },
  ],
  'hospitality-extension': [
    {
      prompt: 'Should I pay for the extra nights now?',
      promptVi: 'Tôi có cần thanh toán ngay cho hai đêm ở thêm không?',
      answer: 'You can pay when you check out on Saturday.',
      answerVi: 'Anh chị có thể thanh toán khi trả phòng vào thứ Bảy ạ.',
      hint: 'Nói khách có thể trả tiền “when you check out”.',
      matches: [/\b(?:pay|payment)\b.{0,60}\b(?:check[- ]?out|saturday|leave)\b/i, /\b(?:pay at checkout|add .{0,40} to your bill)\b/i],
      react: 'That works for me. I’ll take care of it then.',
      reactVi: 'Thế thì tiện cho tôi. Lúc đó tôi sẽ thanh toán.',
      alternatives: alt('No need to pay now. I’ll add the two nights to your bill.', 'Anh chị chưa cần trả ngay ạ. Em sẽ cộng hai đêm vào hóa đơn.', 'Payment is due at checkout on Saturday.', 'Anh chị thanh toán khi trả phòng vào thứ Bảy nhé.'),
      glossary: { prompt: { 'pay for': ['thanh toán cho', 'pay'], 'extra nights': ['những đêm ở thêm', 'extra'] }, answer: { 'when you check out': ['khi khách trả phòng', 'check out'] } }
    },
    {
      prompt: 'Will breakfast still be included?',
      promptVi: 'Bữa sáng vẫn được tính trong giá phòng chứ?',
      answer: 'Yes. Breakfast is included on both extra mornings.',
      answerVi: 'Dạ có ạ. Giá phòng vẫn bao gồm bữa sáng vào hai ngày ở thêm.',
      hint: 'Xác nhận bằng “Breakfast is included” và nhắc hai buổi sáng.',
      matches: [/\b(?:breakfast)\b.{0,50}\b(?:included|both|come[s]? with|in the rate)\b/i, /\b(?:include[sd]?|cover[sd]?)\b.{0,35}\bbreakfast\b/i],
      react: 'Good, I was hoping to have those pancakes again.',
      reactVi: 'Tốt quá, tôi đang muốn ăn lại món bánh kếp đó.',
      alternatives: alt('It is. The room rate includes breakfast for both mornings.', 'Dạ có. Giá phòng bao gồm bữa sáng cho cả hai ngày.', 'Yes, breakfast comes with the room for the extra nights too.', 'Dạ, giá phòng của hai đêm ở thêm cũng bao gồm bữa sáng.'),
      glossary: { prompt: { 'still be included': ['vẫn được tính trong giá', 'include'] }, answer: { 'both extra mornings': ['cả hai buổi sáng ở thêm', 'both'] } }
    },
    {
      prompt: 'Do I need a new key card now that I’m staying longer?',
      promptVi: 'Tôi ở thêm thì có cần thẻ phòng mới không?',
      answer: 'You can keep the same card. I just need to update it at the front desk.',
      answerVi: 'Anh chị có thể dùng lại thẻ cũ. Em chỉ cần cập nhật thẻ ở quầy lễ tân thôi ạ.',
      hint: 'Giải thích giữ nguyên thẻ, lễ tân sẽ cập nhật thời hạn sử dụng.',
      matches: [/\b(?:same|current|existing) (?:key )?card\b/i, /\b(?:update|extend|reactivate|reprogram)\b.{0,40}\b(?:it|card|key|access)\b/i],
      react: 'Here’s my card. I’m glad I asked before heading upstairs.',
      reactVi: 'Thẻ của tôi đây. May tôi hỏi trước khi lên phòng.',
      alternatives: alt('No, the same key card will work once I update it.', 'Dạ không cần thẻ mới. Thẻ cũ sẽ dùng được sau khi em cập nhật.', 'I can reprogram your current card for the extra two nights.', 'Em có thể cập nhật thẻ hiện tại để anh chị dùng thêm hai đêm ạ.'),
      glossary: { prompt: { 'key card': ['thẻ mở cửa phòng', 'key card'], 'now that': ['vì tình hình đã thay đổi', 'now'] }, answer: { 'keep the same card': ['giữ lại thẻ hiện tại', 'keep'], 'update it': ['cập nhật thẻ', 'update'] } }
    },
    {
      prompt: 'What time do I need to leave on Saturday?',
      promptVi: 'Thứ Bảy tôi cần rời phòng lúc mấy giờ?',
      answer: 'Checkout is by noon on Saturday.',
      answerVi: 'Anh chị trả phòng muộn nhất lúc mười hai giờ trưa thứ Bảy ạ.',
      hint: 'Báo hạn trả phòng bằng “by noon” hoặc “by twelve”.',
      matches: [/\b(?:noon|midday|twelve|12)\b/i],
      react: 'Noon is fine, but my train isn’t until much later.',
      reactVi: 'Mười hai giờ thì được, nhưng còn lâu mới đến giờ tàu của tôi.',
      alternatives: alt('Please check out by twelve on Saturday.', 'Anh chị làm thủ tục trả phòng trước hoặc đúng mười hai giờ thứ Bảy nhé.', 'The usual checkout time is noon, so you have until then.', 'Giờ trả phòng là mười hai giờ trưa. Anh chị có thể ở phòng đến lúc đó ạ.'),
      glossary: { prompt: { 'need to leave': ['cần rời đi', 'leave'] }, answer: { 'by noon': ['muộn nhất lúc mười hai giờ trưa', 'noon'] } }
    },
    {
      prompt: 'Could I check out an hour later if the room is free?',
      promptVi: 'Nếu chưa có khách khác nhận phòng đó, tôi trả muộn một tiếng được không?',
      answer: 'I can check for a late checkout. It depends on availability that morning.',
      answerVi: 'Em có thể kiểm tra xem anh chị có thể trả phòng muộn không. Việc này tùy tình trạng phòng vào sáng hôm đó ạ.',
      hint: 'Dùng “It depends on availability” để tránh hứa trước khi kiểm tra.',
      matches: [/\b(?:depends on|subject to)\b.{0,50}\b(?:availability|bookings|available|free)\b/i, /\b(?:check|confirm|see)\b.{0,55}\b(?:late checkout|whether|the room|availability)\b/i],
      react: 'No problem. I’ll ask again that morning.',
      reactVi: 'Không sao. Sáng hôm đó tôi sẽ hỏi lại.',
      alternatives: alt('Let me check whether we can offer a late checkout on Saturday.', 'Để em xem thứ Bảy có thể bố trí trả phòng muộn được không ạ.', 'Possibly. A late checkout depends on whether the room is available.', 'Có thể được ạ. Việc trả phòng muộn còn tùy phòng có trống hay không.'),
      glossary: { prompt: { 'an hour later': ['muộn hơn một tiếng', 'later'], 'the room is free': ['phòng chưa có khách khác đặt', 'free'] }, answer: { 'late checkout': ['trả phòng muộn', 'checkout'], 'depends on availability': ['tùy tình trạng phòng trống', 'availability'] } }
    },
    {
      prompt: 'If I can’t stay in the room, can I leave my bags here until my train?',
      promptVi: 'Nếu không ở phòng thêm được, tôi có thể gửi hành lý ở đây đến giờ tàu không?',
      answer: 'Absolutely. We can hold your bags at the front desk after checkout.',
      answerVi: 'Dạ được ạ. Anh chị có thể gửi hành lý ở quầy lễ tân sau khi trả phòng.',
      hint: 'Nói “We can hold your bags” rồi giải thích nơi gửi.',
      matches: [/\b(?:hold|store|keep|leave|drop off)\b.{0,50}\b(?:bags?|luggage|suitcases?)\b/i, /\bluggage storage\b/i],
      react: 'That solves it either way. Thanks for helping me plan!',
      reactVi: 'Thế thì cách nào cũng ổn. Cảm ơn bạn đã giúp tôi sắp xếp nhé!',
      alternatives: alt('Yes, we have luggage storage for guests after checkout.', 'Dạ có ạ. Khách sạn có chỗ gửi hành lý sau khi trả phòng.', 'Of course. You can leave your luggage with reception until it’s time to go.', 'Dạ được. Anh chị có thể gửi hành lý tại quầy lễ tân cho đến lúc cần đi ạ.'),
      glossary: { prompt: { 'until my train': ['cho đến giờ tàu', 'until'] }, answer: { 'hold your bags': ['giữ giúp hành lý của khách', 'hold'], 'after checkout': ['sau khi trả phòng', 'checkout'] } }
    },
  ],
  'hospitality-restaurant-recovery': [
    {
      prompt: 'Thanks for getting the soup here so quickly. Could I have a clean spoon with it?',
      promptVi: 'Cảm ơn bạn mang súp ra nhanh nhé. Cho tôi xin một chiếc thìa sạch được không?',
      answer: 'Of course. I’ll bring you a clean spoon right away.',
      answerVi: 'Dạ được ạ. Em mang cho anh chị một chiếc thìa sạch ngay.',
      hint: 'Xác nhận rồi nói bạn sẽ mang thìa ngay, dùng “right away”.',
      matches: [/\b(?:bring|get|grab|replace|here[’']?s)\b.{0,60}\b(?:spoon|one|cutlery)\b/i, /\bclean spoon\b/i],
      react: 'Thank you. This one fell on the floor.',
      reactVi: 'Cảm ơn bạn. Chiếc thìa này vừa rơi xuống sàn.',
      alternatives: alt('Certainly. Let me get you a fresh spoon.', 'Dạ được. Để em lấy thìa sạch cho anh chị.', 'I’ll grab another spoon for you now.', 'Em sẽ lấy ngay một chiếc thìa khác cho anh chị ạ.'),
      glossary: { prompt: { 'getting the soup here': ['mang súp ra bàn', 'get'], 'a clean spoon': ['một chiếc thìa sạch', 'spoon'] }, answer: { 'right away': ['ngay lập tức', 'right away'] } }
    },
    {
      prompt: 'The soup’s great, but we’re running out of time. Could you put the rest in a takeaway container?',
      promptVi: 'Súp ngon lắm, nhưng chúng tôi sắp phải đi. Bạn cho phần còn lại vào hộp để mang về nhé?',
      answer: 'Certainly. I’ll bring a container with a tight-fitting lid for the soup.',
      answerVi: 'Dạ được ạ. Em sẽ mang hộp có nắp đậy kín để đựng súp.',
      hint: 'Đề nghị hộp có nắp đậy kín để khách dễ mang súp đi.',
      matches: [/\b(?:to[- ]go|takeaway|take[- ]out) (?:container|cup|box)\b/i, /\b(?:container|cup|box)\b.{0,50}\b(?:lid|for the soup)\b/i, /\b(?:pack|box)\b.{0,55}\b(?:it|the rest|soup|up)\b/i],
      react: 'A lid would help. The last thing I need is soup all over my bag.',
      reactVi: 'Có nắp thì tốt quá. Tôi chẳng muốn súp đổ hết vào túi đâu.',
      alternatives: alt('I’ll pack the rest of the soup in a sealed takeaway container for you.', 'Em sẽ đóng phần súp còn lại vào hộp mang đi có nắp kín ạ.', 'Of course. Let me get a container with a lid so you can take it with you.', 'Dạ được. Để em lấy hộp có nắp để anh chị mang súp theo.'),
      glossary: { prompt: { 'running out of time': ['sắp hết thời gian', 'run out'], 'takeaway container': ['hộp đựng đồ ăn mang về', 'takeaway'] }, answer: { 'tight-fitting lid': ['nắp đậy khít', 'lid'] } }
    },
    {
      prompt: 'I see one item here listed as “tomato soup.” Is that what I’m being charged for?',
      promptVi: 'Tôi thấy có dòng “súp cà chua” ở đây. Đây là món tôi phải thanh toán đúng không?',
      answer: 'That’s right. We’ve charged you for the soup, and the original pasta order has been removed.',
      answerVi: 'Dạ đúng ạ. Hóa đơn tính món súp và đã bỏ món mì đặt ban đầu.',
      hint: 'Giải thích món nào được tính và xác nhận món mì không còn trên hóa đơn.',
      matches: [/\b(?:charge[sd]?|paying|pay|billed|bill|check)\b.{0,65}\b(?:soup|pasta)\b/i, /\b(?:soup|pasta)\b.{0,80}\b(?:charge[sd]?|removed|on the (?:check|bill)|off the (?:check|bill)|billed)\b/i],
      react: 'Great, I just wanted to make sure I was reading it right.',
      reactVi: 'Tốt quá, tôi chỉ muốn chắc là mình đọc đúng.',
      alternatives: alt('Yes. The soup is on the bill, and we took the pasta off.', 'Dạ. Hóa đơn có món súp và bên em đã bỏ món mì ra.', 'Exactly. You’re paying for the soup. The pasta is no longer on the check.', 'Dạ đúng rồi. Anh chị thanh toán món súp. Món mì không còn trên hóa đơn nữa.'),
      glossary: { prompt: { 'listed as': ['ghi dưới tên', 'list'], 'being charged for': ['được tính tiền cho', 'charge'] }, answer: { 'charged you for': ['tính tiền của khách cho', 'charge'], 'has been removed': ['đã được bỏ ra', 'remove'] } }
    },
    {
      prompt: 'Can I pay here at the table? We’re just about to leave.',
      promptVi: 'Tôi trả tiền ngay tại bàn được không? Chúng tôi sắp phải đi rồi.',
      answer: 'Of course. I’ll bring the card reader over so you can pay right here.',
      answerVi: 'Dạ được ạ. Em sẽ mang máy đọc thẻ ra để anh chị thanh toán ngay tại bàn.',
      hint: 'Xác nhận có thể trả tại bàn rồi đề nghị mang máy tới.',
      matches: [/\b(?:card reader|card machine|payment terminal|portable terminal)\b/i, /\b(?:pay|take (?:your )?payment)\b.{0,48}\b(?:right here|at (?:the|your) table)\b/i],
      react: 'Perfect. I’ve got my phone ready to tap.',
      reactVi: 'Tuyệt. Tôi đã mở điện thoại để chạm thanh toán rồi.',
      alternatives: alt('Yes, you can pay at your table. I’ll get the card machine.', 'Dạ, anh chị có thể trả tại bàn. Em đi lấy máy đọc thẻ nhé.', 'Absolutely. I can take your payment right here with our portable terminal.', 'Dạ được ạ. Em có thể dùng máy thanh toán cầm tay để nhận tiền ngay tại bàn.'),
      glossary: { prompt: { 'just about to leave': ['sắp rời đi ngay', 'about to'] }, answer: { 'card reader': ['máy đọc thẻ', 'reader'], 'pay right here': ['thanh toán ngay tại đây', 'pay'] } }
    },
    {
      prompt: 'Did that go through? The card machine beeped, but I didn’t see a message.',
      promptVi: 'Thanh toán thành công chưa? Máy kêu bíp mà tôi không thấy thông báo.',
      answer: 'Yes, it went through. The payment was approved. Would you like a printed receipt?',
      answerVi: 'Dạ, giao dịch thành công rồi. Máy đã chấp nhận thanh toán. Anh chị cần biên lai giấy không ạ?',
      hint: 'Xác nhận giao dịch trước, dùng “It went through” hoặc “The payment was approved”.',
      matches: [/\b(?:went through|payment(?: was| is)? (?:approved|successful)|approved|processed (?:the|your) payment|payment (?:has cleared|has been processed))\b/i],
      react: 'Yes, a printed receipt would be great.',
      reactVi: 'Có, cho tôi xin biên lai giấy nhé.',
      alternatives: alt('It did. The terminal says the payment is approved.', 'Dạ rồi. Máy hiển thị là giao dịch đã được duyệt.', 'Yes, your payment went through. I can print a copy of the receipt for you.', 'Dạ, anh chị đã thanh toán thành công. Em có thể in cho anh chị một bản biên lai.'),
      glossary: { prompt: { 'go through': ['xử lý giao dịch thành công', 'go through'], beeped: ['phát tiếng bíp', 'beep'] }, answer: { 'the payment was approved': ['giao dịch đã được duyệt', 'approve'], 'printed receipt': ['biên lai giấy', 'receipt'] } }
    },
    {
      prompt: 'Could you put the receipt in the bag with the soup? We need to run.',
      promptVi: 'Bạn cho biên lai vào túi cùng hộp súp được không? Chúng tôi phải đi ngay.',
      answer: 'Of course. I’ll put the receipt in the bag. Thanks for your patience today.',
      answerVi: 'Dạ được ạ. Em sẽ bỏ biên lai vào túi. Cảm ơn anh chị hôm nay đã kiên nhẫn chờ em xử lý.',
      hint: 'Xác nhận đặt biên lai vào túi và cảm ơn khách đã kiên nhẫn.',
      matches: [/\b(?:receipt)\b.{0,60}\b(?:in|inside|with)\b.{0,30}\b(?:bag|soup|order)\b/i, /\b(?:put|slip|place)\b.{0,45}\b(?:receipt|it)\b.{0,45}\bbag\b/i],
      react: 'Thanks. I really appreciate how you handled everything.',
      reactVi: 'Cảm ơn bạn. Tôi rất trân trọng cách bạn xử lý mọi việc.',
      alternatives: alt('Sure. I’ll slip the receipt into the bag. Have a good rest of your day!', 'Dạ được ạ. Em sẽ bỏ biên lai vào túi. Chúc anh chị một ngày vui!', 'Absolutely. The receipt is inside the bag with the soup. Thank you for waiting.', 'Dạ được. Em đã để biên lai trong túi cùng hộp súp. Cảm ơn anh chị đã chờ ạ.'),
      glossary: { prompt: { 'we need to run': ['chúng tôi phải đi ngay', 'run'], 'in the bag': ['trong túi', 'bag'] }, answer: { 'thanks for your patience': ['cảm ơn khách đã kiên nhẫn', 'patience'] } }
    },
  ],
};

export const hospitalityAlternatives = {
  'hospitality-restaurant-welcome': [
    alt('Hello! Have you booked a table with us?', 'Xin chào ạ! Anh chị đã đặt bàn bên em chưa?', 'Good evening. Did you reserve a table for tonight?', 'Chào buổi tối ạ. Anh chị có đặt bàn cho tối nay chưa?'),
    alt('I’ll check whether there’s an outdoor table free.', 'Em sẽ xem còn bàn ngoài trời không ạ.', 'Let me see if the patio has room for two.', 'Để em xem khu ngoài trời còn chỗ cho hai người không ạ.'),
    alt('The wait is around ten minutes. Is that okay?', 'Mình sẽ đợi khoảng mười phút. Anh chị thấy được không ạ?', 'We should have a table in ten minutes or so.', 'Chắc khoảng mười phút nữa bên em có bàn ạ.'),
    alt('Please have a seat by the entrance. I’ll call your name.', 'Mời anh chị ngồi cạnh lối vào. Em sẽ gọi tên khi có bàn ạ.', 'You can wait in the seating area near the door.', 'Anh chị có thể đợi ở khu ghế ngồi gần cửa ạ.')
  ],
  'hospitality-hotel-check-in': [
    alt('What name is the reservation under, please?', 'Cho em hỏi phòng đặt dưới tên nào ạ?', 'Could I get your last name for the booking?', 'Cho em xin họ của chị để tra đặt phòng được không ạ?'),
    alt('Yes, could you show me your passport, please?', 'Dạ có. Chị cho em xem hộ chiếu nhé?', 'May I see your ID, please?', 'Cho em xin xem giấy tờ tùy thân của chị được không ạ?'),
    alt('We serve breakfast from seven until ten in the dining room.', 'Bên em phục vụ bữa sáng từ bảy đến mười giờ ở phòng ăn ạ.', 'The dining room is open for breakfast from seven to ten.', 'Phòng ăn mở cửa phục vụ bữa sáng từ bảy đến mười giờ ạ.'),
    alt('Your room’s on the third floor. Please take the elevator.', 'Phòng của chị ở tầng ba. Chị đi thang máy lên ạ.', 'This is your room key. The elevator will take you up to the third floor.', 'Thẻ mở cửa phòng của chị đây. Chị dùng thang máy lên tầng ba nhé.')
  ],
  'hospitality-ordering': [
    alt('Certainly. I’ll bring a bottle of still water right away.', 'Dạ, em sẽ mang một chai nước không ga ra ngay ạ.', 'Of course. One bottle of still water to start.', 'Dạ được ạ. Trước tiên là một chai nước không ga nhé.'),
    alt('Thank you for letting me know. I’ll confirm the ingredients with our chef.', 'Cảm ơn anh chị đã báo. Em sẽ xác nhận các nguyên liệu với đầu bếp ạ.', 'Let me ask the kitchen what’s in the pesto before you order.', 'Để em hỏi bếp trong sốt pesto có gì trước khi anh chị gọi món ạ.'),
    alt('Certainly. I’ll check whether the kitchen uses the same utensils.', 'Dạ, em sẽ kiểm tra xem bếp có dùng chung dụng cụ chế biến không ạ.', 'I’ll ask the chef whether the pans are shared.', 'Em sẽ hỏi đầu bếp xem chảo có được dùng chung không ạ.'),
    alt('I’ll check with the chef about the tomato pasta and let you know.', 'Em sẽ hỏi đầu bếp về món mì sốt cà chua rồi báo lại ạ.', 'Let me confirm whether we can prepare the tomato pasta and get back to you.', 'Để em xác nhận bếp có thể chế biến mì sốt cà chua rồi quay lại báo anh chị ạ.')
  ],
  'hospitality-service-recovery': [
    alt('I’m sorry this keeps happening. I’ll look into the previous reports and speak to our technician.', 'Em xin lỗi vì sự cố cứ lặp lại. Em sẽ xem lại các lần báo trước và trao đổi với kỹ thuật viên ạ.', 'I apologize for the repeated interruptions. I’ll check what’s already been tried and follow up with our IT team.', 'Em xin lỗi vì kết nối gián đoạn nhiều lần. Em sẽ kiểm tra các cách đã thử và trao đổi tiếp với bộ phận kỹ thuật ạ.'),
    alt('I can book a quiet meeting room with its own Wi-Fi for your call.', 'Em có thể đặt phòng họp yên tĩnh có Wi-Fi riêng cho cuộc gọi của anh chị ạ.', 'We can arrange a quiet workspace for nine, and you can test the connection before the call.', 'Bên em có thể sắp xếp chỗ làm việc yên tĩnh lúc chín giờ. Anh chị có thể thử kết nối trước khi gọi ạ.'),
    alt('I’ll have our technician check the room this morning and text you by eleven, even if the work is ongoing.', 'Em sẽ nhờ kỹ thuật viên kiểm tra phòng sáng nay và nhắn anh chị chậm nhất lúc mười một giờ, kể cả khi vẫn đang xử lý ạ.', 'Our engineer will look at it this morning. You’ll get an update by eleven.', 'Kỹ thuật viên sẽ kiểm tra sáng nay. Chậm nhất mười một giờ anh chị sẽ nhận được tin cập nhật ạ.'),
    alt('If the issue returns, I can check availability and help you move to another room.', 'Nếu sự cố lặp lại, em có thể xem còn phòng trống rồi hỗ trợ anh chị chuyển phòng ạ.', 'Please let us know if it happens again. I’ll see what rooms are available and offer a room change.', 'Nếu sự cố lặp lại, anh chị báo cho bên em nhé. Em sẽ xem còn phòng nào để đề xuất chuyển phòng ạ.')
  ],
  'hospitality-payment': [
    alt(
      'Good morning! What’s your room number?',
      'Chào buổi sáng ạ! Cho em hỏi số phòng của anh chị?',
      'Certainly. Could you tell me which room you were in?',
      'Dạ được ạ. Anh chị cho em biết mình ở phòng nào nhé?'
    ),
    alt(
      'Of course. Here is your invoice. Take your time.',
      'Dạ được ạ. Hóa đơn của anh chị đây. Anh chị cứ xem thong thả nhé.',
      'Let me print the bill for you so you can look it over.',
      'Để em in hóa đơn cho anh chị xem qua nhé.'
    ),
    alt(
      'Yes, you can tap your card on the reader.',
      'Dạ được. Anh chị có thể chạm thẻ vào máy đọc.',
      'A card is fine. Just tap it here when you’re ready.',
      'Dạ, dùng thẻ được ạ. Khi nào sẵn sàng anh chị chạm thẻ vào đây nhé.'
    ),
    alt(
      'Sure. What email address should I send it to?',
      'Dạ được ạ. Em gửi tới địa chỉ email nào ạ?',
      'Of course. Is your email on the booking still the best one to use?',
      'Dạ được. Em dùng địa chỉ email ghi trong đặt phòng được chứ ạ?'
    ),
  ],
  'hospitality-long-stay': [
    alt(
      'Yes, I can send housekeeping at two this afternoon.',
      'Dạ được. Em có thể sắp xếp bộ phận buồng phòng qua lúc hai giờ chiều nay.',
      'How about two p.m.? I can arrange for them to come then.',
      'Hai giờ chiều được không ạ? Em có thể sắp xếp để các bạn qua lúc đó.'
    ),
    alt(
      'Absolutely. I’ll have them bring two more towels.',
      'Dạ được ạ. Em sẽ nhờ các bạn mang thêm hai khăn tắm.',
      'No problem. We’ll leave two fresh towels while we clean.',
      'Dạ được ạ. Khi dọn phòng, bên em sẽ để lại hai khăn tắm sạch.'
    ),
    alt(
      'Yes, you can use the laundry room upstairs on floor two.',
      'Dạ có. Anh chị có thể dùng phòng giặt ở tầng hai.',
      'We have a self-service laundry on the second floor.',
      'Khách sạn có phòng giặt tự phục vụ ở tầng hai ạ.'
    ),
    alt(
      'You don’t have to. We sell small packets of detergent at reception.',
      'Anh chị không cần mang ạ. Quầy lễ tân có bán các gói bột giặt nhỏ.',
      'No need. You can buy detergent here at the front desk.',
      'Không cần ạ. Anh chị có thể mua bột giặt ngay tại quầy lễ tân.'
    ),
  ],
  'hospitality-extension': [
    alt(
      'I’ll check availability for the two extra nights.',
      'Em sẽ kiểm tra tình trạng phòng trống cho hai đêm ở thêm ạ.',
      'Let me see whether your room is free through Saturday.',
      'Để em xem phòng của anh chị có trống đến thứ Bảy không ạ.'
    ),
    alt(
      'Yes, you can stay in the same room until Saturday.',
      'Dạ, anh chị có thể ở phòng hiện tại đến thứ Bảy.',
      'You won’t have to move. Your room is free for both nights.',
      'Anh chị không phải chuyển phòng ạ. Phòng hiện tại còn trống cả hai đêm.'
    ),
    alt(
      'The extra nights are eighty dollars each.',
      'Mỗi đêm ở thêm có giá 80 đô ạ.',
      'For the two nights, the total is one hundred sixty dollars.',
      'Tổng cộng hai đêm là 160 đô ạ.'
    ),
    alt(
      'I’ll send an updated booking confirmation. It’ll show Saturday as your checkout date.',
      'Em sẽ gửi xác nhận đặt phòng đã cập nhật. Trên đó sẽ ghi ngày trả phòng là thứ Bảy.',
      'Of course. I’ll email your confirmation with the new Saturday checkout date.',
      'Dạ được ạ. Em sẽ gửi email xác nhận ghi ngày trả phòng mới là thứ Bảy.'
    ),
  ],
  'hospitality-restaurant-recovery': [
    alt(
      'My apologies. I’ll take it back and find out what happened to your pasta order.',
      'Em xin lỗi ạ. Em sẽ mang món này vào bếp và kiểm tra xem món mì anh chị gọi đang ở đâu.',
      'I’m so sorry. Let me check the order with the kitchen and get this sorted out.',
      'Em rất xin lỗi. Để em kiểm tra món anh chị đã gọi với bếp rồi xử lý ngay ạ.'
    ),
    alt(
      'We can serve the tomato soup in five minutes. The vegetarian pasta will take about fifteen.',
      'Súp cà chua có thể mang ra trong năm phút. Món mì chay cần khoảng mười lăm phút ạ.',
      'About fifteen minutes for the pasta. If you’re in a hurry, the vegetarian tomato soup will be ready in five.',
      'Món mì mất khoảng mười lăm phút. Nếu anh chị đang vội thì súp cà chua chay sẽ có trong năm phút ạ.'
    ),
    alt(
      'The kitchen confirmed the soup is made with vegetable broth and contains no meat.',
      'Bếp đã xác nhận món súp dùng nước dùng rau củ và không có thịt ạ.',
      'Yes. The chef confirmed it’s vegetarian. I’ll put that order in now.',
      'Dạ có ạ. Đầu bếp xác nhận đây là món chay. Em sẽ gửi yêu cầu vào bếp ngay.'
    ),
    alt(
      'Yes, I’ll take the pasta off the check and bring the corrected check with the soup.',
      'Dạ, em sẽ bỏ món mì khỏi hóa đơn rồi mang hóa đơn đã sửa ra cùng súp.',
      'I’ll remove the pasta from the bill. The revised check will come out with your soup.',
      'Em sẽ bỏ món mì khỏi hóa đơn. Hóa đơn đã sửa sẽ được mang ra cùng món súp của anh chị ạ.'
    ),
  ],
};
