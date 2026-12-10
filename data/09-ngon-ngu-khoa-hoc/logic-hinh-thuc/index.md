---
id: logic-hinh-thuc
order: 1
name: Logic hình thức
en: Formal Logic
summary: "Nghiên cứu hệ thống các quy tắc suy luận bằng ký hiệu, từ logic mệnh đề, logic vị từ đến logic tình thái."
questions:
- angle: "Bản chất & định nghĩa"
  q: "Hệ hình thức có thể nắm bắt toàn bộ suy luận đúng?"
- angle: "Nguồn gốc & lịch sử"
  q: "Vì sao logic hình thức hiện đại ra đời từ ký hiệu của Frege và Russell chứ không phải từ thiên niên luận của Aristotle?"
- angle: "Các lập trường"
  q: "Logic cổ điển của Frege và Russell bất đồng với logic trực giác của Brouwer ở điểm nào?"
- angle: "Phản biện & giới hạn"
  q: "Định lý bất toàn của Gödel có ý nghĩa triết học gì?"
- angle: "Liên hệ & so sánh"
  q: "Logic tình thái mở rộng logic cổ điển thế nào?"
- angle: "Vận dụng & hiện sinh"
  q: "Sự phát triển của máy tính và trí tuệ nhân tạo có làm thay đổi ý nghĩa của hệ tiên đề và tính hợp lệ không?"
concepts:
- Mệnh đề
- Lượng từ
- Tính hợp lệ
- Hệ tiên đề
- Tính đầy đủ
- Tính bất toàn
- Logic tình thái
- Logic phi đơn điệu
thinkers:
- Aristotle
- Gottlob Frege
- Bertrand Russell
- Kurt Gödel
- Saul Kripke
texts:
- "Aristotle — Prior Analytics"
- "Frege — Begriffsschrift"
- "Gödel — On Formally Undecidable Propositions"
- "Kripke — Naming and Necessity"
- "Russell — Principia Mathematica"
related:
- logic-hoc
- triet-hoc-toan-hoc
- triet-hoc-ngon-ngu
---

## Khái quát
Logic hình thức nghiên cứu các hình thức suy luận bằng một ngôn ngữ ký hiệu được xây dựng chặt chẽ, trong đó tính đúng đắn của lập luận không phụ thuộc vào nội dung cụ thể của các từ ngữ mà phụ thuộc vào cấu trúc của chúng. Khi một lập luận được dịch sang ký hiệu, ta có thể kiểm tra nó bằng ngữ pháp của hệ thống, bảng chân trị, mô hình ngữ nghĩa và phép dẫn xuất từ tiên đề, thay vì chỉ dựa vào cảm giác trực giác rằng lập luận nghe có vẻ thuyết phục.

Lịch sử của chủ đề đi từ tam đoạn luận của Aristotle, qua logic mệnh đề của trường phái Khắc kỷ và đại số logic của Boole, đến bước ngoặt của Frege năm 1879 với lượng từ và biến bị buộc, rồi hệ thống hóa trong Principia Mathematica của Russell và Whitehead, các kết quả siêu logic của Gödel năm 1930 và 1931, và ngữ nghĩa thế giới khả thể của Kripke cho logic tình thái. Ngày nay logic hình thức còn bao gồm logic phi đơn điệu phục vụ trí tuệ nhân tạo và tri thức thường ngày, nơi kết luận có thể bị rút lại khi có thêm thông tin mới.

Logic hình thức không phải là toàn bộ logic học. Logic học còn bàn về ngụy biện, lập luận thông thường, đối thoại và phê phán; logic hình thức là phần lõi kỹ thuật tái cấu trúc suy luận thành hệ ký hiệu có thể kiểm chứng một cách khách quan. Đọc chủ đề này đòi hỏi phân biệt liên tục ba việc: một câu đúng trong thực tế, một lập luận hợp lệ, và một công thức chứng minh được trong một hệ tiên đề cụ thể.

- **Trục khái niệm:** Mệnh đề, Lượng từ, Tính hợp lệ, Hệ tiên đề, Tính đầy đủ, Tính bất toàn, Logic tình thái và Logic phi đơn điệu.
- **Triết gia và tác giả tiêu biểu:** Aristotle, Gottlob Frege, Bertrand Russell, Kurt Gödel và Saul Kripke.
- **Tác phẩm và nguồn gợi ý:** Aristotle — Prior Analytics, Frege — Begriffsschrift, Gödel — On Formally Undecidable Propositions, Kripke — Naming and Necessity và Russell — Principia Mathematica.
- **Chủ đề liên quan:** Logic học xử lý lập luận nói chung, Triết học toán học xử lý nền tảng và chứng minh, còn Triết học ngôn ngữ xử lý ý nghĩa và điều kiện chân lý.
- **Câu hỏi xuyên suốt:** Hệ hình thức có thể nắm bắt toàn bộ suy luận đúng hay chỉ một phần của nó, và phần bị bỏ lại là gì.
- **Phân biệt then chốt:** Tính đúng của mệnh đề, tính hợp lệ của lập luận, tính vững chắc khi tiền đề cũng đúng, và tính chứng minh được trong hệ tiên đề là bốn thuộc tính khác nhau.

## Vấn đề cốt lõi
Vấn đề cốt lõi của logic hình thức là căng thẳng giữa tham vọng biểu diễn chính xác mọi suy luận đúng bằng một hệ ký hiệu hữu hạn và thực tế rằng ý nghĩa, chân lý và khả năng chứng minh không bao giờ trùng khớp hoàn toàn. Mỗi hệ logic phải lựa chọn ngôn ngữ ký hiệu, tiên đề, quy tắc suy luận và ngữ nghĩa, và mỗi lựa chọn đó mở ra một miền suy luận đồng thời đóng lại một miền khác.

Ba lớp cần phân biệt khi đọc mọi vấn đề trong chủ đề này:

- **Lớp cú pháp:** các ký hiệu được ghép thành công thức theo quy tắc nào, và công thức nào dẫn xuất được từ công thức nào bằng các quy tắc biến hình cho phép.
- **Lớp ngữ nghĩa:** các công thức nhận giá trị chân lý ra sao trong một mô hình, một cách phiên giải hoặc một thế giới, và khi nào một lập luận không có phản ví dụ.
- **Lớp siêu logic:** các tính chất của toàn bộ hệ thống như tính nhất quán, tính đầy đủ, tính quyết định được và tính bất toàn được chứng minh về hệ thống như thế nào.

### Suy luận đúng được xác định bằng hình thức hay bằng chân lý
Theo quan niệm hình thức, một lập luận hợp lệ khi không thể có tình huống nào mà mọi tiền đề đều đúng nhưng kết luận sai. Định nghĩa này tách tính hợp lệ khỏi tính đúng của từng mệnh đề riêng lẻ: một lập luận có thể hợp lệ dù tiền đề sai, miễn là hình thức của nó bảo đảm chân lý được truyền từ tiền đề sang kết luận.

Tuy nhiên, lập luận trong đời sống thường dựa vào nền tảng không nói ra, hàm ý của từ ngữ và tri thức bối cảnh không nằm trong hình thức bề mặt. Một lập luận nghe không hợp lệ trên giấy có thể vẫn thuyết phục vì người nghe tự bổ sung tiền đề ẩn, và một lập luận hợp lệ về hình thức có thể vẫn vô dụng nếu tiền đề sai hoặc không liên quan.

- **Ví dụ:** Từ tiền đề "Mọi người đều phải chết" và "Socrates là người" suy ra "Socrates phải chết" là hợp lệ vì hình thức của nó không cho phép phản ví dụ. Ngược lại, từ "Nếu mưa thì đường ướt" và "Đường ướt" suy ra "Trời mưa" là không hợp lệ, vì đường ướt có thể do nhiều nguyên nhân khác ngoài mưa, dù trong một buổi sáng cụ thể kết luận đó vẫn có thể đúng.

### Ký hiệu hóa có làm mất ý nghĩa của ngôn ngữ tự nhiên không
Ký hiệu hóa là một phép phiên dịch có chọn lọc, không phải một phép sao chép trung tính. Khi dịch một câu sang logic vị từ, ta phải quyết định chủ thể và vị ngữ, miền của lượng từ, và phạm vi của mỗi lượng từ, trong khi câu tự nhiên thường để những điều đó mơ hồ. Chính sự buộc phải quyết định này làm lộ ra các nhập nhằng mà cách nói thường ngày che giấu.

Đổi lại, ký hiệu hóa loại bỏ nhiều yếu tố của ngôn ngữ tự nhiên như sắc thái tu từ, hàm ý xã hội, đại từ chỉ hoàn cảnh như "tôi", "ở đây", "bây giờ", và các từ mơ hồ theo biên độ như "cao" hay "đống". Logic hiện đại xử lý một số yếu tố này bằng ngữ nghĩa thế giới, biến tự do và tham số chỉ mục, nhưng không có hệ ký hiệu nào chứa trọn vẹn cách con người dùng ngôn ngữ trong đời sống.

- **Ví dụ:** Câu "Mọi học sinh đều đọc một cuốn sách" có thể có nghĩa là mỗi học sinh đọc một cuốn sách nào đó, có thể khác nhau giữa các học sinh, hoặc có nghĩa là tồn tại một cuốn sách duy nhất mà mọi học sinh đều đọc. Logic vị từ buộc ta viết hai công thức khác nhau cho hai nghĩa này, và sự khác biệt nằm ở thứ tự của lượng từ phổ quát và lượng từ tồn tại.

### Hệ hình thức có giới hạn cố hữu hay chỉ là giới hạn của từng hệ cụ thể
Logic mệnh đề có tính quyết định được, logic vị từ bậc nhất đầy đủ về ngữ nghĩa nhưng bài toán tính hợp lệ của nó không giải quyết được bằng thuật toán, và các lý thuyết số học đủ mạnh thì bất toàn. Ba sự kiện này tưởng mâu thuẫn nhưng thực chất nói về ba cấp độ khác nhau: một hệ đơn giản có thể được xử lý trọn vẹn, một hệ biểu đạt mạnh hơn vẫn đầy đủ như một logic, còn một lý thuyết cụ thể về số tự nhiên lại không thể chứng minh mọi sự thật của nó.

Vì vậy, câu hỏi về giới hạn phải luôn nêu rõ hệ nào, ngôn ngữ nào và tiêu chuẩn nào: chứng minh được trong hệ, đúng trong mô hình chuẩn, hay quyết định được bằng thuật toán. Nhầm lẫn ba tiêu chuẩn này là nguồn gốc của phần lớn các diễn giải sai về Gödel.

- **Ví dụ:** Công thức của logic mệnh đề có thể kiểm tra hết bằng bảng chân trị vì số nguyên tử trong một công thức cụ thể là hữu hạn. Với logic vị từ, không tồn tại thuật toán luôn dừng lại để khẳng định một công thức tùy ý là hợp lệ hay không. Với số học Peano, câu Gödel đúng trong mô hình chuẩn nhưng không chứng minh được trong hệ, nên chân lý và khả năng chứng minh tách rời nhau ngay cả khi logic nền là đầy đủ.

## Bản đồ câu hỏi
Chủ đề được mở qua sáu góc nhìn theo thứ tự chuẩn. Mỗi góc nhìn đặt một kiểu câu hỏi khác nhau, và một câu trả lời chỉ thỏa đáng khi nó trả lời đúng kiểu câu hỏi của góc đó thay vì lẩn sang góc khác.

### Bản chất & định nghĩa
*Làm rõ đối tượng, phạm vi và các khái niệm trung tâm của logic hình thức.*

**Câu hỏi:** Hệ hình thức có thể nắm bắt toàn bộ suy luận đúng?

Đối với suy luận diễn dịch được diễn đạt trong một ngôn ngữ hình thức xác định, câu trả lời là có trong một nghĩa chính xác: logic vị từ bậc nhất là đầy đủ, tức mọi lập luận hợp lệ về ngữ nghĩa đều có phép dẫn xuất hình thức tương ứng, với điều kiện tiền đề được biểu diễn đúng trong ngôn ngữ đó. Tính đầy đủ của Gödel năm 1930 bảo đảm rằng cú pháp và ngữ nghĩa của logic bậc nhất khớp nhau, nên trong phạm vi ngôn ngữ đã chọn, không có suy luận diễn dịch hợp lệ nào bị hệ thống bỏ sót.

Tuy nhiên, phần lớn suy luận đúng của con người không phải là suy luận diễn dịch trong một ngôn ngữ đã được đóng khung sẵn. Suy luận quy nạp khái quát từ trường hợp riêng, suy luận loại suy và suy luận lấy giả thuyết tốt nhất để giải thích dữ kiện, suy luận mặc định có thể rút lại, và lập luận trong ngôn ngữ tự nhiên với tiền đề ẩn đều nằm ngoài định nghĩa hẹp về tính hợp lệ. Hệ hình thức nắm bắt trọn vẹn một miền suy luận đã được hình thức hóa, chứ không nắm bắt toàn bộ hoạt động phán đoán của lý trí.

**Ví dụ cụ thể:** Phép khẳng định hệ quả modus ponens có thể được kiểm tra hoàn toàn bằng hình thức: từ tiền đề dạng "nếu p thì q" và tiền đề "p", kết luận "q" buộc phải đúng trong mọi mô hình. Ngược lại, kết luận "Thuốc này có hiệu quả vì bệnh nhân đã khỏi sau khi uống" là một suy luận có thể hợp lý về y học nhưng không hợp lệ về hình thức, vì người bệnh cũng có thể tự khỏi mà không cần thuốc, nên không có mô hình nào bảo đảm kết luận từ hai tiền đề đó.

Giới hạn sâu hơn xuất hiện trong số học: câu Gödel đúng trong mô hình chuẩn của số tự nhiên nhưng không chứng minh được trong hệ tiên đề Peano nhất quán, nên ngay cả trong miền đã hình thức hóa hoàn toàn, chân lý vẫn rộng hơn khả năng chứng minh của một hệ cụ thể. Hệ hình thức nắm bắt tính hợp lệ của logic bậc nhất, nhưng không biến mọi sự thật số học thành định lý.

- **Điểm cần tự kiểm tra:** Phân biệt bốn trường hợp: một lập luận hợp lệ nhưng có tiền đề sai, một lập luận không hợp lệ nhưng kết luận tình cờ đúng, một công thức đúng trong mô hình chuẩn nhưng không chứng minh được trong hệ, và một công thức chứng minh được trong hệ nhất quán nhưng được hiểu sai ngoài hệ.

### Nguồn gốc & lịch sử
*Theo dõi cách vấn đề được hình thành và biến đổi qua các giai đoạn lịch sử.*

**Câu hỏi:** Vì sao logic hình thức hiện đại ra đời từ ký hiệu của Frege và Russell chứ không phải từ thiên niên luận của Aristotle?

Logic của Aristotle là logic thuật ngữ dựa trên chủ ngữ và vị ngữ, trong đó suy luận cơ bản là tam đoạn luận với ba thuật ngữ và các lượng từ "mọi", "một số", "không có". Hệ thống này có giá trị tổ chức to lớn và tồn tại gần hai thiên niên kỷ, nhưng nó không có biến mệnh đề tổng quát, không phân tích được quan hệ nhiều ngôi, và không diễn đạt được lượng từ lồng nhau với phạm vi phức tạp.

Trường phái Khắc kỷ sớm có logic mệnh đề với các hằng số mệnh đề và phép suy luận như modus ponens, nhưng truyền thống này bị gián đoạn. Đến thế kỷ mười chín, đại số logic của Boole, phương pháp tiên đề của Hilbert trong hình học và công trình số học của Peano tạo bối cảnh, rồi Frege năm 1879 công bố Begriffsschrift với phân tích hàm số và đối số, biến bị lượng từ buộc và phạm vi rõ ràng, đáp ứng nhu cầu nền tảng hóa số học.

Russell cùng Whitehead trong Principia Mathematica phổ biến ký hiệu tuyến tính dễ in ấn hơn ký hiệu hai chiều của Frege, phát triển logic mệnh đề và lý thuyết kiểu để tránh nghịch lý, và biến logic vị từ hiện đại thành công cụ tiêu chuẩn của toán học và triết học. Bước ngoặt không nằm ở việc Aristotle sai, mà ở việc biểu đạt của ông không đủ để diễn đạt các suy luận quan hệ và lồng lượng từ mà toán học hiện đại đòi hỏi.

**Ví dụ cụ thể:** Lập luận "Mọi con ngựa đều là động vật, do đó mọi đầu của con ngựa đều là đầu của một động vật" là hợp lệ nhưng tam đoạn luận thuật ngữ truyền thống xử lý rất khó khăn vì "đầu của" là quan hệ hai ngôi. Suy luận "Ai cũng yêu một người nào đó và người đó yêu lại chính người ấy" cũng mở đầu bằng lượng từ phổ quát rồi đến lượng từ tồn tại mà đối tượng bị buộc phải phụ thuộc vào người đầu tiên, điều mà logic vị từ diễn đạt bằng thứ tự lượng từ bị buộc còn logic thuật ngữ không diễn đạt được.

Sự ra đời của logic hiện đại vì vậy là kết quả của nhu cầu biểu đạt: cần một ngôn ngữ có thể viết được mọi cấu trúc suy luận của toán học một cách không nhập nhằng, rồi sau đó phân biệt rõ cú pháp, ngữ nghĩa và siêu logic thành ba môn học riêng.

- **Điểm cần tự kiểm tra:** Nêu được một suy luận hợp lệ trong ngôn ngữ tự nhiên mà cần lượng từ lồng nhau mới diễn đạt đúng, và giải thích vì sao việc thay đổi thứ tự hai lượng từ làm thay đổi nghĩa của câu.

### Các lập trường
*So sánh những cách trả lời lớn và điểm bất đồng căn bản giữa chúng.*

**Câu hỏi:** Logic cổ điển của Frege và Russell bất đồng với logic trực giác của Brouwer ở điểm nào?

Bất đồng căn bản nằm ở ý nghĩa của phủ định và tính chân lý. Logic cổ điển chấp nhận nguyên lý loại trừ phần tử giữa p hoặc không p, và nguyên lý phủ định kép, vì chân lý được hiểu như một thuộc tính khách quan của mệnh đề: mệnh đề hoặc đúng hoặc sai bất kể ta có chứng minh được hay không. Việc khẳng định một mệnh đề tồn tại chỉ cần mô hình làm cho nó đúng, không cần thuật toán chỉ ra đối tượng cụ thể.

Chủ nghĩa trực giác của Brouwer và hình thức hóa của Heyting hiểu chân lý toán học gắn với việc dựng chứng minh khả thi bằng xây dựng tinh thần. Phủ định của p có nghĩa là p dẫn đến điều vô lý, còn phủ định kép của p chưa khẳng định p, vì ta chưa xây dựng được chứng minh cho p. Do đó nguyên lý loại trừ phần tử giữa bị bác bỏ đối với các miền vô hạn chưa quyết định được, và mệnh đề tồn tại đòi hỏi phải đưa ra được nhân chứng cụ thể.

Hệ quả là hai phía có các logic khác nhau, không chỉ khác nhau về cách chứng minh cùng một định lý. Logic trực giác vẫn đầy đủ theo ngữ nghĩa riêng của nó, và quan hệ Curry và Howard sau này cho thấy chứng minh trực giác tương ứng với chương trình máy tính, khiến lập trường của Brouwer trở nên quan trọng trong khoa học máy tính.

**Ví dụ cụ thể:** Xét mệnh đề "Hoặc tồn tại vô hạn số nguyên tố sinh đôi, hoặc không tồn tại vô hạn số nguyên tố sinh đôi". Logic cổ điển coi phép tuyển này là đúng theo nguyên lý loại trừ phần tử giữa, dù chưa ai chứng minh vế nào đúng. Người trực giác không chấp nhận công thức này, vì chấp nhận nó đòi hỏi một thủ tục quyết định hoặc một chứng minh cho một trong hai vế, mà cả hai đều chưa tồn tại.

Một ví dụ khác là mệnh đề "Tồn tại số nguyên có tính chất P". Logic cổ điển có thể khẳng định nó bằng lập luận gián tiếp mà không chỉ ra số đó là số nào. Logic trực giác yêu cầu nêu đích danh một số và kiểm tra tính chất, nên tiêu chuẩn khẳng định chặt hơn hẳn.

- **Điểm cần tự kiểm tra:** Giải thích vì sao phủ định kép của p trong logic trực giác yếu hơn p, và nêu một mệnh đề toán học mà logic cổ điển khẳng định được còn logic trực giác từ chối khẳng định.

### Phản biện & giới hạn
*Xem xét các phản đối mạnh, các nghịch lý và những chỗ lập trường gặp khó.*

**Câu hỏi:** Định lý bất toàn của Gödel có ý nghĩa triết học gì?

Định lý bất toàn thứ nhất năm 1931 cho thấy bất kỳ lý thuyết nào nhất quán, được tiên đề hóa hiệu quả và đủ mạnh để diễn đạt số học cộng và nhân đều không đầy đủ: luôn tồn tại một câu đúng theo mô hình chuẩn của số tự nhiên nhưng lý thuyết không chứng minh được cũng không bác bỏ được. Định lý thứ hai cho thấy một lý thuyết như vậy, nếu nhất quán, không thể chứng minh tính nhất quán của chính nó.

Ý nghĩa triết học trực tiếp nhất là chương trình Hilbert bị chặn ở hình thức mạnh của nó: không thể xây dựng một hệ tiên đề số học duy nhất vừa đầy đủ vừa tự chứng minh được sự an toàn của mình bằng phương pháp hữu hạn hiển nhiên. Luận điểm logicism rằng số học rút gọn trọn vẹn thành logic cũng chịu áp lực, vì logic bậc nhất đầy đủ nhưng lý thuyết số học là bất toàn, nên phần dư nằm ở lý thuyết chứ không nằm ở logic nền.

Cần tránh hai diễn giải thái quá. Thứ nhất, Gödel không cho thấy toán học là vô vọng, vì mỗi hệ mạnh hơn có thể chứng minh câu Gödel của hệ yếu hơn, và phần lớn toán học thực hành không chạm tới các câu tự tham chiếu. Thứ hai, lập luận rằng tâm trí con người vượt qua máy tính vì Gödel là một bước suy luận tranh cãi, vì nó thường bỏ qua tiền đề rằng con người biết hệ thống là nhất quán, điều chính định lý thứ hai cấm hệ thống tự khẳng định.

**Ví dụ cụ thể:** Câu Gödel của hệ Peano được mã hóa bằng số học thành một câu nói về chính nó rằng câu này không chứng minh được trong hệ Peano. Nếu hệ Peano nhất quán thì câu này đúng nhưng không chứng minh được, và phủ định của nó cũng không chứng minh được. Đây là một câu số học thuần túy về tính nguyên tố và phép nhân được mã hóa ngược vào trong hệ thống buộc hệ thống phải đối diện với giới hạn của mình.

Điểm tinh tế cần nắm là không có mâu thuẫn với tính đầy đủ của logic vị từ bậc nhất: tính đầy đủ nói về mọi hệ quả hợp lệ của mọi tập tiền đề, còn tính bất toàn nói về một lý thuyết cụ thể không đủ tiên đề để suy ra mọi sự thật số học. Hai khái niệm đầy đủ khác nhau nên không triệt tiêu nhau.

- **Điểm cần tự kiểm tra:** Nêu đúng ba điều kiện của định lý bất toàn, và giải thích vì sao số học Presburger chỉ gồm phép cộng là đầy đủ và quyết định được nên không mâu thuẫn với kết quả của Gödel.

### Liên hệ & so sánh
*Đặt chủ đề cạnh các vấn đề lân cận để thấy ranh giới và điểm giao nhau.*

**Câu hỏi:** Logic tình thái mở rộng logic cổ điển thế nào?

Logic cổ điển chỉ có các phép nối đúng sai như phủ định, tuyển, hội và kéo theo, nên không diễn đạt được các khác biệt giữa điều đúng là đúng, điều đúng một cách tất yếu và điều đúng trong một tình huống có thể xảy ra. Logic tình thái bổ sung hai toán tử mới là toán tử tất yếu, đọc là "chắc chắn" hay "một cách tất yếu", và toán tử khả thể, đọc là "có thể". Các công thức không chứa toán tử tình thái vẫn tuân theo logic cổ điển, nên logic tình thái là một mở rộng bảo toàn chứ không phải một logic thay thế toàn bộ nền cũ.

Ngữ nghĩa của Kripke đánh giá công thức tình thái tại một thế giới trong một khung gồm các thế giới và quan hệ có thể tiếp cận giữa chúng. Công thức tất yếu đúng tại một thế giới khi nó đúng tại mọi thế giới tiếp cận được từ đó, còn công thức khả thể đúng khi tồn tại ít nhất một thế giới tiếp cận được làm nó đúng. Các điều kiện phụ thêm lên quan hệ tiếp cận, như phản xạ hay tính truyền, tương ứng với các hệ logic tình thái khác nhau như hệ T, hệ S4 và hệ S5.

Nhờ đó logic tình thái diễn đạt được tri thức, niềm tin, thời gian và nghĩa vụ bằng các thứ tự thế giới và quan hệ tiếp cận khác nhau, trong khi vẫn giữ được các phép nối cổ điển ở cấp độ mệnh đề. Đây là ví dụ mẫu của việc mở rộng một hệ logic mà không phá vỡ hệ logic gốc.

**Ví dụ cụ thể:** Phát biểu "2 cộng 2 bằng 4 một cách tất yếu" được viết bằng toán tử tất yếu đặt trước đẳng thức, còn phát biểu "Ngày mai trời có thể mưa" dùng toán tử khả thể. Trong logic cổ điển, cả hai đều rút gọn thành mệnh đề đúng hoặc sai thuần túy và khác biệt tình thái biến mất. Trong ngữ nghĩa Kripke, mệnh đề tất yếu phải đúng ở mọi thế giới tiếp cận được, còn mệnh đề khả thể chỉ cần đúng ở một thế giới tiếp cận được, nên "có thể mưa" vẫn đúng dù ở thế giới thực tế trời không mưa.

Một hệ quả quan trọng là phủ định của tất yếu p tương đương với khả thể của không p, và điều này cho phép suy luận qua lại giữa hai toán tử mà ngôn ngữ thường ngày rất hay nhầm lẫn khi nói "không chắc chắn" với "chắc chắn không".

- **Điểm cần tự kiểm tra:** Phân biệt phát biểu tất yếu về một sự thật toán học với phát biểu khả thể về một sự kiện tương lai, và giải thích vai trò của quan hệ tiếp cận khi đánh giá công thức tình thái tại một thế giới cụ thể.

### Vận dụng & hiện sinh
*Thử mang vấn đề trở lại đời sống, thực hành và các câu hỏi đương đại.*

**Câu hỏi:** Sự phát triển của máy tính và trí tuệ nhân tạo có làm thay đổi ý nghĩa của hệ tiên đề và tính hợp lệ không?

Máy tính không làm thay đổi định nghĩa toán học về tính hợp lệ, vì một lập luận vẫn hợp lệ khi không có mô hình nào làm tiền đề đúng và kết luận sai. Tuy nhiên, máy tính làm thay đổi ý nghĩa thực tiễn của hai khái niệm này: khả năng kiểm tra chứng minh bằng máy, tìm phản ví dụ bằng bộ giải thỏa mãn, và mô hình hóa chương trình bằng hệ tiên đề kiểu biến các khái niệm siêu logic thành công cụ kỹ thuật hằng ngày trong lập trình, kiểm chứng phần mềm và trí tuệ nhân tạo.

Logic trở thành ngôn ngữ của lập trình logic như Prolog, nền tảng của hệ thống kiểm chứng định lý như Lean và Coq, và cơ sở của kiểm chứng mô hình trong thiết kế vi mạch và hệ thống nhúng. Luận chứng hợp lệ giờ đây có thể được máy kiểm tra từng bước, và tính vững chắc của một hệ thống phần mềm được hiểu là chứng minh được tính đúng của nó so với đặc tả hình thức.

Ở chiều ngược lại, trí tuệ nhân tạo buộc logic hình thức đối diện với suy luận mặc định và không đơn điệu: tri thức thường ngày cho phép kết luận rút lại khi có ngoại lệ, điều logic cổ điển đơn điệu không cho phép. Máy học thống kê cũng tạo ra các dự đoán đúng với xác suất cao mà không hợp lệ về hình thức, nên thực hành hiện đại phân biệt rõ suy luận diễn dịch bảo đảm chắc chắn với suy luận gợi ý có độ tin cậy thực nghiệm.

**Ví dụ cụ thể:** Một đội thiết kế phanh xe tự động có thể dùng bộ kiểm chứng mô hình để kiểm tra đặc tả "với mọi tình huống nằm trong miền vận hành đã mô tả, xe luôn phanh trước khi vượt ngưỡng an toàn". Tính hợp lệ ở đây được máy kiểm tra trên không gian trạng thái hữu hạn, và lỗi còn lại chủ yếu nằm ở việc đặc tả có bao quát đúng thực tế hay không chứ không nằm ở phép suy luận. Một trợ lý định lý như Lean kiểm tra chứng minh toán học từng bước biến đổi, chuyển niềm tin cá nhân thành kiểm tra có thể lặp lại bởi bất kỳ ai có cùng phần mềm.

Về mặt hiện sinh, việc buộc một lập luận thành hệ tiên đề và quy tắc rõ ràng là một thực hành trung thực: nó phơi bày tiền đề ẩn, phạm vi của lượng từ và chỗ ta dựa vào trực giác chưa được biện minh, khiến tranh luận có thể được kiểm tra thay vì chỉ thắng bằng hùng biện.

- **Điểm cần tự kiểm tra:** Phân biệt tính hợp lệ toán học của một lập luận với độ tin cậy của hệ thống phần mềm thực thi nó, và giải thích vì sao một chương trình được chứng minh đúng so với đặc tả vẫn có thể gây tai nạn nếu đặc tả mô tả sai thế giới.

## Khái niệm then chốt
Đọc mỗi khái niệm theo ba câu hỏi về định nghĩa và nguồn gốc, vai trò trong hệ thống, và một ví dụ làm rõ phạm vi áp dụng. Điểm dễ nhầm được nêu kèm theo vì phần lớn sai lầm khi học logic hình thức là nhầm lẫn các khái niệm gần nghĩa với nhau.

### Mệnh đề
- **Định nghĩa và nguồn gốc:** Mệnh đề là nội dung có thể đúng hoặc sai của một câu khẳng định, khác với chính câu chữ và khác với hành vi phát ngôn. Trường phái Khắc kỷ cổ đại đã phân tích mệnh đề và các phép nối giữa chúng, Aristotle phân tích câu khẳng định trong luận giải, còn Frege phân biệt tư tưởng khách quan với câu và với biểu diễn tâm lý chủ quan.
- **Vai trò:** Mệnh đề là đơn vị nguyên tử để xây dựng suy luận trong logic mệnh đề, và là cấu kiện mà các phép phủ định, tuyển, hội và kéo theo nối lại thành công thức phức hợp. Không có khái niệm mệnh đề, ta không thể nói một lập luận bảo toàn chân lý qua các hình thức kết hợp.
- **Ví dụ:** Câu "Hà Nội là thủ đô của Việt Nam" biểu đạt một mệnh đề đúng, còn câu hỏi "Hà Nội có phải là thủ đô không" không biểu đạt mệnh đề vì không đúng không sai. Từ mệnh đề p và q ta tạo thành phủ định của p, hội của p và q, và kéo theo từ p đến q bằng các ký hiệu nối.
- **Điểm dễ nhầm:** Câu là thực thể ngôn ngữ, phát ngôn là hành động dùng câu trong hoàn cảnh, còn mệnh đề là nội dung được khẳng định. Hai câu khác nhau trong hai ngôn ngữ khác nhau có thể biểu đạt cùng một mệnh đề, và cùng một câu phát ra trong hai hoàn cảnh khác nhau có thể biểu đạt hai mệnh đề khác nhau.

### Lượng từ
- **Định nghĩa và nguồn gốc:** Lượng từ là toán tử buộc một biến và khẳng định một vị từ đúng cho mọi đối tượng thuộc miền hay cho một đối tượng nào đó thuộc miền. Frege năm 1879 đưa lượng từ cùng biến bị buộc, phạm vi và lượng từ lồng nhau vào logic, vượt qua giới hạn của logic thuật ngữ vốn chỉ xử lý các lượng từ gắn với chủ ngữ và vị ngữ.
- **Vai trò:** Lượng từ biến một vị từ mở như "là một nhà triết học" thành mệnh đề đóng khi vị trí của biến được buộc bởi mọi hoặc tồn tại. Nó cho phép diễn đạt tính tổng quát, quan hệ nhiều ngôi và sự phụ thuộc giữa các đối tượng, là nền tảng của toàn bộ logic vị từ, lý thuyết tập hợp và số học hình thức.
- **Ví dụ:** Công thức khẳng định mọi đối tượng thuộc miền đều là động vật có vú khi áp dụng vị từ động vật có vú lên biến bị buộc bởi lượng từ phổ quát. Công thức "mọi người đều yêu một người nào đó được người đó yêu lại" cần lượng từ phổ quát trước rồi lượng từ tồn tại, và đổi thứ tự hai lượng từ sẽ biến nó thành khẳng định tồn tại một người duy nhất được mọi người yêu.
- **Điểm dễ nhầm:** Lượng từ hình thức không bao quát mọi từ chỉ lượng trong ngôn ngữ tự nhiên. Các từ như "hầu hết", "nhiều", "thỉnh thoảng" không diễn đạt được trong logic vị từ bậc nhất thông thường, và lượng từ tồn tại trong logic cổ điển không nhất thiết chỉ ra được nhân chứng cụ thể như logic trực giác đòi hỏi.

### Tính hợp lệ
- **Định nghĩa và nguồn gốc:** Một lập luận hợp lệ khi không tồn tại mô hình nào làm mọi tiền đề đúng mà kết luận sai. Aristotle phân loại các tam đoạn luận hoàn hảo bảo toàn chân lý một cách hiển nhiên, logic hiện đại với Tarski vào đầu thế kỷ hai mươi định nghĩa tính hợp lệ bằng ngữ nghĩa mô hình, và chứng minh được bằng dẫn xuất cú pháp là khái niệm song song cần được liên hệ bằng định lý đầy đủ và vững chắc.
- **Vai trò:** Tính hợp lệ là chuẩn mực trung tâm của logic hình thức, biến câu hỏi mơ hồ về sức thuyết phục thành bài toán kiểm tra phản ví dụ. Lập luận vững chắc là lập luận hợp lệ và có tiền đề đúng, còn lập luận thuyết phục bề mặt có thể không hợp lệ chút nào.
- **Ví dụ:** Suy luận từ "nếu p thì q" và "p" đến "q" là hợp lệ vì mọi bảng chân trị làm hai tiền đề đúng đều làm kết luận đúng. Suy luận từ "nếu p thì q" và "q" đến "p" là không hợp lệ vì bảng chân trị với p sai và q đúng là một phản ví dụ, dù trong hoàn cảnh cụ thể kết luận vẫn có thể đúng vì lý do khác.
- **Điểm dễ nhầm:** Hợp lệ khác với đúng và khác với thuyết phục. Một lập luận hợp lệ có thể có tiền đề sai toàn bộ, một kết luận đúng có thể được suy ra bằng lập luận không hợp lệ, và một lập luận làm người nghe bị thuyết phục vẫn có thể chứa ngụy biện hình thức.

### Hệ tiên đề
- **Định nghĩa và nguồn gốc:** Hệ tiên đề gồm một ngôn ngữ với ký hiệu nguyên thủy, một tập tiên đề được chấp nhận không cần chứng minh trong hệ, các quy tắc suy luận cho phép biến đổi công thức, và tập định lý là các công thức dẫn xuất được. Euclid dùng phương pháp này trong hình học cổ đại, Hilbert hiện đại hóa nó năm 1899 với yêu cầu độc lập và nhất quán, còn Peano áp dụng nó cho số học.
- **Vai trò:** Hệ tiên đề tổ chức chứng minh thành cấu trúc có thể kiểm tra, và cho phép đặt các câu hỏi siêu logic như hệ có nhất quán không, có đầy đủ không, và mỗi tiên đề có thực sự cần thiết không. Toán học hiện đại là một kiến trúc các hệ tiên đề lồng nhau nhận nhau làm nền.
- **Ví dụ:** Hệ tiên đề Peano gồm hằng số không, hàm kế tiếp và các tiên đề về phép cộng nhân cùng tiên đề quy nạp, từ đó mọi định lý số học cơ bản đều dẫn xuất được. Hệ Hilbert cho logic mệnh đề dùng các lược đồ tiên đề và quy tắc khẳng định hệ quả để tạo ra toàn bộ các hằng đúng logic mệnh đề.
- **Điểm dễ nhầm:** Tiên đề không nhất thiết là sự thật hiển nhiên hay định nghĩa, mà là điểm bắt đầu được chọn của một hệ thống. Các hệ tiên đề khác nhau có thể chọn điểm bắt đầu khác nhau cho cùng một miền, như hình học Ơclit và hình học phi Ơclit khác nhau ở tiên đề đường song song mà cùng tuân thủ các nguyên tắc suy luận.

### Tính đầy đủ
- **Định nghĩa và nguồn gốc:** Theo nghĩa ngữ nghĩa, một hệ logic đầy đủ khi mọi công thức hợp lệ đều chứng minh được trong hệ. Gödel chứng minh luận văn tiến sĩ năm 1930 rằng logic vị từ bậc nhất có tính chất này, tức cú pháp bắt kịp toàn bộ ngữ nghĩa của nó. Theo nghĩa cú pháp cho lý thuyết, một lý thuyết đầy đủ khi với mọi câu thuộc ngôn ngữ, lý thuyết chứng minh được câu đó hoặc phủ định của nó.
- **Vai trò:** Tính đầy đủ là cầu nối giữa dẫn xuất hình thức và chân lý trong mọi mô hình, bảo đảm rằng việc tìm chứng minh về nguyên tắc không bị chặn bởi sự thiếu sót của hệ quy tắc. Nó là một trong những kết quả nền tảng của siêu logic học hiện đại.
- **Ví dụ:** Công thức khẳng định mọi đối tượng thỏa mãn một vị từ đều thỏa mãn chính vị từ đó là một hằng đúng của logic vị từ, và hệ diễn dịch của logic bậc nhất chứng minh được nó. Ngược lại, lý thuyết Peano không đầy đủ theo nghĩa cú pháp, vì câu Gödel của nó và phủ định của nó đều không chứng minh được, dù logic nền vẫn đầy đủ.
- **Điểm dễ nhầm:** Đầy đủ khác với quyết định được. Logic vị từ bậc nhất đầy đủ nhưng bài toán kiểm tra tính hợp lệ của một công thức tùy ý là không giải quyết được bằng thuật toán luôn dừng, còn logic mệnh đề vừa đầy đủ vừa quyết định được bằng bảng chân trị. Đầy đủ cũng khác với việc một lý thuyết mạnh chứng minh được mọi sự thật của mô hình chuẩn.

### Tính bất toàn
- **Định nghĩa và nguồn gốc:** Tính bất toàn là tính chất của các lý thuyết nhất quán, tiên đề hóa hiệu quả và đủ mạnh để diễn đạt số học cộng và nhân, theo đó lý thuyết luôn chứa câu không chứng minh được cũng không bác bỏ được. Gödel chứng minh kết quả này năm 1931 bằng cách mã hóa cú pháp của hệ thành số học qua phép đánh số Gödel và dùng lập luận chéo tự tham chiếu.
- **Vai trò:** Tính bất toàn đặt giới hạn cố hữu cho mọi chương trình tiên đề hóa toán học theo kiểu Hilbert, và tách bạch ba khái niệm chân lý, chứng minh được và nhất quán tự chứng minh. Nó là kết quả siêu toán học có ảnh hưởng triết học lớn nhất của thế kỷ hai mươi.
- **Ví dụ:** Câu Gödel của hệ Peano, khi giải mã ra, khẳng định về chính nó rằng nó không chứng minh được trong hệ Peano. Nếu hệ nhất quán, câu này đúng trong mô hình chuẩn của số tự nhiên nhưng không chứng minh được, và quá trình này lặp lại cho mọi hệ mạnh hơn tương ứng với tính nhất quán của hệ trước.
- **Điểm dễ nhầm:** Bất toàn không có nghĩa toán học suy sụp hay mọi hệ đều bất toàn. Các lý thuyết yếu hơn như số học Presburger chỉ gồm phép cộng là đầy đủ và quyết định được, và định lý thứ hai chỉ cấm một hệ đủ mạnh tự chứng minh tính nhất quán của mình chứ không cấm hệ khác chứng minh nó.

### Logic tình thái
- **Định nghĩa và nguồn gốc:** Logic tình thái mở rộng logic mệnh đề bằng toán tử tất yếu và toán tử khả thể, diễn đạt các khác biệt về tính tất yếu và khả năng mà logic cổ điển không biểu đạt được. Aristotle phân tích tất yếu và khả thể trong các phân tích về mệnh đề, Lewis phát triển logic tình thái hiện đại từ năm 1912, và Kripke cho ngữ nghĩa thế giới khả thể vào đầu thập niên 1960.
- **Vai trò:** Logic tình thái cho phép diễn đạt tri thức, niềm tin, nghĩa vụ, thời gian và tính tất yếu siêu hình trong một hệ thống hình thức, với các hệ yếu mạnh khác nhau tùy điều kiện đặt lên quan hệ tiếp cận giữa các thế giới. Nó cho thấy logic cổ điển là trường hợp đặc biệt khi không có toán tử tình thái.
- **Ví dụ:** Phát biểu một đẳng thức số học là tất yếu được diễn đạt bằng toán tử tất yếu đặt trước mệnh đề, còn phát biểu một sự kiện thời tiết là có thể được diễn đạt bằng toán tử khả thể. Trong ngữ nghĩa khung, toán tử tất yếu đúng tại một thế giới khi mệnh đề đúng tại mọi thế giới tiếp cận được, còn toán tử khả thể đúng khi tồn tại một thế giới tiếp cận được làm nó đúng.
- **Điểm dễ nhầm:** Phủ định của tất yếu p tương đương với khả thể của không p, và phủ định của khả thể p tương đương với tất yếu của không p. Các hệ tình thái khác nhau như hệ cần thiết tối thiểu và hệ phản xạ tính truyền đưa ra các định lý khác nhau, nên không có một logic tình thái duy nhất mà chỉ có một họ hệ thống.

### Logic phi đơn điệu
- **Định nghĩa và nguồn gốc:** Logic phi đơn điệu cho phép một kết luận rút ra từ một tập tiền đề bị rút lại khi bổ sung tiền đề mới, trái với tính đơn điệu của logic cổ điển trong đó thêm tiền đề không bao giờ phá hủy hệ quả đã có. Nó nảy sinh trong trí tuệ nhân tạo với công trình của McCarthy về khép kín thế giới và của Reiter về logic mặc định vào cuối thập niên 1970 và đầu thập niên 1980.
- **Vai trò:** Logic phi đơn điệu mô hình hóa suy luận thường ngày dựa trên mặc định có thể bị ngoại lệ bác bỏ, là nền tảng cho biểu diễn tri thức, hệ chuyên gia, lập luận pháp lý và cập nhật niềm tin. Nó thừa nhận rằng suy luận tốt trong đời sống thường là suy luận có thể sửa đổi chứ không phải suy luận bất biến.
- **Ví dụ:** Từ tiền đề mặc định "mọi con chim đều bay" và tiền đề "Tweety là một con chim", ta tạm kết luận Tweety bay được. Khi bổ sung thông tin Tweety là chim cánh cụt, kết luận bay được bị rút lại mà không có mâu thuẫn logic, điều logic cổ điển không cho phép vì tập tiền đề trước vẫn nằm trong tập tiền đề sau.
- **Điểm dễ nhầm:** Phi đơn điệu không có nghĩa là bỏ chuẩn mực hợp lệ một cách tùy tiện. Kết luận mặc định được đánh dấu là có thể rút lại và chịu sự kiểm soát của các ngoại lệ, khác với suy luận diễn dịch bất biến và khác với đoán mò không căn cứ.

## Triết gia / tác giả tiêu biểu
Năm tác giả dưới đây đánh dấu các bước ngoặt của logic hình thức từ logic thuật ngữ cổ đại đến siêu logic và ngữ nghĩa tình thái hiện đại. Điểm đáng chú ý không phải là họ cùng nói một điều, mà là họ bất đồng về biểu đạt, về chân lý và về giới hạn của hệ thống ở những điểm nào.

### Aristotle
- **Lập trường:** Logic là công cụ phân tích hình thức của suy luận chứ không phải một khoa học riêng về các đối tượng, và tam đoạn luận là phép suy luận diễn dịch hoàn hảo bảo toàn chân lý từ tiền đề xuống kết luận.
- **Đóng góp chính:** Ông xây dựng hệ thống suy luận hình thức đầu tiên trong lịch sử với các hình và thức tam đoạn luận, dùng chữ cái làm biến lược đồ, và phân tích trực tiếp suy luận, hoán vị và chứng minh gián tiếp, đặt nền cho khái niệm tính hợp lệ.
- **Bất đồng và giới hạn:** Logic thuật ngữ của ông không diễn đạt được lượng từ lồng nhau và quan hệ nhiều ngôi, không tách bạch cú pháp và ngữ nghĩa mô hình, và không có khái niệm hệ tiên đề theo nghĩa hiện đại. Frege thay thế phân tích chủ ngữ vị ngữ bằng phân tích hàm số và đối số, khiến hệ của Aristotle bị vượt qua về biểu đạt dù vẫn giữ giá trị lịch sử và sư phạm.

### Gottlob Frege
- **Lập trường:** Logic là các quy luật khách quan của chân lý, độc lập với tâm lý của người suy nghĩ, và số học có thể được nền tảng hóa rút gọn về logic thông qua các khái niệm thuần logic.
- **Đóng góp chính:** Trong Begriffsschrift năm 1879, ông tạo ra ký hiệu hai chiều cho kéo theo, phủ định, hàm số, đối số và lượng từ với biến bị buộc cùng phạm vi rõ ràng, lần đầu tiên diễn đạt được suy luận quan hệ và lượng từ lồng nhau một cách hệ thống.
- **Bất đồng và giới hạn:** Ông bác bỏ cách phân tích chủ ngữ vị ngữ của truyền thống Aristotle và bác bỏ thuyết tâm lý học về logic của các đối thủ đương thời. Định luật cơ bản V của ông về lớp và khái niệm dẫn tới nghịch lý Russell năm 1902, làm sụp đổ một phần chương trình của chính ông, và ký hiệu hai chiều của ông khó in ấn nên bị ký hiệu của Peano và Russell thay thế.

### Bertrand Russell
- **Lập trường:** Logicism khẳng định số học rút gọn về logic, mọi mệnh đề có nghĩa phải tránh tự tham chiếu theo nguyên lý vòng tròn ác tính, và phân tích logic làm rõ cấu trúc thật của ngôn ngữ thường ngày.
- **Đóng góp chính:** Ông phát hiện nghịch lý đặt tên cho mình trong lý thuyết tập hợp của Frege, xây dựng lý thuyết kiểu phân tầng để chặn nghịch lý, đồng tác giả Principia Mathematica với Whitehead hệ thống hóa logic mệnh đề và suy ra số học, đồng thời phát triển lý thuyết mô tả xác định cho các cụm từ giả định.
- **Bất đồng và giới hạn:** Ông bất đồng với Frege ở định luật cơ bản V và với mọi cách cho phép một lớp thuộc chính nó mà không bị phân tầng. Công trình Principia phải dựa vào các tiên đề phụ gây tranh cãi như tiên đề quy giản và tiên đề vô hạn, khiến luận điểm rút gọn thuần túy về logic bị yếu đi và bị Gödel cùng các người kế thừa đánh giá lại.

### Kurt Gödel
- **Lập trường:** Ông làm việc trong bối cảnh chương trình Hilbert về tiên đề hóa và chứng minh nhất quán, đồng thời về sau thiên về chủ nghĩa hiện thực toán học và quan tâm tới tính đầy đủ của các hệ tình thái.
- **Đóng góp chính:** Năm 1930 ông chứng minh tính đầy đủ của logic vị từ bậc nhất, và năm 1931 chứng minh hai định lý bất toàn bằng phương pháp mã hóa cú pháp thành số học, mở ra siêu logic học như một môn học độc lập với các kỹ thuật đánh số và tự tham chiếu hình thức.
- **Bất đồng và giới hạn:** Kết quả của ông bất đồng trực tiếp với kỳ vọng của Hilbert về một hệ số học đầy đủ và tự chứng minh nhất quán bằng phương pháp hữu hạn. Giới hạn của định lý không nằm ở toàn bộ toán học mà ở các lý thuyết đủ mạnh, nhất quán và được tiên đề hóa hiệu quả, nên các lý thuyết yếu hơn vẫn có thể đầy đủ và quyết định được.

### Saul Kripke
- **Lập trường:** Tên riêng là những chỉ định cứng cố chỉ cùng một đối tượng trong mọi thế giới khả thể mà nó tồn tại, và tính tất yếu siêu hình khác với tính tất yếu nhận thức luận hay tính tiên nghiệm về định nghĩa.
- **Đóng góp chính:** Ông xây dựng ngữ nghĩa khung và thế giới khả thể cho logic tình thái, logic vị từ tình thái và logic trực giác, chứng minh tính đầy đủ của nhiều hệ tình thái so với ngữ nghĩa của mình, và trình bày học thuyết chỉ định cứng trong Naming and Necessity gây chấn động triết học ngôn ngữ và siêu hình học.
- **Bất đồng và giới hạn:** Ông bất đồng với thuyết mô tả của Frege và Russell về tên riêng và với sự hoài nghi của Quine về lượng từ trong ngữ cảnh tình thái, đồng thời khác với Carnap ở chỗ thế giới khả thể được dùng làm công cụ siêu hình chứ không chỉ là cách nói về trạng thái mô tả. Cách dùng thế giới khả thể như các đối tượng nguyên thủy vẫn bị tranh cãi là một bản thể luận nặng nề hay một kiểu nói thuận tiện.

| Triết gia | Hệ thống và trọng tâm chính | Tiêu chuẩn suy luận đúng | Điểm tranh cãi lớn nhất |
|---|---|---|---|
| Aristotle | Tam đoạn luận và logic thuật ngữ | Hình thức tam đoạn luận bảo toàn chân lý từ tiền đề | Không diễn đạt được lượng từ lồng nhau và quan hệ nhiều ngôi |
| Gottlob Frege | Logic vị từ hiện đại và logicism | Dẫn xuất từ tiên đề trong hệ có lượng từ và biến bị buộc | Định luật cơ bản V dẫn tới nghịch lý Russell |
| Bertrand Russell | Logic mệnh đề, lý thuyết kiểu và Principia Mathematica | Chứng minh tránh tự tham chiếu bằng phân tầng kiểu | Các tiên đề quy giản và vô hạn làm yếu luận điểm logicism thuần túy |
| Kurt Gödel | Siêu logic học, tính đầy đủ và tính bất toàn | Phân biệt chứng minh được trong hệ với đúng trong mô hình chuẩn | Hệ đủ mạnh không thể vừa đầy đủ vừa tự chứng minh nhất quán |
| Saul Kripke | Ngữ nghĩa thế giới khả thể và logic tình thái | Chân lý tại mọi thế giới tiếp cận được đối với toán tử tất yếu | Bản thể luận thế giới khả thể và học thuyết chỉ định cứng |

Bảng trên cho thấy lịch sử của logic hình thức không phải là một đường thẳng tiến bộ duy nhất, mà là sự dịch chuyển trọng tâm từ phép chứng minh bằng hình thức tam đoạn luận, sang biểu đạt bằng lượng từ, sang câu hỏi siêu logic về giới hạn hệ thống, và cuối cùng sang ngữ nghĩa mô hình cho các miền suy luận mở rộng.

## Tác phẩm / nguồn gợi ý
Các tác phẩm dưới đây đi từ khởi nguồn cổ đại tới các hệ thống hiện đại và là các cột mốc không thể bỏ qua. Mỗi tác phẩm nên được đọc gắn với một câu hỏi trọng tâm ở phần Bản đồ câu hỏi để tránh đọc lan man không định hướng.

### Aristotle — Prior Analytics
- **Bàn gì:** Tác phẩm thuộc bộ Organon phân tích tam đoạn luận với các hình, thức, tam đoạn luận hoàn hảo và không hoàn hảo, trực tiếp suy luận và chứng minh gián tiếp bằng mâu thuẫn, đặt ra hình thức của suy luận diễn dịch đầu tiên trong lịch sử triết học.
- **Vì sao đọc:** Đây là nguồn gốc của ý tưởng một lập luận có thể được đánh giá thuần túy theo hình thức của nó bằng các chữ cái lược đồ, tiền thân trực tiếp của khái niệm tính hợp lệ và của mọi hệ tiên đề sau này.
- **Đọc từ đâu:** Bắt đầu với định nghĩa tam đoạn luận ở đầu quyển một và tam đoạn luận mẫu Barbara, sau đó theo dõi phân loại các hình thức, rồi đối chiếu một suy luận quan hệ mà hệ của ông xử lý không xuôi để thấy vì sao Frege cần một biểu đạt mới.

### Frege — Begriffsschrift
- **Bàn gì:** Cuốn sách năm 1879 có phụ đề về một ngôn ngữ công thức của tư duy thuần túy mô phỏng theo số học, xây dựng ký hiệu hai chiều cho hàm số, đối số, lượng từ, phạm vi lượng từ, phủ định và kéo theo, với tham vọng nền tảng hóa số học bằng logic.
- **Vì sao đọc:** Đây là bước ngoặt khai sinh logic vị từ hiện đại. Mọi ngôn ngữ hình thức của toán học, khoa học máy tính và triết học phân tích đều bắt đầu từ các khái niệm biểu đạt mà Frege tạo ra ở đây.
- **Đọc từ đâu:** Đừng sợ ký hiệu hai chiều ban đầu, hãy đọc phần giải thích ký hiệu và các ví dụ lượng từ lồng nhau trước, đối chiếu từng ví dụ với diễn đạt bằng tiếng Việt có thứ tự lượng từ rõ ràng, rồi mới quay lại phần chứng minh các định lý logic của ông.

### Gödel — On Formally Undecidable Propositions
- **Bàn gì:** Bài báo năm 1931 về các mệnh đề không quyết định được hình thức của Principia Mathematica và các hệ liên quan xây dựng phép đánh số Gödel mã hóa cú pháp thành số học, dùng lập luận chéo để tạo câu tự tham chiếu, và chứng minh hai định lý bất toàn cho các hệ đủ mạnh.
- **Vì sao đọc:** Tác phẩm không chỉ công bố một kết quả mà còn dạy một phương pháp siêu logic mẫu mực: biến một hệ thống thành đối tượng nghiên cứu của chính nó bằng số học hóa, một kỹ thuật làm thay đổi toàn bộ triết học toán học và khoa học máy tính lý thuyết.
- **Đọc từ đâu:** Đọc phần định nghĩa hệ thống và phát biểu định lý bất toàn thứ nhất cùng ví dụ câu Gödel trước bằng ngôn ngữ thường, sau đó đi ngược lại các định nghĩa đệ quy và phép mã hóa, cuối cùng đọc phần ứng dụng về tính nhất quán để nắm định lý thứ hai trong đúng các điều kiện của nó.

### Kripke — Naming and Necessity
- **Bàn gì:** Cuốn sách xuất bản năm 1980 dựa trên các bài giảng Princeton năm 1970 bàn về tên riêng như chỉ định cứng, danh tính tất yếu được biết hậu nghiệm, và tính tất yếu siêu hình được đánh giá qua các thế giới khả thể, nối logic tình thái với siêu hình học và triết học ngôn ngữ.
- **Vì sao đọc:** Tác phẩm cho thấy logic tình thái không phải là trò chơi ký hiệu tách rời thực tại, mà là công cụ tranh luận về bản chất của tên gọi, danh tính và tất yếu, đồng thời là nguồn gốc của ngữ nghĩa thế giới khả thể thống trị triết học phân tích nửa sau thế kỷ hai mươi.
- **Đọc từ đâu:** Đọc bài giảng thứ nhất về tên riêng và thuyết mô tả trước, tiếp theo bài giảng thứ hai và thứ ba về thế giới khả thể và tất yếu siêu hình, rồi mới đọc bài báo ngữ nghĩa tình thái năm 1963 của ông để thấy khung thế giới và quan hệ tiếp cận được xây dựng về mặt kỹ thuật ra sao.

### Russell — Principia Mathematica
- **Bàn gì:** Bộ ba tập Russell và Whitehead xuất bản từ 1910 đến 1913 phát triển logic mệnh đề và logic vị từ với lý thuyết kiểu phân tầng, lý thuyết tập hợp vị predicative, định nghĩa các khái niệm số học từ các khái niệm logic, và trình bày nghịch lý Russell cùng cách tránh nó bằng phân tầng.
- **Vì sao đọc:** Đây là công trình đồ sộ nhất của chương trình logicism, cho thấy tham vọng và cả cái giá của việc nền tảng hóa toàn bộ toán học bằng logic, đồng thời là nơi ký hiệu logic hiện đại được chuẩn hóa để truyền bá toàn cầu.
- **Đọc từ đâu:** Không đọc tuyến tính cả ba tập, hãy bắt đầu với nghịch lý Russell trong thư gửi Frege và cách phân tầng kiểu trả lời nó, tiếp theo đọc các định lý logic mệnh đề mở đầu của Principia trong ký hiệu có dấu sao của nó, cuối cùng xem phần định nghĩa số tự nhiên để hiểu đầy đủ tham vọng logicism và các tiên đề phụ đi kèm.

## Lộ trình đọc gợi ý
1. Bắt đầu từ lập luận thường ngày: chép lại một đoạn tranh luận quen thuộc, đánh dấu câu nào biểu đạt mệnh đề có thể đúng sai, câu nào là câu hỏi hay mệnh lệnh không có chân trị, và câu nào chứa tiền đề ẩn chưa được nói ra.
2. Đọc Aristotle trong Prior Analytics về định nghĩa tam đoạn luận và mẫu Barbara, rồi tự viết ba tam đoạn luận hợp lệ và hai lập luận không hợp lệ bằng lược đồ chữ cái để nắm cảm giác về hình thức bảo toàn chân lý.
3. Học logic mệnh đề bằng ký hiệu cho phủ định, tuyển, hội và kéo theo, lập bảng chân trị cho modus ponens và khẳng định hệ quả, và kiểm tra bằng phản ví dụ vì sao phép thứ hai không hợp lệ.
4. Chuyển sang logic vị từ với vị từ một ngôi và hai ngôi, lượng từ phổ quát và tồn tại, phạm vi của lượng từ và thứ tự lượng từ, dùng các ví dụ về yêu thương và đọc sách để luyện dịch hai chiều giữa tiếng Việt và ký hiệu.
5. Nghiên cứu hệ tiên đề qua hệ Peano và hệ Hilbert cho logic mệnh đề, phân biệt tiên đề, định nghĩa, định lý và quy tắc suy luận, đồng thời đặt câu hỏi về tính độc lập và tính nhất quán của từng hệ.
6. Đọc Gödel theo trình tự tính đầy đủ năm 1930 rồi bất toàn năm 1931, tự xây dựng phiên bản thường của câu Gödel cho một hệ đủ mạnh, và liệt kê ba điều kiện của định lý để tránh diễn giải sai.
7. Đọc Kripke về ngữ nghĩa thế giới khả thể và chỉ định cứng, áp dụng khung thế giới và quan hệ tiếp cận để đánh giá một công thức tất yếu và một công thức khả thể, rồi đối chiếu tính tất yếu siêu hình với tính tất yếu nhận thức luận.
8. Kết thúc bằng logic phi đơn điệu và ứng dụng máy tính: mô hình hóa ví dụ Tweety bằng mặc định có thể rút lại, xem một bộ giải thỏa mãn hoặc trợ lý chứng minh kiểm tra một lập luận, rồi viết một bài tổng kết đối chiếu ba lớp cú pháp, ngữ nghĩa và siêu logic trên cùng một lập luận.

## Điều cần ghi nhớ
> Logic hình thức không hỏi một câu có nghe hợp lý hay không; nó hỏi kết luận có buộc phải đúng trong mọi mô hình làm tiền đề đúng hay không, và hệ tiên đề có thể dẫn xuất kết luận đó hay không.

> Tính đầy đủ nối chứng minh với tính hợp lệ của logic bậc nhất, còn tính bất toàn tách chứng minh khỏi chân lý số học trong một lý thuyết mạnh; nhầm hai khái niệm đầy đủ này là nhầm lẫn trung tâm cần tránh khi học chủ đề.

- Một lập luận hợp lệ không nhất thiết có tiền đề đúng, và chỉ khi hợp lệ cộng với tiền đề đúng ta mới có một lập luận vững chắc buộc người chấp nhận tiền đề phải chấp nhận kết luận.
- Chứng minh được trong một hệ nhất quán khác với đúng trong mô hình chuẩn khi hệ là một lý thuyết số học đủ mạnh, và khác với hợp lệ của lập luận khi hệ là một logic đầy đủ.
- Logic vị từ bậc nhất đầy đủ nhưng không quyết định được, logic mệnh đề vừa đầy đủ vừa quyết định được, còn lý thuyết Peano bất toàn nhưng vẫn có thể được mở rộng bằng các tiên đề mới.
- Định lý bất toàn chỉ áp dụng cho các hệ nhất quán, tiên đề hóa hiệu quả và đủ mạnh để diễn đạt số học cộng và nhân, nên nó không phủ định các lý thuyết yếu hơn như số học Presburger.
- Logic tình thái mở rộng logic cổ điển bằng toán tử tất yếu và khả thể cùng ngữ nghĩa thế giới khả thể, chứ không thay thế logic cổ điển vốn vẫn là nền tảng của nó.
- Logic phi đơn điệu xử lý các kết luận mặc định có thể rút lại và là ngôn ngữ phù hợp cho tri thức thường ngày và trí tuệ nhân tạo, với cái giá là đánh đổi tính đơn điệu bảo đảm của logic cổ điển.
- Ký hiệu hóa buộc người đọc quyết định phạm vi lượng từ và tiền đề ẩn, làm rõ nhập nhằng của ngôn ngữ tự nhiên nhưng không tự động giải quyết mọi vấn đề về ý nghĩa, mơ hồ và hoàn cảnh phát ngôn.

## Chủ đề liên quan trong bản đồ
Ba chủ đề liên quan bao quanh logic hình thức như ba mặt của cùng một vòng tròn: lập luận nói chung, nền tảng toán học, và ý nghĩa ngôn ngữ. Đọc logic hình thức tách rời ba chủ đề này sẽ biến nó thành một môn kỹ thuật thuần túy, trong khi đọc chung với chúng cho thấy vì sao các hệ ký hiệu được xây dựng và được tranh luận.

### Logic học (logic-hoc)
Logic học là ngành rộng hơn bao quát lập luận, suy luận, ngụy biện và phê phán đối thoại trong ngôn ngữ tự nhiên lẫn trong hệ hình thức. Logic hình thức là phần lõi kỹ thuật của logic học, chuyên tái cấu trúc các lập luận thành ngôn ngữ ký hiệu có thể kiểm tra bằng mô hình và dẫn xuất, trong khi logic học vẫn giữ các phần còn lại như lập luận bị khuyết tiền đề, lập luận tương tự và nghệ thuật đối thoại.

Mối liên hệ hai chiều rất chặt: logic học cho logic hình thức đối tượng là các lập luận thực tế cần được hình thức hóa, còn logic hình thức cho logic học tiêu chuẩn khách quan để phân biệt lập luận hợp lệ với ngụy biện có sức thuyết phục bề mặt. Ví dụ, một quảng cáo suy từ "người nổi tiếng dùng sản phẩm này" sang "sản phẩm tốt" là một ngụy biện về thẩm quyền mà logic học phê phán, và logic hình thức chỉ rõ nó không hợp lệ vì không có mô hình nào bảo đảm kết luận từ tiền đề đó.

### Triết học toán học (triet-hoc-toan-hoc)
Triết học toán học hỏi chân lý toán học đến từ đâu, chứng minh có sức mạnh gì, và các đối tượng toán học tồn tại theo nghĩa nào, qua các lập trường logicism, hình thức chủ nghĩa, chủ nghĩa trực giác và chủ nghĩa hiện thực. Logic hình thức cung cấp cho các tranh luận này toàn bộ công cụ siêu toán học: khái niệm hệ tiên đề, chứng minh hình thức, tính nhất quán, tính đầy đủ và tính bất toàn đều là kết quả của logic hình thức áp lên các lý thuyết toán học.

Ngược lại, triết học toán học quyết định logic hình thức nên xây dựng trên nền tảng nào. Chủ nghĩa trực giác của Brouwer dẫn tới logic trực giác có các định lý khác hẳn logic cổ điển, logicism của Frege và Russell dẫn tới tham vọng rút gọn số học bằng logic vị từ, còn kết quả của Gödel buộc mọi lập trường nền tảng phải điều chỉnh tham vọng của mình trước giới hạn của chứng minh hình thức.

### Triết học ngôn ngữ (triet-hoc-ngon-ngu)
Triết học ngôn ngữ nghiên cứu ý nghĩa, tham chiếu, điều kiện chân lý và quan hệ giữa ngôn ngữ với thế giới. Logic hình thức là hiện thân kỹ thuật của nhiều học thuyết trong lĩnh vực này: ngữ nghĩa mô hình của Tarski và Tarski học cho điều kiện chân lý, phân biệt ý nghĩa và chỉ vật của Frege cho hai cách một tên gọi có thể cùng chỉ một đối tượng, và học thuyết chỉ định cứng của Kripke cho cách tên riêng cố định đối tượng qua các thế giới khả thể.

Sự hợp tác của hai chủ đề thể hiện rõ nhất trong việc xử lý nhập nhằng và phạm vi. Câu tự nhiên "Mọi học sinh đều đọc một cuốn sách của một tác giả nổi tiếng" chứa nhiều cách hiểu về phạm vi lượng từ và về quan hệ giữa cuốn sách với tác giả, triết học ngôn ngữ phân tích các cách hiểu đó về mặt ý nghĩa, còn logic hình thức viết chúng thành các công thức khác nhau để suy luận chính xác trên từng cách hiểu một.

Đọc ba chủ đề liên quan cùng với logic hình thức theo vòng lặp như sau: lấy một lập luận từ logic học và triết học ngôn ngữ, hình thức hóa nó bằng công cụ của logic hình thức, rồi quay lại triết học toán học để hỏi hệ tiên đề đã dùng có nhất quán, đầy đủ và đủ mạnh cho mục đích đó hay không.
