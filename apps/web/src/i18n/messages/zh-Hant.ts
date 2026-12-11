import type { Messages } from './en.ts';

// AI translation (Traditional Chinese), pending review by a native speaker.
export const zhHant: Messages = {
  meta: {
    documentTitle: 'Tenant Rage：加州租客權益',
    description:
      '免費的加州租客權益指南，提供五種語言。回答幾個問題，就可以取得行動計劃和寫給房東的信。',
    pageTitle: (page: string) => `${page} – Tenant Rage`,
    intakeTitle: (issue: string) => `制定您的計劃：${issue}`,
    planTitle: (issue: string) => `您的行動計劃：${issue}`,
  },
  language: {
    label: '語言',
  },
  layout: {
    skipLink: '跳到主要內容',
    methodologyLink: '我們如何研究法律',
    disclaimer:
      'Tenant Rage 提供經 AI 核對的法律資訊，並非法律意見。我們不是您的律師。法律會改變，請查閱官方資料來源或向租客輔導員查詢。',
    disclaimerChecked: (date: string) => `資料來源已於 ${date} 核對。`,
  },
  content: {
    aiChecked: (date: string) =>
      `已於 ${date} 經 AI 核對。本指南每段法律引文都已與官方資料來源比對，但未經律師審閱。法律會改變，採取行動前請閱讀所附的資料來源或向租客輔導員查詢。`,
    aiCheckedAndConfirmed: (checked: string, confirmed: string) =>
      `已於 ${checked} 經 AI 核對。本指南每段法律引文都已與官方資料來源比對，系統最近一次於 ${confirmed} 自動核對，確認引文仍在原處。本指南未經律師審閱。法律會改變，採取行動前請閱讀所附的資料來源或向租客輔導員查詢。`,
    stale: (date: string) =>
      `本指南可能已經過時。資料來源最後一次核對是在 ${date}（已超過三個月），而且未經律師審閱。法律會改變，採取行動前請查閱所附的資料來源或向租客輔導員查詢。`,
    englishOnly: '本指南目前只有英文版本。',
    unreviewed:
      '本指南由 AI 翻譯，未經人手審閱。如有任何不清楚的地方，請查看英文原文。',
  },
  places: {
    name: { CA: '加州', SF: '三藩市' },
    title: { CA: '加州租客權益', SF: '三藩市租客權益' },
    inCity: { SF: '在三藩市' },
    listTitle: '按地區查看指南',
    cityNote: '本指南說明加州法律。您所在的城市可能有更強的規定。',
    cityLink: { SF: '查看三藩市版本' },
    ask: { SF: '您的住所在三藩市嗎？' },
    askText: { SF: '三藩市有自己的租客規定和協助資源。' },
  },

  jurisdiction: {
    SF: '三藩市法律',
    CA: '加州法律',
  },
  categories: {
    deposits: '押金',
    rent: '租金',
    repairs: '維修',
    'housing-services': '住房服務',
    privacy: '私隱與進入住所',
    harassment: '騷擾與被鎖在門外',
  },
  discovery: {
    comingSoonTitle: '即將推出',
    comingSoon: '我們正在根據法律核對首批指南，請稍後再來查看。',
    heroLine1: '認識您的權利。',
    heroLine2: '讓權利發揮作用。',
    tagline: '您的房東有律師。您有我們。',
    searchLabel: '您的房東在做什麼？',
    searchPlaceholder: '試試搜尋：扣留了我的押金、取消了停車位',
    categoriesLabel: '類別',
    issueCount: (n: number) => `${n} 個問題`,
    featuredTitle: '您可能不知道自己擁有的權利',
    matchingTitle: (n: number) => `${n} 個相符的問題`,
    allTitle: '所有問題',
    empty: '目前沒有相符的結果。',
    clearSearch: '清除搜尋',
    urgentBadge: '緊急',
  },
  detail: {
    back: '← 所有問題',
    urgentTitle: '立即求助',
    urgentText:
      '這類情況可能發展得很快。如果有人身處危險，請先尋求緊急救助。然後，請今天就聯絡律師或以下其中一個協助機構。',
    buildTitle: '取得適合您情況的計劃。',
    buildText:
      '回答幾個問題，看看哪些步驟適合您；如果寫信會有幫助，我們也會為您準備一封寫給房東的信。',
    buildTextNoLetter: '回答幾個問題，看看哪些步驟適合您。',
    buildButton: '制定您的計劃',
    eligibilityTitle: '何時可能適用',
    exceptionsTitle: '例外情況',
    stepsTitle: '您可以怎樣做',
    planSteps: '您的計劃只會顯示符合您答案的步驟。',
    evidenceTitle: '需要保留的證據',
    helpTitle: '在哪裡尋求協助',
    relatedTitle: '相關指南',
    lawTitle: '相關法律',
    checked: (date: string) => `已於 ${date} 核對`,
    quotes: (n: number) => `原文內容（${n} 段引文）`,
  },
  intake: {
    back: '← 返回此問題',
    title: '制定您的計劃。',
    privacy:
      '您的答案只會保留在這部裝置上，絕不會傳送到任何地方。您可以在本頁底部刪除答案。',
    required: '（必填）',
    fieldRequired: '請回答這個問題。',
    negativeAmount: '請輸入 $0 或以上的金額。',
    invalidDate: '請輸入完整日期，年份為四位數，且不早於 1900 年。',
    futureDate: '這個日期在未來。請輸入事情發生的日期。',
    yes: '是',
    no: '否',
    unsure: '不確定',
    choose: '請選擇…',
    formError: '請回答上方標示為必填的問題。',
    submit: '取得我的行動計劃',
  },
  plan: {
    back: '← 修改答案',
    title: '您的行動計劃',
    applicability: {
      'potentially-applicable': '此保障可能適用於您',
      'exception-identified': '可能有例外情況適用',
      'needs-more-information': '我們需要更多資料',
      'not-confirmed': '我們目前無法確認此保障適用於您',
      'seek-legal-help': '立即尋求法律協助',
    },
    stepsTitle: '下一步',
    evidenceTitle: '需要收集的證據',
    letterTitle: '您的信件',
    letterHelp:
      '寄出前，請填妥所有 [方括號] 內的內容。您的修改不會被儲存，離開前請先複製這封信。',
    letterLabel: '寫給房東的信',
    letterEnglishNote:
      '這封信是英文的，因為房東、法院和政府部門都以英文處理事務。',
    translationTitle: '這封信的內容',
    translationNote:
      '此翻譯幫助您明白信件內容。請寄出上方的英文版本。您在上方所作的修改不會顯示在這裡。',
    copyLetter: '複製信件',
    copied: '已複製。',
    copyLetterFailed:
      '無法自動複製。信件已被選取：請按 Ctrl+C（Mac 請按 Cmd+C）。',
    helpTitle: '在哪裡尋求協助',
    lawTitle: '相關法律',
    copyPlan: '複製行動計劃',
    editAnswers: '修改答案',
    startOver: '重新開始',
    planCopied: '行動計劃已複製。',
    copyPlanFailed: '無法自動複製。請選取此頁面上的文字來複製。',
    textHeading: (title: string) => `行動計劃：${title}`,
    textSteps: '下一步',
    textEvidence: '需要收集的證據',
    textHelp: '在哪裡尋求協助',
    textSources: '資料來源',
    textLetter: '信件',
  },
  engine: {
    urgent:
      '如果有人身處危險，請先尋求緊急救助。這種情況也可能需要立即尋求法律協助：請盡快聯絡以下其中一個協助機構。',
    noMatch:
      '根據您的答案，我們無法確定此保障是否適用於您。租客輔導員可以幫助您了解您的情況。',
    missingInfo: (labels: string[]) =>
      `我們需要更多資料，才能判斷此保障是否適用。請回答：${labels.join('；')}。`,
  },
  saved: {
    openPlan: '開啟我的計劃',
    addToCalendar: '將期限加入行事曆',
    unconfirmed: '尚未確認：請完成您的答案以便核對。',
    myCases: '您的計劃',
    addCase: '開始另一個計劃',
    deleteCase: '刪除這個計劃',
    confirmCase: '要刪除這個計劃嗎？您的其他計劃會保留。此操作無法復原。',
    ask: '之後還會回來嗎？請儲存您的計劃，除非您與他人共用這部裝置。',
    notNow: '暫時不要',
    saved: '已儲存在這部裝置上。',
    label: '您儲存的答案',
    tab: '即使重新整理頁面，您的答案仍會保留在這個分頁中。如要日後再回來查看，請儲存答案，但請勿儲存在與他人共用的裝置上。',
    device:
      '您的答案已儲存在這部裝置上。任何使用這部裝置的人都能開啟。如果一週沒有造訪，Safari 可能會刪除答案。',
    blocked: '您的瀏覽器無法儲存答案。重新整理頁面就會清除答案。',
    keep: '儲存在這部裝置上',
    delete: '全部刪除',
    confirm: '要刪除您的所有計劃和答案嗎？此操作無法復原。',
    deleted: '已刪除。本網站沒有保留您的任何答案。',
    deleteFailed: '您的瀏覽器阻止了刪除。請在瀏覽器設定中清除本網站的資料。',
  },
  reader: {
    complaintPlaceholder:
      '請告訴我們發生了什麼事，例如：我在10月15日搬走，房東還沒退還我的$2,400押金。屋裡還有發霉。',
    ownLanguage: '您可以用自己的語言書寫。',
    englishOnly: '我們只能讀取英文信件的照片。',
    gotPapers: '收到迫遷通知或法庭文件？',
    lockedOut: '被鎖在門外、受到威脅，或被切斷水電煤氣？',
    addLetterPhoto: '加入信件的照片或 PDF',
    readingPage: (page: number, pages: number) =>
      pages === 1 ? '讀取中…' : `正在讀取第 ${page} 頁，共 ${pages} 頁…`,
    stop: '停止',
    pdfPages: (file: string, pages: string) => `${file}（第 ${pages} 頁）`,
    readFailed: (pages: string) =>
      `我們無法讀取：${pages}。請在光線充足的地方重拍一張較清晰的照片再試。`,
    hardToRead: (pages: string) =>
      `不易讀取：${pages}。請仔細核對我們從中找到的資料，或在光線充足的地方靠近一點重拍。`,
    partlyRead: (pages: string) =>
      `有部分內容無法讀取：${pages}。請加入該頁的照片，以免遺漏。`,
    pdfLocked: (files: string) =>
      `這個 PDF 需要密碼：${files}。請改為加入螢幕截圖。`,
    tooLarge: (files: string) =>
      `檔案太大，無法在這裡讀取：${files}。請改用較小的檔案或螢幕截圖。`,
    tooMany: (pages: string) =>
      `超出一次可讀取的數量，因此未讀取：${pages}。請加入重要頁面的照片。`,
    notRead: (pages: string) => `未讀取：${pages}。`,
    pdfCantOpen: '這部裝置無法在這裡開啟 PDF。請改為加入信件的照片或螢幕截圖。',
    deviceCantRead: '這部裝置無法在這裡讀取照片。您可以改為自行輸入答案。',
    privacy: '您輸入或加入的任何內容都不會離開這部裝置。',
    unsorted: '我們還未能配對到相關指南。請補充更多細節，或在下方選擇主題。',
    matched: (topics: string[]) => `符合的主題：${topics.join('、')}`,
    noGuide: '我們目前還沒有這方面的指南。',
    legalAidLink: '在 LawHelpCA 尋找免費法律援助',
    counselorLink: '聯絡租務委員會 (Rent Board) 輔導員',
    orSearch: '或搜尋所有問題',
    photoTitle: '收到房東的信件嗎？',
    photoText:
      '加入照片或 PDF，我們會從中尋找答案，讓您核對。檔案只會留在您的裝置上，絕不會上傳。',
    addPhoto: '加入照片或 PDF',
    noAnswersFound: '我們沒有找到新的答案。您可以在下方自行填寫。',
    fromLetterTitle: '我們從您提供的內容中找到這些資料。是否正確？',
    missing: '缺少',
    changeAnswer: '修改答案',
    questionsLeft: (n: number) => `只剩 ${n} 個問題`,
    checkTitle: '請核對我們找到的每項答案',
    checkText: '這些資料來自您的信件或您輸入的文字。我們只會使用您確認的答案。',
    useThis: '使用這項',
    notRight: '不正確',
    yearAssumed: (year: number) => `原文沒有寫年份，我們假設是 ${year} 年`,
    foundAnswers: '我們找到一些資料，請在上方核對。',
    pasteTitle: '或貼上信件文字',
    pasteLabel: '信件文字',
    findAnswers: '尋找答案',
    copyTip:
      '許多手機可以複製照片中的文字：打開照片，按住文字，選擇「複製」，然後貼在這裡。',
  },
  timeline: {
    late: (n: number) => `房東的期限已過了 ${n} 天。`,
    passed: (n: number) => `期限已過了 ${n} 天。`,
    dueToday: '今天是房東的期限。',
    left: (n: number) => `您的房東還有 ${n} 天。`,
    today: '今天',
    ifDueToday: '如果此期限適用，今天就是房東的期限。',
    ifLeft: (n: number) => `如果此期限適用，您的房東還有 ${n} 天。`,
  },
  log: {
    title: '做記錄',
    intro: '每次有事發生，請寫下：',
    fields: [
      '日期',
      '時間',
      '發生了什麼事（用您自己的話）',
      '誰在場',
      '您保留的證據（照片、訊息、信件）',
      '您告訴了誰，或向誰求助',
    ],
    only: '只寫您看到和聽到的事。請勿寫下律師告訴您的話。如果打官司，其他人可能會看到這份記錄。',
    keep: '請保存在只有您能打開的地方，並多存一份副本。',
    sheetTitle: '我的記錄',
    copy: '複製空白記錄表',
    copied: '已複製。請貼到您的筆記，或寄給自己的電郵。',
    copyFailed: '無法自動複製。記錄表已被選取：請按 Ctrl+C（Mac 請按 Cmd+C）。',
    see: '查看空白記錄表',
    textLabel: '要複製的空白記錄表',
  },

  rentCheck: {
    title: '計算您的加租數字',
    intro:
      '請輸入通知書上的數字。您在這裡輸入的內容不會儲存或傳送，離開或重新載入本頁後就會消失。',
    rentNow: '加租前，您現在的每月租金',
    rentNowHelp:
      '以美元計。請填寫未扣除任何臨時折扣的全額租金。另外收取的費用（例如水電煤氣費）不要計算在內。',
    rentAfter: '加租後的每月租金',
    rentAfterHelp: '請用同樣的方式計算。',
    wasLower: '在新租金開始前的 12 個月內，您的租金曾經比現在低嗎？',
    wasLowerHelp: '臨時折扣不算。',
    lowestRent: '這 12 個月內最低的每月租金',
    startDate: '新租金開始的日期',
    noticeDate: '通知書交給您或寄出的日期',
    noticeDateHelp:
      '如果不知道，請留空。如果是郵寄的，請填郵戳日期，並保留信封。',
    mailed: '通知書是郵寄來的嗎？',
    submit: '計算',
    amountError: '請輸入大於 $0 的金額。',
    higherError: '這個金額必須高於您現在的租金。',
    lowestError: '這個金額必須低於您現在的租金。',
    startError: '本工具只適用於 2024 年 4 月 1 日或之後開始的租金。',
    resultsTitle: '您的數字',
    change: (from: string, to: string, by: string, percent: string) =>
      `您的租金由每月 ${from} 加到 ${to}，即多了 ${by}，加幅為 ${percent}。`,
    change12: (lowest: string, percent: string) =>
      `如果由之前 12 個月內最低的租金（${lowest}）起計，加幅為 ${percent}。通知期規定和加州的加租上限都是這樣計算的。`,
    unknown12:
      '通知期規定和加州的加租上限，都是由新租金開始前 12 個月內最低的租金起計。請找出以前的租金收據，或諮詢租客輔導員。',
    noticeTitle: '通知期',
    noticeRule:
      '對於按月及其他定期續約的租賃，Civil Code § 827 要求房東以書面通知，並親自遞交或郵寄給您。打電話、發短訊或電郵並不足夠。加幅為 10% 或以下時，最少要提前 30 天通知；超過 10% 時，最少要提前 90 天。新租金開始前 12 個月內的所有加租都計算在內。',
    minimum: {
      30: '這樣計算，您的加幅為 10% 或以下，所以最少是 30 天。如果您在那 12 個月內有租金折扣，則可能是 90 天。請諮詢租客輔導員。',
      90: '這樣計算，您的加幅超過 10%，所以最少是 90 天。如果租金改變是因為法律規定的收入或家庭成員資格重審，則是 30 天。',
    },
    minimumUnknown:
      '最少是 30 天。沒有您的租金紀錄，我們無法判斷是否要 90 天。',
    noticeMailed:
      '如果通知是郵寄的，需要更多天數：由加州境內寄出要多 5 天，由其他州寄出要多 10 天。隔夜速遞增加的天數較少。',
    mailedMinimum: (days: number) => `加上 5 天，就是 ${days} 天。`,
    noticeDays: (days: number) =>
      `按您輸入的日期，通知是在新租金開始前 ${days} 天發出的。`,
    fewer: (days: number, minimum: number) =>
      `${days} 天少於 ${minimum} 天。決定怎樣做之前，請先把通知書拿給租客輔導員看。`,
    noticeLate:
      '按您輸入的日期，通知是在新租金開始之後才發出的。請核對日期。如果沒有錯，請諮詢租客輔導員。',
    noticeOther:
      '這些天數不適用於有固定結束日期的租約，這類租約請諮詢租客輔導員。其他法律或協議可能要求更長的通知期。',
    capTitle: '加州的加租上限',
    capRule:
      '加州的加租上限（Civil Code § 1947.12）涵蓋許多住所，但也豁免許多住所。對於受涵蓋的住所，在任何 12 個月內，租金最多只可增加 5% 加上生活成本的變化，絕不可超過 10%，而且最多只可分兩次增加。計算時由加租前 12 個月內最低的租金起計。',
    capYours: (percent: string) => `這樣計算，您的加幅為 ${percent}。`,
    capOverTen:
      '您的加幅超過 10%。請向租客輔導員查詢這個上限是否涵蓋您的住所。',
    capLink:
      '加幅少於 10% 也可能超出上限。州檢察長列出了各縣的上限。請看包含您新租金開始日期的那一欄：',
    capLocal:
      '有些城市和縣有自己的、更低的上限。請向您所在的城市或縣，或租客輔導員查詢。',
    capEnds:
      '加州的加租上限（Civil Code § 1947.12）預定於 2030 年 1 月 1 日終止，早於您的新租金開始日期。請向租客輔導員查詢有甚麼上限適用。',
    foot: '這只是用您輸入的數字做的算術，並不判斷您的加租或通知是否符合法律。如果您想少付通知書要求的租金，請先諮詢租客輔導員或律師。',
    copy: '複製這些數字',
    city: {
      SF: {
        rentNowHelp:
          '以美元計。請填寫未扣除任何臨時折扣的基本租金。連同住所一起租用的項目（例如停車位或儲物空間）要計算在內。轉嫁費 (passthroughs) 和每月變動的費用不要計算在內。',
        ask: '您的住所受三藩市年度加租上限保障嗎？',
        askHelp:
          '在 1979 年 6 月 13 日或之前建成的樓宇中，許多住所都受保障。如果租客是在 1996 年 1 月 1 日或之後入住，大多數獨立屋和共管公寓都不受保障。租務委員會 (Rent Board) 輔導員可以告訴您：415-252-4600。',
        yes: '是',
        no: '否，或不在三藩市',
        title: '三藩市的年度加租上限',
        ifCovered:
          '這部分只適用於受三藩市年度加租上限保障的住所。租務委員會 (Rent Board) 輔導員可以告訴您，您的住所是否受保障：415-252-4600。',
        rate: (date: string, percent: string, rent: string, amount: string) =>
          `對於由 ${date} 開始的租金，年度加幅為 ${percent}。以 ${rent} 的租金計算，即每月 ${amount}。`,
        over: (by: string, more: string) =>
          `您的加租為每月 ${by}，比這個數字多 ${more}。`,
        above:
          '房東有時可以加得比年度加幅多，例如加上以往年度保留下來的加幅（累積加租，banked），或轉嫁某些費用 (passthroughs)。我們不計算這些。房東必須以書面告訴您，加租中有多少是年度加幅、有多少是累積加租。租務委員會輔導員可以幫您核對，而且要求租務委員會審核加租是免費的。',
        once: '房東必須在上次加租後等最少 12 個月，才可使用年度加幅或累積加租，而且必須先取得加租許可證。',
        passthrough:
          '如果通知書同時加收轉嫁費 (passthrough)，這裡的百分比和通知天數可能偏低。請諮詢租客輔導員。',
        recent:
          '如果您的租金在那 12 個月內已經加過，請先諮詢租務委員會輔導員，才依賴這個數字。',
        noRate: '我們沒有三藩市在該日期的年度加幅。租務委員會有列出：',
      },
    },
  },
  prompts: {
    title: '用 AI 聊天工具再進一步',
    warningTitle: '使用 AI 聊天工具之前',
    urgent: '收到迫遷通知或法庭文件，或被鎖在門外？請不要從這裡開始。',
    urgentLink: '今天就尋求協助。',
    warnings: [
      'AI 聊天工具不是律師。即使聽起來很肯定，它也可能出錯。請將它的說法與本指南核對，或向租客輔導員查詢。',
      '貼上文字，就是把您的話傳送給您選擇的 AI 公司，該公司可能會保留這些內容。不要以為對話是私密的，或會像與律師談話那樣受到保護。',
      '請不要提供姓名、地址、電話號碼、帳戶號碼，以及律師對您說過的任何話。請用自己的話描述信件，不要貼上或上載信件。',
      'AI 翻譯可能出錯，尤其是法律用語。',
    ],
    courts: '加州法院也有類似的建議（英文）：',
    timelineTitle: '整理您的證據',
    timelineText:
      '把這段提示詞複製到您常用的 AI 聊天工具。它會問您發生了什麼事，然後按日期列出事情經過和您手上的證據，方便您給租客輔導員看。',
    timelineTells: ['只按時間順序整理您的經過，不回答法律問題。'],
    prepareTitle: {
      counselor: '準備與租客輔導員面談',
      'small-claims': '準備上小額索償法庭 (Small Claims Court)',
      'rent-board': '準備與租務委員會 (Rent Board) 面談',
    },
    prepareText:
      '把這段提示詞複製到您常用的 AI 聊天工具。它會詢問您的情況，然後給您一份簡短摘要、應帶的證據，以及可以提出的問題。',
    prepareTells: [
      '收集事實，把法律問題整理成您可以提出的問題，不說您會不會勝訴。',
      '關於法律，只根據本指南，絕不推算期限。',
    ],
    tellsTitle: '這段提示詞會要求 AI：',
    tells: [
      '絕不建議您扣起租金不交，或不理會通知書。',
      '不要詢問您的姓名或地址。',
      '如果您提到迫遷、被鎖在門外或法庭文件，就停下來，請您尋求法律協助。',
    ],
    noInfo: '這些提示詞沒有您的任何資料。每位使用本指南的人看到的都一樣。',
    englishNote: '提示詞是英文的，並會要求 AI 用繁體中文回答。',
    copy: '複製提示詞',
    copied: '已複製。請貼到您的 AI 聊天工具。',
    copyFailed: '無法自動複製。提示詞已被選取：請按 Ctrl+C（Mac 請按 Cmd+C）。',
    see: '查看提示詞',
    textLabel: '要複製的提示詞',
  },
  notFound: {
    title: '找不到頁面',
    text: '我們找不到該頁面或指南。',
    link: '查看所有問題',
  },
  error: {
    title: '出了點問題',
    text: '此頁面無法正常運作。您的答案從未離開這部裝置。請返回首頁繼續。',
    link: '前往首頁',
  },
  feedback: {
    button: '提供意見',
    title: '提供意見',
    label: '哪裡出了問題，或有甚麼可以改善？',
    placeholder: '錯誤、令人困惑的內容、無法使用的頁面……',
    privacyGitHub:
      '這會在 GitHub 上建立一則任何人都可以閱讀的公開問題，您需要一個免費的 GitHub 帳戶。請勿填寫您的姓名、地址或您的情況詳情。',
    includeInfo: '附上頁面資料（網址、語言、瀏覽器），幫助我們修正問題',
    showInfo: '查看附上的內容',
    submit: '前往 GitHub 繼續',
    privacy:
      '我們會將此內容公開發佈在 GitHub 上，任何人都可以閱讀。您不需要帳戶。請勿填寫您的姓名、地址或您的情況詳情。',
    send: '傳送',
    sending: '傳送中……',
    checking: '檢查中……',
    thanks: '謝謝！我們已收到您的意見。',
    seeIssue: '在 GitHub 上查看',
    failed: '無法傳送，請過一分鐘再試。',
    tooMany: '短時間內傳送了太多訊息，請等一分鐘再試。',
    useGitHub: '或自行在 GitHub 上發佈（需要 GitHub 帳戶）',
    close: '關閉',
  },
};
