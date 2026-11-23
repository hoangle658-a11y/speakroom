import { lesson } from './listening-course-schema.js';

const unit = lesson({
  id: 'b2-voa-which',
  level: 'B2',
  category: 'podcast',
  accent: 'en-US',
  title: 'Ask a Teacher · In which và to which',
  english: 'In Which and To Which',
  description: 'Nghe trọn một mục hỏi đáp của VOA có giọng người thật. Chú ý sự khác biệt giữa ví dụ, số liệu và lời khuyên.',
}, [
  ['VOA · Dictation', 'The most often used prepositions with which are in and to.', 'Hai giới từ thường dùng nhất với which là in và to.'],
], [
  ['main', 'What is the main purpose of this episode?', 1, 'Chương trình giải đáp cách chọn giới từ với which và minh họa bằng những cụm thường gặp.', ['To explain how to write a letter to a teacher', 'To discuss prepositions used before which', 'To describe how a language corpus is built']],
  ['detail', 'Where does the listener who sent the question live?', 2, 'Phần đọc thư giới thiệu người hỏi đến từ Nhật Bản.', ['Canada', 'Uruguay', 'Japan']],
  ['true', 'The speaker says these preposition-plus-which forms are used mostly in written English.', true, 'Điểm được nhấn mạnh là các cấu trúc này thường thấy hơn trong tiếng Anh viết.'],
  ['blank', 'In the corpus mentioned, in occurs about ___ times as often as to in this construction.', ['five', '5'], 'Số liệu chương trình nêu là in được ghi nhận với tần suất gấp năm lần to trong nhóm cấu trúc này.'],
  ['short', 'Which two prepositions are the focus of the answer? Write both.', ['in and to', 'to and in', 'in, to', 'to, in', 'in to', 'to in', 'in & to', 'to & in'], 'Người trả lời lấy in và to làm hai trọng tâm rồi đưa ví dụ cho từng cụm.'],
  ['dictation', 'Listen to this excerpt and type the full sentence.', 0, 'Chú ý cụm the most often used và vị trí with which ngay sau danh từ prepositions.'],
  ['vocabulary', 'What does “extent” refer to in the climate example?', 0, 'Extent ở đây là mức độ có thể ngăn tác động, thay vì chỉ một phương pháp cụ thể.', ['The degree to which something happens', 'The exact location of an event', 'The time when a report was written']],
  ['detail', 'Who are unhappy in the example about the trainer?', 1, 'Ví dụ dùng fans, những người không hài lòng với cách huấn luyện viên nói về đội.', ['The players', 'The fans', 'The referees']],
  ['inference', 'Does the frequency comparison guarantee that in fits every sentence?', 2, 'Số liệu cho biết xu hướng sử dụng, còn các ví dụ cũng dùng to trong cụm the extent to which. Cần xem ngữ cảnh và cấu trúc.', ['Yes. To is never correct.', 'Yes, when which refers to a place.', 'No. The episode also gives a natural phrase with to.']],
  ['choice', 'Which pairing matches an expression from the lesson?', 0, 'The manner in which có nghĩa là cách thức một việc được thực hiện.', ['the manner + in which', 'the extent + on which', 'the way + at which']],
], [
  ['corpus', 'Kho văn bản hoặc lời nói có thể tra để xem cách dùng thực tế.', 'The team checked a corpus before making a claim about usage.', 'Nhóm tra một kho ngữ liệu trước khi nhận định về cách dùng.'],
  ['the extent to which', 'Mức độ mà một việc xảy ra hay có tác động.', 'It is hard to measure the extent to which the new hours helped night workers.', 'Khó đo được mức độ mà giờ mở cửa mới đã giúp người làm ca đêm.'],
  ['the manner in which', 'Cách thức một việc diễn ra, thường gặp trong văn phong trang trọng.', 'We reviewed the manner in which complaints were handled.', 'Chúng tôi rà soát cách các khiếu nại được xử lý.'],
]);

unit.source = {
  label: 'VOA Learning English · Ask a Teacher · Gena Bennett',
  url: 'https://learningenglish.voanews.com/a/in-which-and-to-which-/7337731.html',
  terms: 'https://learningenglish.voanews.com/p/6861.html',
  summary: [
    'Một người nghe từ Nhật Bản hỏi vì sao dùng các giới từ khác nhau trước which. Gena Bennett giải thích cách đặt giới từ trước which thường thấy trong văn viết để làm rõ địa điểm, thời điểm hoặc cách thức.',
    'Theo thống kê kho tiếng Anh–Mỹ được nêu trong chương trình, in xuất hiện nhiều hơn to trong cấu trúc này. Khi nghe ví dụ, hãy chú ý sự khác nhau giữa cách làm điều gì (way, manner) và mức độ của kết quả (extent).',
    'Lời khuyên cuối dựa trên tần suất. Khi tự viết, hãy kiểm tra cụm đi với danh từ đang dùng, nhất là the extent to which.',
  ],
};

const reduction = lesson({
  id: 'b2-voa-reduction',
  level: 'B2',
  category: 'podcast',
  accent: 'en-US',
  title: 'Vì sao “handbag” nghe như “hambag”?',
  english: 'Reduction and Assimilation',
  description: 'Nghe người dẫn minh họa cách âm thay đổi trong lời nói nhanh. So sánh thay đổi phụ âm với cách đọc nhẹ từ chức năng.',
}, [
  ['VOA · Dictation', 'They sometimes change sounds to make them easier to say.', 'Đôi khi họ thay đổi âm để dễ nói hơn.'],
], [
  ['main', 'What question does the programme answer?', 0, 'Cả ba ví dụ gợi câu hỏi chung về việc âm biến đổi khi người ta nói nhanh.', ['Why familiar words can sound different in connected speech', 'Why American dictionaries list two spellings for every word', 'Why learners should pronounce all vowels equally clearly']],
  ['detail', 'In the example of “handbag”, what happens to the /n/ sound?', 1, 'Âm mũi chuyển thành /m/ do ảnh hưởng của âm /b/ được phát bằng hai môi.', ['It becomes /d/.', 'It becomes /m/.', 'It becomes /w/.']],
  ['true', 'The episode says the /d/ can disappear in “handbag” during fast speech.', true, 'Người dẫn chỉ ra cả sự chuyển /n/ thành /m/ và sự rơi âm /d/.'],
  ['blank', 'The short vowel often heard in a reduced “to” is called ___.', ['schwa', 'a schwa', 'ə'], 'Schwa /ə/ là nguyên âm yếu người dẫn minh họa.'],
  ['short', 'Which two words are named as examples of function words? List both.', ['to and and', 'to and', 'to, and', 'and to', 'and and to', 'and, to', 'to & and', 'and & to'], 'Các từ chức năng được nhắc trực tiếp là to và and.'],
  ['dictation', 'Play the short excerpt. Write the complete sentence about why sounds change.', 0, 'Sometimes chỉ tần suất. To make them easier to say nêu mục đích của việc thay đổi âm.'],
  ['vocabulary', 'In the explanation, what does “labial” tell you about a sound?', 2, 'Labial chỉ cách môi tham gia tạo âm. Đây là dấu hiệu giải thích /b/ ảnh hưởng đến /n/.', ['It must be whispered.', 'It comes only through the nose.', 'It is made with one or both lips.']],
  ['inference', 'Why does the speaker contrast “cream” and “sugar” with “and” between them?', 1, 'Hai từ mang nội dung rõ hơn vẫn nổi bật dù từ nối được nói nhẹ đi.', ['To suggest that speakers stress each word equally', 'To show how a reduced connector lets meaning-bearing words stand out', 'To show that speakers always omit the final noun']],
  ['detail', 'What is the approximate reduced sound of “and” in the “A and B” example?', 2, 'And thường giảm về /ən/ hoặc được nghe rất ngắn như n trong cụm này.', ['/ænd/ with full stress', '/b/ alone', '/ən/']],
  ['choice', 'Which comparison reflects two different processes discussed in the audio?', 1, 'Handbag minh họa một âm trở nên giống âm gần nó. And trong cụm nói nhanh minh họa cách đọc nhẹ của từ chức năng.', ['Both involve changing the official spelling.', 'A consonant can change next to another sound, while a function word can become shorter and weaker.', 'Consonants stay the same, while all stressed vowels become schwa.']],
], [
  ['connected speech', 'Lời nói liền mạch trong đó âm của các từ có thể ảnh hưởng lẫn nhau.', 'Try the whole phrase once in connected speech.', 'Hãy thử nói cả cụm một lần cho liền mạch.'],
  ['assimilation', 'Sự đồng hóa âm, khi một âm trở nên giống hơn với âm liền kề.', 'Assimilation helps explain why the same word can sound different in a phrase.', 'Đồng hóa âm giúp giải thích vì sao cùng một từ có thể nghe khác trong một cụm.'],
  ['unstressed syllable', 'Âm tiết không mang trọng âm chính.', 'It is easier to hear the stressed vowel than the unstressed syllable that follows.', 'Dễ nghe nguyên âm mang trọng âm hơn âm tiết nhẹ phía sau.'],
  ['function word', 'Từ giúp tạo quan hệ ngữ pháp, thường được đọc nhẹ trong câu.', 'In this sentence, the function word is much quieter than the noun.', 'Trong câu này, từ chức năng được đọc nhẹ hơn hẳn danh từ.'],
]);

reduction.source = {
  label: 'VOA Learning English · Ask a Teacher · Faith Pirlo',
  url: 'https://learningenglish.voanews.com/a/reduction-and-assimilation-/7466606.html',
  terms: 'https://learningenglish.voanews.com/p/6861.html',
  summary: [
    'Một người học nhận thấy trong lời nói tự nhiên “want to”, “handbag” và “and” đôi lúc nghe khác cách được dạy từng từ riêng lẻ. Người dẫn giải thích rằng người nói thay đổi một số âm để dễ chuyển từ âm này sang âm kia.',
    'Trong handbag, /n/ là âm mũi còn /b/ cần khép môi. Việc môi chuẩn bị cho /b/ có thể khiến /n/ được phát gần như /m/. Âm /d/ cũng có thể rơi đi, vì vậy phần giữa từ nghe gần như hambag.',
    'Giảm âm là trường hợp khác. Từ chức năng và âm tiết không mang trọng âm thường được đọc ngắn, nhẹ, giúp từ có nội dung nổi bật hơn. To có thể nghe thành một âm schwa. Trong want to, các âm /t/ có thể mất đi. Trong A and B hay cream and sugar, and có thể chỉ nghe rõ một âm rất ngắn.',
    'Khi tập nghe, thử giữ nguyên chính tả và đánh dấu trên câu những từ nghe nhẹ đi. Sau đó nhắc lại cả cụm ở tốc độ dễ nói.',
  ],
};

const okay = lesson({
  id: 'c1-voa-okay',
  level: 'C1',
  category: 'podcast',
  accent: 'en-US',
  title: 'OK có nguồn gốc từ đâu? Lập luận và giả thuyết',
  english: 'OK, Okay, Okey-Dokey Are A-Okay',
  description: 'Nghe một podcast về lịch sử từ ngữ. Nhận ra cách người dẫn phân biệt cách dùng được chấp nhận, nguồn gốc còn tranh luận và ví dụ được dẫn.',
}, [
  ['VOA · Dictation', 'It may be common, but no one can seem to agree on how the word OK came to be.', 'Có thể đây là từ phổ biến, nhưng khó có sự đồng thuận về nguồn gốc của OK.'],
], [
  ['main', 'Which distinction holds the episode together?', 2, 'Người dẫn phân biệt mức độ phổ biến và cách dùng hiện nay với các giả thuyết cạnh tranh về nguồn gốc.', ['Whether people say OK politely or abruptly', 'Whether OK is more useful in writing than in speech', 'How a word can be widely understood while its origin remains disputed']],
  ['detail', 'Whose published research is associated with the 1830s spelling explanation?', 1, 'Chương trình dẫn nghiên cứu của Allen Walker Read như một giả thuyết về lối viết lệch của all correct.', ['Alan Shepard’s', 'Allen Walker Read’s', 'Martin Van Buren’s']],
  ['true', 'The episode presents Old Kinderhook as the only accepted origin of OK.', false, 'Địa danh ấy xuất hiện trong giả thuyết về nhóm ủng hộ Van Buren. Người dẫn còn nêu các cách giải thích khác.'],
  ['blank', 'The Indigenous language mentioned in one theory is ___.', ['choctaw', 'the choctaw language'], 'Chương trình liên hệ từ okeh trong tiếng Choctaw với một giả thuyết về OK.'],
  ['short', 'In the railroad account, how did Kelly mark the objects?', ['with his initials', 'his initials', 'with the letters o and k', 'o and k', 'with his initials o and k', 'he used his initials', 'he marked them with his initials'], 'Lời kể về đường sắt cho rằng Kelly đánh dấu vật gửi bằng chữ cái đầu tên mình.'],
  ['dictation', 'Play the excerpt. Type the complete contrast about the word’s popularity and origin.', 0, 'Cấu trúc may be … but … thừa nhận một đặc điểm rồi nêu giới hạn của điều ta biết.'],
  ['vocabulary', 'What does “dispute” signal in the discussion of the Choctaw theory?', 0, 'Dispute nói có người phản đối hoặc nghi ngờ tính đúng đắn của nhận định.', ['Some people challenge the explanation.', 'Most listeners have never heard the word.', 'The pronunciation changed in every country.']],
  ['inference', 'Why does the episode bring up early telephone operators after the spaceflight example?', 2, 'Việc dùng trong chuyến bay không chứng minh cách nói bắt nguồn từ chuyến bay. Ví dụ điện thoại mở ra một tiền lệ có thể có.', ['To show how astronauts received their assignments', 'To suggest that Shepard invented telephone shorthand', 'To separate a memorable use of A-Okay from a possible older origin']],
  ['choice', 'Which heading would preserve the speaker’s degree of certainty?', 1, 'Cụm competing theories giữ đúng thái độ dè dặt. Chương trình phân biệt truyền thuyết với điều đã được dùng.', ['Proof that the railroad invented OK', 'Several competing theories about a widely used word', 'How all language experts settled the question']],
  ['detail', 'In the political-club account, what do the initials stand for?', 0, 'O.K. được gắn với Old Kinderhook, quê của Van Buren, theo một cách giải thích.', ['Old Kinderhook', 'Official Knowledge', 'Obadiah Kentucky']],
], [
  ['come to be', 'hình thành hoặc ra đời qua một quá trình', 'The archive cannot show how the nickname first came to be.', 'Kho tư liệu không cho thấy biệt danh xuất hiện ban đầu như thế nào.'],
  ['dispute a claim', 'bác bỏ hoặc chất vấn một lời khẳng định', 'Two researchers disputed the proposed date.', 'Hai nhà nghiên cứu chất vấn mốc được đề xuất.'],
  ['an account of something', 'một lời kể hoặc một cách giải thích sự kiện', 'The earliest account is brief and gives no source.', 'Lời kể sớm nhất ngắn và không nêu nguồn.'],
  ['attested use', 'cách dùng có ghi nhận trong tư liệu', 'An attested use may be later than the origin of the expression.', 'Một cách dùng được ghi nhận có thể muộn hơn thời điểm cụm từ xuất hiện.'],
]);

okay.source = {
  label: 'VOA Learning English · Words and Their Stories · Shelley Gollust',
  url: 'https://learningenglish.voanews.com/a/ok-okay-okeydokey-a-ok/2865467.html',
  terms: 'https://learningenglish.voanews.com/p/6861.html',
  summary: [
    'OK là từ được dùng rộng rãi để biểu đạt đồng ý, chấp nhận hoặc xác nhận. Người dẫn nêu nghịch lý rằng cách dùng quen thuộc nhưng nhiều người vẫn bất đồng về nguồn gốc.',
    'Chương trình trình bày lần lượt các giải thích: sự giống nhau với okeh của tiếng Choctaw, nghiên cứu gắn OK với lối viết đùa all correct trong thế kỷ XIX, giai thoại về một nhân viên đường sắt đóng dấu chữ cái đầu của tên mình, và tên nhóm vận động Old Kinderhook. Các giả thuyết được giới thiệu với nhiều mức độ chắc chắn khác nhau.',
    'A-Okay mang nghĩa mọi việc ổn. Chương trình nói cụm này được dùng trong chuyến bay năm 1961 của Alan Shepard, rồi nhắc một giả thuyết có trước thời vũ trụ liên quan đến điện thoại. Các biến thể vui như okey-dokey cho thấy một từ phổ biến còn có thể đổi sắc thái theo người nói.',
    'Khi xem lại, chú ý những cách người dẫn gắn lời giải thích với một người, một nhóm hoặc một giai thoại. Đó là dấu hiệu để phân biệt điều được dẫn với điều được người dẫn khẳng định.',
  ],
};

export const voaListeningUnits = [unit, reduction, okay];
