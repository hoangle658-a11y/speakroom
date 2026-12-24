import { lessons as originalLessons } from './dialogue-catalog.js';
import { foundationChat } from './dialogue-chat-foundations.js';
import { dailyChat } from './dialogue-chat-daily.js';
import { line } from './dialogue-chat-lines.js';
import { taskChat } from './dialogue-chat-tasks.js';
import { decisionChat, streetChat, workChat } from './dialogue-chat-street.js';
import { upperChat } from './dialogue-chat-upper.js';
import { extraRoutes } from './dialogue-chat-routes.js';

const bands = {
  introductions: 'A1', coffee: 'A1', directions: 'A1', shopping: 'A1', 'daily-life': 'A1',
  weekend: 'A2', airport: 'A2', phone: 'A2', interview: 'B2', opinions: 'B2', presentation: 'C1',
  'hospitality-restaurant-welcome': 'A2', 'hospitality-hotel-check-in': 'A2',
  'hospitality-ordering': 'B1', 'hospitality-payment': 'A2', 'hospitality-long-stay': 'B1',
  'hospitality-extension': 'B1', 'hospitality-service-recovery': 'B2',
  'hospitality-restaurant-recovery': 'B2', 'extra-c-library-study': 'A2',
  'extra-c-send-package': 'A2', 'extra-c-laundromat': 'A1', 'extra-c-city-bike-rental': 'A2',
  'extra-c-roommate-dinner': 'A2', 'extra-c-hotel-comfort-request': 'A2',
  'extra-c-restaurant-takeout-desk': 'B1', 'extra-c-accessible-conference': 'C1',
  'extra-c-project-near-miss': 'C1', 'extra-c-hotel-water-leak': 'B2',
  'extra-c-restaurant-event-count': 'C1',
};
const levels = { A1: 'beginner', A2: 'beginner', B1: 'intermediate', B2: 'advanced', C1: 'advanced' };
const branches = {
  introductions: [
    [3, /\b(?:music|songs?|guitar|piano|singing)\b/i, 'I listen to music on the way to class. It wakes me up better than coffee.', 'Mình nghe nhạc trên đường đến lớp. Còn tỉnh hơn uống cà phê.',
      line(['What kind of music do you like?', 'Bạn thích thể loại nhạc nào?'], ['I usually listen to pop music.', 'Mình thường nghe nhạc pop.'], ['I like jazz when I need to relax.', 'Lúc muốn thư giãn mình thích nghe jazz.'], /\b(?:pop|jazz|rock|classical|hip.?hop|country|listen|like|enjoy|music|songs?|band)\b/i, 'Nói thể loại hoặc ca sĩ bạn thường nghe. “I like…” và “I usually listen to…” đều được.', ['Thanks for the idea. I’ll find something to listen to on the way home.', 'Cảm ơn bạn gợi ý. Mình sẽ tìm nhạc nghe trên đường về.'])],
    [3, /\b(?:badminton|football|soccer|sports?|tennis|running|walks?|cycling|swimming)\b/i, 'I try to get outside after class, even if it’s just for a little while.', 'Mình cố ra ngoài sau giờ học, dù chỉ một lúc.',
      line(['Do you usually do that with friends or on your own?', 'Bạn thường làm việc đó với bạn bè hay một mình?'], ['I usually go with a friend from class.', 'Mình thường đi với một bạn cùng lớp.'], ['On my own most of the time.', 'Phần lớn là mình tự đi.'], /\b(?:friend|friends|team|alone|on my own|by myself|with|sometimes)\b/i, 'Nói cùng ai hoặc dùng “on my own” nếu bạn thường làm một mình.', ['That makes me want to make more time for it.', 'Nghe vậy mình muốn dành thêm thời gian cho việc đó.'])],
    [3, /\b(?:cook(?:ing)?|bake|baking|recipes?)\b/i, 'I like cooking, too. My kitchen usually looks like I cooked for twelve.', 'Mình cũng thích nấu ăn. Bếp mình thường trông như vừa nấu cho mười hai người.',
      line(['What’s something you like to make?', 'Bạn thích làm món gì?'], ['I like making noodle soup.', 'Mình thích nấu mì nước.'], ['I make banana bread on Sundays.', 'Mình làm bánh mì chuối vào Chủ nhật.'], /\b(?:make|making|cook|bake|noodles?|bread|rice|cake|soup|pasta|salad|chicken)\b/i, 'Gọi tên một món, chẳng hạn “I make soup.”', ['That sounds good. I’m getting hungry now.', 'Nghe ngon đấy. Giờ mình thấy đói rồi.'])],
  ],
  coffee: [
    [2, /\b(?:to go|take ?away|take ?out|take it with me)\b/i, 'To go. I’ll put a lid on it so it’s easy to carry.', 'Mang đi nhé. Mình đậy nắp cho dễ cầm.',
      line(['That’ll be four dollars. Would you like to tap your card or pay cash?', 'Tổng cộng bốn đô. Bạn muốn chạm thẻ hay trả tiền mặt?'], ['I’ll tap my card, please.', 'Mình chạm thẻ nhé.'], ['Cash is fine. Here you go.', 'Tiền mặt được rồi. Gửi bạn này.'], /\b(?:card|cash|tap|contactless|phone|here you go|here you are)\b/i, 'Chọn cách thanh toán, như “I’ll pay by card.”', ['Thanks. I can get your drink started now.', 'Cảm ơn. Mình có thể bắt đầu pha đồ uống rồi.'])],
  ],
  weekend: [
    [2, /\b(?:cinema|movies?|films?)\b/i, 'A movie sounds good. I haven’t been to the cinema in weeks.', 'Đi xem phim hay đó. Mấy tuần rồi mình chưa ra rạp.',
      line(['Shall we meet at the cinema entrance or grab a snack next door first?', 'Mình gặp ở cửa rạp hay ăn nhẹ bên cạnh trước?'], ['Let’s meet at the cinema entrance.', 'Gặp nhau ở cửa rạp đi.'], ['Let’s grab a snack first.', 'Ăn nhẹ trước đi.'], /\b(?:cinema|entrance|snack|first|next door|meet)\b/i, 'Chọn gặp ở cửa rạp hoặc ăn nhẹ trước.', ['Sounds good. I’ll message you when I’m on my way.', 'Được đó. Mình nhắn bạn lúc đang tới.'])],
  ],
  airport: [
    [2, /\bwindow\b/i, 'I’ve put you by the window. The view after takeoff should be nice today.', 'Tôi xếp bạn ngồi cạnh cửa sổ. Hôm nay cất cánh chắc nhìn đẹp.',
      line(['I can print your boarding pass, or you can keep it on your phone. Which is easier?', 'Tôi có thể in thẻ lên máy bay, hoặc bạn dùng trên điện thoại. Cách nào tiện hơn?'], ['Could you print it, please?', 'Bạn in giúp tôi nhé?'], ['My phone is fine, thanks.', 'Dùng điện thoại được rồi, cảm ơn.'], /\b(?:print|paper|phone|digital|mobile|email)\b/i, 'Chọn thẻ in giấy hoặc thẻ trên điện thoại.', ['All right. You’re checked in.', 'Được rồi. Bạn đã làm thủ tục xong.'])],
  ],
  'hospitality-hotel-check-in': [
    [1, /\b(?:passport|identification|id)\b/i, 'Here’s my passport. The booking is for three nights, right?', 'Hộ chiếu của tôi đây. Tôi đặt ba đêm đúng không?',
      line(['Also, could you remind me when breakfast starts and finishes?', 'Bạn nhắc giúp tôi bữa sáng bắt đầu và kết thúc lúc nào nhé?'], ['Breakfast is from seven to ten in the dining room.', 'Bữa sáng từ bảy đến mười giờ ở phòng ăn ạ.'], ['We serve breakfast from seven until ten.', 'Bên em phục vụ bữa sáng từ bảy đến mười giờ ạ.'], /\b(?:7|seven)\b.{0,30}\b(?:10|ten)\b/i, 'Trả lời đầy đủ khung giờ từ bảy đến mười giờ.', ['Great, I can have breakfast before my first meeting.', 'Hay quá, tôi có thể ăn sáng trước cuộc họp đầu tiên.'])],
  ],
};

function calibrate(lesson) {
  const cefr = bands[lesson.id];
  const additional = extraRoutes[lesson.id];
  const routes = [...(branches[lesson.id] ?? []), ...(additional ? [additional] : [])];
  const turns = lesson.turns.map((turn, index) => {
    const followups = routes.filter(([at]) => at === index);
    if (!followups.length) return turn;
    return { ...turn, followups: followups.map(([, when, en, vi, next]) => ({ when, en, vi, next })) };
  });
  return { ...lesson, cefr, level: levels[cefr], turns };
}

export const chatLessons = [
  ...originalLessons.map(calibrate), ...foundationChat, ...dailyChat, ...taskChat,
  ...streetChat, ...workChat, ...decisionChat,
  ...upperChat,
];
