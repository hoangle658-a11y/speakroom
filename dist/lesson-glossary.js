import { lessons } from './lessons.js';
import { hospitalityLessons } from './hospitality.js';
import { sourceGlosses } from './source-glosses.js';

// Each entry is the meaning used in the lessons, followed by its dictionary headword.
function glossary(text) {
  return new Map(text.trim().split('\n').map((line) => {
    const [term, meaning, headword = term] = line.split('|');
    return [term, { meaning, headword }];
  }));
}

const words = glossary(`
a|một
an|một
the|đứng trước người hoặc vật đã xác định
i|tôi / mình
i'm|tôi / mình là, đang hoặc thấy|be
i'll|tôi / mình sẽ|will
i'd|tôi / mình muốn hoặc sẽ, tùy câu|would
i've|tôi / mình đã|have
you|bạn
your|của bạn
you're|bạn là hoặc đang|be
me|tôi / mình
my|của tôi / mình
we|chúng tôi / chúng ta
our|của chúng tôi / chúng ta
they|họ
their|của họ
it|nó / việc đó
it's|đó là hoặc đang|be
this|này / cái này
that|đó / cái đó
here|ở đây
there|ở đó
just|chỉ / vừa mới
usually|thường
still|vẫn
more|thêm / hơn
most|hầu hết / nhất
first|đầu tiên
next|tiếp theo / kế bên
again|lại / một lần nữa
together|cùng nhau
both|cả hai
about|về / khoảng
around|khoảng, khi nói về giờ hoặc số lượng
at|lúc hoặc tại
on|vào, khi nói về ngày / trên
in|ở, trong hoặc vào
of|của
out|ra ngoài
to|đến hoặc để
from|từ
for|cho hoặc trong khoảng
with|với
until|cho đến
before|trước khi
after|sau khi
over|hơn hoặc qua
under|dưới
while|trong khi
because|bởi vì
so|nên / vì vậy
and|và
or|hoặc
if|nếu
which|cái nào
what|gì / cái gì
what's|là gì|what
where|ở đâu
when|khi nào
how|như thế nào / bao nhiêu
any|nào / chút nào
anything|bất cứ thứ gì
something|một thứ gì đó
nothing|không có gì
much|nhiều, dùng với thứ không đếm được
all|tất cả
else|khác / thêm
well|tốt / khỏe
fine|ổn
nice|tốt / dễ chịu
great|tuyệt
good|tốt
okay|được / ổn|okay
yes|vâng / có
no|không
is|là / thì / đang|be
are|là / thì / đang|be
was|đã là / đã ở|be
were|đã là / đã ở|be
would|muốn hoặc sẽ, tùy câu
can|có thể
could|có thể, thường lịch sự hơn can
may|có thể hoặc xin phép
should|nên
do|làm hoặc trợ động từ trong câu hỏi
did|đã làm hoặc trợ động từ quá khứ|do
have|có
had|đã có|have
want|muốn
need|cần
prefer|thích hơn / muốn chọn hơn
like|thích
take|lấy / chọn / đi bằng
make|làm / tạo
get|lấy, nhận hoặc đến nơi
know|biết
think|nghĩ
agree|đồng ý
say|nói
tell|nói / kể
ask|hỏi
leave|rời đi / để lại
finish|hoàn thành
start|bắt đầu
help|giúp
meet|gặp
work|làm việc
study|nghiên cứu hoặc học
watch|xem
wear|mặc / đeo
go|đi
walk|đi bộ
turn|rẽ
pay|trả tiền
try|thử
spend|dành thời gian hoặc tiêu tiền
change|thay đổi / tiền thừa
bring|mang theo
call|gọi điện
send|gửi
check|kiểm tra
share|chia sẻ
explain|giải thích
improve|cải thiện
solve|giải quyết
support|hỗ trợ
compare|so sánh
handle|xử lý
include|bao gồm
lead|dẫn dắt
set|đặt ra
appreciate|trân trọng / cảm kích
working|đang làm việc|work
walking|đi bộ|walk
looking|đang tìm / đang nhìn|look
running|đang chạy / đang tiến hành|run
checking|kiểm tra|check
planning|lên kế hoạch|plan
name|tên
home|nhà
class|lớp học
school|trường học
office|văn phòng
team|nhóm
colleague|đồng nghiệp
people|mọi người
student|sinh viên / học sinh
project|dự án
tasks|các nhiệm vụ|task
deadline|hạn chót
deadlines|các hạn chót|deadline
feedback|phản hồi / góp ý
skill|kỹ năng
role|vai trò / vị trí công việc
result|kết quả
results|các kết quả|result
success|thành công
problem|vấn đề
issue|vấn đề
point|ý / điểm
points|các ý / điểm|point
question|câu hỏi
questions|các câu hỏi|question
measure|đo / cách đo
priority|điều ưu tiên
coffee|cà phê
latte|cà phê latte, pha với sữa đánh nóng
small|nhỏ / cỡ nhỏ
medium|vừa / cỡ vừa
large|lớn / cỡ lớn
size|cỡ / kích cỡ
order|đơn gọi món / gọi món
cash|tiền mặt
card|thẻ
dollars|đô la|dollar
please|làm ơn / từ dùng để nói lịch sự
thank|cảm ơn
thanks|cảm ơn|thanks
welcome|chào mừng
hey|chào, thân mật
hi|chào
corner|góc đường
station|nhà ga / trạm
library|thư viện
bank|ngân hàng
traffic|giao thông / xe cộ
lights|đèn|light
straight|thẳng
left|trái
right|phải, khi chỉ đường
far|xa
close|gần, khi nói về khoảng cách
across|ngang qua / phía đối diện
behind|đằng sau
front|phía trước
minutes|phút|minute
shirt|áo sơ mi
green|màu xanh lá
larger|lớn hơn|large
breakfast|bữa sáng
dinner|bữa tối
bed|giường
movie|phim
music|âm nhạc
week|tuần
morning|buổi sáng
afternoon|buổi chiều
day|ngày
today|hôm nay
tuesday|thứ Ba
wednesday|thứ Tư
saturday|thứ Bảy
sunday|Chủ nhật
early|sớm
schedule|lịch trình
free|rảnh, khi hỏi về thời gian
flight|chuyến bay
gate|cửa ra máy bay
seat|chỗ ngồi
window|cửa sổ
aisle|lối đi giữa các hàng ghế
bag|túi / hành lý
passport|hộ chiếu
boarding|việc lên máy bay|board
appointment|cuộc hẹn
time|giờ / thời gian / lần
plan|kế hoạch / lên kế hoạch
remote|từ xa
clear|rõ ràng
quick|nhanh
long|dài / lâu
important|quan trọng
better|tốt hơn|good
different|khác nhau
alex|Alex, tên riêng|-
linh|Linh, tên riêng|-
nguyen|Nguyễn, họ tiếng Việt|-
vietnam|Việt Nam|Vietnam
business|ngành kinh doanh
listening|đang nghe / việc nghe|listen
going|đi|go
walks|những cuộc đi dạo|walk
that's|đó là / vậy là|that
four|bốn
find|tìm
train|tàu hỏa
repeat|nhắc lại
five|năm
got|hiểu / đã hiểu|get
twenty|hai mươi
where's|ở đâu|where
now|bây giờ
seven|bảy
cook|nấu
eleven|mười một
also|cũng
be|là / được / ở, tùy câu
three|ba
see|xem / nhìn thấy
course|lẽ thường trong cụm of course
here's|đây là / đây ạ|here
bags|các kiện hành lý|bag
one|một
does|trợ động từ trong câu hỏi ngôi thứ ba số ít|do
clinic|phòng khám
ten|mười
two|hai
works|phù hợp, khi chọn giờ / ngày|work
full|đầy đủ
booked|đã được đặt lịch|book
confirm|xác nhận
coming|đến|come
background|kinh nghiệm và quá trình học tập, làm việc
drew|khiến ai quan tâm|draw
spent|đã dành thời gian|spend
past|vừa qua / đã qua
years|năm|year
coordinating|điều phối|coordinate
client|khách hàng
projects|dự án|project
drawn|bị thu hút / có hứng thú|draw
combines|kết hợp|combine
closely|chặt chẽ
teams|các nhóm|team
fell|đã rơi vào một tình trạng|fall
supplier|nhà cung cấp
missed|đã lỡ / trễ|miss
delivery|lần giao hàng
met|đã gặp / đã họp|meet
identify|xác định
changed|đã thay đổi|change
remaining|còn lại|remain
delivered|đã bàn giao|deliver
ahead|trước / sớm hơn
revised|đã được sửa đổi|revise
competing|xung đột / cạnh tranh|compete
priorities|các ưu tiên|priority
each|mỗi
impact|ảnh hưởng / tác động
delay|sự chậm trễ
then|sau đó
updating|cập nhật|update
doing|đang làm|do
getting|đang trở nên|get
presenting|thuyết trình|present
groups|các nhóm|group
volunteer|xung phong / tình nguyện
monthly|hằng tháng
updates|thông tin cập nhật|update
afterward|sau đó
look|trông như thế nào / có thể hình dung thế nào
months|tháng|month
letting|cho phép|let
everyone|mọi người
remotely|từ xa
days|ngày|day
give|cho / tạo điều kiện
focused|tập trung|focus
preserving|duy trì|preserve
regular|đều đặn
worry|lo lắng
new|mới
members|các thành viên|member
might|có thể, khi nói về khả năng
harder|khó hơn|hard
address|xử lý hoặc giải quyết một vấn đề
fair|hợp lý / chính đáng
concern|mối lo ngại
assign|chỉ định / phân công
hire|người được tuyển, khi là danh từ
buddy|người bạn đồng hành / người hỗ trợ
aside|sang một bên, trong cụm set aside là dành riêng
choice|lựa chọn
up|lên, hoặc một phần của cụm động từ
person|người
shared|chung / dùng chung|share
meetings|các cuộc họp|meeting
let|cho phép
choose|chọn
other|khác / còn lại
own|của chính mình
schedules|lịch trình|schedule
month|tháng
whether|liệu … hay không
policy|chính sách
response|phản hồi
times|thời gian / số lần|time
previous|trước đó
easy|dễ
collaborate|cộng tác / phối hợp
propose|đề xuất
as|với vai trò là / làm
step|bước
run|thực hiện, khi nói về thử nghiệm
one-month|kéo dài một tháng|month
trial|đợt thử nghiệm
decide|quyết định
continue|tiếp tục
us|chúng tôi / chúng ta
overview|phần tổng quan / tóm tắt
trying|đang cố gắng|try
noticed|đã nhận thấy|notice
leaving|đang rời đi|leave
finishing|hoàn tất|finish
sign-up|việc đăng ký|sign up
form|mẫu điền thông tin / biểu mẫu
wanted|đã muốn|want
shorter|ngắn hơn|short
users|người dùng|user
complete|hoàn tất
completion|việc hoàn tất
rate|tỷ lệ
rose|đã tăng lên|rise
sixty|sáu mươi
seventy-two|bảy mươi hai|seventy
percent|phần trăm
increase|mức tăng
twelve|mười hai
percentage|tỷ lệ phần trăm
hundred|trăm
participants|người tham gia|participant
fairly|khá / tương đối
sample|nhóm người hoặc dữ liệu được dùng để nghiên cứu
confident|tự tin
findings|kết quả / những điều tìm ra|finding
promising|đầy triển vọng
test|thử nghiệm
types|loại / nhóm|type
drawing|đưa ra, khi nói về một kết luận|draw
broad|chung / có phạm vi rộng
conclusion|kết luận
create|tạo ra / gây ra
problems|các vấn đề|problem
possibly|có thể
remove|loại bỏ
information|thông tin
needs|cần|need
contact|liên lạc với
later|sau đó / sau này
track|theo dõi
follow-up|tiếp theo / bổ sung
requests|các yêu cầu|request
approve|phê duyệt
criteria|các tiêu chí|criterion
product|sản phẩm
completions|các lượt hoàn tất|completion
cool|hay quá / tuyệt, khi đáp thân mật
canada|Canada, một quốc gia|Canada
oh|ồ / à
gotcha|mình hiểu rồi, nói thân mật
telling|kể / cho biết|tell
bit|một chút
yourself|bản thân bạn
sure|được chứ / chắc chắn
thing|điều / thứ
we'll|chúng tôi / chúng ta sẽ|will
drink's|đồ uống đã / đang|drink
ready|sẵn sàng
pretty|khá, trong cụm pretty close
anytime|không có gì, khi đáp lời cảm ơn
hope|hy vọng
catch|kịp, khi nói đến tàu hoặc xe
shout|gọi / báo
half|một nửa / phần nào
asleep|đang ngủ
grab|lấy nhanh
banana|quả chuối
way|đường đi / cách
little|một chút
myself|bản thân tôi
sharing|chia sẻ|share
fun|vui
hearing|nghe|hear
let's|chúng ta hãy|let
too|cũng
booking|thông tin đặt chỗ
noted|đã ghi nhận|note
open|sẵn có / đang mở
pull|kéo hoặc mở thông tin trong cụm pull up
calling|gọi điện|call
giving|cho / dành|give
sense|ý nghĩa / sự hợp lý
gives|cung cấp / cho|give
picture|bức tranh / cách hình dung
you'd|bạn sẽ / muốn|would
approach|cách tiếp cận
glad|vui / mừng
asked|đã hỏi|ask
worth|đáng
considering|cân nhắc|consider
we'd|chúng tôi / chúng ta sẽ|would
concrete|cụ thể
back|trở lại
hear|nghe
thinks|nghĩ|think
through|xuyên qua / qua từng bước
enough|đủ
taking|dành / lấy|take
another|một cái khác
detour|đường vòng / sự đi chệch hướng
meant|ý muốn nói|mean
might've|có thể đã|might
plot|tình tiết
took|đã đi / đã lấy|take
twist|bước ngoặt bất ngờ
shall|nào / sẽ, khi rủ ai làm cùng
put|đặt / diễn đạt
lid|nắp đậy
tap|chạm nhẹ
checked|đã ký gửi, khi nói về hành lý|check
you've|bạn đã|have
perfect|tuyệt / phù hợp hoàn toàn
`);

const phrases = glossary(`
nice to meet you|rất vui được gặp bạn|meet
how are you|bạn khỏe không?|how
good morning|chào buổi sáng|good morning
my name is|tên mình là|name
i'm from|mình đến từ|from
where are you from|bạn đến từ đâu?|from
how about you|còn bạn thì sao?|how about
thank you|cảm ơn|thank
you're welcome|không có gì / đừng khách sáo|you're welcome
no problem|không sao / không có gì|no problem
let me check|để tôi kiểm tra|let
i'd like|tôi muốn, dùng để yêu cầu lịch sự|would like
would you like|bạn có muốn không?|would like
can i get|cho tôi một… được không?|get
could i have|cho tôi một… được không?|have
for here|dùng tại chỗ|here
to go|mang đi khi gọi đồ ăn, thức uống|to go
that's all|chỉ vậy thôi / đủ rồi|that is all
anything else|có thêm gì nữa không?|else
pay by card|trả bằng thẻ|card
go straight|đi thẳng|straight
turn left|rẽ trái|turn
next to|sát bên / ngay cạnh|next to
in front of|ở phía trước|in front of
traffic lights|đèn giao thông|traffic light
how far|bao xa|far
on foot|đi bộ|on foot
get to|đến được|get
how long does it take|mất bao lâu?|take
try it on|thử mặc món này|try on
fitting room|phòng thử đồ|fitting room
looking for|đang tìm|look for
how much|bao nhiêu, khi hỏi giá|much
in a medium|cỡ vừa|medium
get up|thức dậy / ra khỏi giường|get up
go to bed|đi ngủ|go to bed
go home|về nhà|home
have breakfast|ăn sáng|breakfast
are you free|bạn có rảnh không?|free
works for me|tôi thấy giờ đó / phương án đó phù hợp|work
how about|… thì sao? dùng để đề nghị|how about
let's|chúng ta hãy|let
check in|ký gửi hành lý, trong câu có bag hoặc bags|check in
boarding pass|thẻ lên máy bay|boarding pass
carry-on|hành lý xách tay|carry-on
checked bag|hành lý ký gửi|baggage
window seat|ghế cạnh cửa sổ|window seat
aisle seat|ghế cạnh lối đi|aisle seat
work under pressure|làm việc dưới áp lực|under pressure
under pressure|trong tình huống chịu áp lực|under pressure
i see your point|tôi hiểu ý bạn|point
trade-off|sự đánh đổi|trade-off
trade-offs|những sự đánh đổi|trade-off
wrap up|tóm lại / kết thúc|wrap up
free time|thời gian rảnh|spare time
your free time|thời gian rảnh của bạn|spare time
in your free time|vào lúc bạn rảnh|spare time
listening to music|nghe nhạc|listen
going for walks|đi dạo|go for a walk
go for a walk|đi dạo|go for a walk
what can i get for you|bạn muốn gọi món gì?|get
what size|cỡ nào|size
for here or to go|dùng tại chỗ hay mang đi|to go
that's four dollars|tổng cộng bốn đô la|dollar
how would you like to pay|bạn muốn trả bằng cách nào?|pay
train station|ga tàu|train station
say that again|nói lại điều vừa nói|say
how long does it take to walk there|đi bộ đến đó mất bao lâu?|take
got it|mình hiểu rồi|get
thanks for your help|cảm ơn vì đã giúp|help
in particular|cụ thể / đặc biệt|in particular
over there|ở đằng kia|over there
for now|trước mắt / lúc này|for now
that's all for now|trước mắt vậy là đủ rồi|for now
at home|ở nhà|at home
cook dinner|nấu bữa tối|dinner
after work or school|sau giờ làm hoặc giờ học|after
around eleven|khoảng mười một giờ|around
this saturday|thứ Bảy này|Saturday
in the afternoon|vào buổi chiều|afternoon
i can also do sunday|chủ nhật mình cũng rảnh|do
a good time for you|giờ nào tiện cho bạn|time
works for you|phù hợp với lịch của bạn|work
get coffee|đi uống cà phê|coffee
of course|vâng, được chứ|of course
may i see|cho tôi xem … được không?|may
what time does boarding start|mấy giờ bắt đầu lên máy bay?|board
make an appointment|đặt lịch hẹn|appointment
full name|họ tên đầy đủ|full name
appointment is booked|lịch hẹn đã được đặt|book
confirm the day and time|xác nhận lại ngày và giờ|confirm
coming in|đến tham dự trực tiếp, ở đây là đến buổi phỏng vấn|come in
walk me through|trình bày lần lượt cho tôi nghe|walk through
drew you to|khiến bạn quan tâm đến|draw
drawn to|có hứng thú với|draw
the past two years|hai năm vừa qua|past
client projects|các dự án cho khách hàng|client
across teams|giữa các nhóm|across
fell behind schedule|bị chậm tiến độ|fall behind
behind schedule|chậm tiến độ|behind schedule
missed a delivery|không giao đúng thời điểm đã hẹn|miss
met with the team|họp với nhóm|meet with
remaining tasks|những phần việc còn lại|remain
ahead of|trước / sớm hơn|ahead of
revised deadline|hạn chót đã điều chỉnh|revise
competing priorities|những ưu tiên mâu thuẫn nhau|compete
impact of a delay|ảnh hưởng của việc trì hoãn|delay
agree on a priority|thống nhất điều cần ưu tiên|agree
getting better at|đang tiến bộ trong việc|get better
large groups|những nhóm đông người|group
volunteer to lead|xung phong dẫn dắt hoặc trình bày|volunteer
monthly updates|phần cập nhật hằng tháng|monthly
what would success look like|kết quả thế nào thì được xem là làm tốt?|look like
your take on|quan điểm của bạn về|take
work remotely|làm việc từ xa|remote
two days a week|hai ngày một tuần|week
focused work|công việc cần tập trung|focus
team members|các thành viên trong nhóm|team
have a harder time|gặp nhiều khó khăn hơn|hard time
getting help|nhờ được người khác giúp|get
fair concern|mối lo ngại hợp lý|concern
new hire|nhân viên mới tuyển|hire
set aside time|dành riêng thời gian|set aside
office days|những ngày làm tại văn phòng|office
up to each person|để mỗi người tự quyết định|up to
shared office day|ngày làm việc tại văn phòng chung cho cả nhóm|share
team meetings|các buổi họp nhóm|meeting
around their own schedules|theo lịch riêng của họ|schedule
policy was working|chính sách có hiệu quả|work
response times|thời gian phản hồi|response time
missed deadlines|các lần không hoàn thành đúng hạn|deadline
previous month|tháng trước|previous
get support|nhận được sự hỗ trợ|support
run a one-month trial|tổ chức thử nghiệm kéo dài một tháng|trial
agree on what to measure|thống nhất những tiêu chí cần đánh giá|measure
give us a quick overview|tóm tắt nhanh cho chúng tôi|overview
trying to solve|cố gắng giải quyết|solve
find out whether|tìm hiểu xem liệu … hay không|find out
sign-up form|mẫu đăng ký|sign up
shorter form|mẫu điền ngắn hơn|form
completion rate|tỷ lệ hoàn tất|rate
rose from sixty to seventy-two percent|đã tăng từ 60% lên 72%|rise
percentage points|điểm phần trăm|percentage point
two hundred participants|hai trăm người tham gia|participant
fairly small sample|mẫu thử nghiệm khá nhỏ|sample
promising early result|kết quả ban đầu đầy triển vọng|promising
larger test|đợt thử nghiệm có quy mô lớn hơn|test
different types of users|nhiều nhóm người dùng khác nhau|type
drawing a broad conclusion|đưa ra một kết luận chung|draw a conclusion
support team|nhóm hỗ trợ|support
contact users later|liên lạc lại với người dùng sau|contact
follow-up requests|các yêu cầu hoặc lượt liên hệ thêm sau đó|follow-up
approve the next test|duyệt thử nghiệm tiếp theo|approve
success criteria|các tiêu chí để đánh giá thành công|criterion
product teams|các nhóm phụ trách sản phẩm|product
set up a larger test|tổ chức một đợt thử nghiệm quy mô lớn hơn|set up
form completions|số lượt điền xong biểu mẫu|completion
support requests|yêu cầu hỗ trợ|request
a bit|một chút|bit
sure thing|được chứ / tất nhiên|sure thing
you got it|được rồi / mình làm ngay|get
good choice|lựa chọn hay đấy|choice
coming up|sắp có ngay|come up
all right|được rồi|all right
feel free|cứ tự nhiên|feel free
grab a seat|chọn chỗ ngồi|seat
go ahead|cứ làm đi|go ahead
around the corner|ngay gần góc đường|around the corner
straight ahead|thẳng về phía trước|straight ahead
catch your train|kịp chuyến tàu của bạn|catch
give me a shout|gọi hoặc báo cho mình|shout
half asleep|vẫn còn ngái ngủ|asleep
on my way out|trên đường ra ngoài|on one's way
time to myself|thời gian riêng cho mình|time
thanks for sharing|cảm ơn vì đã chia sẻ|share
i'm in|mình tham gia|in
see you then|gặp bạn lúc đó nhé|see
you're all set|mọi thứ của bạn đã xong|all set
have a great flight|chúc bạn có chuyến bay tốt đẹp|flight
pull up|mở hoặc tìm thông tin trên màn hình|pull up
worth considering|đáng cân nhắc|consider
glad you asked|rất vui vì bạn đã hỏi|ask
plot twist|tình tiết bất ngờ|plot twist
another way|cách khác|way
put it another way|nói theo một cách khác|put
hang on|chờ chút|hang on
little detour|chệch hướng một chút|detour
give that question a go|thử trả lời câu hỏi đó|give it a go
`);

const lessonSpecific = {
  coffee: glossary(`
black|đen, tức là không pha sữa|black
here|tại chỗ, tức là dùng ngay ở quán|here
oat|yến mạch, nguyên liệu của sữa yến mạch|oat
  `),
  directions: glossary(`
right|bên phải, khi chỉ phương hướng|right
left|bên trái, khi chỉ phương hướng|left
here|chỗ đang đứng / chỗ này|here
  `),
  shopping: glossary(`
medium|cỡ vừa|medium
large|cỡ lớn|large
small|cỡ nhỏ|small
  `),
  airport: glossary(`
checking|ký gửi, khi nói về gửi hành lý lên máy bay|check
gate|cửa ra máy bay|gate
  `),
  phone: glossary(`
speaking|tôi nghe đây, khi nghe điện thoại|speak
  `),
};

export function normalize(text) {
  return text.normalize('NFKC')
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[‐–—]/g, '-')
    .replace(/[^a-z0-9'-]+/g, ' ')
    .trim();
}

const stopwords = new Set(("a an the i me my you your him his her their they our we us it is am are was were be been "
  + "to from that this by on at as of for in and or with will would could may should can have has had not do did does "
  + "what who how which any but so if i'm i'd i'll you're it's that's let's don't where's here's").split(' '));

const lessonsById = new Map([...lessons, ...hospitalityLessons].map((lesson) => [lesson.id, lesson]));

function containsWords(sentence, fragment) {
  return (' ' + sentence + ' ').includes(' ' + fragment + ' ');
}

function buildContext(english, context) {
  const [lessonId, turnIndex, field] = context.split(':');
  const scoped = new Map();
  const entries = lessonsById.get(lessonId)?.turns[turnIndex]?.glossary?.[field] ?? {};
  for (const [term, [meaning, headword]] of Object.entries(entries)) {
    scoped.set(normalize(term), { meaning, headword: headword === 'free time' ? 'spare time' : headword });
  }

  const local = lessonSpecific[lessonId] ?? new Map();
  const actualPhrases = new Map();
  for (const layer of [phrases, new Map(Object.entries(sourceGlosses)), local, scoped]) {
    for (const [term, entry] of layer) {
      if (term.includes(' ') && containsWords(english, term)) actualPhrases.set(term, entry);
    }
  }
  return { local, scoped, actualPhrases };
}

function getEntry(term, scope) {
  return scope.scoped.get(term) ?? scope.local.get(term) ?? scope.actualPhrases.get(term) ?? words.get(term);
}

function getParts(fragment, scope) {
  const terms = fragment.split(' ');
  const parts = [];
  let covered = 0;
  for (let start = 0; start < terms.length;) {
    let part;
    for (let end = terms.length; end > start; end--) {
      const term = terms.slice(start, end).join(' ');
      const source = sourceGlosses[term];
      const entry = getEntry(term, scope) ?? source;
      if (!entry || stopwords.has(term)) continue;
      part = { term, meaning: entry.meaning, headword: source?.headword ?? entry.headword };
      covered = end;
      break;
    }
    if (part) {
      parts.push(part);
      start = covered;
    } else {
      const term = terms[start];
      if (!stopwords.has(term) && /^[a-z][a-z'-]{2,}$/.test(term)) parts.push({ term, headword: term });
      start++;
    }
  }
  return parts;
}

function headwords(parts) {
  return [...new Set(parts.map(part => part.headword).filter(term => term && term !== '-'))].slice(0, 4);
}

function contextualEntry(chosen, scope) {
  const exact = getEntry(chosen, scope);
  const sourced = sourceGlosses[chosen];
  if (scope.scoped.has(chosen) || scope.local.has(chosen) || scope.actualPhrases.has(chosen) || sourced) {
    return { entry: exact ?? sourced, term: chosen };
  }

  const selectedPhrase = [...scope.actualPhrases]
    .filter(([term]) => containsWords(term, chosen))
    .sort(([first], [second]) => first.length - second.length)[0];

  if (selectedPhrase && (!exact || !stopwords.has(chosen))) {
    const [term, entry] = selectedPhrase;
    return { entry, term };
  }
  return { entry: exact, term: chosen };
}

export function lookupInContext(selection, english, vietnamese, context = '') {
  const whole = normalize(english);
  const chosen = normalize(selection);
  const wholeSentence = chosen === whole;
  const scope = buildContext(whole, context);
  if (wholeSentence) {
    return { wholeSentence, translation: vietnamese, headwords: headwords(getParts(chosen, scope)) };
  }

  const { entry, term } = contextualEntry(chosen, scope);
  if (entry) {
    const source = sourceGlosses[term];
    return {
      wholeSentence,
      translation: entry.meaning,
      contextNote: term !== chosen ? `Trong cụm “${term}”.` : '',
      dictionaryMeaning: source?.meaning !== entry.meaning ? source?.meaning : '',
      headwords: headwords([source ?? entry]),
    };
  }

  const parts = getParts(chosen, scope);
  return {
    wholeSentence,
    parts: parts.filter(part => part.meaning).slice(0, 5),
    headwords: headwords(parts),
  };
}
