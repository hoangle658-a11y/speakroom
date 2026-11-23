export const modalExamBank = [];

function addSet(level, key, topic, instruction, examples, explain) {
  examples.forEach(([sentence, answer, ...distractors], index) => {
    const answers = Array.isArray(answer) ? answer : [answer];
    const question = {
      id: `mb-${key}-${index + 1}`,
      group: 'modals',
      level,
      topic,
      kind: distractors.length ? 'choice' : 'text',
      prompt: `${instruction} ${sentence}`,
      answers,
      explanation: explain(answers[0], index),
    };
    if (distractors.length) {
      question.options = distractors.slice();
      question.options.splice(index % 4, 0, answers[0]);
    }
    modalExamBank.push(question);
  });
}

addSet('beginner', 'can', 'Can chỉ khả năng', 'Chọn dạng động từ phù hợp sau can hoặc can’t.', [
  ['Even without glasses, Tao can ___ the sign from here.', 'read', 'reads', 'reading', 'to read'],
  ['A penguin can ___ very well.', 'swim', 'swims', 'swum', 'to swim'],
  ['Lina can’t ___ the top shelf by herself.', 'reach', 'reaches', 'reaching', 'reached'],
  ['My uncle can ___ a bike with one hand.', 'ride', 'rides', 'ridden', 'riding'],
  ['With this app, we can ___ photos to our teacher.', 'send', 'sends', 'sending', 'to send'],
  ['The new machine can ___ twenty labels in a minute.', 'print', 'prints', 'printed', 'printing'],
  ['My brother can’t ___ that heavy box alone.', 'lift', 'lifts', 'lifting', 'to lift'],
  ['Grace can ___ three kinds of soup.', 'make', 'makes', 'making', 'made'],
  ['With a good map, you can ___ the trail easily.', 'find', 'finds', 'found', 'finding'],
  ['Some parrots can ___ words they hear.', 'repeat', 'repeats', 'repeated', 'repeating'],
], answer => `Can và can’t đi với động từ nguyên mẫu ${answer}.`);

addSet('beginner', 'permission', 'Can I để xin phép', 'Dùng can, chủ ngữ I và động từ trong ngoặc để xin phép làm việc đó.', [
  ['(sit) ___ near the window, please?', 'Can I sit'],
  ['(borrow) ___ your blue pen for a minute?', 'Can I borrow'],
  ['(leave) ___ the classroom a little early today?', 'Can I leave'],
  ['(take) ___ a photo of this display, please?', 'Can I take'],
  ['(use) ___ your charger until lunch?', 'Can I use'],
  ['(open) ___ this package now?', 'Can I open'],
  ['(bring) ___ my little brother to the party?', 'Can I bring'],
  ['(try) ___ the green jacket on?', 'Can I try'],
  ['(keep) ___ this map until tomorrow?', 'Can I keep'],
  ['(park) ___ my bike next to yours?', 'Can I park'],
], answer => `Dùng ${answer} để xin phép. Can đứng trước chủ ngữ I, rồi đến động từ nguyên mẫu.`);

addSet('beginner', 'must', 'Must chỉ quy định bắt buộc', 'Chọn dạng đúng của động từ trong một quy định dùng must.', [
  ['Passengers must ___ their seat belts during takeoff.', 'fasten', 'fastens', 'fastening', 'to fasten'],
  ['Every new member must ___ this safety video.', 'watch', 'watched', 'watches', 'watching'],
  ['On a test day, students must ___ an ID card.', 'bring', 'brings', 'brought', 'to bring'],
  ['Drivers must ___ at a red light.', 'stop', 'stops', 'stopping', 'stopped'],
  ['All staff must ___ their hands before preparing food.', 'wash', 'washes', 'to wash', 'washing'],
  ['Guests must ___ their keys at checkout.', 'return', 'returns', 'returning', 'returned'],
  ['Cyclists must ___ a helmet during the race.', 'wear', 'wears', 'worn', 'wearing'],
  ['To use the locker, you must ___ it with this code.', 'open', 'opened', 'opens', 'opening'],
  ['We must ___ the gate after entering the garden.', 'close', 'closes', 'to close', 'closing'],
  ['Each team must ___ its form by Friday.', 'submit', 'submits', 'submitted', 'submitting'],
], answer => `Must diễn tả quy định bắt buộc và đi với động từ nguyên mẫu ${answer}.`);

addSet('beginner', 'should', 'Should để khuyên', 'Chọn should hoặc shouldn’t để lời khuyên phù hợp với tình huống.', [
  ['The sun is very strong today. You ___ wear sunscreen.', 'should', 'shouldn’t', 'are', 'have'],
  ['This soup is boiling hot. You ___ drink it yet.', 'shouldn’t', 'should', 'won’t to', 'aren’t'],
  ['The sidewalk is icy. We ___ walk slowly.', 'should', 'shouldn’t', 'are', 'should to'],
  ['Ellie is trying to sleep. We ___ play loud music.', 'shouldn’t', 'should', 'haven’t', 'are'],
  ['This bag is very heavy. You ___ ask someone to help.', 'should', 'shouldn’t', 'should to', 'are'],
  ['The deadline is tomorrow morning. You ___ leave all the work until tomorrow afternoon.', 'shouldn’t', 'should', 'aren’t', 'haven’t'],
  ['The floor is wet. You ___ run across it.', 'shouldn’t', 'should', 'are', 'should to'],
  ['Your bike tire is flat. You ___ pump it up before leaving.', 'should', 'shouldn’t', 'don’t should', 'are'],
  ['Luis forgot his appointment twice. He ___ set a reminder this time.', 'should', 'shouldn’t', 'is', 'has'],
  ['There are tiny children in the room. You ___ leave pins on the floor.', 'shouldn’t', 'should', 'have', 'should to'],
], answer => answer === 'should'
  ? 'Should + động từ nguyên mẫu là cách khuyên ai nên làm một việc.'
  : 'Shouldn’t + động từ nguyên mẫu là cách khuyên ai nên tránh một việc.');

addSet('beginner', 'will', 'Will cho quyết định ngay lúc nói', 'Dùng will và động từ trong ngoặc ở dạng đầy đủ để đề nghị giúp ngay. Chỉ điền phần trống.', [
  ['(carry) That bag looks heavy. I ___ it upstairs for you.', 'will carry'],
  ['(answer) Don’t get up. I ___ the door.', 'will answer'],
  ['(lend) You forgot your pencil? I ___ you mine.', 'will lend'],
  ['(save) You’ll get here a little late? I ___ you a seat.', 'will save'],
  ['(fill) Your bottle is empty. I ___ it for you.', 'will fill'],
  ['(move) Need space to sit? I ___ my backpack.', 'will move'],
  ['(call) Your phone has no battery? I ___ a taxi for you.', 'will call'],
  ['(collect) You’re busy this afternoon? I ___ the parcel.', 'will collect'],
  ['(water) You’re away this weekend? I ___ the plants.', 'will water'],
  ['(check) You can’t read the timetable? I ___ it on my phone.', 'will check'],
], answer => `${answer} có cấu trúc will + động từ nguyên mẫu, diễn tả quyết định vừa được đưa ra.`);

addSet('beginner', 'zero', 'Câu điều kiện loại 0', 'Chọn dạng hiện tại đơn để mô tả quy luật hoặc thao tác thường cho kết quả này.', [
  ['If you freeze water, it ___ solid.', 'becomes', 'become', 'will becoming', 'became'],
  ['Your screen ___ darker if you lower the brightness.', 'gets', 'get', 'getting', 'got'],
  ['If plants don’t get enough light, they ___ slowly.', 'grow', 'grows', 'growing', 'grew'],
  ['If this timer reaches zero, the bell ___.', 'rings', 'ring', 'rang', 'ringing'],
  ['If we mix blue and yellow paint, we ___ green.', 'get', 'gets', 'got', 'getting'],
  ['The printer ___ automatically if you close this tray.', 'starts', 'start', 'started', 'starting'],
  ['If the oven door is open, the oven ___ off.', 'switches', 'switch', 'switching', 'switched'],
  ['If the floor gets wet, these tiles ___ slippery.', 'become', 'becomes', 'became', 'becoming'],
  ['This door ___ if you turn the key to the right.', 'locks', 'lock', 'locked', 'locking'],
  ['If you shake the bottle, the oil and water ___ briefly.', 'mix', 'mixes', 'mixed', 'mixing'],
], answer => `Câu điều kiện loại 0 dùng hiện tại đơn ở cả hai vế. Dạng phù hợp với chủ ngữ ở đây là ${answer}.`);

addSet('intermediate', 'first', 'Câu điều kiện loại 1', 'Chọn dạng đúng cho câu điều kiện loại 1 về một khả năng trong tương lai.', [
  ['If Mae ___ the last bus tonight, she’ll take a taxi.', 'misses', 'would miss', 'will miss', 'had missed'],
  ['We’ll postpone the match if the field ___ too wet tomorrow.', 'is', 'will be', 'would be', 'had been'],
  ['If you send me the file before lunch, I ___ it this afternoon.', 'will check', 'had checked', 'would have checked', 'have checked'],
  ['If the repair shop ___ the right part this week, they’ll fix my bike.', 'gets', 'will get', 'had got', 'would get'],
  ['I’ll turn off the lights if everyone ___ before eight.', 'leaves', 'left', 'will leave', 'had left'],
  ['If you ___ my scarf at the meeting later, please bring it back.', 'see', 'would see', 'had seen', 'will have seen'],
  ['The pies ___ in time for dinner if we start baking at six.', 'will be ready', 'would have been ready', 'had been ready', 'were ready'],
  ['If the package ___ tomorrow, I’ll send you a message.', 'arrives', 'will arrive', 'had arrived', 'would arrive'],
  ['Dana can join us if her shift ___ early tomorrow.', 'ends', 'would end', 'had ended', 'will end'],
  ['If both teams ___ the revised time by Friday, we’ll move the meeting.', 'accept', 'had accepted', 'will accept', 'would accept'],
], answer => `Câu điều kiện loại 1 dùng if + hiện tại đơn. Vế kết quả có thể dùng will, can hoặc một lời yêu cầu. Ở đây chọn ${answer}.`);

addSet('intermediate', 'second', 'Câu điều kiện loại 2', 'Chọn câu điều kiện loại 2 để tưởng tượng hoàn cảnh khác với hiện tại.', [
  ['Omar lives far away. If he lived closer, he ___ over more often.', 'would come', 'will come', 'has come', 'would have come'],
  ['We don’t have a car. If we ___ one, we would drive to the lake on weekends.', 'owned', 'own', 'will own', 'have owned'],
  ['I don’t know the answer. If I ___ it, I would tell you.', 'knew', 'know', 'will know', 'have known'],
  ['I’m not the team captain. If I ___ the captain, I would change our training schedule.', 'were', 'am', 'will be', 'have been'],
  ['The shop is too small. If it had more space, we ___ more books.', 'could display', 'will display', 'have displayed', 'had displayed'],
  ['She doesn’t speak German. If she spoke German, she ___ for that job.', 'could apply', 'will apply', 'has applied', 'had applied'],
  ['The roads here are noisy. If traffic were lighter, we ___ the birds from our balcony.', 'could hear', 'will hear', 'heard', 'have heard'],
  ['I don’t have enough savings. If I ___ more money, I would travel for a month.', 'had', 'have', 'will have', 'would have had'],
  ['You can’t see the river from here. If the trees ___ shorter, you could see it.', 'were', 'are', 'will be', 'have been'],
  ['We only have two ovens. If we had a third, we ___ twice as many cakes on busy days.', 'could bake', 'will bake', 'had baked', 'have baked'],
], answer => `Vế if dùng dạng quá khứ để giả định khác hiện tại. Vế kết quả dùng would hoặc could + động từ nguyên mẫu. Đáp án là ${answer}.`);

addSet('intermediate', 'deduction', 'May, must và can’t để suy đoán', 'Chọn cách suy đoán khớp với mức độ chắc chắn trong gợi ý.', [
  ['(Chắc hẳn phải đúng) Extra buses have just pulled up, and the line goes around the block. There ___ a major event downtown.', 'must be', 'can’t be', 'might have been', 'must have been'],
  ['(Không thể đúng ở hiện tại) The vase is made entirely of plastic. It ___ glass.', 'can’t be', 'must be', 'may have been', 'had to be'],
  ['(Có khả năng đang làm, chưa chắc) Ava hasn’t answered yet. She ___ to work.', 'might be driving', 'can’t be driving', 'was driving', 'must have driven'],
  ['(Không thể đúng ở hiện tại) The shop closes at six, and it’s already midnight. It ___ open now.', 'can’t be', 'must be', 'was', 'had been'],
  ['(Có khả năng, chưa chắc) Nobody has opened the parcel. It ___ a book.', 'may contain', 'must contain', 'can’t contain', 'had contained'],
  ['(Chắc hẳn đang xảy ra) Listen to all that laughter in the room! The guests ___ fun.', 'must be having', 'can’t be having', 'had been having', 'have had'],
  ['(Có khả năng đang làm, chưa chắc) His car is outside the pool. He ___ right now.', 'may be swimming', 'must be swimming', 'can’t be swimming', 'had been swimming'],
  ['(Không thể đúng ở hiện tại) The thermometer shows exactly minus ten. It ___ above freezing outside.', 'can’t be', 'must be', 'was', 'had been'],
  ['(Chắc hẳn phải đúng) The lights are on, and I can hear her voice inside. She ___ home.', 'must be', 'can’t be', 'had to be', 'might have been'],
  ['(Có khả năng, chưa chắc) The label is missing. The jar ___ peach jam.', 'might hold', 'must hold', 'can’t hold', 'held'],
], answer => `Cụm ${answer} phù hợp với mức độ chắc chắn trong gợi ý. Must chỉ suy đoán rất chắc, may hoặc might nói đến khả năng, còn can’t bác bỏ khả năng.`);

addSet('intermediate', 'could', 'Khả năng trong quá khứ', 'Điền could cho khả năng nói chung hoặc was/were able to cho một lần thành công cụ thể, kèm động từ trong ngoặc.', [
  ['(read) When Tariq was four, he ___ short sentences.', 'could read'],
  ['(move) The chair was too wide, but after removing its legs Jin ___ it through the doorway.', 'was able to move'],
  ['(walk) Before they moved away, we ___ to their house in five minutes.', 'could walk'],
  ['(lift) Ali trained for months and finally ___ the heavier weight in yesterday’s meet.', 'was able to lift'],
  ['(remember) As a young child, Hana ___ every word of that song.', 'could remember'],
  ['(recover) Despite the crash, the technicians ___ the file that one time.', 'were able to recover'],
  ['(hear) At our old campsite, the children ___ the river each night.', 'could hear'],
  ['(repair) The usual tools didn’t work, but Alex ___ the watch using a thin needle.', 'was able to repair'],
  ['(play) In high school, my aunt ___ three instruments.', 'could play'],
  ['(reach) After two failed attempts, both climbers ___ the ledge just before sunset.', 'were able to reach'],
], answer => answer.startsWith('could')
  ? `${answer} diễn tả khả năng nói chung ở quá khứ.`
  : `${answer} nhấn mạnh việc đã làm được trong một lần cụ thể.`);

addSet('intermediate', 'obligation', 'Mustn’t và don’t have to', 'Chọn hình thức diễn tả việc bị cấm hoặc việc tùy chọn theo tình huống.', [
  ['Attendance is optional. You ___ come to the meeting.', 'don’t have to', 'mustn’t', 'have to', 'must'],
  ['Photos are strictly forbidden in this room. You ___ take pictures.', 'mustn’t', 'don’t have to', 'must', 'have to'],
  ['Drinks are included in the price. Guests ___ pay extra for them.', 'don’t have to', 'mustn’t', 'must', 'have to'],
  ['The rules ban outdoor shoes in the pool. Visitors ___ wear them inside.', 'mustn’t', 'don’t have to', 'have to', 'must'],
  ['Both routes are open. You ___ take the longer one if you prefer the shorter route.', 'don’t have to', 'mustn’t', 'must', 'have to'],
  ['This elevator is locked for safety repairs. Staff ___ use it.', 'mustn’t', 'don’t have to', 'must', 'have to'],
  ['You can choose English or Spanish. You ___ choose English.', 'don’t have to', 'mustn’t', 'have to', 'must'],
  ['Visitors can enter whenever they like after nine. They ___ book a time slot.', 'don’t have to', 'mustn’t', 'have to', 'must'],
  ['The lease expressly bans drilling into walls. Tenants ___ drill into them.', 'mustn’t', 'don’t have to', 'must', 'have to'],
  ['Using food in the cleanroom is prohibited. Researchers ___ bring snacks inside.', 'mustn’t', 'don’t have to', 'must', 'have to'],
], answer => answer === 'mustn’t'
  ? 'Mustn’t có nghĩa là bị cấm làm việc đó.'
  : 'Don’t have to có nghĩa là việc đó không bắt buộc và người nghe có thể tự chọn.');

addSet('intermediate', 'wish', 'Wish cho điều ước trái với hiện tại', 'Chọn dạng phù hợp với một điều ước về hiện tại.', [
  ['I share a desk with two people. I wish I ___ my own desk.', 'had', 'have', 'will have', 'had had'],
  ['Sam lives in another city. I wish he ___ closer.', 'lived', 'lives', 'will live', 'had lived'],
  ['I can’t play the piano. I wish I ___ it well enough to join the band now.', 'could play', 'can play', 'could have played', 'may play'],
  ['The ceiling is low. I wish it ___ higher.', 'were', 'is', 'will be', 'has been'],
  ['Maya doesn’t know anyone at her new school yet. She wishes she ___ more people here.', 'knew', 'knows', 'will know', 'had known'],
  ['Today is Monday. I wish it ___ Friday already.', 'were', 'is', 'will be', 'has been'],
  ['My kitchen is tiny. I wish it ___ room for a bigger table.', 'had', 'has', 'will have', 'had had'],
  ['I work nights all year. I wish I ___ a day shift instead.', 'worked', 'work', 'will work', 'had worked'],
  ['I live on a busy road. I wish I ___ a quieter street.', 'lived on', 'live on', 'will live on', 'had lived on'],
  ['The school is too far to walk to. I wish I ___ walk there.', 'could', 'can', 'will', 'could have'],
], answer => `Sau wish, dùng dạng quá khứ ${answer} để diễn tả mong muốn trái với thực tế hiện tại.`);

addSet('advanced', 'third', 'Câu điều kiện loại 3', 'Chọn câu điều kiện loại 3 về một kết quả đã không xảy ra trong quá khứ.', [
  ['If Jules had brought her boarding pass, she ___ the scheduled flight.', 'would have boarded', 'would board', 'will board', 'had boarded'],
  ['If the plumber ___ the leak on Monday, water wouldn’t have reached the basement that night.', 'had found', 'found', 'would find', 'would have found'],
  ['We would have rented the larger boat if it ___ available last Saturday.', 'had been', 'is', 'would be', 'would have been'],
  ['If the builders had measured the door frame twice, the new door ___ yesterday.', 'would have fit', 'would fit', 'had fit', 'will have fit'],
  ['Ren ___ the first half of the film if he’d caught the six o’clock train.', 'would have seen', 'will have seen', 'would see', 'had seen'],
  ['If Sam ___ the delivery address, the parcel would have arrived on Thursday.', 'had double-checked', 'double-checks', 'would double-check', 'would have double-checked'],
  ['If we had left ten minutes later, we ___ the beginning of the ceremony.', 'would have missed', 'would miss', 'had missed', 'will miss'],
  ['The hotel would have held our rooms if we ___ a deposit before the deadline.', 'had paid', 'pay', 'will pay', 'would have paid'],
  ['If the guests had asked about the ingredients, the server ___ them about the sesame oil.', 'would have told', 'will tell', 'had told', 'would tell'],
  ['If the café ___ the invoice in March, its records would have balanced that month.', 'had entered', 'entered', 'would enter', 'would have entered'],
], answer => `Câu điều kiện loại 3 dùng if + had + quá khứ phân từ và would have + quá khứ phân từ cho kết quả. Dạng đúng ở chỗ trống là ${answer}.`);

addSet('advanced', 'mixed-present', 'Điều kiện quá khứ, kết quả hiện tại', 'Chọn kết quả giả định ở hiện tại từ một điều đã xảy ra hoặc đã bỏ lỡ trong quá khứ.', [
  ['If Nina had renewed her membership last month, she ___ access to the library now.', 'would still have', 'had still had', 'will still have', 'would still have had'],
  ['If we hadn’t sold the car last year, we ___ it to work today instead of standing at this bus stop.', 'would be driving', 'had been driving', 'will be driving', 'would have driven yesterday'],
  ['If Kai had taken that apprenticeship, he ___ as a carpenter now.', 'would be working', 'had been working', 'will be working', 'was working'],
  ['If the new fridge had been delivered on time, it ___ the drinks cold right now.', 'would be keeping', 'had kept', 'will be keeping', 'had been keeping'],
  ['If I had kept my old number, you ___ me on it today despite the account change.', 'could still call', 'had still called', 'will still call', 'could still have called yesterday'],
  ['If our team hadn’t won a grant last spring, the archive ___ to the public now.', 'would be closed', 'had been closed', 'is closed', 'will be closed'],
  ['If the board hadn’t accepted our proposal, we ___ this space right now.', 'wouldn’t be using', 'weren’t using', 'won’t be using', 'hadn’t been using'],
  ['If I had ordered the supplies yesterday, they ___ their way here now.', 'would be on', 'will have been on', 'had been on', 'were on'],
  ['If the clinic had kept that staff member, it ___ a translator on duty now.', 'would have', 'will have', 'had had', 'would have had last week'],
  ['If the library hadn’t spent its budget in January, it ___ enough money left for books today.', 'would still have', 'still had', 'will still have', 'had still had'],
], answer => `Vế if dùng quá khứ hoàn thành vì điều kiện thuộc quá khứ. Kết quả được xét ở hiện tại nên chọn ${answer}.`);

addSet('advanced', 'mixed-past', 'Điều kiện hiện tại, kết quả quá khứ', 'Chọn kết quả giả định trong quá khứ từ một tình trạng vẫn đúng ở hiện tại.', [
  ['I’m allergic to cats. If I weren’t, I ___ to look after yours last weekend.', 'would have offered', 'would offer', 'had offered', 'will have offered'],
  ['Marta can’t drive. If she could, she ___ us up from the station yesterday.', 'would have picked', 'would pick', 'had picked', 'will have picked'],
  ['We don’t understand Italian. If we did, we ___ that play last night.', 'would have enjoyed', 'would enjoy', 'had enjoyed', 'will have enjoyed'],
  ['Jon has a lifelong fear of heights. If he didn’t, he ___ us on the observation deck yesterday.', 'could have joined', 'could join', 'had joined', 'can have joined'],
  ['I live far from town. If I lived nearby, I ___ at the early meeting this morning.', 'would have been', 'will have been', 'would be', 'had been'],
  ['Ida doesn’t own a camera. If she owned one, she ___ photos at Sunday’s game.', 'could have taken', 'could take', 'had taken', 'will have taken'],
  ['I have very poor eyesight. If I didn’t, I ___ the number on the distant sign yesterday.', 'would have read', 'would read', 'will have read', 'had read'],
  ['Luca is vegetarian. If he weren’t, he ___ the beef stew at yesterday’s lunch.', 'would have tried', 'would try', 'had tried', 'tries'],
  ['Rae still has no passport. If she had one, she ___ with the group last month.', 'could have traveled', 'could travel', 'had traveled', 'would travel'],
  ['These stairs are too steep for my dog. If they were gentler, he ___ me upstairs when I arrived a few minutes ago.', 'would have followed', 'would follow', 'had followed', 'will have followed'],
], answer => `Tình trạng trong vế if vẫn đúng ở hiện tại. Kết quả giả định thuộc quá khứ nên dùng ${answer}.`);

addSet('advanced', 'past-wish', 'Wish diễn tả tiếc nuối về quá khứ', 'Dùng wish với quá khứ hoàn thành. Viết đầy đủ phần còn thiếu, giữ cả not nếu đề cho.', [
  ['(ask) I didn’t ask for a second opinion before I bought it. I wish I ___.', 'had asked'],
  ['(bring) We left our towels at home yesterday. I wish we ___ them.', 'had brought'],
  ['(not click) Nora opened an ad by mistake. She wishes she ___ on it.', 'had not clicked'],
  ['(take) I went the long way last night. I wish I ___ the shortcut.', 'had taken'],
  ['(book) We didn’t reserve a room. We wish we ___ one earlier.', 'had booked'],
  ['(not spill) He dropped coffee on his notes yesterday. He wishes he ___ it.', ['had not spilled', 'had not spilt']],
  ['(save) I closed the draft before saving it. I wish I ___ it first.', 'had saved'],
  ['(read) I skipped the instructions and made a mistake. I wish I ___ them first.', 'had read'],
  ['(not leave) Cora forgot her glasses at home. She wishes she ___ them there.', 'had not left'],
  ['(call) I missed the chance to speak with him yesterday. I wish I ___ him earlier.', 'had called'],
], answer => `Wish + ${answer} diễn tả mong muốn một việc trong quá khứ đã diễn ra khác đi.`);

addSet('advanced', 'perfect-modal', 'Động từ khuyết thiếu với have', 'Chọn cụm khuyết thiếu nói về quá khứ theo sắc thái trong gợi ý.', [
  ['(Chắc hẳn đã xảy ra) The food bowl is empty and there are paw prints on the bench. The cat ___ the food.', 'must have eaten', 'can’t have eaten', 'must eat', 'needn’t have eaten'],
  ['(Không thể đã xảy ra) Maya was in Dublin all week. She ___ that in-person meeting in Berlin on Tuesday.', 'can’t have attended', 'must have attended', 'may have attended', 'needn’t have attended'],
  ['(Có thể đã xảy ra, chưa chắc) I can’t find the sweater. I ___ it in a taxi yesterday.', 'might have left', 'must have left', 'can’t have left', 'needn’t have left'],
  ['(Đáng ra nên làm, nhưng đã không làm) Nobody saw the bus schedule change. I ___ the update to everyone.', 'should have sent', 'can’t have sent', 'might have sent', 'needn’t have sent'],
  ['(Đã làm, nhưng không cần) We paid for breakfast before learning it came with the room. We ___ separately.', 'needn’t have paid', 'must have paid', 'should have paid', 'can’t have paid'],
  ['(Có thể đã xảy ra, chưa chắc) The test result hasn’t come back. We ___ the form incorrectly.', 'may have filled out', 'must have filled out', 'can’t have filled out', 'should have filled out'],
  ['(Đã làm, nhưng không cần) Eva carried extra blankets to a cabin that already had plenty. She ___ them.', 'needn’t have brought', 'can’t have brought', 'should have brought', 'must have brought'],
  ['(Không thể đã xảy ra) Theo’s phone was turned off all night. He ___ our live video from that phone at midnight.', 'can’t have watched', 'must have watched', 'might have watched', 'should have watched'],
  ['(Đáng ra nên làm, nhưng đã không làm) The clerk handed the parcel to the wrong person. She ___ their name first.', 'should have checked', 'can’t have checked', 'must have checked', 'needn’t have checked'],
  ['(Chắc hẳn đã xảy ra) The ticket machine has no cash in it and logs a payout at 9:02. It ___ the cash at that time.', 'must have dispensed', 'can’t have dispensed', 'needn’t have dispensed', 'should dispense'],
], answer => `${answer} có cấu trúc động từ khuyết thiếu + have + quá khứ phân từ. Cụm này mang đúng sắc thái suy đoán, tiếc nuối hoặc việc thừa trong gợi ý.`);

addSet('advanced', 'inversion', 'Đảo ngữ câu điều kiện', 'Hoàn thành cấu trúc đảo ngữ thay cho vế if.', [
  ['___ I known about the road closure, I would have left sooner.', 'Had', 'Were', 'Should', 'Have'],
  ['___ you need another copy, ask at the front desk.', 'Should', 'Had', 'Were', 'Would'],
  ['___ the weather warmer today, we could eat outside.', 'Were', 'Have', 'Had', 'Would'],
  ['___ this coupon expired already, we would have charged the full amount.', 'Had', 'Were', 'Should', 'Would'],
  ['___ the restaurant be fully booked tonight, the café can take your group.', 'Should', 'Were', 'Did', 'Have'],
  ['___ I in your position, I would ask for a written quote first.', 'Were', 'Had', 'Should', 'Would'],
  ['___ the builders followed the plans, the windows would have lined up.', 'Had', 'Have', 'Were', 'Should'],
  ['___ anything change before Friday, I’ll phone you personally.', 'Should', 'Were', 'Had', 'Have'],
  ['___ that information public now, the news story would be easy to check.', 'Were', 'Had', 'Should', 'Would'],
  ['___ Kim remembered the passcode, she would have opened the file yesterday.', 'Had', 'Were', 'Should', 'Would'],
], answer => ({
  Had: 'Had + chủ ngữ + quá khứ phân từ thay cho if + chủ ngữ + had + quá khứ phân từ.',
  Should: 'Should + chủ ngữ + động từ nguyên mẫu nêu một khả năng có thể xảy ra.',
  Were: 'Were đứng trước chủ ngữ để diễn tả một giả định khác với thực tế hiện tại.',
})[answer]);
