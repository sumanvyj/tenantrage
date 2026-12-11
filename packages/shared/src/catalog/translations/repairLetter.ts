// Translations of ../repairLetter.ts, shared by the repair guides.

import type { IssueTranslation, TranslatedLocale } from '../../types.ts';

interface Text {
  tenantName: string;
  landlordName: string;
  unitAddress: string;
  problemDescription: string;
  /** Added to the example: the letter is sent in English. */
  inEnglish: string;
  letter: string[];
}

const TEXT: Record<TranslatedLocale, Text> = {
  es: {
    tenantName: 'Su nombre completo',
    landlordName: 'Nombre del propietario o administrador de la propiedad',
    unitAddress: 'Dirección de su vivienda',
    problemDescription:
      '¿Qué hay que arreglar? Diga qué ve, dónde está y más o menos cuándo empezó.',
    inEnglish:
      'La carta se envía en inglés, así que escriba esto en inglés si puede.',
    letter: [
      '{{today}}',
      '',
      'Para: {{landlordName}}',
      'Asunto: Solicitud de reparaciones en {{unitAddress}}',
      '',
      'Estimado/a {{landlordName}}:',
      '',
      'Soy su inquilino/a en {{unitAddress}}. Le escribo para pedirle que arregle lo siguiente:',
      '',
      '{{problemDescription}}',
      '',
      'Por favor, dígame por escrito, lo antes posible, cuándo se arreglará.',
      '',
      'Atentamente,',
      '{{tenantName}}',
    ],
  },
  'zh-Hant': {
    tenantName: '您的全名',
    landlordName: '房東或物業管理人姓名',
    unitAddress: '您的住址',
    problemDescription:
      '有甚麼需要維修？請說明您看到的情況、位置，以及大約何時開始。',
    inEnglish: '這封信會以英文寄出，如果可以，請用英文填寫這一題。',
    letter: [
      '{{today}}',
      '',
      '收件人：{{landlordName}}',
      '主旨：請求維修 {{unitAddress}}',
      '',
      '親愛的 {{landlordName}}：',
      '',
      '我是您在 {{unitAddress}} 的租客。我寫這封信，是想請您維修以下問題：',
      '',
      '{{problemDescription}}',
      '',
      '請盡快以書面告知我何時會修好。',
      '',
      '此致',
      '{{tenantName}}',
    ],
  },
  fil: {
    tenantName: 'Buong pangalan ninyo',
    landlordName: 'Pangalan ng landlord o property manager',
    unitAddress: 'Address ng inyong tirahan',
    problemDescription:
      'Ano ang kailangang ayusin? Sabihin kung ano ang nakikita ninyo, kung nasaan ito, at kung kailan ito humigit-kumulang nagsimula.',
    inEnglish:
      'Ipapadala ang sulat sa Ingles, kaya isulat ito sa Ingles kung kaya ninyo.',
    letter: [
      '{{today}}',
      '',
      'Para kay: {{landlordName}}',
      'Paksa: Kahilingan para sa pagkukumpuni sa {{unitAddress}}',
      '',
      'Mahal na {{landlordName}},',
      '',
      'Ako po ang inyong tenant sa {{unitAddress}}. Sumusulat po ako para hilingin na ayusin ninyo ang sumusunod:',
      '',
      '{{problemDescription}}',
      '',
      'Pakisabi po sa akin nang nakasulat, sa lalong madaling panahon, kung kailan ito maaayos.',
      '',
      'Lubos na gumagalang,',
      '{{tenantName}}',
    ],
  },
  vi: {
    tenantName: 'Họ và tên đầy đủ của quý vị',
    landlordName: 'Tên chủ nhà hoặc người quản lý tòa nhà',
    unitAddress: 'Địa chỉ nhà của quý vị',
    problemDescription:
      'Cần sửa những gì? Hãy cho biết quý vị thấy gì, ở đâu và bắt đầu vào khoảng khi nào.',
    inEnglish:
      'Lá thư được gửi bằng tiếng Anh, nên hãy viết phần này bằng tiếng Anh nếu có thể.',
    letter: [
      '{{today}}',
      '',
      'Kính gửi: {{landlordName}}',
      'Về việc: Yêu cầu sửa chữa tại {{unitAddress}}',
      '',
      'Kính gửi {{landlordName}},',
      '',
      'Tôi là người thuê nhà của quý vị tại {{unitAddress}}. Tôi viết thư này để đề nghị quý vị sửa chữa những vấn đề sau:',
      '',
      '{{problemDescription}}',
      '',
      'Xin vui lòng cho tôi biết bằng văn bản, càng sớm càng tốt, khi nào việc này sẽ được sửa.',
      '',
      'Trân trọng,',
      '{{tenantName}}',
    ],
  },
};

/** `example` is the translation of the guide's own example. */
export function repairLetter(
  locale: TranslatedLocale,
  example: string,
): Pick<IssueTranslation, 'questions' | 'letterTemplate'> {
  const text = TEXT[locale];
  return {
    questions: {
      tenantName: { label: text.tenantName },
      landlordName: { label: text.landlordName },
      unitAddress: { label: text.unitAddress },
      problemDescription: {
        label: text.problemDescription,
        helpText: [example, text.inEnglish].join(
          locale === 'zh-Hant' ? '' : ' ',
        ),
      },
    },
    letterTemplate: text.letter.join('\n'),
  };
}
