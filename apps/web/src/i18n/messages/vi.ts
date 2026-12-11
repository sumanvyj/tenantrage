import type { Messages } from './en.ts';

// AI translation (Vietnamese), pending review by a native speaker.
export const vi: Messages = {
  meta: {
    documentTitle: 'Tenant Rage: quyền của người thuê nhà tại California',
    description:
      'Hướng dẫn miễn phí về quyền của người thuê nhà tại California, bằng năm ngôn ngữ. Trả lời vài câu hỏi để nhận kế hoạch hành động và thư gửi chủ nhà.',
    pageTitle: (page: string) => `${page} – Tenant Rage`,
    intakeTitle: (issue: string) => `Lập kế hoạch của quý vị: ${issue}`,
    planTitle: (issue: string) => `Kế hoạch hành động của quý vị: ${issue}`,
  },
  language: {
    label: 'Ngôn ngữ',
  },
  layout: {
    skipLink: 'Chuyển đến nội dung chính',
    methodologyLink: 'Cách chúng tôi nghiên cứu luật',
    disclaimer:
      'Tenant Rage cung cấp thông tin pháp lý được AI kiểm tra, không phải tư vấn pháp lý. Chúng tôi không phải luật sư của quý vị. Luật pháp có thể thay đổi, vì vậy hãy kiểm tra các nguồn chính thức hoặc hỏi chuyên viên tư vấn cho người thuê nhà.',
    disclaimerChecked: (date: string) =>
      `Các nguồn được kiểm tra vào ngày ${date}.`,
  },
  content: {
    aiChecked: (date: string) =>
      `AI đã kiểm tra ngày ${date}. Mọi trích dẫn luật trong hướng dẫn này đều được đối chiếu với nguồn chính thức. Chưa có luật sư nào xem qua. Luật pháp có thể thay đổi, vì vậy hãy đọc các nguồn được liên kết hoặc hỏi chuyên viên tư vấn cho người thuê nhà trước khi hành động.`,
    aiCheckedAndConfirmed: (checked: string, confirmed: string) =>
      `AI đã kiểm tra ngày ${checked}. Mọi trích dẫn luật trong hướng dẫn này đều được đối chiếu với nguồn chính thức, và lần kiểm tra tự động gần nhất vào ngày ${confirmed} xác nhận các trích dẫn vẫn còn đó. Chưa có luật sư nào xem qua. Luật pháp có thể thay đổi, vì vậy hãy đọc các nguồn được liên kết hoặc hỏi chuyên viên tư vấn cho người thuê nhà trước khi hành động.`,
    stale: (date: string) =>
      `Hướng dẫn này có thể đã cũ. Lần gần nhất các nguồn được kiểm tra là ngày ${date}, cách đây hơn ba tháng, và chưa có luật sư nào xem qua. Luật pháp có thể thay đổi, vì vậy hãy kiểm tra các nguồn được liên kết hoặc hỏi chuyên viên tư vấn cho người thuê nhà trước khi hành động.`,
    englishOnly: 'Hiện tại hướng dẫn này chỉ có bằng tiếng Anh.',
    unreviewed:
      'Hướng dẫn này do AI dịch và không có người kiểm tra lại. Nếu có chỗ nào chưa rõ, quý vị hãy xem bản tiếng Anh.',
  },
  places: {
    name: { CA: 'California', SF: 'San Francisco' },
    title: {
      CA: 'Quyền của người thuê nhà tại California',
      SF: 'Quyền của người thuê nhà tại San Francisco',
    },
    inCity: { SF: 'Tại San Francisco' },
    listTitle: 'Hướng dẫn theo địa phương',
    cityNote:
      'Hướng dẫn này nói về luật California. Thành phố của quý vị có thể có quy định mạnh hơn.',
    cityLink: { SF: 'Xem phiên bản cho San Francisco' },
    ask: { SF: 'Nhà của quý vị có ở San Francisco không?' },
    askText: {
      SF: 'San Francisco có quy định và nguồn trợ giúp riêng cho người thuê nhà.',
    },
  },

  jurisdiction: {
    SF: 'Luật San Francisco',
    CA: 'Luật California',
  },
  categories: {
    deposits: 'Tiền đặt cọc',
    rent: 'Tiền thuê nhà',
    repairs: 'Sửa chữa',
    'housing-services': 'Dịch vụ nhà ở',
    privacy: 'Quyền riêng tư & việc vào nhà',
    harassment: 'Quấy rối & khóa cửa không cho vào nhà',
  },
  discovery: {
    comingSoonTitle: 'Sắp ra mắt',
    comingSoon:
      'Chúng tôi đang đối chiếu các hướng dẫn đầu tiên với luật. Quý vị vui lòng quay lại sau.',
    heroLine1: 'Hiểu rõ quyền của quý vị.',
    heroLine2: 'Hãy sử dụng các quyền đó.',
    tagline: 'Chủ nhà của quý vị có luật sư. Quý vị có chúng tôi.',
    searchLabel: 'Chủ nhà của quý vị đang làm gì?',
    searchPlaceholder: 'Thử nhập: giữ tiền đặt cọc của tôi, lấy mất chỗ đậu xe',
    categoriesLabel: 'Danh mục',
    issueCount: (n: number) => `${n} vấn đề`,
    featuredTitle: 'Những quyền quý vị có thể chưa biết mình có',
    matchingTitle: (n: number) => `${n} vấn đề phù hợp`,
    allTitle: 'Tất cả vấn đề',
    empty: 'Chưa có kết quả nào phù hợp.',
    clearSearch: 'Xóa tìm kiếm',
    urgentBadge: 'Khẩn cấp',
  },
  detail: {
    back: '← Tất cả vấn đề',
    urgentTitle: 'Tìm trợ giúp ngay',
    urgentText:
      'Tình huống này có thể diễn biến rất nhanh. Nếu có người đang gặp nguy hiểm, trước hết hãy gọi trợ giúp khẩn cấp. Sau đó, hãy liên hệ với luật sư hoặc một trong các nhóm hỗ trợ bên dưới ngay hôm nay.',
    buildTitle: 'Nhận kế hoạch cho hoàn cảnh của quý vị.',
    buildText:
      'Trả lời vài câu hỏi để xem những bước nào phù hợp với quý vị, và nhận thư gửi chủ nhà khi thư có thể giúp ích.',
    buildTextNoLetter:
      'Trả lời vài câu hỏi để xem những bước nào phù hợp với quý vị.',
    buildButton: 'Lập kế hoạch',
    eligibilityTitle: 'Khi nào điều này có thể áp dụng',
    exceptionsTitle: 'Các trường hợp ngoại lệ',
    stepsTitle: 'Những việc quý vị có thể làm',
    planSteps:
      'Kế hoạch của quý vị chỉ hiển thị những bước phù hợp với câu trả lời của quý vị.',
    evidenceTitle: 'Bằng chứng cần giữ lại',
    helpTitle: 'Nơi tìm trợ giúp',
    relatedTitle: 'Hướng dẫn liên quan',
    lawTitle: 'Luật liên quan',
    checked: (date: string) => `đã kiểm tra ngày ${date}`,
    quotes: (n: number) => `Văn bản nói gì (${n} trích dẫn)`,
  },
  intake: {
    back: '← Quay lại vấn đề',
    title: 'Lập kế hoạch của quý vị.',
    privacy:
      'Câu trả lời của quý vị chỉ nằm trên thiết bị này và không bao giờ được gửi đi bất cứ đâu. Quý vị có thể xóa ở cuối trang này.',
    required: '(bắt buộc)',
    fieldRequired: 'Vui lòng trả lời câu hỏi này.',
    negativeAmount: 'Vui lòng nhập số tiền từ $0 trở lên.',
    invalidDate:
      'Vui lòng nhập ngày đầy đủ với năm có bốn chữ số, từ năm 1900 trở đi.',
    futureDate: 'Ngày này ở tương lai. Vui lòng nhập ngày sự việc đã xảy ra.',
    yes: 'Có',
    no: 'Không',
    unsure: 'Không chắc',
    choose: 'Chọn…',
    formError: 'Vui lòng trả lời các câu hỏi bắt buộc được đánh dấu ở trên.',
    submit: 'Nhận kế hoạch hành động của tôi',
  },
  plan: {
    back: '← Sửa câu trả lời',
    title: 'Kế hoạch hành động của quý vị',
    applicability: {
      'potentially-applicable': 'Quyền bảo vệ này có thể áp dụng cho quý vị',
      'exception-identified': 'Có thể có trường hợp ngoại lệ áp dụng',
      'needs-more-information': 'Chúng tôi cần thêm thông tin',
      'not-confirmed':
        'Hiện chúng tôi chưa thể xác nhận quyền bảo vệ này áp dụng cho quý vị',
      'seek-legal-help': 'Hãy tìm trợ giúp pháp lý ngay',
    },
    stepsTitle: 'Các bước tiếp theo',
    evidenceTitle: 'Bằng chứng cần thu thập',
    letterTitle: 'Lá thư của quý vị',
    letterHelp:
      'Hãy điền mọi chỗ trong [ngoặc vuông] trước khi gửi. Các chỉnh sửa của quý vị sẽ không được lưu, nên hãy sao chép lá thư trước khi rời khỏi trang.',
    letterLabel: 'Thư gửi chủ nhà',
    letterEnglishNote:
      'Lá thư viết bằng tiếng Anh vì chủ nhà, tòa án và các cơ quan chính phủ đều làm việc bằng tiếng Anh.',
    translationTitle: 'Nội dung lá thư này',
    translationNote:
      'Bản dịch này giúp quý vị hiểu lá thư. Hãy gửi bản tiếng Anh ở trên. Mọi chỉnh sửa quý vị làm ở trên sẽ không hiện ở đây.',
    copyLetter: 'Sao chép thư',
    copied: 'Đã sao chép.',
    copyLetterFailed:
      'Không thể tự động sao chép. Lá thư đã được chọn sẵn: hãy nhấn Ctrl+C (Cmd+C trên máy Mac).',
    helpTitle: 'Nơi tìm trợ giúp',
    lawTitle: 'Luật liên quan',
    copyPlan: 'Sao chép kế hoạch hành động',
    editAnswers: 'Sửa câu trả lời',
    startOver: 'Bắt đầu lại',
    planCopied: 'Đã sao chép kế hoạch hành động.',
    copyPlanFailed:
      'Không thể tự động sao chép. Hãy chọn chữ trên trang này để sao chép.',
    textHeading: (title: string) => `KẾ HOẠCH HÀNH ĐỘNG: ${title}`,
    textSteps: 'CÁC BƯỚC TIẾP THEO',
    textEvidence: 'BẰNG CHỨNG CẦN THU THẬP',
    textHelp: 'NƠI TÌM TRỢ GIÚP',
    textSources: 'NGUỒN',
    textLetter: 'LÁ THƯ',
  },
  engine: {
    urgent:
      'Nếu có người đang gặp nguy hiểm, trước hết hãy gọi trợ giúp khẩn cấp. Tình huống này cũng có thể cần trợ giúp pháp lý ngay: hãy liên hệ với một trong các nhóm hỗ trợ bên dưới càng sớm càng tốt.',
    noMatch:
      'Từ câu trả lời của quý vị, chúng tôi chưa thể chắc chắn quyền bảo vệ này có áp dụng hay không. Một chuyên viên tư vấn cho người thuê nhà có thể giúp quý vị xem xét tình huống của mình.',
    missingInfo: (labels: string[]) =>
      `Chúng tôi cần thêm thông tin để biết quyền bảo vệ này có áp dụng hay không. Vui lòng trả lời: ${labels.join('; ')}.`,
  },
  saved: {
    openPlan: 'Mở kế hoạch của tôi',
    addToCalendar: 'Thêm hạn chót vào lịch',
    unconfirmed: 'Chưa được xác nhận: hãy trả lời hết các câu hỏi để kiểm tra.',
    myCases: 'Các kế hoạch của quý vị',
    addCase: 'Lập kế hoạch khác',
    deleteCase: 'Xóa kế hoạch này',
    confirmCase:
      'Xóa kế hoạch này? Các kế hoạch khác vẫn được giữ lại. Không thể hoàn tác.',
    ask: 'Quý vị sẽ quay lại sau? Hãy lưu kế hoạch, trừ khi dùng chung thiết bị này.',
    notNow: 'Để sau',
    saved: 'Đã lưu trên thiết bị này.',
    label: 'Câu trả lời đã lưu của quý vị',
    tab: 'Câu trả lời của quý vị được giữ trong thẻ này, kể cả khi tải lại trang. Hãy lưu lại để quay lại sau, nhưng đừng lưu trên thiết bị dùng chung.',
    device:
      'Câu trả lời của quý vị đã được lưu trên thiết bị này. Bất cứ ai dùng thiết bị đều có thể mở xem. Safari có thể xóa chúng sau một tuần quý vị không truy cập.',
    blocked:
      'Trình duyệt không cho lưu câu trả lời. Chúng sẽ bị xóa khi quý vị tải lại trang.',
    keep: 'Lưu trên thiết bị này',
    delete: 'Xóa tất cả',
    confirm:
      'Xóa tất cả kế hoạch và câu trả lời của quý vị? Không thể hoàn tác.',
    deleted: 'Đã xóa. Trang này không còn câu trả lời nào của quý vị.',
    deleteFailed:
      'Trình duyệt đã chặn việc xóa. Hãy xóa dữ liệu của trang này trong phần cài đặt trình duyệt.',
  },
  reader: {
    complaintPlaceholder:
      'Hãy kể cho chúng tôi chuyện gì đã xảy ra. Ví dụ: Tôi dọn đi ngày 15 tháng 10 mà chủ nhà vẫn giữ $2,400 tiền cọc của tôi. Nhà còn bị mốc nữa.',
    ownLanguage: 'Quý vị có thể viết bằng ngôn ngữ của mình.',
    englishOnly: 'Chúng tôi chỉ đọc được ảnh chụp thư viết bằng tiếng Anh.',
    gotPapers: 'Quý vị nhận được thông báo trục xuất hoặc giấy tờ của tòa án?',
    lockedOut:
      'Quý vị bị khóa cửa không cho vào nhà, bị đe dọa, hoặc bị cắt điện, nước, gas?',
    addLetterPhoto: 'Thêm ảnh hoặc PDF của lá thư',
    readingPage: (page: number, pages: number) =>
      pages === 1 ? 'Đang đọc…' : `Đang đọc trang ${page}/${pages}…`,
    stop: 'Dừng lại',
    pdfPages: (file: string, pages: string) => `${file} (tr. ${pages})`,
    readFailed: (pages: string) =>
      `Chúng tôi không đọc được: ${pages}. Quý vị hãy thử lại với ảnh rõ hơn ở nơi đủ sáng.`,
    hardToRead: (pages: string) =>
      `Khó đọc: ${pages}. Quý vị hãy kiểm tra kỹ những gì chúng tôi tìm thấy ở đó, hoặc thử chụp gần hơn ở nơi đủ sáng.`,
    partlyRead: (pages: string) =>
      `Có phần chúng tôi không đọc được: ${pages}. Quý vị hãy thêm ảnh chụp phần này để không bỏ sót.`,
    pdfLocked: (files: string) =>
      `Tệp PDF này cần mật khẩu: ${files}. Quý vị hãy thêm ảnh chụp màn hình thay thế.`,
    tooLarge: (files: string) =>
      `Quá lớn để đọc ở đây: ${files}. Quý vị hãy thử tệp nhỏ hơn hoặc ảnh chụp màn hình.`,
    tooMany: (pages: string) =>
      `Nhiều hơn mức chúng tôi có thể đọc một lần nên chúng tôi chưa đọc: ${pages}. Quý vị hãy thêm ảnh của những trang quan trọng.`,
    notRead: (pages: string) => `Chưa đọc: ${pages}.`,
    pdfCantOpen:
      'Thiết bị này không mở được PDF ở đây. Quý vị hãy thêm ảnh hoặc ảnh chụp màn hình của lá thư.',
    deviceCantRead:
      'Thiết bị này không đọc được ảnh ở đây. Quý vị có thể tự nhập câu trả lời.',
    privacy:
      'Mọi nội dung quý vị nhập hoặc thêm vào đều không rời khỏi thiết bị này.',
    unsorted:
      'Chúng tôi chưa tìm thấy hướng dẫn phù hợp. Quý vị hãy thêm vài chi tiết nữa, hoặc chọn chủ đề bên dưới.',
    matched: (topics: string[]) => `Chủ đề phù hợp: ${topics.join(', ')}`,
    noGuide: 'Chúng tôi chưa có hướng dẫn cho vấn đề này.',
    legalAidLink: 'Tìm trợ giúp pháp lý miễn phí tại LawHelpCA',
    counselorLink:
      'Nói chuyện với chuyên viên tư vấn của Ủy ban Thuê nhà (Rent Board)',
    orSearch: 'Hoặc tìm trong tất cả vấn đề',
    photoTitle: 'Quý vị có nhận được thư từ chủ nhà không?',
    photoText:
      'Thêm ảnh hoặc PDF và chúng tôi sẽ tìm câu trả lời để quý vị kiểm tra. Các tệp chỉ ở trên thiết bị của quý vị và không bao giờ được tải lên.',
    addPhoto: 'Thêm ảnh hoặc PDF',
    noAnswersFound:
      'Chúng tôi không tìm thấy câu trả lời mới nào ở đó. Quý vị có thể tự điền ở bên dưới.',
    fromLetterTitle:
      'Chúng tôi tìm thấy thông tin này trong nội dung quý vị đã cung cấp. Thông tin có đúng không?',
    missing: 'còn thiếu',
    changeAnswer: 'Thay đổi câu trả lời',
    questionsLeft: (n: number) => `Chỉ còn ${n} câu hỏi`,
    checkTitle: 'Hãy kiểm tra từng câu trả lời chúng tôi tìm thấy',
    checkText:
      'Những thông tin này lấy từ lá thư hoặc lời kể của quý vị. Chúng tôi chỉ dùng những câu quý vị chấp nhận.',
    useThis: 'Dùng câu này',
    notRight: 'Không đúng',
    yearAssumed: (year: number) =>
      `không ghi năm; chúng tôi tạm hiểu là năm ${year}`,
    foundAnswers:
      'Chúng tôi đã tìm thấy thông tin. Quý vị hãy kiểm tra ở bên trên.',
    pasteTitle: 'Hoặc dán nội dung lá thư',
    pasteLabel: 'Nội dung lá thư',
    findAnswers: 'Tìm câu trả lời',
    copyTip:
      'Nhiều điện thoại có thể sao chép chữ từ ảnh: mở ảnh, nhấn giữ vào phần chữ, chọn Sao chép, rồi dán vào đây.',
  },
  timeline: {
    late: (n: number) => `Hạn chót của chủ nhà đã qua ${n} ngày.`,
    passed: (n: number) => `Thời hạn đã qua ${n} ngày.`,
    dueToday: 'Hôm nay là hạn chót của chủ nhà.',
    left: (n: number) => `Chủ nhà của quý vị còn ${n} ngày.`,
    today: 'Hôm nay',
    ifDueToday: 'Nếu thời hạn này áp dụng, hôm nay là hạn chót của chủ nhà.',
    ifLeft: (n: number) =>
      `Nếu thời hạn này áp dụng, chủ nhà của quý vị còn ${n} ngày.`,
  },
  log: {
    title: 'Ghi nhật ký',
    intro: 'Mỗi khi có chuyện xảy ra, hãy ghi lại:',
    fields: [
      'Ngày',
      'Giờ',
      'Chuyện gì đã xảy ra, theo lời của quý vị',
      'Ai có mặt lúc đó',
      'Bằng chứng quý vị giữ lại (ảnh, tin nhắn, thư từ)',
      'Quý vị đã kể với ai hoặc nhờ ai giúp',
    ],
    only: 'Chỉ ghi những gì quý vị nhìn thấy và nghe thấy. Đừng ghi lại những gì luật sư nói với quý vị. Người khác có thể xem nhật ký này trong một vụ kiện.',
    keep: 'Hãy cất ở nơi chỉ quý vị mở được, và giữ thêm một bản sao.',
    sheetTitle: 'Nhật ký của tôi',
    copy: 'Sao chép mẫu nhật ký trống',
    copied: 'Đã sao chép. Hãy dán vào ghi chú hoặc email gửi cho chính quý vị.',
    copyFailed:
      'Không thể tự động sao chép. Mẫu nhật ký đã được chọn sẵn: hãy nhấn Ctrl+C (Cmd+C trên máy Mac).',
    see: 'Xem mẫu nhật ký trống',
    textLabel: 'Mẫu nhật ký trống để sao chép',
  },

  rentCheck: {
    title: 'Tính mức tăng tiền thuê nhà của quý vị',
    intro:
      'Nhập các con số trong thông báo. Những gì quý vị nhập ở đây không được lưu hay gửi đi, nên sẽ mất khi quý vị rời khỏi hoặc tải lại trang này.',
    rentNow: 'Tiền thuê nhà mỗi tháng hiện nay, trước khi tăng',
    rentNowHelp:
      'Tính bằng đô la. Nhập toàn bộ tiền thuê nhà, trước khi trừ bất kỳ khoản giảm giá tạm thời nào. Không tính các khoản thu riêng, như điện nước.',
    rentAfter: 'Tiền thuê nhà mỗi tháng sau khi tăng',
    rentAfterHelp: 'Tính theo cùng một cách.',
    wasLower:
      'Trong 12 tháng trước khi tiền thuê mới bắt đầu, có lúc nào tiền thuê nhà của quý vị thấp hơn không?',
    wasLowerHelp: 'Không tính khoản giảm giá tạm thời.',
    lowestRent: 'Tiền thuê nhà mỗi tháng thấp nhất trong 12 tháng đó',
    startDate: 'Ngày tiền thuê mới bắt đầu',
    noticeDate: 'Ngày thông báo được trao tận tay quý vị hoặc gửi qua bưu điện',
    noticeDateHelp:
      'Để trống nếu quý vị không biết. Nếu thông báo đến qua bưu điện, hãy dùng ngày trên dấu bưu điện và giữ lại phong bì.',
    mailed: 'Thông báo có được gửi qua bưu điện không?',
    submit: 'Tính',
    amountError: 'Vui lòng nhập số tiền lớn hơn $0.',
    higherError: 'Số này phải cao hơn tiền thuê nhà hiện nay của quý vị.',
    lowestError: 'Số này phải thấp hơn tiền thuê nhà hiện nay của quý vị.',
    startError:
      'Công cụ này chỉ dùng cho tiền thuê bắt đầu từ ngày 1 tháng 4 năm 2024 trở đi.',
    resultsTitle: 'Các con số của quý vị',
    change: (from: string, to: string, by: string, percent: string) =>
      `Tiền thuê nhà của quý vị tăng từ ${from} lên ${to} mỗi tháng. Tức là thêm ${by}, mức tăng ${percent}.`,
    change12: (lowest: string, percent: string) =>
      `Tính từ tiền thuê nhà thấp nhất trong 12 tháng trước đó (${lowest}), mức tăng là ${percent}. Quy định về thông báo và mức trần tiền thuê nhà của California được tính theo cách này.`,
    unknown12:
      'Quy định về thông báo và mức trần tiền thuê nhà của California được tính từ tiền thuê nhà thấp nhất trong 12 tháng trước khi tiền thuê mới bắt đầu. Hãy tìm lại biên nhận tiền thuê nhà cũ hoặc hỏi chuyên viên tư vấn cho người thuê nhà.',
    noticeTitle: 'Thông báo',
    noticeRule:
      'Đối với hợp đồng thuê theo tháng và các hợp đồng định kỳ khác, Civil Code § 827 đòi hỏi thông báo bằng văn bản, được trao tận tay hoặc gửi qua bưu điện. Gọi điện, nhắn tin hoặc gửi email là không đủ. Phải thông báo ít nhất 30 ngày khi mức tăng từ 10% trở xuống, và ít nhất 90 ngày khi mức tăng trên 10%, tính cả mọi lần tăng trong 12 tháng trước khi tiền thuê mới bắt đầu.',
    minimum: {
      30: 'Tính theo cách đó, mức tăng của quý vị từ 10% trở xuống, nên mức tối thiểu đó là 30 ngày. Nếu quý vị được giảm giá tiền thuê nhà trong 12 tháng đó, có thể là 90 ngày. Hãy hỏi chuyên viên tư vấn cho người thuê nhà.',
      90: 'Tính theo cách đó, mức tăng của quý vị trên 10%, nên mức tối thiểu đó là 90 ngày. Nếu tiền thuê nhà thay đổi do việc xét lại thu nhập hoặc thành phần gia đình theo luật định (recertification), thì là 30 ngày.',
    },
    minimumUnknown:
      'Mức tối thiểu là ít nhất 30 ngày. Nếu không có lịch sử tiền thuê nhà, chúng tôi không thể biết có phải là 90 ngày hay không.',
    noticeMailed:
      'Nếu thông báo được gửi qua bưu điện thì cần thêm ngày: thêm 5 ngày nếu gửi từ trong California, hoặc thêm 10 ngày nếu gửi từ tiểu bang khác. Thư chuyển phát qua đêm thêm ít ngày hơn.',
    mailedMinimum: (days: number) => `Thêm 5 ngày thì thành ${days} ngày.`,
    noticeDays: (days: number) =>
      `Theo các ngày quý vị nhập, thông báo đến trước khi tiền thuê mới bắt đầu ${days} ngày.`,
    fewer: (days: number, minimum: number) =>
      `${days} ít hơn ${minimum}. Hãy đem thông báo đến chuyên viên tư vấn cho người thuê nhà trước khi quyết định phải làm gì.`,
    noticeLate:
      'Theo các ngày quý vị nhập, thông báo đến sau khi tiền thuê mới bắt đầu. Hãy kiểm tra lại các ngày. Nếu đúng, hãy nói chuyện với chuyên viên tư vấn cho người thuê nhà.',
    noticeOther:
      'Số ngày này không dùng cho hợp đồng thuê nhà có ngày kết thúc cố định: hãy hỏi chuyên viên tư vấn cho người thuê nhà về loại hợp đồng đó. Luật khác hoặc một thỏa thuận có thể đòi hỏi thông báo sớm hơn.',
    capTitle: 'Mức trần tiền thuê nhà của California',
    capRule:
      'Mức trần tiền thuê nhà của California (Civil Code § 1947.12) áp dụng cho nhiều chỗ ở và miễn trừ nhiều chỗ ở khác. Đối với chỗ ở thuộc diện áp dụng, trong bất kỳ 12 tháng nào, tiền thuê nhà chỉ có thể tăng tối đa 5% cộng với thay đổi chi phí sinh hoạt, không bao giờ quá 10%, và không quá hai lần tăng. Mức này được tính từ tiền thuê nhà thấp nhất trong 12 tháng trước khi tăng.',
    capYours: (percent: string) =>
      `Tính theo cách đó, mức tăng của quý vị là ${percent}.`,
    capOverTen:
      'Mức tăng của quý vị trên 10%. Hãy hỏi chuyên viên tư vấn cho người thuê nhà xem mức trần có áp dụng cho chỗ ở của quý vị không.',
    capLink:
      'Mức tăng dưới 10% vẫn có thể vượt mức trần. Bộ trưởng Tư pháp tiểu bang liệt kê mức trần cho từng quận. Hãy dùng khoảng ngày có ngày tiền thuê mới của quý vị bắt đầu:',
    capLocal:
      'Một số thành phố và quận có giới hạn riêng thấp hơn. Hãy hỏi thành phố hoặc quận của quý vị, hoặc chuyên viên tư vấn cho người thuê nhà.',
    capEnds:
      'Mức trần tiền thuê nhà của California (Civil Code § 1947.12) dự kiến chấm dứt vào ngày 1 tháng 1 năm 2030, trước khi tiền thuê mới của quý vị bắt đầu. Hãy hỏi chuyên viên tư vấn cho người thuê nhà xem giới hạn nào được áp dụng.',
    foot: 'Đây chỉ là phép tính trên các con số quý vị đã nhập. Nó không quyết định mức tăng hay thông báo có đúng luật hay không. Trước khi trả ít hơn số tiền thông báo yêu cầu, hãy nói chuyện với chuyên viên tư vấn cho người thuê nhà hoặc luật sư.',
    copy: 'Sao chép các con số này',
    city: {
      SF: {
        rentNowHelp:
          'Tính bằng đô la. Nhập tiền thuê nhà cơ bản, trước khi trừ bất kỳ khoản giảm giá tạm thời nào. Tính cả những gì quý vị thuê cùng với nhà, như chỗ đậu xe hoặc kho chứa đồ. Không tính các khoản chuyển giao chi phí (passthroughs) và các khoản thay đổi theo từng tháng.',
        ask: 'Nhà của quý vị có thuộc diện giới hạn tăng tiền thuê nhà hằng năm của San Francisco không?',
        askHelp:
          'Nhiều chỗ ở trong các tòa nhà được xây vào hoặc trước ngày 13 tháng 6 năm 1979 thuộc diện này. Hầu hết nhà riêng và căn hộ condo thì không, nếu người thuê dọn vào từ ngày 1 tháng 1 năm 1996 trở đi. Chuyên viên tư vấn của Ủy ban Thuê nhà (Rent Board) có thể cho quý vị biết: 415-252-4600.',
        yes: 'Có',
        no: 'Không, hoặc nhà không ở San Francisco',
        title: 'Giới hạn tăng tiền thuê nhà hằng năm của San Francisco',
        ifCovered:
          'Phần này chỉ dành cho chỗ ở thuộc diện giới hạn tăng tiền thuê nhà hằng năm của San Francisco. Chuyên viên tư vấn của Ủy ban Thuê nhà (Rent Board) có thể cho biết nhà của quý vị có thuộc diện này không: 415-252-4600.',
        rate: (date: string, percent: string, rent: string, amount: string) =>
          `Đối với tiền thuê bắt đầu từ ${date}, mức tăng hằng năm là ${percent}. Với tiền thuê ${rent}, tức là ${amount} mỗi tháng.`,
        over: (by: string, more: string) =>
          `Mức tăng của quý vị là ${by} mỗi tháng, nhiều hơn mức đó ${more}.`,
        above:
          'Đôi khi chủ nhà có thể tăng nhiều hơn mức hằng năm, chẳng hạn như cộng các mức tăng để dành từ những năm trước (mức tăng tích lũy, hay banked) hoặc một số chi phí được chuyển giao (passthroughs). Chúng tôi không tính các khoản đó. Chủ nhà phải cho quý vị biết bằng văn bản bao nhiêu là mức tăng hằng năm và bao nhiêu là mức tăng tích lũy. Chuyên viên tư vấn của Ủy ban Thuê nhà có thể kiểm tra giúp, và việc yêu cầu Ủy ban Thuê nhà xem xét mức tăng là miễn phí.',
        once: 'Chủ nhà phải đợi ít nhất 12 tháng sau lần tăng gần nhất của quý vị mới được dùng mức tăng hằng năm hoặc mức tăng tích lũy, và trước tiên phải có giấy phép tăng tiền thuê nhà.',
        passthrough:
          'Nếu thông báo còn cộng thêm khoản chuyển giao chi phí (passthrough), tỷ lệ phần trăm và số ngày thông báo ở đây có thể quá thấp. Hãy hỏi chuyên viên tư vấn cho người thuê nhà.',
        recent:
          'Nếu tiền thuê nhà của quý vị đã tăng trong 12 tháng đó, hãy hỏi chuyên viên tư vấn của Ủy ban Thuê nhà trước khi dựa vào con số này.',
        noRate:
          'Chúng tôi không có mức tăng hằng năm của San Francisco cho ngày đó. Ủy ban Thuê nhà có liệt kê:',
      },
    },
  },
  prompts: {
    title: 'Tiếp tục với công cụ trò chuyện AI',
    warningTitle: 'Trước khi dùng công cụ trò chuyện AI',
    urgent:
      'Quý vị nhận được thông báo trục xuất, giấy tờ của tòa án, hoặc bị khóa cửa không cho vào nhà? Đừng bắt đầu ở đây.',
    urgentLink: 'Hãy tìm trợ giúp ngay hôm nay.',
    warnings: [
      'Công cụ trò chuyện AI không phải là luật sư. Nó có thể sai ngay cả khi nghe rất chắc chắn. Hãy đối chiếu những gì nó nói với hướng dẫn này, hoặc hỏi chuyên viên tư vấn cho người thuê nhà.',
      'Khi dán nội dung vào, quý vị gửi lời của mình đến công ty AI mà quý vị chọn, và công ty đó có thể lưu lại. Đừng cho rằng cuộc trò chuyện là riêng tư, hoặc được bảo vệ như khi nói chuyện với luật sư.',
      'Đừng đưa vào tên, địa chỉ, số điện thoại, số tài khoản và bất cứ điều gì luật sư đã nói với quý vị. Hãy mô tả các lá thư bằng lời của mình thay vì dán hoặc tải chúng lên.',
      'Bản dịch của AI có thể có lỗi, nhất là với các từ pháp lý.',
    ],
    courts:
      'Tòa án California cũng đưa ra lời khuyên tương tự (bằng tiếng Anh):',
    timelineTitle: 'Sắp xếp bằng chứng của quý vị',
    timelineText:
      'Hãy sao chép câu lệnh này vào công cụ trò chuyện AI mà quý vị đang dùng. Nó sẽ hỏi quý vị chuyện gì đã xảy ra, rồi liệt kê theo ngày kèm bằng chứng quý vị có, để quý vị đưa cho chuyên viên tư vấn cho người thuê nhà xem.',
    timelineTells: [
      'Chỉ sắp xếp câu chuyện của quý vị theo thứ tự. Không trả lời câu hỏi pháp lý.',
    ],
    prepareTitle: {
      counselor: 'Chuẩn bị nói chuyện với chuyên viên tư vấn',
      'small-claims': 'Chuẩn bị cho Tòa án Khiếu nại Nhỏ (Small Claims Court)',
      'rent-board': 'Chuẩn bị nói chuyện với Ủy ban Thuê nhà (Rent Board)',
    },
    prepareText:
      'Hãy sao chép câu lệnh này vào công cụ trò chuyện AI mà quý vị đang dùng. Nó sẽ hỏi về hoàn cảnh của quý vị, rồi đưa ra bản tóm tắt ngắn, những bằng chứng cần mang theo và các câu hỏi để quý vị hỏi.',
    prepareTells: [
      'Thu thập sự việc của quý vị và chuyển các vấn đề pháp lý thành câu hỏi. Không nói quý vị có thắng hay không.',
      'Về luật, chỉ dùng hướng dẫn này và không bao giờ tự tính thời hạn.',
    ],
    tellsTitle: 'Câu lệnh này yêu cầu AI:',
    tells: [
      'Không bao giờ gợi ý giữ lại tiền thuê nhà hoặc bỏ qua một thông báo.',
      'Không hỏi tên hoặc địa chỉ của quý vị.',
      'Nếu quý vị nhắc đến việc bị trục xuất, bị khóa cửa không cho vào nhà hoặc giấy tờ của tòa án, hãy dừng lại và chỉ quý vị đến nơi trợ giúp pháp lý.',
    ],
    noInfo:
      'Các câu lệnh này không có thông tin nào của quý vị. Mọi người dùng hướng dẫn này đều nhận được câu lệnh giống nhau.',
    englishNote:
      'Các câu lệnh viết bằng tiếng Anh. Chúng yêu cầu AI trả lời bằng tiếng Việt.',
    copy: 'Sao chép câu lệnh',
    copied: 'Đã sao chép. Hãy dán vào công cụ trò chuyện AI của quý vị.',
    copyFailed:
      'Không thể tự động sao chép. Câu lệnh đã được chọn sẵn: hãy nhấn Ctrl+C (Cmd+C trên máy Mac).',
    see: 'Xem câu lệnh',
    textLabel: 'Câu lệnh để sao chép',
  },
  notFound: {
    title: 'Không tìm thấy trang',
    text: 'Chúng tôi không tìm thấy trang hoặc hướng dẫn đó.',
    link: 'Xem tất cả vấn đề',
  },
  error: {
    title: 'Đã xảy ra lỗi',
    text: 'Trang này đã ngừng hoạt động. Câu trả lời của quý vị chưa bao giờ rời khỏi thiết bị này. Hãy quay lại trang chủ để tiếp tục.',
    link: 'Về trang chủ',
  },
  feedback: {
    button: 'Gửi góp ý',
    title: 'Gửi góp ý',
    label: 'Có gì không ổn, hoặc có thể cải thiện điều gì?',
    placeholder: 'Một lỗi, điều gì khó hiểu, một trang không hoạt động…',
    privacyGitHub:
      'Thao tác này sẽ mở một báo cáo công khai trên GitHub mà ai cũng có thể đọc, và quý vị cần có tài khoản GitHub miễn phí. Đừng ghi tên, địa chỉ hoặc chi tiết về tình huống của quý vị.',
    includeInfo:
      'Kèm thông tin trang (địa chỉ, ngôn ngữ, trình duyệt) để giúp chúng tôi sửa lỗi',
    showInfo: 'Xem những gì được kèm theo',
    submit: 'Tiếp tục trên GitHub',
    privacy:
      'Chúng tôi sẽ đăng công khai nội dung này trên GitHub, nơi ai cũng có thể đọc. Quý vị không cần tài khoản. Đừng ghi tên, địa chỉ hoặc chi tiết về tình huống của quý vị.',
    send: 'Gửi',
    sending: 'Đang gửi…',
    checking: 'Đang kiểm tra…',
    thanks: 'Cảm ơn quý vị! Chúng tôi đã nhận được góp ý.',
    seeIssue: 'Xem trên GitHub',
    failed: 'Chúng tôi không gửi được. Vui lòng thử lại sau một phút.',
    tooMany:
      'Quý vị đã gửi quá nhiều tin nhắn cùng lúc. Vui lòng đợi một phút rồi thử lại.',
    useGitHub: 'Hoặc tự đăng lên GitHub (cần tài khoản GitHub)',
    close: 'Đóng',
  },
};
