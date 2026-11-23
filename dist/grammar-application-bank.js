const council = 'https://learnenglish.britishcouncil.org/free-resources/grammar';
export const grammarReferences = {
  A1: { title: 'British Council · Ngữ pháp A1–A2', url: council + '/a1-a2' },
  A2: { title: 'British Council · Ngữ pháp A1–A2', url: council + '/a1-a2' },
  B1: { title: 'British Council · Ngữ pháp B1–B2', url: council + '/b1-b2' },
  B2: { title: 'British Council · Ngữ pháp B1–B2', url: council + '/b1-b2' },
  C1: { title: 'British Council · Ngữ pháp C1', url: council + '/c1' },
};
const levelFor = { A1: 'beginner', A2: 'beginner', B1: 'intermediate', B2: 'intermediate', C1: 'advanced' };

export const grammarApplicationBank = [];

function addSet(cefr, group, key, topic, context, text) {
  text.trim().split('\n').forEach((line, index) => {
    const [format, prompt, answer, explanation, ...notes] = line.trim().split('|');
    const answers = answer.split('~');
    const question = {
      id: `ga-${key}-${index + 1}`, level: levelFor[cefr], cefr, group, topic,
      kind: notes.length ? 'choice' : 'text', format, context, prompt, answers, explanation,
      source: grammarReferences[cefr],
    };
    if (notes.length) {
      const entries = notes.map(note => note.split('~'));
      question.optionNotes = Object.fromEntries(entries);
      question.options = entries.map(([option]) => option);
      question.options.splice(index % (notes.length + 1), 0, answers[0]);
    }
    grammarApplicationBank.push(question);
  });
}

addSet('A1', 'verbs', 'first-shift', 'To be và hiện tại đơn', 'This is Jo’s first shift at a bike shop. The dark blue shirt on the counter is hers. Her manager, Ana, works on Tuesdays and Thursdays.', `
fill|Điền am, is hoặc are. Jo ___ new here.|is|Jo chỉ một người. Dùng is với chủ ngữ số ít.
rewrite|Đổi sang câu hỏi có/không. The dark blue shirt is yours.|Is the dark blue shirt yours?|Đưa is lên trước chủ ngữ the dark blue shirt.
conjugate|Dùng work ở hiện tại đơn. Ana ___ on Tuesdays.|works|Ana tương đương she. Thêm -s vào work.
edit|Sửa dạng động từ be. I are here for my first shift.|I am here for my first shift.~I'm here for my first shift.|I đi với am. Có thể dùng I’m trong hội thoại.
context|Jo hỏi “Is Ana your manager?” Bạn xác nhận bằng câu đáp ngắn bắt đầu Yes.|Yes, she is.|Dùng she thay cho Ana và lặp is ở cuối.
`);

addSet('A1', 'dialogue', 'bus-board', 'Hỏi thông tin ở bến xe', 'At the bus stop, the screen says the number 6 goes downtown. A driver tells a visitor the trip takes twenty minutes.', `
reorder|Sắp xếp thành câu hỏi. this / downtown / does / bus / go / ?|Does this bus go downtown?|Đặt does trước chủ ngữ số ít rồi dùng go nguyên mẫu.
context|Chọn câu hỏi giá một vé.|How much is a ticket?|How much is…? dùng để hỏi giá một vật hoặc dịch vụ.|How many is a ticket?~How many đòi hỏi danh từ số nhiều đếm được.|How long is a ticket?~How long hỏi độ dài hoặc thời lượng.
fill|Điền một cụm hai từ hỏi thời lượng. “___ does the trip take?” “Twenty minutes.”|How long|How long hỏi thời lượng. Twenty minutes là khoảng thời gian.
rewrite|Dùng where để hỏi nơi bán vé. Dùng chủ ngữ I và động  từ buy.|Where can I buy a ticket?|Where đứng đầu, sau đó là can I buy.
edit|Sửa câu hỏi. What time the bus leaves?|What time does the bus leave?|Câu hỏi trực tiếp với what time cần does trước chủ ngữ số ít. Động từ chính là leave.
`);

addSet('A1', 'words', 'market-list', 'Danh từ đếm được và lượng từ', 'For a picnic, Pat needs two lemons, a loaf of bread and a large bottle of water. They already have four cups.', `
context|Chọn mẫu hỏi số lượng quả chanh.|How many lemons do we need?|Lemons là danh từ đếm được số nhiều nên dùng how many.|How much lemons do we need?~How much hỏi lượng không đếm được.|How many lemon do we need?~Sau many phải dùng lemons ở số nhiều.
fill|Dùng much hoặc many để hỏi lượng nước. How ___ water is left?|much|Water không đếm trực tiếp theo từng đơn vị. Dùng much.
rewrite|Viết sang số nhiều. This is my cup.|These are my cups.|This đổi thành these, is đổi thành are và cup thêm -s.
edit|Sửa cụm a bread bằng cách thêm loaf of. We bought a bread.|We bought a loaf of bread.|Bread không đếm trực tiếp. A loaf of bread chỉ một ổ bánh.
passage|Dùng bottle ở dạng đúng. Take two ___ of water if it’s hot.|bottles|Two đi với danh từ đếm được số nhiều. Bottles là đơn vị đếm của water.
`);

addSet('A1', 'words', 'coat-rack', 'Chỉ định và sở hữu', 'At a yoga class, two jackets are on the hooks. Omar owns the yellow jacket. Mira and Rae brought the two green towels.', `
fill|Điền tính từ sở hữu phù hợp với Omar. The yellow jacket is ___ jacket.|his|His đứng trước jacket và chỉ thứ thuộc về Omar.
context|Chọn dạng chỉ hai chiếc khăn ở xa. ___ towels belong to Mira and Rae.|Those|Those chỉ nhiều vật ở xa.|This~This chỉ một vật ở gần.|That~That chỉ một vật ở xa.
rewrite|Viết lại với ’s. The yellow jacket belongs to Omar.|It is Omar's yellow jacket.~It's Omar's yellow jacket.~The yellow jacket is Omar's.|’s sau tên Omar thể hiện sở hữu, cả khi có và không có danh từ theo sau.
context|Chọn cách đáp khi được hỏi “Is this Mira’s towel?” Tấm khăn là của bạn.|No, it’s mine.|Mine đứng độc lập thay cho my towel.|No, it’s me.~Me là đại từ tân ngữ, không thể chỉ sở hữu.|No, it’s my.~My cần danh từ theo sau.
fill|Dùng tính từ sở hữu cho Mira và Rae. Is that ___ bag on the bench?|their|Their là tính từ sở hữu đi với chủ ngữ they.
`);

addSet('A1', 'words', 'library-shelf', 'Giới từ chỉ vị trí', 'The library map shows headphones in the drawer, a clock over the door, and a return box under the window.', `
fill|Điền in, on hoặc at. The headphones are inside the drawer. The headphones are ___ the drawer.|in|In mô tả tai nghe nằm bên trong ngăn kéo.
context|Chọn câu đúng theo sơ đồ thùng trả sách.|The return box is under the window.|Under chỉ vị trí thấp hơn cửa sổ.|The return box is on the window.~On mang nghĩa đặt trên hoặc áp vào bề mặt.|The return box is between the window.~Between cần hai điểm hoặc một nhóm vật để biểu thị ở giữa.
reorder|Sắp xếp. the clock / over / is / the door / .|The clock is over the door.|Vị trí theo sau động từ be trong câu trần thuật: the clock is over the door.
edit|Sửa giới từ để sách nằm trên mặt bàn. The book is in the table.|The book is on the table.|On chỉ tiếp xúc với bề mặt. In sẽ nói đến vị trí ở bên trong.
context|Dùng next to để đặt sách ngay bên cạnh bình nước. Put the book ___ the water bottle.|next to|Next to diễn tả hai vật nằm cạnh nhau.
`);

addSet('A1', 'dialogue', 'phone-battery', 'Nhờ giúp và chỉ dẫn ngắn', 'Your phone is at one percent. At a café, you find a USB outlet by your seat and the cashier asks you to keep the cord away from the aisle.', `
reorder|Dùng các từ đã cho để xin phép. charge / here / can / I / my phone / ?|Can I charge my phone here?|Dùng can I + động từ nguyên mẫu khi xin phép.
conjugate|Điền dạng của keep trong lời nhắc. Please ___ the cord away from the aisle.|keep|Câu yêu cầu dùng động từ nguyên mẫu keep.
edit|Sửa dạng động từ. Can you to show me the outlet?|Can you show me the outlet?|Không đặt to giữa can và động từ chính.
context|Chọn bảng yêu cầu không được dùng ổ cắm đó.|Do not use this outlet.|Do not đứng trước động từ nguyên mẫu ở lời cấm.|No use this outlet, please.~No không thay cho do not trước động từ ở đây.|Do not using this outlet.~Sau do not cần use, không dùng using.
fill|Dùng dạng phủ định rút gọn của do. Please ___ leave your charger here when you go.|don't|Don’t + leave là lời nhắc đừng bỏ quên đồ.
`);

addSet('A1', 'verbs', 'cooking-now', 'Hiện tại tiếp diễn và thói quen', 'A family normally eats at seven. It’s six now. Noor is making soup and her brother is setting the table.', `
conjugate|Chia eat ở hiện tại đơn. The family normally ___ at seven. Dùng cách hòa hợp số ít phổ biến trong tiếng Anh Mỹ.|eats|Family được xem là một đơn vị. Thêm -s vào eat với chủ ngữ số ít.
context|Chọn câu hỏi Noor đang làm gì lúc này.|What is Noor doing?|Việc đang xảy ra dùng is + doing. What đứng đầu câu.|What does Noor doing?~Sau does phải là do, và đó sẽ hỏi thói quen.|What Noor is doing?~Câu hỏi trực tiếp này cần is trước Noor.
rewrite|Viết câu phủ định, giữ dạng tiếp diễn. Her brother is making soup.|Her brother isn't making soup.~Her brother is not making soup.|Đặt not sau is. Giữ making để chỉ việc đang diễn ra.
fill|Điền am, is hoặc are. “What ___ you doing?” “I’m laying out the plates.”|are|Chủ ngữ you đi với are, kể cả khi chỉ một người.
conjugate|Dùng set ở hiện tại tiếp diễn. The children ___ the table right now.|are setting|Dùng are vì children là số nhiều. Nhân đôi t trước -ing.
`);

addSet('A1', 'words', 'street-food', 'Mạo từ khi giới thiệu và nhắc lại', 'At a food stall, Eli buys an orange and a sandwich. The orange is for the child next to him.', `
fill|Điền a hoặc an. Eli buys ___ orange.|an|Orange bắt đầu bằng âm nguyên âm. Dùng an.
fill|Điền a, an hoặc the để chỉ đúng quả cam vừa mua. ___ orange is for the child.|The|The nói đến vật cụ thể người nghe đã biết.
context|Chọn câu gọi một phần súp. Chỉ có lựa chọn nào dùng đúng đơn vị hoặc mạo từ?|I’ll have a bowl of soup.|A bowl of đếm theo bát. Soup tự nó là danh từ không đếm được trong ngữ cảnh này.|I’ll have an bowl of soup.~Bowl bắt đầu bằng phụ âm, nên dùng a.|I’ll have a bowl of a soup.~Không thêm a trước soup sau of trong cụm chỉ một bát.
edit|Sửa mạo từ. It’s going to take a hour.|It's going to take an hour.|Hour bắt đầu bằng âm nguyên âm /aʊ/. H không được phát âm.
fill|Điền mạo từ nếu cần. Dùng dấu gạch ngang “-” khi không cần. I like ___ fresh fruit.|-|Dùng danh từ không đếm được fruit không mạo từ khi nói chung.
`);

addSet('A2', 'verbs', 'missed-stop', 'Quá khứ đơn trong lời kể', 'Yesterday Kai slept through his stop. He got off at the next station, asked for directions and walked home.', `
conjugate|Dùng sleep ở quá khứ đơn. Kai ___ through his stop.|slept|Sleep có quá khứ bất quy tắc slept.
rewrite|Đổi sang câu hỏi có/không. Kai asked for directions.|Did Kai ask for directions?|Did thể hiện quá khứ. Dùng ask nguyên mẫu.
edit|Sửa dạng động từ chính. He didn’t walked home alone.|He didn't walk home alone.|Didn’t đã ở quá khứ nên dùng walk nguyên mẫu.
context|Chọn câu đáp đúng thì cho “How did Kai get home?”|He walked home.|He walked home đáp đúng cách di chuyển và dùng quá khứ đơn.|He did went home.~Sau did dùng go nguyên mẫu, và câu chưa nêu cách đi.|He walks home.~Hiện tại đơn không khớp với lần di chuyển đã xảy ra.
reorder|Sắp xếp câu kể. off / got / at / he / the next station / .|He got off at the next station.|Got off là quá khứ của get off, nghĩa là xuống xe hoặc tàu.
`);

addSet('A2', 'verbs', 'storm-call', 'Quá khứ tiếp diễn và quá khứ đơn', 'During a storm the lights went out. At that moment, one roommate was heating soup and the other was calling home.', `
passage|Dùng go ở quá khứ đơn cho biến cố xảy ra. We heard a bang, and the lights ___ out.|went|Went là quá khứ đơn của go. Biến cố xảy ra ở một thời điểm.
conjugate|Dùng heat ở quá khứ tiếp diễn. One roommate ___ soup when the lights went out.|was heating|Was heating mô tả hành động đang tiếp diễn khi biến cố xảy ra.
rewrite|Hỏi người nghe đang làm gì. Dùng what, you, do và when the lights went out.|What were you doing when the lights went out?|Đưa were lên trước you trong câu hỏi quá khứ tiếp diễn.
context|Câu nào cho biết cuộc gọi đang diễn ra trước khi mất điện?|She was calling home when the power went out.|Was calling dựng bối cảnh. Went out đánh dấu biến cố.|She called home after the power went out.~After đặt cuộc gọi sau lúc mất điện.|She will call home if the power goes out.~Câu này nói về tình huống có thể xảy ra, không kể việc đã qua.
edit|Sửa trợ động từ. They was waiting in the dark.|They were waiting in the dark.|They đi với were trong quá khứ tiếp diễn.
`);

addSet('A2', 'words', 'shoe-store', 'So sánh khi lựa hàng', 'Two pairs of shoes are left. The white pair costs $40. The black pair costs $55 and has more room for your toes.', `
conjugate|Điền dạng so sánh hơn của cheap. The white pair is ___ than the black pair.|cheaper|Cheap là tính từ ngắn, nên thêm -er trước than.
context|Chọn câu đúng về giá.|The black pair is more expensive than the white pair.|Expensive có nhiều âm tiết. Dùng more expensive than.|The black pair is expensiver than the white pair.~Không thêm -er vào expensive.|The black pair is more expensive that the white pair.~Dùng than để nối hai đối tượng so sánh.
rewrite|Giữ nghĩa bằng less. The black pair is more expensive than the white pair.|The white pair is less expensive than the black pair.|Đổi vị trí hai đối tượng. Less expensive nghĩa là ít đắt hơn.
edit|Bỏ từ thừa. These shoes are more wider at the front.|These shoes are wider at the front.|Wider đã là dạng so sánh hơn nên không cần more.
passage|Dùng good ở dạng so sánh hơn. The black pair is a ___ fit for me.|better|Good có dạng so sánh bất quy tắc better.
`);

addSet('A2', 'modals', 'exam-rules', 'Nghĩa vụ, lựa chọn và lệnh cấm', 'A community class starts at 9. Bring a pencil. There is no dress code. Keep your phone switched off during the test.', `
context|Chọn thông báo nói không bắt buộc mặc đồng phục.|You don’t have to wear a uniform.|Don’t have to nói một việc không bắt buộc.|You mustn’t wear a uniform.~Mustn’t nói bạn bị cấm mặc.|You have to wear a uniform.~Have to nói bạn phải mặc.
fill|Điền must hoặc don’t have to nếu tắt điện thoại là bắt buộc. You ___ turn off your phone.|must|Must diễn tả yêu cầu bắt buộc.
rewrite|Giữ nghĩa mệnh lệnh bằng must. Turn off your phone during the test.|You must turn off your phone during the test.|Must + động từ nguyên mẫu diễn tả quy định.
edit|Sửa cụm cho đúng. You must to bring a pencil.|You must bring a pencil.|Sau modal must dùng động từ nguyên mẫu không to.
context|Chọn câu dùng cấu trúc have to đúng với he.|He has to be there before nine.|Have to đổi thành has to với he.|He have to be there before nine.~He cần has to.|He has be there before nine.~Thiếu to trong cấu trúc has to.
`);

addSet('A2', 'dialogue', 'meeting-plan', 'Lời mời, đề nghị và lịch hẹn', 'A group is trying to meet after work. Two people can meet at seven. One person offers to get a table in advance.', `
context|Chọn lời mời dùng would like đúng cấu trúc.|Would you like to join us?|Would you like to + động từ nguyên mẫu là cách mời lịch sự.|Would you like join us?~Thiếu to trước join.|Would you like to joining us?~Sau to trong cấu trúc này dùng join.
reorder|Sắp xếp lời đề nghị. meet / let’s / outside / the station / .|Let's meet outside the station.|Let’s đi trực tiếp với động từ nguyên mẫu.
conjugate|Điền dạng meet. How about ___ at seven instead?|meeting|Sau how about có thể dùng V-ing để nêu đề xuất.
rewrite|Chuyển “Meet us at seven” thành câu hỏi lịch sự bắt đầu Could you. Giữ nguyên phần còn lại.|Could you meet us at seven?|Could you + động từ nguyên mẫu tạo lời đề nghị nhẹ nhàng hơn.
context|Chọn lời đề nghị tự làm việc gì cho cả nhóm.|Shall I book a table?|Shall I + động từ nguyên mẫu là lời đề nghị làm giúp.|Shall I booked a table?~Booked không phải động từ nguyên mẫu.|Shall I to book a table?~Sau shall dùng book, không có to.
`);

addSet('A2', 'clauses', 'afternoon-trip', 'Nối ý bằng because, so, although', 'A museum visit was almost canceled. It rained all afternoon, but the friends still went because they had already paid for the tickets.', `
fill|Dùng because hoặc so để đưa ra lý do. We went to the museum ___ we’d paid for the tickets.|because|Because giới thiệu nguyên nhân dẫn đến việc đi tham quan.
context|Chọn cách nối nguyên nhân trước, kết quả sau.|It rained, so we took the bus.|So đứng trước kết quả của việc trời mưa.|It rained, because so we took the bus.~Because và so không đứng liền như vậy.|It rained, but because we took the bus.~But because ở đây tạo phần sau không hoàn chỉnh.
rewrite|Nối bằng although ở đầu. It rained. We went to the museum.|Although it rained, we went to the museum.|Although mở đầu vế tương phản. Dùng dấu phẩy sau vế phụ đứng đầu.
edit|Bỏ từ thừa. Although I was tired, but I walked home.|Although I was tired, I walked home.|Although đã nối ý tương phản nên không thêm but.
passage|Điền một liên từ chỉ kết quả. We arrived late, ___ we missed the talk.|so|So giới thiệu việc nghe không kịp như kết quả của đến muộn.
`);

addSet('A2', 'words', 'bike-repair', 'Từ chỉ số lượng và mức đủ', 'A repair shop is short on spare parts. The mechanic has enough oil but only a few screws. You need two new brake pads.', `
context|Chọn câu nói vẫn còn một ít ốc vít để dùng.|We have a few screws left.|A few nghĩa là còn một số, đi với danh từ số nhiều đếm được.|We have a little screws left.~A little đi với danh từ không đếm được.|We have much screws left.~Much không đi với screws.
fill|Dùng enough trước danh từ oil. We have ___ to finish this repair.|enough oil|Enough đứng trước danh từ khi chỉ số lượng đủ.
rewrite|Giữ nghĩa dùng not enough. The cable is too short.|The cable isn't long enough.~The cable is not long enough.|Enough đứng sau tính từ long. Not long enough tương đương too short.
edit|Sửa lượng từ. We don’t have many oil for the chain.|We don't have much oil for the chain.|Oil không đếm được. Dùng much thay cho many.
fill|Dùng a little hoặc a few. Add ___ oil and try the wheel again.|a little|A little đi với dầu, một chất không đếm trực tiếp.
`);

addSet('A2', 'verbs', 'weekend-schedule', 'Kế hoạch, lịch cố định và quyết định tức thời', 'On Saturday the art show opens at ten. Your tickets are already in your email. Just before leaving, your friend discovers they forgot an umbrella.', `
conjugate|Dùng open ở hiện tại đơn để nhắc lịch cố định. The art show ___ at ten.|opens|Lịch cố định có thể dùng hiện tại đơn. Show số ít đi với opens.
context|Bạn quyết định giúp ngay khi nghe tin. Chọn câu dùng will đúng cấu trúc.|I’ll bring a spare umbrella.|Will + nguyên mẫu có thể diễn tả quyết định ngay lúc nói.|I’ll to bring a spare umbrella.~Sau will không thêm to.|I’ll bringing a spare umbrella.~Sau will phải là bring.
rewrite|Viết với be going to. I plan to print the tickets before breakfast.|I'm going to print the tickets before breakfast.~I am going to print the tickets before breakfast.|Be going to diễn tả dự định đã hình thành.
edit|Sửa động từ. We going to meet at the side entrance.|We're going to meet at the side entrance.~We are going to meet at the side entrance.|Cấu trúc cần are giữa we và going to.
reorder|Sắp xếp câu hỏi kế hoạch. you / are / bringing / a camera / ?|Are you bringing a camera?|Hiện tại tiếp diễn có thể dùng cho một kế hoạch và are đứng trước you khi hỏi.
`);

addSet('A1', 'words', 'lost-and-found', 'Đại từ chủ ngữ và tân ngữ', 'At the lost-and-found desk, you see a scarf and two gloves. The scarf belongs to Jules. The gloves belong to you and your brother.', `
fill|Điền đại từ chỉ chiếc khăn. I found ___ on a chair.|it|It là đại từ tân ngữ số ít chỉ chiếc khăn.
context|Chọn đáp lời đúng với “Are those our gloves?”|Yes, they’re yours.|They thay cho gloves số nhiều. Yours đứng độc lập thay cho your gloves.|Yes, them are yours.~Them là tân ngữ, không đứng trước are làm chủ ngữ.|Yes, it’s yours.~It số ít, trong khi gloves số nhiều.
rewrite|Thay Jules bằng đại từ tân ngữ him. Please give the scarf to Jules.|Please give the scarf to him.|Sau giới từ to, dùng đại từ tân ngữ him.
edit|Sửa đại từ. Me and my brother lost two gloves. Đặt my brother trước.|My brother and I lost two gloves.|I thuộc cụm chủ ngữ my brother and I. Me dùng làm tân ngữ.
reorder|Sắp xếp. bring / us / please / the gloves / .|Please bring us the gloves.~Bring us the gloves please.|Bring nhận người nhận us và vật the gloves. Please đứng đầu hoặc cuối lời nhờ.
`);

addSet('A1', 'verbs', 'apartment-ad', 'There is và there are', 'The apartment ad describes one bedroom, two small balconies, and no elevator. A tenant asks about the layout before visiting.', `
fill|Dùng is hoặc are. There ___ two small balconies.|are|Dùng are trước cụm số nhiều two small balconies.
rewrite|Đổi sang câu hỏi có/không. There is a bedroom upstairs.|Is there a bedroom upstairs?|Đưa is trước there trong câu hỏi.
context|Chọn câu nói chung cư không có thang máy.|There isn’t an elevator.|There isn’t dùng trước một danh từ số ít. Elevator có mạo từ an.|There aren’t an elevator.~There aren’t đi với số nhiều, còn elevator số ít.|There don’t an elevator.~Không dùng do với cấu trúc chỉ sự tồn tại there is.
edit|Sửa động từ. There is two chairs by the window.|There are two chairs by the window.|Chủ thể nói đến là two chairs, nên dùng there are trong văn viết chuẩn.
passage|Viết đầy đủ câu giới thiệu một bếp nhỏ. Dùng there is, a, small và kitchen.|There is a small kitchen.~There's a small kitchen.|There is giới thiệu một đồ vật hoặc không gian ở số ít. Tính từ small đứng trước kitchen.
`);

addSet('A1', 'dialogue', 'campus-gate', 'Từ hỏi và đáp ngắn', 'A new student is looking for the evening art class. It meets at 6 p.m. in Room 12. The class is free.', `
context|Chọn câu hỏi về nơi lớp học diễn ra.|Where is the art class?|Where hỏi nơi chốn. Đặt is sau where.|When is the art class?~When hỏi thời gian.|Who is in the art class?~Who hỏi người tham gia.
fill|Điền một từ hỏi. “___ is the class?” “At six in the evening.”|When|At six cho biết thời gian. Hỏi bằng when.
rewrite|Chuyển thành câu hỏi có/không. The class is free.|Is the class free?|Đảo is lên trước the class.
edit|Sửa trật tự từ. What your room number is?|What is your room number?|Câu hỏi trực tiếp đặt is trước chủ ngữ your room number.
context|Dùng câu đáp ngắn với it để phủ định. “Is the classroom upstairs?” “No, ___.”|it isn't~it is not~it's not|Đại từ it thay cho the classroom. Dùng is not để phủ định.
`);

addSet('A1', 'verbs', 'week-at-home', 'Hiện tại đơn khi nói thói quen', 'Tara usually waters the balcony plants before breakfast. Her two roommates cook dinner on Mondays. Nobody takes the trash out on Sunday.', `
conjugate|Chia water ở hiện tại đơn. Tara usually ___ the plants.|waters|Tara chỉ một người. Thêm -s ở hiện tại đơn.
fill|Dùng do hoặc does. ___ your roommates cook on Mondays?|Do|Roommates là số nhiều. Hỏi ở hiện tại đơn bằng do.
rewrite|Viết câu phủ định. Tara waters the plants on Sunday.|Tara doesn't water the plants on Sunday.~Tara does not water the plants on Sunday.|Does not mang dấu hiệu ngôi thứ ba. Water giữ dạng nguyên mẫu.
edit|Sửa câu giữ nguyên every Monday. Her roommates cooks every Monday.|Her roommates cook every Monday.|Roommates số nhiều nên động từ không thêm -s.
context|Chọn câu đúng với thói quen đi làm của Sam.|Sam walks to work most days.|Chủ ngữ Sam số ít, dùng walks khi nói thói quen.|Sam walk to work most days.~Động từ thiếu -s với Sam.|Sam walking to work most days.~Thiếu động từ hữu hạn.
`);

addSet('A1', 'words', 'sizes-shapes', 'Vị trí tính từ và danh từ số nhiều', 'At a craft market, one booth has blue bowls, small round mirrors and a brown leather bag. You need two gifts.', `
reorder|Sắp xếp câu. mirrors / two / I / small / need / .|I need two small mirrors.|Số lượng đứng trước tính từ. Small đứng trước danh từ mirrors.
edit|Sửa trật tự từ. She bought a bag brown.|She bought a brown bag.|Tính từ chỉ màu sắc đứng trước danh từ trong cụm a brown bag.
context|Chọn mô tả mẫu bát theo đúng trật tự từ.|two blue bowls|Two đứng trước tính từ blue và danh từ số nhiều bowls.|blue two bowls~Số lượng đi trước tính từ.|two blues bowls~Tính từ tiếng Anh không thêm -s theo danh từ.
fill|Dùng box ở dạng số nhiều. The seller has three ___ behind the table.|boxes|Thêm -es vào danh từ kết thúc bằng -x.
rewrite|Đổi câu sang số nhiều và giữ blue. There is a blue bowl on the table.|There are blue bowls on the table.|Dùng there are, bỏ a và chuyển bowl sang bowls. Blue giữ nguyên.
`);

addSet('A1', 'words', 'classroom-swap', 'Đại từ chỉ định', 'You sit near one empty chair. Three more chairs are across the room. Two books are beside you.', `
fill|Dùng this hoặc these cho chiếc ghế trống ngay cạnh bạn. Is ___ chair free?|this|This dùng cho một vật ở gần.
context|Chọn câu chỉ nhiều ghế ở xa người nói.|Those chairs are free.|Those chỉ nhiều vật ở xa.|That chairs are free.~That đi với số ít.|These chairs are free.~These chỉ vị trí ở gần người nói.
edit|Sửa dạng chỉ định. These book is mine.|This book is mine.|Book số ít đi với this và is.
rewrite|Đổi các từ phù hợp để chỉ hai quyển sách ở gần. This is my book.|These are my books.|These đi với are và danh từ số nhiều books.
fill|Dùng these hoặc those cho sách ngay cạnh người nói. Are ___ books yours?|these|These chỉ nhiều vật ở gần.
`);

addSet('A1', 'modals', 'swim-club', 'Can và can’t nói về khả năng', 'Two friends are joining a swim club. Leo knows how to swim. Aya has never learned and wants a beginner lesson.', `
context|Chọn câu đúng về khả năng của Leo.|Leo can swim.|Can đi với động từ nguyên mẫu swim.|Leo can swims.~Sau can không thêm -s.|Leo can to swim.~Sau can không dùng to.
rewrite|Đổi sang câu phủ định. Aya can swim. Dùng can’t hoặc cannot.|Aya can't swim.~Aya cannot swim.|Can’t và cannot đều là dạng phủ định khi nói không biết hoặc không thể làm một việc.
reorder|Sắp xếp câu hỏi. you / swim / can / ?|Can you swim?|Hỏi về khả năng bằng can + chủ ngữ + động từ nguyên mẫu.
fill|Đáp ngắn với I. “Can you swim?” “Yes, ___.”|I can|Câu đáp ngắn lặp can và giữ I.
edit|Sửa dạng động từ chính. I can swimming for ten minutes.|I can swim for ten minutes.|Dùng swim nguyên mẫu sau can.
`);

addSet('A1', 'words', 'event-start', 'Giới từ thời gian và giờ hẹn', 'The community event begins at 6:30 on Friday. The last planning meeting is on Monday morning, in June.', `
fill|Điền at, on hoặc in. The event starts ___ 6:30.|at|Dùng at trước giờ chính xác.
fill|Điền at, on hoặc in. The last meeting is ___ Monday morning.|on|Dùng on trước ngày cụ thể, kể cả Monday morning.
context|Chọn câu nói đúng tháng tổ chức.|We’re holding the event in June.|Dùng in với tháng.|We’re holding the event on June.~On cần ngày cụ thể.|We’re holding the event at June.~At dùng với mốc giờ, không phải tháng.
edit|Sửa giới từ. I can come in Friday evening.|I can come on Friday evening.|Friday evening chỉ một buổi của một ngày cụ thể. Dùng on.
reorder|Sắp xếp câu. can / at noon / we / meet / ?|Can we meet at noon?|Đưa can lên trước we để hỏi. At noon chỉ đúng giữa trưa.
`);

addSet('A2', 'modals', 'appointment-change', 'Could và should trong trao đổi lịch hẹn', 'You need to change a dental appointment. You can make it on Thursday afternoon. The receptionist says mornings are usually quieter.', `
context|Chọn lời nhờ đúng cấu trúc để dời lịch.|Could you move my appointment to Thursday?|Could you + động từ nguyên mẫu tạo lời nhờ lịch sự.|Could you to move my appointment to Thursday?~Không dùng to sau could you.|Could you moving my appointment to Thursday?~Sau could you, dùng move nguyên mẫu.
conjugate|Điền dạng của call. You should ___ before noon if you need to change it.|call|Sau should, dùng động từ nguyên mẫu.
rewrite|Đổi lời khuyên sang phủ định với shouldn’t. You should come without an appointment.|You shouldn't come without an appointment.~You should not come without an appointment.|Đặt not ngay sau should để phủ định lời khuyên.
reorder|Sắp xếp câu hỏi. come / could / in the morning / I / instead / ?|Could I come in the morning instead?|Đưa could lên đầu, followed by I và come nguyên mẫu.
context|Chọn câu nhắc người nghe đừng bỏ qua tin xác nhận.|You shouldn’t ignore the confirmation text.|Shouldn’t + nguyên mẫu là lời khuyên tránh một hành động.|You don’t should ignore the confirmation text.~Không thêm don’t trước modal should.|You shouldn’t to ignore the confirmation text.~Sau shouldn’t, không có to.
`);

addSet('A2', 'words', 'kitchen-amounts', 'Some, any và đơn vị đo', 'A recipe needs milk, two eggs, and half a cup of flour. There are eggs in the fridge, but the flour bag is empty.', `
context|Chọn câu nhận xét đúng về túi bột rỗng. Dùng any.|There isn’t any flour left.|Any thường đi trong câu phủ định, flour không đếm được và dùng isn’t.|There aren’t any flour left.~Flour không phải số nhiều.|There isn’t any flours left.~Flour mang nghĩa bột mì ở đây và không cần thêm -s.
fill|Dùng some hoặc any. Mời người nghe uống sữa. Would you like ___ milk?|some|Some thường dùng trong lời mời mong người nghe đồng ý.
reorder|Sắp xếp câu hỏi số trứng. how / eggs / many / we / do / need / ?|How many eggs do we need?|Dùng how many + danh từ số nhiều rồi trợ động từ do.
edit|Sửa đơn vị đo. Add half cup of flour.|Add half a cup of flour.|Cụm chỉ nửa cốc là half a cup.
passage|Dùng some hoặc any để hỏi trung tính, không giả định đã có sẵn. Do we have ___ milk for the batter?|any|Any dùng trong câu hỏi trung tính về việc có hay không.
`);

addSet('A2', 'clauses', 'borrowed-laptop', 'Mệnh đề quan hệ cơ bản', 'A library lends laptops. The librarian who runs the program repairs damaged chargers. Your laptop has a blue sticker.', `
context|Chọn từ nối để bổ nghĩa cho a program. It’s a program ___ helps new students borrow equipment.|that|That có thể chỉ một vật hoặc một chương trình trong mệnh đề xác định.|where~Where chỉ nơi chốn, không làm chủ ngữ của helps ở đây.|whose~Whose cần danh từ theo sau để chỉ sở hữu.
fill|Dùng who, where hoặc whose. The person ___ lent me a laptop is at the desk.|who|Who làm chủ ngữ chỉ người trong mệnh đề quan hệ.
rewrite|Nối thành một câu dùng that. I borrowed a laptop. The laptop has a blue sticker.|I borrowed a laptop that has a blue sticker.|That thay cho a laptop và là chủ ngữ của has.
edit|Sửa từ nối bằng where. This is the desk who you can return your laptop.|This is the desk where you can return your laptop.|Where dẫn mệnh đề cho biết nơi có thể trả máy.
reorder|Sắp xếp thành câu. fixed my charger / the librarian / who / is over there / .|The librarian who fixed my charger is over there.|Who fixed my charger giải thích đang nói đến thủ thư nào.
`);

addSet('A2', 'verbs', 'routine-change', 'Used to và thói quen đã thay đổi', 'Jun went to school by bike when he was younger. He doesn’t do that anymore. His sister didn’t like the bus then, but she takes it now.', `
rewrite|Dùng used to để nói thói quen cũ. Jun rode his bike to school.|Jun used to ride his bike to school.|Used to + nguyên mẫu diễn tả thói quen trước đây.
context|Chọn câu hỏi chuẩn trong văn viết.|Did you use to cycle to school?|Did mang dấu hiệu quá khứ nên dùng use to sau chủ ngữ.|Did you used to cycle to school?~Trong văn viết chuẩn, dùng use sau did.|Did you use to cycling to school?~Sau used to chỉ thói quen, dùng nguyên mẫu cycle.
edit|Sửa used trong câu với didn’t. His sister didn’t used to like the bus.|His sister didn't use to like the bus.|Sau didn’t viết use to trong cách dùng chuẩn.
fill|Dùng cụm used to và have. We ___ more space in the old house.|used to have|Used to cũng có thể chỉ trạng thái trước đây.
context|Chọn cấu trúc bị mất trong câu nêu một thói quen vẫn tiếp diễn mỗi ngày. Now he ___ the train every morning.|takes|Takes hiện tại đơn diễn tả thói quen đang có.|used to take~Used to nói thói quen trước đây, không khớp với now.|taking~Taking đứng một mình không tạo động từ chính hữu hạn.
`);

addSet('A2', 'dialogue', 'wrong-address', 'Nhờ nhắc và xác nhận thông tin', 'A delivery driver is trying to confirm an address. The connection is poor, and the caller has just said “fifteen,” which sounded like “fifty.”', `
reorder|Sắp xếp lời nhờ. repeat / you / that / could / please / ?|Could you repeat that please?~Could you please repeat that?|Dùng could you trước repeat. Please có thể đứng cuối hoặc trước động từ chính.
context|Chọn câu hỏi đúng để xác nhận điều vừa nghe.|Did you say fifteen or fifty?|Did + chủ ngữ + say dùng để hỏi lời vừa nói.|Did you said fifteen or fifty?~Sau did, dùng say nguyên mẫu.|Were you say fifteen or fifty?~Were không đi với say nguyên mẫu trong câu này.
fill|Dùng one hoặc ones thay danh từ street số ít. Which ___ should I turn onto?|one|One thay cho một danh từ đếm được số ít đã biết.
rewrite|Đổi câu chỉ dẫn thành lời nhờ với Can you. Spell the street name for me.|Can you spell the street name for me?|Can you + spell là lời nhờ thông dụng.
edit|Sửa trật tự câu hỏi trực tiếp. Where I should leave the package?|Where should I leave the package?|Đưa should lên trước I sau từ hỏi where.
`);

addSet('B1', 'verbs', 'application-files', 'Hiện tại hoàn thành, kết quả và thời điểm đã qua', 'A candidate sent a résumé on Monday. They still haven’t uploaded their portfolio. A recruiter will check the application again this afternoon.', `
context|Chọn câu hợp nhất khi nhấn mạnh tệp chưa có trên hệ thống lúc này.|I haven’t uploaded the portfolio yet.|Hiện tại hoàn thành với yet nhấn mạnh việc chưa xong tới hiện tại.|I haven’t upload the portfolio yet.~Sau haven’t dùng quá khứ phân từ uploaded.|I haven’t uploading the portfolio yet.~Hiện tại hoàn thành đơn không dùng uploading ở đây.
conjugate|Dùng send ở quá khứ đơn. I ___ my résumé on Monday.|sent|Mốc on Monday nói về thời điểm đã qua. Send đổi thành sent.
rewrite|Thêm already và đổi sang hiện tại hoàn thành. I sent my résumé.|I've already sent my résumé.~I have already sent my résumé.~I've sent my résumé already.~I have sent my résumé already.|Already hợp với việc đã xong sớm hơn dự đoán. Dạng phân từ của send là sent.
edit|Sửa về quá khứ đơn để đi với last night. I’ve checked the application last night.|I checked the application last night.|Mốc thời gian đã kết thúc thường đi với quá khứ đơn.
fill|Dùng since hoặc for. We’ve been waiting for the portfolio ___ Monday.|since|Since dẫn mốc bắt đầu, không phải khoảng thời gian.
`);

addSet('B1', 'clauses', 'booking-agent', 'Mệnh đề thời gian chỉ tương lai', 'Jin can book the venue only after finding out how many people are coming. His colleague offers to send the final number tonight.', `
conjugate|Dùng know ở hiện tại đơn để chỉ mốc tương lai. I’ll book the room as soon as I ___ the number.|know|Sau as soon as trong mệnh đề thời gian, dùng hiện tại đơn với nghĩa tương lai.
context|Chọn cách thông báo đúng về lần gọi tiếp theo.|I’ll call you when I get the number.|When dẫn mệnh đề thời gian, dùng get để chỉ mốc tương lai.|I’ll call you when I will get the number.~Mệnh đề thời gian sau when không dùng will trong cấu trúc này.|I’ll call you when I getting the number.~Thiếu trợ động từ và sai cấu trúc.
rewrite|Chuyển phần nói về thời gian lên đầu câu. I’ll send the details after I get home.|After I get home, I'll send the details.~After I get home, I will send the details.|After I get home đứng đầu và thường có dấu phẩy trước mệnh đề chính.
edit|Sửa will arrive. Please text me before you will arrive.|Please text me before you arrive.|Dùng hiện tại đơn trong mệnh đề thời gian.
fill|Dùng until hoặc while. I can’t book anything ___ I know how many guests are coming.|until|Until nói đợi đến một mốc trước khi có thể bắt đầu việc khác.
`);

addSet('B1', 'verbs', 'incident-report', 'Bị động khi người thực hiện chưa rõ', 'A package was found at a side door. The label was damaged, so nobody knows who delivered it. The front desk will keep it until someone comes to collect it.', `
rewrite|Đổi sang bị động, bỏ người thực hiện. Someone found a package at the side door.|A package was found at the side door.|Đưa a package làm chủ ngữ. Quá khứ bị động dùng was found.
conjugate|Dùng damage cho đúng dạng bị động. The label was ___.|damaged|Bị động dùng be + quá khứ phân từ.
edit|Sửa về quá khứ bị động. The package was keep behind the desk until Tuesday.|The package was kept behind the desk until Tuesday.|Kept là quá khứ phân từ của keep.
context|Chọn lời thông báo bị động về việc sắp làm.|The front desk will be notified.|Will be + quá khứ phân từ là tương lai bị động.|The front desk will notified.~Thiếu be giữa will và notified.|The front desk will be notify.~Notify phải ở dạng quá khứ phân từ.
rewrite|Đổi sang bị động giữ nghĩa đã hoàn thành. They’ve repaired the scanner.|The scanner has been repaired.~The scanner's been repaired.|Bị động hiện tại hoàn thành dùng has been với chủ ngữ số ít.
`);

addSet('B1', 'dialogue', 'train-time', 'Câu hỏi gián tiếp tại quầy thông tin', 'A guest wants to find the platform and know if there will be food on the overnight train. The clerk is speaking with another customer.', `
rewrite|Viết lại câu hỏi bắt đầu Could you tell me. Which platform does the train leave from?|Could you tell me which platform the train leaves from?|Mệnh đề gián tiếp dùng chủ ngữ trước động từ. Leaves thay cho does … leave.
fill|Điền một từ nối. Do you know ___ the train has a dining car?|if~whether|If và whether đều có thể dẫn câu hỏi gián tiếp có hoặc không.
context|Chọn câu gián tiếp đúng về thời lượng.|Could you tell me how long the trip takes?|How long giữ đầu mệnh đề. Sau đó dùng the trip takes.|Could you tell me how long does the trip take?~Đảo does là cách hỏi trực tiếp.|Could you tell me how long the trip take?~The trip số ít cần takes.
edit|Sửa mệnh đề sau where. I wonder where is the ticket office.|I wonder where the ticket office is.|Sau where trong mệnh đề hỏi gián tiếp, đưa chủ ngữ lên trước is.
reorder|Sắp xếp câu hỏi. do / the train / you / when / know / leaves / ?|Do you know when the train leaves?|Do you know tạo câu hỏi chính. Vế after when giữ trật tự the train leaves.
`);

addSet('B1', 'words', 'queue-problem', 'Quá nhiều, quá ít và đủ', 'There are only four volunteers for a long queue. A larger room has space for everyone, but the entrance is too narrow for the equipment cart.', `
context|Chọn câu nói ít tình nguyện viên hơn mức cần thiết.|There are too few volunteers.|Too few chỉ số lượng không đủ với danh từ số nhiều đếm được.|There are too little volunteers.~Too little dùng với danh từ không đếm được.|There are very little volunteers.~Little ở đây không diễn tả đúng số lượng volunteers.
rewrite|Viết lại với enough. The entrance is too narrow for the cart.|The entrance isn't wide enough for the cart.~The entrance is not wide enough for the cart.|Enough đứng sau wide. Phủ định wide enough tương đương too narrow.
fill|Điền too much hoặc too many. There’s ___ noise for us to hear the speaker.|too much|Noise ở dạng không đếm được, nên dùng too much.
edit|Sửa trật tự từ. This space is enough large for thirty people.|This space is large enough for thirty people.|Enough đứng sau tính từ large.
context|Chọn câu ghi rõ vẫn còn một ít thời gian để giúp.|We still have a little time.|A little nhấn mạnh vẫn còn một ít thứ không đếm được.|We still have a few time.~A few dùng với danh từ số nhiều đếm được.|We still have many time.~Many không đi với time ở nghĩa thời gian.
`);

addSet('B1', 'modals', 'warehouse-delay', 'Suy đoán hiện tại và lời khuyên', 'A delivery truck is late. The road is closed for repairs, and the driver isn’t answering the phone. You know which route they usually take.', `
context|Chọn câu suy đoán có khả năng, nhưng không chắc.|The driver might be taking a detour.|Might diễn tả phỏng đoán có thể xảy ra.|The driver must be taking a detour.~Must thể hiện suy đoán chắc hơn mức yêu cầu.|The driver can’t be taking a detour.~Can’t bác bỏ khả năng đó.
fill|Dùng must hoặc might. Nói suy luận gần như chắc chắn. The lights are on and I can hear voices. Someone ___ be inside.|must|Có nhiều dấu hiệu trực tiếp nên must diễn tả mức tin tưởng cao.
rewrite|Dùng should để khuyên đồng nghiệp. It’s a good idea to call the warehouse.|You should call the warehouse.|Should + nguyên mẫu diễn tả lời khuyên.
edit|Sửa cấu trúc. The truck might to be stuck in traffic.|The truck might be stuck in traffic.|Không dùng to giữa might và be.
context|Chọn câu bác bỏ việc tài xế đang ở văn phòng vì bạn vừa thấy họ lái xe đi.|They can’t be in the office.|Can’t diễn tả kết luận rằng điều đó không thể đúng.|They might be in the office.~Might chỉ còn khả năng có thể.|They mustn’t be in the office.~Mustn’t thường chỉ điều bị cấm, không phải bác bỏ suy luận.
`);

addSet('B1', 'verbs', 'study-group', 'Danh động từ và động từ nguyên mẫu', 'A study group plans to meet later this week. Two members enjoy working in the library. They agreed to share notes after each meeting.', `
conjugate|Điền dạng của work. I enjoy ___ in the library.|working|Sau enjoy dùng V-ing.
context|Chọn câu nói về thỏa thuận.|We agreed to share notes.|Agree đi với to + động từ nguyên mẫu.|We agreed sharing notes.~Dùng to share sau agreed khi nói thỏa thuận làm việc gì.|We agreed share notes.~Thiếu to sau agreed.
edit|Sửa dạng của meet. They decided meeting after class.|They decided to meet after class.|Decide đi với to-infinitive.
fill|Dùng dạng của take. She suggested ___ a short break.|taking|Suggest có thể đi với V-ing để đề xuất một hành động.
rewrite|Đổi câu đừng dùng infinitive sau avoid. Please avoid to talk during the recording.|Please avoid talking during the recording.|Sau avoid dùng V-ing. Giữ please để lời nhắc lịch sự.
`);

addSet('B1', 'clauses', 'volunteer-guide', 'Ai, vật gì và nơi nào trong mệnh đề quan hệ', 'Volunteers run a repair café in an old school. The woman who checks in visitors has worked there for years. The event is in a hall where classes used to take place.', `
rewrite|Nối hai câu bằng who. I met a volunteer. She runs the tool desk.|I met a volunteer who runs the tool desk.|Who thay she và chỉ người đã nêu ở mệnh đề chính.
fill|Điền where hoặc who. That’s the hall ___ the repair event takes place.|where|Where diễn tả mối quan hệ với một nơi chốn.
edit|Bỏ từ thừa. This is the toolkit that we borrowed it.|This is the toolkit that we borrowed.|That đã đại diện cho toolkit ở vị trí tân ngữ của borrowed.
context|Chọn câu với sở hữu trong mệnh đề quan hệ.|We met a student whose bike had a broken chain.|Whose + danh từ diễn tả sở hữu.|We met a student who bike had a broken chain.~Who không đứng trước bike ở cụm sở hữu.|We met a student where bike had a broken chain.~Where không chỉ quan hệ sở hữu.
reorder|Sắp xếp câu. the woman / who / checked us in / knows the schedule / .|The woman who checked us in knows the schedule.|Who checked us in bổ nghĩa cho the woman, chủ ngữ của knows.
`);

addSet('B1', 'modals', 'borrow-cameras', 'Điều kiện có khả năng xảy ra', 'The media club lends cameras to students. You can take a kit home if you sign the loan sheet. The office closes at four.', `
context|Chọn câu nói điều có khả năng xảy ra hôm nay.|If you sign the form, you’ll get a camera kit.|Mệnh đề điều kiện dùng hiện tại đơn. Will diễn tả kết quả có thể xảy ra.|If you signed the form, you would get a camera kit.~Câu này nêu giả định xa hơn, không khớp với quy định hôm nay.|If you will sign the form, you’ll get a camera kit.~Trong câu điều kiện thông thường, dấu hiệu tương lai nằm ở mệnh đề kết quả.
rewrite|Dùng unless giữ nguyên nghĩa. If you don’t get here before four, you can’t borrow a kit.|Unless you get here before four, you can't borrow a kit.~Unless you get here before four, you cannot borrow a kit.|Unless tương đương if … not ở đây. Không lặp don’t sau unless.
conjugate|Dùng break ở hiện tại đơn. What should I do if the tripod ___?|breaks|Mệnh đề if hiện tại đơn. The tripod số ít nên dùng breaks.
edit|Sửa lại với hiện tại đơn sau if. If the gate will be locked, call the office.|If the gate is locked, call the office.|Dùng is locked trong vế điều kiện. Vế kết quả có thể là lời chỉ dẫn.
fill|Điền một liên từ chỉ điều kiện. You can keep the bag overnight ___ you leave a phone number.|if|If nối điều kiện cần làm với quyền giữ túi qua đêm.
`);

addSet('B1', 'dialogue', 'roommate-boundaries', 'Would you mind và lời xin phép', 'You and your roommate are both working from home. They’re on a call. You need to retrieve a charger from the room.', `
conjugate|Dùng close đúng dạng trong lời nhờ. Would you mind ___ the door after your call?|closing|Would you mind + V-ing nhờ người nghe làm một việc.
context|Chọn câu xin phép để chính bạn bước vào phòng.|Would you mind if I came in for a moment?|Would you mind if I + quá khứ đơn dùng để xin phép một cách lịch sự.|Would you mind me to come in for a moment?~Mind không nhận cấu trúc me to come.|Would you mind if I coming in for a moment?~Sau if I cần động từ hữu hạn came.
rewrite|Giữ nghĩa lời nhờ với Would you mind. Could you lower the volume?|Would you mind lowering the volume?|Sau Would you mind, đổi lower thành lowering.
edit|Sửa cấu trúc lời nhờ đừng di chuyển đồ. Would you mind not to move my notes?|Would you mind not moving my notes?|Trong mẫu này, đặt not trước V-ing.
context|Chọn câu đáp thể hiện bạn vui lòng làm theo: “Would you mind closing the door?”|Not at all. I’ll close it now.|Not at all nghĩa là bạn không phiền và đồng ý làm.|Yes, I’d mind. I’ll leave it open.~Câu này nói bạn phiền và từ chối yêu cầu.|I don't close it yesterday.~Quá khứ yesterday không khớp với lời nhờ hiện tại, và don’t không đi với yesterday.
`);

addSet('B1', 'words', 'after-school-coaching', 'Tính từ đuôi -ed và -ing', 'An after-school robotics club has tried a new project. The students were excited to see the robot move. They found the instructions confusing at first.', `
context|Chọn câu mô tả cảm xúc của học sinh.|The students were excited about the project.|Excited mô tả người cảm thấy hào hứng.|The students were exciting about the project.~Exciting mô tả điều gây hào hứng, không phù hợp với about the project.|The students were excites about the project.~Excites là động từ chia ngôi, không làm tính từ ở đây.
fill|Dùng confusing hoặc confused. The instructions were hard to follow. They were ___.|confusing|Confusing mô tả thứ gây khó hiểu. Chủ ngữ là instructions.
edit|Sửa tính từ để nói cảm xúc người đọc. I was boring because I had nothing to do.|I was bored because I had nothing to do.|Bored nói mình cảm thấy buồn chán. Boring nói ai đó hoặc điều gì làm người khác chán.
rewrite|Dùng interesting làm tính từ bổ nghĩa cho a talk. The talk made me interested.|It was an interesting talk.~It was a very interesting talk.|Interesting mô tả bài nói tạo hứng thú. An đi trước âm đầu nguyên âm.
fill|Chọn tired hoặc tiring. Holding the heavy tool for an hour was ___.|tiring|Tiring mô tả việc khiến người làm mệt.
`);

addSet('B1', 'clauses', 'rain-check', 'Tương phản và kết quả trong tin nhắn', 'A walking group got soaked on a trial walk. One member suggests moving the event indoors. Another says the outdoor route is still possible after the storm passes.', `
context|Chọn cách dùng despite đúng.|Despite the rain, we finished the walk.|Despite đứng trước cụm danh từ the rain.|Despite it rained, we finished the walk.~Despite không trực tiếp nhận mệnh đề it rained ở đây.|Despite of the rain, we finished the walk.~Không dùng of sau despite.
rewrite|Nối bằng although. The route was muddy. Everyone got back safely.|Although the route was muddy, everyone got back safely.|Although dẫn vế tương phản có chủ ngữ và động từ.
fill|Dùng however hoặc because. The hall is warm. ___, it’s too small for fifty people.|However|However dẫn nhận xét tương phản với thuận lợi ở câu trước.
edit|Sửa despite bằng cách thêm the fact that. Despite it rained hard, we kept going.|Despite the fact that it rained hard, we kept going.|Despite the fact that cho phép theo sau bằng mệnh đề hoàn chỉnh.
reorder|Dùng thứ tự đã cho để viết câu với so. downpour / there was a / so / the path got slippery / .|There was a downpour, so the path got slippery.|So dẫn hệ quả sau phần nêu nguyên nhân.
`);

addSet('B1', 'dialogue', 'missed-orientation', 'Lời tường thuật sau buổi hướng dẫn', 'The coordinator told interns to bring a photo ID. One intern who missed the talk asks what was said.', `
rewrite|Tường thuật lời dặn với told us. “Bring a photo ID.”|The coordinator told us to bring a photo ID.~The coordinator told us to bring photo ID.|Dùng tell + người nhận + to + động từ chính.
context|Chọn câu tường thuật lời yêu cầu đừng đến trễ.|She asked us not to be late.|Ask + người nhận + not to be là lời nhờ phủ định.|She asked us don’t be late.~Don’t be late là lời nói trực tiếp, không theo sau asked us theo cấu trúc này.|She asked us not being late.~Sau asked us, dùng not to be.
fill|Dùng ask ở quá khứ đơn. She ___ whether we had filled out the form.|asked|Asked là động từ tường thuật ở quá khứ.
edit|Đổi say thành tell đúng dạng. She said us to wait outside.|She told us to wait outside.|Tell nhận tân ngữ us trực tiếp. Say không dùng said us to trong cấu trúc này.
rewrite|Dùng reminded us để tường thuật “Don’t forget to sign in.”|She reminded us to sign in.~The coordinator reminded us to sign in.|Remind + us + to + sign in diễn tả nhắc người nghe làm việc gì.
`);

addSet('B2', 'verbs', 'canceled-launch', 'Quá khứ hoàn thành và thứ tự sự kiện', 'At 8 a.m. on launch day, a team discovered an error in the pricing page. Three customers had already placed orders. The team paused the launch, checked the records and contacted the affected customers.', `
conjugate|Dùng place ở quá khứ hoàn thành. By eight, three customers ___ orders.|had placed|Dùng had placed cho việc đã xảy ra trước mốc eight ở quá khứ.
context|Chọn câu phân biệt rõ việc gửi thư diễn ra trước khi họp.|By the time we met, she had emailed the customers.|Had emailed làm rõ việc gửi thư diễn ra trước lúc gặp.|By the time we met, she has emailed the customers.~Has emailed lấy hiện tại làm mốc sai với met.|By the time we met, she had email the customers.~Sau had cần quá khứ phân từ emailed.
rewrite|Đưa vế mở đầu lên trước, dùng quá khứ hoàn thành cho discover. We paused the launch. Before that, we discovered a pricing error.|We had discovered a pricing error before we paused the launch.~We'd discovered a pricing error before we paused the launch.|Had discovered đánh dấu hành động có trước paused.
fill|Dùng dạng phủ định của log in ở quá khứ hoàn thành. He couldn’t check the queue because he ___ yet.|hadn't logged in~had not logged in|Hadn’t logged in nêu yếu tố có trước thời điểm không kiểm tra được.
edit|Sửa quá khứ phân từ. They had wrote two drafts before sending a reply.|They had written two drafts before sending a reply.|Quá khứ phân từ của write là written, không phải wrote.
`);

addSet('B2', 'verbs', 'restoration-project', 'Dạng tiếp diễn hoàn thành', 'A theater reopened in March. Before that, volunteers had been restoring the interior for five months. A leaky roof still needs work.', `
conjugate|Dùng restore ở quá khứ hoàn thành tiếp diễn. By opening night, volunteers ___ the interior for five months.|had been restoring|Had been restoring tập trung vào quá trình tới đêm mở cửa trong quá khứ.
context|Chọn câu nhấn mạnh quá trình vẫn kéo dài tới hiện tại.|They’ve been fixing the roof since April.|Hiện tại hoàn thành tiếp diễn với since April nêu quá trình tiếp diễn.|They fixed the roof since April.~Quá khứ đơn không diễn đạt quãng thời gian đến hiện tại ở đây.|They have fixing the roof since April.~Thiếu been sau have.
rewrite|Đổi sang hiện tại hoàn thành tiếp diễn, giữ nguyên chủ ngữ. Clara started painting the posters at noon and hasn’t stopped.|Clara has been painting the posters since noon.~Clara's been painting the posters since noon.|Has been painting nói việc bắt đầu trước hiện tại vẫn diễn ra. Since noon là mốc bắt đầu.
edit|Sửa for bằng since. We’ve been using temporary seats for January.|We've been using temporary seats since January.|January là mốc bắt đầu, cần since.
fill|Dùng live ở tương lai hoàn thành tiếp diễn. By May, they ___ above the theater for two years.|will have been living~'ll have been living|Will have been living nhìn lại một quá trình tại mốc tương lai.
`);

addSet('B2', 'modals', 'misread-train', 'Suy đoán và đánh giá việc đã qua', 'Jo is not on the platform. Her bike is still at the office. She told a coworker she might take an earlier train if she finished on time.', `
context|Chọn cách nói bạn đang cân nhắc một khả năng quá khứ.|She might have taken an earlier train.|Might have + quá khứ phân từ nêu khả năng đã xảy ra.|She must have taken an earlier train.~Must have mang độ chắc chắn cao hơn bạn muốn diễn đạt.|She might has taken an earlier train.~Sau might dùng have nguyên mẫu.
rewrite|Diễn đạt một lời tiếc về hành động không làm với should. I wish I’d checked the timetable first.|I should have checked the timetable first.|Should have checked diễn tả điều lẽ ra nên làm.
conjugate|Dùng dạng của lose. She can’t have ___ her ticket. It’s in her hand.|lost|Can’t have + lost bác bỏ khả năng chiếc vé đã bị làm mất.
edit|Sửa sai một từ. He might went to the wrong platform.|He might have gone to the wrong platform.|Phỏng đoán quá khứ dùng might have + quá khứ phân từ gone.
context|Chọn câu nói mình đã mua vé dù không cần thiết.|I needn’t have bought another ticket.|Needn’t have bought nói hành động đã xảy ra nhưng thừa.|I didn’t need to buy another ticket.~Câu này nói không cần mua, không tự nó khẳng định đã mua.|I mustn’t have bought another ticket.~Dạng này không mang nghĩa đã làm một việc không cần.
`);

addSet('B2', 'modals', 'portfolio-regret', 'Điều kiện loại 3 và điều kiện hỗn hợp', 'A designer missed the application deadline. An earlier upload would have gone through before the internet failed. The designer now has to wait another year.', `
rewrite|Dùng điều kiện loại 3. I didn’t upload the file earlier, so I missed the deadline.|If I had uploaded the file earlier, I wouldn't have missed the deadline.~If I'd uploaded the file earlier, I wouldn't have missed the deadline.~If I had uploaded the file earlier, I would not have missed the deadline.|If + had uploaded giả định khác quá khứ. Wouldn’t have missed là kết quả giả định quá khứ.
context|Chọn câu nối giả định quá khứ với ảnh hưởng hiện tại.|If I’d applied on time, I’d still be in the running.|If I’d applied dùng quá khứ hoàn thành. I’d still be mô tả tình trạng hiện nay.|If I apply on time, I’d still be in the running.~Thì hiện tại không khớp với hạn đã qua.|If I had applied on time, I had still been in the running.~Vế kết quả giả định hiện tại cần would be.
conjugate|Dùng fail ở quá khứ hoàn thành phủ định. If the internet ___, the upload would have finished.|hadn't failed~had not failed|Dùng had not failed cho sự việc trái với quá khứ thực tế.
edit|Bỏ sai trong mệnh đề if. If we would have known about the deadline, we would have applied.|If we had known about the deadline, we would have applied.~If we'd known about the deadline, we would have applied.|Had known thuộc mệnh đề if. Would have applied thuộc vế kết quả.
fill|Dùng be ở hiện tại giả định. If she’d accepted that offer, she ___ in Boston now.|would be~'d be|Mệnh đề kết quả nói tình hình hiện tại, nên dùng would be.
`);

addSet('B2', 'clauses', 'inspection-memo', 'Mệnh đề quan hệ xác định và bổ sung', 'An inspector visited two buildings. The office that had new windows passed. The store, which was recently renovated, needs another inspection.', `
context|Chọn câu bổ sung thông tin cho cửa hàng đã xác định.|The store, which was recently renovated, needs another inspection.|Dùng dấu phẩy và which để bổ sung thông tin riêng.|The store, that was recently renovated, needs another inspection.~Không dùng that ở mệnh đề quan hệ bổ sung sau dấu phẩy.|The store which was recently renovated needs another inspection.~Không có dấu phẩy thì mệnh đề có thể chọn ra một cửa hàng trong số nhiều cửa hàng.
rewrite|Nối bằng which, bổ sung bình luận về cả nhận xét trước. The steps were too high. This made access difficult.|The steps were too high, which made access difficult.|Which dẫn bình luận về toàn bộ sự việc trước.
fill|Dùng whose, which hoặc whom. The owner, ___ office was near the stairs, showed us the damage.|whose|Whose chỉ quan hệ sở hữu giữa owner và office.
edit|Bỏ đại từ bị lặp. The window, which it faces the alley, needs a stronger lock.|The window, which faces the alley, needs a stronger lock.|Which đã làm chủ ngữ cho faces nên không thêm it.
rewrite|Nối với nơi chốn dùng where. We walked to the back room. The tools are kept there.|We walked to the back room where the tools are kept.~We walked to the back room, where the tools are kept.|Where thay cho there. Việc dùng dấu phẩy phụ thuộc việc phòng đã được xác định trước chưa.
`);

addSet('B2', 'clauses', 'neighborhood-plan', 'Danh hóa và quan hệ nguyên nhân trong văn bản', 'Residents opposed a road widening because they feared more traffic. At a public meeting, the planning office recognized their opposition and promised a review.', `
rewrite|Thay because bằng because of. Residents opposed the plan because traffic was heavy.|Residents opposed the plan because of heavy traffic.~Residents opposed the plan because of the heavy traffic.|Because of đứng trước cụm danh từ, ở đây là heavy traffic.
context|Chọn câu diễn đạt hệ quả trong báo cáo.|The plan was delayed as a result of local opposition.|As a result of dẫn cụm danh từ làm nguyên nhân.|The plan was delayed as result local opposition.~Thiếu a và of trong cụm cố định.|The plan was delayed because local opposition.~Because phải dẫn một mệnh đề hoặc cần of trước danh từ.
fill|Dùng danh từ của oppose. The ______ to the plan surprised the council.|opposition|Opposition là danh từ và thường đi với to khi chỉ đối tượng bị phản đối.
edit|Sửa because of trước một mệnh đề. They moved the meeting because of the room was too small.|They moved the meeting because the room was too small.|Dùng because trước mệnh đề có chủ ngữ the room và động từ was.
reorder|Sắp xếp câu. their concerns / the council / about road safety / acknowledged / .|The council acknowledged their concerns about road safety.|Their concerns là tân ngữ của acknowledged. About road safety bổ nghĩa cho concerns.
`);

addSet('B2', 'dialogue', 'supplier-clarification', 'Tường thuật câu hỏi và đổi mốc thời gian', 'On Monday, a supplier asked whether Patrice had received an email the day before. Another colleague, who wasn’t there, needs a recap on Wednesday.', `
rewrite|Tường thuật và lùi thì. “Did you get my email yesterday?” Dùng the supplier, me, their email, và the day before.|The supplier asked me if I had gotten their email the day before.~The supplier asked me whether I had gotten their email the day before.~The supplier asked me if I had got their email the day before.~The supplier asked me whether I had got their email the day before.|If hoặc whether dẫn câu hỏi. Yesterday đổi thành the day before. Gotten phổ biến trong tiếng Anh Mỹ, got cũng hợp lệ.
context|Chọn cách kể lại câu hỏi “Will the item be ready tomorrow?” khi mốc ngày đã đổi.|She wanted to know whether the item would be ready the following day.|Would lùi từ will. The following day thay cho tomorrow.|She wanted to know whether would the item be ready the following day.~Mệnh đề gián tiếp dùng chủ ngữ trước would.|She wanted to know that the item would be ready the following day.~That không dẫn câu hỏi có hoặc không.
fill|Lùi thì của are working. “How long are you working today?” She asked how long I ___ that day.|was working|Are working đổi thành was working với chủ ngữ I khi tường thuật.
edit|Sửa đảo ngữ còn sót. They asked where had we stored the package.|They asked where we had stored the package.|Mệnh đề gián tiếp có we trước had.
rewrite|Tường thuật câu hỏi “Which boxes can I open?” với he asked và lùi can.|He asked which boxes he could open.|Which boxes giữ đầu mệnh đề hỏi. He đứng trước could.
`);

addSet('B2', 'dialogue', 'service-review', 'Thì và cấu trúc lời đề xuất', 'At a service review meeting, two people suggest a shorter intake form. The chair asks the team to test the change without altering the privacy consent.', `
context|Chọn cách đề xuất tự nhiên trong cuộc họp.|We suggest cutting those two questions.|Suggest + V-ing nêu đề xuất.|We suggest to cut those two questions.~Suggest không đi trực tiếp với to-infinitive ở mẫu này.|We suggest cut those two questions.~Thiếu V-ing hoặc mệnh đề that với chủ ngữ.
rewrite|Dùng suggested that, giữ động từ nguyên mẫu theo cách dùng trang trọng. “The team should test a shorter form.”|The chair suggested that the team test a shorter form.|Sau suggested that, test có thể để dạng nguyên mẫu trong cách nói trang trọng, đặc biệt trong tiếng Anh Mỹ.
edit|Sửa recommend và phần sau, dùng V-ing. They recommend us to keep the consent step.|They recommend keeping the consent step.|Recommend có thể đi trực tiếp với V-ing. Cụm us to keep không phải mẫu cần dùng.
fill|Dùng dạng phủ định của change sau ask. She asked us ___ the consent text.|not to change~to not change|Not to change là dạng chuẩn thường dùng. To not change cũng có thể gặp và hiểu được.
context|Chọn câu nhắc lại đề xuất, thay vì báo điều đã xảy ra.|The director proposed that we pause the rollout.|Propose that có thể dẫn điều đề xuất, với pause ở dạng nguyên mẫu.|The director claimed that we paused the rollout.~Claimed trình bày một khẳng định về điều đã làm.|The director said that we had paused the rollout.~Đây là tường thuật việc đã xong, không nêu đề xuất.
`);

addSet('C1', 'clauses', 'research-reversal', 'Đảo ngữ sau trạng từ phủ định', 'A research team repeated a trial after identifying a faulty sensor. The early data had never been subjected to the same independent checks.', `
rewrite|Đưa never lên đầu. The early data had never been checked by an independent team.|Never had the early data been checked by an independent team.|Never đứng đầu kéo theo had trước chủ ngữ.
context|Chọn câu đảo ngữ chuẩn.|Under no circumstances should anyone publish the raw data.|Cụm phủ định ở đầu đặt should trước chủ ngữ anyone.|Under no circumstances anyone should publish the raw data.~Thiếu đảo trợ động từ và chủ ngữ.|Under no circumstances should anyone to publish the raw data.~Sau should dùng publish nguyên mẫu.
reorder|Sắp xếp câu. had / the measurement / hardly / begun / when / the alarm went off / .|Hardly had the measurement begun when the alarm went off.|Hardly had … when nhấn mạnh hai việc xảy ra liên tiếp.
edit|Sửa trật tự mệnh đề sau only after. Only after the sensor was replaced the results improved.|Only after the sensor was replaced did the results improve.|Đảo did trước chủ ngữ trong mệnh đề chính. Câu không đảo was trong vế after.
fill|Dùng saw ở dạng sau did. Rarely did outside observers ___ the whole process.|see|Did đã đánh dấu quá khứ, nên dùng see nguyên mẫu.
`);

addSet('C1', 'clauses', 'lecture-emphasis', 'Câu chẻ và trọng tâm thông tin', 'The community arts committee keeps blaming the cost of an event. A member points out that the main issue was scheduling, while the treasurer emphasizes the need for a backup venue.', `
rewrite|Nhấn mạnh the schedule bằng It was … that. The schedule caused the confusion.|It was the schedule that caused the confusion.~It was the schedule which caused the confusion.|It was + phần nhấn mạnh + that/which + phần còn lại làm rõ yếu tố gây nhầm lẫn.
context|Chọn câu chẻ với what nhấn mạnh điều đang thiếu.|What we lack is a backup venue.|Mệnh đề what we lack làm chủ ngữ. Nội dung sau is là trọng tâm mới.|What do we lack is a backup venue.~Mệnh đề what làm chủ ngữ không dùng dạng câu hỏi do we lack.|What we lack a backup venue is.~Vị trí của thông tin nhấn mạnh là sau is.
rewrite|Dùng What we need … để nhấn mạnh. We need more time to confirm the list.|What we need is more time to confirm the list.|What we need được bổ nghĩa bởi more time to confirm the list.
edit|Sửa câu chẻ bằng cách bỏ từ thừa. It was the budget that it worried the committee.|It was the budget that worried the committee.|The budget là thành phần gây lo. Không lặp it sau that.
reorder|Sắp xếp. the invitations / it / Mia / was / who / sent / .|It was Mia who sent the invitations.|It was Mia who … nhấn mạnh người gửi là Mia.
`);

addSet('C1', 'verbs', 'formal-minutes', 'Thức giả định và lời yêu cầu trang trọng', 'The board has adopted a rule for protecting interview recordings. The chair recommends that each transcript remain anonymous and that identifying details be removed.', `
conjugate|Dùng dạng nguyên mẫu giả định của remain. The board recommends that the file ___ anonymous.|remain|Mandative subjunctive dùng dạng nguyên mẫu, kể cả với file số ít.
context|Chọn câu có dạng giả định bị động.|They requested that every name be removed.|Be + quá khứ phân từ là dạng bị động của thức giả định.|They requested that every name be remove.~Remove phải là quá khứ phân từ removed.|They requested every name remove.~Thiếu cấu trúc phù hợp và dạng bị động.
rewrite|Dùng insisted that và dạng giả định phủ định. “No one should disclose the schedule.”|The chair insisted that no one disclose the schedule.|No one đã mang nghĩa phủ định. Sau insisted that dùng disclose nguyên mẫu.
edit|Chuyển phần sau that thành phủ định giả định. It is vital that the assistant doesn’t share the contact list.|It is vital that the assistant not share the contact list.~It's vital that the assistant not share the contact list.|Dạng giả định phủ định là not + nguyên mẫu share, không dùng does.
fill|Điền dạng giả định của be. The policy requires that both reviewers ___ present.|be|Dùng be thay vì are trong mẫu này.
`);

addSet('C1', 'clauses', 'energy-briefing', 'Rút gọn mệnh đề phân từ', 'An energy committee is reviewing estimates. A proposal developed by community volunteers includes a simpler lighting schedule. Correspondence received after the deadline was saved for the next meeting.', `
rewrite|Rút gọn mệnh đề bị động. The proposal that was developed by volunteers was approved.|The proposal developed by volunteers was approved.|Bỏ that was và giữ quá khứ phân từ developed.
context|Chọn câu rút gọn không khiến người đọc hiểu sai chủ ngữ.|Having checked the figures, the analyst sent the report.|The analyst vừa kiểm tra vừa gửi, nên mệnh đề Having checked có chủ ngữ ngầm đúng.|Having checked the figures, the report was sent.~Report không phải người kiểm tra số liệu.|Having checked the figures, the meeting ended.~Meeting không thể kiểm tra số liệu.
rewrite|Rút gọn mệnh đề chủ động, giữ chỉ người đang chờ. The people who are waiting outside need a badge.|The people waiting outside need a badge.|Who are waiting có thể rút thành waiting.
edit|Chỉnh dạng phân từ của send. Messages sending after midnight will appear tomorrow.|Messages sent after midnight will appear tomorrow.|Messages được gửi, nên dùng sent, không dùng sending.
fill|Dùng dạng phân từ hoàn thành của review. ___ the objections, the chair added another item to the agenda.|Having reviewed|Having reviewed chỉ việc xem phản đối xong trước khi thêm mục.
`);

addSet('C1', 'modals', 'continuity-plan', 'Điều kiện trang trọng không dùng if', 'An event manager is writing a backup plan. There is a small chance the main room will be unavailable. The team also reviews what would have happened without last year’s backup booking.', `
rewrite|Dùng Should ở đầu. If the main room becomes unavailable, we will move to the annex.|Should the main room become unavailable, we will move to the annex.~Should the main room become unavailable, we'll move to the annex.|Should + chủ ngữ + nguyên mẫu là cách nêu một điều kiện có khả năng xảy ra.
context|Chọn cấu trúc đảo ngữ thay “If we had not booked another room…”|Had we not booked another room, the event would have been canceled.|Đưa had trước chủ ngữ rồi đặt not sau chủ ngữ.|Had not we booked another room, the event would have been canceled.~Not thường đứng sau chủ ngữ trong dạng đảo này.|Did we not booked another room, the event would have been canceled.~Did không thay cho had trong điều kiện trái với quá khứ.
fill|Dùng dạng were to. ___ the supplier to withdraw, we’d change the schedule.|Were|Were + chủ ngữ + to + động từ nêu tình huống giả định xa hơn.
edit|Sửa dạng của notify. Should we notified the speakers, we’ll send them a map. Giữ cấu trúc điều kiện.|Should we notify the speakers, we'll send them a map.~Should we notify the speakers, we will send them a map.|Sau should và chủ ngữ we, dùng nguyên mẫu notify.
rewrite|Đổi vế điều kiện sang Were it not for. If it were not for the grant, we would have to cancel.|Were it not for the grant, we would have to cancel.~Were it not for the grant, we'd have to cancel.|Were it not for diễn tả điều kiện giả định khi một yếu tố hỗ trợ không tồn tại.
`);

addSet('C1', 'dialogue', 'panel-mediation', 'Đặt câu hỏi thận trọng và dẫn lập luận', 'During a panel discussion, one speaker claims that a survey proves the policy is popular. The moderator is unsure whether enough people were surveyed and asks about the way the sample was chosen.', `
context|Chọn câu hỏi gián tiếp lịch sự, đúng vị trí trợ động từ.|Would you mind explaining how the sample was chosen?|Mệnh đề hỏi gián tiếp có the sample trước was và giữ bị động was chosen.|Would you mind explaining how was the sample chosen?~Đây là trật tự của câu hỏi trực tiếp.|Would you mind to explain how the sample was chosen?~Mind nhận explaining, không nhận to explain trong mẫu này.
rewrite|Chuyển “Was the sample representative?” thành câu mở đầu I’m not entirely certain whether.|I'm not entirely certain whether the sample was representative.~I am not entirely certain whether the sample was representative.|Whether nối câu hỏi có hoặc không ở trật tự the sample was.
fill|Dùng mệnh đề tường thuật của “Could they have missed a whole group?” He wondered whether they ___ missed a whole group.|could have|Modal could và perfect have giữ nguyên trong câu tường thuật này.
edit|Sửa phần mệnh đề sau why. I wonder why did nobody check the sample earlier.|I wonder why nobody checked the sample earlier.|Đây là mệnh đề phụ, không cần did để đảo. Chia check thành checked.
reorder|Sắp xếp câu hỏi phản biện lịch sự. you / when / were collected / do / know / the responses / ?|Do you know when the responses were collected?|Do you know tạo câu hỏi chính. Mệnh đề phụ giữ the responses were collected.
`);

addSet('A1', 'verbs', 'pet-note', 'Hiện tại đơn trong ghi chú', 'A neighbor will feed your cat while you are away. The cat eats twice a day and sleeps in a basket behind the sofa.', `
conjugate|Chia eat ở hiện tại đơn. My cat ___ twice a day.|eats|My cat số ít nên động từ thêm -s.
edit|Sửa dạng do. Does your cats eat at noon?|Do your cats eat at noon?|Your cats là chủ ngữ số nhiều, nên dùng Do.
rewrite|Chuyển sang phủ định. The cat drinks milk.|The cat doesn't drink milk.~The cat does not drink milk.|Dùng doesn’t hoặc does not rồi giữ drink nguyên mẫu.
context|Chọn câu chỉ thói quen, không chỉ việc đang diễn ra.|She sleeps in the basket every night.|Every night nhấn mạnh việc lặp lại. Dùng sleeps hiện tại đơn.|She is sleeping in the basket now.~Now là việc đang xảy ra lúc nói.|She slept in the basket last night.~Last night chỉ một lần đã qua.
fill|Dùng go ở hiện tại đơn. Where ___ the keys go after you feed her?|do|The keys số nhiều nên hỏi với do.
`);

addSet('A1', 'words', 'moving-boxes', 'Số nhiều và chỉ vị trí trong nhà', 'Two shelves are too high for the children. Three boxes are by the front door. One set of keys is on a chair.', `
fill|Điền shelf ở số nhiều. The books go on two ___.|shelves|Shelf đổi -f thành -ves trong số nhiều.
rewrite|Chỉ viết cụm số nhiều. One child is in the hallway. There are two ___ now.|children|Children là dạng số nhiều bất quy tắc của child.
context|Chọn câu để nói ba chiếc hộp ở gần cửa.|The boxes are by the front door.|By diễn tả vì trí gần hoặc cạnh cửa.|The boxes are through the front door.~Through chỉ hướng đi xuyên qua, không chỉ vị trí cạnh cửa.|The boxes is by the front door.~Boxes số nhiều phải đi với are.
edit|Sửa từ chỉ định bằng these. This keys go in the blue box.|These keys go in the blue box.|These dùng cho nhiều vật ngay gần người nói.
reorder|Sắp xếp. are / the stairs / the boxes / beside / .|The boxes are beside the stairs.|The boxes làm chủ ngữ số nhiều, are đứng trước cụm chỉ vị trí beside the stairs.
`);

addSet('A1', 'dialogue', 'first-video-call', 'Hỏi và trả lời về âm thanh', 'Two friends start a video call. One friend can see the picture but cannot hear any sound until the microphone is turned on.', `
reorder|Sắp xếp để hỏi về âm thanh. can / me / hear / you / ?|Can you hear me?|Trong câu hỏi khả năng, đặt can trước chủ ngữ you.
context|Chọn lời nhờ đúng để người nghe nói to hơn.|Can you speak a little louder?|Speak giữ nguyên mẫu sau can. A little louder diễn tả to hơn một chút.|Can you to speak a little louder?~Sau can, không có to trước speak.|Can you speaking a little louder?~Speaking sai dạng sau can.
rewrite|Viết lại cả câu với cannot. I can’t see your picture.|I cannot see your picture.|Cannot viết liền khi nói không nhìn được.
edit|Thay đại từ ở cuối câu. I can hear you, but listen to I carefully.|I can hear you, but listen to me carefully.|Sau giới từ to, dùng me làm tân ngữ.
fill|Viết câu đáp khẳng định ngắn dưới dạng đầy đủ. “Is your mic on now?” “Yes, ___.”|it is|Dùng it thay cho your mic rồi lặp is.
`);

addSet('A1', 'words', 'fruit-basket', 'Danh từ trong lời mời', 'A bowl on the table contains apples and grapes. A guest would like water. There is a glass on the counter.', `
fill|Điền some hoặc an. The host offers ___ water.|some|Some có thể đi với danh từ không đếm được water.
context|Chọn lời mời một quả táo.|Would you like an apple?|Apple số ít, bắt đầu bằng âm nguyên âm, nên dùng an.|Would you like a apple?~A đứng trước âm phụ âm.|Would you like one apples?~One phải đi với apple số ít.
edit|Dùng đúng danh từ ở số nhiều. There are four grape in the bowl.|There are four grapes in the bowl.|Four đi với danh từ số nhiều grapes.
rewrite|Đổi one thành two và sửa danh từ. Can I have one glass of water?|Can I have two glasses of water?|Glass thêm -es khi chuyển sang số nhiều. Water vẫn không đếm trực tiếp.
fill|Điền the để nhắc lại đúng cái ly vừa nói. There’s a glass on the counter. Please use ___ glass.|the|The xác định đúng chiếc ly đã được nói tới.
`);

addSet('A1', 'words', 'calendar-share', 'Nói ngày, tháng và giờ', 'A music lesson is on Wednesday at 3 p.m. It repeats every week until September. The new classroom is next to the café.', `
fill|Điền in, on hoặc at. The music lesson is ___ Wednesday.|on|On đứng trước một ngày cụ thể.
reorder|Sắp xếp câu về giờ hẹn. at three / starts / the lesson / .|The lesson starts at three.|At three xác định giờ. Starts có -s vì chủ ngữ số ít.
context|Chọn cụm đặt đúng trước tháng bắt đầu.|in September|In đi với tháng khi không có ngày cụ thể.|on September~On cần một ngày trong tháng, chẳng hạn on September 4.|at September~At thường chỉ giờ, không chỉ tháng.
edit|Sửa giới từ trước giờ. I can get there on half past two.|I can get there at half past two.|At đứng trước một thời điểm cụ thể.
rewrite|Dùng every để nói lớp học lặp lại vào thứ Tư. Viết cả câu bắt đầu The class meets.|The class meets every Wednesday.|Every Wednesday không cần giới từ on.
`);

addSet('A1', 'modals', 'kitchen-permission', 'Quyền dùng và quy định đơn giản', 'An evening class shares a kitchen. Learners may use mugs and the kettle. The cabinet with the red sign is for staff only.', `
context|Chọn câu xin phép tự dùng ấm nước.|Can I use the kettle?|Can I + use là mẫu xin phép.|Can you use the kettle?~Hỏi người nghe có thể dùng, không xin quyền cho bản thân.|Can I using the kettle?~Sau can, dùng use nguyên mẫu.
edit|Sửa dạng của touch. You mustn't touching the red cabinet.|You mustn't touch the red cabinet.|Sau mustn’t, động từ giữ dạng nguyên mẫu touch.
rewrite|Dùng can để nói lớp được phép dùng cốc. We’re allowed to use the mugs.|We can use the mugs.|Can diễn tả việc được phép trong ngữ cảnh này.
fill|Dùng chủ ngữ I trong lời xin phép. ___ I wash my cup here? Dùng can, không dùng could.|Can|Đưa can trước chủ ngữ I.
context|Chọn câu trả lời khẳng định cho “Can I make tea?”|Yes, you can.|You chỉ người đang xin phép. Lặp modal can.|Yes, I can.~I chỉ người trả lời, đổi đối tượng được phép.|Yes, you are.~Are không lặp lại modal của câu hỏi.
`);

addSet('A1', 'dialogue', 'weekend-poster', 'Hỏi giờ và nơi trong thông báo', 'A sports poster says the family run is in the park. Registration closes at noon. The bike race starts at one.', `
context|Chọn hỏi giờ đăng ký đóng, dùng does.|What time does registration close?|Dùng what time để hỏi giờ, rồi does + chủ ngữ + close.|What time does registration closes?~Sau does, giữ close nguyên mẫu.|Where does registration close?~Where hỏi địa điểm, không hỏi giờ.
fill|Dùng một từ hỏi nơi chốn. “___ is the family run?” “In the park.”|Where|In the park là câu trả lời về địa điểm. Hỏi bằng where.
rewrite|Đổi sang câu hỏi có/không. The bike race starts at one.|Does the bike race start at one?|Does đứng trước chủ ngữ số ít. Starts chuyển thành start.
edit|Sửa trật tự từ. Where I can sign up?|Where can I sign up?|Đảo can lên trước I sau where.
reorder|Sắp xếp để hỏi phí. is / the entry fee / how much / ?|How much is the entry fee?|How much hỏi số tiền, is đứng trước the entry fee.
`);

addSet('A1', 'words', 'packing-labels', 'Chỉ định và mô tả đồ đạc', 'A traveler has two heavy bags and a light backpack. The small backpack is near the door; both heavy bags are across the room.', `
context|Chọn cụm chỉ đúng chiếc ba lô ở ngay cạnh người nói.|this light backpack|This chỉ một vật gần. Light đứng trước backpack.|these light backpack~These cần danh từ số nhiều.|those light backpack~Those chỉ nhiều vật ở xa.
rewrite|Chuyển these bags thành số ít ở gần. These bags are heavy.|This bag is heavy.|Dùng this bag và is khi chuyển sang số ít.
edit|Sửa trật tự tính từ. I need a bag small for my phone.|I need a small bag for my phone.|Small đứng trước bag ở cụm danh từ này.
fill|Điền those hoặc these để chỉ hai túi phía xa. ___ heavy bags are mine.|Those|Those chỉ những vật số nhiều ở xa người nói.
reorder|Sắp xếp câu xác nhận. the blue backpack / mine / is / .|The blue backpack is mine.|Mine làm đại từ sở hữu đứng độc lập sau is.
`);

addSet('A1', 'verbs', 'laundry-instruction', 'Mô tả việc đang diễn ra', 'Your roommate is doing laundry. Two shirts are drying by the window. A neighbor calls and asks what you are doing.', `
conjugate|Dùng dry ở hiện tại tiếp diễn. Two shirts ___ by the window.|are drying|Shirts số nhiều dùng are. Thêm -ing vào dry.
context|Chọn câu đáp đúng đang làm việc khác, không nói thói quen.|I’m folding towels right now.|Am folding diễn tả việc đang làm. Right now củng cố ý đó.|I fold towels on Mondays.~On Mondays gợi thói quen.|I folded towels yesterday.~Yesterday chỉ việc đã qua.
rewrite|Chuyển thành câu hỏi bạn cùng phòng đang giặt đồ. You are doing laundry.|Are you doing laundry?|Đảo are lên trước chủ ngữ you.
edit|Thêm trợ động từ còn thiếu. My roommate drying the other shirts.|My roommate is drying the other shirts.|Cần is trước drying với chủ ngữ số ít.
fill|Dùng a dạng be phù hợp. I ___ not washing my jacket today.|am|I đi cùng am.
`);

addSet('A1', 'clauses', 'simple-reasons', 'And, but, because trong câu ngắn', 'One friend loves tea and coffee. The café is closed today, so the friends decide to meet in the park instead.', `
context|Chọn cấu trúc nói người đó thích cả hai đồ uống.|I like tea and coffee.|And nối hai đồ uống cùng chức năng tân ngữ.|I like tea but coffee.~But nêu đối lập nhưng phần coffee không tạo ý đối lập ở đây.|I like tea because coffee.~Because cần phần nêu nguyên nhân, không nối hai tên đồ uống.
fill|Chọn and hoặc but. The park is open, ___ the café is closed.|but|But diễn tả hai trạng thái đối lập.
rewrite|Nối câu nhắc lý do với because. We met in the park. The café was closed.|We met in the park because the café was closed.|Because dẫn lý do của cuộc gặp ở công viên.
edit|Sửa liên từ dùng so cho kết quả. The café was closed, because we went to the park instead.|The café was closed, so we went to the park instead.~The café was closed so we went to the park instead.|So dẫn hệ quả đi công viên. Because sẽ đảo quan hệ nguyên nhân.
reorder|Sắp xếp câu. called / and / her sister / left a message / she / .|She called her sister and left a message.|And có thể nối hai động từ chung chủ ngữ she.
`);

addSet('A2', 'verbs', 'message-after-shift', 'Kết hợp thì trong tin nhắn', 'A friend sends a message after a busy workday. The shift ended late, and a colleague offered a ride. Tomorrow they have the morning free.', `
conjugate|Dùng end ở quá khứ đơn. My shift ___ twenty minutes late.|ended|Thêm -ed vào end để kể việc đã xong.
edit|Sửa dạng nói thói quen khứ. I didn’t took the bus after work.|I didn't take the bus after work.|Didn’t mang thì quá khứ nên take trở về nguyên mẫu.
rewrite|Đặt câu hỏi với did và giữ phần nội dung. A colleague gave you a ride.|Did a colleague give you a ride?|Sau did, chuyển gave về give.
context|Chọn câu nói dự định về sáng mai, giữ be going to.|I’m going to sleep in tomorrow morning.|Be going to phù hợp với dự định. Sleep in nghĩa là ngủ muộn hơn thường lệ.|I’m going sleep in tomorrow morning.~Thiếu to sau going.|I'm going to sleeping in tomorrow morning.~Sau going to dùng sleep nguyên mẫu.
fill|Điền at hoặc on. Could we meet ___ Saturday morning instead?|on|On đứng trước buổi sáng của một ngày cụ thể.
`);

addSet('A2', 'words', 'menu-adjustments', 'Danh từ chỉ đồ ăn và tính từ lượng', 'Your lunch group has one vegetarian and one person who prefers a small meal. The menu has soup, sandwiches, salad and bread.', `
context|Chọn lời nhờ dùng less với đồ ăn không đếm được.|Could I have less bread, please?|Less đi với bread không đếm được trong ngữ cảnh này.|Could I have fewer bread, please?~Fewer đi với các vật đếm được ở số nhiều.|Could I have less breads, please?~Không dùng breads để chỉ lượng bánh mì chung ở đây.
fill|Điền some hoặc any trong lời mời. Would you like ___ salad with that?|some|Some thường dùng khi mời người nghe thêm một phần đồ ăn.
rewrite|Dùng a bowl of. I’d like one portion of soup.|I'd like a bowl of soup.~I would like a bowl of soup.|A bowl of đếm theo bát. Soup vẫn ở dạng không đếm được.
edit|Sửa many để nói lượng nước xốt. There isn’t many dressing on it.|There isn't much dressing on it.|Dressing là lượng không đếm được. Dùng much.
reorder|Sắp xếp lời hỏi. could / the dressing / on the side / I / have / ?|Could I have the dressing on the side?|Could I have là lời xin lịch sự. On the side nghĩa là để riêng.
`);

addSet('A2', 'dialogue', 'town-directions', 'Hỏi lộ trình và nối chỉ dẫn', 'A visitor needs to reach the post office. The street ahead is closed. A local suggests turning left at the corner and crossing by the school.', `
context|Chọn câu hỏi gián tiếp đơn giản không dùng đảo ngữ ở vế phụ.|Do you know where the post office is?|Mệnh đề phụ where the post office is để chủ ngữ trước is.|Do you know where is the post office?~Vế hỏi gián tiếp dùng trật tự câu kể.|Do you know where does the post office is?~Không dùng đồng thời does và is trong cụm này.
conjugate|Dùng cross nguyên dạng trong lời hướng dẫn. First, ___ the street by the school.|cross|Lời chỉ dẫn bắt đầu bằng động từ nguyên mẫu.
rewrite|Đổi sang lời yêu cầu lịch sự với Please. Turn left at the next corner.|Please turn left at the next corner.~Turn left at the next corner please.~Turn left at the next corner, please.|Please có thể đặt đầu hoặc cuối câu.
edit|Sửa sai trật tự từ. Where the sidewalk ends?|Where does the sidewalk end?|Hỏi trực tiếp với where và does trước chủ ngữ số ít. End giữ nguyên mẫu.
fill|Điền at, in hoặc on trước địa điểm xem như một điểm. Turn left ___ the next corner.|at|At trước một điểm trên tuyến đường, chẳng hạn góc phố.
`);

addSet('A2', 'clauses', 'after-bus-plan', 'Trước, sau và khi làm việc gì', 'A bus leaves at six. Before leaving for the station, you want to pick up a cake. After arriving, text your friend so they can meet you.', `
fill|Điền before hoặc after. Hãy gọi trước khi xe buýt rời bến. Call me ___ the bus leaves.|before|Before cho biết cuộc gọi cần xảy ra trước lúc xe đi.
rewrite|Đưa after lên đầu câu. We’ll eat the cake after we arrive.|After we arrive, we'll eat the cake.~After we arrive, we will eat the cake.|Mệnh đề after có thể đặt đầu và ngăn bằng dấu phẩy.
edit|Sửa thì vế phụ. Text me when you will get there.|Text me when you get there.|Sau when trong mệnh đề thời gian tương lai, dùng hiện tại đơn.
context|Chọn lời dặn yêu cầu đợi đến khi xe buýt dừng.|Wait until the bus stops.|Until đặt giới hạn chờ là lúc xe dừng.|Wait before the bus stops.~Before không diễn tả chính xác đợi đến lúc ấy.|Wait because the bus stops.~Because nêu lý do chứ không nêu thời điểm kết thúc.
reorder|Sắp xếp. before you leave / your umbrella / take / .|Take your umbrella before you leave.~Before you leave, take your umbrella.|Vế thời gian có thể đứng đầu hoặc cuối câu.
`);

addSet('A2', 'verbs', 'camera-borrowing', 'Câu hỏi và đáp về việc mới xảy ra', 'A photographer borrowed a friend’s camera last night. It worked well, but the battery died near the end of the event.', `
conjugate|Điền dạng quá khứ của die. The battery ___ near the end.|died|Die kết thúc bằng e. Chỉ cần thêm -d ở quá khứ.
context|Chọn câu xác nhận chiếc máy đã hoạt động.|Yes, it worked well.|Worked well là quá khứ đơn, khớp sự kiện đã qua.|Yes, it works well yesterday.~Yesterday cần dạng quá khứ.|Yes, it did worked well.~Sau did nhấn mạnh phải dùng work.
rewrite|Hỏi có/không và giữ thời điểm. It ran out of power near the end.|Did it run out of power near the end?|Dùng did và chuyển ran thành run.
edit|Sửa went. Where did you went after the event?|Where did you go after the event?|Did biểu thị quá khứ. Động từ sau chủ ngữ giữ dạng go.
fill|Chọn was hoặc were. ___ the extra batteries in your bag?|Were|Batteries số nhiều nên dùng were.
`);

addSet('A2', 'words', 'sale-labels', 'Giá, kích cỡ và đồ nào phù hợp', 'A shop has a short coat for $70 and a long coat for $90. A traveler needs a warmer coat that fits into a small suitcase.', `
fill|Dùng dạng so sánh hơn của long. This coat is ___ than the blue one.|longer|Thêm -er vào tính từ long để so sánh.
context|Chọn câu hỏi về lựa chọn giữa hai áo.|Which one is warmer?|Which one thay danh từ coat đã biết. Warm đổi thành warmer.|How much one is warmer?~How much dùng khi hỏi giá hoặc lượng, không chọn một cái.|Which ones is warmer?~Ones là số nhiều và không đi với is.
rewrite|Nói cùng nghĩa dùng less expensive. The long coat costs more than the short coat.|The short coat is less expensive than the long coat.|Đổi vị trí và dùng less expensive than để giữ ý.
edit|Sửa so sánh, giữ warm. This jacket is more warmer than yours.|This jacket is warmer than yours.|Warmer đã là dạng so sánh, không thêm more.
fill|Điền enough hoặc too. The case is ___ small for the long coat to fit.|too|Too small diễn tả quá nhỏ để dùng được.
`);

addSet('A2', 'modals', 'class-fee', 'Những việc cần, không cần hoặc bị cấm', 'A class is free, but you must register. Drinks are allowed in the lobby. The teacher says students should arrive a little early.', `
context|Chọn câu nói không phải trả tiền.|You don’t have to pay.|Don’t have to diễn tả không bắt buộc.|You mustn’t pay.~Mustn’t diễn tả điều bị cấm.|You should pay.~Should là lời khuyên nên làm.
fill|Chọn must hoặc can. ___ là yêu cầu, không phải quyền tự chọn. Everyone ___ register first.|must|Must chỉ điều bắt buộc. Everyone là số ít nhưng must giữ nguyên.
rewrite|Đổi câu nhắc khuyên với should. It’s a good idea to arrive early.|You should arrive early.|Should + arrive nêu lời khuyên.
edit|Sửa have theo chủ ngữ. She have to show her ticket.|She has to show her ticket.|She đi với has to.
context|Chọn câu nói uống trong sảnh được phép.|You can drink it in the lobby.|Can diễn tả được phép ở một nơi.|You can’t drink it in the lobby.~Câu này cấm uống ở sảnh.|You have to drink it in the lobby.~Câu này buộc người nghe uống ở sảnh.
`);

addSet('A2', 'dialogue', 'host-thanks', 'Lời mời, cảm ơn và xin thêm', 'You are visiting for dinner. The host asks what you would like to drink. Later, you offer to help with the dishes and thank them for the meal.', `
reorder|Sắp xếp lời mời. more rice / would / you / like / ?|Would you like more rice?|Would you like + danh từ là mẫu lời mời.
edit|Sửa dạng động từ chính. Would you like to helping with the dishes?|Would you like to help with the dishes?|Would like to cần động từ nguyên mẫu help.
context|Chọn lời tự đề nghị giúp người chủ.|Shall I help with the dishes?|Shall I + help là lời đề nghị tự làm.|Shall you help with the dishes?~Chủ ngữ you hỏi hành động người nghe, không tự đề nghị.|I shall to help with the dishes.~Sau shall không có to.
fill|Dùng have ở dạng nguyên mẫu. Could I ___ a little more water?|have|Sau could, dùng have nguyên mẫu.
rewrite|Dùng Thank you for + V-ing. You invited me over.|Thank you for inviting me over.~Thanks for inviting me over.|For là giới từ. Dùng inviting sau for.
`);

addSet('A2', 'verbs', 'screen-time', 'Thói quen thường lệ và thay đổi tạm thời', 'You usually read in the evenings. This week you are looking after a younger cousin and watching a movie with them after dinner.', `
conjugate|Chia read ở hiện tại đơn. I usually ___ before bed.|read|Usually nói thói quen. Với I, read giữ nguyên mẫu.
context|Chọn câu mô tả việc tạm thời tuần này.|I’m looking after my cousin this week.|Am looking after diễn tả hoạt động tạm thời quanh thời điểm hiện tại.|I look after my cousin every summer.~Every summer gợi thói quen dài hạn.|I looked after my cousin last year.~Last year chỉ thời gian đã qua.
rewrite|Đổi sang câu hỏi về thói quen. Your cousin watches TV after dinner.|Does your cousin watch TV after dinner?|Thêm does. Watches đổi về watch.
edit|Sửa hòa hợp chủ ngữ. Why is you watching that movie again?|Why are you watching that movie again?|You đi với are dù chỉ một người.
fill|Dùng make ở hiện tại tiếp diễn. Please wait, we ___ popcorn right now.|are making|We đi với are. Make bỏ e trước -ing.
`);

addSet('A2', 'clauses', 'parking-message', 'Kết quả và lý do trong chỉ dẫn', 'A building notice says the side gate is locked for painting. Drivers should use the main entrance, then turn past the loading area.', `
fill|Dùng because, but hoặc or. Use the main entrance ___ the side gate is closed.|because|Because dẫn lý do chọn lối chính.
context|Chọn câu nêu hệ quả của biển đóng cửa.|The gate is closed, so drivers must go around.|So dẫn hệ quả phải đi vòng.|The gate is closed, although drivers must go around.~Although cần quan hệ tương phản, không dẫn hệ quả ở đây.|The gate is closed until drivers must go around.~Until cần mốc kết thúc, không phù hợp với hệ quả.
rewrite|Thêm then để trình bày hai bước. Enter through the main gate. Turn left by the loading area.|Enter through the main gate, then turn left by the loading area.~Enter through the main gate then turn left by the loading area.~Enter through the main gate and then turn left by the loading area.|Then đánh dấu bước thứ hai.
edit|Bỏ từ thừa. Because the gate is locked, so use the main entrance.|Because the gate is locked, use the main entrance.|Đã dùng because mở đầu lý do thì không thêm so ở vế chính.
reorder|Sắp xếp liên kết tương phản. the route / clear / is / long / but / .|The route is long but clear.|But nối hai tính từ long và clear; không cần lặp is.
`);

addSet('A2', 'words', 'first-interview', 'Miêu tả đủ khả năng và mức độ', 'A student is preparing for their first part-time job interview. The outfit needs to be neat. Their bus leaves early and the journey takes forty minutes.', `
fill|Dùng enough sau tính từ. The shoes are clean ___ for an interview.|enough|Enough dùng sau adjective clean để nói đủ mức.
context|Chọn lời nhắc nói ba lô quá đầy để đóng.|The backpack is too full to close.|Too full to close có nghĩa quá đầy để đóng được.|The backpack is full enough to close.~Đủ đầy không hợp với mục tiêu đóng túi.|The backpack is too full closing.~Sau too + tính từ, dùng to + nguyên mẫu.
rewrite|Dùng not early enough. The bus is too late for us.|The bus isn't early enough for us.~The bus is not early enough for us.|Not early enough diễn đạt thời điểm không đủ sớm.
edit|Sửa trật tự từ. We don’t have time enough to stop for coffee.|We don't have enough time to stop for coffee.~We do not have enough time to stop for coffee.|Trong cách nói thông dụng, enough đứng trước danh từ time.
fill|Điền much hoặc many. How ___ time does it take to get there?|much|Time nghĩa thời lượng, dùng how much.
`);

addSet('A2', 'dialogue', 'tailor-pickup', 'Đại từ one và ones trong lựa chọn', 'A tailor shows you two patched jackets and one pair of trousers. You need to identify your jacket, which has a narrow blue stripe on the sleeve.', `
fill|Dùng one hoặc ones thay jacket. I’ll take the blue ___.|one|One thay cho danh từ số ít jacket.
context|Chọn lời hỏi về những chiếc áo số nhiều.|Which ones need another fitting?|Ones thay cho jackets số nhiều. Need không thêm -s.|Which one needs another fitting?~Câu chỉ hỏi một chiếc áo.|Which ones needs another fitting?~Chủ ngữ số nhiều cần need.
rewrite|Bỏ lặp jacket bằng one. I’d like the jacket with a blue stripe.|I'd like the one with a blue stripe.~I would like the one with a blue stripe.|One thay danh từ số ít đã biết.
reorder|Sắp xếp xác nhận. mine / the blue one / is / .|The blue one is mine.|Mine đứng sau is, thay my jacket.
edit|Sửa one theo hai vật. I’ll take the two darker one.|I'll take the two darker ones.|Two dẫn số nhiều, nên dùng ones.
`);

addSet('A2', 'verbs', 'camp-photos', 'Kể lại một buổi đi chơi', 'After a weekend camping trip, a friend is looking for the photos. One person took pictures during breakfast and accidentally left the camera in a backpack.', `
conjugate|Dùng leave ở quá khứ đơn. I accidentally ___ the camera in a backpack.|left|Leave có quá khứ bất quy tắc left.
context|Chọn câu nói hai việc diễn ra song song.|While we were eating, Sara was taking photos.|Hai hành động tiếp diễn cùng lúc dùng was/were + V-ing.|Before we ate, Sara took photos.~Before nói việc chụp xảy ra trước.|After we ate, Sara took photos.~After nói việc chụp xảy ra sau.
rewrite|Đổi câu sang phủ định. They saw the pictures last night.|They didn't see the pictures last night.~They did not see the pictures last night.|Didn’t đi với see nguyên mẫu.
edit|Sửa hòa hợp chủ ngữ. The photos was still on the camera.|The photos were still on the camera.|Photos là danh từ số nhiều. Dùng were.
fill|Chọn when hoặc before để nối việc xen vào đang diễn ra. We were cleaning up ___ the rain started.|when|When chỉ mốc trận mưa xen vào lúc đang dọn.
`);
