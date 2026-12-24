import { cam, choice, fill, lesson, task } from './vocabulary-helpers.js';

export const advancedVocabulary = [
  lesson('B2', 'vocab-meetings-influence', 'Dẫn dắt cuộc họp',
    'Giữ cuộc họp đúng hướng, chen lời khéo và chốt việc.',
    'Điều phối một cuộc họp có ý kiến trái chiều và kết thúc bằng việc cụ thể.',
    ['You are chairing a thirty-minute meeting. Two people disagree, and one person has not spoken.', 'Bạn chủ trì cuộc họp ba mươi phút. Hai người bất đồng và một người chưa lên tiếng.'], `
phrase | Let’s park that for now. | Tạm gác việc đó lại. | Gác một chủ đề đáng bàn nhưng lạc khỏi mục tiêu. Nên ghi lại để người nêu không thấy bị gạt đi. | That’s worth discussing, but let’s park it for now. | Ý đó đáng bàn, nhưng ta tạm gác lại đã. |
phrase | Could I jump in here? | Cho tôi xen vào một chút. | Chen lời lịch sự khi người kia vừa ngắt câu. | Could I jump in here? I have the latest figures. | Cho tôi xen vào chút. Tôi có số liệu mới nhất. | If I could just add something…
collocation | get sidetracked | bị lạc đề | Dùng cho cả người và cuộc thảo luận. | We got sidetracked by the logo again. | Chúng ta lại lạc sang chuyện logo. |
phrasal | circle back to | quay lại chủ đề | Hay dùng nơi công sở Anh–Mỹ. Come back to trung tính hơn. | Let’s circle back to pricing at the end. | Cuối buổi ta quay lại chuyện giá nhé. |
collocation | reach a consensus | đạt đồng thuận | Consensus là sự đồng ý chung của cả nhóm, không nhất thiết từng người đều thích phương án. | We couldn’t reach a consensus on the date. | Chúng tôi chưa thống nhất được ngày. |
collocation | an action item | đầu việc cần làm | Mỗi đầu việc nên có người phụ trách và thời hạn. | The first action item is to call the supplier. | Đầu việc đầu tiên là gọi nhà cung cấp. |
idiom | be on the same page | hiểu giống nhau | Kiểm tra mọi người cùng cách hiểu. | Before we finish, let’s make sure we’re on the same page. | Trước khi xong, ta kiểm tra xem mọi người hiểu giống nhau chưa. |
phrase | I’d like to hear from … | Tôi muốn nghe ý kiến của … | Mời người ít nói mà không gây áp lực. | I’d like to hear from Priya, since her team will run this. | Tôi muốn nghe Priya, vì nhóm cô ấy sẽ vận hành. |
    `, [
      choice('Một ý hay nhưng ngoài mục tiêu cuộc họp. Câu nào khéo nhất?', ['That’s irrelevant.', 'Good point. Let’s park it and circle back at the end.', 'We’ll never do that.'], 'Good point. Let’s park it and circle back at the end.', 'Ghi nhận ý kiến rồi hẹn thời điểm quay lại.'),
      fill('Điền từ. Sorry, we got ___ by a side issue.', ['sidetracked'], 'Get sidetracked nghĩa là bị kéo khỏi chủ đề chính.'),
      choice('Chọn câu biến quyết định thành đầu việc rõ ràng.', ['Someone should look at it soon.', 'Ben will send the draft by Thursday.', 'It needs to be improved.'], 'Ben will send the draft by Thursday.', 'Có người làm, việc và hạn.'),
      fill('Điền động từ. It took an hour to ___ a consensus.', ['reach'], 'Consensus thường đi với reach.'),
      fill('Điền giới từ. Are we all ___ the same page?', ['on'], 'Thành ngữ dùng on.')
    ], task('Viết bốn câu bạn sẽ nói khi hai người tranh luận quá giờ: chen vào, gác lại, mời người khác và chốt việc.',
      'Could I jump in here? You’ve both raised fair points, but we’re getting sidetracked, so let’s park the design question for now. I’d like to hear from Minh, who’ll be using this every day. After that, I’ll turn what we’ve agreed into action items with names and dates.', 'Cho tôi xen vào chút. Cả hai đều có lý, nhưng ta đang lạc đề, nên tạm gác chuyện thiết kế. Tôi muốn nghe Minh, người sẽ dùng nó hằng ngày. Sau đó tôi sẽ biến điều đã thống nhất thành đầu việc có tên và hạn.', 'Ghi nhận trước khi chuyển hướng.', 'Mời đích danh kèm lý do.', 'Kết bằng bước tiếp theo.'), [cam('consensus'), cam('sidetrack')]),

  lesson('B2', 'vocab-giving-feedback', 'Góp ý và nhận góp ý',
    'Góp ý cụ thể, nhận lời phê bình và thống nhất cách sửa.',
    'Góp ý một điểm khó nói mà vẫn giữ quan hệ làm việc.',
    ['A colleague’s report was late and hard to follow. Give feedback that helps them improve.', 'Báo cáo của đồng nghiệp nộp trễ và khó theo dõi. Hãy góp ý theo cách giúp họ tiến bộ.'], `
collocation | constructive criticism | góp ý mang tính xây dựng | Chỉ ra vấn đề kèm hướng cải thiện. Criticism không đếm được. | I appreciate constructive criticism, even when it stings. | Tôi trân trọng góp ý xây dựng, dù đôi khi hơi đau. |
phrase | One thing that would help is … | Một điều sẽ có ích là … | Chuyển lỗi thành đề xuất. | One thing that would help is a short summary at the top. | Một điều sẽ có ích là đoạn tóm tắt ngắn ở đầu. |
phrase | I noticed that … | Tôi nhận thấy … | Mở bằng quan sát thay vì phán xét con người. | I noticed that the last two reports came in after the deadline. | Tôi thấy hai báo cáo gần đây nộp sau hạn. |
idiom | sugarcoat | nói giảm cho dễ nghe | Thường dùng ở phủ định khi muốn thẳng thắn. | I won’t sugarcoat it: the client was unhappy. | Tôi nói thẳng: khách hàng không vui. |
phrase | take something on board | tiếp thu | Phổ biến trong Anh–Anh. Anh–Mỹ hay nói take it to heart. | Thanks, I’ll take that on board. | Cảm ơn, tôi sẽ tiếp thu. | I’ll keep that in mind.
collocation | get defensive | phản ứng tự vệ | Tả người vội biện minh khi bị góp ý. | I got defensive at first, but she was right. | Lúc đầu tôi hơi tự ái, nhưng cô ấy đúng. |
contrast | specific / vague | cụ thể / mơ hồ | Góp ý vague khiến người nghe không biết sửa gì. | “Be clearer” is vague. “Define this term” is specific. | “Viết rõ hơn” là mơ hồ. “Định nghĩa thuật ngữ này” là cụ thể. |
phrase | Could you walk me through …? | Bạn giải thích từng bước giúp tôi … nhé? | Tìm hiểu nguyên nhân trước khi kết luận. | Could you walk me through how you prepared this? | Bạn nói giúp tôi các bước bạn chuẩn bị bản này nhé? |
    `, [
      choice('Câu mở nào tập trung vào sự việc?', ['You’re always late.', 'I noticed that the report came in on Friday instead of Wednesday.', 'You don’t care about deadlines.'], 'I noticed that the report came in on Friday instead of Wednesday.', 'Nêu quan sát kiểm chứng được, tránh always và phán xét động cơ.'),
      choice('Chọn góp ý cụ thể nhất.', ['Make it better.', 'It’s a bit confusing.', 'Move the results above the method so readers see them first.'], 'Move the results above the method so readers see them first.', 'Người nhận biết ngay phải làm gì và vì sao.'),
      fill('Điền từ. Could you walk me ___ your reasoning?', ['through'], 'Walk someone through là giải thích từng bước.'),
      fill('Điền từ. He got ___ and started making excuses.', ['defensive'], 'Get defensive tả phản ứng tự vệ.'),
      choice('Bạn đồng ý với góp ý. Chọn câu hợp.', ['Thanks, I’ll take that on board.', 'Thanks, I’ll sugarcoat it.', 'Thanks, but no comment.'], 'Thanks, I’ll take that on board.', 'Take on board là tiếp thu.')
    ], task('Góp ý cho đồng nghiệp trong bốn câu: quan sát, ảnh hưởng, câu hỏi tìm hiểu và một đề xuất.',
      'I noticed that the report came in two days late, which left the finance team with no time to check it. Could you walk me through what held it up? The analysis itself is strong. One thing that would help is sending me an outline first, so we catch problems early.', 'Tôi thấy báo cáo trễ hai ngày nên nhóm tài chính không kịp kiểm tra. Bạn nói giúp tôi điều gì làm chậm nhé? Phần phân tích thì rất tốt. Một điều sẽ có ích là gửi tôi dàn ý trước để ta phát hiện vấn đề sớm.', 'Tả hành vi, không gắn nhãn con người.', 'Có ảnh hưởng cụ thể.', 'Đề xuất làm được ngay.'), [cam('constructive'), cam('defensive')]),

  lesson('B2', 'vocab-media-news', 'Đọc và bàn về tin tức',
    'Nói về nguồn tin, thiên kiến và mức độ đáng tin.',
    'Tóm tắt một tin và đánh giá độ tin cậy của nó.',
    ['A friend shares a shocking headline. Discuss whether the story holds up before you pass it on.', 'Một người bạn gửi tiêu đề gây sốc. Hãy bàn xem tin đó có đứng vững không trước khi chia sẻ tiếp.'], `
collocation | a reliable source | nguồn đáng tin | Reliable nói có thể tin cậy qua thời gian. | Is there a reliable source for that claim? | Có nguồn đáng tin nào cho thông tin đó không? |
word | misleading | gây hiểu lầm | Từng chi tiết có thể đúng nhưng cách trình bày khiến người đọc hiểu sai. | The headline is misleading. The study only involved mice. | Tiêu đề gây hiểu lầm. Nghiên cứu chỉ làm trên chuột. |
phrase | according to | theo | Dẫn nguồn khác. Không dùng cho ý kiến bản thân, không nói according to me. | According to the report, sales fell in May. | Theo báo cáo, doanh số giảm trong tháng Năm. |
collocation | take something out of context | tách khỏi ngữ cảnh | Nói về trích dẫn bị cắt khiến đổi nghĩa. | Her words were taken out of context. | Lời cô ấy bị cắt khỏi ngữ cảnh. |
phrasal | play down | nói giảm mức nghiêm trọng | Trái nghĩa là exaggerate hoặc play up. | The company played down the risks. | Công ty nói giảm các rủi ro. |
word | allegedly | được cho là | Dùng khi điều đó chưa được chứng minh. | He allegedly copied the files. | Anh ta bị cho là đã sao chép tệp. |
collocation | widespread criticism | làn sóng chỉ trích | Widespread nói phạm vi rộng. Hay đi với support, concern. | The plan drew widespread criticism. | Kế hoạch vấp phải chỉ trích rộng rãi. |
phrase | It doesn’t hold up. | Lập luận đó không đứng vững. | Nói bằng chứng hoặc lý lẽ yếu khi xem kỹ. | The theory doesn’t hold up once you check the dates. | Giả thuyết đó không đứng vững khi kiểm tra ngày tháng. |
    `, [
      choice('Bạn muốn nêu ý kiến của mình. Chọn câu đúng.', ['According to me, it’s unfair.', 'In my opinion, it’s unfair.', 'According my opinion, it’s unfair.'], 'In my opinion, it’s unfair.', 'According to chỉ dẫn nguồn khác.'),
      choice('Vụ việc chưa có kết luận. Chọn từ phù hợp. He ___ took the money.', ['obviously', 'allegedly', 'clearly'], 'allegedly', 'Allegedly cho biết điều này chưa được chứng minh.'),
      fill('Điền từ. That quote was taken out of ___.', ['context'], 'Out of context là tách khỏi ngữ cảnh.'),
      fill('Điền từ. The minister tried to play ___ the problem.', ['down'], 'Play down là nói giảm mức nghiêm trọng.'),
      choice('Số liệu đúng nhưng biểu đồ khiến người xem hiểu sai.', ['The chart is false.', 'The chart is misleading.', 'The chart is unreliable to read.'], 'The chart is misleading.', 'Misleading nói hiệu ứng gây hiểu sai, không nhất thiết số liệu sai.')
    ], task('Tóm tắt một tin bạn đọc gần đây trong bốn câu, dẫn nguồn và nói một điểm bạn còn nghi ngờ.',
      'According to a local paper, the new bus lane has cut travel times by a fifth. That sounds impressive, but the headline is slightly misleading: the figure covers a single route in the school holidays. I’d want to see data from a normal month. If the result holds up, it’s a strong argument for expanding the scheme.', 'Theo một tờ báo địa phương, làn xe buýt mới giảm một phần năm thời gian đi lại. Nghe ấn tượng, nhưng tiêu đề hơi gây hiểu lầm: con số chỉ tính một tuyến trong kỳ nghỉ của học sinh. Tôi muốn xem số liệu của một tháng bình thường. Nếu kết quả vẫn đứng vững thì đó là lý lẽ mạnh để mở rộng.', 'Dẫn nguồn bằng according to.', 'Tách thông tin khỏi nhận định.', 'Nêu dữ liệu nào sẽ giúp kiểm tra.'), [cam('misleading'), cam('allegedly')]),

  lesson('B2', 'vocab-technology-work', 'Công nghệ thay đổi công việc',
    'Bàn lợi ích, rủi ro và cách thích nghi.',
    'Trình bày quan điểm cân bằng về một công cụ mới.',
    ['Your company is introducing an AI assistant. Some colleagues are excited, others are worried.', 'Công ty bạn sắp dùng một trợ lý AI. Người thì háo hức, người thì lo.'], `
collocation | streamline a process | tinh gọn quy trình | Bỏ bước thừa để nhanh hơn. | The tool streamlined our booking process. | Công cụ đó giúp quy trình đặt chỗ gọn hơn. |
phrase | free up time | giải phóng thời gian | Theo sau có thể là for hoặc to. | Automating reports frees up time for clients. | Tự động hóa báo cáo giúp có thêm thời gian cho khách. |
phrasal | phase out | loại bỏ dần | Trái nghĩa là phase in. | They’re phasing out the old system. | Họ đang bỏ dần hệ thống cũ. |
contrast | replace / complement | thay thế / bổ trợ | Complement viết với e nghĩa là làm cho trọn vẹn. Compliment là lời khen. | The software should complement our judgment, not replace it. | Phần mềm nên bổ trợ cho phán đoán của ta, không thay thế. |
collocation | a steep learning curve | giai đoạn đầu khó học | Nói phải học nhiều trong thời gian ngắn. | There’s a steep learning curve, but it pays off. | Lúc đầu khó học nhưng bõ công. |
word | drawback | mặt hạn chế | Gần nghĩa với disadvantage. Đi với to hoặc of. | The main drawback is the cost. | Hạn chế chính là chi phí. |
collocation | raise concerns about | nêu lo ngại về | Trang trọng vừa phải, hợp họp hành. | Staff raised concerns about privacy. | Nhân viên nêu lo ngại về quyền riêng tư. |
idiom | get the hang of | bắt đầu quen tay | Theo sau là danh từ hoặc -ing. | It took me a week to get the hang of it. | Tôi mất một tuần mới quen. |
    `, [
      choice('Chọn từ đúng. The wine ___ the meal perfectly.', ['compliments', 'complements', 'complains'], 'complements', 'Complement là bổ trợ, hợp với nhau.'),
      fill('Điền từ. The old cards will be phased ___ by June.', ['out'], 'Phase out là bỏ dần.'),
      choice('Bạn đã dùng thạo công cụ mới sau vài ngày.', ['I’ve got the hang of it.', 'I’ve hung on it.', 'I’ve got a steep curve.'], 'I’ve got the hang of it.', 'Get the hang of là quen cách làm.'),
      fill('Điền giới từ. Several people raised concerns ___ data security.', ['about', 'over'], 'Raise concerns about là cách kết hợp thông dụng, over cũng dùng được.'),
      fill('Điền từ. This would free ___ two hours a day.', ['up'], 'Free up nghĩa là giải phóng thời gian hoặc chỗ.')
    ], task('Nêu quan điểm về một công cụ mới ở nơi làm hoặc trường học: một lợi ích, một hạn chế và một điều kiện.',
      'An AI assistant could free up time by drafting routine emails. The main drawback is that people may stop checking what it writes. I’d support it as long as it complements our judgment, and as long as there’s training, because there’s a steep learning curve for some of the team.', 'Trợ lý AI có thể giải phóng thời gian nhờ soạn nháp thư thường ngày. Hạn chế chính là mọi người có thể thôi kiểm tra nội dung. Tôi ủng hộ miễn là nó bổ trợ cho phán đoán của ta và có đào tạo, vì với vài người giai đoạn đầu khá khó.', 'Có cả lợi ích và hạn chế.', 'Điều kiện nêu rõ bằng as long as.', 'Tránh khẳng định tuyệt đối.'), [cam('streamline'), cam('drawback'), cam('complement')]),

  lesson('C1', 'vocab-diplomatic-language', 'Nói khéo khi bất đồng',
    'Điều chỉnh lực của câu nói, giữ thể diện cho người nghe.',
    'Phản đối một đề xuất của cấp trên mà vẫn rõ lập trường.',
    ['Your director proposes launching a month early. You think it is a mistake, and others are listening.', 'Giám đốc đề xuất ra mắt sớm một tháng. Bạn cho rằng đó là sai lầm, và có nhiều người đang nghe.'], `
phrase | With all due respect, … | Với tất cả sự tôn trọng, … | Báo trước lời phản đối mạnh. Dễ nghe gay gắt nên dùng dè dặt. | With all due respect, the figures don’t support that. | Với tất cả sự tôn trọng, số liệu không ủng hộ điều đó. |
phrase | I wonder whether … | Tôi tự hỏi liệu … | Biến lời phê bình thành câu hỏi mở. | I wonder whether we’re underestimating the testing phase. | Tôi tự hỏi liệu ta có đang đánh giá thấp khâu thử nghiệm. |
collocation | have reservations about | còn e ngại về | Nhẹ hơn disagree nhưng người nghe hiểu là chưa đồng ý. | I have reservations about the timeline. | Tôi còn e ngại về tiến độ. |
phrase | to put it mildly | nói nhẹ nhàng là vậy | Ngầm báo sự thật nặng hơn lời nói. | The reaction was lukewarm, to put it mildly. | Phản ứng khá hờ hững, nói nhẹ là vậy. |
word | tentative | dè dặt, tạm thời | Dùng cho kế hoạch, kết luận chưa chắc. | We’ve reached a tentative agreement. | Chúng tôi đạt được một thỏa thuận tạm thời. |
collocation | concede a point | thừa nhận một điểm | Nhượng bộ có chọn lọc giúp lập luận còn lại thêm sức nặng. | I’ll concede that point, but the main problem remains. | Tôi thừa nhận điểm đó, nhưng vấn đề chính vẫn còn. |
idiom | read the room | nắm bắt không khí | Nhận ra tâm trạng chung trước khi nói. | He joked about layoffs and failed to read the room. | Anh ta đùa chuyện sa thải và không hiểu không khí lúc đó. |
contrast | blunt / candid | thẳng đến mức thô / thẳng thắn chân thành | Candid thường mang nghĩa tích cực. Blunt có thể gây khó chịu. | Her candid advice helped. His blunt reply didn’t. | Lời khuyên thẳng thắn của cô ấy có ích. Câu trả lời cộc lốc của anh ấy thì không. |
    `, [
      choice('Câu nào phản đối nhẹ nhất mà vẫn rõ?', ['That’s a terrible idea.', 'I have some reservations about launching early.', 'Whatever you think is best.'], 'I have some reservations about launching early.', 'Câu này báo hiệu bất đồng mà chưa đối đầu. Lựa chọn cuối giấu mất lập trường.'),
      choice('“The food was not great, to put it mildly.” Người nói nghĩ gì?', ['Món ăn tạm được.', 'Món ăn rất tệ.', 'Món ăn vị nhạt.'], 'Món ăn rất tệ.', 'To put it mildly báo rằng thực tế nặng hơn lời nói.'),
      fill('Điền từ. I’ll ___ that point, but my concern still stands.', ['concede'], 'Concede a point là thừa nhận một điểm trong tranh luận.'),
      fill('Điền từ. I wonder ___ we’ve considered the cost.', ['whether', 'if'], 'I wonder whether hoặc if mở câu hỏi gián tiếp.'),
      choice('Lời khen dành cho người nói thật với thiện ý.', ['Thanks for being so blunt.', 'Thanks for being so candid.', 'Thanks for being so tentative.'], 'Thanks for being so candid.', 'Candid mang sắc thái tích cực.')
    ], task('Phản hồi đề xuất ra mắt sớm trong bốn đến năm câu: thừa nhận một điểm đúng, nêu e ngại, đưa phương án khác.',
      'I’ll concede that launching early would put us ahead of our competitors. That said, I have reservations about the timeline, given that two critical tests haven’t started. I wonder whether a limited release in the first month would give us the publicity without the risk. If it goes well, we could bring the full launch forward.', 'Tôi thừa nhận ra mắt sớm giúp ta đi trước đối thủ. Dù vậy tôi e ngại về tiến độ, vì hai khâu thử quan trọng chưa bắt đầu. Tôi tự hỏi liệu ra mắt giới hạn trong tháng đầu có mang lại độ phủ mà không kèm rủi ro. Nếu ổn, ta có thể đẩy sớm đợt ra mắt đầy đủ.', 'Nhượng bộ thật, không cho có.', 'Lý do dựa trên sự việc.', 'Phương án khác đáp ứng cùng mục tiêu.'), [cam('reservation'), cam('concede'), cam('candid')]),

  lesson('C1', 'vocab-cause-consequence', 'Lý giải nguyên nhân phức tạp',
    'Phân biệt nguyên nhân, yếu tố góp phần và tương quan.',
    'Giải thích một hiện tượng có nhiều nguyên nhân mà không đơn giản hóa.',
    ['A city’s cafés are closing even though more people work remotely. Explain what might be going on.', 'Quán cà phê trong thành phố đóng cửa dù nhiều người làm việc từ xa hơn. Hãy lý giải điều có thể đang xảy ra.'], `
collocation | stem from | bắt nguồn từ | Chủ ngữ là hệ quả. Không dùng dạng bị động. | Much of the confusion stems from the unclear label. | Phần lớn sự nhầm lẫn bắt nguồn từ nhãn không rõ. |
collocation | a contributing factor | yếu tố góp phần | Một trong nhiều nguyên nhân, không phải nguyên nhân duy nhất. | Rising rent was a contributing factor. | Tiền thuê tăng là một yếu tố góp phần. |
word | exacerbate | làm trầm trọng thêm | Tân ngữ là vấn đề đã tồn tại từ trước. Trang trọng hơn make worse. | The delay exacerbated an already tense situation. | Sự chậm trễ làm tình hình vốn căng càng thêm căng. |
word | inadvertently | vô tình | Hệ quả không chủ đích. Cẩn trọng khi nói về lỗi. | The policy inadvertently rewarded late payments. | Chính sách vô tình khuyến khích trả chậm. |
collocation | a knock-on effect | tác động dây chuyền | Thiên về Anh–Anh. Anh–Mỹ hay nói ripple effect. | School closures had a knock-on effect on local shops. | Trường đóng cửa kéo theo tác động dây chuyền tới cửa hàng quanh đó. |
contrast | correlation / causation | tương quan / quan hệ nhân quả | Hai thứ cùng thay đổi chưa chứng tỏ thứ này gây ra thứ kia. | The data show a correlation, not causation. | Dữ liệu cho thấy tương quan, chưa phải nhân quả. |
phrase | be attributed to | được cho là do | Người viết ghi nhận cách giải thích mà chưa hẳn bảo đảm. | The drop has been attributed to bad weather. | Mức giảm được cho là do thời tiết xấu. |
idiom | the tip of the iceberg | phần nổi của tảng băng | Vấn đề thấy được chỉ là phần nhỏ. | These complaints are just the tip of the iceberg. | Những khiếu nại này chỉ là phần nổi. |
    `, [
      choice('Bán kem và số vụ say nắng cùng tăng. Kết luận nào hợp lý?', ['Ice cream causes heatstroke.', 'The two are correlated, probably because of hot weather.', 'Heatstroke causes ice cream sales.'], 'The two are correlated, probably because of hot weather.', 'Một yếu tố thứ ba có thể giải thích cả hai.'),
      choice('Chọn câu đúng ngữ pháp.', ['The problem is stemmed from poor planning.', 'The problem stems from poor planning.', 'Poor planning stems from the problem’s cause of it.'], 'The problem stems from poor planning.', 'Stem from dùng ở dạng chủ động.'),
      fill('Điền từ. The success has been attributed ___ good timing.', ['to'], 'Attribute something to một nguyên nhân.'),
      choice('Tiếng ồn vốn đã có, nay công trình làm nó tệ hơn.', ['The construction exacerbated the noise problem.', 'The construction inadvertently the noise.', 'The construction attributed the noise.'], 'The construction exacerbated the noise problem.', 'Exacerbate cần một vấn đề có sẵn.'),
      fill('Điền từ. High rent was a contributing ___, not the only cause.', ['factor'], 'A contributing factor là yếu tố góp phần.')
    ], task('Giải thích một xu hướng bạn quan sát được trong năm câu: hai yếu tố, một hệ quả phụ và một điều còn chưa chắc.',
      'The closures seem to stem from several pressures rather than one. Rising rent was a contributing factor, and fewer morning commuters exacerbated the problem. Remote workers do visit, but they stay longer and order less, so a full room may inadvertently mean lower sales. This has had a knock-on effect on nearby bakeries. The timing suggests a link, although correlation alone doesn’t settle the question.', 'Việc đóng cửa có vẻ bắt nguồn từ nhiều áp lực. Tiền thuê tăng góp phần, và ít người đi làm buổi sáng khiến vấn đề nặng hơn. Người làm từ xa có đến, nhưng ngồi lâu và gọi ít, nên quán đông có thể vô tình đồng nghĩa doanh thu thấp. Điều này kéo theo các tiệm bánh gần đó. Thời điểm gợi ý có liên hệ, dù chỉ tương quan thì chưa đủ kết luận.', 'Không quy về một nguyên nhân duy nhất.', 'Dùng đúng hướng của stem from.', 'Tách tương quan khỏi nhân quả.'), [cam('stem-from'), cam('exacerbate'), cam('causation')]),

  lesson('C1', 'vocab-idioms-in-context', 'Thành ngữ dùng đúng lúc',
    'Hiểu sắc thái, mức độ thân mật và rủi ro khi dùng thành ngữ.',
    'Dùng hai thành ngữ tự nhiên trong một câu chuyện ở nơi làm.',
    ['A colleague asks how the big client presentation went. Tell the story in an informal but professional way.', 'Đồng nghiệp hỏi buổi thuyết trình với khách lớn thế nào. Hãy kể thân mật nhưng vẫn chuyên nghiệp.'], `
idiom | play it by ear | tùy cơ ứng biến | Chưa định trước mà quyết theo tình hình. | We don’t have an agenda, so let’s play it by ear. | Ta không có chương trình cụ thể, cứ tùy cơ ứng biến. |
idiom | the elephant in the room | chuyện ai cũng biết mà không ai nói | Vấn đề lớn bị né tránh. | Nobody mentioned the budget, which was the elephant in the room. | Không ai nhắc đến ngân sách, dù ai cũng biết đó là vấn đề. |
idiom | bite the bullet | cắn răng làm việc khó | Chấp nhận điều khó chịu không thể tránh. | We bit the bullet and rewrote the whole thing. | Chúng tôi cắn răng viết lại toàn bộ. |
idiom | go off on a tangent | lan man sang chuyện khác | Tangent là hướng lệch khỏi chủ đề chính. | He went off on a tangent about parking. | Anh ấy lan man sang chuyện đỗ xe. |
idiom | cut corners | làm ẩu cho nhanh | Hàm ý chê: bỏ qua bước quan trọng để tiết kiệm. | They cut corners on safety. | Họ làm ẩu khâu an toàn. |
idiom | be a double-edged sword | là con dao hai lưỡi | Vừa có lợi vừa có hại. Gần với cách nói tiếng Việt. | Flexibility is a double-edged sword. | Sự linh hoạt là con dao hai lưỡi. |
idiom | touch base | liên lạc nhanh để cập nhật | Phổ biến ở công sở, nhưng lặp nhiều nghe sáo. | Let’s touch base on Thursday. | Thứ Năm ta trao đổi nhanh nhé. | Let’s catch up briefly on Thursday.
idiom | by the skin of one’s teeth | suýt soát | Vừa đủ thành công trong gang tấc. | We made the deadline by the skin of our teeth. | Chúng tôi kịp hạn trong gang tấc. |
    `, [
      choice('Đội xây bỏ bước kiểm tra để xong sớm.', ['They cut corners.', 'They bit the bullet.', 'They touched base.'], 'They cut corners.', 'Cut corners hàm ý làm tắt ở khâu quan trọng.'),
      choice('Ở đâu nên tránh thành ngữ như “by the skin of our teeth”?', ['Tin nhắn cho đồng nghiệp thân', 'Hợp đồng gửi khách quốc tế', 'Câu chuyện lúc ăn trưa'], 'Hợp đồng gửi khách quốc tế', 'Văn bản pháp lý và người đọc không bản ngữ cần nghĩa trực tiếp.'),
      fill('Điền từ. We have no plan yet. Let’s play it by ___.', ['ear'], 'Play it by ear nghĩa là tùy tình hình.'),
      fill('Điền từ. Fame is a double-edged ___.', ['sword'], 'Double-edged sword là con dao hai lưỡi.'),
      choice('Mọi người lặng đi vì không ai nhắc đến việc sếp vừa nghỉ.', ['It was the tip of the iceberg.', 'It was the elephant in the room.', 'It was by the skin of our teeth.'], 'It was the elephant in the room.', 'Điều ai cũng biết nhưng không ai nói ra.')
    ], task('Kể một buổi làm việc căng thẳng trong năm câu, dùng đúng hai thành ngữ và kết bằng một nhận xét trực tiếp.',
      'It went well, but only by the skin of our teeth. The projector died, so we had to play it by ear for ten minutes. Then the client asked about the price increase, which had been the elephant in the room all morning. Once we’d explained it openly, the mood changed. Next time I’d raise it first.', 'Ổn, nhưng chỉ trong gang tấc. Máy chiếu hỏng nên chúng tôi phải ứng biến mười phút. Rồi khách hỏi về việc tăng giá, chuyện cả buổi sáng ai cũng biết mà không ai nói. Khi chúng tôi giải thích cởi mở thì không khí đổi hẳn. Lần sau tôi sẽ nêu nó trước.', 'Thành ngữ khớp tình huống.', 'Không nhồi quá hai hoặc ba thành ngữ.', 'Câu cuối nói thẳng, dễ hiểu.'), [cam('play-it-by-ear'), cam('cut-corners')]),

  lesson('C1', 'vocab-academic-synthesis', 'Tổng hợp nguồn học thuật',
    'Dẫn lời, so sánh lập trường và chỉ ra khoảng trống.',
    'Viết một đoạn tổng hợp hai nguồn có quan điểm khác nhau.',
    ['Two articles disagree about homework. Synthesize them for a seminar without simply listing each one.', 'Hai bài báo bất đồng về bài tập về nhà. Hãy tổng hợp cho buổi thảo luận mà không chỉ liệt kê từng bài.'], `
contrast | argue / claim / demonstrate | lập luận / khẳng định / chứng minh | Động từ dẫn cho thấy bạn đánh giá bằng chứng ra sao. Claim có thể ngầm nghi ngờ, demonstrate công nhận bằng chứng mạnh. | Lee argues that timing matters; the trial demonstrates it. | Lee lập luận rằng thời điểm quan trọng; thử nghiệm chứng minh điều đó. |
collocation | a growing body of research | ngày càng nhiều nghiên cứu | Dùng khi có nhiều nghiên cứu thật và nên dẫn vài nguồn. | A growing body of research links sleep to memory. | Ngày càng nhiều nghiên cứu gắn giấc ngủ với trí nhớ. |
phrase | in line with | phù hợp với | So kết quả với điều đã biết hoặc dự đoán. | These findings are in line with earlier work. | Kết quả này phù hợp với các nghiên cứu trước. |
word | whereas | trong khi | Nối hai vế tương phản trong một câu. | Smith measures grades, whereas Cole measures motivation. | Smith đo điểm số, trong khi Cole đo động lực. |
word | overlook | bỏ sót | Khác với oversee là giám sát. | Both studies overlook family circumstances. | Cả hai nghiên cứu bỏ sót hoàn cảnh gia đình. |
collocation | shed light on | làm sáng tỏ | Góp phần giải thích, chưa hẳn trả lời trọn vẹn. | Interviews could shed light on the difference. | Phỏng vấn có thể làm rõ sự khác biệt. |
collocation | warrant further study | đáng được nghiên cứu thêm | Warrant nghĩa là đủ lý do để làm gì. Nên nói rõ nghiên cứu điều gì. | The effect on younger pupils warrants further study. | Ảnh hưởng lên học sinh nhỏ đáng được nghiên cứu thêm. |
word | nuanced | có sắc thái, nhiều tầng | Khen lập luận không đơn giản hóa. | The report offers a more nuanced picture. | Báo cáo đưa ra bức tranh nhiều tầng hơn. |
    `, [
      choice('Nghiên cứu có dữ liệu rất mạnh. Động từ nào công nhận điều đó?', ['claims', 'demonstrates', 'suggests vaguely'], 'demonstrates', 'Demonstrate cho biết bạn coi bằng chứng là thuyết phục.'),
      choice('Chọn câu tổng hợp, không chỉ liệt kê.', ['Smith wrote about homework. Cole wrote about homework.', 'Both value practice, but Smith measures grades, whereas Cole measures motivation.', 'Smith is good and Cole is bad.'], 'Both value practice, but Smith measures grades, whereas Cole measures motivation.', 'Câu này nêu điểm chung rồi chỉ ra chỗ khác nhau.'),
      fill('Điền từ. The results are in ___ with previous findings.', ['line', 'keeping'], 'In line with nghĩa là phù hợp với.'),
      fill('Điền từ. The letters shed ___ on her early life.', ['light'], 'Shed light on là làm sáng tỏ.'),
      choice('Nghiên cứu quên tính đến thu nhập. Chọn câu đúng.', ['It overlooks income.', 'It oversees income.', 'It looks over to income.'], 'It overlooks income.', 'Overlook là bỏ sót, oversee là giám sát.')
    ], task('Viết đoạn năm câu tổng hợp hai quan điểm về một vấn đề giáo dục hoặc công việc.',
      'Both authors accept that practice matters, yet they define success differently. Smith argues that regular homework raises grades, whereas Cole is concerned with motivation, which grades may not capture. Their findings are therefore less contradictory than they first appear. Neither, however, considers how much support pupils have at home. That gap warrants further study, since it could shed light on why the same task helps some pupils and discourages others.', 'Cả hai tác giả đều công nhận luyện tập quan trọng, nhưng định nghĩa thành công khác nhau. Smith lập luận bài tập đều đặn nâng điểm số, trong khi Cole quan tâm động lực, điều mà điểm số có thể không phản ánh. Vì vậy kết quả của họ ít mâu thuẫn hơn vẻ ngoài. Tuy nhiên không ai xét học sinh được hỗ trợ ở nhà đến đâu. Khoảng trống đó đáng nghiên cứu thêm, vì nó có thể lý giải tại sao cùng một bài tập giúp em này mà làm nản em khác.', 'Mở bằng điểm chung.', 'Chọn động từ dẫn có chủ đích.', 'Nêu một khoảng trống cụ thể.'), [cam('whereas'), cam('nuanced'), cam('warrant')]),
];
