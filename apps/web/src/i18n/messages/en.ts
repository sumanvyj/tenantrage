// English UI text: the source every other language is checked against.
// Legal content (issue text) lives in the catalog, not here.

export const en = {
  meta: {
    documentTitle: 'Tenant Rage: California tenant rights',
    description:
      'Free California tenant rights guides in five languages. Answer a few questions to get an action plan and a letter to your landlord.',
    pageTitle: (page: string) => `${page} – Tenant Rage`,
    intakeTitle: (issue: string) => `Make your plan: ${issue}`,
    planTitle: (issue: string) => `Your action plan: ${issue}`,
  },
  language: {
    label: 'Language',
  },
  layout: {
    skipLink: 'Skip to main content',
    methodologyLink: 'How we research the law',
    disclaimer:
      'Tenant Rage gives AI-checked legal information, not legal advice. We are not your lawyer. Laws change, so check official sources or talk to a tenant counselor.',
    disclaimerChecked: (date: string) => `Sources checked on ${date}.`,
  },
  content: {
    aiChecked: (date: string) =>
      `AI-checked on ${date}. Every legal quote in this guide was matched to the official source. No lawyer has reviewed it. Laws change, so read the linked sources or talk to a tenant counselor before you act.`,
    aiCheckedAndConfirmed: (checked: string, confirmed: string) =>
      `AI-checked on ${checked}. Every legal quote in this guide was matched to the official source, and an automatic check last confirmed the quotes are still there on ${confirmed}. No lawyer has reviewed it. Laws change, so read the linked sources or talk to a tenant counselor before you act.`,
    stale: (date: string) =>
      `This guide may be out of date. Its sources were last checked on ${date}, more than three months ago, and no lawyer has reviewed it. Laws change, so check the linked sources or talk to a tenant counselor before you act.`,
    englishOnly: 'This guide is only in English for now.',
    unreviewed:
      'AI translated this guide, and no one has reviewed it. If anything seems unclear, check the English version.',
  },
  places: {
    name: { CA: 'California', SF: 'San Francisco' },
    title: {
      CA: 'California tenant rights',
      SF: 'San Francisco tenant rights',
    },
    inCity: { SF: 'In San Francisco' },
    listTitle: 'Guides by place',
    cityNote:
      'This guide covers California law. Your city may have stronger rules.',
    cityLink: { SF: 'See the San Francisco version' },
    ask: { SF: 'Is your home in San Francisco?' },
    askText: { SF: 'San Francisco has its own rules and help for tenants.' },
  },

  jurisdiction: {
    SF: 'San Francisco law',
    CA: 'California law',
  },
  categories: {
    deposits: 'Deposits',
    rent: 'Rent',
    repairs: 'Repairs',
    'housing-services': 'Housing services',
    privacy: 'Privacy & entry',
    harassment: 'Harassment & lockouts',
  },
  discovery: {
    comingSoonTitle: 'Coming soon',
    comingSoon:
      "We're checking our first guides against the law. Check back soon.",
    heroLine1: 'Know your rights.',
    heroLine2: 'Make them count.',
    tagline: 'Your landlord has lawyers. You have us.',
    searchLabel: "What's your landlord doing?",
    searchPlaceholder: 'Try: kept my deposit, took away parking',
    categoriesLabel: 'Categories',
    issueCount: (n: number) => (n === 1 ? '1 issue' : `${n} issues`),
    featuredTitle: 'Rights you might not know you have',
    matchingTitle: (n: number) =>
      n === 1 ? '1 matching issue' : `${n} matching issues`,
    allTitle: 'All issues',
    empty: 'Nothing matches that yet.',
    clearSearch: 'Clear search',
    urgentBadge: 'Urgent',
  },
  detail: {
    back: '← All issues',
    urgentTitle: 'Get help now',
    urgentText:
      'This can move fast. If anyone is in danger, get emergency help first. Then contact a lawyer or one of the help groups below today.',
    buildTitle: 'Get a plan for your situation.',
    buildText:
      'Answer a few questions to see which steps fit you, and get a letter to your landlord when one could help.',
    buildTextNoLetter: 'Answer a few questions to see which steps fit you.',
    buildButton: 'Make your plan',
    eligibilityTitle: 'When this may apply',
    exceptionsTitle: 'Exceptions',
    stepsTitle: 'What you can do',
    planSteps: 'Your plan shows only the steps that fit your answers.',
    evidenceTitle: 'Evidence to keep',
    helpTitle: 'Where to get help',
    relatedTitle: 'Related guides',
    lawTitle: 'The law',
    checked: (date: string) => `checked ${date}`,
    quotes: (n: number) =>
      `What it says (${n === 1 ? '1 quote' : `${n} quotes`})`,
  },
  intake: {
    back: '← Back to the issue',
    title: 'Make your plan.',
    privacy:
      'Your answers stay on this device and are never sent anywhere. You can delete them at the bottom of this page.',
    required: '(required)',
    fieldRequired: 'Please answer this question.',
    negativeAmount: 'Enter an amount of $0 or more.',
    invalidDate: 'Enter a full date with a four-digit year, 1900 or later.',
    futureDate: 'This date is in the future. Enter the date it happened.',
    yes: 'Yes',
    no: 'No',
    unsure: 'Not sure',
    choose: 'Choose…',
    formError: 'Please answer the required questions marked above.',
    submit: 'Get my action plan',
  },
  plan: {
    back: '← Edit answers',
    title: 'Your action plan',
    applicability: {
      'potentially-applicable': 'This protection may apply to you',
      'exception-identified': 'An exception may apply',
      'needs-more-information': 'We need more information',
      'not-confirmed': "We can't confirm this protection applies right now",
      'seek-legal-help': 'Get legal help now',
    },
    stepsTitle: 'Next steps',
    evidenceTitle: 'Evidence to collect',
    letterTitle: 'Your letter',
    letterHelp:
      "Fill in anything in [brackets] before you send it. Your edits aren't saved, so copy the letter before you leave.",
    letterLabel: 'Letter to your landlord',
    letterEnglishNote:
      'The letter is in English because landlords, courts and government agencies work in English.',
    translationTitle: 'What this letter says',
    translationNote:
      "This translation helps you read the letter. Send the English version above. Any edits you make above won't show up here.",
    copyLetter: 'Copy letter',
    copied: 'Copied.',
    copyLetterFailed:
      "We couldn't copy it automatically. The letter is selected: press Ctrl+C (Cmd+C on Mac).",
    helpTitle: 'Where to get help',
    lawTitle: 'The law',
    copyPlan: 'Copy action plan',
    editAnswers: 'Edit answers',
    startOver: 'Start over',
    planCopied: 'Action plan copied.',
    copyPlanFailed:
      "We couldn't copy it automatically. Select the text on this page to copy it.",
    textHeading: (title: string) => `ACTION PLAN: ${title}`,
    textSteps: 'NEXT STEPS',
    textEvidence: 'EVIDENCE TO COLLECT',
    textHelp: 'WHERE TO GET HELP',
    textSources: 'SOURCES',
    textLetter: 'LETTER',
  },
  engine: {
    urgent:
      'If anyone is in danger, get emergency help first. This situation may also need legal help right away: contact one of the help groups below as soon as you can.',
    noMatch:
      "From your answers, we can't tell for sure if this protection applies to you. A tenant counselor can help you check your situation.",
    missingInfo: (labels: string[]) =>
      `We need more information to tell if this protection applies. Please answer: ${labels.join('; ')}.`,
  },
  saved: {
    openPlan: 'Open my plan',
    addToCalendar: 'Add deadline to calendar',
    unconfirmed: 'Not confirmed yet: finish your answers to check.',
    myCases: 'Your plans',
    addCase: 'Start another plan',
    deleteCase: 'Delete this plan',
    confirmCase:
      "Delete this plan? Your other plans stay. You can't undo this.",
    ask: 'Coming back later? Save your plan, unless you share this device.',
    notNow: 'Not now',
    saved: 'Saved on this device.',
    label: 'Your saved answers',
    tab: 'Your answers are kept in this tab, even if you refresh. Save them to come back later, but not on a shared device.',
    device:
      'Your answers are saved on this device. Anyone who uses it can open them. Safari may delete them after a week without a visit.',
    blocked: "Your browser won't save your answers. A refresh will clear them.",
    keep: 'Save on this device',
    delete: 'Delete everything',
    confirm: "Delete all your plans and answers? You can't undo this.",
    deleted: 'Deleted. This site has none of your answers.',
    deleteFailed:
      "Your browser blocked deleting. Clear this site's data in your browser settings.",
  },
  reader: {
    complaintPlaceholder:
      'Tell us what happened. For example: I moved out October 15 and they still have my $2,400 deposit. There was mold too.',
    /** Not shown in English. */
    ownLanguage: 'You can write in your own language.',
    englishOnly: 'We can only read photos of letters that are in English.',
    /** The two links that are always under the complaint box. */
    gotPapers: 'Got an eviction notice or court papers?',
    lockedOut: 'Locked out, threatened, or utilities shut off?',
    addLetterPhoto: 'Add a photo or PDF of a letter',
    readingPage: (page: number, pages: number) =>
      pages === 1 ? 'Reading…' : `Reading page ${page} of ${pages}…`,
    stop: 'Stop',
    /** A file's name and its page numbers. */
    pdfPages: (file: string, pages: string) => `${file} (p. ${pages})`,
    readFailed: (pages: string) =>
      `We couldn't read this: ${pages}. Try again with a clearer photo in bright light.`,
    hardToRead: (pages: string) =>
      `Hard to read: ${pages}. Check what we found there carefully, or try a closer photo in bright light.`,
    partlyRead: (pages: string) =>
      `Part of this couldn't be read: ${pages}. Add a photo of it so nothing is missed.`,
    pdfLocked: (files: string) =>
      `This PDF needs a password: ${files}. Add a screenshot of it instead.`,
    tooLarge: (files: string) =>
      `Too large to read here: ${files}. Try a smaller file or a screenshot.`,
    tooMany: (pages: string) =>
      `That's more than we can read at once, so we didn't read this: ${pages}. Add photos of any pages that matter.`,
    /** The tenant pressed Stop. */
    notRead: (pages: string) => `Not read: ${pages}.`,
    /** The reader couldn't start on this device; retaking the photo won't help. */
    pdfCantOpen:
      "This device can't open PDFs here. Add a photo or screenshot of the letter instead.",
    deviceCantRead:
      "This device can't read photos here. You can type the answers instead.",
    privacy: 'Nothing you type or add leaves this device.',
    unsorted:
      "We couldn't match that to a guide yet. Add a few more details, or pick a topic below.",
    /** Short status read out by screen readers as the tenant types. */
    matched: (topics: string[]) => `Matched: ${topics.join(', ')}`,
    noGuide: "We don't have a guide for this yet.",
    legalAidLink: 'Find free legal help at LawHelpCA',
    counselorLink: 'Talk to a Rent Board counselor',
    orSearch: 'Or search all issues',
    photoTitle: 'Got a letter from your landlord?',
    photoText:
      "Add photos or a PDF and we'll look for answers for you to check. They stay on your device and are never uploaded.",
    addPhoto: 'Add a photo or PDF',
    noAnswersFound:
      "We didn't find any new answers there. You can fill them in below.",
    fromLetterTitle: 'We found this in what you gave us. Does it look right?',
    missing: 'missing',
    changeAnswer: 'Change an answer',
    questionsLeft: (n: number) =>
      n === 1 ? 'Just 1 question left' : `Just ${n} questions left`,
    checkTitle: 'Check each answer we found',
    checkText:
      'These come from your letter or your own words. We only use the ones you accept.',
    useThis: 'Use this',
    notRight: 'Not right',
    yearAssumed: (year: number) => `no year was given; we assumed ${year}`,
    foundAnswers: 'We found something. Please check it above.',
    pasteTitle: "Or paste the letter's text",
    pasteLabel: 'Text of the letter',
    findAnswers: 'Find answers',
    copyTip:
      'Many phones can copy text from a photo: open the photo, press and hold on the words, choose Copy, then paste it here.',
  },
  timeline: {
    late: (n: number) =>
      `Your landlord's deadline was ${n === 1 ? '1 day' : `${n} days`} ago.`,
    passed: (n: number) =>
      `The deadline passed ${n === 1 ? '1 day' : `${n} days`} ago.`,
    dueToday: "Today is your landlord's deadline.",
    left: (n: number) =>
      `Your landlord has ${n === 1 ? '1 day' : `${n} days`} left.`,
    today: 'Today',
    ifDueToday: "If this deadline applies, today is your landlord's deadline.",
    ifLeft: (n: number) =>
      `If this deadline applies, your landlord has ${n === 1 ? '1 day' : `${n} days`} left.`,
  },
  log: {
    title: 'Keep a log',
    intro: 'Each time something happens, write down:',
    /** In the same order in every language. */
    fields: [
      'Date',
      'Time',
      'What happened, in your own words',
      'Who was there',
      'Proof you kept (photos, messages, letters)',
      'Who you told or asked for help',
    ],
    only: 'Write only what you saw and heard. Don’t write down what a lawyer tells you. Others may see this in a court case.',
    keep: 'Keep it somewhere only you can open, and keep a second copy.',
    sheetTitle: 'My log',
    copy: 'Copy blank log',
    copied: 'Copied. Paste it into your notes or an email to yourself.',
    copyFailed:
      "We couldn't copy it automatically. The log is selected: press Ctrl+C (Cmd+C on Mac).",
    see: 'See the blank log',
    textLabel: 'Blank log to copy',
  },

  rentCheck: {
    title: 'Do the math on your rent increase',
    intro:
      "Type in the numbers from your notice. Nothing you type here is saved or sent, so it's gone if you leave or reload this page.",
    rentNow: 'Monthly rent now, before the increase',
    rentNowHelp:
      'In dollars. Use the full rent, before any temporary discount. Leave out charges billed separately, like utilities.',
    rentAfter: 'Monthly rent after the increase',
    rentAfterHelp: 'Count it the same way.',
    wasLower:
      'Was your rent lower at any time in the 12 months before the new rent starts?',
    wasLowerHelp: "Don't count a temporary discount.",
    lowestRent: 'Lowest monthly rent in those 12 months',
    startDate: 'Date the new rent starts',
    noticeDate: 'Date the notice was handed to you or mailed',
    noticeDateHelp:
      "Leave this blank if you don't know. If it came by mail, use the postmark, and keep the envelope.",
    mailed: 'Did the notice come by mail?',
    submit: 'Do the math',
    amountError: 'Enter an amount of more than $0.',
    higherError: 'This has to be more than your rent now.',
    lowestError: 'This has to be less than your rent now.',
    startError: 'This tool covers rent that starts on April 1, 2024 or later.',
    resultsTitle: 'Your numbers',
    change: (from: string, to: string, by: string, percent: string) =>
      `Your rent goes from ${from} to ${to} a month. That is ${by} more, an increase of ${percent}.`,
    change12: (lowest: string, percent: string) =>
      `Counted from your lowest rent in the 12 months before (${lowest}), the increase is ${percent}. The notice rule and California's rent cap count this way.`,
    unknown12:
      "The notice rule and California's rent cap count from your lowest rent in the 12 months before the new rent starts. Look for old rent receipts or ask a tenant counselor.",
    noticeTitle: 'Notice',
    noticeRule:
      "For month-to-month and other periodic rentals, Civil Code § 827 calls for a written notice, handed to you or mailed. A call, text or email is not enough. It sets a minimum of 30 days' notice when the increase is 10% or less, and 90 days when it is more than 10%, counting every increase in the 12 months before the new rent starts.",
    minimum: {
      30: 'Counted that way, your increase is 10% or less, so that minimum is 30 days. If you had a rent discount in those 12 months, it could be 90. Ask a tenant counselor.',
      90: 'Counted that way, your increase is more than 10%, so that minimum is 90 days. If the rent changed because of a required review of your income or household (recertification), it is 30 days instead.',
    },
    minimumUnknown:
      "The minimum is at least 30 days. Without your rent history, we can't tell if it is 90.",
    noticeMailed:
      'If the notice was mailed, it needs more days: 5 more from inside California, or 10 more from another state. Overnight mail adds fewer.',
    mailedMinimum: (days: number) => `With 5 more, that is ${days} days.`,
    noticeDays: (days: number) =>
      `By the dates you entered, the notice came ${days === 1 ? '1 day' : `${days} days`} before the new rent starts.`,
    fewer: (days: number, minimum: number) =>
      `${days} is fewer than ${minimum}. Take the notice to a tenant counselor before you decide what to do.`,
    noticeLate:
      'By the dates you entered, the notice came after the new rent starts. Check the dates. If they are right, talk to a tenant counselor.',
    noticeOther:
      "These days don't cover a lease with a set end date: ask a tenant counselor about those. Another law or an agreement can require more notice.",
    capTitle: "California's rent cap",
    capRule:
      "California's rent cap (Civil Code § 1947.12) covers many homes and exempts many others. For homes it covers, rent can go up by at most 5% plus the change in the cost of living, and never more than 10%, in any 12 months, in no more than two increases. It counts from the lowest rent in the 12 months before the increase.",
    capYours: (percent: string) =>
      `Counted that way, your increase is ${percent}.`,
    capOverTen:
      'Your increase is more than 10%. Ask a tenant counselor if the cap covers your home.',
    capLink:
      'An increase of less than 10% can still be over the cap. The Attorney General lists the cap for each county. Use the dates that include the day your new rent starts:',
    capLocal:
      'Some cities and counties have lower limits of their own. Ask yours, or a tenant counselor.',
    capEnds:
      "California's rent cap (Civil Code § 1947.12) is set to end on January 1, 2030, before your new rent starts. Ask a tenant counselor what limits apply.",
    foot: 'This is only arithmetic on the numbers you typed. It does not decide whether your increase or notice follows the law. Before you pay less than the notice asks, talk to a tenant counselor or lawyer.',
    copy: 'Copy these numbers',
    city: {
      SF: {
        rentNowHelp:
          'In dollars. Use your base rent, before any temporary discount. Count anything you rent with your home, like parking or storage. Leave out passthroughs and charges that change from month to month.',
        ask: "Is your home under San Francisco's yearly rent limits?",
        askHelp:
          'Many homes in buildings built on or before June 13, 1979 are. Most single-family homes and condos are not if the tenant moved in on or after January 1, 1996. A Rent Board counselor can tell you: 415-252-4600.',
        yes: 'Yes',
        no: 'No, or it is not in San Francisco',
        title: "San Francisco's yearly rent limit",
        ifCovered:
          'This part is only for homes under San Francisco’s yearly rent limits. A Rent Board counselor can tell you if yours is: 415-252-4600.',
        rate: (date: string, percent: string, rent: string, amount: string) =>
          `For rent that starts on ${date}, the yearly increase is ${percent}. On rent of ${rent}, that is ${amount} a month.`,
        over: (by: string, more: string) =>
          `Your increase is ${by} a month, ${more} more than that.`,
        above:
          "A landlord can sometimes add more than the yearly increase, such as increases saved from earlier years (“banked”) or certain costs (“passthroughs”). We don't calculate those. Your landlord must tell you in writing how much is yearly and how much is banked. A Rent Board counselor can check it, and asking the Rent Board to review an increase is free.",
        once: 'A landlord must wait at least 12 months after your last increase to use a yearly or banked one, and must get a rent increase license first.',
        passthrough:
          'If the notice also adds a passthrough, the percentages and notice days here may be too low. Ask a tenant counselor.',
        recent:
          'If your rent already went up in those 12 months, ask a Rent Board counselor before relying on this figure.',
        noRate:
          "We don't have San Francisco's yearly figure for that date. The Rent Board lists them:",
      },
    },
  },
  prompts: {
    title: 'Take it further with an AI chat',
    warningTitle: 'Before you use an AI chat',
    /** Followed by a link to the eviction guide. */
    urgent:
      "Got an eviction notice, court papers or a lockout? Don't start here.",
    urgentLink: 'Get help today.',
    warnings: [
      'An AI chat is not a lawyer. It can be wrong even when it sounds sure. Check what it tells you against this guide, or ask a tenant counselor.',
      "Pasting sends your words to the AI company you choose, and it may keep them. Don't count on the chat being private, or protected the way a talk with a lawyer is.",
      'Leave out names, addresses, phone numbers, account numbers, and anything a lawyer told you. Describe letters in your own words instead of pasting or uploading them.',
      'AI translation can have mistakes, especially with legal words.',
    ],
    /** Followed by a link to the courts' page, which is in English. */
    courts: "California's courts give similar advice:",
    timelineTitle: 'Put your evidence in order',
    timelineText:
      'Copy this prompt into an AI chat you already use. It asks you what happened, then lists it by date with the proof you have, ready to show a tenant counselor.',
    /** This and the other `tells` must match what buildPrompt.ts says. */
    timelineTells: [
      "Only put your story in order. Don't answer legal questions.",
    ],
    prepareTitle: {
      counselor: 'Get ready to talk to a counselor',
      'small-claims': 'Get ready for small claims court',
      'rent-board': 'Get ready to talk to the Rent Board',
    },
    prepareText:
      'Copy this prompt into an AI chat you already use. It asks about your situation, then gives you a short summary, the proof to bring and questions to ask.',
    prepareTells: [
      "Collect your facts and turn legal points into questions. Don't say whether you'd win.",
      'Use only this guide for the law, and never work out a deadline.',
    ],
    tellsTitle: 'What this prompt tells the AI:',
    /** What every prompt tells the AI. */
    tells: [
      'Never suggest holding back rent or ignoring a notice.',
      "Don't ask for your name or address.",
      'If you mention an eviction, a lockout or court papers, stop and send you to legal help.',
    ],
    noInfo:
      'These prompts have none of your information. They are the same for everyone who uses this guide.',
    /** Not shown in English. */
    englishNote:
      'The prompts are in English. They ask the AI to answer in your language.',
    copy: 'Copy prompt',
    copied: 'Copied. Paste it into your AI chat.',
    copyFailed:
      "We couldn't copy it automatically. The prompt is selected: press Ctrl+C (Cmd+C on Mac).",
    see: 'See the prompt',
    textLabel: 'Prompt to copy',
  },
  notFound: {
    title: 'Page not found',
    text: "We couldn't find that page or guide.",
    link: 'See all issues',
  },
  error: {
    title: 'Something went wrong',
    text: 'This page stopped working. Your answers never left this device. Go back to the home page to continue.',
    link: 'Go to the home page',
  },
  feedback: {
    button: 'Send feedback',
    title: 'Send feedback',
    label: 'What went wrong, or what could be better?',
    placeholder: 'A mistake, something confusing, a broken page…',
    privacyGitHub:
      "This opens a public issue on GitHub that anyone can read, and you need a free GitHub account. Don't include your name, address or details about your situation.",
    includeInfo:
      'Include page info (address, language, browser) to help us fix problems',
    showInfo: "See what's included",
    submit: 'Continue on GitHub',
    privacy:
      "We'll post this publicly on GitHub, where anyone can read it. You don't need an account. Don't include your name, address or details about your situation.",
    send: 'Send',
    sending: 'Sending…',
    checking: 'Checking…',
    thanks: 'Thanks! We got your feedback.',
    seeIssue: 'See it on GitHub',
    failed: "We couldn't send that. Try again in a minute.",
    tooMany: "That's a lot of messages at once. Wait a minute and try again.",
    useGitHub: 'Or post it on GitHub yourself (needs a GitHub account)',
    close: 'Close',
  },
};

export type Messages = typeof en;
