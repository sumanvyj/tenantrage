import type { Phrases } from './index.ts';

// Vietnamese, with accents. Accents change the word ("gián" is a roach, "gian"
// is in "thời gian", time), so they are kept when the sentence has any.
//
// - `vi` is also matched, without its accents, against sentences typed with no
//   accents at all. So everything in it must be safe that way too.
// - `viAccented` is for short words that are only safe with their accents.
// - `viPlain` is their safer spelling for sentences with none.

const p = String.raw;

export const vi: Phrases = {
  'eviction-notice': [
    p`lấy nhà lại|(phải|bắt|kêu|bảo|đòi) (.{0,14} )?(giao|trả|đưa) (lại )?chìa`,
    p`biến (khỏi|đi)|cuốn gói|thu xếp đi|dọn hết|bắt dọn|đòi dọn`,
    p`trục xuất|eviction|evict`,
    p`(phải|bắt|kêu|bảo|yêu cầu|ép|đòi|nói|biểu|buộc|muốn|kiu|ra lệnh|cần|hối) (.{0,25} )?(dọn|rời|ra khỏi|đi khỏi|chuyển đi|chuyển ra|trả nhà|trả phòng|trả lại nhà|trả lại phòng|đi chỗ khác|cút|ra đi|đi gấp|đi liền|ra ngoài ở)(?! (dẹp|đồ ăn|vệ sinh|sạch|rửa))`,
    p`dọn (gấp|liền|ngay|lẹ)|(phải|kêu tôi|bắt tôi) đi`,
    p`(dọn|rời|ra khỏi nhà|trả nhà|trả phòng|cút) (.{0,12} )?(trước (ngày|thứ|cuối|tháng|khi hết)|cuối tháng|hết tháng|cuối tuần|thứ (hai|ba|tư|năm|sáu|bảy)|chủ nhật|ngày mai|hôm nay|tuần (sau|này|tới)|tháng (sau|này|tới))`,
    p`(trước|cuối tháng|hết tháng|cuối tuần|thứ (hai|ba|tư|năm|sáu|bảy)|chủ nhật|ngày mai|mai|hôm nay|tuần (sau|này|tới)|tháng (sau|này|tới)) .{0,15}(phải )(dọn|đi|ra|rời|trả)`,
    p`lấy lại (cái )?(nhà|căn|phòng|chỗ)|đòi (lại )?nhà`,
    p`(thông báo|giấy|thư|tờ) .{0,25}(dọn|đuổi|tòa|luật sư|cảnh sát|rời|trả nhà|hầu tòa|chấm dứt|[0-9]+ ngày|ba ngày|đi)`,
    p`(nhận|dán|gửi|đưa|nhét|để|bỏ|kẹp|thấy|phát) (được )?.{0,12}(thông báo|giấy tờ|tờ giấy|giấy báo|miếng giấy|giấy|notice)(?! .{0,10}(tăng|trả tiền nhà))`,
    p`([0-9]+|ba|năm|mười|ba mươi|sáu mươi|chín mươi|hai|một) (ngày|tuần|tháng) (.{0,12} )?(dọn|rời|phải|để|nữa|đi|ra|tìm)`,
    p`(thông báo|giấy|báo|hạn|trong|cho|có|đúng|notice) (.{0,8} )?([0-9]+|ba|năm|mười|ba mươi|sáu mươi|chín mươi) ngày`,
    p`tòa án|toà án|hầu tòa|ra toà|(ra|gọi|giấy|trát|từ|của|hầu|lệnh) tòa(?! nhà)|trát tòa|triệu tập|phiên (xử|tòa)|thẩm phán|đơn kiện|bị kiện|kiện (tôi|em|mình|tui|ra|cháu|gia đình|nhà|ba|má|mẹ)|luật sư|sheriff|summons|cảnh sát trưởng|lệnh (của )?tòa|unlawful detainer`,
    p`trả tiền (nhà )?hoặc|không (trả|đóng) .{0,15}(thì|là) .{0,10}(dọn|đi|ra|cút)`,
    p`(không|ko|k|hông|hổng|chưa|khỏi) (.{0,8} )?(gia hạn|ký tiếp|ký lại|renew|cho thuê (nữa|tiếp)|cho (tôi|em|mình|gia đình|tui|ở|thuê).{0,10}(nữa|tiếp))`,
    p`chấm dứt|hết (hợp đồng|hạn)|(cắt|hủy) hợp đồng|hợp đồng .{0,8}hết`,
    p`bán (nhà|căn|tòa|building)|chủ mới|chủ nhà mới (mua|đuổi|muốn|nói|bảo|kêu)|sửa lại (nhà|căn|toàn)|sửa sang|đập (nhà|đi xây)`,
    p`ra đường|vô gia cư|không (có|còn|biết) (.{0,8} )?(chỗ|nơi|đâu) (ở|nào)|(ở|đi) đâu|mất nhà|không nơi`,
    p`(thiếu|nợ|trễ) tiền (nhà|thuê)|không (có tiền|trả nổi|đóng) .{0,8}(nhà|thuê)`,
    p`(không|ko|hết) (cho|được|muốn) (.{0,10} )?ở (đây|nữa|tiếp|lại)`,
  ],
  'lockout-or-threats': [
    p`lôi (tôi|tui|em) ra|đổ hết đồ`,
    p`(tháo|gỡ) (luôn )?cửa|(thẻ|mã) .{0,24}(hủy|khóa|không)|kéo (tôi|tui|em) ra|(bị|đem) (quăng|vứt|liệng|ném)`,
    p`(đổi|thay|gắn|tra) .{0,6}(ổ khóa|ổ khoá|khóa|khoá|chìa)|ổ kh(óa|oá)|kh(óa|oá) (cửa|ngoài|trái|nhà|cổng|mới|lại|tôi|em)|bị kh(óa|oá)|nhốt|lockout`,
    p`chìa (kh(óa|oá) )?.{0,14}(không|ko|hết|hổng)|(mã|code) .{0,12}(không|đổi|hết)`,
    p`(không|ko|hổng|hông|k|chẳng|đâu) (chịu )?(cho|được|thể|để) (.{0,16} )?(vào|vô|về|lên)( nhà| cửa| phòng| trong)?(?! (làm|học))`,
    p`(vào|vô|về|mở) (nhà |cửa |phòng )*(không|ko|hổng) (được|nổi|ra)|không (vào|vô|mở) (.{0,6} )?được`,
    p`chặn (cửa|đường|lối|không|tôi)|(đứng|ngủ|ở|kẹt|nằm) ngoài|ngoài (đường|vỉa hè)|ngủ (trong|ngoài) xe`,
    p`(cúp|ngắt|tắt|kh(óa|oá)|cắt|ngưng|rút|ngừng) (.{0,10} )?(điện|nước|ga|gas|cầu dao|internet|wifi|đèn)`,
    p`(điện|nước|gas|ga) (.{0,8} )?(bị cắt|bị cúp|bị tắt|bị ngắt|bị khóa|cúp)|mất (điện|nước)`,
    p`(không|hết|ko|hổng|chẳng) (có |còn )?(điện|nước|gas|ga|đèn)(?! nóng)|cầu dao|tối (om|thui|hù)|đèn cầy|thắp nến|van nước|đồng hồ điện`,
    p`(vứt|quăng|ném|liệng|lấy|mang|khuân|đem|bỏ|tống|dọn|dục|vất) (.{0,10} )?(đồ|đồ đạc|quần áo|giường|tài sản|hành lý|nệm)(?! ăn)`,
    p`(đồ|đồ đạc|quần áo|hành lý) (.{0,15} )?(ngoài|ra đường|thùng rác|rác|hành lang|vỉa hè|sân|mất|biến)|bao rác`,
    p`đe (dọa|doạ)|hăm (dọa|doạ)|(dọa|doạ) (đánh|giết|gọi|báo|đuổi|tôi|tui|em|sẽ|cho|nếu)`,
    p`di trú|\bice\b|công an|cảnh sát|báo (cảnh sát|di trú|ice)|gọi ice|immigration|trục xuất về|không có giấy tờ|đạp cửa|phá cửa|tháo cửa|gỡ cửa|(tháo|gỡ|lấy) (cái )?cánh cửa|coi chừng|biết tay|hậu quả|hành hung|cầm dao`,
  ],
  'sf-landlord-harassment': [
    p`trả lại tiền thuê`,
    p`quấy rối|quấy rầy|quấy nhiễu|làm phiền|sỉ nhục|xúc phạm|theo dõi|làm khó|gây áp lực|gây khó|ép (tôi|em|mình|tui|buộc|uổng)|(gõ|đập) cửa|(gọi|nhắn) .{0,15}(hoài|liên tục|suốt|cả ngày|nửa đêm|mỗi ngày|hằng ngày)|chửi (bới|mắng|tôi|em|mình|tục|thề)|la (mắng|hét|lối|tôi|em)|harass`,
    p`(không|ko|từ chối|chẳng) (chịu )?(nhận|lấy) (tiền|séc|check|chi phiếu|ngân phiếu)|trả lại (séc|check|chi phiếu)|số an sinh|quốc tịch|giấy tờ (di trú|tùy thân)`,
  ],
  'sf-buyout-offer': [
    p`[0-9]+ (ngàn|nghìn|k|đô) (.{0,10} )?(nếu|ký|để)|ký nhận tiền`,
    p`buy ?out|cash for keys|đổi ý|rút lại|tiền (đền bù|bồi thường|dọn)`,
    p`(lỡ )?ký (.{0,20} )?(thỏa thuận|giấy|hợp đồng|đồng ý) (.{0,20} )?(dọn|đi|tiền|hủy|hối|rời)`,
  ],
  retaliation: [
    p`tìm cách cho (tôi|em)`,
    p`ký đơn|thắc mắc|kêu ca|lên tiếng`,
    p`trả (đũa|thù)|trù dập|retaliat|bị trù|trừng phạt|vì dám|lắm chuyện|nhiều chuyện`,
    p`(khiếu nại|phàn nàn|gọi thành phố|báo thành phố|than phiền|gọi thanh tra|báo cáo) (.{0,40} )?(là|thì|xong|liền|rồi|ngay|hôm sau|bữa sau|tuần sau|giờ|bây giờ)|hội (người )?thuê|hội tenant|nghiệp đoàn`,
  ],
  discrimination: [
    p`(đông|nhiều) (con|trẻ)|không nhận gia đình`,
    p`phân biệt|kỳ thị|kì thị|chủng tộc|section 8|voucher|housing voucher|phiếu (nhà|thuê|trợ cấp|hỗ trợ|housing)|khuyết tật|xe lăn|tàn tật|chó (phục vụ|hỗ trợ|dẫn)|động vật hỗ trợ|tay vịn`,
    p`(không|ko|từ chối|hổng) (chịu |muốn |có )?(cho|nhận) (.{0,20} )?(thuê|mướn|con nít|trẻ em|em bé)`,
    p`(có|vì|tại|do) (.{0,12} )?(con nhỏ|em bé|con nít|bầu|thai|người (việt|á|châu á|da đen|nhập cư|mễ)|giọng|tiếng anh|màu da|đồng tính)|mang thai|da màu`,
  ],
  'repairs-not-made': [
    p`sửa (chữa|giùm|cho|nhà|chữa|dùm|lại|ống|bếp|bồn|cái)|(không|ko|chưa|hổng|chẳng|kêu|gọi|nhờ) (.{0,14} )?sửa|bị (hư|hỏng|bể|vỡ|rò|dột|nghẹt|tắc|nứt|gãy|rỉ)|rò rỉ|rỉ nước|thấm dột|nước (chảy|nhỏ|rỉ|rò|tràn|dột)|bồn cầu|cầu tiêu|toilet|vòi nước|ống nước|nước nóng|tủ lạnh|trần nhà|cửa sổ|ổ điện|dây điện|báo khói|bếp (gas|ga|điện|hư)|bồn rửa|(chẳng|không|ko) (ai|thấy ai) (tới|đến|qua|sửa)`,
  ],
  'sf-no-heat': [
    p`chỉnh nhiệt|nhiệt độ|ôm (bình|chăn|mền)`,
    p`hơi ấm|run (cầm|lập|vì)`,
    p`máy sưởi|lò sưởi|hệ thống sưởi|không (có )?(.{0,8} )?sưởi|heater|heat|sưởi ấm`,
    p`(nhà|phòng|căn hộ|ban đêm|đêm|tối|trong|ở đây|ngủ) (.{0,14} )?lạnh (quá|cóng|run|teo|ngắt|lắm|buốt|như)|lạnh (.{0,15} )?(trong nhà|trong phòng|ngủ|không ngủ|căn hộ)|mặc áo (ấm|khoác) .{0,10}ngủ`,
  ],
  mold: [
    p`ngấm|chấm (lông|trắng|đen)|lông trắng`,
    p`mảng (đen|mốc)|đen (trên|quanh|ở) (tường|trần|cửa)|mui am`,
    p`nấm mốc|nấm đen|ẩm (mốc|ướt|thấp)|bị mốc|mốc (đen|xanh|meo|đầy|trên|trong|khắp|quanh|meo)|meo mốc|đốm đen|vết đen|thấm nước|mùi (ẩm|mốc)|tường (.{0,8} )?(ướt|ẩm|đen)|mold`,
  ],
  pests: [
    p`con (gián|chuột|rệp|mối)|gián (bò|đầy|nhiều|trong|khắp)|(có|bị|nhiều|đầy|thấy|toàn|mấy|ổ) (.{0,6} )?(chuột|gián|rệp|bọ|mối|kiến)|(nhà|bếp|phòng|tủ) .{0,10}(chuột|(?<!(thoi|khong) )gián|rệp)|bọ chét|côn trùng|sâu bọ|phân chuột|rệp giường|diệt (côn|chuột|gián)`,
  ],
  'entry-without-notice': [
    p`(không|ko|chẳng|hổng|chưa) (thèm |hề |bao giờ |có )?(báo|xin phép|gõ cửa|hỏi|thông báo|nói) (.{0,20} )?(vào|vô|mở cửa|tới|xông)`,
    p`(?<!(cho|được|mã) .{0,14})(vào|vô) (nhà|phòng|căn hộ|bếp) (tôi|em|mình|tui|tụi|chúng|khi|lúc|hoài|của)`,
    p`riêng tư|privacy|(dùng|xài|có|lấy|bằng) chìa (khóa )?(.{0,8})|lục (đồ|lọi|soát)|camera|(dẫn|đưa|dắt) (.{0,8} )?(khách|người)|xem nhà|coi nhà|24 (giờ|tiếng)|(vào|vô|mở) (.{0,30} )?(lúc|khi|đang) (.{0,10} )?(tắm|ngủ|không có nhà|vắng nhà|đi làm)|(lúc|khi|đang) (.{0,10} )?(tắm|ngủ|không có nhà|vắng nhà|đi làm) (.{0,20} )?(vào|vô|mở cửa)`,
  ],
  'decreased-housing-services': [
    p`(đậu|đỗ) xe|(chỗ|cho) để xe|gara|garage|nhà xe|bãi xe|chỗ xe|phòng giặt|máy giặt|giặt (đồ|ủi|quần)|máy sấy|nhà kho|kho (chứa|đồ|để)|thang máy|sân (sau|trước|thượng|chơi)|vườn|phòng (gym|tập)|hồ bơi|tầng hầm|internet|wifi|truyền hình|parking|laundry`,
  ],
  'deposit-not-returned': [
    p`(khoản|số) tiền (lúc|hồi|ban)|chưa có séc|trả chìa khóa`,
    p`tiền (giữ nhà|bảo đảm|giữ chỗ|giữ phòng|đảm bảo)|giữ (nguyên )?[0-9 ]+(đô|ngàn)`,
    p`tiền cọc|đặt cọc|(giữ|trả|mất|lấy|hoàn|đòi|số|ăn|quỵt) (.{0,8} )?cọc|thế chân|deposit|hoàn (lại )?tiền|trả lại tiền`,
  ],
  'deposit-interest-unpaid': [
    p`tiền (chủ )?giữ giùm`,
    p`tiền lãi|lãi (suất|cọc)|(trả|có|tiền) (.{0,10} )?lãi`,
  ],
  'deposit-nonrefundable': [
    p`khoản (ấy|đó|này) (.{0,12} )?không trả|tuyệt đối không trả`,
    p`vĩnh viễn|mất thật|mất luôn|không trả lại`,
    p`không (được |có )?(hoàn|trả) lại|không hoàn|không lấy lại (được)?|mất luôn|non ?refund|không được trả`,
  ],
  'deposit-unfair-deductions': [
    p`khoản trừ|ảnh (ngày|lúc) nhận`,
    p`bảng trừ|hóa đơn`,
    p`khấu trừ|trừ (tiền|cọc|hết|vào)|hao mòn|(tính|đòi|bắt|trừ|lấy) (.{0,20} )?(sơn|thảm|dọn dẹp|vệ sinh)|(sơn|thảm|dọn dẹp|vệ sinh) (.{0,20} )?(tiền|trừ|phí|tính|đô)|hồi (mới )?dọn vào`,
  ],
  'deposit-pre-move-out-inspection': [
    p`có mặt lúc|tự kiểm`,
    p`(xem|coi|đi một vòng) (.{0,10} )?trước|đi coi cùng|giao chìa|giao nhà`,
    p`trước khi (.{0,8} )?(dọn|trả|đi|rời|chuyển|ra)|(sắp|chuẩn bị|định|muốn|tính) (dọn|chuyển|trả nhà|rời)|kiểm tra (.{0,15} )?(dọn|trước|nhà|phòng|căn)|(giữ|lấy lại|bảo vệ|khỏi mất) (.{0,8} )?cọc`,
  ],
  'deposit-too-high': [
    p`tiền bảo đảm (.{0,6} )?[0-9]`,
    p`cọc (.{0,18} )?(cao|nhiều|quá|tháng|gấp|mắc|[0-9]{4})|(hai|ba|bốn|2|3|4|mấy) tháng (.{0,14} )?(cọc|tiền)`,
  ],
  'move-in-fees': [
    p`tiền (kiểm tra|xem xét|xét)`,
    p`phí (.{0,8} )?(dọn|chuyển|vào|nộp|xét|đơn|hồ sơ|thú|vệ sinh|xin|làm|kiểm|hành chính|nhận)|(tiền|phí|lệ phí) (.{0,10} )?(đơn|hồ sơ|tín dụng|credit|xét duyệt|con mèo|con chó|thú cưng|application)|kiểm tra (tín dụng|credit)|check credit|application|lệ phí`,
  ],
  'rent-increase': [
    p`mức tăng|mức mới|[0-9]{3,4} lên [0-9]{3,4}|tăng [0-9]+|(phần trăm|percent)`,
    p`(tăng|lên|nâng) (.{0,12} )?(tiền (nhà|thuê|phòng|mướn)|giá (nhà|thuê)?|rent)|(tiền nhà|tiền thuê|giá thuê|tiền phòng|tiền mướn|rent|giá nhà) (.{0,18} )?(tăng|lên|cao|mắc|đắt|thêm|gấp)|phí trễ|trễ hạn|rent control|kiểm soát tiền|tăng (.{0,6} )?([0-9]+|quá|gấp)`,
  ],
  'rent-increase-notice': [
    p`(gọi điện|nhắn|text) (.{0,40} )?(phần trăm|tăng)`,
    p`đổi giá|thêm [0-9]+`,
    p`(nhắn tin|tin nhắn|text|email|nói miệng|miệng|điện thoại|gọi|thông báo|báo trước|tháng sau|giấy tờ|văn bản|zalo|notice) (.{0,30} )?(tăng|lên) |(tăng|lên) (.{0,40} )?(nhắn tin|tin nhắn|text|email|miệng|báo trước|thông báo|tháng sau|tuần sau|văn bản|điện thoại|notice|zalo)`,
  ],
  'ca-rent-cap': [p`mới xây|xây năm|tăng bao nhiêu`],
  'sf-rental-fee-disclosures': [
    p`phí (.{0,6} )?(ẩn|phụ|thêm|rác|dịch vụ|hàng tháng|hằng tháng|khác|lặt vặt|bắt buộc|tiện ích|phụ thu)|quảng cáo|tin đăng|đăng (giá|tin|trên|là)|trên mạng|phụ phí|zillow|craigslist|listing`,
  ],
};

export const viAccented: Phrases = {
  'eviction-notice': [
    p`đuổi`,
    p`(con|cháu|em|anh|chị|mẹ|bố|ba|má|người thân|gia đình|bà con|người nhà) .{0,8}(chủ nhà|ổng|bả|ông ấy|bà ấy|ông|bà|chủ|họ|nó) .{0,20}(ở|dọn vào|về ở|cần)|(cho|để) (con|cháu|em|gia đình|người nhà|người thân|mẹ|bố|ba má) .{0,14}(vào ở|dọn vào|về ở|ở)`,
  ],
  'lockout-or-threats': [
    p`hăm|dọa|doạ|đánh|giết|chém|súng|sợ (quá|lắm|bị|họ|ổng|bả|ông)|xô`,
  ],
  'sf-landlord-harassment': [p`chửi|mắng|hét|rình`],
  'sf-buyout-offer': [
    p`(trả|cho|đưa|đề nghị|hứa|bồi thường|đền bù|đền|hỗ trợ|dúi) (.{0,20} )?(tiền|đô|đồng|ngàn|nghìn|[0-9]{3,}|k) (.{0,20} )?(dọn|đi|rời|ra|trả nhà|chuyển)`,
    p`(dọn|rời|ra|chuyển) (.{0,20} )?(cho|đưa|trả|được|lấy) (.{0,12} )?(tiền|đô|ngàn|nghìn|[0-9]{3,})`,
  ],
  retaliation: [
    p`(vì|tại|do|từ khi|từ lúc|sau khi|từ hồi|hồi|mới|từ ngày) (.{0,12} )?(than|than phiền|phàn nàn|khiếu nại|báo|kêu|gọi|yêu cầu|đòi|tố|nhờ)`,
  ],
  'repairs-not-made': [p`hư|hỏng|bể|vỡ|rò|dột|chảy|nghẹt|nứt|sập|mục|gãy|tắc`],
  'sf-no-heat': [p`sưởi|rét|cóng`],
  mold: [p`mốc|ẩm`],
  pests: [p`gián(?! (đoạn|tiếp))|chuột|rệp|muỗi|bị cắn`],
  'entry-without-notice': [
    p`(tự (ý|tiện|động|nhiên)?|xông|bước|lẻn|cứ|hay|đột nhiên|bất ngờ|lén|tự) ?(đi )?(vào|vô|mở cửa|mở khóa)(?! (làm|học))`,
    p`(vào|vô|tới|đến|qua|ghé|mở|xông|lên) (.{0,30} )?(không|ko|chẳng|hổng|khỏi|đâu) (thèm |hề |bao giờ |có )?(báo|xin|gõ|hỏi|gọi|thông báo|cho (tôi )?biết)`,
  ],
  'deposit-not-returned': [p`cọc`],
  'deposit-interest-unpaid': [p`lãi|tiền lời`],
  'ca-rent-cap': [
    p`giới hạn|tối đa|mức trần|ab ?1482|không (có|thuộc|được|nằm) (.{0,12} )?(rent control|kiểm soát)|(chung cư|tòa nhà|building) mới|condo|được (phép )?tăng|bao nhiêu (phần trăm)|(đúng luật|hợp pháp|trái luật)`,
  ],
};

export const viPlain: Phrases = {
  'eviction-notice': [
    p`(bi|muon|doa|doi|de|noi|chu nha|se|dang) duoi|duoi (toi|tui|nha|di|ra|khoi|em|minh|gia dinh|ca nha|ba me|ma|con|co|hai|chung)`,
    p`toa an|(ra|hau|trat|giay|tu) toa`,
  ],
  'lockout-or-threats': [
    p`danh (toi|em|tui|con|dap|minh)|giet|chem|so qua|rat so|so lam|cam (dao|sung)`,
  ],
  'repairs-not-made': [
    p`hu (roi|hoai|ca|may|het|lau)|hong (roi|lau|may)|khong sua`,
  ],
  mold: [p`(cung|phong|tuong|nha) am|am (qua|lam)|uot tuong|tuong uot`],
  pests: [p`gian con`, p`chuot|rep giuong|(thay|con|diet) gian`],
};
