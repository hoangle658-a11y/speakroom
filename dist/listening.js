import { listeningExpansion } from './listening-expansion.js';
import { gradeOpenAnswer, learningAIStatus } from './learning-ai.js';
import { renderListeningCourse } from './listening-course.js';
import { mountExpressionHelp } from './expression-help.js';

const categories = [
  { id: 'all', label: 'Tất cả' },
  { id: 'dialogue', label: 'Hội thoại', icon: 'chat' },
  { id: 'story', label: 'Truyện ngắn', icon: 'book' },
  { id: 'film', label: 'Phim', icon: 'film' },
];

const originals = [
  {
    id: 'train-station', category: 'dialogue', level: 'Cơ bản', theme: 'green',
    title: 'Hỏi giờ tàu', english: 'At the train station',
    description: 'Nghe cách hỏi giờ tàu chạy, tìm sân ga và mua vé.',
    question: 'Tàu khởi hành lúc mấy giờ và ở sân ga nào?',
    solution: 'The train leaves at ten fifteen from platform two. / Tàu khởi hành lúc 10 giờ 15 ở sân ga số 2.',
    criteria: [
      /\b(?:10\s*(?::|h|gio)?\s*15|10\s+gio\s+muoi\s+(?:lam|nam)|muoi\s+(?:gio\s+)?(?:15|muoi\s+(?:lam|nam))|ten\s+(?:fifteen|15)|(?:a\s+)?quarter\s+past\s+(?:ten|10))\b/,
      /\b(?:(?:platform\s+(?:number\s+)?|(?:san\s+)?ga\s+(?:(?:so|thu)\s+)?|and\s+|va\s+)(?:two|hai|2)|(?:two|hai|2)\s+(?:platform|san\s+ga)|(?:10\s*h\s*15|15|fifteen|lam)\s+(?:two|hai|2)$)\b/,
    ],
    listenHint: 'Để ý giờ tàu ở đầu đoạn và số ngay sau từ “platform”.',
    lines: [
      ['Mia', 'Hi! When’s the next train to Brighton?', 'Chào anh! Chuyến tàu tiếp theo đến Brighton chạy lúc mấy giờ?'],
      ['Ben', 'At ten fifteen. You still have about twenty minutes.', 'Lúc 10 giờ 15. Chị vẫn còn khoảng hai mươi phút.'],
      ['Mia', 'Great, thanks! Which platform is it?', 'Tốt quá, cảm ơn anh! Tàu ở sân ga nào vậy?'],
      ['Ben', 'Platform two. It’s just up those stairs.', 'Sân ga số 2. Lên cầu thang kia là đến.'],
      ['Mia', 'Perfect. Can I get a ticket here?', 'Hay quá. Tôi mua vé ở đây được không?'],
      ['Ben', 'Sure. One ticket to Brighton coming right up.', 'Được chứ. Tôi lấy ngay cho chị một vé đi Brighton.'],
    ],
  },
  {
    id: 'lunch-plans', category: 'dialogue', level: 'Cơ bản', theme: 'peach',
    title: 'Rủ bạn đi ăn trưa', english: 'Lunch plans',
    description: 'Tập nghe lời mời đi ăn và cách hẹn giờ gặp.',
    question: 'Hai người hẹn gặp ở đâu?',
    solution: 'They’ll meet by the front door. / Họ sẽ gặp nhau ở cửa chính.',
    criteria: [/\b(?:(?:front|main)\s+(?:door|entrance)|(?:cua|loi vao|cong)\s+(?:chinh|truoc))\b/],
    listenHint: 'Chỗ hẹn nằm ở câu nói bắt đầu bằng “See you”.',
    lines: [
      ['Mia', 'Hey, want to grab lunch?', 'Này, đi ăn trưa không?'],
      ['Ben', 'Absolutely. I’m starving. How about that taco place?', 'Đi chứ. Tớ đói lắm rồi. Thử quán taco kia nhé?'],
      ['Mia', 'Sounds good. Is twelve thirty okay?', 'Nghe được đó. Mười hai giờ rưỡi được không?'],
      ['Ben', 'Can we do one? I’ve got a meeting at twelve.', 'Một giờ được không? Tớ có cuộc họp lúc mười hai giờ.'],
      ['Mia', 'Sure. See you by the front door.', 'Được. Gặp cậu ở cửa chính nhé.'],
      ['Ben', 'Deal. And you’re picking the hot sauce this time!', 'Chốt nhé. Lần này cậu chọn sốt cay đấy!'],
    ],
  },
  {
    id: 'coffee-spill', category: 'dialogue', level: 'Cơ bản', theme: 'blue',
    title: 'Ôi, đổ cà phê rồi!', english: 'A coffee spill',
    description: 'Nghe cách xin lỗi, hỏi thăm và đề nghị giúp đỡ.',
    question: 'Chiếc áo bị bẩn vì đồ uống gì?',
    solution: 'Ben spilled his coffee. / Ben làm đổ cà phê của mình.',
    criteria: [/\b(?:coffee|ca\s*phe|ca\s*fe|cafe)\b/],
    listenHint: 'Nghe Ben kể chuyện gì vừa xảy ra với áo của cậu ấy.',
    lines: [
      ['Mia', 'Oh no! Are you okay?', 'Ôi trời! Cậu có sao không?'],
      ['Ben', 'Yeah, I’m fine. My coffee just spilled all over my shirt.', 'Tớ ổn. Chỉ là cà phê đổ hết lên áo tớ rồi.'],
      ['Mia', 'Here, take some napkins. Is the coffee hot?', 'Đây, lấy ít khăn giấy này. Cà phê có nóng không?'],
      ['Ben', 'No, it’s iced. My shirt needed a drink, I guess.', 'Không, cà phê đá mà. Chắc áo tớ cũng khát.'],
      ['Mia', 'Well, next time your shirt can buy its own coffee.', 'Thế lần sau bảo áo cậu tự mua cà phê nhé.'],
      ['Ben', 'Fair enough. Thanks for the napkins!', 'Hợp lý đấy. Cảm ơn cậu vì mấy tờ khăn giấy nhé!'],
    ],
  },
  {
    id: 'stray-cat', category: 'story', level: 'Cơ bản', theme: 'purple',
    title: 'Vị khách nhỏ trước cửa', english: 'A little visitor',
    description: 'Một mẩu chuyện về chú mèo ghé thăm vào ngày mưa.',
    question: 'Tại sao Maya đặt một chiếc khăn cạnh cửa?',
    solution: 'The cat was wet, so Maya put out a towel for it. / Chú mèo bị ướt nên Maya đặt khăn cho nó.',
    criteria: [/\b(?:wet|soaked|raining|rain|dry\s+(?:off|out|the\s+cat|it)|uot|mua|(?:lau|tham|lam)\s+(?:cho\s+)?(?:kho|nuoc))\b/],
    listenHint: 'Để ý thời tiết lúc chú mèo đang ngồi ngoài cửa.',
    lines: [
      ['', 'On Sunday morning, Maya heard a soft sound at the door.', 'Sáng Chủ nhật, Maya nghe tiếng động khe khẽ ở cửa.'],
      ['', 'A small black cat was sitting outside in the rain.', 'Một chú mèo đen bé xíu đang ngồi ngoài trời mưa.'],
      ['', 'She put an old towel by the door, and the cat sat right on it.', 'Cô đặt một chiếc khăn cũ ở cạnh cửa, và chú mèo ngồi ngay lên khăn.'],
      ['', 'Ten minutes later, there was another sound at the door.', 'Mười phút sau, lại có tiếng động ở cửa.'],
      ['', 'This time it was her neighbor. “That’s my cat,” he said. “He visits everyone when it rains.”', 'Lần này là người hàng xóm. “Mèo nhà tôi đấy,” anh nói. “Hễ trời mưa là nó ghé thăm mọi người.”'],
    ],
  },
  {
    id: 'lost-book', category: 'story', level: 'Cơ bản', theme: 'yellow',
    title: 'Cuốn sách đi lạc', english: 'The missing book',
    description: 'Theo chân Alex tìm cuốn sách và nghe các cụm chỉ vị trí.',
    question: 'Cuối cùng Alex tìm thấy cuốn sách ở đâu?',
    solution: 'It was on the bookshelf, right where he left it. / Nó ở trên giá sách, đúng chỗ cậu đã để.',
    criteria: [/\b(?:book\s*shelf|bookcase|shelf|(?:gia|ke|tu)\s+(?:de\s+)?sach)\b/],
    listenHint: 'Em gái Alex nhắc tới một chỗ cậu chưa tìm.',
    lines: [
      ['', 'Alex was late for school, and he couldn’t find his English book.', 'Alex sắp muộn học mà vẫn chưa tìm thấy sách tiếng Anh.'],
      ['', 'He looked under the bed, behind the sofa, and inside his backpack.', 'Cậu tìm dưới giường, sau ghế sofa và trong ba lô.'],
      ['', '“Have you checked the bookshelf?” his sister asked.', '“Anh xem trên giá sách chưa?” em gái cậu hỏi.'],
      ['', 'There it was, right where he left it the night before.', 'Nó ở đó, đúng chỗ cậu để tối hôm trước.'],
      ['', 'He grabbed the book and smiled. “I should probably try that first next time.”', 'Cậu chộp lấy sách rồi cười. “Lần sau chắc anh nên tìm ở đó trước.”'],
    ],
  },
  {
    id: 'last-train', category: 'story', level: 'Nâng cao', theme: 'rose',
    title: 'Lỡ chuyến tàu cuối', english: 'The last train home',
    description: 'Một chuyện nhỏ về việc nhờ giúp đỡ khi kế hoạch thay đổi.',
    question: 'Jules về nhà bằng cách nào?',
    solution: 'Jules shared a taxi with the other traveler. / Jules đi chung taxi với người khách còn lại.',
    criteria: [/\b(?:taxi|cab|taxicab|ta\s*xi)\b/],
    listenHint: 'Nghe cụm từ ngay sau “They split”.',
    lines: [
      ['', 'By the time Jules reached the station, the last train had already pulled away.', 'Khi Jules đến nhà ga thì chuyến tàu cuối cùng đã rời ga.'],
      ['', 'The ticket office was shut, and the only other traveler was pacing up and down the platform.', 'Quầy vé đã đóng cửa, còn vị khách duy nhất khác đang đi tới đi lui trên sân ga.'],
      ['', '“Any chance you’re headed downtown?” Jules asked.', '“Bạn có tình cờ đi về trung tâm không?” Jules hỏi.'],
      ['', 'As it turned out, they lived two blocks apart. They split a cab and talked the whole way home.', 'Hóa ra họ sống cách nhau hai dãy nhà. Họ đi chung taxi, chia tiền và nói chuyện suốt đường về.'],
      ['', 'Missing the train had been a pain, but at least Jules had met a neighbor.', 'Lỡ tàu thì phiền thật, nhưng ít nhất Jules đã làm quen được một người hàng xóm.'],
    ],
  },
].map((item) => ({ ...item, credit: 'Biên soạn riêng cho Speakroom', media: `./audio/${item.id}.mp3` }));

const ccBy3 = { name: 'CC BY 3.0', url: 'https://creativecommons.org/licenses/by/3.0/' };

const films = [
  {
    id: 'sintel', category: 'film', level: 'Nâng cao', theme: 'forest',
    title: 'Sintel', english: 'Phim hoạt hình · 15 phút',
    description: 'Một cô gái lên đường tìm chú rồng nhỏ từng cứu. Tập nghe lời kể và các câu hỏi ngắn.',
    credit: 'Sintel © Blender Foundation / Durian Open Movie Project',
    source: 'https://durian.blender.org/about/',
    watch: 'https://www.youtube.com/watch?v=eRsGyueVLvQ',
    media: 'https://archive.org/download/Sintel/sintel-2048-stereo_512kb.mp4',
    captions: './captions/sintel.vtt',
    license: ccBy3,
    question: 'Khi chúc ngủ ngon, Sintel gọi chú rồng bằng tên gì?',
    solution: 'She calls the dragon Scales. / Cô gọi chú rồng là Scales.',
    criteria: [/\b(?:scales?|skales?)\b/],
    listenHint: 'Nghe tên riêng sau câu “Good night”.',
    cue: { seconds: 226, label: '3:46' },
  },
  {
    id: 'tears-of-steel', category: 'film', level: 'Nâng cao', theme: 'slate',
    title: 'Tears of Steel', english: 'Phim khoa học viễn tưởng · 12 phút',
    description: 'Một nhóm ở Amsterdam tìm cách ngăn cuộc tấn công của robot. Thử nghe các nhân vật tranh luận và đưa ra chỉ dẫn.',
    credit: 'Tears of Steel © Blender Foundation / Mango Open Movie Project',
    source: 'https://mango.blender.org/about/',
    watch: 'https://mango.blender.org/download/',
    media: 'https://media.xiph.org/mango/tears_of_steel_1080p.webm',
    captions: './captions/tears-of-steel.vtt',
    license: ccBy3,
    question: 'Barley báo rằng nhóm còn khoảng bao nhiêu phút?',
    solution: 'They have about ten minutes. / Họ còn khoảng mười phút.',
    criteria: [/\b(?:ten|muoi|10)\b/],
    listenHint: 'Nghe con số trong câu trả lời ngay sau “How’s it looking, Barley?”',
    cue: { seconds: 196, label: '3:16' },
  },
];
const library = [...originals, ...listeningExpansion, ...films];
const levels = [
  { id: 'beginner', label: 'Cơ bản' },
  { id: 'intermediate', label: 'Trung cấp' },
  { id: 'advanced', label: 'Nâng cao' },
];
const pageSize = 12;
const scoreLabels = [
  ['context', 'Đúng ý', 40], ['grammar', 'Ngữ pháp', 25],
  ['vocabulary', 'Từ vựng', 20], ['natural', 'Tự nhiên', 15],
];
const bars = [18, 26, 41, 29, 50, 78, 61, 42, 69, 86, 57, 35, 50, 26, 43, 21, 13];

const listeningIcons = {
  headphones: '<path d="M3 14v-3a9 9 0 0 1 18 0v3M3 15a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm13 0a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2Z"/>',
  chat: '<path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 8.8 8.8 0 0 1-3.5-.7L4 20.5l1.3-4.2A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" stroke-width="2.6"/>',
  book: '<path d="M12 6v14M3 18V5a7 7 0 0 1 9 1 7 7 0 0 1 9-1v13a7 7 0 0 0-9 2 7 7 0 0 0-9-2Z"/>',
  film: '<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M8 4v16m8-16v16M4 9h4m-4 6h4m8-6h4m-4 6h4"/>',
  play: '<path d="m9 5 12 7-12 7Z" fill="currentColor" stroke="none"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  replay: '<path d="M3 12a9 9 0 1 1 2.7 6.4M3 12V6m0 6h6"/>',
  edit: '<path d="M13 6H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-6m-8 1 1-4 8-8 3 3-8 8-4 1Z"/>',
  external: '<path d="M14 4h6v6m0-6-9 9m7 0v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
};

function icon(name, size = 20) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${listeningIcons[name]}</svg>`;
}

function categoryFor(item) {
  return categories.find(({ id }) => id === item.category);
}

function cover(item) {
  if (item.poster) return `<img src="${item.poster}" alt="" loading="lazy" decoding="async">`;
  return `<span class="listen-card-orbit" aria-hidden="true"></span><span class="listen-card-symbol">${icon(categoryFor(item).icon, 36)}</span>`;
}

function card(item) {
  const category = categoryFor(item);
  return `<button class="listen-card" type="button" data-listen-item="${item.id}">
    <span class="listen-card-cover listen-card-cover--${item.theme}">${cover(item)}<span class="listen-card-play">${icon('play', 19)}</span></span>
    <span class="listen-card-content">
      <span class="listen-card-meta"><span>${category.label}</span><span class="listen-meta-dot"></span><span>${item.level}</span></span>
      <strong>${item.title}</strong>
      <span class="listen-card-english" ${item.category === 'film' ? '' : 'lang="en"'}>${item.english}</span>
      ${item.description ? `<span class="listen-card-description">${item.description}</span>` : ''}
    </span>
  </button>`;
}

function escapeAttribute(text) {
  return text.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
}

function quiz(item) {
  const [english, vietnamese] = item.solution.split(' / ');
  return `<section class="listen-quiz" aria-labelledby="listen-quiz-heading">
    <h3 id="listen-quiz-heading">Kiểm tra nghe hiểu</h3>
    ${item.cue ? `<button type="button" class="listen-quiz-cue">${icon('play', 14)} Nghe từ ${item.cue.label}</button>` : ''}
    <p id="listen-quiz-question" class="listen-quiz-question">${item.question}</p>
    <form class="listen-quiz-form" novalidate>
      <label for="listen-quiz-answer">Câu trả lời của bạn</label>
      <textarea id="listen-quiz-answer" rows="3" maxlength="300" lang="en-US" spellcheck="true" autocorrect="off" autocapitalize="sentences" wrap="soft" aria-describedby="listen-quiz-question listen-quiz-tip" placeholder="Viết câu trả lời bằng tiếng Anh…" data-enter-submit enterkeyhint="send" required></textarea>
      <p id="listen-quiz-tip" class="listen-quiz-tip">Gõ tiếng Việt nếu bạn cần tìm cách diễn đạt. Đọc lại rồi nhấn Enter để gửi.</p>
      <details class="listen-answer-review">
        <summary>Đọc lại câu trả lời</summary>
        <p class="listen-answer-preview" lang="en-US" hidden></p>
        <p class="listen-answer-empty">Câu trả lời sẽ xuất hiện sau khi bạn bắt đầu nhập.</p>
        <button type="button" class="listen-answer-edit" hidden>${icon('edit', 15)} Sửa câu trả lời</button>
      </details>
      <p class="listen-quiz-mode">Đang kiểm tra chế độ chấm…</p>
      <button type="submit" class="listen-quiz-submit">Kiểm tra câu trả lời</button>
      <p class="listen-quiz-feedback" role="status"></p>
      <div class="listen-quiz-grade" hidden></div>
    </form>
    <details data-listen-review hidden><summary>Xem đáp án mẫu</summary>
      <p lang="en" data-translate data-translation="${escapeAttribute(vietnamese)}">${english}</p>
      <p>${vietnamese}</p>
      ${item.evidence ? `<p class="listen-quiz-evidence"><strong>Chi tiết trong bài</strong> <span lang="en" data-translate data-translation="${escapeAttribute(item.lines.at(-1)[2])}">“${item.evidence}”</span></p>` : ''}
    </details>
  </section>`;
}

function normalizeAnswer(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd')
    .replace(/[^a-z\d\s:]/g, ' ').replace(/\s+/g, ' ').trim();
}

function displayGrade(grade, result) {
  const list = document.createElement('ul');
  list.className = 'listen-grade-scores';
  for (const [key, label, max] of scoreLabels) {
    const line = document.createElement('li');
    line.textContent = `${label} ${result.scores[key]}/${max}`;
    list.append(line);
  }
  const wording = document.createElement('dl');
  for (const [label, value] of [['Bạn viết', result.original], ['Bản chỉnh sửa', result.corrected], ['Cách nói tự nhiên', result.natural]]) {
    if (!value) continue;
    const term = document.createElement('dt');
    const answer = document.createElement('dd');
    term.textContent = label;
    answer.lang = 'en';
    answer.textContent = value;
    wording.append(term, answer);
  }
  const explanation = document.createElement('p');
  explanation.textContent = result.explanationVi;
  grade.replaceChildren(list, wording, explanation);
  grade.hidden = false;
}

function setupQuiz(modal, item) {
  const form = modal.querySelector('.listen-quiz-form');
  const answer = form.querySelector('textarea');
  const preview = form.querySelector('.listen-answer-preview');
  const empty = form.querySelector('.listen-answer-empty');
  const edit = form.querySelector('.listen-answer-edit');
  const feedback = form.querySelector('.listen-quiz-feedback');
  const mode = form.querySelector('.listen-quiz-mode');
  const submit = form.querySelector('.listen-quiz-submit');
  const grade = form.querySelector('.listen-quiz-grade');
  const review = modal.querySelectorAll('[data-listen-review]');
  const controller = new AbortController();
  const helper = mountExpressionHelp({
    input: answer,
    context: () => ({
      prompt: item.question,
      scenario: 'Bài nghe ngắn và câu hỏi nghe hiểu',
      level: { 'Cơ bản': 'A1', 'Trung cấp': 'B1', 'Nâng cao': 'B2' }[item.level],
      graded: true,
    }),
    signal: controller.signal,
  });
  const status = learningAIStatus().catch(() => ({ evaluation: false }));
  let pending = false;
  function focusAnswer() {
    answer.focus({ preventScroll: true });
    answer.scrollIntoView({ block: 'center', inline: 'nearest' });
  }
  modal.querySelector('.listen-go-answer').addEventListener('click', focusAnswer);
  edit.addEventListener('click', focusAnswer);
  status.then(({ evaluation }) => {
    if (!controller.signal.aborted) {
      mode.textContent = evaluation ? 'AI chấm nội dung và cách diễn đạt.' : 'Kiểm tra ý chính của câu trả lời tiếng Anh.';
    }
  });
  modal.addEventListener('close', () => controller.abort(), { once: true });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (pending || controller.signal.aborted) return;
    const response = answer.value.trim();
    const normalized = normalizeAnswer(response);
    if (!normalized) {
      feedback.dataset.state = 'hint';
      feedback.textContent = 'Bạn thử nhập một câu trả lời trước nhé.';
      focusAnswer();
      return;
    }
    pending = true;
    submit.disabled = true;
    let checking = false;
    try {
      if (await helper.intercept()) return;
      if (controller.signal.aborted || answer.value.trim() !== response) return;
      checking = true;
      grade.hidden = true;
      feedback.dataset.state = 'waiting';
      feedback.textContent = 'Đang kiểm tra câu trả lời…';
      const { evaluation } = await status;
      if (controller.signal.aborted || answer.value.trim() !== response) return;
      if (evaluation) {
        const result = await gradeOpenAnswer({
          prompt: item.question,
          answer: response,
          level: levels.find(({ label }) => label === item.level)?.id,
          scenario: 'English listening comprehension',
          reference: item.solution,
          signal: controller.signal,
        });
        if (controller.signal.aborted || answer.value.trim() !== response) return;
        feedback.dataset.state = result.accepted ? 'success' : 'hint';
        feedback.textContent = `${result.total}/100 · ${result.accepted ? 'Đúng ý' : 'Cần nghe lại'}${result.reaction ? ` · ${result.reaction}` : ''}`;
        displayGrade(grade, result);
        for (const section of review) section.hidden = false;
        return;
      }
      const matches = item.criteria.filter((criterion) => criterion.test(normalized)).length;
      feedback.dataset.state = matches === item.criteria.length ? 'success' : 'hint';
      if (matches === item.criteria.length) {
        feedback.textContent = 'Đúng ý rồi! Bạn có thể mở đáp án mẫu rồi thử nói lại thành một câu hoàn chỉnh.';
      } else if (matches) {
        feedback.textContent = `Bạn nghe được một phần rồi! ${item.listenHint}`;
      } else {
        feedback.textContent = `Thử nghe thêm một lần nhé. ${item.listenHint}`;
      }
      for (const section of review) section.hidden = false;
    } catch {
      if (controller.signal.aborted || answer.value.trim() !== response) return;
      feedback.dataset.state = 'hint';
      feedback.textContent = checking
        ? 'Chưa nhận được điểm AI. Bạn có thể bấm Kiểm tra câu trả lời để thử lại.'
        : 'Chưa mở được trợ giúp diễn đạt. Bạn thử gửi lại câu trả lời nhé.';
    } finally {
      pending = false;
      submit.disabled = false;
    }

  });
  answer.addEventListener('input', () => {
    feedback.textContent = '';
    grade.hidden = true;
    const hasText = Boolean(answer.value.trim());
    preview.textContent = answer.value;
    preview.hidden = !hasText;
    empty.hidden = hasText;
    edit.hidden = !hasText;
  });
}

function fitDialogToViewport(modal) {
  const viewport = window.visualViewport;
  if (!viewport) return;
  function syncPosition() {
    const top = Math.max(0, viewport.offsetTop);
    const bottom = Math.max(0, window.innerHeight - viewport.height - top);
    modal.style.setProperty('--listen-view-top', `${top}px`);
    modal.style.setProperty('--listen-view-bottom', `${bottom}px`);
    modal.style.setProperty('--listen-view-height', `${viewport.height}px`);
  }
  function onResize() {
    syncPosition();
    const active = document.activeElement;
    if (active?.matches('textarea') && modal.contains(active)) {
      active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }
  syncPosition();
  viewport.addEventListener('resize', onResize);
  viewport.addEventListener('scroll', syncPosition);
  modal.addEventListener('close', () => {
    viewport.removeEventListener('resize', onResize);
    viewport.removeEventListener('scroll', syncPosition);
  }, { once: true });
}

function openItem(item) {
  const category = categoryFor(item);
  const modal = document.createElement('dialog');
  modal.className = 'listen-dialog';
  modal.setAttribute('aria-labelledby', 'listen-dialog-heading');
  const film = item.category === 'film';
  const mediaTag = film ? 'video' : 'audio';
  const playerAttrs = film ? `${item.poster ? `poster="${item.poster}" ` : ''}playsinline` : '';
  const captions = item.captions ? `<track kind="captions" label="English" srclang="en" src="${item.captions}" default>` : '';
  modal.innerHTML = `<article class="listen-dialog-inner">
    <header class="listen-dialog-top">
      <div><span class="listen-dialog-kicker">${icon(category.icon, 17)} ${category.label} · ${item.level}</span>
      <h2 id="listen-dialog-heading">${item.title}</h2><p ${film ? '' : 'lang="en"'}>${item.english}</p></div>
      <div class="listen-dialog-actions">
        ${item.question ? `<button type="button" class="listen-go-answer" aria-label="Đến ô nhập câu trả lời">${icon('edit', 15)} Trả lời</button>` : ''}
        <button type="button" class="listen-close" aria-label="Đóng" autofocus>${icon('close', 22)}</button>
      </div>
    </header>
    <div class="listen-dialog-body">
      ${item.description ? `<p class="listen-dialog-description">${item.description}</p>` : ''}
      ${item.media ? `<${mediaTag} src="${item.media}" ${playerAttrs} controls preload="metadata" aria-label="${item.title}">${captions}</${mediaTag}>
      <div class="listen-player-tools">
        <button class="listen-replay" type="button">${icon('replay', 16)} Nghe lại</button>
        <label>Tốc độ <select aria-label="Tốc độ phát"><option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></label>
      </div>` : ''}
      ${item.watch ? `<a class="listen-watch" href="${item.watch}" target="_blank" rel="noopener noreferrer">${icon('external', 15)} Xem trên trang chính thức</a>` : ''}
      <p class="listen-error" role="status" hidden></p>
      ${item.question ? quiz(item) : ''}
      ${item.lines ? `<details class="listen-transcript" data-listen-review hidden><summary>Lời thoại và bản dịch</summary><ol>${item.lines.map(([speaker, english, translated]) => `<li>${speaker ? `<strong>${speaker}</strong>` : ''}<div><p lang="en" data-translate data-translation="${escapeAttribute(translated)}">${english}</p><p>${translated}</p></div></li>`).join('')}</ol></details>` : ''}
      <footer class="listen-credit">
        <span>${item.credit}${item.lines ? ' · Giọng đọc AI Anh–Mỹ (Kokoro)' : ''}</span>
        ${item.source ? `<a href="${item.source}" target="_blank" rel="noopener noreferrer">Nguồn gốc ${icon('external', 13)}</a>` : ''}
        ${item.license ? `<a href="${item.license.url}" target="_blank" rel="noopener noreferrer">${item.license.name} ${icon('external', 13)}</a>` : ''}
      </footer>
    </div>
  </article>`;
  document.body.append(modal);
  const player = modal.querySelector(mediaTag);
  const error = modal.querySelector('.listen-error');
  modal.querySelector('.listen-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    if (player) {
      player.pause();
      player.removeAttribute('src');
      player.load();
    }
    modal.remove();
  }, { once: true });
  function showPlaybackError() {
    error.hidden = false;
    error.textContent = item.source ? 'Không phát được phim. Bạn có thể xem ở trang nguồn bên dưới.' : 'Không phát được bản ghi. Bạn vẫn có thể mở phần lời thoại và bản dịch.';
  }
  player?.addEventListener('error', showPlaybackError);
  modal.querySelector('select')?.addEventListener('change', (event) => {
    player.playbackRate = Number(event.target.value);
  });
  modal.querySelector('.listen-replay')?.addEventListener('click', () => {
    player.currentTime = 0;
    player.play().catch(showPlaybackError);
  });
  modal.querySelector('.listen-quiz-cue')?.addEventListener('click', () => {
    player.currentTime = item.cue.seconds;
    player.play().catch(showPlaybackError);
  });
  if (item.question) setupQuiz(modal, item);
  modal.showModal();
  fitDialogToViewport(modal);
}

export function renderListening(container, requestedLevel) {
  renderListeningCourse(container, (level) => {
    renderQuickListening(container, () => renderListening(container, level));
  }, fitDialogToViewport, requestedLevel);
}

function renderQuickListening(container, goBack) {
  container.innerHTML = `
    <section class="listen-zone" aria-labelledby="listen-heading">
      <header class="listen-heading"><h1 id="listen-heading">Bài nghe ngắn và phim</h1><p>Các tài liệu nghe bổ sung ngoài lộ trình CEFR.</p><button type="button" class="listen-course-button" data-listen-back>Về lộ trình A1–C1</button></header>
      <section class="listen-hero" aria-labelledby="listen-hero-heading">
        <div class="listen-hero-copy"><span class="listen-hero-icon">${icon('headphones', 24)}</span>
        <h2 id="listen-hero-heading">Quen tai từng ngày</h2><p>Chọn một bài, nghe thử và trả lời. Bạn có thể giảm tốc để nghe kỹ hơn.</p></div>
        <div class="listen-wave" aria-hidden="true">${bars.map((height) => `<span style="--listen-bar-height:${height}%"></span>`).join('')}</div>
      </section>
      <div class="listen-library-header">
        <div><h2 id="listen-library-heading" tabindex="-1">Kho tài liệu bổ sung</h2><p class="listen-count" role="status"></p></div>
        <div class="listen-library-controls">
          <div class="listen-filters" aria-label="Loại nội dung" role="group">${categories.map(({ id, label }, i) => `<button type="button" data-listen-filter="${id}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div>
          <label class="listen-level-label">Trình độ <select class="listen-level"><option value="all">Tất cả</option>${levels.map(({ id, label }) => `<option value="${id}">${label}</option>`).join('')}</select></label>
        </div>
      </div>
      <div class="listen-grid"></div>
      <nav class="listen-pagination" aria-label="Trang bài nghe" hidden>
        <button type="button" data-listen-page="previous">Trang trước</button>
        <span></span><button type="button" data-listen-page="next">Trang sau</button>
      </nav>
    </section>`;
  const grid = container.querySelector('.listen-grid');
  container.querySelector('[data-listen-back]').addEventListener('click', goBack);
  const filters = [...container.querySelectorAll('[data-listen-filter]')];
  const levelFilter = container.querySelector('.listen-level');
  const count = container.querySelector('.listen-count');
  const pagination = container.querySelector('.listen-pagination');
  const previous = pagination.querySelector('[data-listen-page="previous"]');
  const next = pagination.querySelector('[data-listen-page="next"]');
  const pageLabel = pagination.querySelector('span');
  let category = 'all';
  let page = 1;
  function update() {
    const pickedLevel = levels.find(({ id }) => id === levelFilter.value)?.label;
    const items = library.filter((item) => (category === 'all' || item.category === category) && (!pickedLevel || item.level === pickedLevel));
    const pages = Math.max(1, Math.ceil(items.length / pageSize));
    page = Math.min(pages, Math.max(1, page));
    const start = (page - 1) * pageSize;
    grid.innerHTML = items.length ? items.slice(start, start + pageSize).map(card).join('') : '<p class="listen-empty">Chưa có bài nghe phù hợp. Bạn thử chọn trình độ hoặc loại nội dung khác.</p>';
    count.textContent = items.length ? `${items.length} bài · Đang xem ${start + 1}–${Math.min(start + pageSize, items.length)}` : '0 bài';
    pagination.hidden = pages === 1;
    previous.disabled = page === 1;
    next.disabled = page === pages;
    pageLabel.textContent = `Trang ${page} / ${pages}`;
    for (const filter of filters) filter.setAttribute('aria-pressed', String(filter.dataset.listenFilter === category));
  }
  for (const filter of filters) filter.addEventListener('click', () => {
    category = filter.dataset.listenFilter;
    page = 1;
    update();
  });
  levelFilter.addEventListener('change', () => {
    page = 1;
    update();
  });
  function movePage(by) {
    page += by;
    update();
    container.querySelector('#listen-library-heading').focus();
  }
  previous.addEventListener('click', () => movePage(-1));
  next.addEventListener('click', () => movePage(1));
  grid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-listen-item]');
    if (button) openItem(library.find(({ id }) => id === button.dataset.listenItem));
  });
  update();
}

export { originals, films };
