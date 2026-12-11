import type { Messages } from './en.ts';

// AI translation (Filipino), pending review by a native speaker.
export const fil: Messages = {
  meta: {
    documentTitle: 'Tenant Rage: mga karapatan ng tenant sa California',
    description:
      'Libreng gabay sa mga karapatan ng tenant sa California, sa limang wika. Sagutin ang ilang tanong para makakuha ng plano ng aksyon at sulat para sa inyong landlord.',
    pageTitle: (page: string) => `${page} – Tenant Rage`,
    intakeTitle: (issue: string) => `Gawin ang inyong plano: ${issue}`,
    planTitle: (issue: string) => `Ang inyong plano ng aksyon: ${issue}`,
  },
  language: {
    label: 'Wika',
  },
  layout: {
    skipLink: 'Lumaktaw sa pangunahing nilalaman',
    methodologyLink: 'Paano namin sinasaliksik ang batas',
    disclaimer:
      'Nagbibigay ang Tenant Rage ng legal na impormasyong sinuri ng AI, hindi legal na payo. Hindi kami ang inyong abogado. Nagbabago ang mga batas, kaya tingnan ang mga opisyal na sanggunian o makipag-usap sa isang tenant counselor.',
    disclaimerChecked: (date: string) =>
      `Sinuri ang mga sanggunian noong ${date}.`,
  },
  content: {
    aiChecked: (date: string) =>
      `Sinuri ng AI noong ${date}. Itinugma ang bawat sipi ng batas sa gabay na ito sa opisyal na sanggunian. Walang abogadong sumuri nito. Nagbabago ang mga batas, kaya basahin ang mga naka-link na sanggunian o makipag-usap sa isang tenant counselor bago kumilos.`,
    aiCheckedAndConfirmed: (checked: string, confirmed: string) =>
      `Sinuri ng AI noong ${checked}. Itinugma ang bawat sipi ng batas sa gabay na ito sa opisyal na sanggunian, at huling nakumpirma ng isang awtomatikong pagsusuri noong ${confirmed} na naroon pa rin ang mga sipi. Walang abogadong sumuri nito. Nagbabago ang mga batas, kaya basahin ang mga naka-link na sanggunian o makipag-usap sa isang tenant counselor bago kumilos.`,
    stale: (date: string) =>
      `Maaaring luma na ang gabay na ito. Huling sinuri ang mga sanggunian nito noong ${date}, mahigit tatlong buwan na ang nakalipas, at walang abogadong sumuri nito. Nagbabago ang mga batas, kaya tingnan ang mga naka-link na sanggunian o makipag-usap sa isang tenant counselor bago kumilos.`,
    englishOnly: 'Sa ngayon, nasa Ingles lang ang gabay na ito.',
    unreviewed:
      'AI ang nagsalin ng gabay na ito at walang taong sumuri nito. Kung may hindi malinaw, tingnan ang bersyong Ingles.',
  },
  places: {
    name: { CA: 'California', SF: 'San Francisco' },
    title: {
      CA: 'Mga karapatan ng tenant sa California',
      SF: 'Mga karapatan ng tenant sa San Francisco',
    },
    inCity: { SF: 'Sa San Francisco' },
    listTitle: 'Mga gabay ayon sa lugar',
    cityNote:
      'Tungkol sa batas ng California ang gabay na ito. Maaaring may mas malakas na patakaran ang inyong lungsod.',
    cityLink: { SF: 'Tingnan ang bersyon para sa San Francisco' },
    ask: { SF: 'Nasa San Francisco ba ang inyong tirahan?' },
    askText: {
      SF: 'May sariling mga patakaran at tulong para sa mga tenant ang San Francisco.',
    },
  },

  jurisdiction: {
    SF: 'Batas ng San Francisco',
    CA: 'Batas ng California',
  },
  categories: {
    deposits: 'Deposito',
    rent: 'Upa',
    repairs: 'Pagkukumpuni',
    'housing-services': 'Mga serbisyo sa pabahay',
    privacy: 'Privacy at pagpasok sa tirahan',
    harassment: 'Panliligalig at lockout',
  },
  discovery: {
    comingSoonTitle: 'Malapit na',
    comingSoon:
      'Sinusuri pa namin ang aming mga unang gabay batay sa batas. Bumalik kayo sa lalong madaling panahon.',
    heroLine1: 'Alamin ang inyong mga karapatan.',
    heroLine2: 'Ipaglaban ang mga ito.',
    tagline: 'May mga abogado ang landlord ninyo. Kami ang kakampi ninyo.',
    searchLabel: 'Ano ang ginagawa ng landlord ninyo?',
    searchPlaceholder:
      'Subukan: hindi ibinalik ang deposito ko, inalis ang parking',
    categoriesLabel: 'Mga kategorya',
    issueCount: (n: number) => `${n} isyu`,
    featuredTitle: 'Mga karapatang maaaring hindi ninyo alam na mayroon kayo',
    matchingTitle: (n: number) => `${n} tugmang isyu`,
    allTitle: 'Lahat ng isyu',
    empty: 'Wala pang tumutugma diyan.',
    clearSearch: 'I-clear ang paghahanap',
    urgentBadge: 'Apurahan',
  },
  detail: {
    back: '← Lahat ng isyu',
    urgentTitle: 'Humingi ng tulong ngayon',
    urgentText:
      'Maaaring mabilis ang takbo nito. Kung may taong nasa panganib, humingi muna ng emergency na tulong. Pagkatapos, makipag-ugnayan ngayong araw sa isang abogado o sa isa sa mga grupong makakatulong sa ibaba.',
    buildTitle: 'Kumuha ng plano para sa inyong sitwasyon.',
    buildText:
      'Sagutin ang ilang tanong para makita kung aling mga hakbang ang angkop sa inyo, at makakuha ng sulat para sa inyong landlord kapag makakatulong ito.',
    buildTextNoLetter:
      'Sagutin ang ilang tanong para makita kung aling mga hakbang ang angkop sa inyo.',
    buildButton: 'Gawin ang inyong plano',
    eligibilityTitle: 'Kailan ito maaaring angkop',
    exceptionsTitle: 'Mga eksepsiyon',
    stepsTitle: 'Ang maaari ninyong gawin',
    planSteps:
      'Ipinapakita lamang ng inyong plano ang mga hakbang na tugma sa inyong mga sagot.',
    evidenceTitle: 'Ebidensiyang dapat itago',
    helpTitle: 'Saan hihingi ng tulong',
    relatedTitle: 'Mga kaugnay na gabay',
    lawTitle: 'Ang batas',
    checked: (date: string) => `sinuri noong ${date}`,
    quotes: (n: number) => `Ano ang sinasabi nito (${n} sipi)`,
  },
  intake: {
    back: '← Bumalik sa isyu',
    title: 'Gawin ang inyong plano.',
    privacy:
      'Mananatili sa device na ito ang inyong mga sagot at hindi kailanman ipinapadala kahit saan. Maaari ninyong burahin ang mga ito sa ibaba ng page na ito.',
    required: '(kailangan)',
    fieldRequired: 'Pakisagot ang tanong na ito.',
    negativeAmount: 'Maglagay ng halagang $0 o higit pa.',
    invalidDate:
      'Maglagay ng buong petsa na may apat na digit na taon, 1900 o mas bago.',
    futureDate:
      'Nasa hinaharap ang petsang ito. Ilagay ang petsa kung kailan ito nangyari.',
    yes: 'Oo',
    no: 'Hindi',
    unsure: 'Hindi sigurado',
    choose: 'Pumili…',
    formError: 'Pakisagot ang mga kailangang tanong na may marka sa itaas.',
    submit: 'Kunin ang aking plano ng aksyon',
  },
  plan: {
    back: '← I-edit ang mga sagot',
    title: 'Ang inyong plano ng aksyon',
    applicability: {
      'potentially-applicable': 'Maaaring sakop kayo ng proteksyong ito',
      'exception-identified': 'Maaaring may eksepsiyong naaangkop',
      'needs-more-information': 'Kailangan namin ng karagdagang impormasyon',
      'not-confirmed':
        'Hindi pa namin matiyak na sakop kayo ng proteksyong ito',
      'seek-legal-help': 'Humingi agad ng legal na tulong',
    },
    stepsTitle: 'Mga susunod na hakbang',
    evidenceTitle: 'Ebidensiyang dapat kolektahin',
    letterTitle: 'Ang inyong sulat',
    letterHelp:
      'Punan ang lahat ng nasa [bracket] bago ipadala. Hindi sine-save ang mga pagbabago ninyo, kaya kopyahin ang sulat bago umalis.',
    letterLabel: 'Sulat para sa inyong landlord',
    letterEnglishNote:
      'Nasa Ingles ang sulat dahil Ingles ang ginagamit ng mga landlord, ng mga korte at ng mga ahensya ng gobyerno.',
    translationTitle: 'Ang sinasabi ng sulat na ito',
    translationNote:
      'Tutulong ang pagsasaling ito para maintindihan ninyo ang sulat. Ang bersyong Ingles sa itaas ang ipadala. Hindi makikita rito ang anumang pagbabagong gagawin ninyo sa itaas.',
    copyLetter: 'Kopyahin ang sulat',
    copied: 'Nakopya na.',
    copyLetterFailed:
      'Hindi namin ito nakopya nang awtomatiko. Naka-select na ang sulat: pindutin ang Ctrl+C (Cmd+C sa Mac).',
    helpTitle: 'Saan hihingi ng tulong',
    lawTitle: 'Ang batas',
    copyPlan: 'Kopyahin ang plano ng aksyon',
    editAnswers: 'I-edit ang mga sagot',
    startOver: 'Magsimulang muli',
    planCopied: 'Nakopya na ang plano ng aksyon.',
    copyPlanFailed:
      'Hindi namin ito nakopya nang awtomatiko. Piliin ang teksto sa page na ito para kopyahin.',
    textHeading: (title: string) => `PLANO NG AKSYON: ${title}`,
    textSteps: 'MGA SUSUNOD NA HAKBANG',
    textEvidence: 'EBIDENSIYANG DAPAT KOLEKTAHIN',
    textHelp: 'SAAN HIHINGI NG TULONG',
    textSources: 'MGA SANGGUNIAN',
    textLetter: 'SULAT',
  },
  engine: {
    urgent:
      'Kung may taong nasa panganib, humingi muna ng emergency na tulong. Maaaring kailanganin din agad ng sitwasyong ito ang legal na tulong: makipag-ugnayan sa isa sa mga grupong makakatulong sa ibaba sa lalong madaling panahon.',
    noMatch:
      'Batay sa inyong mga sagot, hindi namin matiyak kung sakop kayo ng proteksyong ito. Matutulungan kayo ng isang tenant counselor na suriin ang inyong sitwasyon.',
    missingInfo: (labels: string[]) =>
      `Kailangan namin ng karagdagang impormasyon para malaman kung naaangkop ang proteksyong ito. Pakisagot: ${labels.join('; ')}.`,
  },
  saved: {
    openPlan: 'Buksan ang aking plano',
    addToCalendar: 'Idagdag ang deadline sa kalendaryo',
    unconfirmed:
      'Hindi pa kumpirmado: tapusin ang inyong mga sagot para masuri.',
    myCases: 'Ang inyong mga plano',
    addCase: 'Magsimula ng isa pang plano',
    deleteCase: 'Burahin ang planong ito',
    confirmCase:
      'Burahin ang planong ito? Mananatili ang iba ninyong plano. Hindi na ito maibabalik.',
    ask: 'Babalik ba kayo? I-save ang inyong plano, maliban kung may kahati kayo sa device na ito.',
    notNow: 'Hindi muna',
    saved: 'Na-save sa device na ito.',
    label: 'Ang inyong mga naka-save na sagot',
    tab: 'Mananatili sa tab na ito ang inyong mga sagot, kahit i-refresh ninyo ang page. I-save ang mga ito para mabalikan, pero huwag sa device na ginagamit din ng iba.',
    device:
      'Naka-save sa device na ito ang inyong mga sagot. Mabubuksan ang mga ito ng sinumang gumagamit nito. Maaaring burahin ng Safari ang mga ito pagkalipas ng isang linggong walang pagbisita.',
    blocked:
      'Hindi ma-save ng browser ang inyong mga sagot. Mabubura ang mga ito kapag ni-refresh ninyo ang page.',
    keep: 'I-save sa device na ito',
    delete: 'Burahin lahat',
    confirm:
      'Burahin ang lahat ng inyong plano at sagot? Hindi na ito maibabalik.',
    deleted: 'Nabura na. Walang natitirang sagot ninyo sa site na ito.',
    deleteFailed:
      'Hinarang ng browser ang pagbura. Burahin ang data ng site na ito sa settings ng browser.',
  },
  reader: {
    complaintPlaceholder:
      'Ikuwento sa amin ang nangyari. Halimbawa: Lumipat ako noong Oktubre 15 at hindi pa ibinabalik ang deposito kong $2,400. May amag din.',
    ownLanguage: 'Maaari kayong sumulat sa sarili ninyong wika.',
    englishOnly:
      'Mga litrato lang ng sulat na nasa Ingles ang kaya naming basahin.',
    gotPapers:
      'Nakatanggap ba kayo ng abiso ng eviction o mga papeles ng korte?',
    lockedOut:
      'Na-lockout ba kayo, pinagbantaan, o pinutulan ng kuryente, tubig o gas?',
    addLetterPhoto: 'Magdagdag ng litrato o PDF ng sulat',
    readingPage: (page: number, pages: number) =>
      pages === 1 ? 'Binabasa…' : `Binabasa ang pahina ${page} sa ${pages}…`,
    stop: 'Itigil',
    pdfPages: (file: string, pages: string) => `${file} (p. ${pages})`,
    readFailed: (pages: string) =>
      `Hindi namin ito mabasa: ${pages}. Subukan ulit gamit ang mas malinaw na litrato sa maliwanag na lugar.`,
    hardToRead: (pages: string) =>
      `Mahirap basahin: ${pages}. Suriing mabuti ang nakita namin doon, o subukan ang mas malapit na litrato sa maliwanag na lugar.`,
    partlyRead: (pages: string) =>
      `May bahagi nito na hindi namin mabasa: ${pages}. Magdagdag ng litrato nito para walang makaligtaan.`,
    pdfLocked: (files: string) =>
      `Kailangan ng password ng PDF na ito: ${files}. Magdagdag na lang ng screenshot nito.`,
    tooLarge: (files: string) =>
      `Masyadong malaki para mabasa dito: ${files}. Subukan ang mas maliit na file o isang screenshot.`,
    tooMany: (pages: string) =>
      `Higit ito sa kaya naming basahin nang sabay-sabay, kaya hindi namin nabasa ito: ${pages}. Magdagdag ng litrato ng mahahalagang pahina.`,
    notRead: (pages: string) => `Hindi nabasa: ${pages}.`,
    pdfCantOpen:
      'Hindi makapagbukas ng PDF ang device na ito dito. Magdagdag na lang ng litrato o screenshot ng sulat.',
    deviceCantRead:
      'Hindi makabasa ng litrato ang device na ito dito. Puwede ninyong i-type na lang ang mga sagot.',
    privacy:
      'Walang anumang itina-type o idinaragdag ninyo ang lumalabas sa device na ito.',
    unsorted:
      'Hindi pa namin ito maitugma sa isang gabay. Magdagdag pa ng detalye, o pumili ng paksa sa ibaba.',
    matched: (topics: string[]) => `Mga tumugmang paksa: ${topics.join(', ')}`,
    noGuide: 'Wala pa kaming gabay para dito.',
    legalAidLink: 'Humanap ng libreng legal na tulong sa LawHelpCA',
    counselorLink: 'Makipag-usap sa isang counselor ng Rent Board',
    orSearch: 'O hanapin sa lahat ng isyu',
    photoTitle: 'May natanggap ba kayong sulat mula sa landlord ninyo?',
    photoText:
      'Magdagdag ng mga litrato o PDF at maghahanap kami ng mga sagot para masuri ninyo. Mananatili ang mga ito sa inyong device at hindi kailanman ina-upload.',
    addPhoto: 'Magdagdag ng litrato o PDF',
    noAnswersFound:
      'Wala kaming nakitang bagong sagot doon. Puwede ninyong punan ang mga ito sa ibaba.',
    fromLetterTitle: 'Nakita namin ito sa ibinigay ninyo. Tama ba ito?',
    missing: 'kulang',
    changeAnswer: 'Baguhin ang isang sagot',
    questionsLeft: (n: number) => `${n} tanong na lang ang natitira`,
    checkTitle: 'Suriin ang bawat sagot na nakita namin',
    checkText:
      'Galing ang mga ito sa sulat o sa sarili ninyong salita. Ang mga tinanggap lang ninyo ang gagamitin namin.',
    useThis: 'Gamitin ito',
    notRight: 'Hindi tama',
    yearAssumed: (year: number) =>
      `walang nakasulat na taon; ipinalagay naming ${year}`,
    foundAnswers: 'May nakita kami. Pakisuri ito sa itaas.',
    pasteTitle: 'O i-paste ang teksto ng sulat',
    pasteLabel: 'Teksto ng sulat',
    findAnswers: 'Hanapin ang mga sagot',
    copyTip:
      'Maraming telepono ang kayang kumopya ng teksto mula sa litrato: buksan ang litrato, pindutin nang matagal ang mga salita, piliin ang Copy, at i-paste ito rito.',
  },
  timeline: {
    late: (n: number) =>
      `Lumipas na nang ${n} araw ang deadline ng landlord ninyo.`,
    passed: (n: number) => `Lumipas na nang ${n} araw ang deadline.`,
    dueToday: 'Ngayon ang deadline ng landlord ninyo.',
    left: (n: number) => `May ${n} araw pa ang landlord ninyo.`,
    today: 'Ngayon',
    ifDueToday:
      'Kung naaangkop ang deadline na ito, ngayon ang deadline ng landlord ninyo.',
    ifLeft: (n: number) =>
      `Kung naaangkop ang deadline na ito, may ${n} araw pa ang landlord ninyo.`,
  },
  log: {
    title: 'Magtago ng talaan',
    intro: 'Tuwing may mangyayari, isulat ang:',
    fields: [
      'Petsa',
      'Oras',
      'Ano ang nangyari, sa sarili ninyong salita',
      'Sino ang naroon',
      'Katibayang itinago ninyo (mga litrato, mensahe, sulat)',
      'Sino ang sinabihan ninyo o hiningan ng tulong',
    ],
    only: 'Isulat lamang ang nakita at narinig ninyo. Huwag isulat ang sinasabi sa inyo ng isang abogado. Maaari itong makita ng iba sa isang kaso sa korte.',
    keep: 'Itago ito kung saan kayo lang ang makakabukas, at magtago ng pangalawang kopya.',
    sheetTitle: 'Aking talaan',
    copy: 'Kopyahin ang blangkong talaan',
    copied:
      'Nakopya na. I-paste ito sa inyong notes o sa email para sa sarili ninyo.',
    copyFailed:
      'Hindi namin ito nakopya nang awtomatiko. Naka-select na ang talaan: pindutin ang Ctrl+C (Cmd+C sa Mac).',
    see: 'Tingnan ang blangkong talaan',
    textLabel: 'Blangkong talaan na kokopyahin',
  },

  rentCheck: {
    title: 'Kuwentahin ang pagtaas ng inyong upa',
    intro:
      'Ilagay ang mga numero mula sa inyong abiso. Walang ise-save o ipapadala sa anumang ilalagay ninyo rito, kaya mawawala ito kapag umalis kayo o ni-reload ninyo ang page na ito.',
    rentNow: 'Buwanang upa ngayon, bago ang pagtaas',
    rentNowHelp:
      'Sa dolyar. Gamitin ang buong upa, bago ang anumang pansamantalang diskuwento. Huwag isama ang mga hiwalay na sinisingil, tulad ng mga utility.',
    rentAfter: 'Buwanang upa pagkatapos ng pagtaas',
    rentAfterHelp: 'Bilangin ito sa parehong paraan.',
    wasLower:
      'Naging mas mababa ba ang inyong upa kahit kailan sa loob ng 12 buwan bago magsimula ang bagong upa?',
    wasLowerHelp: 'Huwag bilangin ang pansamantalang diskuwento.',
    lowestRent: 'Pinakamababang buwanang upa sa loob ng 12 buwang iyon',
    startDate: 'Petsa kung kailan magsisimula ang bagong upa',
    noticeDate:
      'Petsa kung kailan iniabot sa inyo o ipinadala sa koreo ang abiso',
    noticeDateHelp:
      'Iwanang blangko kung hindi ninyo alam. Kung dumating ito sa koreo, gamitin ang petsa sa postmark, at itago ang sobre.',
    mailed: 'Dumating ba sa koreo ang abiso?',
    submit: 'Kuwentahin',
    amountError: 'Maglagay ng halagang higit sa $0.',
    higherError: 'Dapat mas mataas ito sa upa ninyo ngayon.',
    lowestError: 'Dapat mas mababa ito sa upa ninyo ngayon.',
    startError:
      'Para lamang ito sa upang nagsisimula sa Abril 1, 2024 o mas bago.',
    resultsTitle: 'Ang inyong mga numero',
    change: (from: string, to: string, by: string, percent: string) =>
      `Mula ${from}, magiging ${to} bawat buwan ang inyong upa. Mas mataas ito nang ${by}, o pagtaas na ${percent}.`,
    change12: (lowest: string, percent: string) =>
      `Kung bibilangin mula sa pinakamababa ninyong upa sa naunang 12 buwan (${lowest}), ang pagtaas ay ${percent}. Ganito ang bilang ng patakaran sa abiso at ng limitasyon sa upa ng California.`,
    unknown12:
      'Ang patakaran sa abiso at ang limitasyon sa upa ng California ay nagbibilang mula sa pinakamababa ninyong upa sa loob ng 12 buwan bago magsimula ang bagong upa. Hanapin ang mga lumang resibo ng upa o magtanong sa isang tenant counselor.',
    noticeTitle: 'Abiso',
    noticeRule:
      'Para sa mga month-to-month at iba pang periodic na pangungupahan, hinihingi ng Civil Code § 827 ang nakasulat na abiso na iniabot sa inyo o ipinadala sa koreo. Hindi sapat ang tawag, text, o email. Hindi bababa sa 30 araw ang abiso kapag 10% o mas mababa ang pagtaas, at 90 araw kapag higit sa 10%, kasama sa bilang ang lahat ng pagtaas sa loob ng 12 buwan bago magsimula ang bagong upa.',
    minimum: {
      30: 'Sa ganoong bilang, 10% o mas mababa ang pagtaas ng inyong upa, kaya 30 araw ang minimum na iyon. Kung nagkaroon kayo ng diskuwento sa upa sa loob ng 12 buwang iyon, maaaring 90 ito. Magtanong sa isang tenant counselor.',
      90: 'Sa ganoong bilang, higit sa 10% ang pagtaas ng inyong upa, kaya 90 araw ang minimum na iyon. Kung nagbago ang upa dahil sa kinakailangang pagsusuri ng inyong kita o sambahayan (recertification), 30 araw ito.',
    },
    minimumUnknown:
      'Hindi bababa sa 30 araw ang minimum. Kung wala ang kasaysayan ng inyong upa, hindi namin masasabi kung 90 ito.',
    noticeMailed:
      'Kung ipinadala sa koreo ang abiso, kailangan nito ng mas maraming araw: dagdag na 5 kung mula sa loob ng California, o dagdag na 10 kung mula sa ibang estado. Mas kaunti ang idinadagdag ng overnight mail.',
    mailedMinimum: (days: number) => `Kapag idinagdag ang 5, ${days} araw ito.`,
    noticeDays: (days: number) =>
      `Ayon sa mga petsang inilagay ninyo, dumating ang abiso ${days} araw bago magsimula ang bagong upa.`,
    fewer: (days: number, minimum: number) =>
      `Mas kaunti ang ${days} kaysa sa ${minimum}. Dalhin ang abiso sa isang tenant counselor bago kayo magpasya kung ano ang gagawin.`,
    noticeLate:
      'Ayon sa mga petsang inilagay ninyo, dumating ang abiso pagkatapos magsimula ang bagong upa. Tingnan muli ang mga petsa. Kung tama ang mga ito, makipag-usap sa isang tenant counselor.',
    noticeOther:
      'Hindi para sa kontrata ng upa na may nakatakdang petsa ng pagtatapos ang mga araw na ito: magtanong sa isang tenant counselor tungkol doon. Maaaring humingi ng mas mahabang abiso ang ibang batas o isang kasunduan.',
    capTitle: 'Ang limitasyon sa upa ng California',
    capRule:
      'Saklaw ng limitasyon sa upa ng California (Civil Code § 1947.12) ang maraming tirahan, at marami ring hindi saklaw. Para sa mga saklaw na tirahan, hanggang 5% dagdag ang pagbabago sa gastos sa pamumuhay (cost of living) lamang ang maaaring itaas ng upa, at hindi kailanman higit sa 10%, sa loob ng anumang 12 buwan, sa hindi hihigit sa dalawang pagtaas. Binibilang ito mula sa pinakamababang upa sa loob ng 12 buwan bago ang pagtaas.',
    capYours: (percent: string) =>
      `Sa ganoong bilang, ${percent} ang pagtaas ng inyong upa.`,
    capOverTen:
      'Higit sa 10% ang pagtaas ng inyong upa. Itanong sa isang tenant counselor kung saklaw ng limitasyon ang inyong tirahan.',
    capLink:
      'Maaaring lampas pa rin sa limitasyon ang pagtaas na mas mababa sa 10%. Inililista ng Attorney General ang limitasyon para sa bawat county. Gamitin ang mga petsang sumasaklaw sa araw ng simula ng inyong bagong upa:',
    capLocal:
      'May ilang lungsod at county na may sarili at mas mababang limitasyon. Magtanong sa inyong lungsod o county, o sa isang tenant counselor.',
    capEnds:
      'Nakatakdang matapos ang limitasyon sa upa ng California (Civil Code § 1947.12) sa Enero 1, 2030, bago magsimula ang inyong bagong upa. Itanong sa isang tenant counselor kung anong mga limitasyon ang naaangkop.',
    foot: 'Pagkuwenta lamang ito gamit ang mga numerong inilagay ninyo. Hindi nito pinagpapasyahan kung sumusunod sa batas ang pagtaas o abiso. Bago kayo magbayad nang mas mababa sa hinihingi ng abiso, makipag-usap muna sa isang tenant counselor o abogado.',
    copy: 'Kopyahin ang mga numerong ito',
    city: {
      SF: {
        rentNowHelp:
          'Sa dolyar. Gamitin ang inyong base rent, bago ang anumang pansamantalang diskuwento. Isama ang inuupahan ninyo kasama ng tirahan, tulad ng paradahan o imbakan. Huwag isama ang mga passthrough at ang mga singiling nagbabago buwan-buwan.',
        ask: 'Saklaw ba ng taunang limitasyon sa upa ng San Francisco ang inyong tirahan?',
        askHelp:
          'Saklaw ang maraming tirahan sa mga gusaling itinayo noong Hunyo 13, 1979 o mas maaga. Hindi saklaw ang karamihan sa mga single-family home at condo kung lumipat ang tenant noong Enero 1, 1996 o pagkatapos. Masasabi ito sa inyo ng counselor ng Rent Board: 415-252-4600.',
        yes: 'Oo',
        no: 'Hindi, o wala ito sa San Francisco',
        title: 'Ang taunang limitasyon sa upa ng San Francisco',
        ifCovered:
          'Para lamang ang bahaging ito sa mga tirahang saklaw ng taunang limitasyon sa upa ng San Francisco. Masasabi ng counselor ng Rent Board kung saklaw ang sa inyo: 415-252-4600.',
        rate: (date: string, percent: string, rent: string, amount: string) =>
          `Para sa upang magsisimula sa ${date}, ${percent} ang taunang pagtaas. Sa upang ${rent}, katumbas ito ng ${amount} bawat buwan.`,
        over: (by: string, more: string) =>
          `Ang pagtaas ng inyong upa ay ${by} bawat buwan, mas mataas doon nang ${more}.`,
        above:
          'Kung minsan, maaaring magdagdag ang landlord nang higit sa taunang pagtaas, tulad ng mga pagtaas na naipon mula sa mga nakaraang taon (banked) o ilang gastos (passthrough). Hindi namin kinukuwenta ang mga iyon. Kailangang sabihin sa inyo ng landlord nang nakasulat kung magkano ang taunang pagtaas at magkano ang banked. Masusuri ito ng counselor ng Rent Board, at libre ang humiling sa Rent Board na suriin ang pagtaas ng upa.',
        once: 'Kailangang maghintay ang landlord nang hindi bababa sa 12 buwan mula sa huling pagtaas ng inyong upa bago gumamit ng taunan o banked na pagtaas, at kailangan muna niyang kumuha ng rent increase license.',
        passthrough:
          'Kung may idinadagdag ding passthrough ang abiso, maaaring masyadong mababa ang mga porsyento at bilang ng araw ng abiso rito. Magtanong sa isang tenant counselor.',
        recent:
          'Kung tumaas na ang inyong upa sa loob ng 12 buwang iyon, magtanong muna sa counselor ng Rent Board bago umasa sa numerong ito.',
        noRate:
          'Wala sa amin ang taunang porsyento ng San Francisco para sa petsang iyon. Nakalista ang mga ito sa Rent Board:',
      },
    },
  },
  prompts: {
    title: 'Ituloy ito gamit ang AI chat',
    warningTitle: 'Bago kayo gumamit ng AI chat',
    urgent:
      'Nakatanggap ba kayo ng abiso ng eviction o mga papeles ng korte, o na-lockout ba kayo? Huwag magsimula rito.',
    urgentLink: 'Humingi ng tulong ngayong araw.',
    warnings: [
      'Hindi abogado ang AI chat. Puwede itong magkamali kahit mukhang siguradong-sigurado. Ikumpara sa gabay na ito ang sinasabi nito, o magtanong sa isang tenant counselor.',
      'Kapag nag-paste kayo, ipinapadala ninyo ang inyong mga salita sa AI company na pinili ninyo, at puwede nitong itago ang mga iyon. Huwag umasang pribado ang chat, o na protektado ito tulad ng pakikipag-usap sa abogado.',
      'Huwag isama ang mga pangalan, address, numero ng telepono, account number, at anumang sinabi sa inyo ng abogado. Ilarawan ang mga sulat sa sarili ninyong salita sa halip na i-paste o i-upload ang mga ito.',
      'Puwedeng magkamali ang pagsasalin ng AI, lalo na sa mga salitang legal.',
    ],
    courts: 'Ganito rin ang payo ng mga korte ng California (nasa Ingles):',
    timelineTitle: 'Ayusin ang inyong ebidensiya',
    timelineText:
      'Kopyahin ang prompt na ito sa AI chat na ginagamit na ninyo. Tatanungin kayo nito kung ano ang nangyari, saka ililista ang mga iyon ayon sa petsa kasama ang ebidensiyang mayroon kayo, para maipakita sa isang tenant counselor.',
    timelineTells: [
      'Ayusin lang ang inyong kuwento ayon sa petsa. Huwag sumagot ng mga legal na tanong.',
    ],
    prepareTitle: {
      counselor: 'Maghanda sa pakikipag-usap sa isang tenant counselor',
      'small-claims': 'Maghanda para sa Small Claims Court',
      'rent-board': 'Maghanda sa pakikipag-usap sa Rent Board',
    },
    prepareText:
      'Kopyahin ang prompt na ito sa AI chat na ginagamit na ninyo. Magtatanong ito tungkol sa inyong sitwasyon, saka ibibigay sa inyo ang maikling buod, ang ebidensiyang dapat dalhin at ang mga puwede ninyong itanong.',
    prepareTells: [
      'Alamin ang mga nangyari sa inyo at gawing mga tanong ang mga usaping legal. Huwag sabihin kung mananalo kayo.',
      'Gamitin lang ang gabay na ito tungkol sa batas, at huwag kailanman magkalkula ng deadline.',
    ],
    tellsTitle: 'Ang sinasabi ng prompt na ito sa AI:',
    tells: [
      'Huwag kailanman magmungkahing huwag bayaran ang upa o balewalain ang isang abiso.',
      'Huwag hingin ang inyong pangalan o address.',
      'Kung mabanggit ninyo ang eviction, lockout o mga papeles ng korte, huminto at ituro kayo sa legal na tulong.',
    ],
    noInfo:
      'Walang impormasyon ninyo ang mga prompt na ito. Pareho ang mga ito para sa lahat ng gumagamit ng gabay na ito.',
    englishNote:
      'Nasa Ingles ang mga prompt. Hinihiling ng mga ito sa AI na sumagot sa Filipino.',
    copy: 'Kopyahin ang prompt',
    copied: 'Nakopya na. I-paste ito sa inyong AI chat.',
    copyFailed:
      'Hindi namin ito nakopya nang awtomatiko. Naka-select na ang prompt: pindutin ang Ctrl+C (Cmd+C sa Mac).',
    see: 'Tingnan ang prompt',
    textLabel: 'Prompt na kokopyahin',
  },
  notFound: {
    title: 'Hindi nakita ang page',
    text: 'Hindi namin mahanap ang page o gabay na iyon.',
    link: 'Tingnan ang lahat ng isyu',
  },
  error: {
    title: 'May nangyaring mali',
    text: 'Huminto sa paggana ang page na ito. Hindi kailanman lumabas sa device na ito ang inyong mga sagot. Bumalik sa home page para magpatuloy.',
    link: 'Pumunta sa home page',
  },
  feedback: {
    button: 'Magbigay ng feedback',
    title: 'Magbigay ng feedback',
    label: 'Ano ang naging problema, o ano ang puwedeng pagandahin?',
    placeholder: 'Isang mali, isang nakakalito, isang page na sira…',
    privacyGitHub:
      'Magbubukas ito ng pampublikong issue sa GitHub na mababasa ng kahit sino, at kailangan ninyo ng libreng GitHub account. Huwag isama ang inyong pangalan, address, o mga detalye ng inyong sitwasyon.',
    includeInfo:
      'Isama ang impormasyon ng page (address, wika, browser) para matulungan kaming ayusin ang mga problema',
    showInfo: 'Tingnan kung ano ang kasama',
    submit: 'Magpatuloy sa GitHub',
    privacy:
      'Ipo-post namin ito nang pampubliko sa GitHub, kung saan mababasa ito ng kahit sino. Hindi ninyo kailangan ng account. Huwag isama ang inyong pangalan, address, o mga detalye ng inyong sitwasyon.',
    send: 'Ipadala',
    sending: 'Ipinapadala…',
    checking: 'Sinusuri…',
    thanks: 'Salamat! Natanggap namin ang inyong feedback.',
    seeIssue: 'Tingnan ito sa GitHub',
    failed:
      'Hindi namin ito naipadala. Subukang muli pagkalipas ng isang minuto.',
    tooMany:
      'Masyadong maraming mensahe nang sabay-sabay. Maghintay ng isang minuto at subukang muli.',
    useGitHub:
      'O kayo mismo ang mag-post nito sa GitHub (kailangan ng GitHub account)',
    close: 'Isara',
  },
};
