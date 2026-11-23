import { lesson } from './listening-course-schema.js';

const whenDoIStart = lesson({
  id: 'b1-voa-when-do-i-start',
  level: 'B1',
  category: 'dialogue',
  accent: 'en-US',
  title: 'Công việc mới hay mất việc?',
  english: 'When Do I Start?',
  description: 'Hội thoại gốc của VOA. Theo dõi cách Anna hiểu nhầm tin từ cấp trên và lý do cô được giao vai trò mới.',
}, [
  ['Caty', 'That’s too bad. It’s really hot today.', 'Thật bất tiện quá. Hôm nay trời nóng lắm.'],
], [
  ['main', 'What is the main development in Anna’s workday?', 2, 'Sếp nói Anna sẽ ngừng đọc bản tin rồi giải thích rằng cô được giao một chương trình mới.', ['She interviews for a job at the train station.', 'She talks her boss into letting her work from home.', 'She hears a worrying message that turns into news about a new role.']],
  ['choice', 'Which kind of news does Anna ultimately ask to hear first?', 1, 'Anna ban đầu chọn tin tốt, rồi đổi ý và xin nghe tin xấu trước.', ['The good news', 'The bad news', 'News about the Metro']],
  ['true', 'Anna is walking to work because the Metro is closed.', true, 'Ngày thường Anna đi tàu điện, nhưng hôm nay tàu không hoạt động nên cô phải đi bộ.'],
  ['blank', 'Anna is told to visit her boss’s ___ when she arrives.', ['office'], 'Trong cuộc gọi, sếp bảo Anna ghé văn phòng vì có tin quan trọng.'],
  ['short', 'What kind of show will Anna work on? Give the audience or type of show.', ['a children’s show', 'children’s show', 'a kids’ show', 'kids’ show', 'a show for children', 'show for children', 'a show for kids', 'show for kids', 'children', 'kids', 'a tv show for children', 'a children’s tv show'], 'Vai trò mới là làm chương trình dành cho trẻ em.'],
  ['dictation', 'Play the excerpt and write Caty’s two sentences in response to the travel delay.', 0, 'Caty dùng “That’s too bad” để tỏ ý thông cảm với việc Anna bị trễ, rồi nhận xét về thời tiết.'],
  ['detail', 'Which pair of places does Anna mention as possible topics for the show while she is still in the office?', 2, 'Khi đang nói chuyện với sếp, Anna nghĩ tới không gian vũ trụ và đáy biển. Núi Everest là ý cô nêu sau đó.', ['A train station and a mountain', 'A local school and a forest', 'Outer space and the deep ocean']],
  ['inference', 'Why does Caty think Anna might succeed in a different role?', 1, 'Caty nêu các điểm mạnh khi Anna trò chuyện, hỏi và thể hiện cảm xúc. Những kỹ năng đó phù hợp với chương trình thiếu nhi.', ['Anna has been doing a children’s show for several years.', 'Anna can connect with people and ask engaging questions.', 'Anna has decided she will only work outdoors.']],
  ['vocabulary', 'When Anna worries that Caty is “firing” her, what does she think will happen?', 0, 'Trong bối cảnh công việc, “fire someone” nghĩa là cho ai thôi việc. Anna hiểu nhầm việc đổi nhiệm vụ thành bị cho nghỉ.', ['She will lose her job.', 'She will have to change her commute.', 'She will have to present a report about a fire.']],
  ['true', 'Anna’s new assignment starts in the same month as the office conversation.', false, 'Caty nói Anna bắt đầu vào tháng sau. Anna xác định tháng sau là tháng Bảy.'],
], [
  ['be good at', 'giỏi một việc hoặc kỹ năng', 'Sofia is good at explaining difficult ideas in simple language.', 'Sofia giỏi giải thích ý khó bằng từ ngữ đơn giản.'],
  ['assignment', 'việc hoặc nhiệm vụ được giao', 'I got a new assignment from my editor this morning.', 'Sáng nay biên tập viên giao cho tôi một nhiệm vụ mới.'],
  ['start thinking of', 'bắt đầu tìm hoặc nghĩ ra ý tưởng', 'Let’s start thinking of questions for the interview.', 'Hãy bắt đầu nghĩ các câu hỏi cho buổi phỏng vấn.'],
  ['a change of plans', 'một sự thay đổi kế hoạch', 'A change of plans means we’ll meet at the office instead.', 'Kế hoạch thay đổi nên chúng ta sẽ gặp nhau ở văn phòng.'],
]);

whenDoIStart.source = {
  label: 'VOA Learning English · Let’s Learn English Level 1 · Lesson 19',
  url: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-19-when-do-you-start/3357760.html',
  terms: 'https://learningenglish.voanews.com/p/6861.html',
  summary: [
    'Tàu điện đóng cửa giữa một ngày hè nóng ở Washington, D.C. Anna phải đi bộ đến chỗ làm và gọi để báo đến muộn. Sếp Caty bảo cô ghé văn phòng khi tới.',
    'Caty báo rằng từ tháng sau Anna sẽ ngừng đọc bản tin. Anna tưởng mình mất việc, nhưng Caty nhấn mạnh rằng cô vẫn được giữ lại. Caty đánh giá cao cách Anna đặt câu hỏi, nói chuyện với người khác và thể hiện cảm xúc.',
    'Vai trò mới của Anna là làm chương trình thiếu nhi. Cô lập tức nghĩ tới vũ trụ và đại dương, rồi được khuyến khích phát triển thêm ý tưởng. Bài khép lại với việc Anna nhận ra giá trị của những điểm mạnh riêng.',
  ],
};

export const workplaceListeningUnits = [whenDoIStart];
