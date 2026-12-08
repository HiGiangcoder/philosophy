---
id: nhan-qua
order: 5
name: Nhân quả
en: Causality
summary: 'Phân tích quan hệ nhân quả: cái gì làm cho một sự kiện sinh ra sự kiện khác, và ta biết điều đó bằng cách nào.'
questions:
- angle: Bản chất & định nghĩa
  q: "Nhân quả có tính tất yếu hay chỉ là quy luật xác suất?"
- angle: Nguồn gốc & lịch sử
  q: "Vì sao Kant trong Critique of Pure Reason chuyển nhân quả từ quan hệ trong thế giới sang quy luật của chính trí chủ?"
- angle: Các lập trường
  q: "Nhân quả là quan hệ khách quan của thế giới hay là thói quen tâm lý?"
- angle: Các lập trường
  q: "Định nghĩa nhân quả qua can thiệp của Judea Pearl khác gì với mô hình quy luật của Nancy Cartwright — mỗi bên giải thích hiện tượng nào tốt hơn?"
- angle: Phản biện & giới hạn
  q: "Từ lý thuyết nhân quả, ta rút được tiêu chuẩn trách nhiệm đạo đức nào khi quy luật của Cartwright chỉ đúng 'ceteris paribus'?"
- angle: Liên hệ & so sánh
  q: "Có thể suy ra nhân quả chỉ từ tương quan thống kê không?"
- angle: Vận dụng & hiện sinh
  q: "Khi can thiệp vào một biến trong sơ đồ của Pearl, ta kiểm chứng được điều gì về mũi tên nhân quả mà tương quan thuần túy không cho biết?"
concepts:
- Nguyên nhân
- Kết quả
- Tương quan
- Quy luật
- Can thiệp
- Nhân quả xuôi – ngược
- Sơ đồ nhân quả (DAG)
- Ceteris paribus
thinkers:
- Aristotle
- David Hume
- Immanuel Kant
- John Mackie
- Judea Pearl
- Nancy Cartwright
- James Woodward
texts:
- "Aristotle — Physics"
- "Hume — An Enquiry Concerning Human Understanding"
- "Kant — Critique of Pure Reason"
- "Mackie — The Cement of the Universe"
- "Pearl — Causality"
- "Cartwright — The Dappled World"
- "Woodward — Making Things Happen"
related:
- thuyet-quyet-dinh
- triet-hoc-khoa-hoc
- sieu-hinh-hoc
- tat-yeu-ngau-nhien
- ban-the-luan
---

## Khái quát

Một trong những câu hỏi cổ xưa và dai dẳng nhất của triết học là: vì sao mọi thứ xảy ra theo cách chúng xảy ra? Khi một viên đá rơi xuống đất, vì sao nó rơi chứ không bay lên? Khi một người uống thuốc độc và chết, thuốc độc có thực sự "gây ra" cái chết, hay chỉ là một sự kiện xảy ra trước cái chết trong chuỗi các sự kiện? **Nhân quả** (*Causality*) là nhánh triết học nghiên cứu chính xác mối quan hệ ấy: cái gì làm cho một sự kiện sinh ra sự kiện khác, và ta biết điều đó bằng cách nào.

Trong bản đồ nhánh **Siêu hình học & Tồn tại học**, chủ đề **Nhân quả** mở rộng từ các vấn đề về tồn tại, bản chất và tất yếu sang câu hỏi về sự liên kết giữa các sự kiện trong thời gian. Nếu các chủ đề trước đã bàn về cái gì thực sự tồn tại và bản chất của thực tại, thì Nhân quả đặt câu hỏi: các sự kiện trong thực tại liên hệ với nhau theo quy luật nào, và ta có thể nắm bắt quy luật đó với độ tin cậy nào?

Sức sống của chủ đề nằm ở chỗ nó không chỉ là vấn đề hàn lâm. Nhân quả là xương sống của khoa học thực nghiệm, của pháp luật (ai chịu trách nhiệm?), của y học (thuốc nào chữa bệnh?), của chính sách công (chính sách A có thực sự làm giảm nghèo?), và của đời sống thường ngày (nếu tôi làm X thì Y sẽ xảy ra). Mỗi khi ta nói "vì", "nên", "do đó", ta đang ngầm cam kết một tuyên bố nhân quả.

**Trục khái niệm:** Nguyên nhân, Kết quả, Tương quan, Quy luật, Can thiệp, Nhân quả xuôi – ngược, Sơ đồ nhân quả (DAG), Ceteris paribus.

**Triết gia và tác giả tiêu biểu:** Aristotle, David Hume, Immanuel Kant, John Mackie, Judea Pearl, Nancy Cartwright và James Woodward.

**Tác phẩm và nguồn gợi ý:** Aristotle — *Physics*, Hume — *An Enquiry Concerning Human Understanding*, Kant — *Critique of Pure Reason*, Mackie — *The Cement of the Universe*, Pearl — *Causality*, Cartwright — *The Dappled World*, Woodward — *Making Things Happen*.

**Chủ đề liên quan:** Thuyết quyết định, Triết học khoa học, Siêu hình học, Tất yếu & Ngẫu nhiên, Bản thể luận.

## Vấn đề cốt lõi

### Nhân quả không phải là "cái gì theo sau cái gì" mà là "cái gì làm cho cái gì"

Một trong những sai lầm phổ biến nhất khi nghĩ về nhân quả là đồng nhất nó với trật tự thời gian: A xảy ra trước B, nên A là nguyên nhân của B. Nhưng đi trước về thời gian (temporal precedence) không đủ. Mặt trời mọc trước khi gà gáy, nhưng mặt trời không "gây ra" tiếng gà gáy theo nghĩa mà ta cần. Nhân quả đòi hỏi một mối quan hệ chặt chẽ hơn: nguyên nhân phải theo một nghĩa nào đó "làm cho" kết quả xảy ra, "sinh ra" kết quả, hoặc "chịu trách nhiệm" cho kết quả. Chính câu hỏi "làm cho" (make happen) này mới là trung tâm.

### Ba câu hỏi lớn: bản thể, nhận thức, thực hành

Bất kỳ lý thuyết nhân quả nào cũng phải trả lời ba câu hỏi. (1) **Bản thể (ontology):** nhân quả là một quan hệ có thật trong thế giới, hay chỉ là thói quen tâm lý / quy ước ngôn ngữ? (2) **Nhận thức (epistemology):** ta biết một quan hệ nhân quả bằng cách nào — qua quan sát lặp lại, qua lý trí, hay qua can thiệp? (3) **Thực hành (methodology):** làm thế nào để ta có thể can thiệp vào thế giới để đạt kết quả mong muốn, và làm thế nào để quy trách nhiệm?

### Từ quy luật đến can thiệp: sự chuyển dịch thế kỷ 20

Trong phần lớn lịch sử triết học, nhân quả được hiểu là "quan hệ giữa các sự kiện" hoặc "quy luật bao trùm". Nhưng từ nửa sau thế kỷ 20, các nhà triết học và thống kê gia bắt đầu đặt trọng tâm vào khái niệm "can thiệp" (intervention): A là nguyên nhân của B nếu, khi ta can thiệp để thay đổi A (giữ mọi thứ khác không đổi), B thay đổi. Sự chuyển dịch này — từ "quan sát thụ động" sang "hành động can thiệp" — đã cách mạng hóa cách ta hiểu nhân quả và là nền tảng cho khoa học dữ liệu, y học thực chứng và trí tuệ nhân tạo hiện đại.

## Bản đồ câu hỏi

Chủ đề này triển khai **7 câu hỏi trọng tâm** theo **6 góc nhìn chuẩn**, dẫn dắt người đọc từ việc phân định khái niệm nền tảng, truy nguyên lịch sử tư tưởng, so sánh các lập trường lớn, tiến hành phản biện công bằng, đối chiếu với tương quan thống kê cho tới thực hành can thiệp.

### Bản chất & định nghĩa

**Câu hỏi trọng tâm:** *Nhân quả có tính tất yếu hay chỉ là quy luật xác suất?*

Câu hỏi này chạm vào bản chất của mối quan hệ nhân quả: khi A là nguyên nhân của B, B có nhất thiết phải xảy ra (tất yếu, deterministic) hay chỉ xảy ra với xác suất cao (xác suất, probabilistic)? Lập trường tất yếu cho rằng nhân quả là quan hệ tất định: nếu nguyên nhân hiện diện đầy đủ và không có trở ngại, kết quả phải xảy ra. Lập trường xác suất cho rằng ngay cả khi nguyên nhân hiện diện, kết quả chỉ xảy ra với xác suất nhất định — như hút thuốc làm tăng xác suất ung thư phổi nhưng không đảm bảo.

Ví dụ: Một bệnh nhân uống thuốc kháng sinh đúng liều để trị nhiễm khuẩn. Theo lập trường tất yếu, nếu nguyên nhân (thuốc + điều kiện phù hợp) hiện diện, kết quả (khỏi bệnh) phải xảy ra. Nhưng thực tế có bệnh nhân không đáp ứng do kháng thuốc, do hệ miễn dịch yếu. Lập trường xác suất giải thích điều này dễ hơn: thuốc là nguyên nhân theo nghĩa nó làm tăng xác suất khỏi bệnh, không phải đảm bảo.

### Nguồn gốc & lịch sử

**Câu hỏi trọng tâm:** *Vì sao Kant trong Critique of Pure Reason chuyển nhân quả từ quan hệ trong thế giới sang quy luật của chính trí chủ?*

Câu hỏi này truy nguyên sự chuyển dịch lớn trong lịch sử triết học nhân quả. Aristotle coi nhân quả là một trong những nguyên lý cơ bản của tự nhiên — thế giới vốn dĩ có cấu trúc nhân quả. Hume hoài nghi điều này, cho rằng ta chỉ thấy sự liên tiếp thường xuyên (constant conjunction), còn "tất yếu" là thói quen tâm lý. Kant phản ứng với Hume bằng cách lập luận rằng nhân quả không phải là quan hệ ta rút ra từ kinh nghiệm, mà là điều kiện tiên nghiệm (a priori) của chính trí chủ — không có範 trù nhân quả, kinh nghiệm có trật tự sẽ không thể nào có được.

Ví dụ: Khi ta thấy quả bóng A va vào bóng B và B chuyển động, Kant nói ta không "quan sát" nhân quả như một thuộc tính của thế giới; thay vào đó, trí chủ đã tự động áp dụng範 trù nhân quả để tổ chức các cảm giác thành một sự kiện có nghĩa. Nếu không có範 trù này, ta chỉ thấy một loạt hình ảnh rời rạc không liên hệ.

### Các lập trường

**Câu hỏi trọng tâm:** *Nhân quả là quan hệ khách quan của thế giới hay là thói quen tâm lý?*

Đây là câu hỏi trung tâm của cuộc tranh luận Hume. Hume lập luận rằng ta không bao giờ quan sát được "sức mạnh sản sinh" (productive power) liên kết nguyên nhân và kết quả. Điều ta quan sát được chỉ là: A luôn đi trước B, A và B liên tục đi cùng nhau (constant conjunction). Từ đó, tâm trí ta hình thành "thói quen" (custom/habit) kỳ vọng B khi thấy A. Vì vậy, nhân quả không phải là quan hệ khách quan của thế giới, mà là một "phép chiếu" của tâm trí lên thế giới.

Ví dụ: Ta thấy lửa và cảm giác nóng nhiều lần. Khi thấy lửa lần sau, ta kỳ vọng nóng. Hume nói kỳ vọng đó không đến từ việc ta "thấy" sức mạnh sản sinh của lửa, mà từ thói quen tâm lý. Tuy nhiên, nhiều triết gia sau Hume (như Kant, Mackie) cho rằng Hume đã bỏ qua khía cạnh cấu trúc của thế giới — không phải mọi sự liên tiếp đều sinh ra thói quen nhân quả.

**Câu hỏi trọng tâm:** *Định nghĩa nhân quả qua can thiệp của Judea Pearl khác gì với mô hình quy luật của Nancy Cartwright — mỗi bên giải thích hiện tượng nào tốt hơn?*

Pearl định nghĩa nhân quả qua "sơ đồ nhân quả" (causal DAG) và khái niệm "can thiệp" (do-operator): A là nguyên nhân của B nếu, khi ta can thiệp để đặt A = a (giữ mọi thứ khác không đổi), phân phối của B thay đổi. Cartwright, ngược lại, nhấn mạnh "quy luật nhân quả" (causal laws) và khái niệm "ceteris paribus" — quy luật chỉ đúng khi mọi điều kiện khác được giữ nguyên, và thế giới thực luôn "lốm đốm" (dappled) với các quy luật địa phương.

Pearl mạnh hơn trong giải thích các hiện tượng có thể can thiệp và tính toán (ví dụ: hiệu quả của thuốc trong thử nghiệm lâm sàng có nhóm chứng). Cartwright mạnh hơn trong giải thích tại sao các quy luật khoa học không phải là "quy luật phổ quát vĩnh cửu" mà là các quy luật địa phương, phụ thuộc bối cảnh.

Ví dụ: Trong y học, Pearl giúp ta tính toán "nếu ta bắt buộc bệnh nhân uống thuốc (can thiệp), xác suất khỏi bệnh là bao nhiêu" bằng sơ đồ nhân quả. Cartwright nhắc rằng quy luật "thuốc X chữa bệnh Y" chỉ đúng trong bối cảnh có hệ miễn dịch nhất định, không có tương tác thuốc khác — và trong thế giới thực, các điều kiện "ceteris paribus" hiếm khi thỏa mãn hoàn toàn.

### Phản biện & giới hạn

**Câu hỏi trọng tâm:** *Từ lý thuyết nhân quả, ta rút được tiêu chuẩn trách nhiệm đạo đức nào khi quy luật của Cartwright chỉ đúng 'ceteris paribus'?*

Câu hỏi này kết nối nhân quả với đạo đức và pháp luật. Nếu quy luật nhân quả chỉ đúng "ceteris paribus" (mọi điều khác bằng nhau), thì trong thế giới thực — nơi mọi điều khác không bao giờ bằng nhau — việc quy trách nhiệm trở nên phức tạp. Ta không thể đơn giản nói "A gây ra B nên A chịu trách nhiệm" vì luôn có các yếu tố xen vào (intervening causes), điều kiện nền (background conditions), và sự ngẫu nhiên.

Ví dụ: Một tài xế lái xe quá tốc độ và gây tai nạn. Nhưng nếu có một cơn bão bất ngờ làm đường trơn, và một xe khác chạy đèn đỏ đâm vào, thì "nguyên nhân" của tai nạn là gì? Pháp luật thường dùng khái niệm "nguyên nhân gần" (proximate cause) và "nguyên nhân đầy đủ" (sufficient cause) để phân định trách nhiệm. Lý thuyết nhân quả của Cartwright nhắc ta rằng trách nhiệm đạo đức không thể rút ra mechanical từ quy luật nhân quả, vì quy luật luôn có giới hạn "ceteris paribus".

### Liên hệ & so sánh

**Câu hỏi trọng tâm:** *Có thể suy ra nhân quả chỉ từ tương quan thống kê không?*

Câu trả lời ngắn là: không. Tương quan (correlation) chỉ cho biết hai biến cùng biến đổi theo một pattern, nhưng không cho biết biến nào gây ra biến nào, hay liệu có một biến thứ ba (confounder) gây ra cả hai. Đây là câu hỏi trung tâm của thống kê và khoa học dữ liệu hiện đại.

Ví dụ kinh điển: Số bán kem và số ca đuối nước cùng tăng trong mùa hè. Tương quan rất cao. Nhưng kem không gây đuối nước; nguyên nhân chung là thời tiết nóng (biến thứ ba). Một ví dụ khác: Ung thư phổi và ngón tay vàng (do hút thuốc) tương quan cao, nhưng không phải ngón tay vàng gây ung thư. Chỉ khi ta có thêm kiến thức về cơ chế (mechanism) hoặc thực hiện can thiệp (thử nghiệm ngẫu nhiên), ta mới có thể suy ra nhân quả.

### Vận dụng & hiện sinh

**Câu hỏi trọng tâm:** *Khi can thiệp vào một biến trong sơ đồ của Pearl, ta kiểm chứng được điều gì về mũi tên nhân quả mà tương quan thuần túy không cho biết?*

Sơ đồ nhân quả (DAG) của Pearl biểu diễn các biến bằng nút và quan hệ nhân quả bằng mũi tên có hướng. Khi ta can thiệp vào một biến (do-operator), ta thực chất "cắt" các mũi tên đi vào biến đó (vì can thiệp là nguyên nhân từ bên ngoài, không bị ảnh hưởng bởi các nguyên nhân tự nhiên của biến). Điều này cho phép ta tính toán "hiệu ứng nhân quả" (causal effect) — điều mà tương quan thuần túy không thể cho biết.

Ví dụ: Giả sử có sơ đồ: Mưa (R) → Đường ướt (W) → Tai nạn (A), và R → A (mưa cũng làm giảm tầm nhìn). Tương quan giữa W và A cao, nhưng nếu ta can thiệp để làm đường ướt (tưới nước) mà không mưa, tai nạn có tăng không? Sơ đồ của Pearl cho biết: can thiệp vào W cắt mũi tên R→W, nên hiệu ứng của W lên A có thể tính toán riêng. Kết quả có thể là: làm đường ướt không làm tăng tai nạn (vì nguyên nhân thực là mưa giảm tầm nhìn). Đây là điều tương quan thuần túy không thể phân biệt.

## Khái niệm then chốt

### Nguyên nhân

**Định nghĩa và nguồn gốc:** Khái niệm trung tâm của toàn bộ chủ đề. Trong truyền thống Aristotle, nguyên nhân (aitia) có bốn loại: nguyên nhân chất liệu (material cause), hình thức (formal cause), động lực (efficient cause) và mục đích (final cause). Trong triết học hiện đại (Hume, Kant, Pearl), "nguyên nhân" thường được hiểu là nguyên nhân động lực (efficient cause) — cái gì "làm cho" sự kiện khác xảy ra. John Mackie định nghĩa nguyên nhân như một "điều kiện không đủ nhưng cần thiết trong một tập hợp không đủ nhưng cần thiết" (INUS condition).

**Vai trò trong tranh luận triết học:** Khái niệm này là điểm tựa của mọi câu hỏi trong chủ đề. Nếu không làm rõ "nguyên nhân" nghĩa là gì, mọi tranh luận về nhân quả sẽ nói qua nhau. Aristotle mở rộng khái niệm, Hume thu hẹp, Pearl toán học hóa.

**Ví dụ minh họa:** Trong một vụ cháy nhà, "nguyên nhân" có thể là tia lửa (điều kiện INUS), nhưng cũng có thể là sự có mặt của oxy, vật liệu cháy, và không có người dập lửa. Không có yếu tố nào đơn độc là "nguyên nhân đầy đủ", nhưng mỗi yếu tố là một phần của nguyên nhân.

### Kết quả

**Định nghĩa và nguồn gốc:** Sự kiện xảy ra do nguyên nhân. Trong logic nhân quả, kết quả là sự kiện được "sinh ra" bởi nguyên nhân. David Lewis định nghĩa nhân quả qua "sự phụ thuộc ngược dòng" (counterfactual dependence): E là kết quả của C nếu, trong thế giới gần nhất mà C không xảy ra, E không xảy ra.

**Vai trò trong tranh luận triết học:** Khái niệm kết quả đặt vấn đề về "cái gì đếm là kết quả". Một hành động có thể có nhiều kết quả, và ranh giới giữa "kết quả trực tiếp" và "kết quả gián tiếp" rất mờ. Điều này quan trọng trong đạo đức (trách nhiệm) và pháp luật.

**Ví dụ minh họa:** Một người ném đá vào cửa sổ. Kết quả trực tiếp: kính vỡ. Kết quả gián tiếp: chủ nhà phải sửa, bảo hiểm tăng phí, hàng xóm mất ngủ. Trong pháp luật, ta thường chỉ quy trách nhiệm cho kết quả trực tiếp và "có thể tiên liệu được" (foreseeable).

### Tương quan

**Định nghĩa và nguồn gốc:** Quan hệ thống kê giữa hai biến: chúng cùng biến đổi theo một pattern (cùng tăng, cùng giảm, hoặc một tăng một giảm). Tương quan được đo bằng hệ số tương quan (Pearson r, Spearman rho, v.v.). Tương quan không ngụ ý nhân quả.

**Vai trò trong tranh luận triết học:** Khái niệm tương quan là "bẫy" lớn nhất trong suy luận nhân quả. Nhiều phát hiện khoa học ban đầu chỉ là tương quan, và việc chuyển từ tương quan sang nhân quả đòi hỏi thêm điều kiện (cơ chế, can thiệp, loại bỏ confounder).

**Ví dụ minh họa:** Tương quan giữa số lượng thuốc lá bán và số ca ung thư phổi rất cao, nhưng tương quan giữa số thuốc lá bán và số ca đuối nước cũng cao (cả hai tăng vào mùa hè). Chỉ tương quan đầu tiên là nhân quả (vì có cơ chế sinh học), tương quan thứ hai là giả (spurious) do biến thứ ba.

### Quy luật

**Định nghĩa và nguồn gốc:** Mệnh đề mô tả sự liên hệ tất yếu hoặc xác suất giữa các loại sự kiện. Trong truyền thống Hume, quy luật là "sự liên tiếp thường xuyên" (constant conjunction) giữa các loại sự kiện. Trong truyền thống Kant, quy luật là範 trù của trí chủ. Cartwright lập luận rằng quy luật nhân quả chỉ đúng "ceteris paribus" và thế giới là "lốm đốm" (dappled) với các quy luật địa phương.

**Vai trò trong tranh luận triết học:** Khái niệm quy luật kết nối nhân quả với khoa học. Nếu khoa học tìm kiếm quy luật, thì nhân quả là gì khoa học đang tìm? Câu trả lời khác nhau: Hume nói quy luật là tổng hợp của các quan sát; Kant nói quy luật là điều kiện của kinh nghiệm; Cartwright nói quy luật là công cụ can thiệp.

**Ví dụ minh họa:** Quy luật "nước sôi ở 100°C ở áp suất 1 atm" là quy luật nhân quả (nhiệt độ gây ra sự sôi). Nhưng quy luật này chỉ đúng ceteris paribus: nếu có tạp chất, nếu ở độ cao lớn, nhiệt độ sôi thay đổi. Cartwright dùng ví dụ này để cho thấy quy luật không phải "vĩnh cửu phổ quát" mà là "địa phương có điều kiện".

### Can thiệp

**Định nghĩa và nguồn gốc:** Hành động từ bên ngoài thay đổi một biến mà không thay đổi các nguyên nhân tự nhiên của biến đó (do-operator của Pearl). Can thiệp là cơ sở để định nghĩa nhân quả trong lý thuyết hiện đại: A là nguyên nhân của B nếu can thiệp vào A làm thay đổi B. James Woodward phát triển lý thuyết "can thiệp" (interventionist theory) trong *Making Things Happen*.

**Vai trò trong tranh luận triết học:** Khái niệm can thiệp chuyển nhân quả từ "quan sát thụ động" sang "hành động". Đây là bước ngoặt: thay vì hỏi "A có liên quan đến B không?", ta hỏi "nếu ta làm A thay đổi, B có thay đổi không?". Can thiệp cũng là nền tảng của thử nghiệm lâm sàng, chính sách công, và trí tuệ nhân tạo.

**Ví dụ minh họa:** Để biết thuốc X có chữa bệnh Y không, ta không thể chỉ quan sát (vì người uống thuốc có thể khác người không uống). Ta phải can thiệp: ngẫu nhiên phân thuốc cho một nhóm và placebo cho nhóm kia. Nếu nhóm thuốc khỏi nhiều hơn, ta kết luận thuốc là nguyên nhân (theo nghĩa can thiệp).

### Nhân quả xuôi – ngược

**Định nghĩa và nguồn gốc:** Khái niệm về thời gian của nhân quả. "Xuôi" (forward) là nguyên nhân đi trước kết quả. "Ngược" (backward) là kết quả đi trước nguyên nhân — thường bị coi là nghịch lý hoặc không thể. Tuy nhiên, trong cơ học lượng tử và một số lý thuyết vật lý (như Feynman), có các quá trình "ngược thời gian" (retrocausality) được đề xuất.

**Vai trò trong tranh luận triết học:** Khái niệm này đặt câu hỏi về bản chất thời gian của nhân quả. Nếu nhân quả phải đi xuôi (nguyên nhân trước kết quả), thì đây là một ràng buộc bản thể về thời gian. Nhưng nếu có thể có nhân quả ngược, thì thời gian không phải là chiều không gian duy nhất của nhân quả.

**Ví dụ minh họa:** Trong đời thường, ta không thể "gây ra" quá khứ. Nhưng trong vật lý lượng tử, có các thí nghiệm (delayed-choice quantum eraser) gợi ý rằng đo lường ở thời điểm sau có thể ảnh hưởng đến trạng thái ở thời điểm trước. Đây vẫn còn tranh cãi, và triết học nhân quả phải đối mặt với câu hỏi: nhân quả có nhất thiết phải đi xuôi không?

### Sơ đồ nhân quả (DAG)

**Định nghĩa và nguồn gốc:** Directed Acyclic Graph — đồ thị có hướng không chu trình, dùng để biểu diễn các biến (nút) và quan hệ nhân quả (mũi tên có hướng). "Không chu trình" (acyclic) nghĩa là không có vòng lặp nhân quả (A gây B, B gây A). Judea Pearl phổ biến khái niệm này trong *Causality* (2000).

**Vai trò trong tranh luận triết học:** DAG là công cụ toán học hóa nhân quả. Nó cho phép biểu diễn trực quan các giả định nhân quả và tính toán hiệu ứng can thiệp. DAG cũng đặt câu hỏi về "tính acyclic" — liệu thế giới có thực sự không có vòng lặp nhân quả?

**Ví dụ minh họa:** Sơ đồ đơn giản: Hút thuốc (S) → Ung thư phổi (L) → Tử vong (D). Và S → Bệnh tim (H) → D. DAG cho phép ta tính toán: nếu can thiệp để người không hút thuốc (S=0), xác suất tử vong giảm bao nhiêu? Câu trả lời đòi hỏi "cắt" các mũi tên đi vào S.

### Ceteris paribus

**Định nghĩa và nguồn gốc:** Từ tiếng Latinh nghĩa "mọi điều khác bằng nhau" (all other things being equal). Trong nhân quả, quy luật chỉ đúng khi mọi điều kiện khác được giữ nguyên. Nancy Cartwright lập luận rằng mọi quy luật khoa học đều là "ceteris paribus laws" và không bao giờ đúng phổ quát trong thế giới thực.

**Vai trò trong tranh luận triết học:** Khái niệm này là chìa khóa để hiểu giới hạn của quy luật nhân quả. Nó giải thích tại sao quy luật khoa học luôn có ngoại lệ và tại sao việc áp dụng quy luật vào thế giới thực đòi hỏi kiến thức về bối cảnh.

**Ví dụ minh họa:** Quy luật "nếu tăng giá, cầu giảm" (luật cung cầu) chỉ đúng ceteris paribus: thu nhập, thị hiếu, giá hàng thay thế không đổi. Trong thực tế, khi giá xăng tăng, cầu có thể không giảm nếu thu nhập tăng mạnh. Quy luật không "sai", mà điều kiện ceteris paribus không thỏa mãn.

## Triết gia / tác giả tiêu biểu

### Aristotle

**Aristotle** (384–322 TCN) là nhà triết học Hy Lạp cổ đại đặt nền móng cho lý thuyết nhân quả phương Tây. Trong *Physics* và *Metaphysics*, ông phân tích khái niệm aitia (nguyên nhân) với bốn loại: chất liệu, hình thức, động lực và mục đích. Đối với Aristotle, nhân quả không chỉ là "cái gì làm cho cái gì" (efficient cause) mà còn bao gồm "vì sao" (final cause, mục đích). Thế giới tự nhiên có "telos" (mục đích nội tại), và nhân quả là cách thế giới thực hiện mục đích đó.

Đóng góp lớn nhất: Aristotle cho thấy nhân quả là khái niệm đa chiều, không chỉ là "đẩy và kéo". Tuy nhiên, khái niệm "mục đích" (final cause) của ông bị khoa học hiện đại bác bỏ (vì thế giới không có mục đích nội tại), và khái niệm "nguyên nhân đầy đủ" của ông quá mạnh so với thực tế.

### David Hume

**David Hume** (1711–1776) là nhà triết học Scotland đặt ra câu hỏi hoài nghi cơ bản nhất về nhân quả. Trong *An Enquiry Concerning Human Understanding* (1748), ông lập luận rằng ta không bao giờ quan sát được "sức mạnh sản sinh" (productive power) liên kết nguyên nhân và kết quả. Điều ta quan sát được chỉ là "sự liên tiếp thường xuyên" (constant conjunction). Nhân quả là "thói quen" (custom) của tâm trí, không phải quan hệ khách quan của thế giới.

Đóng góp lớn nhất: Hume buộc triết học phải đối mặt với câu hỏi "làm thế nào ta biết nhân quả?" và đặt nền móng cho chủ nghĩa hoài nghi và chủ nghĩa thực chứng. Tuy nhiên, lập trường của ông quá cực đoan: nếu nhân quả chỉ là thói quen, thì khoa học và pháp luật mất cơ sở. Kant và các nhà triết học sau đã cố gắng trả lời Hume.

### Immanuel Kant

**Immanuel Kant** (1724–1804) là nhà triết học Đức phản ứng với Hume trong *Critique of Pure Reason* (1781). Kant lập luận rằng nhân quả không phải là quan hệ ta rút ra từ kinh nghiệm (như Hume nghĩ), mà là範 trù tiên nghiệm (a priori category) của trí chủ. Không có範 trù nhân quả, kinh nghiệm có trật tự sẽ không thể nào có được. Nhân quả là điều kiện của kinh nghiệm, không phải kết quả của kinh nghiệm.

Đóng góp lớn nhất: Kant cứu vãn tính tất yếu của nhân quả bằng cách chuyển nó từ thế giới sang trí chủ. Tuy nhiên, điều này đặt ra câu hỏi mới: nếu nhân quả là範 trù của trí chủ, thì nó có nói về thế giới thực tại (noumena) hay chỉ về hiện tượng (phenomena)?

### John Mackie

**John Mackie** (1917–1981) là nhà triết học Australia phát triển lý thuyết "nguyên nhân như điều kiện INUS" (*The Cement of the Universe*, 1974). Ông lập luận rằng không có "nguyên nhân đầy đủ" đơn độc trong thế giới thực. Thay vào đó, nguyên nhân là một điều kiện "không đủ nhưng cần thiết trong một tập hợp không đủ nhưng cần thiết" (Insufficient but Necessary part of an Unnecessary but Sufficient condition). Điều này giải thích tại sao ta có thể nói "tia lửa gây ra vụ cháy" mặc dù cần oxy, vật liệu cháy, v.v.

Đóng góp lớn nhất: Mackie cung cấp khung phân tích thực tế cho nguyên nhân trong thế giới phức tạp, nơi nhiều yếu tố cùng góp phần. Tuy nhiên, khái niệm INUS vẫn còn phức tạp và khó áp dụng trong thực hành.

### Judea Pearl

**Judea Pearl** (sinh 1936) là nhà khoa học máy tính và triết học người Israel-Mỹ cách mạng hóa lý thuyết nhân quả với sơ đồ nhân quả (DAG) và phép toán do-calculus (*Causality*, 2000; *The Book of Why*, 2018). Ông định nghĩa nhân quả qua "can thiệp" (intervention): A là nguyên nhân của B nếu, khi ta can thiệp để đặt A = a, phân phối của B thay đổi. Phép toán do-calculus cho phép tính toán hiệu ứng nhân quả từ dữ liệu quan sát, nếu biết sơ đồ nhân quả.

Đóng góp lớn nhất: Pearl cung cấp công cụ toán học để suy ra nhân quả từ dữ liệu, giải quyết câu hỏi "làm thế nào ta biết nhân quả?" bằng cách kết hợp giả định cấu trúc (DAG) với dữ liệu. Tuy nhiên, Pearl giả định rằng sơ đồ nhân quả (DAG) là cho trước, và không giải quyết câu hỏi "làm thế nào ta biết DAG đúng?".

### Nancy Cartwright

**Nancy Cartwright** (sinh 1944) là nhà triết học khoa học người Mỹ lập luận rằng thế giới là "lốm đốm" (dappled) với các quy luật địa phương, không có quy luật phổ quát vĩnh cửu (*The Dappled World*, 1999; *Nature's Capacities and Their Measurement*, 1989). Bà nhấn mạnh "ceteris paribus" — quy luật chỉ đúng khi mọi điều kiện khác được giữ nguyên — và cho rằng quy luật nhân quả là công cụ can thiệp, không phải mô tả thế giới.

Đóng góp lớn nhất: Cartwright thách thức chủ nghĩa quy luật (law-based view) của nhân quả và cho thấy khoa học thực sự làm việc với các "năng lực" (capacities) và "quy luật địa phương", không phải quy luật phổ quát. Tuy nhiên, lập trường của bà có thể dẫn đến chủ nghĩa hoài nghi về khoa học: nếu không có quy luật phổ quát, thì khoa học không thể giải thích thế giới?

### James Woodward

**James Woodward** (sinh 1951) là nhà triết học người Mỹ phát triển lý thuyết "can thiệp" (interventionist theory) trong *Making Things Happen* (2003). Ông lập luận rằng nhân quả được định nghĩa bởi "can thiệp lý tưởng" (ideal intervention): A là nguyên nhân của B nếu, trong một can thiệp lý tưởng vào A, B thay đổi. Woodward cũng phân tích "giải thích" (explanation) và "nguyên nhân" như hai khái niệm liên quan nhưng khác nhau.

Đóng góp lớn nhất: Woodward cung cấp khung triết học cho lý thuyết can thiệp của Pearl, giải thích tại sao can thiệp là cơ sở của nhân quả. Tuy nhiên, khái niệm "can thiệp lý tưởng" là khái niệm lý tưởng hóa, và trong thế giới thực, can thiệp luôn có "nhiễu" (noise).

| Triết gia / Tác giả | Thời kỳ & Truyền thống | Lập trường cốt lõi về nhân quả | Khái niệm / Công cụ đại diện | Điểm khác biệt và giới hạn chính |
| --- | --- | --- | --- | --- |
| Aristotle | Cổ đại Hy Lạp | Nhân quả đa chiều (4 loại), thế giới có mục đích nội tại | Bốn nguyên nhân, telos | Mở rộng khái niệm nhưng "mục đích" bị khoa học hiện đại bác bỏ |
| David Hume | Thế kỷ XVIII, Chủ nghĩa hoài nghi | Nhân quả là thói quen tâm lý, không phải quan hệ khách quan | Constant conjunction, custom | Hoài nghi sâu sắc nhưng quá cực đoan, phủ nhận cơ sở khoa học |
| Immanuel Kant | Thế kỷ XVIII, Duy tâm tiên nghiệm | Nhân quả là範 trù tiên nghiệm của trí chủ |範 trù nhân quả, phenomena/noumena | Cứu tính tất yếu nhưng đặt câu hỏi về thế giới thực tại |
| John Mackie | Thế kỷ XX, Phân tích | Nguyên nhân là điều kiện INUS | INUS condition | Thực tế nhưng phức tạp, khó áp dụng |
| Judea Pearl | Thế kỷ XXI, Khoa học máy tính | Nhân quả qua can thiệp và sơ đồ DAG | do-calculus, DAG | Công cụ toán học mạnh nhưng giả định DAG cho trước |
| Nancy Cartwright | Thế kỷ XXI, Triết học khoa học | Thế giới lốm đốm, quy luật ceteris paribus | Ceteris paribus, capacities | Thách thức chủ nghĩa quy luật nhưng có thể dẫn đến hoài nghi |
| James Woodward | Thế kỷ XXI, Triết học | Nhân quả qua can thiệp lý tưởng | Interventionist theory | Khung triết học cho Pearl nhưng lý tưởng hóa |

## Tác phẩm / nguồn gợi ý

### Aristotle — Physics

**Tác phẩm bàn gì và bối cảnh ra đời:** *Physics* (Vật lý học) là tác phẩm của Aristotle về bản chất của sự vận động, thời gian, không gian và nhân quả. Aristotle phân tích khái niệm "physis" (tự nhiên) và "kinesis" (vận động), và đặt ra bốn loại nguyên nhân. Tác phẩm được viết trong thế kỷ IV TCN tại Lyceum (trường học của Aristotle tại Athens).

**Lý do nên đọc và điểm bắt đầu:** Đây là nguồn gốc của lý thuyết nhân quả phương Tây. Người đọc nên bắt đầu từ Book II (về bản chất của tự nhiên và bốn nguyên nhân) và Book III (về vận động và vô hạn). Lưu ý rằng Aristotle dùng "nguyên nhân" theo nghĩa rộng hơn hiện đại.

### Hume — An Enquiry Concerning Human Understanding

**Tác phẩm bàn gì và bối cảnh ra đời:** Xuất bản năm 1748, tác phẩm này là bản trình bày ngắn gọn và dễ tiếp cận của Hume về lý thuyết nhận thức, trong đó Section VII ("Of the Idea of Necessary Connexion") là phần nổi tiếng nhất về nhân quả. Hume lập luận rằng ý niệm "tất yếu liên kết" (necessary connexion) không đến từ kinh nghiệm mà từ thói quen tâm lý.

**Lý do nên đọc và điểm bắt đầu:** Đây là văn bản khởi đầu của chủ nghĩa hoài nghi về nhân quả. Người đọc nên bắt đầu từ Section IV ("Sceptical Doubts concerning the Operations of the Understanding") và Section VII. Đọc chậm, chú ý ví dụ về quả bóng bi-a và ngọn lửa.

### Kant — Critique of Pure Reason

**Tác phẩm bàn gì và bối cảnh ra đời:** Xuất bản năm 1781 (ấn bản A) và 1787 (ấn bản B), *Critique of Pure Reason* là kiệt tác của Kant về giới hạn và khả năng của lý trí thuần túy. Trong "Analytic of Principles", Kant phân tích範 trù nhân quả như một trong 12範 trù của trí chủ, và lập luận rằng nhân quả là điều kiện tiên nghiệm của kinh nghiệm.

**Lý do nên đọc và điểm bắt đầu:** Đây là phản ứng với Hume và nền tảng của duy tâm tiên nghiệm. Người đọc nên bắt đầu từ "Transcendental Deduction" và "Analytic of Principles", đặc biệt phần về "Second Analogy" (nguyên lý nhân quả). Văn phong Kant khó, nên đọc kèm bình giải.

### Mackie — The Cement of the Universe

**Tác phẩm bàn gì và bối cảnh ra đời:** Xuất bản năm 1974, tác phẩm này là phân tích chi tiết của Mackie về nhân quả, trong đó ông phát triển khái niệm "điều kiện INUS" và phân tích các khái niệm "nguyên nhân", "điều kiện", "sức mạnh sản sinh". Mackie cũng thảo luận về xác suất và nhân quả.

**Lý do nên đọc và điểm bắt đầu:** Đây là nguồn tốt nhất để hiểu khái niệm INUS và phân tích nhân quả trong thế giới phức tạp. Người đọc nên bắt đầu từ Chương 2 (về điều kiện INUS) và Chương 3 (về sức mạnh sản sinh). Văn phong Mackie rõ ràng, dễ tiếp cận hơn Kant.

### Pearl — Causality

**Tác phẩm bàn gì và bối cảnh ra đời:** Xuất bản năm 2000 (ấn bản thứ 2 năm 2009), *Causality* là công trình cách mạng của Pearl về lý thuyết nhân quả. Ông trình bày sơ đồ nhân quả (DAG), phép toán do-calculus, và các khái niệm "can thiệp", "counterfactuals" trong khuôn khổ toán học. Tác phẩm cũng thảo luận về "ladder of causation" (thang nhân quả: quan sát → can thiệp → phản thực).

**Lý do nên đọc và điểm bắt đầu:** Đây là nguồn chính cho lý thuyết nhân quả hiện đại. Người đọc nên bắt đầu từ Chương 1 (về mô hình nhân quả) và Chương 3 (về do-calculus). Nếu khó, đọc *The Book of Why* (2018) trước — bản phổ biến dễ tiếp cận hơn.

### Cartwright — The Dappled World

**Tác phẩm bàn gì và bối cảnh ra đời:** Xuất bản năm 1999, *The Dappled World* là tập hợp các bài luận của Cartwright về bản chất của quy luật khoa học. Bà lập luận rằng thế giới là "lốm đốm" (dappled) với các quy luật địa phương, không có quy luật phổ quát vĩnh cửu. Bà cũng phân tích khái niệm "năng lực" (capacity) và "quy luật ceteris paribus".

**Lý do nên đọc và điểm bắt đầu:** Đây là nguồn tốt nhất để hiểu lập trường của Cartwright và thách thức của bà đối với chủ nghĩa quy luật. Người đọc nên bắt đầu từ Chương 1 (về thế giới lốm đốm) và Chương 3 (về quy luật ceteris paribus). Văn phong Cartwright sắc bén, giàu ví dụ.

### Woodward — Making Things Happen

**Tác phẩm bàn gì và bối cảnh ra đời:** Xuất bản năm 2003, *Making Things Happen* là phân tích chi tiết của Woodward về lý thuyết can thiệp (interventionist theory) của nhân quả. Ông lập luận rằng nhân quả được định nghĩa bởi "can thiệp lý tưởng" và phân tích các khái niệm "giải thích", "nguyên nhân", "biến điều khiển" (manipulation).

**Lý do nên đọc và điểm bắt đầu:** Đây là nguồn tốt nhất để hiểu khung triết học cho lý thuyết can thiệp. Người đọc nên bắt đầu từ Chương 2 (về can thiệp) và Chương 3 (về nhân quả và giải thích). Woodward viết rõ ràng, với nhiều ví dụ từ khoa học.

## Lộ trình đọc gợi ý

1. **Bắt đầu với Hume để đặt câu hỏi:** Đọc Section VII của *An Enquiry Concerning Human Understanding* để hiểu câu hỏi cơ bản: ta biết nhân quả bằng cách nào? Hume cho rằng ta không biết "sức mạnh sản sinh", chỉ biết "sự liên tiếp thường xuyên". Bước này đặt nền tảng hoài nghi.

2. **Đọc Kant để thấy phản ứng:** Đọc "Second Analogy" trong *Critique of Pure Reason* để thấy Kant cứu vãn tính tất yếu của nhân quả bằng cách chuyển nó sang trí chủ. So sánh với Hume: Kant đồng ý với Hume rằng ta không quan sát được "sức mạnh sản sinh", nhưng không đồng ý rằng nhân quả chỉ là thói quen.

3. **Đọc Aristotle để thấy nguồn gốc:** Đọc Book II của *Physics* để thấy Aristotle định nghĩa nhân quả theo nghĩa rộng (4 loại). So sánh với Hume/Kant: Aristotle coi nhân quả là quan hệ khách quan của thế giới, không phải thói quen hay範 trù trí chủ.

4. **Đọc Mackie để hiểu nguyên nhân phức tạp:** Đọc Chương 2 của *The Cement of the Universe* để hiểu khái niệm INUS. Điều này giúp giải thích tại sao trong thế giới thực không có "nguyên nhân đầy đủ" đơn độc.

5. **Đọc Pearl và Woodward để hiểu lý thuyết hiện đại:** Đọc Chương 1-3 của *Causality* (hoặc *The Book of Why*) và Chương 2-3 của *Making Things Happen*. Đây là bước quan trọng: chuyển từ "quan sát" sang "can thiệp", từ "quy luật" sang "sơ đồ nhân quả".

6. **Đọc Cartwright để thấy giới hạn:** Đọc Chương 1 và 3 của *The Dappled World* để hiểu tại sao quy luật nhân quả chỉ đúng ceteris paribus và thế giới là "lốm đốm". Điều này cân bằng với Pearl: Pearl cung cấp công cụ, Cartwright nhắc về giới hạn.

7. **Khép vòng bằng ứng dụng:** Chọn một vấn đề thực tế (ví dụ: "thuốc X có chữa bệnh Y không?") và áp dụng lý thuyết: vẽ DAG, xác định confounder, tính hiệu ứng can thiệp, và lưu ý giới hạn ceteris paribus.

## Điều cần ghi nhớ

- **Nhân quả không phải là sự liên tiếp thời gian:** A xảy ra trước B không có nghĩa A gây ra B. Nhân quả đòi hỏi "làm cho" (make happen), không chỉ "đi trước" (precede).
- **Tương quan không phải nhân quả:** Hai biến cùng biến đổi không có nghĩa một biến gây ra biến kia. Cần thêm cơ chế, can thiệp, hoặc loại bỏ confounder.
- **Nhân quả có thể là tất yếu hoặc xác suất:** Tùy vào lập trường, nhân quả là quan hệ tất định (nếu nguyên nhân hiện diện, kết quả phải xảy ra) hoặc xác suất (nguyên nhân làm tăng xác suất kết quả).
- **Can thiệp là cơ sở của nhân quả hiện đại:** Thay vì hỏi "A có liên quan đến B không?", ta hỏi "nếu ta làm A thay đổi, B có thay đổi không?".
- **Quy luật nhân quả chỉ đúng ceteris paribus:** Trong thế giới thực, mọi điều khác không bao giờ bằng nhau, nên quy luật luôn có giới hạn và ngoại lệ.
- **Nhân quả kết nối với trách nhiệm đạo đức và pháp luật:** Nhưng trách nhiệm không thể rút ra mechanical từ quy luật nhân quả, vì luôn có các yếu tố xen vào và điều kiện nền.

> "Nhân quả không phải là sợi dây vô hình liên kết các sự kiện trong thế giới, mà là khung nhận thức cho phép ta hành động, giải thích và chịu trách nhiệm. Nó là cầu nối giữa 'cái đã xảy ra' và 'cái ta có thể làm'."

## Chủ đề liên quan trong bản đồ

### Thuyết quyết định

Chủ đề **Thuyết quyết định** bàn về câu hỏi: nếu mọi thứ đều được quy định bởi nguyên nhân trước đó, con người có thể chịu trách nhiệm đạo đức không? Đây là hệ quả trực tiếp của lý thuyết nhân quả: nếu nhân quả là tất định, thì tự do ý chí bị đe dọa. Ngược lại, nếu nhân quả là xác suất, thì còn chỗ cho tự do. Nhân quả cung cấp cơ sở cho thuyết quyết định, và thuyết quyết định đặt câu hỏi về giới hạn của nhân quả.

### Triết học khoa học

Chủ đề **Triết học khoa học** nghiên cứu bản chất của phương pháp, lý thuyết, giải thích và tiến bộ khoa học. Nhân quả là xương sống của khoa học thực nghiệm: khoa học tìm kiếm quy luật nhân quả, và nhân quả cung cấp cơ sở cho giải thích khoa học. Cartwright lập luận rằng khoa học làm việc với quy luật ceteris paribus, không phải quy luật phổ quát — điều này thách thức quan niệm truyền thống về khoa học.

### Siêu hình học

Chủ đề **Siêu hình học** nghiên cứu cái thực sự tồn tại, bản chất của thực tại. Nhân quả là một phần của siêu hình học: nó đặt câu hỏi về bản chất của quan hệ giữa các sự kiện. Hume và Kant tranh luận về nhân quả chính là tranh luận siêu hình: nhân quả là quan hệ khách quan của thế giới (siêu hình thực tại) hay範 trù của trí chủ (siêu hình nhận thức)?

### Tất yếu & Ngẫu nhiên

Chủ đề **Tất yếu & Ngẫu nhiên** bàn về câu hỏi: điều gì là tất yếu (phải xảy ra) và điều gì là ngẫu nhiên (có thể xảy ra hoặc không). Nhân quả kết nối trực tiếp: nếu nhân quả là tất định, thì kết quả là tất yếu (given nguyên nhân). Nếu nhân quả là xác suất, thì kết quả có yếu tố ngẫu nhiên. Câu hỏi "nhân quả có tính tất yếu hay chỉ là quy luật xác suất?" chính là cầu nối giữa hai chủ đề.

### Bản thể luận

Chủ đề **Bản thể luận** nghiên cứu về bản chất của tồn tại, chất liệu, hình thức. Nhân quả Aristotle là bản thể luận: nguyên nhân chất liệu và hình thức là các範 trù bản thể. Trong triết học hiện đại, câu hỏi "nhân quả là quan hệ bản thể hay nhận thức?" là câu hỏi bản thể luận. Nếu nhân quả là範 trù của trí chủ (Kant), thì nó không phải bản thể của thế giới.