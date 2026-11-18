export const lessons = [
  {
    id: 'introductions',
    level: 'beginner',
    title: 'Chào hỏi & giới thiệu',
    subtitle: 'Làm quen và nói vài điều về mình.',
    icon: 'hand',
    color: '#B8573A',
    minutes: 5,
    role: 'Bạn mới của Alex',
    partner: 'Alex · Bạn mới',
    intro: 'Bạn gặp Alex lần đầu trong lớp. Hãy chào, giới thiệu tên và chia sẻ một chút về bản thân.',
    turns: [
      {
        prompt: 'Hi! I’m Alex. What’s your name?',
        promptVi: 'Chào bạn! Mình là Alex. Bạn tên gì?',
        answer: 'Hi, I’m Linh. Nice to meet you!',
        answerVi: 'Chào bạn, mình là Linh. Rất vui được gặp bạn!',
        hint: 'Bắt đầu bằng “Hi, I’m…” hoặc “My name is…”, rồi thêm tên của bạn.',
        matches: [/\b(?:my name is|call me|i[’']?m|i am)\s+\p{L}+/iu],
        react: 'Nice to meet you!',
        reactVi: 'Rất vui được gặp bạn!',
        glossary: {
          prompt: {
            'what’s your name': ['bạn tên gì', 'name']
          },
          answer: {
            'nice to meet you': ['rất vui được gặp bạn', 'meet']
          }
        }
      },
      {
        prompt: 'Where are you from?',
        promptVi: 'Bạn đến từ đâu?',
        answer: 'I’m from Vietnam. How about you?',
        answerVi: 'Mình đến từ Việt Nam. Còn bạn thì sao?',
        hint: 'Dùng “I’m from…” và tên thành phố hoặc quốc gia.',
        matches: [/\b(?:i[’']?m from|i am from|i come from|i live in|i grew up in|i was born in)\b/i, /\b(?:vietnam|da nang|hanoi|ho chi minh city|saigon|from)\b/i],
        react: 'Cool! I’m from Canada.',
        reactVi: 'Hay quá! Mình đến từ Canada.',
        glossary: {
          prompt: {
            'where are you from': ['bạn đến từ đâu', 'from']
          },
          answer: {
            'i’m from': ['mình đến từ', 'from'],
            'how about you': ['còn bạn thì sao', 'how about']
          }
        }
      },
      {
        prompt: 'Do you work or study?',
        promptVi: 'Bạn đang đi làm hay đi học?',
        answer: 'I’m a student. I study business.',
        answerVi: 'Mình là sinh viên. Mình học ngành kinh doanh.',
        hint: 'Bạn có thể nói “I’m a student”, “I study…” hoặc “I work as…”.',
        matches: [/\b(?:student|study|studying|work|working|retired|looking for a job|in school|at school|in college|at university)\b/i],
        react: 'Oh, gotcha.',
        reactVi: 'À, mình hiểu rồi.',
        glossary: {
          prompt: {
            'work or study': ['đi làm hay đi học', 'study']
          },
          answer: {
            'student': ['sinh viên, người đang đi học', 'student'],
            'i study business': ['mình học ngành kinh doanh', 'business']
          }
        }
      },
      {
        prompt: 'What do you like to do in your free time?',
        promptVi: 'Bạn thích làm gì khi rảnh?',
        answer: 'I like listening to music and going for walks.',
        answerVi: 'Mình thích nghe nhạc và đi dạo.',
        hint: 'Thử “I like…” hoặc “I enjoy…” rồi thêm một hoạt động bạn thích.',
        matches: [/\b(?:i (?:like|love|enjoy|usually|often)|my hobby is|in my free time)\s+\S+/i, /\b(?:read|reading|music|sports|walking|cooking|gaming|movies)\b/i],
        react: 'Thanks for telling me a bit about yourself. See you in class!',
        reactVi: 'Cảm ơn bạn đã kể đôi điều về mình. Hẹn gặp bạn trong lớp nhé!',
        glossary: {
          prompt: {
            'like to do': ['thích làm gì', 'like'],
            'free time': ['thời gian rảnh', 'free time']
          },
          answer: {
            'listening to music': ['nghe nhạc', 'listen'],
            'going for walks': ['đi dạo', 'walk']
          }
        }
      }
    ]
  },
  {
    id: 'coffee',
    level: 'beginner',
    title: 'Gọi món ở quán cà phê',
    subtitle: 'Gọi đồ uống, chọn cỡ ly và thanh toán.',
    icon: 'coffee',
    color: '#3C8266',
    minutes: 5,
    role: 'Khách gọi đồ uống',
    partner: 'Jamie · Nhân viên quán',
    intro: 'Bạn bước vào một quán cà phê. Hãy gọi một đồ uống và cho nhân viên biết bạn muốn dùng tại chỗ hay mang đi.',
    turns: [
      {
        prompt: 'Hi there! What can I get for you?',
        promptVi: 'Xin chào! Bạn muốn gọi món gì?',
        answer: 'Could I have a latte, please?',
        answerVi: 'Cho mình một ly latte được không?',
        hint: 'Dùng “Could I have…” hoặc “I’d like…” rồi thêm tên đồ uống.',
        matches: [/\b(?:coffee|latte|cappuccino|espresso|americano|matcha|mocha|tea|juice|water|smoothie|hot chocolate)\b/i, /\b(?:i[’']?d like|could i have|can i get)\s+\S+/i],
        react: 'Sure thing!',
        reactVi: 'Được chứ!',
        reactions: [
          { match: /\blatte\b/i, en: 'A latte, you got it!', vi: 'Một ly latte nhé!' },
          { match: /\b(?:tea|matcha)\b/i, en: 'Good choice!', vi: 'Chọn hay đấy!' }
        ],
        glossary: {
          prompt: {
            'what can i get for you': ['bạn muốn gọi món gì', 'get']
          },
          answer: {
            'could i have': ['cho mình gọi … được không', 'have'],
            'latte': ['cà phê espresso pha sữa', 'latte']
          }
        }
      },
      {
        prompt: 'What size would you like?',
        promptVi: 'Bạn muốn ly cỡ nào?',
        answer: 'A small, please.',
        answerVi: 'Cho mình ly cỡ nhỏ nhé.',
        hint: 'Chọn “small”, “medium” hoặc “large” rồi thêm “please”.',
        matches: [/\b(?:small|medium|large|regular|tall|grande|venti)\b/i],
        react: 'Got it.',
        reactVi: 'Mình ghi rồi nhé.',
        reactions: [
          { match: /\bsmall\b/i, en: 'One small, got it.', vi: 'Một ly cỡ nhỏ nhé.' },
          { match: /\bmedium\b/i, en: 'Medium, coming up.', vi: 'Một ly cỡ vừa, mình pha ngay.' },
          { match: /\blarge\b/i, en: 'A large it is.', vi: 'Vậy mình làm ly cỡ lớn nhé.' }
        ],
        glossary: {
          prompt: {
            'what size': ['cỡ nào', 'size'],
            'would you like': ['bạn muốn', 'would like']
          },
          answer: {
            'a small': ['một ly cỡ nhỏ', 'small']
          }
        }
      },
      {
        prompt: 'Is that for here or to go?',
        promptVi: 'Bạn dùng tại chỗ hay mang đi?',
        answer: 'To go, please.',
        answerVi: 'Cho mình mang đi nhé.',
        hint: 'Nói “for here” nếu dùng tại chỗ hoặc “to go” nếu mang đi.',
        matches: [/\b(?:for here|eat in|drink here|to go|take ?away|take ?out|take it with me|take it to go)\b/i],
        react: 'All right.',
        reactVi: 'Được rồi.',
        reactions: [
          { match: /\b(?:for here|eat in|drink here)\b/i, en: 'Feel free to grab a seat.', vi: 'Bạn cứ chọn chỗ ngồi nhé.' },
          { match: /\b(?:to go|take ?away|take ?out)\b/i, en: 'I’ll put a lid on it for you.', vi: 'Mình đậy nắp ly cho bạn nhé.' }
        ],
        glossary: {
          prompt: {
            'for here': ['dùng tại chỗ', 'here'],
            'to go': ['mang đi', 'to go']
          },
          answer: {
            'to go': ['mang đi', 'to go']
          }
        }
      },
      {
        prompt: 'That’s four dollars. How would you like to pay?',
        promptVi: 'Tổng cộng bốn đô la. Bạn muốn trả bằng cách nào?',
        answer: 'I’ll pay by card, please.',
        answerVi: 'Mình trả bằng thẻ nhé.',
        hint: 'Dùng “by card” để trả bằng thẻ hoặc “in cash” để trả tiền mặt.',
        matches: [/\b(?:card|cash|contactless|apple pay|google pay|tap|here you go|here you are)\b/i],
        react: 'Thanks! We’ll call you when your drink’s ready.',
        reactVi: 'Cảm ơn bạn! Khi nào đồ uống xong, mình sẽ gọi bạn nhé.',
        reactions: [
          { match: /\b(?:card|contactless|tap|apple pay|google pay)\b/i, en: 'Go ahead and tap here. Thanks!', vi: 'Bạn chạm thẻ hoặc điện thoại ở đây nhé. Cảm ơn bạn!' },
          { match: /\bcash\b/i, en: 'Sure, cash is fine. Thanks!', vi: 'Được chứ, trả tiền mặt được nhé. Cảm ơn bạn!' }
        ],
        glossary: {
          prompt: {
            'that’s four dollars': ['tổng cộng bốn đô la', 'dollar'],
            'how would you like to pay': ['bạn muốn trả bằng cách nào', 'pay']
          },
          answer: {
            'pay by card': ['trả bằng thẻ', 'pay']
          }
        }
      }
    ]
  },
  {
    id: 'directions',
    level: 'beginner',
    title: 'Hỏi đường',
    subtitle: 'Hỏi vị trí và xác nhận đường đi.',
    icon: 'map',
    color: '#5C60A3',
    minutes: 6,
    role: 'Khách cần tìm nhà ga',
    partner: 'Sam · Người qua đường',
    intro: 'Bạn đang tìm nhà ga. Hãy hỏi một người đi đường, xác nhận hướng rẽ và cảm ơn họ.',
    turns: [
      {
        prompt: 'Hi. Can I help you find something?',
        promptVi: 'Xin chào. Bạn đang tìm chỗ nào à?',
        answer: 'Yes, please. How do I get to the train station?',
        answerVi: 'Vâng, cho mình hỏi đường đến ga tàu với ạ?',
        hint: 'Thử “Where is the train station?” hoặc “How do I get to…?” để hỏi đường.',
        matches: [/\b(?:train|railway|railroad|metro|subway) station\b/i, /\b(?:where is|where[’']?s|looking for|how do i get to|way to)\s+\S+/i],
        react: 'Sure, it’s just around the corner.',
        reactVi: 'Được chứ, ga ở ngay gần đây thôi.',
        glossary: {
          prompt: {
            'can i help you': ['mình giúp bạn được không', 'help'],
            'find something': ['tìm chỗ nào đó', 'find']
          },
          answer: {
            'how do i get to': ['đi đường nào để đến', 'get'],
            'train station': ['ga tàu', 'train station']
          }
        }
      },
      {
        prompt: 'Go straight and turn left at the traffic lights. Would you like me to repeat that?',
        promptVi: 'Đi thẳng rồi rẽ trái ở đèn giao thông. Bạn có muốn mình nói lại không?',
        answer: 'Yes, could you say that again, please?',
        answerVi: 'Vâng, bạn có thể nói lại giúp mình không?',
        hint: 'Bạn có thể xin nhắc lại bằng “Could you say that again, please?”.',
        matches: [/\b(?:repeat|again|yes|sure|could you|no thanks|got it|go straight|turn left)\b/i],
        react: 'Of course. Straight ahead, then left at the lights.',
        reactVi: 'Được chứ. Đi thẳng rồi rẽ trái ở đèn giao thông nhé.',
        reactions: [
          { match: /^(?:no\b|.*\b(?:no thanks|got it)\b)/i, en: 'Great, you’ve got it.', vi: 'Tốt rồi, bạn nắm được đường đi rồi đấy.' }
        ],
        glossary: {
          prompt: {
            'go straight': ['đi thẳng', 'straight'],
            'turn left': ['rẽ trái', 'turn'],
            'traffic lights': ['đèn giao thông', 'traffic light'],
            'repeat': ['nói lại', 'repeat']
          },
          answer: {
            'say that again': ['nhắc lại điều vừa nói', 'say']
          }
        }
      },
      {
        prompt: 'Want to know how far it is from here?',
        promptVi: 'Bạn có muốn biết từ đây đến đó xa bao nhiêu không?',
        answer: 'Yes, please. How long does it take to walk there?',
        answerVi: 'Vâng, đi bộ đến đó mất bao lâu ạ?',
        hint: 'Thử hỏi “How far is it?” hoặc “How long does it take to walk there?”.',
        matches: [/\b(?:yes|sure|how far|how long|how many (?:minutes|blocks)|can i walk|is it (?:far|close)|walking distance)\b/i],
        react: 'It’s pretty close.',
        reactVi: 'Cũng khá gần thôi.',
        glossary: {
          prompt: {
            'how far': ['xa bao nhiêu', 'far']
          },
          answer: {
            'how long does it take': ['mất bao lâu', 'take'],
            'walk there': ['đi bộ đến đó', 'walk']
          }
        }
      },
      {
        prompt: 'It’s about five minutes on foot. The station is next to the bank.',
        promptVi: 'Đi bộ khoảng năm phút. Nhà ga nằm cạnh ngân hàng.',
        answer: 'Got it. Thanks for your help!',
        answerVi: 'Mình hiểu rồi. Cảm ơn bạn đã giúp nhé!',
        hint: 'Kết thúc lịch sự bằng “Thank you!” hoặc “Thanks for your help!”.',
        matches: [/\b(?:thank you|thanks|thankyou|appreciate|cheers|have a nice day)\b/i],
        react: 'Anytime! Hope you catch your train.',
        reactVi: 'Không có gì! Chúc bạn kịp chuyến tàu nhé.',
        glossary: {
          prompt: {
            'on foot': ['đi bộ', 'foot'],
            'next to': ['ngay cạnh', 'next to'],
            'bank': ['ngân hàng', 'bank']
          },
          answer: {
            'got it': ['mình hiểu rồi', 'get'],
            'thanks for your help': ['cảm ơn bạn đã giúp', 'help']
          }
        }
      }
    ]
  },
  {
    id: 'shopping',
    level: 'beginner',
    title: 'Mua sắm',
    subtitle: 'Hỏi giá, tìm đúng cỡ và thử đồ.',
    icon: 'bag',
    color: '#A55078',
    minutes: 6,
    role: 'Khách mua áo',
    partner: 'Taylor · Nhân viên cửa hàng',
    intro: 'Bạn thấy một chiếc áo mình thích trong cửa hàng. Hãy hỏi giá, chọn cỡ và xin thử áo.',
    turns: [
      {
        prompt: 'Welcome! Are you looking for anything in particular?',
        promptVi: 'Chào bạn! Bạn đang tìm món đồ nào cụ thể không?',
        answer: 'Yes. How much is this shirt?',
        answerVi: 'Có ạ. Chiếc áo này giá bao nhiêu?',
        hint: 'Để hỏi giá, dùng “How much is this…?” rồi thêm tên món đồ.',
        matches: [/\b(?:how much|price|cost|shirt|looking for|do you have)\b/i],
        react: 'Oh, that one? Let me check.',
        reactVi: 'À, chiếc đó phải không? Để mình xem nhé.',
        glossary: {
          prompt: {
            'looking for': ['đang tìm', 'look for'],
            'in particular': ['cụ thể', 'in particular']
          },
          answer: {
            'how much': ['giá bao nhiêu', 'much'],
            'shirt': ['chiếc áo', 'shirt']
          }
        }
      },
      {
        prompt: 'That shirt is twenty dollars. What size do you wear?',
        promptVi: 'Chiếc áo đó giá hai mươi đô la. Bạn mặc cỡ nào?',
        answer: 'Do you have it in a medium?',
        answerVi: 'Bạn có chiếc áo này cỡ vừa không?',
        hint: 'Nói “I wear a medium” hoặc hỏi “Do you have it in a medium?”.',
        matches: [/\b(?:size|medium|small|large|xs|xl|xxl|i wear|i[’']?m a)\b/i, /\bdo you have it in\s+\S+/i],
        react: 'Let me see what we have.',
        reactVi: 'Để mình xem cửa hàng còn cỡ nào nhé.',
        glossary: {
          prompt: {
            'what size do you wear': ['bạn mặc cỡ nào', 'size'],
            'wear': ['mặc', 'wear']
          },
          answer: {
            'in a medium': ['cỡ vừa', 'medium']
          }
        }
      },
      {
        prompt: 'We have that size. Would you like to try it on?',
        promptVi: 'Cửa hàng có cỡ đó. Bạn có muốn thử không?',
        answer: 'Yes, please. Where’s the fitting room?',
        answerVi: 'Có ạ. Cho mình hỏi phòng thử đồ ở đâu?',
        hint: '“Try it on” nghĩa là mặc thử. Hỏi “Where’s the fitting room?” để tìm phòng thử đồ.',
        matches: [/\b(?:yes|sure|try it on|fitting room|changing room|dressing room|no thanks)\b/i],
        react: 'Of course.',
        reactVi: 'Được chứ.',
        reactions: [
          { match: /^(?:no\b|.*\bno thanks\b)/i, en: 'No problem.', vi: 'Không sao đâu.' }
        ],
        glossary: {
          prompt: {
            'try it on': ['mặc thử chiếc áo', 'try on']
          },
          answer: {
            'fitting room': ['phòng thử đồ', 'fitting room']
          }
        }
      },
      {
        prompt: 'The fitting room is over there. Is there anything else I can help you with?',
        promptVi: 'Phòng thử đồ ở đằng kia. Bạn còn cần mình giúp gì nữa không?',
        answer: 'No, that’s all for now. Thank you!',
        answerVi: 'Không ạ, trước mắt vậy là đủ rồi. Cảm ơn bạn!',
        hint: 'Nếu đã đủ, nói “No, that’s all, thanks”. Nếu còn cần giúp, thử “Could you also…?”.',
        matches: [/\b(?:no|that[’']?s all|thank you|thanks|could you also|i[’']?d also like|i[’']?ll take it)\b/i],
        react: 'You’re welcome. Give me a shout if you need anything.',
        reactVi: 'Không có gì. Nếu cần gì thêm thì cứ gọi mình nhé.',
        glossary: {
          prompt: {
            'over there': ['ở đằng kia', 'there'],
            'anything else': ['còn điều gì nữa', 'else']
          },
          answer: {
            'that’s all for now': ['trước mắt vậy là đủ rồi', 'for now']
          }
        }
      }
    ]
  },
  {
    id: 'daily-life',
    level: 'beginner',
    title: 'Thói quen hằng ngày',
    subtitle: 'Nói về giờ giấc và lịch sinh hoạt.',
    icon: 'clock',
    color: '#99711F',
    minutes: 5,
    role: 'Bạn cùng lớp của Mia',
    partner: 'Mia · Bạn cùng lớp',
    intro: 'Mia muốn biết một ngày bình thường của bạn diễn ra thế nào. Hãy kể về buổi sáng, giờ ăn và buổi tối.',
    turns: [
      {
        prompt: 'What time do you usually get up?',
        promptVi: 'Bạn thường dậy lúc mấy giờ?',
        answer: 'I usually get up at seven.',
        answerVi: 'Mình thường dậy lúc bảy giờ.',
        hint: 'Dùng “I usually get up at…” và thêm một giờ cụ thể.',
        matches: [/\b(?:\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|early|late|midnight|o[’']?clock)\b/i],
        react: 'I’m still half asleep until I’ve had my coffee.',
        reactVi: 'Mình vẫn còn ngái ngủ cho đến khi uống cà phê.',
        glossary: {
          prompt: {
            'what time': ['lúc mấy giờ', 'time'],
            'usually': ['thường', 'usually'],
            'get up': ['dậy, ra khỏi giường', 'get up']
          },
          answer: {
            'get up': ['dậy, ra khỏi giường', 'get up']
          }
        }
      },
      {
        prompt: 'Do you usually have breakfast at home?',
        promptVi: 'Bạn thường ăn sáng ở nhà à?',
        answer: 'Yes, I usually have breakfast at home.',
        answerVi: 'Ừ, mình thường ăn sáng ở nhà.',
        hint: 'Bắt đầu bằng “Yes, I do” hoặc “No, I don’t” rồi nói thêm về bữa sáng.',
        matches: [/\b(?:yes|no|breakfast|at home|i do|i don[’']?t|i skip it|i eat)\b/i],
        react: 'I usually just grab a banana on my way out.',
        reactVi: 'Mình thường chỉ lấy một quả chuối lúc ra khỏi nhà.',
        glossary: {
          prompt: {
            'have breakfast': ['ăn sáng', 'breakfast'],
            'at home': ['ở nhà', 'home']
          },
          answer: {
            'have breakfast': ['ăn sáng', 'breakfast'],
            'at home': ['ở nhà', 'home']
          }
        }
      },
      {
        prompt: 'What do you usually do after work or school?',
        promptVi: 'Bạn thường làm gì sau giờ làm hoặc giờ học?',
        answer: 'I usually go home and cook dinner.',
        answerVi: 'Mình thường về nhà rồi nấu bữa tối.',
        hint: 'Thử “I usually…” rồi kể một hoặc hai hoạt động bạn hay làm.',
        matches: [/\b(?:usually|often|sometimes|normally)\s+\S+/i, /\b(?:go home|cook|exercise|study|walk|watch|relax|read|meet|gym|dinner|rest|play)\b/i],
        react: 'Gotcha. I usually take a little time to myself.',
        reactVi: 'À, mình hiểu rồi. Mình thường dành một chút thời gian cho bản thân.',
        glossary: {
          prompt: {
            'after work or school': ['sau giờ làm hoặc giờ học', 'after'],
            'usually do': ['thường làm', 'usually']
          },
          answer: {
            'go home': ['về nhà', 'home'],
            'cook dinner': ['nấu bữa tối', 'dinner']
          }
        }
      },
      {
        prompt: 'And what time do you go to bed?',
        promptVi: 'Thế bạn đi ngủ lúc mấy giờ?',
        answer: 'I go to bed around eleven.',
        answerVi: 'Mình đi ngủ khoảng mười một giờ.',
        hint: '“Around” nghĩa là “khoảng”. Hãy thử “I go to bed around…”.',
        matches: [/\b(?:\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|early|late|midnight|o[’']?clock)\b/i],
        react: 'Thanks for sharing! It’s fun hearing how other people spend their day.',
        reactVi: 'Cảm ơn bạn đã kể nhé! Nghe người khác sinh hoạt thế nào cũng thú vị thật.',
        glossary: {
          prompt: {
            'go to bed': ['đi ngủ', 'bed']
          },
          answer: {
            'go to bed': ['đi ngủ', 'bed'],
            'around': ['khoảng, xấp xỉ', 'around']
          }
        }
      }
    ]
  },
  {
    id: 'weekend',
    level: 'beginner',
    title: 'Hẹn bạn cuối tuần',
    subtitle: 'Rủ bạn đi chơi và chốt giờ gặp.',
    icon: 'users',
    color: '#387F87',
    minutes: 6,
    role: 'Bạn của Robin',
    partner: 'Robin · Bạn bè',
    intro: 'Robin rủ bạn gặp mặt cuối tuần. Hai bạn sẽ trao đổi về thời gian, hoạt động và địa điểm.',
    turns: [
      {
        prompt: 'Hey! Are you free this Saturday?',
        promptVi: 'Này! Thứ Bảy này bạn có rảnh không?',
        answer: 'Yes, I’m free in the afternoon.',
        answerVi: 'Có, mình rảnh vào buổi chiều.',
        hint: 'Nói “I’m free…” và thời gian bạn rảnh hoặc “Sorry, I’m busy on Saturday”.',
        matches: [/\b(?:yes|no|sure|free|busy|available|can[’']?t|afternoon|morning|evening)\b/i],
        react: 'Okay, let’s see if we can make something work.',
        reactVi: 'Được, xem mình sắp xếp được lúc nào nhé.',
        glossary: {
          prompt: {
            'are you free': ['bạn có rảnh không', 'free'],
            'this saturday': ['thứ Bảy này', 'Saturday']
          },
          answer: {
            'i’m free': ['mình rảnh', 'free'],
            'in the afternoon': ['vào buổi chiều', 'afternoon']
          }
        }
      },
      {
        prompt: 'I can also do Sunday. When would be a good time for you?',
        promptVi: 'Chủ nhật mình cũng rảnh. Khi nào thì tiện cho bạn?',
        answer: 'Saturday at three works for me.',
        answerVi: 'Ba giờ chiều thứ Bảy thì mình tiện.',
        hint: 'Thử “[Ngày] at [giờ] works for me” để đề xuất một giờ mà bạn thấy tiện.',
        matches: [/\b(?:saturday|sunday|morning|afternoon|evening|noon|o[’']?clock|works for me|how about|at \d{1,2}|at three)\b/i],
        react: 'That works for me too!',
        reactVi: 'Giờ đó mình cũng tiện!',
        glossary: {
          prompt: {
            'i can also do sunday': ['Chủ nhật mình cũng rảnh', 'do'],
            'a good time for you': ['giờ thuận tiện cho bạn', 'time']
          },
          answer: {
            'works for me': ['tiện cho mình, mình đồng ý', 'work'],
            'at three': ['lúc ba giờ', 'three']
          }
        }
      },
      {
        prompt: 'What would you like to do?',
        promptVi: 'Bạn muốn làm gì?',
        answer: 'Let’s get coffee and go for a walk.',
        answerVi: 'Mình đi uống cà phê rồi đi dạo nhé.',
        hint: 'Dùng “Let’s…” hoặc “How about…” để rủ bạn đi làm gì đó.',
        matches: [/\b(?:let[’']?s|how about|we could|i[’']?d like to|why don[’']?t we)\s+\S+/i, /\b(?:coffee|walk|movie|lunch|park|dinner|shopping)\b/i],
        react: 'I’m in!',
        reactVi: 'Mình tham gia với!',
        reactions: [
          { match: /\bcoffee\b/i, en: 'Coffee sounds perfect.', vi: 'Đi cà phê thì tuyệt.' },
          { match: /\b(?:movies?|cinema)\b/i, en: 'A movie sounds fun!', vi: 'Đi xem phim nghe vui đấy!' }
        ],
        glossary: {
          prompt: {
            'would you like to do': ['bạn muốn làm gì', 'would like']
          },
          answer: {
            'let’s get coffee': ['đi uống cà phê nhé', 'coffee'],
            'go for a walk': ['đi dạo', 'walk']
          }
        }
      },
      {
        prompt: 'Where should we meet?',
        promptVi: 'Mình gặp nhau ở đâu?',
        answer: 'Let’s meet in front of the library.',
        answerVi: 'Mình gặp nhau trước thư viện nhé.',
        hint: 'Nói “Let’s meet at…” hoặc “Let’s meet in front of…” rồi thêm địa điểm.',
        matches: [/\b(?:meet|in front of|near|next to|outside|at)\s+\S+/i, /\b(?:library|cafe|coffee shop|station|entrance|park|downtown)\b/i],
        react: 'Works for me. See you then!',
        reactVi: 'Mình thấy được đấy. Hẹn gặp bạn nhé!',
        glossary: {
          prompt: {
            'where should we meet': ['mình gặp nhau ở đâu', 'meet']
          },
          answer: {
            'let’s meet': ['mình gặp nhau nhé', 'meet'],
            'in front of': ['ở phía trước', 'in front of'],
            'library': ['thư viện', 'library']
          }
        }
      }
    ]
  },
  {
    id: 'airport',
    level: 'beginner',
    title: 'Làm thủ tục ở sân bay',
    subtitle: 'Đưa hộ chiếu, ký gửi và chọn chỗ ngồi.',
    icon: 'plane',
    color: '#4676A1',
    minutes: 6,
    role: 'Hành khách',
    partner: 'Avery · Nhân viên sân bay',
    intro: 'Bạn tới quầy làm thủ tục cho chuyến bay đi Singapore. Hãy trả lời về giấy tờ, hành lý và ghế ngồi.',
    turns: [
      {
        prompt: 'Good morning. May I see your passport, please?',
        promptVi: 'Chào buổi sáng. Tôi có thể xem hộ chiếu của bạn được không?',
        answer: 'Of course. Here’s my passport.',
        answerVi: 'Vâng ạ. Hộ chiếu của tôi đây.',
        hint: 'Đưa hộ chiếu và nói “Here’s my passport” hoặc “Here you are”.',
        matches: [/\b(?:passport|here you are|here you go|of course|sure|certainly)\b/i],
        react: 'Thank you. I have your booking here.',
        reactVi: 'Cảm ơn bạn. Tôi thấy thông tin đặt chỗ của bạn rồi.',
        glossary: {
          prompt: {
            'may i see': ['tôi có thể xem … được không', 'may'],
            'passport': ['hộ chiếu', 'passport']
          },
          answer: {
            'of course': ['vâng, tất nhiên', 'of course'],
            'here’s my passport': ['hộ chiếu của tôi đây', 'passport']
          }
        }
      },
      {
        prompt: 'Do you have any bags to check in?',
        promptVi: 'Bạn có hành lý nào cần ký gửi không?',
        answer: 'Yes, I have one bag to check in.',
        answerVi: 'Có, tôi có một kiện hành lý ký gửi.',
        hint: 'Thử “I have one bag to check in” hoặc “I only have a carry-on”.',
        matches: [/\b(?:yes|no|bag|bags|luggage|suitcase|check in|carry[- ]on|no luggage)\b/i],
        react: 'All right, I’ve noted that.',
        reactVi: 'Được rồi, tôi đã ghi nhận.',
        reactions: [
          { match: /\b(?:only (?:have )?a|just (?:my|a)) carry[- ]?on\b/i, en: 'Got it, just carry-on today.', vi: 'Tôi hiểu rồi, hôm nay bạn chỉ mang hành lý xách tay.' },
          { match: /^(?:no\b|.*\bno (?:checked )?bags?\b)/i, en: 'Okay, nothing to check in.', vi: 'Vâng, bạn không có hành lý ký gửi.' },
          { match: /\b(?:one|1) (?:bag|suitcase)\b/i, en: 'Okay, one checked bag.', vi: 'Vâng, một kiện hành lý ký gửi.' }
        ],
        glossary: {
          prompt: {
            'bags to check in': ['hành lý cần ký gửi', 'check in'],
            'check in': ['ký gửi hành lý', 'check in']
          },
          answer: {
            'bag to check in': ['kiện hành lý cần ký gửi', 'check in']
          }
        }
      },
      {
        prompt: 'Would you prefer a window seat or an aisle seat?',
        promptVi: 'Bạn thích ghế cạnh cửa sổ hay ghế cạnh lối đi?',
        answer: 'A window seat, please.',
        answerVi: 'Cho tôi ghế cạnh cửa sổ nhé.',
        hint: 'Nói “A window seat, please” hoặc chọn “aisle seat” nếu muốn ngồi cạnh lối đi.',
        matches: [/\b(?:window|aisle|middle|any seat|either|no preference)\b/i, /\b(?:don[’']?t mind|doesn[’']?t matter)\b/i],
        react: 'You’re all set.',
        reactVi: 'Tôi đã sắp xếp xong rồi.',
        reactions: [
          { match: /^(?!.*\baisle\b).*\bwindow\b/i, en: 'I’ve put you by the window.', vi: 'Tôi đã xếp bạn ngồi cạnh cửa sổ.' },
          { match: /^(?!.*\bwindow\b).*\baisle\b/i, en: 'I’ve put you on the aisle.', vi: 'Tôi đã xếp bạn ngồi cạnh lối đi.' }
        ],
        glossary: {
          prompt: {
            'would you prefer': ['bạn thích … hơn', 'prefer'],
            'window seat': ['ghế cạnh cửa sổ', 'window seat'],
            'aisle seat': ['ghế cạnh lối đi', 'aisle seat'],
            'aisle': ['lối đi giữa hai dãy ghế', 'aisle']
          },
          answer: {
            'window seat': ['ghế cạnh cửa sổ', 'window seat']
          }
        }
      },
      {
        prompt: 'Here’s your boarding pass. Do you have any questions before you go?',
        promptVi: 'Đây là thẻ lên máy bay của bạn. Bạn có câu hỏi nào trước khi đi không?',
        answer: 'Yes, what time does boarding start?',
        answerVi: 'Có ạ. Mấy giờ bắt đầu lên máy bay?',
        hint: 'Hỏi “What time does boarding start?” hoặc “Which gate do I go to?”.',
        matches: [/\b(?:boarding|gate|what time|where|no thanks|no thank you|that[’']?s all)\b/i],
        react: 'Have a great flight!',
        reactVi: 'Chúc bạn có chuyến bay vui vẻ!',
        reactions: [
          { match: /\b(?:what time|when|boarding)\b/i, en: 'Boarding starts at ten thirty at Gate Twelve. Have a great flight!', vi: 'Bắt đầu lên máy bay lúc mười giờ rưỡi tại Cửa 12. Chúc bạn có chuyến bay vui vẻ!' },
          { match: /\b(?:where|which gate|gate)\b/i, en: 'You’re leaving from Gate Twelve. Have a great flight!', vi: 'Bạn lên máy bay tại Cửa 12. Chúc bạn có chuyến bay vui vẻ!' }
        ],
        glossary: {
          prompt: {
            'boarding pass': ['thẻ lên máy bay', 'boarding pass'],
            'before you go': ['trước khi bạn đi', 'before']
          },
          answer: {
            'boarding start': ['bắt đầu lên máy bay', 'board'],
            'boarding': ['việc lên máy bay', 'boarding']
          }
        }
      }
    ]
  },
  {
    id: 'phone',
    level: 'beginner',
    title: 'Gọi điện đặt lịch',
    subtitle: 'Nêu mục đích và xác nhận thời gian.',
    icon: 'phone',
    color: '#8561A0',
    minutes: 6,
    role: 'Người gọi đến phòng khám',
    partner: 'Drew · Lễ tân',
    intro: 'Bạn gọi điện đến phòng khám để đặt lịch. Hãy nêu mục đích, chọn một khung giờ và xác nhận lại lịch hẹn.',
    turns: [
      {
        prompt: 'Good morning, Green Clinic. How can I help you?',
        promptVi: 'Chào buổi sáng, phòng khám Green xin nghe. Tôi có thể giúp gì cho bạn?',
        answer: 'Hi, I’d like to make an appointment, please.',
        answerVi: 'Xin chào, tôi muốn đặt một lịch hẹn ạ.',
        hint: 'Hãy thử “I’d like to make an appointment” để nói bạn muốn đặt lịch.',
        matches: [/\b(?:appointment|see (?:a|the) doctor|book a visit|schedule a visit)\b/i],
        react: 'Sure, let me check what’s open.',
        reactVi: 'Được chứ, để tôi xem còn lịch nào nhé.',
        glossary: {
          prompt: {
            'clinic': ['phòng khám', 'clinic'],
            'how can i help you': ['tôi có thể giúp gì cho bạn', 'help']
          },
          answer: {
            'i’d like to': ['tôi muốn', 'would like'],
            'make an appointment': ['đặt lịch hẹn', 'appointment']
          }
        }
      },
      {
        prompt: 'We have Tuesday at ten or Wednesday at two. Which works for you?',
        promptVi: 'Phòng khám còn lịch lúc mười giờ thứ Ba hoặc hai giờ chiều thứ Tư. Giờ nào tiện cho bạn?',
        answer: 'Wednesday at two works for me.',
        answerVi: 'Hai giờ chiều thứ Tư thì tôi tiện.',
        hint: 'Dùng “Tuesday at ten, please” hoặc “Wednesday at two works for me” để chọn một khung giờ.',
        matches: [/\b(?:tuesday|wednesday|ten|two|10|2)\b/i],
        react: 'Okay, I’ll pull up the booking form.',
        reactVi: 'Được rồi, tôi mở mẫu đặt lịch nhé.',
        reactions: [
          { match: /^(?!.*\bwednesday\b).*\btuesday\b/i, en: 'Tuesday at ten it is.', vi: 'Vậy đặt lịch mười giờ thứ Ba nhé.' },
          { match: /^(?!.*\btuesday\b).*\bwednesday\b/i, en: 'I’ll put you down for Wednesday at two.', vi: 'Tôi đặt bạn vào khung hai giờ thứ Tư nhé.' }
        ],
        glossary: {
          prompt: {
            'which works for you': ['khung giờ nào tiện cho bạn', 'work']
          },
          answer: {
            'works for me': ['thuận tiện với tôi', 'work'],
            'wednesday at two': ['lúc hai giờ thứ Tư', 'Wednesday']
          }
        }
      },
      {
        prompt: 'Could I have your full name, please?',
        promptVi: 'Cho tôi xin họ tên đầy đủ của bạn được không?',
        answer: 'Of course. My name is Linh Nguyen.',
        answerVi: 'Vâng. Tôi tên là Nguyễn Linh.',
        hint: 'Bắt đầu bằng “My name is…” và thêm họ tên của bạn.',
        matches: [/\b(?:my name is|the name is|it[’']?s|i[’']?m|i am)\s+\p{L}+/iu, /^\p{L}{2,}(?:\s+\p{L}{2,}){1,4}[.!]?$/u],
        react: 'Thanks, I’ve got it.',
        reactVi: 'Cảm ơn, tôi ghi nhận rồi.',
        glossary: {
          prompt: {
            'could i have': ['cho tôi xin … được không', 'have'],
            'full name': ['họ tên đầy đủ', 'full name']
          },
          answer: {
            'my name is': ['tôi tên là', 'name']
          }
        }
      },
      {
        prompt: 'Your appointment is booked. Is there anything else I can help you with?',
        promptVi: 'Lịch hẹn của bạn đã được đặt. Bạn còn cần tôi giúp gì nữa không?',
        answer: 'Could you confirm the day and time, please?',
        answerVi: 'Bạn có thể xác nhận lại ngày và giờ giúp tôi được không?',
        hint: 'Dùng “Could you confirm…?” để xin xác nhận lại hoặc cảm ơn nếu đã nghe rõ.',
        matches: [/\b(?:confirm|repeat|what time|which day|address|thank you|thanks|that[’']?s all)\b/i],
        react: 'Thanks for calling. Have a good day!',
        reactVi: 'Cảm ơn bạn đã gọi. Chúc bạn một ngày tốt lành!',
        reactions: [
          { match: /\b(?:confirm|repeat|what time|which day)\b/i, en: 'Of course. I’ll send you the day and time in a confirmation text. Thanks for calling!', vi: 'Được chứ. Tôi sẽ gửi ngày và giờ hẹn qua tin nhắn xác nhận. Cảm ơn bạn đã gọi!' },
          { match: /\baddress\b/i, en: 'I’ll include the address in your confirmation text. Thanks for calling!', vi: 'Tôi sẽ ghi địa chỉ trong tin nhắn xác nhận. Cảm ơn bạn đã gọi!' }
        ],
        glossary: {
          prompt: {
            'is booked': ['đã được đặt', 'book'],
            'anything else': ['còn việc gì khác', 'else']
          },
          answer: {
            'confirm the day and time': ['xác nhận lại ngày và giờ', 'confirm'],
            'confirm': ['xác nhận', 'confirm']
          }
        }
      }
    ]
  },
  {
    id: 'interview',
    level: 'advanced',
    title: 'Phỏng vấn xin việc',
    subtitle: 'Trình bày kinh nghiệm và kết quả cụ thể.',
    icon: 'briefcase',
    color: '#A25342',
    minutes: 10,
    role: 'Ứng viên cho vị trí điều phối dự án',
    partner: 'Jordan · Nhà tuyển dụng',
    intro: 'Bạn đang phỏng vấn vị trí điều phối dự án. Hãy nêu kinh nghiệm, mô tả một tình huống cụ thể và đặt câu hỏi cho nhà tuyển dụng.',
    turns: [
      {
        prompt: 'Thanks for coming in. Could you walk me through your background and what drew you to this role?',
        promptVi: 'Cảm ơn bạn đã đến. Bạn có thể tóm tắt kinh nghiệm và chia sẻ điều gì khiến bạn quan tâm đến vị trí này không?',
        answer: 'I’ve spent the past two years coordinating client projects. I’m drawn to this role because it combines planning with working closely across teams.',
        answerVi: 'Hai năm qua tôi điều phối các dự án cho khách hàng. Tôi quan tâm đến vị trí này vì công việc kết hợp lập kế hoạch với phối hợp chặt chẽ giữa các nhóm.',
        hint: 'Nêu kinh nghiệm liên quan rồi nối với lý do ứng tuyển bằng “I’m drawn to this role because…”.',
        matches: [/\b(?:experience|background|i[’']?ve (?:spent|worked|been|managed)|i (?:worked|coordinated|have been)|i[’']?m (?:drawn|interested)|drawn to this role)\b/i],
        react: 'Thanks for giving me a sense of where you’re coming from.',
        reactVi: 'Cảm ơn bạn đã giúp tôi hiểu thêm về kinh nghiệm và động lực của bạn.',
        glossary: {
          prompt: {
            'coming in': ['đến buổi phỏng vấn', 'come in'],
            'walk me through': ['trình bày lần lượt cho tôi hiểu', 'walk through'],
            'background': ['kinh nghiệm làm việc', 'background'],
            'drew you to this role': ['khiến bạn hứng thú với vị trí này', 'draw']
          },
          answer: {
            'coordinating': ['điều phối', 'coordinate'],
            'client projects': ['dự án khách hàng', 'client'],
            'drawn to': ['chú ý và hứng thú với', 'draw'],
            'across teams': ['giữa các nhóm', 'across']
          }
        }
      },
      {
        prompt: 'Tell me about a project that fell behind schedule. What did you do?',
        promptVi: 'Hãy kể về một dự án từng chậm tiến độ. Bạn đã xử lý thế nào?',
        answer: 'A supplier missed a delivery, so I met with the team to identify what we could finish first. We changed the order of the remaining tasks and delivered the project a day ahead of the revised deadline.',
        answerVi: 'Một nhà cung cấp giao hàng chậm nên tôi họp cùng nhóm để xác định phần việc nào có thể làm trước. Chúng tôi sắp xếp lại công việc còn lại và bàn giao dự án sớm một ngày so với hạn mới.',
        hint: 'Kể theo trình tự bối cảnh, hành động của bạn và kết quả đo được nếu có.',
        matches: [/\b(?:deadline|schedule|behind|delayed|delay|delivery|fell behind|reprioriti[sz]ed|we (?:revised|delivered|changed)|i (?:contacted|coordinated|met|prioriti[sz]ed))\b/i],
        react: 'Thanks, that gives me a picture of how you work under pressure.',
        reactVi: 'Cảm ơn, tôi hình dung được cách bạn làm việc dưới áp lực rồi.',
        glossary: {
          prompt: {
            'fell behind schedule': ['chậm tiến độ', 'fall behind'],
            'project': ['dự án', 'project']
          },
          answer: {
            'missed a delivery': ['không giao hàng đúng hẹn', 'miss'],
            'remaining tasks': ['việc còn lại', 'remaining'],
            'ahead of': ['sớm hơn', 'ahead of'],
            'revised deadline': ['hạn chót đã được điều chỉnh', 'deadline']
          }
        }
      },
      {
        prompt: 'How do you handle it when two teams have competing priorities?',
        promptVi: 'Bạn xử lý thế nào khi hai nhóm có những ưu tiên mâu thuẫn nhau?',
        answer: 'I ask each team to explain the impact of a delay. Then I share the trade-offs and agree on a priority with both teams before updating the plan.',
        answerVi: 'Tôi hỏi mỗi nhóm xem việc trì hoãn sẽ ảnh hưởng thế nào. Sau đó tôi trao đổi về những đánh đổi và thống nhất thứ tự ưu tiên với cả hai nhóm trước khi cập nhật kế hoạch.',
        hint: 'Nêu cách bạn thu thập thông tin, cân nhắc ảnh hưởng và đi đến quyết định chung.',
        matches: [/\b(?:prioriti[sz]e|trade[- ]offs?|align|agree|both teams|impact|i (?:ask|listen|discuss|clarify|bring together|explain))\b/i],
        react: 'Okay, I see how you’d approach that.',
        reactVi: 'Được rồi, tôi hiểu cách bạn sẽ tiếp cận việc đó.',
        glossary: {
          prompt: {
            'handle it': ['xử lý tình huống', 'handle'],
            'competing priorities': ['những ưu tiên mâu thuẫn nhau', 'priority']
          },
          answer: {
            'impact of a delay': ['ảnh hưởng của việc trì hoãn', 'impact'],
            'trade-offs': ['những đánh đổi', 'trade-off'],
            'agree on': ['thống nhất về', 'agree']
          }
        }
      },
      {
        prompt: 'What’s one skill you’re working to improve, and how are you doing that?',
        promptVi: 'Bạn đang rèn kỹ năng nào và đang luyện nó bằng cách nào?',
        answer: 'I’m getting better at presenting to large groups. I volunteer to lead monthly updates and ask a colleague for feedback afterward.',
        answerVi: 'Tôi đang cải thiện kỹ năng thuyết trình trước đông người. Tôi xung phong trình bày cập nhật hằng tháng và nhờ một đồng nghiệp góp ý sau đó.',
        hint: 'Nêu một kỹ năng thật và một việc cụ thể bạn đang làm để tiến bộ.',
        matches: [/\b(?:improv\w*|practic\w*|feedback|training|course|volunteer|working on|getting better|learning|developing)\b/i],
        react: 'I appreciate you sharing how you’re working on it.',
        reactVi: 'Cảm ơn bạn đã chia sẻ cách mình đang rèn kỹ năng đó.',
        glossary: {
          prompt: {
            'working to improve': ['đang cố gắng cải thiện', 'improve']
          },
          answer: {
            'getting better at': ['đang giỏi hơn về', 'get better'],
            'volunteer to lead': ['xung phong phụ trách', 'volunteer'],
            'monthly updates': ['các buổi cập nhật hằng tháng', 'update'],
            'feedback afterward': ['góp ý sau đó', 'feedback']
          }
        }
      },
      {
        prompt: 'Before we wrap up, what would you like to know about the role?',
        promptVi: 'Trước khi kết thúc, bạn muốn biết điều gì về vị trí này?',
        answer: 'What would success look like in the first three months in this role?',
        answerVi: 'Trong ba tháng đầu, kết quả thế nào thì được xem là làm tốt vị trí này?',
        hint: 'Hỏi về kỳ vọng, công việc hằng ngày hoặc cách nhóm phối hợp.',
        matches: [/\b(?:what|how|could you|would you|can you|who|when|which)\b[\s\S]+/i],
        react: 'I’m glad you asked. I’ll leave time for that before we finish.',
        reactVi: 'Tôi rất vui vì bạn đã hỏi. Tôi sẽ dành thời gian trao đổi trước khi kết thúc.',
        reactions: [
          { match: /\b(?:success|first three months|expectations)\b/i, en: 'By month three, we’d want you to be running one project and giving the team clear weekly updates.', vi: 'Đến tháng thứ ba, chúng tôi mong bạn có thể tự điều phối một dự án và cập nhật tiến độ rõ ràng hằng tuần cho nhóm.' },
          { match: /\b(?:typical|day to day|day-to-day|daily)\b/i, en: 'Most days involve checking schedules, talking with the team, and clearing up anything that’s slowing a project down.', vi: 'Công việc thường gồm kiểm tra lịch, trao đổi với nhóm và xử lý những việc đang làm chậm dự án.' }
        ],
        glossary: {
          prompt: {
            'wrap up': ['kết thúc buổi trao đổi', 'wrap up'],
            'role': ['vị trí công việc', 'role']
          },
          answer: {
            'what would success look like': ['kết quả thế nào thì được xem là làm tốt', 'success'],
            'in this role': ['ở vị trí này', 'role']
          }
        }
      }
    ]
  },
  {
    id: 'opinions',
    level: 'advanced',
    title: 'Thảo luận quan điểm',
    subtitle: 'Đưa lý lẽ, phản hồi và tìm điểm chung.',
    icon: 'chat',
    color: '#3D7864',
    minutes: 10,
    role: 'Đồng nghiệp góp ý về chính sách làm việc',
    partner: 'Morgan · Đồng nghiệp',
    intro: 'Nhóm đang cân nhắc làm việc từ xa vài ngày mỗi tuần. Hãy đưa quan điểm, phản hồi một lo ngại và đề xuất cách thử nghiệm.',
    turns: [
      {
        prompt: 'What’s your take on letting everyone work remotely two days a week?',
        promptVi: 'Bạn nghĩ sao về việc cho mọi người làm từ xa hai ngày mỗi tuần?',
        answer: 'I’d support it. Two remote days could give people more time for focused work while preserving regular time together in the office.',
        answerVi: 'Mình ủng hộ. Hai ngày làm từ xa có thể giúp mọi người có thêm thời gian tập trung mà vẫn gặp nhau đều đặn tại văn phòng.',
        hint: 'Nêu lập trường với “I’d support it” hoặc “I have some reservations”, rồi giải thích lý do.',
        matches: [/\b(?:support|oppose|agree|disagree|remotely|remote work|flexibility|reservations|in my view|i think|i believe)\b/i],
        react: 'I see your point.',
        reactVi: 'Mình hiểu ý bạn.',
        glossary: {
          prompt: {
            'what’s your take on': ['bạn nghĩ sao về', 'take'],
            'work remotely': ['làm việc từ xa', 'remotely']
          },
          answer: {
            'i’d support it': ['mình sẽ ủng hộ', 'support'],
            'remote days': ['ngày làm từ xa', 'remote'],
            'focused work': ['công việc cần tập trung', 'focus'],
            'preserving': ['vẫn giữ được', 'preserve']
          }
        }
      },
      {
        prompt: 'I worry that new team members might have a harder time getting help. How could we address that?',
        promptVi: 'Mình lo các thành viên mới sẽ khó nhờ hỗ trợ hơn. Ta có thể xử lý việc đó thế nào?',
        answer: 'That’s a fair concern. We could assign each new hire a buddy and set aside time for questions on both remote and office days.',
        answerVi: 'Lo ngại đó hợp lý. Ta có thể ghép mỗi nhân viên mới với một người hỗ trợ và dành thời gian giải đáp thắc mắc vào cả ngày làm từ xa lẫn ngày đến văn phòng.',
        hint: 'Công nhận lo ngại bằng “That’s a fair concern” rồi đề xuất một cách hỗ trợ cụ thể.',
        matches: [/\b(?:buddy|mentor|office hours|check[- ]ins?|onboarding|questions|support|train\w*|we (?:could|should|can))\b/i],
        react: 'That’s worth considering.',
        reactVi: 'Ý đó đáng cân nhắc.',
        glossary: {
          prompt: {
            'have a harder time': ['gặp khó khăn hơn', 'hard time'],
            'getting help': ['nhờ được hỗ trợ', 'help'],
            'address that': ['xử lý vấn đề đó', 'address']
          },
          answer: {
            'fair concern': ['lo ngại chính đáng', 'concern'],
            'new hire': ['nhân viên mới', 'hire'],
            'buddy': ['người đồng hành hỗ trợ', 'buddy'],
            'set aside time': ['dành riêng thời gian', 'set aside']
          }
        }
      },
      {
        prompt: 'Would you leave the choice of office days up to each person, or set shared days for the team?',
        promptVi: 'Bạn sẽ để mỗi người tự chọn ngày đến văn phòng hay đặt ngày chung cho cả nhóm?',
        answer: 'I’d set one shared office day for team meetings and let people choose the other days around their own schedules.',
        answerVi: 'Mình sẽ chọn một ngày chung ở văn phòng để họp nhóm và để mọi người tự sắp xếp các ngày còn lại theo lịch cá nhân.',
        hint: 'Chọn linh hoạt, ngày chung hoặc kết hợp cả hai. Nói rõ bạn chọn vì lợi ích gì.',
        matches: [/\b(?:shared|flexib\w*|choose|choice|fixed|same day|set|let people|individual|compromise|shared office day|team days)\b/i],
        react: 'Okay, I can see how that would work.',
        reactVi: 'Ừ, mình hình dung được cách đó sẽ vận hành thế nào.',
        glossary: {
          prompt: {
            'leave the choice': ['để quyền lựa chọn', 'choice'],
            'up to each person': ['tùy từng người quyết định', 'up to'],
            'shared days': ['những ngày cả nhóm cùng đến', 'shared']
          },
          answer: {
            'shared office day': ['ngày cả nhóm cùng đến văn phòng', 'shared'],
            'around their own schedules': ['theo lịch riêng của từng người', 'schedule']
          }
        }
      },
      {
        prompt: 'How would we know after a month whether the policy was working?',
        promptVi: 'Sau một tháng, ta dựa vào đâu để biết chính sách có hiệu quả?',
        answer: 'I’d compare response times and missed deadlines with the previous month. I’d also ask the team how easy it was to collaborate and get support.',
        answerVi: 'Mình sẽ so sánh thời gian phản hồi và số lần trễ hạn với tháng trước. Mình cũng sẽ hỏi cả nhóm xem việc phối hợp và nhờ hỗ trợ có dễ dàng không.',
        hint: 'Đưa ra một chỉ số có thể theo dõi và một cách lấy ý kiến của nhóm.',
        matches: [/\b(?:measure|track|compare|survey|feedback|deadlines|response time|metrics|check|review|ask the team)\b/i],
        react: 'Good, we’d have something concrete to look back on.',
        reactVi: 'Tốt đấy, vậy mình sẽ có dữ liệu cụ thể để xem lại.',
        glossary: {
          prompt: {
            'whether the policy was working': ['chính sách có hiệu quả hay không', 'work'],
            'policy': ['chính sách làm việc', 'policy']
          },
          answer: {
            'response times': ['thời gian phản hồi', 'response time'],
            'missed deadlines': ['những lần trễ hạn', 'deadline'],
            'collaborate': ['phối hợp với nhau', 'collaborate']
          }
        }
      },
      {
        prompt: 'What would you propose as our next step?',
        promptVi: 'Bạn đề xuất bước tiếp theo là gì?',
        answer: 'Let’s run a one-month trial, agree on what to measure before we start, and meet again afterward to decide whether to continue.',
        answerVi: 'Ta hãy thử trong một tháng, thống nhất trước các tiêu chí đánh giá rồi họp lại để quyết định có tiếp tục hay không.',
        hint: 'Chốt đề xuất với một việc cụ thể, thời hạn và cách ra quyết định sau đó.',
        matches: [/\b(?:trial|pilot|start|review|propose|let[’']?s|we should|we could|next step|test)\b/i],
        react: 'Let’s bring that to the team and hear what everyone thinks.',
        reactVi: 'Mình đem đề xuất đó ra trao đổi với cả nhóm nhé.',
        glossary: {
          prompt: {
            'next step': ['bước tiếp theo', 'step'],
            'propose': ['đề xuất', 'propose']
          },
          answer: {
            'run a one-month trial': ['thử nghiệm trong một tháng', 'trial'],
            'agree on': ['thống nhất về', 'agree'],
            'afterward': ['sau đó', 'afterward']
          }
        }
      }
    ]
  },
  {
    id: 'presentation',
    level: 'advanced',
    title: 'Thuyết trình & hỏi đáp',
    subtitle: 'Giải thích kết quả và trả lời câu hỏi khó.',
    icon: 'presentation',
    color: '#5D5D9A',
    minutes: 10,
    role: 'Người trình bày kết quả thử nghiệm',
    partner: 'Casey · Người nghe',
    intro: 'Bạn vừa thử mẫu đăng ký mới với 200 người. Tỷ lệ hoàn tất tăng từ 60% lên 72%. Hãy trình bày kết quả, giải thích giới hạn và đề xuất bước tiếp theo.',
    turns: [
      {
        prompt: 'Could you give us a quick overview of the problem you were trying to solve?',
        promptVi: 'Bạn có thể tóm tắt vấn đề mà nhóm đang cố giải quyết không?',
        answer: 'We noticed people were leaving before finishing the sign-up form. We wanted to find out whether a shorter form would help more users complete it.',
        answerVi: 'Nhóm nhận thấy mọi người rời trang trước khi điền xong mẫu đăng ký. Chúng tôi muốn biết liệu mẫu ngắn hơn có giúp nhiều người hoàn tất hơn không.',
        hint: 'Nêu vấn đề quan sát được trước, rồi nói nhóm muốn kiểm chứng điều gì.',
        matches: [/\b(?:sign[- ]?up|form|dropp?ed|leaving|completion|drop[- ]?off|complete|users)\b/i],
        react: 'Right, so the issue was getting people through the form.',
        reactVi: 'Mình hiểu rồi, vấn đề là giúp mọi người điền hết biểu mẫu.',
        glossary: {
          prompt: {
            'a quick overview': ['phần tóm tắt ngắn', 'overview'],
            'trying to solve': ['đang cố giải quyết', 'solve']
          },
          answer: {
            'sign-up form': ['mẫu đăng ký', 'sign-up'],
            'find out': ['tìm hiểu, xác định', 'find out'],
            'complete it': ['điền cho xong mẫu', 'complete']
          }
        }
      },
      {
        prompt: 'What was the most important result from the trial?',
        promptVi: 'Kết quả quan trọng nhất của thử nghiệm là gì?',
        answer: 'The completion rate rose from sixty to seventy-two percent. That’s an increase of twelve percentage points.',
        answerVi: 'Tỷ lệ hoàn tất tăng từ 60% lên 72%, tương đương 12 điểm phần trăm.',
        hint: 'Nói mức trước và sau. “Percentage points” dùng để diễn đạt khoảng cách giữa hai tỷ lệ phần trăm.',
        matches: [/\b(?:72|seventy[- ]two|twelve percentage points|12 percentage points)\b/i],
        react: 'That gives us a good sense of the size of the change.',
        reactVi: 'Vậy là mình có thể hình dung mức thay đổi rồi.',
        glossary: {
          prompt: {
            'result': ['kết quả', 'result'],
            'trial': ['đợt thử nghiệm', 'trial']
          },
          answer: {
            'completion rate': ['tỷ lệ hoàn tất', 'completion rate'],
            'rose': ['tăng lên', 'rise'],
            'percentage points': ['điểm phần trăm', 'percentage point']
          }
        }
      },
      {
        prompt: 'Two hundred participants is a fairly small sample. How confident are you in the findings?',
        promptVi: 'Hai trăm người là mẫu khá nhỏ. Bạn tự tin vào kết quả đến mức nào?',
        answer: 'It’s a promising early result. I’d run a larger test with different types of users before drawing a broad conclusion.',
        answerVi: 'Đây là kết quả ban đầu đầy triển vọng. Tôi sẽ thử với mẫu lớn hơn và nhiều nhóm người dùng hơn trước khi đưa ra kết luận chung.',
        hint: 'Thừa nhận giới hạn của mẫu và đề xuất cách kiểm tra kết quả trên phạm vi rộng hơn.',
        matches: [/\b(?:early|promising|preliminary|sample|larger|cautious|limited|confident|more data|another test|test again)\b/i],
        react: 'Fair enough. I think we’d all like to see that next test.',
        reactVi: 'Hợp lý. Mình nghĩ ai cũng muốn xem đợt thử tiếp theo.',
        glossary: {
          prompt: {
            'participants': ['người tham gia', 'participant'],
            'fairly small sample': ['mẫu thử khá nhỏ', 'sample'],
            'confident': ['tin tưởng, tự tin', 'confident'],
            'the findings': ['những kết quả thu được', 'finding']
          },
          answer: {
            'promising': ['có triển vọng', 'promising'],
            'drawing a broad conclusion': ['đưa ra kết luận chung', 'draw a conclusion']
          }
        }
      },
      {
        prompt: 'Could a shorter form create any problems for the support team?',
        promptVi: 'Mẫu ngắn hơn có thể tạo ra vấn đề nào cho nhóm hỗ trợ không?',
        answer: 'Possibly. If we remove information the support team needs, they may have to contact users later. We should track follow-up requests in the next test.',
        answerVi: 'Có thể. Nếu bỏ thông tin mà nhóm hỗ trợ cần, họ có thể phải liên hệ lại với người dùng. Ta nên theo dõi số lượt liên hệ bổ sung trong đợt thử tiếp theo.',
        hint: 'Nêu một đánh đổi cụ thể và cách bạn sẽ theo dõi tác động của nó.',
        matches: [/\b(?:support|information|follow[- ]ups?|contact|track|missing|risk|workload|trade[- ]off)\b/i],
        react: 'That’s an important trade-off for us to watch.',
        reactVi: 'Đó là một đánh đổi quan trọng mà mình nên theo dõi.',
        glossary: {
          prompt: {
            'create any problems': ['gây ra vấn đề nào', 'create'],
            'support team': ['nhóm hỗ trợ', 'support']
          },
          answer: {
            'track follow-up requests': ['theo dõi các lượt liên hệ bổ sung', 'follow-up'],
            'remove information': ['bỏ bớt thông tin', 'remove']
          }
        }
      },
      {
        prompt: 'If we approve the next test, what would you do first?',
        promptVi: 'Nếu thử nghiệm tiếp theo được duyệt, bạn sẽ làm gì đầu tiên?',
        answer: 'I’d agree on success criteria with the support and product teams, then set up a larger test to measure both form completions and support requests.',
        answerVi: 'Tôi sẽ thống nhất tiêu chí thành công với nhóm hỗ trợ và nhóm sản phẩm, rồi tổ chức thử nghiệm lớn hơn để đo cả tỷ lệ hoàn tất lẫn số yêu cầu hỗ trợ.',
        hint: 'Đề xuất việc ưu tiên đầu tiên và giải thích nó chuẩn bị gì cho lần thử tiếp theo.',
        matches: [/\b(?:criteria|success|set up|plan|agree|start|prioriti[sz]e|define|measure|participants|sample)\b/i],
        react: 'Thanks for walking us through the results and taking our questions.',
        reactVi: 'Cảm ơn bạn đã trình bày kết quả và trả lời các câu hỏi của chúng tôi.',
        glossary: {
          prompt: {
            'approve the next test': ['phê duyệt thử nghiệm tiếp theo', 'approve']
          },
          answer: {
            'success criteria': ['tiêu chí thành công', 'criterion'],
            'set up a larger test': ['tổ chức thử nghiệm lớn hơn', 'set up'],
            'form completions': ['lượt hoàn tất biểu mẫu', 'completion']
          }
        }
      }
    ]
  }
];

export default lessons;
