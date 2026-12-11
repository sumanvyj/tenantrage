/**
 * The words around a date or amount that say what it is, matched against text
 * from `foldForCues`: lowercase, no accents, Simplified Chinese.
 */

export type Language = 'en' | 'es' | 'zh' | 'fil' | 'vi';

type ByLanguage = Partial<Record<Language, string>>;

/** A whole word, or any run of Chinese characters. */
const compile = (source: string) => new RegExp(`(?<![a-z])(?:${source})`, 'g');
const anyOf = (lists: ByLanguage) => compile(Object.values(lists).join('|'));
const each = (lists: ByLanguage): Cue[] =>
  Object.entries(lists).map(([language, source]) => ({
    language: language as Language,
    pattern: compile(source),
  }));

export interface Cue {
  language: Language;
  pattern: RegExp;
}

export interface Rule {
  /** Words that say a figure or date answers the question. */
  cues: Cue[];
  /** Words that say it's about something else. The closest words win. */
  other?: RegExp;
  /** Any of those in the same clause is enough. */
  strict?: boolean;
  /** Skip a figure or date whose sentence matches. */
  unless?: RegExp;
  /** Skip all of them if the paragraph matches. */
  unlessAnywhere?: RegExp;
  /** Skip one whose sentence matches before it, or in its own clause after. */
  unlessBefore?: RegExp;
  /** The answer can't be later than today. */
  pastOnly?: boolean;
}

/** Wording that makes a date an instruction or a plan, not something that happened. */
const NOT_YET = new RegExp(
  [
    // English
    "\\b(?:vacate|move out|leave|surrender)\\s+(?:on|by|before)\\b|\\b(?:must|will|shall|should|would|need to|needs to|have to|has to|going to|gonna|plan(?:s|ning)? to|intend to|wants?|told (?:me|us) to|please)\\b|\\bnotice to\\b|\\bno later than\\b|\\b(?:moving|leaving) (?:out )?(?:on|by)\\b|n't (?:yet )?(?:moved|left|vacated)",
    // Spanish
    '\\b(?:debe|debo|debemos|deben|tiene que|tengo que|tenemos que|tienen que|hay que|antes del?|a mas tardar|voy a|vamos a|planeo|pienso|quiere[ns]? que|pide[ns]? que|dice[ns]? que|quiero|me sal(?:ga|iera)|saldre|mudare|para el|hasta el|favor de)\\b',
    // Chinese
    '预计|明年|期限|最后|必须|之前|以前|要我|要求|叫我|叫我们|打算|准备|计划|将|会搬|要搬|想搬|需要|应该|限期|日前|号前|还没搬|未搬',
    // Filipino
    '\\b(?:dapat|kailangan|pinapaalis|pinapalipat|pinapaalis|paalisin|lumayas|bago (?:ang|mag|sumapit)|lilipat|papasok|aalis|gusto|balak|magmo-?move|hanggang)\\b',
    // Vietnamese
    '\\b(?:phai|truoc ngay|se|du dinh|dinh|yeu cau|bat toi|bat chung toi|muon|han chot|doi toi|chua don|sap|tinh|moi don)\\b',
  ].join('|'),
);

/** Words that mean money came back to the tenant. */
const RETURNED: ByLanguage = {
  en: 'return(?:ed|ing)?\\b(?! (?:the|my|your|our) key)|refund(?:ed|ing|s)?\\b|enclos(?:ed|ing)\\b|sen[dt] (?:me |us )?back|reimburs\\w*|(?:gave|paid|got|get|giv\\w+) (?:me |us |it |only )*back|(?:gave|sent|mailed|paid) (?:me|us)\\b|(?:only|just) (?:got|received)\\b|received (?:back|a check|a cheque)|(?:got|received) \\$',
  es: 'devolvi(?:o|eron)\\b|devuelto|devuelta|regres(?:o|aron|ado)\\b|reembols\\w*|(?:me|nos) (?:dio|dieron|mando|mandaron|envio|enviaron|deposito|depositaron|llego)\\b|recibi\\b|devolucion|abon(?:o|aron)\\b',
  zh: '退(?!租|房)|返还|归还|还(?:了|咗|左|给|返|我)|只(?:给|收到|还)|俾返|畀返|寄(?:了|来|咗)|收到|拿回|攞返|汇回|转回',
  fil: '(?:i?binalik|i?sinauli|i?sinoli|naibalik|nasauli|naisauli|ni-?refund|nag-?refund|na-?refund)(?![^,.]{0,14} susi)|i?binigay|nagpadala|pinadala|ipinadala|natanggap|nakuha',
  vi: 'tra lai(?! (?:chia|nha|phong|can))|hoan (?:lai|tra)|hoan tien|gui lai|chuyen lai|hoan\\b|lay lai|tra duoc|(?:chi|moi|vua) (?:tra|dua|nhan)|da tra|tra (?:cho )?(?:toi|minh|em|chung toi)\\b|nhan (?:lai|duoc)',
};

/** Words that turn those around: "never returned", "quiero que me devuelvan". */
const NOT_RETURNED = new RegExp(
  `(?<![a-z\\d])(?:never|not|[a-z]+n't|(?:did|do|wo|has|have|is)nt|cannot|refus\\w+|without|no|should|must|want\\w*|ask\\w*|request\\w*|demand\\w*|waiting|need\\w*|until|if|will|would|to(?= (?:return|refund|get))|nunca|sin|niega\\w*|quiero|exijo|falta|debe[ns]?|hindi|di|wala\\w*|ayaw|gusto|dapat|kailan|khong|ko|k|hong|chua|chang|muon|doi|phai|bao gio|不|没|没有|未|冇|唔|拒绝|想|要求|应该|要)(?![a-z])[^.,;，。$\\d]{0,24}?(?:${Object.values(RETURNED).join('|')}|devuelv\\w*|devolver\\w*|regres\\w*|ibalik|isauli|ibigay)+`,
  'g',
);

/** Blanks out wording about money that didn't come back, keeping its length. */
export const hideNotReturned = (text: string) =>
  text.replace(NOT_RETURNED, (words) => '_'.repeat(words.length));

/** Costs that aren't the deposit, and aren't money coming back. */
const OTHER_MONEY: ByLanguage = {
  en: 'rent\\b|a month|per month|monthly|/ ?mo|clean|paint|repair|carpet|damage|fee\\b|fees\\b|charg|deduct|bill|owe|cost|kept|keep|withh|took|taking|worth|utilit|fine\\b|invoice|estimate|statement',
  es: 'renta\\b|alquiler|al mes|mensual|limpi|pint|repar|alfombra|dano|cobr|descont|descuent|dedu|cargo|factura|presupuesto|se qued|quit(?:o|aron)|multa|retuv|debe|debo',
  zh: '租金|房租|月租|每月|一个月|清洁|打扫|扣|油漆|维修|修理|地毯|收费|费|罚|账单|赔|加租|租(?!约)',
  fil: 'upa\\b|renta\\b|buwan|linis|paglilinis|pintura|kaltas|kinaltas|ikinaltas|kinaltasan|bawas|ibabawas|binawas|ibinawas|binawasan|singil|siningil|sinisingil|ayos|pagpapaayos|sira|bayad sa',
  vi: 'tien (?:thue )?nha|tien thue|thue nha|moi thang|mot thang|hang thang|/ ?thang|don dep|ve sinh|lau don|son\\b|sua\\b|tham\\b|tru\\b|khau tru|phat\\b|phi\\b|tinh\\b|giu\\b|hoa don',
};
const OTHER_MONEY_ANY = anyOf(OTHER_MONEY);

const whole = (sources: string[]) =>
  new RegExp(`(?<![a-z])(?:${sources.join('|')})`);

/** Paid, or paid back, in several amounts, which nothing here adds up. */
const IN_PARTS = whole([
  '(?:separate|pet deposit|key deposit|installments?|each|twice|(?:two|three|2|3|several) (?:parts|payments|checks|cheques|transfers)|another \\$|plus (?:a |an |another )?\\$|then (?:they )?(?:another )?\\$|and later|partial payments?)(?![a-z])|\\+ ?\\$',
  '(?:(?:dos|tres|2|3) (?:partes|pagos|cheques|abonos|veces)|abonos|otros \\$?\\d|otro deposito|cada uno|(?:luego|despues|mas) (?:otros|\\$|me (?:dio|dieron|mando)))(?![a-z])',
  '分[两二三几开]|两次|两笔|三次|各|另外|先(?:退|付|给|交|还|过|畀|俾)|再(?:退|付|给|交|补|转|过|畀|俾)|又(?:退|付|给|补|转)|补',
  '(?:dalawang|tatlong|2|3) (?:beses|bayad|refund|hulog|tseke|check)|hulog|hati|tig-?\\$|tapos (?:ulit )?\\$|muna(?![a-z])',
  '(?:hai|ba|2|3|mot) lan(?![a-z])|lan (?:dau|1|2|hai|thu)|bo sung|nop them|dong them|coc them|sau do|dot (?:dau|1|2)',
]);

/** The writer isn't sure. */
const UNSURE = whole([
  "not (?:totally |really |100% )?sure|(?:don't|dont|can't|cant|do not|cannot) (?:remember|recall|know)|forg[eo]t|i think|i guess|maybe|probably|approximately|roughly|either|or so(?![a-z])|something like|(?:around|about) \\$?\\d",
  'no (?:me acuerdo|recuerdo|estoy segur|se (?:que|cuanto|cual|si|bien))|creo que|tal vez|quiza|mas o menos|alrededor|aproximad|como (?:el|\\$|unos)',
  '不确定|不记得|记不清|记不得|忘了|大概|左右|好像|可能|差不多|唔记得|唔肯定|唔知系|记唔|不知道是',
  '(?:hindi|di)(?: ko)?(?: na)?(?: ako)? (?:sure|sigurado|alam|maalala|matandaan)|yata|siguro(?![a-z])|mga \\$?\\d|parang',
  '(?:khong|ko|k|chang) (?:nho|chac|ro|biet)|hinh nhu|co le|khoang|chac la',
]);

/** Someone else's, or another home's. */
const NOT_THIS = whole([
  'room ?-?mates?|housemate|neighbor|my (?:friend|sister|brother|cousin|mom|son|daughter|ex)(?![a-z])|(?:previous|other|another|new|next|current) (?:place|apartment|apt|unit|home|house|landlord)',
  'compan[ei]r[oa]|vecin[oa]|mi (?:amig|herman|prim|hij)|otro (?:apart|depa|lugar|cuarto)|(?:apartamento|depa|lugar) (?:nuevo|anterior)|nuevo (?:apart|depa|lugar)',
  '室友|邻居|朋友|同屋|新(?:房|家|公寓|屋|居|租)|另一',
  'kasama ko|kapitbahay|kaibigan|kapatid|bagong|ibang (?:apartment|bahay|unit)|(?:dati|dating|lumang) (?:apartment|unit|bahay)',
  'ban cung phong|hang xom|o chung|(?:can|nha|cho) (?:moi|khac)(?![a-z])',
]);

/** A date that's denied, or only planned. */
const NOT_THAT_DAY = whole([
  "not (?:the|when|my|on|until)(?![a-z])|(?:is|was|did)n't|(?:i'm|we're|i am|we are) (?:moving|leaving)|planned|planning|scheduled|supposed to|deadline|until|lease end|expires?",
  'no (?:es|fue|era) (?:la|el|cuando)|planeaba|pensaba|iba a|ibamos a|plazo|fecha limite|vence|hasta',
  '不是|唔系|原本|本来|到期|会(?:在|喺)|明年|下个?月',
  'hindi (?:yung|iyon|iyan|ito|ang|yun|pa (?:ako|kami))|mag-?mo-?move|balak|plano|sana(?![a-z])|deadline',
  'khong phai|chua (?:don|chuyen)|ke hoach|den ngay|het han|sang nam',
]);

/** Money that's only promised, offered or asked for, or that didn't clear. */
const NOT_PAID = whole([
  "will(?![a-z])|would|[a-z]+'ll|going to|should|must|supposed to|promis|said|says|agreed|offer|wants?(?![a-z])|ask|request|demand|if(?![a-z])|until|settle|claim|told|bounce|cancel",
  'dij(?:o|eron)|dice|prometi|va a|van a|ofrec|quiere|ped[ii]|pidi|deberia|debe|rebot|supuest',
  '答应|承诺|会|将|要求|提出|愿意|想|应该|说|话(?!费)|跳票|退票|未到账',
  'sabi|pangako|nangako|ibabalik|babalik|ibibigay|magbabalik|gusto|alok|dapat|nag-?bounce|daw(?![a-z])|raw(?![a-z])',
  'hua|noi|se(?![a-z])|muon|doi(?![a-z])|de nghi|hen(?![a-z])|phai|bao(?![a-z])',
]);

/** A check that didn't clear. */
const BOUNCED = /bounce|rebot|跳票|退票|空头/;

/** A deposit that's only advertised or asked for. */
const NOT_HELD = whole([
  'advertis|listing|listed|offer|settle|waive|asking for|asks? for|wants? (?:a|me)|would be|requires?|first month|last month|total move-?in|includ',
  'anunci|ofrec|quiere[ns]? (?:un|cobrar)|me pide[n]?|incluy|primer mes',
  '广告|首月|第一个月|包括|连同|一共包',
  'alok|hinihingi|kasama ang|unang buwan',
  'quang cao|doi coc|bao gom|thang dau',
]);

const either = (...patterns: RegExp[]) =>
  new RegExp(patterns.map((p) => `(?:${p.source})`).join('|'));

/** Wording that's clearly English, so 4/5/2026 is April 5. */
const ENGLISH =
  /(?<![a-z'])(?:the|and|my|i|was|they|is|it|you|your|on)(?![a-z'])/;
const NOT_ENGLISH =
  /(?![\u0000-\u007f])\p{L}|(?<![a-z'])(?:mi|mis|que|por|una|pero|fue|los|las|con|ako|ko|ang|ng|yung|namin|kami|mga|hindi|wala|noong|nung|po|toi|khong|nha|tien|cua|ngay|coc|minh|duoc|roi|thang|chu)(?![a-z'])/u;

/** Whether text, through `foldForCues` or not, is plain English. */
export const isEnglish = (text: string) =>
  ENGLISH.test(text.toLowerCase()) && !NOT_ENGLISH.test(text.toLowerCase());

/** Wording for something that's already happened, in English. */
export const PAST =
  /\b(?:moved|vacated|returned|turned in|handed|dropped|gave|left|surrendered)\b/;

const DEPOSIT: ByLanguage = {
  en: '(?:security )?deposit',
  es: '(?:de |del )?(?:deposito|fianza|garantia)',
  zh: '押金|按金|保证金',
  fil: 'deposito|idineposito|nagdeposito',
  vi: '(?:tien )?(?:dat )?coc\\b|the chan|ky quy',
};

/** Only a part of the deposit: "$800 of my deposit". */
export const PART_OF_DEPOSIT =
  /^ ?(?:of|from|out of|off|del|de(?= (?:mi|el|nuestro|su) )|sa|mula sa|galing sa|tu|trong) (?:(?:my|the|our|your|mi|el|nuestro|su|tien|aking|aming) )?(?:security )?(?:deposit|deposito|coc)\b|^ ?(?:of|from|out of) (?:it|that)\b/;

const MOVED_OUT: ByLanguage = {
  en: 'moved[- ]?out|move-?out date|move out date|moveout|move-out was|(?:have )?vacated|surrendered possession|(?:returned|turned in|gave back|handed (?:in|over|back)|dropped off|gave (?:them|him|her|the landlord|my landlord|back)) (?:all )?(?:the |your |my |our )?keys|keys were returned|keys? back|left (?:the|my|our|that) (?:apartment|apt|place|unit|home|house|flat|room)|(?:my|our) last day (?:there|living|in the)|(?:been )?out (?:since|as of)|moved away',
  es: 'me mude\\b(?! (?:a|al|aqui|aca)\\b)|nos mudamos(?! (?:a|al|aqui|aca)\\b)|me sali|nos salimos|sali(?:mos)?\\b|deje (?:el|la|mi)\\b|dejamos (?:el|la)\\b|desocup(?:e|amos)\\b|(?:entreg(?:ue|amos)|devolvi|devolvimos|regrese|regresamos|di) (?:las |mis )?llaves|me fui|nos fuimos|desaloj(?:e|amos)\\b|me mude fuera|fecha de salida|ultimo dia|deje (?:vacio|vacia|la)|dejamos (?:vacio|vacia)|ya no vivo',
  zh: '搬走|搬空|搬[^。，,]{1,2}走|搬出|搬离|搬咗|搬左|搬了(?!进)|迁出|迁离|退租|退房|(?:交|还|退)(?:还|回|返|了|咗|左|出)*(?:钥匙|锁匙)|离开|走咗|钥匙(?:都|也|就)?(?:交|还)',
  fil: 'lumipat|umalis|nag[- ]?move[- ]?out|naka-?move[- ]?out|na-?move[- ]?out|move[- ]?out ko|move[- ]?out namin|(?:i?sinauli|i?binalik|i?sinoli|naisauli|naibalik)[^,.]{0,18} (?:mga )?susi|(?:na)?isoli[^,.]{0,14} (?:susi|keys)|iniwan|last day ko|huling araw|pag-?alis|paglipat',
  vi: 'don (?:ra|di|khoi|nha|het)|da don\\b|chuyen (?:het do )?(?:ra|di|nha|khoi)|doi (?:ra|di|khoi)|roi (?:khoi|nha|can|phong|di)|tra (?:lai )?(?:nha|phong|can|chia|apartment)|(?:giao|nop|dua) (?:lai )?chia|ra khoi|move out|het o|don xong|ban giao',
};

/** Days that aren't the day someone moved out. */
const OTHER_DATE: ByLanguage = {
  en: 'mov(?:ed|ing|e)[- ]?in|lease|signed|dated|notice|letter|emailed|email|texted|text\\b|called|mailed|sent|received|got|inspect|paid|check\\b|invoice|promised|due|walk-?through|asked|fixed|broke|since living|complained',
  es: '(?:me mude|nos mudamos) (?:a|al|aqui|aca)\\b|entr(?:e|amos)\\b|empece|contrato|firm|aviso|carta|fechad|escribi|mande|mando|recibi|pague|pagamos|inspeccion|cheque|renta\\b|cuando (?:me mude|nos mudamos)',
  zh: '搬进|搬入|搬来|入住|住进|起租|签|合同|租约|通知|信|收到|写|寄|发|付|验房|检查',
  fil: 'nag[- ]?move[- ]?in|move[- ]?in|lumipat[^.]{0,12} (?:dito|rito|papasok)|pumasok|nagsimula|pinirmahan|pumirma|kontrata|lease|notice|sulat|abiso|nagbayad|binayaran|natanggap|nag-?email|nag-?text|inspeksyon',
  vi: 'don (?:vao|den|toi)|chuyen (?:vao|den|toi)|vao o|bat dau|ky (?:hop dong|lease)|hop dong|thong bao|thu\\b|giay|nhan|email|nhan tin|nhac|dong\\b|kiem tra',
};

/**
 * Questions that need the right words around a date or amount: "returned
 * keys" is not a refund, and "deposit" alone is not the amount that came back.
 */
export const RULES: Record<string, Rule> = {
  moveOutDate: {
    cues: each(MOVED_OUT),
    other: anyOf(OTHER_DATE),
    strict: true,
    unless: either(NOT_YET, NOT_THAT_DAY, NOT_THIS),
    unlessAnywhere: UNSURE,
    pastOnly: true,
  },
  depositAmount: {
    cues: each(DEPOSIT),
    other: OTHER_MONEY_ANY,
    unless: either(UNSURE, NOT_THIS, NOT_HELD),
    unlessAnywhere: IN_PARTS,
    unlessBefore: anyOf({
      ...RETURNED,
      fil: `${RETURNED.fil}|i?kinaltas|i?binawas|ibabawas`,
      vi: `${RETURNED.vi}|tru\\b`,
    }),
  },
  returnedAmount: {
    cues: each(RETURNED),
    other: OTHER_MONEY_ANY,
    unless: either(UNSURE, NOT_THIS, NOT_PAID),
    unlessAnywhere: either(IN_PARTS, BOUNCED),
  },
  // The date printed on a list of charges isn't the day it arrived.
  statementDate: { cues: [] },
  depositDate: {
    cues: each({
      en: 'deposit|moved in|move-in',
      es: 'deposito|fianza|(?:me mude|nos mudamos) (?:a|al|aqui)\\b|entr(?:e|amos)\\b',
      zh: '押金|按金|搬进|搬入|入住',
      fil: 'deposito|lumipat|nag[- ]?move[- ]?in',
      vi: 'coc\\b|don vao|chuyen vao|vao o',
    }),
    other: anyOf(MOVED_OUT),
    pastOnly: true,
  },
  lossDate: {
    cues: each({
      en: 'lost|lose|service|shut|cut (?:off|back)|took|taken|stopped|removed|broke|since|without|no longer|locked up',
      es: 'desde|sin\\b|cort(?:o|aron)|quit(?:o|aron)|dej(?:o|aron) de|perdi|cerr(?:o|aron)',
      zh: '停|断|没有|没了|冇|取消|关|拆|起',
      fil: 'nawal|wala|tinanggal|inalis|pinutol|simula|mula|isinara|sinara',
      vi: 'mat\\b|cat\\b|bo\\b|khong co|tu ngay|ngung|dong cua|lay mat',
    }),
    unless: NOT_YET,
    pastOnly: true,
  },
};

/** "Last year" makes the year of a date without one uncertain. */
export const LAST_YEAR =
  /last year|去年|旧年|ano pasado|nakaraang taon|noong isang taon|last year|nam ngoai|nam truoc/;
