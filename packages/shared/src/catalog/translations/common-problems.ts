// Translations for the common-problems slice, keyed by issue id. Merged into the
// issues in ../index.ts. English in the issue itself is the source of truth.

import { repairLetter } from './repairLetter.ts';
import type { IssueTranslations } from './types.ts';

export const translations: IssueTranslations = {
  'eviction-notice': {
    es: {
      reviewedBy: 'ai-only',
      title: 'Recibí un aviso de desalojo o documentos judiciales',
      shortDescription:
        'Su propietario le dio un aviso para pagar o desocupar, o usted recibió documentos judiciales de desalojo.',
      summary:
        'Busque ayuda legal local hoy mismo y no ignore ningún aviso ni documento judicial. Si alguien le entregó en mano documentos judiciales de una demanda de desalojo (unlawful detainer) —una Citación y Demanda (Summons and Complaint)—, por lo general tiene 10 días hábiles judiciales para responder. Los días hábiles judiciales no incluyen fines de semana ni días festivos de los tribunales. Pídale a un abogado que confirme su plazo exacto y qué defensas puede tener.',
      keywords: [
        'desalojo',
        'desalojar',
        'aviso de desalojo',
        'carta de desalojo',
        'aviso de 3 días',
        'aviso de 30 días',
        'aviso de 60 días',
        'pagar o salir',
        'desocupar',
        'papeles de la corte',
        'documentos judiciales',
        'citación',
        'demanda',
        'me quieren sacar',
        'casero me quiere correr',
        'eviction',
      ],
      eligibility: [
        'Usted renta su vivienda en California.',
        'Recibió un aviso por escrito para pagar, corregir algo o desocupar, o recibió documentos judiciales de desalojo.',
      ],
      exceptions: [
        'No todas las viviendas tienen las mismas protecciones contra el desalojo. La ley estatal de causa justa de California tiene reglas de ocupación y exime a algunas propiedades. Si una ley local de causa justa cubre su vivienda, se aplica en lugar de la ley estatal si se adoptó a más tardar el 1 de septiembre de 2019, o si se adoptó o modificó después y cumple los requisitos estatales para considerarse más protectora. Si ninguna ley local de causa justa cubre su vivienda, es posible que la ley estatal sí la cubra. Las dos leyes nunca se aplican a la misma vivienda. Pregúntele a un abogado qué ley se aplica a usted.',
      ],
      actionSteps: [
        {
          title: 'Obtenga ayuda calificada hoy mismo',
          description:
            'Llame a una oficina de ayuda legal o a un abogado. Para encontrar ayuda legal gratuita o de bajo costo cerca de usted, visite www.LawHelpCA.org. Dígales la fecha en que recibió el aviso o los documentos judiciales.',
        },
        {
          title: 'Responda a tiempo si recibió documentos judiciales',
          description:
            'Si alguien le entregó en mano documentos judiciales de desalojo (una Citación y Demanda), por lo general tiene 10 días hábiles judiciales para presentar sus documentos de respuesta. No cuentan los sábados, los domingos ni los días festivos de los tribunales. Si recibió los documentos de otra manera, su plazo puede ser diferente. Comuníquese de inmediato con un servicio de ayuda legal local para confirmar su plazo. Negociar con su propietario no reemplaza presentar su respuesta a tiempo.',
        },
        {
          title:
            'Si alguien le entregó en mano los documentos judiciales: cuente 10 días hábiles judiciales',
          description:
            'Si alguien le entregó en mano los documentos judiciales, o los dejó cerca de usted cuando se negó a recibirlos, tiene 10 días hábiles judiciales para presentar su Contestación (Answer). El día 1 es el día después de recibirlos. No cuente los sábados, los domingos ni los días festivos de los tribunales. Pida a un servicio de ayuda legal local que confirme su plazo exacto.',
        },
        {
          title:
            'Si los documentos judiciales se dejaron con otra persona o se fijaron en su casa, y luego se enviaron por correo',
          description:
            'Si los documentos se entregaron a otra persona en su casa o trabajo, o se fijaron en su casa, y le enviaron una copia por correo, tiene más tiempo: 10 días calendario más 10 días hábiles judiciales después de que la persona que hizo la entrega se los envió por correo. El día 1 es el día después del envío, y la fecha del envío es la fecha del matasellos, así que guarde el sobre. Pida a un servicio de ayuda legal local que confirme su plazo exacto.',
        },
        {
          title:
            'Si han pasado 10 días o más desde que recibió los documentos judiciales',
          description:
            'Es posible que su plazo esté muy cerca o que ya haya vencido: 10 días hábiles judiciales pueden terminar apenas 12 días después de que le entreguen los documentos en mano. Si ya venció y su propietario todavía no ha presentado una Solicitud para Registrar la Rebeldía (Request to Enter Default), es posible que aún pueda presentar una Contestación (Answer), pero debe hacerlo de inmediato. Si no puede conseguir ayuda legal antes de su plazo, llene la Contestación lo mejor que pueda.',
        },
        {
          title:
            'Si recibió un aviso de 3 días para pagar la renta o desocupar',
          description:
            'El día 1 es el día después de recibir el aviso. Luego cuente 3 días, sin contar los sábados, los domingos ni los días festivos de los tribunales. Este aviso solo puede incluir renta atrasada, no cargos como recargos por pago tardío, cargos por cheques sin fondos ni servicios públicos, y no es válido si pide más de lo que usted debe. Si está de acuerdo en que debe la renta y paga la cantidad completa que pide el aviso antes del plazo, su propietario no debería iniciar un caso de desalojo. Si la cantidad parece incorrecta, busque ayuda legal antes del plazo.',
        },
        {
          title:
            'Si recibió un aviso de 3 días para corregir un problema o desocupar',
          description:
            'El día 1 es el día después de recibir el aviso. Luego cuente 3 días, sin contar los sábados, los domingos ni los días festivos de los tribunales. El aviso debe pedirle que corrija el problema en 3 días o que desocupe. Si está de acuerdo con el aviso y corrige el problema antes del plazo, su propietario no debería iniciar un caso de desalojo. Si la Ley de Protección al Inquilino de California (Tenant Protection Act) cubre su vivienda, su propietario debe darle este aviso antes de darle un aviso de 3 días para desocupar que no le permita corregir el problema.',
        },
        {
          title:
            'Si recibió un aviso de 3 días para desocupar, sin la opción de pagar o corregir',
          description:
            'El día 1 es el día después de recibir el aviso. Luego cuente 3 días, incluidos los fines de semana y los días festivos. Si el último día cae en fin de semana o día festivo, el plazo es el siguiente día hábil. El plazo no es una fecha en la que deba haberse ido: su propietario todavía tiene que ganar un caso judicial antes de que un alguacil (sheriff) pueda obligarlo a irse. Si la Ley de Protección al Inquilino de California (Tenant Protection Act) cubre su vivienda, por lo general su propietario primero debe darle un aviso que le permita corregir el problema. Pregunte a un servicio de ayuda legal si su aviso es válido.',
        },
        {
          title: 'Si recibió un aviso de 30, 60 o 90 días',
          description:
            'Según los tribunales, un propietario usa un aviso de 30 días para terminar un arrendamiento de mes a mes si usted ha rentado por menos de un año, y un aviso de 60 días si ha rentado por un año o más. Pero en algunos casos bastan 30 días, por ejemplo cuando otro inquilino o residente ha vivido allí menos de un año. Los tribunales describen un aviso de 90 días que se usa para viviendas de Section 8. Muchos propietarios necesitan una causa justa para terminar un arrendamiento. Si la ley se aplica, el aviso debe indicar la causa justa, y es posible que su propietario tenga que darle dinero para ayudarle a mudarse (asistencia para la reubicación).',
        },
        {
          title:
            'Si su propietario le dijo que se fuera pero no le dio nada por escrito',
          description:
            'Su propietario debe darle un aviso por escrito antes de poder pedirle a un juez que le ordene desocupar. Los tribunales dicen que es posible que no se necesite un aviso si usted tenía un contrato de arrendamiento por un plazo fijo y terminó, si avisó que se mudaría pero no se fue, o si vive donde trabaja y su empleo terminó. Aun así, la única manera legal de desalojar a un inquilino es mediante un caso judicial. Si recibe documentos judiciales (una Citación y Demanda), por lo general tiene solo 10 días hábiles judiciales para responder. Busque ayuda legal de inmediato.',
        },
        {
          title: 'Si recibió un aviso, no documentos judiciales',
          description:
            'Un aviso no es un formulario judicial. Pero si no hace lo que dice antes del plazo, su propietario puede iniciar un caso judicial para desalojarlo, y usted recibirá una copia de los documentos judiciales. Si eso sucede, por lo general tiene solo 10 días hábiles judiciales para responder; de lo contrario, el juez puede decidir el caso sin escucharlo. Busque ayuda legal de inmediato. Si pierde en el tribunal, un alguacil (sheriff) puede obligarlo a dejar su vivienda.',
        },
        {
          title:
            'Si su propietario cambió las cerraduras, sacó sus pertenencias o cortó los servicios públicos',
          description:
            'Si está en peligro, llame al 911. La única manera legal de desalojar a un inquilino es mediante un caso judicial. Lea la guía “Mi propietario me cerró el acceso, me cortó los servicios o me está amenazando” y cuéntele lo que pasó a la ayuda legal a la que llame.',
        },
        {
          title:
            'Pregúntele a un abogado si el motivo del desalojo está permitido',
          description:
            'Pregúntele a un abogado si California Civil Code § 1946.2 o una ley local de causa justa cubre su vivienda, y si el motivo y el aviso de su propietario cumplen con esa ley. La ley de California tiene reglas de ocupación y exime a algunas propiedades. La ley estatal y una ley local de causa justa no se aplican ambas a la misma propiedad.',
        },
      ],
      evidenceChecklist: [
        'Todas las páginas del aviso o de los documentos judiciales',
        'La fecha en que recibió los documentos y cómo se los entregaron',
        'Su contrato de arrendamiento y comprobantes de pago de renta',
        'Mensajes con su propietario',
        'Si le enviaron documentos judiciales por correo, el sobre con su matasellos',
      ],
      questions: {
        papers: {
          label: '¿Qué recibió?',
          helpText:
            'Si recibió documentos judiciales, elija esa opción, aunque también haya recibido antes un aviso.',
          options: {
            court:
              'Documentos judiciales: una Citación y Demanda (Summons and Complaint), es decir, un caso judicial de desalojo, también llamado demanda de desalojo (unlawful detainer)',
            pay: 'Un aviso de 3 días para pagar la renta o desocupar (pay or quit)',
            fix: 'Un aviso de 3 días para corregir un problema o desocupar (perform covenants or quit)',
            quit3:
              'Un aviso de 3 días para desocupar, sin la opción de pagar o corregir',
            end: 'Un aviso de 30, 60 o 90 días para desocupar',
            verbal: 'Nada por escrito: mi propietario me dijo que me fuera',
            other: 'Otra cosa, o no estoy seguro',
          },
        },
        howServed: {
          label: 'Si recibió documentos judiciales: ¿cómo los recibió?',
          options: {
            handed:
              'Alguien me los entregó en mano, o los dejó cerca de mí cuando me negué a recibirlos',
            left: 'Se los dieron a otra persona en mi casa o trabajo, o los fijaron en mi casa, y me enviaron una copia por correo',
            other: 'De otra manera, o no estoy seguro',
          },
        },
        papersDate: {
          label:
            'Si recibió documentos judiciales: la fecha en que los recibió',
          helpText:
            'Si se los enviaron por correo después de dejarlos o fijarlos en su casa, guarde el sobre: la fecha del matasellos es importante.',
        },
        lockedOut: {
          label:
            '¿Su propietario cambió las cerraduras, sacó sus pertenencias o cortó sus servicios públicos?',
        },
      },
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '我收到迫遷通知或法院文件',
      shortDescription:
        '您的房東給了您一份付款或搬走的通知，或者您收到了迫遷案的法院文件。',
      summary:
        '請今天就尋求當地法律協助，切勿忽略任何通知或法院文件。如果有人親手交給您迫遷法院文件（傳票及訴狀 (Summons and Complaint)，即迫遷訴訟／非法佔用訴訟 (unlawful detainer)），您通常有 10 個法院工作日作出回應。法院工作日不包括週末或法院假期。請諮詢律師，確認您的準確期限及您可能擁有的抗辯理由。',
      keywords: [
        '驅逐',
        '迫遷',
        '趕走',
        '驅逐通知',
        '迫遷通知',
        '收樓',
        '搬走通知',
        '三天通知',
        '3天通知',
        '30天通知',
        '60天通知',
        '交租或搬走',
        '法院文件',
        '法庭傳票',
        '傳票',
        '訴狀',
      ],
      eligibility: [
        '您在加州租住住所。',
        '您收到一份書面通知，要求您付款、改正問題或搬走，或者您收到了迫遷法院文件。',
      ],
      exceptions: [
        '並非所有住所都享有相同的迫遷保障。加州全州的正當理由迫遷法設有居住條件規定，並豁免部分物業。如果當地的正當理由法例涵蓋您的住所，而該法例在 2019 年 9 月 1 日或之前通過，或在其後通過或修訂並符合州法所訂「保障更大」的條件，便會取代州法適用。如果沒有當地的正當理由法例涵蓋您的住所，州法仍可能涵蓋。兩者不會同時適用於同一住所。請諮詢律師哪項法律適用於您。',
      ],
      actionSteps: [
        {
          title: '今天就尋求合資格的協助',
          description:
            '請致電法律援助機構或律師。如要尋找您附近的免費或低收費法律援助，請瀏覽 www.LawHelpCA.org。告訴他們您收到通知或法院文件的日期。',
        },
        {
          title: '如收到法院文件，請準時回應',
          description:
            '如果有人親手交給您迫遷法院文件（傳票及訴狀），您通常有 10 個法院工作日提交回應文件。星期六、星期日及法院假期不計算在內。如果您是以其他方式收到文件，您的期限可能會不同。請立即聯絡當地法律協助以確認期限。與房東商討或談判並不能替代準時提交回應。',
        },
        {
          title: '如果有人親手交給您法院文件：計算 10 個法院工作日',
          description:
            '如果有人親手交給您法院文件，或在您拒絕接收時把文件放在您附近，您有 10 個法院工作日提交答辯書 (Answer)。第 1 天是您收到文件的翌日。星期六、星期日及法院假期不計算在內。請聯絡當地法律協助，確認您的準確期限。',
        },
        {
          title: '如果法院文件交給了其他人或張貼在您的住所，然後再郵寄給您',
          description:
            '如果文件交給了您住所或工作地點的其他人，或張貼在您的住所，並有一份副本郵寄給您，您會有較多時間：在送達人寄出文件後的 10 個日曆日，再加 10 個法院工作日。第 1 天是寄出日期的翌日，而寄出日期就是郵戳日期，所以請保留信封。請聯絡當地法律協助，確認您的準確期限。',
        },
        {
          title: '如果您收到法院文件已有 10 天或以上',
          description:
            '您的期限可能已非常接近，甚至可能已經過了：如果文件是親手交給您的，10 個法院工作日最快可在 12 天後屆滿。如果期限已過，而您的房東還未提交缺席登錄申請 (Request to Enter Default)，您可能仍然可以提交答辯書 (Answer)，但必須立即辦理。如果您未能在期限前取得法律協助，請盡力填寫答辯書。',
        },
        {
          title: '如果您收到 3 天交租或搬走通知',
          description:
            '第 1 天是您收到通知的翌日。然後計算 3 天，星期六、星期日及法院假期不計算在內。這種通知只可包括過期未付的租金，不可包括其他費用，例如逾期費、退票費或水電煤氣費；如果通知要求的金額多於您所欠的，通知便無效。如果您同意自己欠租，並在期限前付清通知要求的全部金額，您的房東不應展開迫遷案。如果金額看來不對，請在期限前尋求法律協助。',
        },
        {
          title: '如果您收到 3 天改正問題或搬走通知',
          description:
            '第 1 天是您收到通知的翌日。然後計算 3 天，星期六、星期日及法院假期不計算在內。通知必須要求您在 3 天內改正問題或搬走。如果您同意通知內容，並在期限前改正問題，您的房東不應展開迫遷案。如果加州《租客保護法》(Tenant Protection Act) 涵蓋您的住所，您的房東必須先給您這份通知，才可以給您不讓您改正問題的 3 天搬走通知。',
        },
        {
          title: '如果您收到 3 天搬走通知，沒有交租或改正問題的選擇',
          description:
            '第 1 天是您收到通知的翌日。然後計算 3 天，包括週末及假期。如果最後一天是週末或假期，期限便是下一個工作日。這個期限並不是您必須搬走的日子：您的房東仍須在法院案件中勝訴，治安官 (sheriff) 才可以強制您離開。如果加州的《租客保障法》(Tenant Protection Act) 涵蓋您的住所，您的房東通常必須先給您一份讓您改正問題的通知。請向法律協助查詢您收到的通知是否有效。',
        },
        {
          title: '如果您收到 30 天、60 天或 90 天通知',
          description:
            '法院指出，如果您租住少於一年，房東會用 30 天通知終止按月租約；如果您已租住一年或以上，則用 60 天通知。但在某些情況下，30 天通知已經足夠，例如另一位租客或住客在該處居住少於一年。法院也介紹了用於 Section 8 房屋的 90 天通知。很多房東需要正當理由才可終止租約。如果該法律適用，通知必須列明正當理由，而您的房東可能須給您搬遷補助金 (relocation assistance)，幫助您搬家。',
        },
        {
          title: '如果房東叫您搬走，但沒有給您任何書面文件',
          description:
            '您的房東必須先給您書面通知，才可以要求法官命令您搬走。法院指出，在以下情況可能不需要通知：您有固定期限的租約而租約已經結束；您已通知會搬走但沒有離開；或您住在工作地點而工作已經結束。即使如此，迫遷租客唯一合法的方法是透過法院案件。如果您收到法院文件（傳票及訴狀），您通常只有 10 個法院工作日作出回應。請立即尋求法律協助。',
        },
        {
          title: '如果您收到的是通知，而不是法院文件',
          description:
            '通知不是法院表格。但如果您沒有在期限前照通知去做，您的房東可以展開法院案件迫遷您，而您會收到法院文件的副本。如果發生這種情況，您通常只有 10 個法院工作日作出回應，否則法官可以在沒有聽取您意見的情況下就案件作出決定。請立即尋求法律協助。如果您在法院敗訴，治安官 (sheriff) 可以強制您離開住所。',
        },
        {
          title: '如果您的房東換了鎖、搬走您的物品或切斷水電煤氣',
          description:
            '如果您有危險，請致電 911。迫遷租客唯一合法的方法是透過法院案件。請閱讀指南「我的房東把我鎖在門外、切斷水電或威脅我」，並把發生的事告訴您致電的法律協助機構。',
        },
        {
          title: '諮詢律師該迫遷理由是否合法',
          description:
            '請諮詢律師，了解 California Civil Code § 1946.2 或當地的正當理由法例是否涵蓋您的住所，以及您房東的理由和通知是否符合該法律。加州法律設有居住條件規定，並豁免部分物業。州法和當地的正當理由法例不會同時適用於同一物業。',
        },
      ],
      evidenceChecklist: [
        '通知或法院文件的每一頁',
        '您收到文件的日期及送達方式',
        '您的租約及交租證明',
        '您與房東之間的訊息紀錄',
        '如果法院文件是郵寄給您的，附有郵戳的信封',
      ],
      questions: {
        papers: {
          label: '您收到了甚麼？',
          helpText:
            '如果您收到法院文件，即使您之前也收到過通知，請選擇法院文件。',
          options: {
            court:
              '法院文件：傳票及訴狀 (Summons and Complaint)，即迫遷法院案件，又稱迫遷訴訟（非法佔用訴訟 (unlawful detainer)）',
            pay: '3 天交租或搬走通知 (pay or quit)',
            fix: '3 天改正問題或搬走通知 (perform covenants or quit)',
            quit3: '3 天搬走通知，沒有交租或改正問題的選擇',
            end: '30 天、60 天或 90 天搬走通知',
            verbal: '沒有書面文件：房東只是口頭叫我搬走',
            other: '其他，或我不確定',
          },
        },
        howServed: {
          label: '如果您收到法院文件：您是怎樣收到的？',
          options: {
            handed: '有人親手交給我，或在我拒絕接收時放在我附近',
            left: '文件交給了我住所或工作地點的其他人，或張貼在我的住所，並有一份副本郵寄給我',
            other: '其他方式，或我不確定',
          },
        },
        papersDate: {
          label: '如果您收到法院文件：您收到文件的日期',
          helpText:
            '如果文件在留下或張貼後再郵寄給您，請保留信封：郵戳日期很重要。',
        },
        lockedOut: {
          label: '您的房東有沒有換鎖、搬走您的物品，或切斷您的水電煤氣？',
        },
      },
    },
    fil: {
      reviewedBy: 'ai-only',
      title: 'Nakatanggap ako ng abiso ng eviction o mga papeles ng korte',
      shortDescription:
        'Binigyan kayo ng inyong landlord ng abiso na magbayad o umalis, o nakatanggap kayo ng mga papeles ng korte para sa eviction.',
      summary:
        'Humingi ng lokal na legal na tulong ngayong araw, at huwag balewalain ang anumang abiso o papeles ng korte. Kung may nag-abot sa inyo nang personal ng mga papeles ng korte para sa eviction (Summons and Complaint para sa kaso ng eviction / unlawful detainer), karaniwan ay mayroon kayong 10 araw ng korte para sumagot. Hindi kasama sa mga araw ng korte ang mga weekend o pista opisyal ng korte. Magtanong sa isang abogado para matiyak ang inyong eksaktong deadline at kung anong mga depensa ang maaaring mayroon kayo.',
      keywords: [
        'eviction',
        'pagpapaalis',
        'palayasin',
        'pinapaalis',
        'abiso ng pagpapaalis',
        'eviction notice',
        '3-day notice',
        '30-day notice',
        '60-day notice',
        'magbayad o umalis',
        'papeles ng korte',
        'summons',
        'unlawful detainer',
        'korte',
      ],
      eligibility: [
        'Nangungupahan kayo ng tirahan sa California.',
        'Nakatanggap kayo ng nakasulat na abiso na magbayad, ayusin ang isang bagay o umalis, o nakatanggap kayo ng mga papeles ng korte para sa eviction.',
      ],
      exceptions: [
        'Hindi lahat ng tirahan ay may parehong proteksyon laban sa eviction. Ang batas ng estado ng California tungkol sa makatwirang dahilan (just cause) ay may mga patakaran sa paninirahan at may mga ari-ariang hindi sakop nito. Kung sakop ng isang lokal na batas sa makatwirang dahilan ang inyong tirahan, ito ang naaangkop sa halip na ang batas ng estado kung pinagtibay ito noong Setyembre 1, 2019 o mas maaga, o kung pinagtibay o binago ito pagkatapos noon at natutugunan nito ang mga kondisyon ng estado para ituring na mas nagbibigay-proteksyon. Kung walang lokal na batas sa makatwirang dahilan na sumasakop sa inyong tirahan, maaaring sakop ito ng batas ng estado. Hindi kailanman sabay na naaangkop ang dalawa sa iisang tirahan. Magtanong sa abogado kung aling batas ang naaangkop sa inyo.',
      ],
      actionSteps: [
        {
          title: 'Humingi ng kwalipikadong tulong ngayong araw',
          description:
            'Tumawag sa isang legal aid office o abogado. Para makahanap ng libre o murang legal na tulong na malapit sa inyo, pumunta sa www.LawHelpCA.org. Sabihin sa kanila ang petsa kung kailan ninyo natanggap ang abiso o mga papeles ng korte.',
        },
        {
          title:
            'Sumagot sa tamang oras kung nakatanggap kayo ng mga papeles ng korte',
          description:
            'Kung may nag-abot sa inyo nang personal ng mga papeles ng korte para sa eviction (Summons and Complaint), karaniwan ay mayroon kayong 10 araw ng korte para maghain ng inyong mga papeles ng sagot. Hindi kasama ang mga Sabado, Linggo at pista opisyal ng korte. Kung natanggap ninyo ang mga papeles sa ibang paraan, maaaring iba ang inyong deadline. Makipag-ugnayan kaagad sa lokal na legal na tulong para kumpirmahin ang inyong deadline. Ang pakikipag-usap o pakikipagkasundo sa inyong landlord ay hindi pumapalit sa paghahain ng inyong sagot sa tamang oras.',
        },
        {
          title:
            'Kung may nag-abot sa inyo ng mga papeles ng korte: bilangin ang 10 araw ng korte',
          description:
            'Kung may nag-abot sa inyo ng mga papeles ng korte, o iniwan ang mga ito malapit sa inyo nang tumanggi kayong tanggapin, mayroon kayong 10 araw ng korte para maghain ng inyong Answer (ang sagot ninyo sa korte). Ang unang araw ay ang araw pagkatapos ninyong matanggap ang mga ito. Huwag bilangin ang mga Sabado, Linggo at pista opisyal ng korte. Magtanong sa lokal na legal na tulong para kumpirmahin ang inyong eksaktong deadline.',
        },
        {
          title:
            'Kung iniwan sa ibang tao o idinikit ang mga papeles ng korte, at saka ipinadala sa koreo',
          description:
            'Kung ibinigay ang mga papeles sa ibang tao sa inyong bahay o trabaho, o idinikit sa inyong bahay, at may kopyang ipinadala sa inyo sa koreo, mas mahaba ang inyong oras: 10 araw sa kalendaryo at dagdag na 10 araw ng korte matapos itong ipadala sa koreo ng naghatid. Ang unang araw ay ang araw pagkatapos ng pagpapadala, at ang petsa ng pagpapadala ay ang petsa ng postmark, kaya itago ang sobre. Magtanong sa lokal na legal na tulong para kumpirmahin ang inyong eksaktong deadline.',
        },
        {
          title:
            'Kung 10 araw o higit pa na mula nang matanggap ninyo ang mga papeles ng korte',
          description:
            'Maaaring napakalapit na ng inyong deadline, o lumipas na ito: ang 10 araw ng korte ay maaaring matapos 12 araw lang matapos iabot sa inyo ang mga papeles. Kung lumipas na ito at hindi pa naghahain ang inyong landlord ng Request to Enter Default, maaaring makapaghain pa rin kayo ng Answer, pero kailangan ninyo itong gawin kaagad. Kung hindi kayo makakuha ng legal na tulong bago ang inyong deadline, sagutan ang Answer sa abot ng inyong makakaya.',
        },
        {
          title:
            'Kung nakatanggap kayo ng 3-day notice na magbayad ng upa o umalis',
          description:
            'Ang unang araw ay ang araw pagkatapos ninyong matanggap ang abiso. Pagkatapos, bilangin ang 3 araw, nang hindi binibilang ang mga Sabado, Linggo at pista opisyal ng korte. Ang abisong ito ay maaari lamang magsama ng upa na hindi pa nababayaran at lampas na sa takdang petsa, hindi mga singil gaya ng late fee, singil sa tumalbog na tseke o mga utility, at hindi ito balido kung humihingi ito ng higit sa utang ninyo. Kung sang-ayon kayo na may utang kayong upa at binayaran ninyo nang buo ang halagang hinihingi ng abiso bago ang deadline, hindi dapat magsimula ang inyong landlord ng kaso ng eviction. Kung mukhang mali ang halaga, humingi ng legal na tulong bago ang deadline.',
        },
        {
          title:
            'Kung nakatanggap kayo ng 3-day notice na ayusin ang isang problema o umalis',
          description:
            'Ang unang araw ay ang araw pagkatapos ninyong matanggap ang abiso. Pagkatapos, bilangin ang 3 araw, nang hindi binibilang ang mga Sabado, Linggo at pista opisyal ng korte. Dapat hilingin ng abiso na ayusin ninyo ang problema sa loob ng 3 araw o umalis. Kung sang-ayon kayo sa abiso at naayos ninyo ang problema bago ang deadline, hindi dapat magsimula ang inyong landlord ng kaso ng eviction. Kung sakop ng Tenant Protection Act ng California ang inyong tirahan, dapat ibigay muna ng inyong landlord ang abisong ito bago kayo bigyan ng 3-day notice na umalis na hindi nagbibigay ng pagkakataong ayusin ang problema.',
        },
        {
          title:
            'Kung nakatanggap kayo ng 3-day notice na umalis, nang walang opsiyong magbayad o mag-ayos',
          description:
            'Ang unang araw ay ang araw pagkatapos ninyong matanggap ang abiso. Pagkatapos, bilangin ang 3 araw, kasama ang mga weekend at pista opisyal. Kung weekend o pista opisyal ang huling araw, ang deadline ay ang susunod na araw ng trabaho (business day). Hindi ito ang petsa kung kailan kailangan na ninyong nakaalis: kailangan pang manalo ng inyong landlord sa kaso sa korte bago kayo mapaalis ng sheriff. Kung sakop ng Tenant Protection Act ng California ang inyong tirahan, karaniwang kailangan munang magbigay ang inyong landlord ng abiso na nagbibigay sa inyo ng pagkakataong ayusin ang problema. Magtanong sa legal na tulong kung balido ang inyong abiso.',
        },
        {
          title: 'Kung nakatanggap kayo ng 30-, 60- o 90-day notice',
          description:
            'Ayon sa mga korte, gumagamit ang landlord ng 30-day notice para tapusin ang buwanang (month-to-month) upahan kung wala pang isang taon kayong nangungupahan, at ng 60-day notice kung isang taon o higit pa na kayong nangungupahan. Pero sa ilang kaso, sapat na ang 30 araw, halimbawa kung may ibang tenant o residente na wala pang isang taong nakatira roon. Inilalarawan ng mga korte ang 90-day notice na ginagamit para sa Section 8 na pabahay. Maraming landlord ang nangangailangan ng makatwirang dahilan (just cause) para tapusin ang upahan. Kung naaangkop ang batas, dapat nakasaad sa abiso ang makatwirang dahilan, at maaaring kailanganin ng inyong landlord na bigyan kayo ng pera para makatulong sa paglipat (relocation assistance).',
        },
        {
          title:
            'Kung sinabihan kayo ng inyong landlord na umalis pero walang ibinigay na nakasulat',
          description:
            'Dapat kayong bigyan ng inyong landlord ng nakasulat na abiso bago sila makahiling sa hukom na paalisin kayo. Ayon sa mga korte, maaaring hindi kailangan ng abiso kung may kontrata ng upa (lease) kayo para sa takdang panahon at natapos na ito, kung nagbigay kayo ng abiso na aalis pero hindi kayo umalis, o kung nakatira kayo kung saan kayo nagtatrabaho at natapos ang inyong trabaho. Kahit ganoon, ang tanging legal na paraan para mag-evict ng tenant ay sa pamamagitan ng kaso sa korte. Kung nakatanggap kayo ng mga papeles ng korte (Summons and Complaint), karaniwan ay 10 araw ng korte lang ang mayroon kayo para sumagot. Humingi kaagad ng legal na tulong.',
        },
        {
          title: 'Kung abiso ang natanggap ninyo, hindi mga papeles ng korte',
          description:
            'Ang abiso ay hindi isang form ng korte. Pero kung hindi ninyo gagawin ang sinasabi nito bago ang deadline, maaaring magsimula ang inyong landlord ng kaso sa korte para i-evict kayo, at makakatanggap kayo ng kopya ng mga papeles ng korte. Kung mangyari iyon, karaniwan ay 10 araw ng korte lang ang mayroon kayo para sumagot, o maaaring magpasya ang hukom sa kaso nang hindi kayo naririnig. Humingi kaagad ng legal na tulong. Kung matalo kayo sa korte, maaaring paalisin kayo ng sheriff sa inyong tirahan.',
        },
        {
          title:
            'Kung pinalitan ng inyong landlord ang mga kandado, inalis ang inyong mga gamit o pinutol ang mga utility',
          description:
            'Kung nasa panganib kayo, tumawag sa 911. Ang tanging legal na paraan para mag-evict ng tenant ay sa pamamagitan ng kaso sa korte. Basahin ang gabay na “Ikinandado ako ng landlord ko sa labas, pinutol ang utilities ko, o pinagbabantaan ako”, at sabihin sa legal na tulong na tatawagan ninyo kung ano ang nangyari.',
        },
        {
          title:
            'Magtanong sa abogado kung pinapayagan ang dahilan ng eviction',
          description:
            'Magtanong sa abogado kung sakop ng California Civil Code § 1946.2 o ng isang lokal na batas sa makatwirang dahilan (just cause) ang inyong tirahan, at kung sumusunod sa batas na iyon ang dahilan at abiso ng inyong landlord. Ang batas ng California ay may mga patakaran sa paninirahan at may mga ari-ariang hindi sakop nito. Hindi sabay na naaangkop sa iisang ari-arian ang batas ng estado at ang lokal na batas sa makatwirang dahilan.',
        },
      ],
      evidenceChecklist: [
        'Bawat pahina ng abiso o mga papeles ng korte',
        'Ang petsa kung kailan ninyo natanggap ang mga papeles at kung paano ito inihatid',
        'Ang inyong kontrata ng upa at mga patunay ng pagbabayad ng upa',
        'Mga mensahe sa pagitan ninyo at ng inyong landlord',
        'Kung ipinadala sa inyo sa koreo ang mga papeles ng korte, ang sobre na may postmark nito',
      ],
      questions: {
        papers: {
          label: 'Ano ang natanggap ninyo?',
          helpText:
            'Kung nakatanggap kayo ng mga papeles ng korte, iyon ang piliin, kahit nakatanggap din kayo ng abiso bago nito.',
          options: {
            court:
              'Mga papeles ng korte: isang Summons at isang Complaint (kaso ng eviction sa korte, tinatawag ding unlawful detainer)',
            pay: '3-day notice na magbayad ng upa o umalis (pay or quit)',
            fix: '3-day notice na ayusin ang isang problema o umalis (perform covenants or quit)',
            quit3:
              '3-day notice na umalis, nang walang opsiyong magbayad o mag-ayos',
            end: '30-, 60- o 90-day notice na umalis',
            verbal:
              'Walang nakasulat: sinabihan lang ako ng landlord ko na umalis',
            other: 'Iba pa, o hindi ako sigurado',
          },
        },
        howServed: {
          label:
            'Kung nakatanggap kayo ng mga papeles ng korte: paano ninyo natanggap ang mga ito?',
          options: {
            handed:
              'May nag-abot nito sa akin, o iniwan ito malapit sa akin nang tumanggi akong tanggapin',
            left: 'Ibinigay ito sa ibang tao sa bahay o trabaho ko, o idinikit sa bahay ko, at may kopyang ipinadala sa akin sa koreo',
            other: 'Sa ibang paraan, o hindi ako sigurado',
          },
        },
        papersDate: {
          label:
            'Kung nakatanggap kayo ng mga papeles ng korte: ang petsa kung kailan ninyo natanggap ang mga ito',
          helpText:
            'Kung ipinadala ang mga ito sa koreo matapos iwan o idikit, itago ang sobre: mahalaga ang petsa ng postmark.',
        },
        lockedOut: {
          label:
            'Pinalitan ba ng inyong landlord ang mga kandado, inalis ang inyong mga gamit, o pinutol ang inyong mga utility?',
        },
      },
    },
    vi: {
      reviewedBy: 'ai-only',
      title: 'Tôi nhận được thông báo trục xuất hoặc giấy tờ tòa án',
      shortDescription:
        'Chủ nhà đã đưa cho quý vị thông báo yêu cầu trả tiền hoặc dọn ra ngoài, hoặc quý vị đã nhận được giấy tờ tòa án về vụ kiện trục xuất.',
      summary:
        'Hãy tìm trợ giúp pháp lý tại địa phương ngay hôm nay và đừng bỏ qua bất kỳ thông báo hay giấy tờ tòa án nào. Nếu có người trao tận tay cho quý vị giấy tờ tòa án về việc trục xuất (Giấy Triệu tập và Đơn Kiện — Summons and Complaint — về vụ kiện trục xuất / unlawful detainer), quý vị thường có 10 ngày làm việc của tòa án để phản hồi. Ngày làm việc của tòa án không tính cuối tuần hoặc ngày lễ của tòa án. Hãy hỏi luật sư để xác nhận chính xác hạn chót và những lý lẽ bào chữa mà quý vị có thể có.',
      keywords: [
        'trục xuất',
        'đuổi nhà',
        'thông báo trục xuất',
        'giấy đuổi nhà',
        'thông báo 3 ngày',
        'thông báo 30 ngày',
        'thông báo 60 ngày',
        'trả tiền hoặc dọn đi',
        'dọn ra',
        'giấy tờ tòa án',
        'giấy triệu tập',
        'đơn kiện',
        'trát tòa',
        'eviction',
      ],
      eligibility: [
        'Quý vị đang thuê nhà ở tại California.',
        'Quý vị đã nhận được thông báo bằng văn bản yêu cầu trả tiền, khắc phục một vấn đề hoặc dọn ra ngoài, hoặc quý vị đã nhận được giấy tờ tòa án về việc trục xuất.',
      ],
      exceptions: [
        'Không phải căn nhà nào cũng có cùng mức bảo vệ chống trục xuất. Luật lý do chính đáng toàn tiểu bang California có các quy định về thời gian cư trú và miễn trừ một số bất động sản. Nếu luật lý do chính đáng của địa phương áp dụng cho căn nhà của quý vị, luật đó được áp dụng thay cho luật tiểu bang nếu được thông qua vào hoặc trước ngày 1 tháng 9 năm 2019, hoặc nếu được thông qua hay sửa đổi sau ngày đó và đáp ứng các điều kiện của tiểu bang để được coi là có mức bảo vệ cao hơn. Nếu không có luật lý do chính đáng nào của địa phương áp dụng cho căn nhà của quý vị, luật tiểu bang vẫn có thể áp dụng. Hai luật không bao giờ cùng áp dụng cho một căn nhà. Hãy hỏi luật sư xem luật nào áp dụng cho quý vị.',
      ],
      actionSteps: [
        {
          title: 'Tìm trợ giúp có chuyên môn ngay hôm nay',
          description:
            'Hãy gọi cho văn phòng trợ giúp pháp lý hoặc luật sư. Để tìm trợ giúp pháp lý miễn phí hoặc chi phí thấp gần quý vị, hãy vào www.LawHelpCA.org. Cho họ biết ngày quý vị nhận được thông báo hoặc giấy tờ tòa án.',
        },
        {
          title: 'Phản hồi đúng hạn nếu quý vị nhận được giấy tờ tòa án',
          description:
            'Nếu có người trao tận tay cho quý vị giấy tờ tòa án về việc trục xuất (Giấy Triệu tập và Đơn Kiện), quý vị thường có 10 ngày làm việc của tòa án để nộp giấy tờ phản hồi. Thứ Bảy, Chủ Nhật và các ngày lễ của tòa án không được tính. Nếu quý vị nhận được giấy tờ theo cách khác, hạn chót của quý vị có thể khác. Hãy liên hệ với nơi trợ giúp pháp lý tại địa phương ngay lập tức để xác nhận hạn chót của quý vị. Việc thương lượng với chủ nhà không thay thế cho việc nộp phản hồi đúng hạn.',
        },
        {
          title:
            'Nếu có người trao tận tay giấy tờ tòa án cho quý vị: hãy đếm 10 ngày làm việc của tòa án',
          description:
            'Nếu có người trao tận tay giấy tờ tòa án cho quý vị, hoặc để lại gần quý vị khi quý vị từ chối nhận, quý vị có 10 ngày làm việc của tòa án để nộp Bản Trả lời (Answer). Ngày thứ 1 là ngày sau khi quý vị nhận được giấy tờ. Không tính Thứ Bảy, Chủ Nhật và các ngày lễ của tòa án. Hãy hỏi nơi trợ giúp pháp lý tại địa phương để xác nhận chính xác hạn chót của quý vị.',
        },
        {
          title:
            'Nếu giấy tờ tòa án được giao cho người khác hoặc dán tại nhà, rồi gửi qua bưu điện',
          description:
            'Nếu giấy tờ được giao cho người khác tại nhà hoặc nơi làm việc của quý vị, hoặc được dán tại nhà quý vị, và một bản sao được gửi qua bưu điện cho quý vị, quý vị có thêm thời gian: 10 ngày theo lịch cộng 10 ngày làm việc của tòa án sau khi người tống đạt gửi giấy tờ qua bưu điện. Ngày thứ 1 là ngày sau ngày gửi, và ngày gửi là ngày đóng dấu bưu điện, vì vậy hãy giữ lại phong bì. Hãy hỏi nơi trợ giúp pháp lý tại địa phương để xác nhận chính xác hạn chót của quý vị.',
        },
        {
          title:
            'Nếu đã 10 ngày trở lên kể từ khi quý vị nhận được giấy tờ tòa án',
          description:
            'Hạn chót của quý vị có thể đã rất gần, hoặc có thể đã qua: 10 ngày làm việc của tòa án có thể kết thúc chỉ 12 ngày sau khi giấy tờ được trao tận tay quý vị. Nếu hạn chót đã qua và chủ nhà chưa nộp Đơn Yêu cầu Ghi nhận Vắng mặt (Request to Enter Default), quý vị có thể vẫn nộp được Bản Trả lời (Answer), nhưng phải làm ngay lập tức. Nếu quý vị không thể có trợ giúp pháp lý trước hạn chót, hãy điền Bản Trả lời tốt nhất trong khả năng của mình.',
        },
        {
          title:
            'Nếu quý vị nhận được thông báo 3 ngày yêu cầu trả tiền thuê nhà hoặc dọn ra',
          description:
            'Ngày thứ 1 là ngày sau khi quý vị nhận được thông báo. Sau đó đếm 3 ngày, không tính Thứ Bảy, Chủ Nhật và các ngày lễ của tòa án. Thông báo này chỉ được bao gồm tiền thuê nhà quá hạn, không được bao gồm các khoản phí như phí trả chậm, phí séc bị trả lại hoặc tiền tiện ích, và thông báo không có hiệu lực nếu đòi nhiều hơn số tiền quý vị nợ. Nếu quý vị đồng ý rằng mình nợ tiền thuê nhà và trả đủ số tiền thông báo yêu cầu trước hạn chót, chủ nhà không nên khởi kiện trục xuất. Nếu số tiền có vẻ không đúng, hãy tìm trợ giúp pháp lý trước hạn chót.',
        },
        {
          title:
            'Nếu quý vị nhận được thông báo 3 ngày yêu cầu khắc phục một vấn đề hoặc dọn ra',
          description:
            'Ngày thứ 1 là ngày sau khi quý vị nhận được thông báo. Sau đó đếm 3 ngày, không tính Thứ Bảy, Chủ Nhật và các ngày lễ của tòa án. Thông báo phải yêu cầu quý vị khắc phục vấn đề trong vòng 3 ngày hoặc dọn ra. Nếu quý vị đồng ý với thông báo và khắc phục vấn đề trước hạn chót, chủ nhà không nên khởi kiện trục xuất. Nếu Đạo luật Bảo vệ Người thuê nhà của California (Tenant Protection Act) áp dụng cho căn nhà của quý vị, chủ nhà phải đưa cho quý vị thông báo này trước khi đưa thông báo 3 ngày yêu cầu dọn ra mà không cho quý vị cơ hội khắc phục vấn đề.',
        },
        {
          title:
            'Nếu quý vị nhận được thông báo 3 ngày yêu cầu dọn ra, không có lựa chọn trả tiền hay khắc phục',
          description:
            'Ngày thứ 1 là ngày sau khi quý vị nhận được thông báo. Sau đó đếm 3 ngày, kể cả cuối tuần và ngày lễ. Nếu ngày cuối cùng rơi vào cuối tuần hoặc ngày lễ, hạn chót là ngày làm việc tiếp theo. Hạn chót này không phải là ngày quý vị phải dọn đi: chủ nhà vẫn phải thắng kiện tại tòa án thì cảnh sát trưởng (sheriff) mới có thể buộc quý vị rời đi. Nếu Đạo luật Bảo vệ Người thuê nhà (Tenant Protection Act) của California áp dụng cho căn nhà của quý vị, chủ nhà thường phải đưa trước cho quý vị một thông báo cho phép quý vị khắc phục vấn đề. Hãy hỏi trợ giúp pháp lý xem thông báo của quý vị có hợp lệ không.',
        },
        {
          title: 'Nếu quý vị nhận được thông báo 30, 60 hoặc 90 ngày',
          description:
            'Theo các tòa án, chủ nhà dùng thông báo 30 ngày để chấm dứt hợp đồng thuê nhà theo tháng nếu quý vị đã thuê dưới một năm, và thông báo 60 ngày nếu quý vị đã thuê từ một năm trở lên. Nhưng trong một số trường hợp, 30 ngày là đủ, chẳng hạn khi một người thuê nhà hoặc cư dân khác mới sống ở đó dưới một năm. Các tòa án mô tả thông báo 90 ngày được dùng cho nhà ở Section 8. Nhiều chủ nhà cần có lý do chính đáng để chấm dứt hợp đồng thuê nhà. Nếu luật áp dụng, thông báo phải ghi rõ lý do chính đáng, và chủ nhà có thể phải đưa tiền giúp quý vị dọn đi (hỗ trợ di dời, relocation assistance).',
        },
        {
          title:
            'Nếu chủ nhà bảo quý vị phải đi nhưng không đưa gì bằng văn bản',
          description:
            'Chủ nhà phải đưa cho quý vị thông báo bằng văn bản trước khi có thể yêu cầu thẩm phán buộc quý vị dọn ra. Theo các tòa án, có thể không cần thông báo nếu quý vị có hợp đồng thuê nhà có thời hạn cố định và hợp đồng đã kết thúc, quý vị đã báo sẽ dọn đi nhưng không dọn, hoặc quý vị sống tại nơi làm việc và công việc đã chấm dứt. Ngay cả khi đó, cách hợp pháp duy nhất để trục xuất người thuê nhà là thông qua một vụ kiện tại tòa án. Nếu quý vị nhận được giấy tờ tòa án (Giấy Triệu tập và Đơn Kiện), quý vị thường chỉ có 10 ngày làm việc của tòa án để phản hồi. Hãy tìm trợ giúp pháp lý ngay.',
        },
        {
          title: 'Nếu quý vị nhận được thông báo, không phải giấy tờ tòa án',
          description:
            'Thông báo không phải là mẫu đơn của tòa án. Nhưng nếu quý vị không làm theo thông báo trước hạn chót, chủ nhà có thể khởi kiện tại tòa án để trục xuất quý vị, và quý vị sẽ nhận được bản sao giấy tờ tòa án. Nếu điều đó xảy ra, quý vị thường chỉ có 10 ngày làm việc của tòa án để phản hồi, nếu không thẩm phán có thể quyết định vụ việc mà không nghe ý kiến của quý vị. Hãy tìm trợ giúp pháp lý ngay. Nếu quý vị thua kiện tại tòa án, cảnh sát trưởng (sheriff) có thể buộc quý vị rời khỏi nhà.',
        },
        {
          title:
            'Nếu chủ nhà đã thay ổ khóa, dọn đồ đạc của quý vị đi hoặc cắt tiện ích (điện, nước, gas)',
          description:
            'Nếu quý vị gặp nguy hiểm, hãy gọi 911. Cách hợp pháp duy nhất để trục xuất người thuê nhà là thông qua một vụ kiện tại tòa án. Hãy đọc hướng dẫn “Chủ nhà khóa cửa không cho tôi vào, cắt điện nước hoặc đe dọa tôi”, và kể cho nơi trợ giúp pháp lý mà quý vị gọi biết chuyện gì đã xảy ra.',
        },
        {
          title: 'Hỏi luật sư xem lý do trục xuất có được phép không',
          description:
            'Hãy hỏi luật sư xem California Civil Code § 1946.2 hoặc luật lý do chính đáng của địa phương có áp dụng cho căn nhà của quý vị không, và liệu lý do cùng thông báo của chủ nhà có tuân theo luật đó hay không. Luật của California có các quy định về cư trú và miễn trừ một số bất động sản. Luật tiểu bang và luật lý do chính đáng của địa phương không cùng lúc áp dụng cho cùng một bất động sản.',
        },
      ],
      evidenceChecklist: [
        'Tất cả các trang của thông báo hoặc giấy tờ tòa án',
        'Ngày quý vị nhận được giấy tờ và cách giấy tờ được giao',
        'Hợp đồng thuê nhà và bằng chứng thanh toán tiền thuê nhà',
        'Tin nhắn trao đổi với chủ nhà',
        'Nếu giấy tờ tòa án được gửi qua bưu điện cho quý vị, phong bì có dấu bưu điện',
      ],
      questions: {
        papers: {
          label: 'Quý vị đã nhận được gì?',
          helpText:
            'Nếu quý vị nhận được giấy tờ tòa án, hãy chọn mục đó, ngay cả khi trước đó quý vị cũng đã nhận được thông báo.',
          options: {
            court:
              'Giấy tờ tòa án: Giấy Triệu tập và Đơn Kiện (Summons and Complaint), tức là một vụ kiện trục xuất tại tòa án, còn gọi là vụ kiện unlawful detainer',
            pay: 'Thông báo 3 ngày yêu cầu trả tiền thuê nhà hoặc dọn ra (pay or quit)',
            fix: 'Thông báo 3 ngày yêu cầu khắc phục một vấn đề hoặc dọn ra (perform covenants or quit)',
            quit3:
              'Thông báo 3 ngày yêu cầu dọn ra, không có lựa chọn trả tiền hay khắc phục',
            end: 'Thông báo 30, 60 hoặc 90 ngày yêu cầu dọn ra',
            verbal:
              'Không có gì bằng văn bản: chủ nhà chỉ nói với tôi là phải đi',
            other: 'Điều khác, hoặc tôi không chắc',
          },
        },
        howServed: {
          label:
            'Nếu quý vị nhận được giấy tờ tòa án: quý vị đã nhận chúng bằng cách nào?',
          options: {
            handed:
              'Có người trao tận tay cho tôi, hoặc để lại gần tôi khi tôi từ chối nhận',
            left: 'Giấy tờ được giao cho người khác tại nhà hoặc nơi làm việc của tôi, hoặc được dán tại nhà tôi, và một bản sao được gửi qua bưu điện cho tôi',
            other: 'Cách khác, hoặc tôi không chắc',
          },
        },
        papersDate: {
          label:
            'Nếu quý vị nhận được giấy tờ tòa án: ngày quý vị nhận được chúng',
          helpText:
            'Nếu giấy tờ được gửi qua bưu điện sau khi được để lại hoặc dán, hãy giữ lại phong bì: ngày đóng dấu bưu điện rất quan trọng.',
        },
        lockedOut: {
          label:
            'Chủ nhà có thay ổ khóa, dọn đồ đạc của quý vị đi, hoặc cắt tiện ích (điện, nước, gas) của quý vị không?',
        },
      },
    },
  },

  retaliation: {
    es: {
      reviewedBy: 'ai-only',
      title: 'Mi propietario me está castigando por reclamar mis derechos',
      shortDescription:
        'Usted pidió reparaciones o ejerció sus derechos, y ahora su propietario está intentando desalojarlo o quitarle cosas.',
      summary:
        'Su propietario no puede tomar represalias contra usted (castigarlo ni desquitarse) por ejercer legalmente sus derechos como inquilino, como pedir reparaciones, cuestionar un aumento de renta o unirse a una asociación de inquilinos. Las represalias pueden incluir subirle la renta, quitarle servicios, intentar desalojarlo o amenazar con hacer cualquiera de esas cosas. Anote lo que ocurrió y hable con un consejero de inquilinos o un abogado.',
      keywords: [
        'represalias',
        'represalia',
        'castigo',
        'venganza',
        'desquite',
        'por quejarme',
        'después de quejarme',
        'pedí reparaciones',
        'reclamar',
        'casero me amenaza',
        'retaliation',
      ],
      eligibility: [
        'Usted renta su vivienda en California.',
        'Su propietario actuó en su contra después de que usted ejerció sus derechos como inquilino.',
      ],
      exceptions: [
        'Una medida que su propietario tome después de que usted reclame no es automáticamente una represalia. Su propietario aún puede actuar por una razón legal, por lo que usted necesita pruebas de que actuó para castigarlo. Las protecciones adicionales para quejas sobre condiciones inhabitables (habitabilidad) tienen requisitos adicionales. Pídale a un abogado que revise los hechos de su caso.',
        'Si recibió un aviso de desalojo o documentos judiciales, busque ayuda legal hoy mismo. Los plazos son cortos.',
      ],
      actionSteps: [
        {
          title: 'Anote lo que ocurrió, en orden',
          description:
            'Escriba la fecha en que pidió reparaciones o ejerció sus derechos, y la fecha de cada acción o amenaza que hizo su propietario después de eso.',
        },
        {
          title: 'Hable con un consejero de inquilinos o un abogado',
          description:
            'Lleve sus fechas y mensajes. Pregunte qué puede hacer a continuación.',
        },
      ],
      evidenceChecklist: [
        'Sus solicitudes de reparación o quejas, con fechas',
        'Avisos y mensajes que su propietario le envió después',
        'Cualquier informe de inspección de la ciudad o del condado',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '房東因為我發聲而懲罰我',
      shortDescription:
        '您要求維修或行使自身權利後，房東現在試圖迫遷您或取消您的服務。',
      summary:
        '您的房東不得因為您合法行使租客權利（例如要求維修、質疑加租或加入租客組織）而對您進行報復（懲罰您或秋後算帳）。報復行為可能包括加租、削減服務、試圖迫遷您，或威脅採取任何這些行動。請記下發生的事情，並諮詢租客輔導員或律師。',
      keywords: [
        '報復',
        '懲罰',
        '秋後算帳',
        '針對我',
        '投訴後',
        '要求維修後',
        '舉報後',
        '加租報復',
        '逼遷',
      ],
      eligibility: [
        '您在加州租住住所。',
        '在您行使租客權利之後，房東對您採取了不利行動。',
      ],
      exceptions: [
        '房東在您發聲之後採取的行動並不自動構成報復。房東仍然可以基於合法理由採取行動，因此您需要證據證明房東是為了懲罰您。針對不宜居住狀況（適居性）投訴的額外保障另有附加條件。請諮詢律師審視您的情況。',
        '如果您收到了迫遷通知或法院文件，請今天就尋求法律協助。期限很短。',
      ],
      actionSteps: [
        {
          title: '按時間順序記下發生的事情',
          description:
            '記下您要求維修或行使權利的日期，以及房東之後作出的每一項行動或威脅的日期。',
        },
        {
          title: '諮詢租客輔導員或律師',
          description: '帶同您的日期紀錄和訊息。詢問您下一步可以怎樣做。',
        },
      ],
      evidenceChecklist: [
        '您的維修要求或投訴，並附有日期',
        '房東之後寄出的通知和訊息',
        '任何市或縣政府的檢查報告',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title: 'Pinaparusahan ako ng landlord ko dahil nagsalita ako',
      shortDescription:
        'Humingi kayo ng pagkukumpuni o ginamit ninyo ang inyong mga karapatan, at ngayon ay sinusubukan kayong paalisin ng inyong landlord o binabawasan ang mga serbisyo ninyo.',
      summary:
        'Hindi maaaring gumawa ng paghihiganti (retaliation) ang inyong landlord (parusahan kayo o bawian kayo) dahil sa legal na paggamit ninyo ng inyong mga karapatan bilang tenant, tulad ng paghingi ng pagkukumpuni, pagtatanong tungkol sa pagtaas ng upa o pagsali sa samahan ng mga tenant. Maaaring kabilang sa paghihiganti ang pagtaas ng upa, pagbabawas ng mga serbisyo, pagtatangkang paalisin kayo o pagbabanta na gagawin ang alinman sa mga ito. Isulat ang nangyari at makipag-usap sa isang tenant counselor o abogado.',
      keywords: [
        'pagganti',
        'ganti',
        'retaliation',
        'pinaparusahan',
        'binabalikan',
        'pagkatapos magreklamo',
        'nagreklamo',
        'humingi ng repair',
        'pagkukumpuni',
        'banta ng landlord',
      ],
      eligibility: [
        'Nangungupahan kayo ng tirahan sa California.',
        'Kumilos laban sa inyo ang inyong landlord matapos ninyong gamitin ang inyong mga karapatan bilang tenant.',
      ],
      exceptions: [
        'Hindi awtomatikong paghihiganti ang aksyon na ginawa ng inyong landlord pagkatapos ninyong magsalita. Maaari pa ring kumilos ang inyong landlord kung may legal na dahilan, kaya kailangan ninyo ng ebidensiyang nagpapakitang kumilos siya para parusahan kayo. May mga karagdagang kondisyon ang dagdag na proteksyon para sa mga reklamo tungkol sa hindi matitirahang kondisyon (habitability). Magpatingin sa abogado upang masuri ang mga detalye ng inyong sitwasyon.',
        'Kung nakatanggap kayo ng abiso ng eviction o mga papeles ng korte, humingi ng legal na tulong ngayong araw. Maikli lang ang mga deadline.',
      ],
      actionSteps: [
        {
          title: 'Isulat ang nangyari nang sunod-sunod',
          description:
            'Isulat ang petsa kung kailan kayo humingi ng pagkukumpuni o gumamit ng inyong mga karapatan, at ang petsa ng bawat aksyon o banta ng inyong landlord pagkatapos noon.',
        },
        {
          title: 'Makipag-usap sa isang tenant counselor o abogado',
          description:
            'Dalhin ang inyong mga petsa at mensahe. Magtanong kung ano ang susunod ninyong magagawa.',
        },
      ],
      evidenceChecklist: [
        'Mga hiling ninyo sa pagkukumpuni o reklamo, na may mga petsa',
        'Mga abiso at mensaheng ipinadala ng inyong landlord pagkatapos noon',
        'Anumang ulat ng inspeksiyon mula sa lungsod o county',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title: 'Chủ nhà đang trừng phạt tôi vì tôi lên tiếng',
      shortDescription:
        'Quý vị đã yêu cầu sửa chữa hoặc thực hiện quyền của mình, và giờ chủ nhà đang tìm cách trục xuất quý vị hoặc cắt bớt quyền lợi.',
      summary:
        'Chủ nhà không được trả đũa quý vị (trừng phạt hay gây khó dễ) vì quý vị đã thực hiện hợp pháp quyền của người thuê nhà, chẳng hạn như yêu cầu sửa chữa, thắc mắc về việc tăng tiền thuê nhà hoặc tham gia hội người thuê nhà. Hành vi trả đũa có thể bao gồm tăng tiền thuê nhà, cắt giảm dịch vụ, tìm cách trục xuất quý vị hoặc đe dọa làm bất kỳ điều nào trong số đó. Hãy ghi lại những gì đã xảy ra và trao đổi với chuyên viên tư vấn cho người thuê nhà hoặc luật sư.',
      keywords: [
        'trả đũa',
        'trừng phạt',
        'trả thù',
        'làm khó dễ',
        'sau khi khiếu nại',
        'sau khi yêu cầu sửa chữa',
        'báo cáo',
        'lên tiếng',
        'retaliation',
      ],
      eligibility: [
        'Quý vị đang thuê nhà ở tại California.',
        'Chủ nhà đã hành động bất lợi đối với quý vị sau khi quý vị thực hiện quyền của người thuê nhà.',
      ],
      exceptions: [
        'Hành động của chủ nhà sau khi quý vị lên tiếng không mặc nhiên bị xem là trả đũa. Chủ nhà vẫn có thể hành động vì lý do hợp pháp, nên quý vị cần có bằng chứng cho thấy họ hành động nhằm trừng phạt quý vị. Các biện pháp bảo vệ bổ sung đối với khiếu nại về điều kiện nhà ở không bảo đảm (tính có thể ở được / habitability) có thêm những điều kiện đi kèm. Hãy nhờ luật sư xem xét sự việc của quý vị.',
        'Nếu quý vị nhận được thông báo trục xuất hoặc giấy tờ tòa án, hãy tìm trợ giúp pháp lý ngay hôm nay. Thời hạn rất ngắn.',
      ],
      actionSteps: [
        {
          title: 'Ghi lại những gì đã xảy ra theo thứ tự thời gian',
          description:
            'Ghi lại ngày quý vị yêu cầu sửa chữa hoặc thực hiện quyền của mình, cùng ngày của từng hành động hoặc lời đe dọa mà chủ nhà đưa ra sau đó.',
        },
        {
          title:
            'Trao đổi với chuyên viên tư vấn cho người thuê nhà hoặc luật sư',
          description:
            'Mang theo các mốc ngày tháng và tin nhắn của quý vị. Hỏi xem quý vị có thể làm gì tiếp theo.',
        },
      ],
      evidenceChecklist: [
        'Các yêu cầu sửa chữa hoặc khiếu nại của quý vị, có ghi ngày tháng',
        'Các thông báo và tin nhắn chủ nhà gửi sau đó',
        'Bất kỳ báo cáo thanh tra nào của thành phố hoặc quận',
      ],
    },
  },

  discrimination: {
    es: {
      reviewedBy: 'ai-only',
      title: 'Mi propietario me está discriminando',
      shortDescription:
        'Le negaron una vivienda o recibió un trato peor por quién es usted, por una discapacidad o por tener un vale de Section 8.',
      summary:
        'La ley de California no permite la discriminación en la vivienda basada en características protegidas, como la raza, la religión, el género, una discapacidad, la situación familiar o la fuente de ingresos (incluidos los vales de vivienda de Section 8). Puede anotar lo que pasó y hablar con un abogado o presentar una queja ante el Departamento de Derechos Civiles de California (California Civil Rights Department).',
      keywords: [
        'discriminación',
        'discriminar',
        'discriminando',
        'racista',
        'racismo',
        'raza',
        'discapacidad',
        'estatus migratorio',
        'sección 8',
        'section 8',
        'vale',
        'voucher',
        'no me quiso rentar',
        'animal de servicio',
        'niños',
        'familia',
      ],
      eligibility: [
        'Usted renta, o intentó rentar, una vivienda en California.',
        'Cree que un propietario se negó a rentarle, le dio peores condiciones o le dio un trato peor debido a una característica protegida.',
      ],
      exceptions: [
        'No todo trato injusto es discriminación ilegal. Un abogado puede decirle si la ley cubre lo que ocurrió.',
      ],
      actionSteps: [
        {
          title: 'Anote lo que se dijo y se hizo',
          description:
            'Escriba fechas, nombres y palabras exactas. Guarde los anuncios de renta, las solicitudes y los mensajes.',
        },
        {
          title: 'Hable con un abogado o presente una queja',
          description:
            'Hable con un abogado o presente una queja ante el Departamento de Derechos Civiles de California. Actúe pronto, porque pueden aplicarse plazos para presentarla.',
        },
      ],
      evidenceChecklist: [
        'Mensajes de texto, correos electrónicos, mensajes de voz y cartas',
        'El anuncio de renta y su solicitud',
        'Nombres de cualquier persona que haya visto o escuchado lo que pasó',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '房東歧視我',
      shortDescription:
        '您因為個人身分、殘障或持有 Section 8 房屋補助券而被拒絕租屋或受到較差對待。',
      summary:
        '加州法律不容許基於受保護特徵的住房歧視，例如種族、宗教、性別、殘障、家庭狀況或收入來源（包括 Section 8 房屋補助券）。您可以記下發生的事情，並諮詢律師或向加州民權局 (California Civil Rights Department) 提出投訴。',
      keywords: [
        '歧視',
        '種族歧視',
        '種族',
        '殘障',
        '殘疾',
        '移民身分',
        '第八節',
        'Section 8',
        '房屋券',
        '租屋補助券',
        '拒絕出租',
        '不租給我',
        '服務性動物',
        '家庭狀況',
      ],
      eligibility: [
        '您在加州租住或嘗試租住住所。',
        '您認為房東基於某項受保護特徵而拒絕租給您、給予較差的租屋條件或對您較差。',
      ],
      exceptions: [
        '並非所有不公平對待都屬於非法歧視。律師可以告訴您法律是否涵蓋所發生的情況。',
      ],
      actionSteps: [
        {
          title: '記下對方說過的話和做過的事',
          description: '記下日期、姓名及原話。保留租屋廣告、申請表及訊息。',
        },
        {
          title: '諮詢律師或提出投訴',
          description:
            '請諮詢律師，或向加州民權局提出投訴。請盡快行動，因為可能有提交期限。',
        },
      ],
      evidenceChecklist: [
        '短訊、電郵、語音留言及信件',
        '租屋廣告及您的申請表',
        '任何目擊或聽到經過的人的姓名',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title: 'Dinidiskrimina ako ng landlord ko',
      shortDescription:
        'Tinanggihan kayong paupahan o mas masama ang naging trato sa inyo dahil sa kung sino kayo, dahil sa kapansanan, o dahil sa Section 8 voucher.',
      summary:
        'Hindi pinapayagan ng batas ng California ang diskriminasyon sa pabahay batay sa mga protektadong katangian, tulad ng lahi, relihiyon, kasarian, kapansanan, kalagayan ng pamilya o pinagkukunan ng kita (kabilang ang mga Section 8 housing voucher). Maaari ninyong isulat ang nangyari at makipag-usap sa abogado o maghain ng reklamo sa California Civil Rights Department.',
      keywords: [
        'diskriminasyon',
        'discrimination',
        'dinidiskrimina',
        'racist',
        'lahi',
        'kapansanan',
        'disability',
        'immigration status',
        'section 8',
        'voucher',
        'ayaw paupahan',
        'tinanggihan',
        'service animal',
      ],
      eligibility: [
        'Nangungupahan kayo, o sumubok na mangupahan, ng tirahan sa California.',
        'Naniniwala kayong tumanggi ang isang landlord na paupahan kayo, nagbigay ng mas masamang kondisyon o mas masama ang trato sa inyo dahil sa isang protektadong katangian.',
      ],
      exceptions: [
        'Hindi lahat ng hindi patas na trato ay ilegal na diskriminasyon. Masasabi ng isang abogado kung sakop ng batas ang nangyari.',
      ],
      actionSteps: [
        {
          title: 'Isulat kung ano ang sinabi at ginawa',
          description:
            'Isulat ang mga petsa, pangalan at eksaktong mga salita. Itago ang mga rental listing, aplikasyon at mensahe.',
        },
        {
          title: 'Makipag-usap sa abogado o maghain ng reklamo',
          description:
            'Makipag-usap sa isang abogado, o maghain ng reklamo sa California Civil Rights Department. Kumilos agad, dahil maaaring may mga deadline sa paghahain.',
        },
      ],
      evidenceChecklist: [
        'Mga text, email, voicemail at sulat',
        'Ang rental listing at ang inyong aplikasyon',
        'Mga pangalan ng sinumang nakakita o nakarinig sa nangyari',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title: 'Chủ nhà đang phân biệt đối xử với tôi',
      shortDescription:
        'Quý vị bị từ chối cho thuê nhà hoặc bị đối xử tệ hơn vì thân phận của mình, vì khuyết tật hoặc vì sử dụng phiếu hỗ trợ Section 8.',
      summary:
        'Luật California không cho phép phân biệt đối xử trong nhà ở dựa trên các đặc điểm được pháp luật bảo vệ, chẳng hạn như chủng tộc, tôn giáo, giới tính, khuyết tật, tình trạng gia đình hoặc nguồn thu nhập (bao gồm phiếu hỗ trợ nhà ở Section 8). Quý vị có thể ghi lại những gì đã xảy ra và trao đổi với luật sư hoặc nộp đơn khiếu nại lên Sở Dân quyền California (California Civil Rights Department).',
      keywords: [
        'phân biệt đối xử',
        'kỳ thị',
        'chủng tộc',
        'khuyết tật',
        'tình trạng di trú',
        'section 8',
        'phiếu hỗ trợ nhà ở',
        'voucher',
        'từ chối cho thuê',
        'không cho thuê',
        'động vật hỗ trợ',
        'discrimination',
      ],
      eligibility: [
        'Quý vị đang thuê, hoặc đã tìm cách thuê, một chỗ ở tại California.',
        'Quý vị tin rằng chủ nhà đã từ chối cho thuê, đưa ra các điều kiện bất lợi hơn hoặc đối xử tệ hơn với quý vị vì một đặc điểm được pháp luật bảo vệ.',
      ],
      exceptions: [
        'Không phải mọi cách đối xử bất công đều là phân biệt đối xử bất hợp pháp. Luật sư có thể cho quý vị biết luật có áp dụng cho những gì đã xảy ra hay không.',
      ],
      actionSteps: [
        {
          title: 'Ghi lại những gì đã được nói và làm',
          description:
            'Ghi lại ngày tháng, tên người liên quan và chính xác lời nói. Lưu lại tin đăng cho thuê, đơn xin thuê và các tin nhắn.',
        },
        {
          title: 'Trao đổi với luật sư hoặc nộp đơn khiếu nại',
          description:
            'Hãy trao đổi với luật sư, hoặc nộp đơn khiếu nại lên Sở Dân quyền California. Hãy hành động sớm vì có thể có thời hạn nộp đơn.',
        },
      ],
      evidenceChecklist: [
        'Tin nhắn văn bản, email, thư thoại và thư từ',
        'Tin đăng cho thuê nhà và đơn xin thuê của quý vị',
        'Tên của bất kỳ ai đã nhìn thấy hoặc nghe thấy sự việc',
      ],
    },
  },

  pests: {
    es: {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'es',
        'Por ejemplo: Hay excremento de ratón debajo del fregadero de la cocina desde principios de octubre. Hay cucarachas en el baño.',
      ),
      title: 'Mi vivienda tiene ratas, cucarachas u otras plagas',
      shortDescription:
        'Hay plagas en su vivienda y su propietario no ha resuelto el problema.',
      summary:
        'Busque ayuda local calificada de inmediato si las plagas ponen en riesgo su salud o seguridad. Las ratas, las cucarachas y otras plagas pueden hacer que una vivienda sea inhabitable. La ley de California exige condiciones limpias y libres de plagas al inicio del arrendamiento y en las áreas que controla su propietario. Una infestación que cumpla los requisitos legales también puede hacer que un edificio sea considerado deficiente (substandard).',
      keywords: [
        'plagas',
        'ratas',
        'ratones',
        'roedores',
        'cucarachas',
        'bichos',
        'insectos',
        'infestación',
        'fumigador',
        'exterminador',
        'pests',
      ],
      eligibility: [
        'Usted renta una vivienda en California.',
        'Su vivienda tiene ratas, ratones, cucarachas u otras plagas.',
      ],
      exceptions: [
        'Usted es responsable de mantener su propia unidad limpia e higiénica.',
      ],
      actionSteps: [
        {
          title: 'Obtenga primero ayuda local calificada',
          description:
            'Comuníquese de inmediato con un consejero de inquilinos o un abogado, especialmente si las plagas ponen en riesgo su salud o seguridad. Pregunte cómo solicitar una inspección y un tratamiento seguro contra plagas.',
        },
        {
          title: 'Avise a su propietario por escrito',
          description:
            'Describa qué plagas vio, dónde y cuándo las vio, y pida una fecha en la que se hará el tratamiento. Guarde una copia de su mensaje.',
        },
        {
          title: 'Pida ayuda a su ciudad o condado',
          description:
            'Si su propietario no actúa, comuníquese con el departamento de salud local o la oficina de cumplimiento de códigos (code enforcement) y pregunte cómo solicitar una inspección.',
        },
      ],
      evidenceChecklist: [
        'Fotos o videos con fecha de las plagas, excrementos o daños',
        'Sus mensajes al propietario y cualquier respuesta',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'zh-Hant',
        '例如：從 10 月初起，廚房洗碗盆下面有老鼠糞便。浴室有蟑螂。',
      ),
      title: '我的住所有老鼠、蟑螂或其他害蟲',
      shortDescription: '您的住所有害蟲，而房東沒有處理這個問題。',
      summary:
        '如果害蟲威脅到您的健康或安全，請立即尋求當地合資格的協助。老鼠、蟑螂及其他害蟲可能會令住所不宜居住。加州法律要求租約開始時以及房東控制的區域必須保持清潔及沒有害蟲。符合法律規定的蟲鼠滋生問題，亦可令大廈被界定為不合標準。',
      keywords: [
        '害蟲',
        '老鼠',
        '蟑螂',
        '曱甴',
        '蟲患',
        '鼠患',
        '嚙齒動物',
        '白蟻',
        '臭蟲',
        '滅蟲',
        '殺蟲',
      ],
      eligibility: [
        '您在加州租住住所。',
        '您的住所有老鼠、小鼠、蟑螂或其他害蟲。',
      ],
      exceptions: ['您有責任保持自己單位的清潔和衛生。'],
      actionSteps: [
        {
          title: '先尋求當地合資格的協助',
          description:
            '請立即聯絡租客輔導員或律師，特別是當害蟲威脅到您的健康或安全時。詢問如何申請檢查及安排安全的滅蟲處理。',
        },
        {
          title: '以書面通知房東',
          description:
            '說明您看到了甚麼害蟲、在哪裡以及何時看到，並要求提供滅蟲處理日期。保留您的訊息副本。',
        },
        {
          title: '向市或縣政府求助',
          description:
            '如果房東沒有採取行動，請聯絡當地的衛生部門或法規執行辦公室 (code enforcement office)，詢問如何申請檢查。',
        },
      ],
      evidenceChecklist: [
        '附有日期的害蟲、排泄物或損毀照片或影片',
        '您發給房東的訊息及任何回覆',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'fil',
        'Halimbawa: May dumi ng daga sa ilalim ng lababo sa kusina mula noong unang bahagi ng Oktubre. May mga ipis sa banyo.',
      ),
      title: 'May mga daga, ipis o ibang peste sa tirahan ko',
      shortDescription:
        'May mga peste sa inyong tirahan at hindi pa inaayos ng inyong landlord ang problema.',
      summary:
        'Humingi agad ng kwalipikadong lokal na tulong kung nagbabanta sa inyong kalusugan o kaligtasan ang mga peste. Ang mga daga, ipis at iba pang peste ay maaaring maging dahilan upang hindi maging matitirahan (uninhabitable) ang isang tahanan. Hinihingi ng batas ng California ang malinis at walang pesteng kondisyon sa simula ng pangungupahan at sa mga lugar na kontrolado ng inyong landlord. Ang infestation na nakakatugon sa mga legal na kinakailangan ay maaari ring magturing sa isang gusali na substandard.',
      keywords: [
        'peste',
        'pests',
        'daga',
        'ipis',
        'surot',
        'insekto',
        'infestation',
        'exterminator',
        'pest control',
        'marumi',
      ],
      eligibility: [
        'Nangungupahan kayo ng tirahan sa California.',
        'May mga daga, bubuwit, ipis o iba pang peste sa inyong tirahan.',
      ],
      exceptions: [
        'Responsibilidad ninyong panatilihing malinis at maayos ang inyong sariling unit.',
      ],
      actionSteps: [
        {
          title: 'Humingi muna ng kwalipikadong lokal na tulong',
          description:
            'Makipag-ugnayan kaagad sa isang tenant counselor o abogado, lalo na kung nagbabanta sa inyong kalusugan o kaligtasan ang mga peste. Magtanong kung paano humiling ng inspeksiyon at ligtas na paggamot laban sa peste.',
        },
        {
          title: 'Ipaalam sa inyong landlord nang nakasulat',
          description:
            'Ilarawan kung anong mga peste ang nakita ninyo, saan at kailan ninyo nakita, at humingi ng petsa kung kailan ito gagamutin. Magtago ng kopya ng inyong mensahe.',
        },
        {
          title: 'Humingi ng tulong sa inyong lungsod o county',
          description:
            'Kung hindi kumikilos ang inyong landlord, makipag-ugnayan sa inyong lokal na health department o code enforcement office at magtanong kung paano humiling ng inspeksiyon.',
        },
      ],
      evidenceChecklist: [
        'Mga litrato o video na may petsa ng mga peste, dumi ng peste o pinsala',
        'Mga mensahe ninyo sa inyong landlord at anumang sagot niya',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'vi',
        'Ví dụ: Có phân chuột dưới bồn rửa bếp từ đầu tháng 10. Có gián trong phòng tắm.',
      ),
      title: 'Nhà tôi có chuột, gián hoặc các loài gây hại khác',
      shortDescription:
        'Nhà của quý vị có sâu bọ, chuột bọ gây hại và chủ nhà chưa xử lý vấn đề này.',
      summary:
        'Hãy tìm trợ giúp có chuyên môn tại địa phương ngay lập tức nếu sâu bọ, chuột bọ đe dọa sức khỏe hoặc sự an toàn của quý vị. Chuột, gián và các loài gây hại khác có thể khiến căn nhà không thể ở được (uninhabitable). Luật California yêu cầu tình trạng sạch sẽ, không có loài gây hại khi bắt đầu thuê nhà và tại các khu vực do chủ nhà quản lý. Tình trạng sâu bọ hoặc chuột bọ sinh sôi đáp ứng các yêu cầu của luật cũng có thể khiến tòa nhà bị xếp vào diện không đạt tiêu chuẩn (substandard).',
      keywords: [
        'chuột',
        'gián',
        'sâu bọ',
        'côn trùng',
        'rệp',
        'loài gây hại',
        'dịch hại',
        'diệt côn trùng',
        'diệt chuột',
        'pests',
      ],
      eligibility: [
        'Quý vị đang thuê nhà ở tại California.',
        'Nhà của quý vị có chuột cống, chuột nhắt, gián hoặc các loài gây hại khác.',
      ],
      exceptions: [
        'Quý vị có trách nhiệm giữ cho căn hộ của mình sạch sẽ và vệ sinh.',
      ],
      actionSteps: [
        {
          title: 'Tìm trợ giúp có chuyên môn tại địa phương trước tiên',
          description:
            'Hãy liên hệ ngay với chuyên viên tư vấn cho người thuê nhà hoặc luật sư, đặc biệt nếu các loài gây hại đe dọa sức khỏe hoặc sự an toàn của quý vị. Hỏi cách yêu cầu thanh tra và xử lý diệt trừ an toàn.',
        },
        {
          title: 'Thông báo cho chủ nhà bằng văn bản',
          description:
            'Mô tả quý vị đã thấy loài gây hại nào, ở đâu và khi nào, đồng thời đề nghị cho biết ngày xử lý. Giữ lại một bản sao tin nhắn của quý vị.',
        },
        {
          title: 'Nhờ thành phố hoặc quận hỗ trợ',
          description:
            'Nếu chủ nhà không hành động, hãy liên hệ với sở y tế địa phương hoặc văn phòng thực thi quy chuẩn xây dựng (code enforcement office) và hỏi cách yêu cầu kiểm tra.',
        },
      ],
      evidenceChecklist: [
        'Ảnh chụp hoặc video có ghi ngày tháng về sâu bọ, chuột bọ, phân hoặc hư hại',
        'Các tin nhắn quý vị gửi cho chủ nhà và mọi phản hồi',
      ],
    },
  },

  'move-in-fees': {
    es: {
      reviewedBy: 'ai-only',
      title:
        'Me cobraron cargos de entrada (move-in fees) o de verificación de solicitud',
      shortDescription:
        'Un propietario le está cobrando cargos de entrada, por mascotas, de limpieza o de verificación de solicitud.',
      summary:
        'Pregunte qué cubre cada cargo de entrada. Aunque un propietario llame a un cobro cargo de entrada, de mascota o de limpieza, aún puede contar como depósito de seguridad ("security" según la ley de California) dependiendo de su propósito. Consulte nuestra guía relacionada sobre depósitos de seguridad excesivos para conocer los límites de depósito. Un contrato de arrendamiento no puede calificar un depósito de seguridad como "no reembolsable" ("nonrefundable"). Los cargos de verificación de solicitud (application screening fees) no se consideran depósitos de seguridad; siguen reglas separadas bajo California Civil Code § 1950.6.',
      keywords: [
        'cargo de entrada',
        'cargo de mudanza',
        'tarifa de mudanza',
        'cargo de limpieza',
        'depósito de mascota',
        'cargo por mascota',
        'cargos extra',
        'tarifa de solicitud',
        'cargo de aplicación',
        'verificación de crédito',
        'no reembolsable',
        'move-in fee',
        'application fee',
      ],
      eligibility: [
        'Usted renta, o está por rentar, una vivienda en California.',
        'Un propietario le pidió pagar un cargo de entrada, de mascota o de limpieza, o un cargo de verificación de solicitud.',
      ],
      exceptions: [
        'Si un cargo cuenta como depósito de seguridad depende de qué paga, no solo de cómo lo llame el propietario. Consulte nuestra guía relacionada sobre depósitos de seguridad excesivos para ver los límites del depósito y sus excepciones. Pídale a un consejero de inquilinos que revise cómo se clasifica cada cargo y que verifique el proceso de verificación de solicitud.',
      ],
      actionSteps: [
        {
          title: 'Haga una lista de todos los cargos que le cobraron',
          description:
            'Anote cada cargo de entrada, de mascota o de limpieza, junto con su fecha y qué paga. Pregúntele a un consejero de inquilinos qué cargos cuentan como depósito de seguridad y luego consulte nuestra guía relacionada sobre depósitos de seguridad excesivos para ver el límite legal. Anote los cargos de verificación de solicitud en una lista aparte, porque siguen California Civil Code § 1950.6.',
        },
        {
          title: 'Pida una explicación por escrito y un recibo',
          description:
            'Pregúntele al propietario por escrito qué cubre cada cargo. Si pagó un cargo de verificación de solicitud, pida un recibo detallado que muestre sus gastos directos y el tiempo invertido. Guarde la respuesta y pídale a un consejero de inquilinos que revise los cargos y el proceso de verificación.',
        },
      ],
      evidenceChecklist: [
        'Su contrato de arrendamiento y la lista de cargos de entrada',
        'Recibos o estados de cuenta bancarios que muestren lo que pagó',
        'Mensajes sobre los cargos',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '我被收取了入住費或申請審查費',
      shortDescription: '房東向您收取入住費、寵物費、清潔費或申請審查費。',
      summary:
        '請詢問每項入住費用的用途。即使房東將某項收費稱為入住費、寵物費或清潔費，視乎其用途，該收費仍可能算作押金（加州法律所稱的「security」）。請參閱我們關於押金過高的相關指南，了解押金上限。租約不能將押金標示為「不可退還」（nonrefundable）。申請審查費 (application screening fees) 不算作押金，而是受 California Civil Code § 1950.6 的獨立規定管轄。',
      keywords: [
        '入住費',
        '搬入費',
        '清潔費',
        '寵物押金',
        '寵物費',
        '額外費用',
        '申請費',
        '申請審核費',
        '信用審查費',
        '不可退還',
      ],
      eligibility: [
        '您在加州租住或即將租住住所。',
        '房東要求您支付入住費、寵物費或清潔費，或申請審查費。',
      ],
      exceptions: [
        '一項費用是否算作押金取決於其用途，而不僅僅是房東給它的名稱。請查看我們關於押金過高的相關指南，了解押金上限及例外情況。請諮詢租客輔導員，審核每項收費如何分類以及檢查申請審查程序。',
      ],
      actionSteps: [
        {
          title: '列出您被收取的每一項費用',
          description:
            '記下每項入住費、寵物費或清潔費，連同日期和用途。向租客輔導員查詢哪些收費算作押金，然後查看我們關於押金過高的相關指南以了解法定上限。將申請審查費分開列出，因為它們受 California Civil Code § 1950.6 規管。',
        },
        {
          title: '要求書面解釋及收據',
          description:
            '以書面向房東查詢每項費用的用途。如果您支付了申請審查費，請索取列明房東實際開支及所花時間的明細收據。保留回覆，並請租客輔導員檢查相關收費及審查程序。',
        },
      ],
      evidenceChecklist: [
        '您的租約及入住費用清單',
        '顯示您已付款項的收據或銀行結單',
        '關於該等費用的訊息',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title: 'Siningil ako ng mga move-in fee o application screening fee',
      shortDescription:
        'Sinisingil kayo ng isang landlord ng mga move-in fee, pet fee, cleaning fee o application screening fee.',
      summary:
        'Itanong kung para saan ang bawat move-in fee. Kahit na tawagin ng landlord ang isang singil na move-in fee, pet fee o cleaning fee, maaari pa rin itong ituring na deposito (security deposit; "security" sa ilalim ng batas ng California) depende sa layunin nito. Tingnan ang aming kaugnay na gabay tungkol sa sobrang deposito para sa mga limitasyon sa deposito. Hindi maaaring tawagin sa kontrata ng upa na "nonrefundable" ang isang deposito. Ang mga application screening fee ay hindi itinuturing na deposito; sumusunod ang mga ito sa hiwalay na mga patakaran sa ilalim ng California Civil Code § 1950.6.',
      keywords: [
        'move-in fee',
        'bayad sa paglipat',
        'cleaning fee',
        'pet deposit',
        'pet fee',
        'dagdag na bayarin',
        'extra fees',
        'application fee',
        'application screening fee',
        'nonrefundable',
      ],
      eligibility: [
        'Nangungupahan kayo, o malapit nang mangupahan, ng tirahan sa California.',
        'Hiningan kayo ng landlord na magbayad ng move-in, pet o cleaning fee, o ng application screening fee.',
      ],
      exceptions: [
        'Kung itinuturing na deposito ang isang singil ay nakadepende sa kung ano ang binabayaran nito, hindi lang sa kung ano ang tawag dito ng landlord. Tingnan ang aming kaugnay na gabay tungkol sa sobrang deposito para sa mga limitasyon sa deposito at mga eksepsiyon nito. Magtanong sa isang tenant counselor upang masuri kung paano inuuri ang bawat singil at masuri ang proseso ng application screening.',
      ],
      actionSteps: [
        {
          title: 'Ilista ang bawat bayarin na siningil sa inyo',
          description:
            'Isulat ang bawat move-in fee, pet fee o cleaning fee, kasama ang petsa at kung ano ang binabayaran nito. Magtanong sa isang tenant counselor kung aling mga singil ang itinuturing na deposito, at pagkatapos ay tingnan ang aming kaugnay na gabay tungkol sa sobrang deposito para sa legal na limitasyon. Ihiwalay sa listahan ang mga application screening fee dahil sumusunod ang mga ito sa California Civil Code § 1950.6.',
        },
        {
          title: 'Humingi ng nakasulat na paliwanag at resibo',
          description:
            'Tanungin ang landlord nang nakasulat kung para saan ang bawat bayarin. Kung nagbayad kayo ng application screening fee, humingi ng detalyadong resibo (itemized receipt) na nagpapakita ng kanilang aktwal na gastos at oras na ginugol. Itago ang sagot at magtanong sa isang tenant counselor upang suriin ang mga singil at ang proseso ng screening.',
        },
      ],
      evidenceChecklist: [
        'Ang inyong kontrata ng upa at ang listahan ng mga move-in fee',
        'Mga resibo o bank statement na nagpapakita ng inyong ibinayad',
        'Mga mensahe tungkol sa mga bayarin',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title: 'Tôi bị thu phí dọn vào hoặc phí xét duyệt đơn xin thuê',
      shortDescription:
        'Chủ nhà đang thu quý vị các khoản phí dọn vào, phí nuôi thú cưng, phí vệ sinh hoặc phí xét duyệt đơn xin thuê.',
      summary:
        'Hãy hỏi xem mỗi khoản phí dọn vào được dùng để trả cho việc gì. Ngay cả khi chủ nhà gọi một khoản thu là phí dọn vào, phí thú cưng hay phí vệ sinh, khoản đó vẫn có thể được tính là tiền đặt cọc ("security" theo luật California) tùy vào mục đích của nó. Hãy xem hướng dẫn liên quan của chúng tôi về tiền đặt cọc quá mức để biết giới hạn đặt cọc. Hợp đồng thuê nhà không được ghi tiền đặt cọc là "không hoàn lại" ("nonrefundable"). Phí xét duyệt đơn xin thuê (application screening fees) không được coi là tiền đặt cọc; khoản phí này tuân theo quy định riêng tại California Civil Code § 1950.6.',
      keywords: [
        'phí chuyển vào',
        'phí dọn vào',
        'phí vệ sinh',
        'phí thú cưng',
        'tiền cọc thú cưng',
        'phí phụ thu',
        'phí nộp đơn',
        'phí xét duyệt hồ sơ',
        'không hoàn lại',
        'move-in fee',
        'application fee',
      ],
      eligibility: [
        'Quý vị đang thuê, hoặc sắp thuê, một chỗ ở tại California.',
        'Chủ nhà yêu cầu quý vị đóng phí dọn vào, phí thú cưng hoặc phí vệ sinh, hoặc phí xét duyệt đơn xin thuê.',
      ],
      exceptions: [
        'Một khoản phí có được tính là tiền đặt cọc hay không tùy thuộc vào mục đích chi trả của khoản phí đó, chứ không chỉ tùy vào tên gọi mà chủ nhà đặt. Hãy xem hướng dẫn liên quan của chúng tôi về tiền đặt cọc quá mức để biết mức trần và các trường hợp ngoại lệ. Hãy nhờ chuyên viên tư vấn cho người thuê nhà xem xét cách phân loại từng khoản thu và kiểm tra quy trình xét duyệt đơn.',
      ],
      actionSteps: [
        {
          title: 'Liệt kê mọi khoản phí quý vị bị thu',
          description:
            'Ghi lại từng khoản phí dọn vào, phí thú cưng hoặc phí vệ sinh, kèm ngày đóng và mục đích của khoản phí. Hỏi chuyên viên tư vấn cho người thuê nhà xem những khoản nào được tính là tiền đặt cọc, rồi xem hướng dẫn liên quan của chúng tôi về tiền đặt cọc quá mức để biết giới hạn theo luật. Ghi riêng các khoản phí xét duyệt đơn xin thuê thành một danh sách khác, vì chúng tuân theo California Civil Code § 1950.6.',
        },
        {
          title: 'Yêu cầu giải thích bằng văn bản và biên nhận',
          description:
            'Hỏi chủ nhà bằng văn bản xem mỗi khoản phí trả cho việc gì. Nếu quý vị đã đóng phí xét duyệt đơn xin thuê, hãy yêu cầu biên nhận chi tiết (itemized receipt) nêu rõ chi phí thực tế chủ nhà bỏ ra và thời gian họ đã dành cho việc xét duyệt. Lưu lại câu trả lời và nhờ chuyên viên tư vấn cho người thuê nhà kiểm tra các khoản thu cùng quy trình xét duyệt.',
        },
      ],
      evidenceChecklist: [
        'Hợp đồng thuê nhà và danh sách các khoản phí dọn vào',
        'Biên nhận hoặc sao kê ngân hàng thể hiện số tiền quý vị đã trả',
        'Các tin nhắn trao đổi về những khoản phí này',
      ],
    },
  },

  'sf-rental-fee-disclosures': {
    es: {
      reviewedBy: 'ai-only',
      title:
        'Divulgación de cargos de renta en San Francisco (anuncios y contratos a partir del 1 de enero de 2027)',
      shortDescription:
        'En San Francisco, los anuncios de renta en línea del 1 de enero de 2027 en adelante deben mostrar los cargos desde el principio, y los contratos fechados ese día o después deben mostrar el costo mensual total.',
      summary:
        'En San Francisco, los anuncios de renta en línea del 1 de enero de 2027 en adelante deben mostrar claramente cualquier cargo de solicitud, verificación o cargos similares. Si un anuncio muestra la renta, también debe mostrar el Costo Mensual Total Estimado (Total Estimated Monthly Cost) justo al lado de la renta y en el mismo tamaño de letra. Los contratos de arrendamiento fechados el 1 de enero de 2027 o después deben mostrar ese total en la primera página y junto a la renta en cada lugar donde aparezca, y detallar cada cargo por separado. Si la divulgación del costo total de un anuncio no cumple sustancialmente con estas reglas, o un contrato exige un cargo sin cumplir sustancialmente con las reglas de divulgación, usted puede tener derecho a terminar su contrato antes de tiempo. Si un contrato cubierto exige un cargo sin cumplir sustancialmente con las reglas de divulgación, su propietario tampoco puede desalojarlo ni cobrarle recargos por mora por ese cargo impago. Hable con un consejero de inquilinos o un abogado antes de actuar.',
      keywords: [
        'cargos ocultos',
        'tarifas ocultas',
        'cargos de renta',
        'costo mensual total estimado',
        'anuncio en línea',
        'cargo de solicitud',
        'cargo de verificación',
        'divulgaciones del contrato',
        'enero 2027',
        'hidden fees',
        'junk fees',
      ],
      eligibility: [
        'Usted está buscando o rentando una vivienda en San Francisco. Pregúntele a un consejero de inquilinos si la Ordenanza de Rentas de San Francisco (San Francisco Rent Ordinance, Chapter 37) cubre la unidad.',
        'Las reglas para anuncios en línea se aplican a partir del 1 de enero de 2027. Las reglas para contratos se aplican a los contratos fechados el 1 de enero de 2027 o después.',
      ],
      exceptions: [
        'Las reglas para anuncios en línea no se aplican antes del 1 de enero de 2027, y las reglas para contratos no cubren los contratos fechados antes de ese día.',
        'Incluir un cargo en la lista no autoriza a un propietario a cobrar un cargo ni a subir la renta si la Ordenanza de Rentas de San Francisco (Capítulo 37) no lo permite para un inquilino con control de rentas.',
        'Para un cargo exigido por un contrato cubierto sin divulgación sustancialmente conforme, la sección 37.9G(d) prohíbe el desalojo por no pagar ese cargo y los recargos por mora debidos a ese cargo impago, pero no cancela un cargo que usted haya aceptado legalmente en su contrato ni impide que su propietario cobre los montos adeudados.',
        'Determinar si la divulgación de un propietario cumple sustancialmente con la ley depende de los detalles de su caso. Si recibe un aviso de desalojo o documentos judiciales, busque ayuda legal de inmediato y no pierda ningún plazo de respuesta.',
      ],
      actionSteps: [
        {
          title:
            'Guarde y revise los anuncios en línea del 1 de enero de 2027 en adelante',
          description:
            'Guarde una copia del anuncio donde se vea la fecha. Verifique que se muestren claramente los cargos de solicitud, verificación o cargos similares. Si el anuncio muestra la renta, verifique que el Costo Mensual Total Estimado (Total Estimated Monthly Cost) aparezca justo al lado en el mismo tamaño de letra, junto con una lista que muestre para qué sirve cada cargo incluido y cuánto cuesta. Ese total incluye la renta base más cualquier otro cargo continuo legal que deba pagar al propietario, o en nombre del propietario, como condición para rentar.',
        },
        {
          title:
            'Revise los contratos fechados el 1 de enero de 2027 o después',
          description:
            'Busque en la primera página el Costo Mensual Total Estimado (Total Estimated Monthly Cost) y verifique que aparezca justo al lado de la renta en el mismo tamaño de letra en todos los lugares donde aparezca la renta. El contrato debe enumerar cada cargo incluido por separado, con su propósito y monto. Si un cargo cambia mes a mes, el contrato debe explicar cómo se calcula e indicar el costo mensual promedio de la unidad durante los últimos 12 meses.',
        },
        {
          title:
            'Consulte a un abogado antes de terminar su contrato por falta de divulgaciones',
          description:
            'Si un anuncio en línea no cumple sustancialmente con las reglas de divulgación del costo total, el inquilino que rente la unidad tiene la opción de terminar el contrato en cualquier momento durante su vigencia dando aviso por escrito al propietario. El propietario no puede cobrar penalizaciones ni descontar de su depósito de seguridad únicamente por esa terminación anticipada. También tiene esta opción bajo S.F. Admin. Code § 37.9G(c) si su contrato exige un cargo sin cumplir sustancialmente con las reglas de divulgación. Pídale a un abogado que revise sus documentos y su aviso antes de actuar.',
        },
        {
          title:
            'Obtenga asesoría legal sobre un cargo no divulgado en el contrato',
          description:
            'Si un contrato cubierto exige un cargo sin cumplir sustancialmente con las reglas de divulgación, S.F. Admin. Code § 37.9G(d) impide que su propietario lo desaloje por no pagar ese cargo. También prohíbe cargos por mora, penalizaciones, intereses, indemnizaciones pactadas o cargos similares por ese cargo impago. Sin embargo, no cancela un cargo que usted haya aceptado legalmente ni impide que su propietario cobre los montos adeudados. Pregúntele a un abogado cómo se aplica esto a su caso y no ignore ningún aviso ni documento judicial.',
        },
      ],
      evidenceChecklist: [
        'Capturas de pantalla con fecha de todo el anuncio en línea, incluidas la renta y los cargos',
        'Todas las páginas del contrato fechado, además de cualquier lista de cargos o anexos del contrato (addenda)',
        'Facturas o cobros de cargos, comprobantes de pago y mensajes sobre las divulgaciones de cargos',
        'Cualquier aviso de terminación de contrato, aviso de desalojo o documento judicial, con la fecha y cómo se entregó',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title:
        '三藩市租屋費用披露規定（適用於 2027 年 1 月 1 日或之後的廣告及租約）',
      shortDescription:
        '2027 年 1 月 1 日或之後的三藩市網上租屋廣告必須預先列出費用；日期為該日或之後的租約必須顯示每月總費用。',
      summary:
        '2027 年 1 月 1 日或之後的三藩市網上租屋廣告必須清楚列出任何申請費、審查費或類似費用。如果廣告顯示租金，亦必須在租金旁邊以相同字體大小顯示預計每月總費用 (Total Estimated Monthly Cost)。日期為 2027 年 1 月 1 日或之後的租約，必須在第一頁及租約中每次出現租金的旁邊顯示該總額，並分項列出各項費用。如果廣告的總費用披露未實質遵守這些規定，或租約要求支付某項費用而未實質遵守披露規定，您可能有權提前終止租約。如果受涵蓋的租約要求支付某項費用而未實質遵守披露規定，您的房東亦不能因未繳付該費用而迫遷您或收取逾期罰款。採取行動前，請先諮詢租客輔導員或律師。',
      keywords: [
        '隱藏費用',
        '雜費',
        '租屋費用',
        '每月總費用',
        '預計每月總費用',
        '網上租屋廣告',
        '申請費',
        '審核費',
        '租約披露',
        '2027年1月',
      ],
      eligibility: [
        '您正在三藩市尋找或租住單位。請向租客輔導員查詢三藩市《租務條例》(San Francisco Rent Ordinance, Chapter 37) 是否涵蓋該單位。',
        '網上租屋廣告規定自 2027 年 1 月 1 日起適用。租約規定適用於日期為 2027 年 1 月 1 日或之後的租約。',
      ],
      exceptions: [
        '網上租屋廣告規定在 2027 年 1 月 1 日之前不適用，租約規定亦不涵蓋日期早於該日的租約。',
        '列出某項費用並不代表房東可以向受租金管制保障的租客收取三藩市《租務條例》（第 37 章）所禁止的費用或加租。',
        '對於受涵蓋租約要求支付而未有實質合規披露的費用，S.F. Admin. Code § 37.9G(d) 禁止因未繳付該費用而迫遷租客及收取逾期罰款，但不會取消您在租約中以其他合法方式同意支付的費用，亦不會阻止房東追討欠款。',
        '房東的披露是否實質符合法律規定，取決於您個案的具體細節。如果您收到任何迫遷通知或法院文件，請立即尋求法律協助，切勿錯過任何回應期限。',
      ],
      actionSteps: [
        {
          title: '保存並核對 2027 年 1 月 1 日或之後的網上租屋廣告',
          description:
            '保存顯示日期的廣告副本。檢查是否清楚顯示任何申請費、審查費或類似費用。如果廣告列出租金，請檢查租金旁邊是否以相同字體大小列出預計每月總費用 (Total Estimated Monthly Cost)，並附有清單列明每項所含費用的用途及金額。該總額包括基本租金，以及作為租住條件您必須向房東或代房東支付的其他合法持續性費用。',
        },
        {
          title: '核對日期為 2027 年 1 月 1 日或之後的租約',
          description:
            '在第一頁查找預計每月總費用 (Total Estimated Monthly Cost)，並檢查在租約中每次列出租金的旁邊是否都以相同字體大小顯示該總額。租約必須分項列出每項所含費用的用途和金額。如果某項費用每月金額不同，租約必須說明其計算方法，並列明該單位過去 12 個月的平均每月費用。',
        },
        {
          title: '如因缺少披露而打算終止租約，請先諮詢律師',
          description:
            '如果網上租屋廣告未實質遵守總費用披露規定，承租該單位的租客有權在租約期內隨時向房東發出書面通知以終止租約。房東不得僅因該提前終止而收取罰款或從您的押金中扣款。如果您的租約要求收取某項費用卻未實質遵守披露規定，您亦根據 S.F. Admin. Code § 37.9G(c) 享有這項權利。採取行動前，請先請律師審閱您的文件和通知。',
        },
        {
          title: '就租約中未披露的費用尋求法律意見',
          description:
            '如果受涵蓋的租約要求收取某項費用而未實質遵守披露規定，S.F. Admin. Code § 37.9G(d) 禁止房東因您未繳付該費用而迫遷您。該條文亦禁止就該未繳費用收取滯納金、罰款、利息、預定違約金或類似費用。但是，該條文不會取消您以其他合法方式同意支付的費用，亦不會阻止房東追討欠款。請諮詢律師此規定如何適用於您，切勿忽略任何通知或法院文件。',
        },
      ],
      evidenceChecklist: [
        '附有日期的整個網上租屋廣告截圖，包括租金及各項費用',
        '附有日期的整份租約每一頁，以及所有費用表或附加頁（增補條款 / addenda）',
        '費用帳單或催款通知、付款紀錄及有關費用披露的訊息',
        '任何終止租約通知、迫遷通知或法院文件，連同日期及送達方式',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title:
        'Mga pagbubunyag ng bayarin sa upa sa San Francisco (mga listing at kontrata mula Enero 1, 2027)',
      shortDescription:
        'Ang mga online rental listing sa San Francisco mula Enero 1, 2027 ay dapat maglista agad ng mga bayarin, at ang mga kontrata ng upa na may petsang sa araw na iyon o mas bago ay dapat magpakita ng kabuuang buwanang gastos.',
      summary:
        'Ang mga online rental listing sa San Francisco mula Enero 1, 2027 ay dapat malinaw na magpakita ng anumang bayad sa aplikasyon, screening fee o katulad na singil. Kung ipinapakita ng listing ang upa, dapat din nitong ipakita ang Total Estimated Monthly Cost (Kabuuang Tinatayang Buwanang Gastos) katabi mismo ng upa sa parehong laki ng font. Ang mga kontrata ng upa na may petsang Enero 1, 2027 o mas bago ay dapat magpakita ng kabuuang iyon sa unang pahina at katabi ng upa saanman nakalista ang upa, at dapat ilista nang hiwalay ang bawat bayarin. Kung hindi substantially compliant ang pagbubunyag ng kabuuang gastos sa listing, o humihingi ang kontrata ng bayarin nang walang substantially compliant na pagbubunyag, maaaring may karapatan kayong tapusin nang maaga ang inyong kontrata ng upa. Kung humihingi ang isang sakop na kontrata ng bayarin nang walang substantially compliant na pagbubunyag, hindi rin kayo maaaring paalisin ng inyong landlord o singilin ng multa sa pagkahuli dahil sa hindi nabayarang singil na iyon. Makipag-usap muna sa isang tenant counselor o abogado bago kumilos.',
      keywords: [
        'hidden fees',
        'nakatagong bayarin',
        'rental fees',
        'total estimated monthly cost',
        'online listing',
        'application fee',
        'screening fee',
        'kontrata ng upa',
        'Enero 2027',
        'January 2027',
        'dagdag na singil',
      ],
      eligibility: [
        'Naghahanap o nangungupahan kayo ng tirahan sa San Francisco. Magtanong sa isang tenant counselor kung sakop ng San Francisco Rent Ordinance (Chapter 37) ang unit.',
        'Naaangkop ang mga patakaran para sa online listing mula Enero 1, 2027. Naaangkop ang mga patakaran para sa kontrata sa mga kontrata ng upa na may petsang Enero 1, 2027 o mas bago.',
      ],
      exceptions: [
        'Hindi naaangkop ang mga patakaran para sa online listing bago ang Enero 1, 2027, at hindi saklaw ng mga patakaran para sa kontrata ang mga kontrata ng upa na may petsang mas maaga sa araw na iyon.',
        'Ang paglilista ng bayarin ay hindi nagbibigay ng pahintulot sa landlord na maningil ng bayarin o magtaas ng upa kung hindi ito pinapayagan ng San Francisco Rent Ordinance (Chapter 37) para sa tenant na sakop ng rent control.',
        'Para sa bayaring hinihingi ng isang sakop na kontrata nang walang substantially compliant na pagbubunyag, ipinagbabawal ng Section 37.9G(d) ang eviction dahil sa hindi pagbabayad nito at mga singil sa pagkahuli dahil sa hindi nabayarang bayaring iyon, ngunit hindi nito binubura ang bayarin na legal ninyong sinang-ayunan sa inyong kontrata o pinipigilan ang inyong landlord na singilin ang halagang dapat bayaran.',
        'Nakadepende sa mga detalye ng inyong kaso kung halos sumusunod sa batas ang pagbubunyag ng landlord. Kung makatanggap kayo ng abiso ng eviction o mga papeles ng korte, humingi agad ng legal na tulong at huwag palampasin ang anumang deadline ng pagsagot.',
      ],
      actionSteps: [
        {
          title: 'I-save at suriin ang mga online listing mula Enero 1, 2027',
          description:
            'Mag-save ng kopya ng listing na kita ang petsa. Suriin kung malinaw na ipinapakita ang anumang bayad sa aplikasyon, screening fee o katulad na singil. Kung ipinapakita ng listing ang upa, tingnan kung ang Total Estimated Monthly Cost ay nasa tabi mismo nito sa parehong laki ng font, na may listahan ng layunin at halaga ng bawat kasamang bayarin. Saklaw ng kabuuang iyon ang base rent dagdag pa ang iba pang legal na tuloy-tuloy na bayaring kailangan ninyong bayaran sa landlord, o sa ngalan ng landlord, bilang kondisyon ng pangungupahan.',
        },
        {
          title:
            'Suriin ang mga kontrata ng upa na may petsang Enero 1, 2027 o mas bago',
          description:
            'Tingnan sa unang pahina ang Total Estimated Monthly Cost, at suriin kung lumilitaw ito katabi mismo ng upa sa parehong laki ng font saanman nakalista ang upa. Dapat ilista nang hiwalay ng kontrata ang bawat kasamang bayarin, kasama ang layunin at halaga nito. Kung nagbabago-bago bawat buwan ang isang bayarin, dapat ipaliwanag ng kontrata kung paano ito kinukuwenta at ilahad ang karaniwang buwanang gastos ng unit sa nakalipas na 12 buwan.',
        },
        {
          title:
            'Magtanong sa abogado bago tapusin ang inyong kontrata dahil sa kulang na pagbubunyag',
          description:
            'Kung ang isang online listing ay hindi halos sumusunod sa mga patakaran sa pagbubunyag ng kabuuang gastos, may opsyon ang tenant na umupa ng unit na tapusin ang kontrata anumang oras habang may bisa ito sa pamamagitan ng pagbibigay ng nakasulat na abiso sa landlord. Hindi maaaring maningil ng multa o magbawas sa inyong deposito ang landlord dahil lamang sa maagang pagtatapos na iyon. Mayroon din kayong ganitong opsyon sa ilalim ng S.F. Admin. Code § 37.9G(c) kung humihingi ang inyong kontrata ng bayarin nang hindi halos sumusunod sa mga patakaran sa pagbubunyag. Magpatingin sa abogado upang suriin ang inyong mga dokumento at abiso bago kayo kumilos.',
        },
        {
          title:
            'Humingi ng legal na payo tungkol sa bayarin sa kontrata na hindi ibinunyag',
          description:
            'Kung humihingi ang isang sakop na kontrata ng bayarin nang hindi halos sumusunod sa mga patakaran sa pagbubunyag, pinipigilan ng S.F. Admin. Code § 37.9G(d) ang inyong landlord na paalisin kayo dahil sa hindi pagbabayad ng bayaring iyon. Ipinagbabawal din nito ang mga late fee, multa, interes, liquidated damages o katulad na singil para sa hindi nabayarang bayaring iyon. Gayunpaman, hindi nito binubura ang bayaring legal ninyong sinang-ayunan, o pinipigilan ang inyong landlord na singilin ang halagang dapat bayaran. Magtanong sa abogado kung paano ito naaangkop sa inyo, at huwag balewalain ang anumang abiso o papeles ng korte.',
        },
      ],
      evidenceChecklist: [
        'Mga screenshot na may petsa ng buong online listing, kabilang ang upa at mga bayarin',
        'Bawat pahina ng kontrata ng upa na may petsa, pati ang anumang listahan ng bayarin o dagdag na pahina ng kontrata (addenda)',
        'Mga bill o singil para sa mga bayarin, rekord ng pagbabayad at mga mensahe tungkol sa pagbubunyag ng bayarin',
        'Anumang abiso ng pagtatapos ng kontrata, abiso ng eviction o mga papeles ng korte, kasama ang petsa at kung paano ito inihatid',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title:
        'Quy định công khai phí thuê nhà tại San Francisco (tin đăng và hợp đồng từ ngày 1 tháng 1 năm 2027)',
      shortDescription:
        'Tin đăng cho thuê trực tuyến tại San Francisco từ ngày 1 tháng 1 năm 2027 trở đi phải liệt kê rõ các khoản phí ngay từ đầu, và hợp đồng thuê nhà ghi từ ngày đó trở đi phải hiển thị tổng chi phí hằng tháng.',
      summary:
        'Tin đăng cho thuê nhà trực tuyến tại San Francisco từ ngày 1 tháng 1 năm 2027 trở đi phải công khai rõ ràng mọi khoản phí nộp đơn, phí xét duyệt hoặc các khoản phí tương tự. Nếu tin đăng nêu giá thuê, tin đăng cũng phải hiển thị Tổng Chi Phí Ước Tính Hằng Tháng (Total Estimated Monthly Cost) ngay bên cạnh giá thuê với cùng cỡ chữ. Hợp đồng thuê nhà ghi ngày 1 tháng 1 năm 2027 trở về sau phải hiển thị tổng số tiền đó ở trang đầu tiên và ngay cạnh giá thuê ở mọi nơi giá thuê xuất hiện, đồng thời liệt kê riêng từng khoản phí. Nếu việc công khai tổng chi phí trong tin đăng không tuân thủ cơ bản các quy định này, hoặc hợp đồng yêu cầu một khoản phí mà không tuân thủ cơ bản các quy định công khai, quý vị có thể có quyền chấm dứt hợp đồng thuê nhà trước hạn. Nếu hợp đồng thuộc diện điều chỉnh yêu cầu một khoản phí mà không tuân thủ cơ bản các quy định công khai, chủ nhà cũng không được trục xuất quý vị hay thu phí phạt chậm trả đối với khoản phí chưa đóng đó. Hãy trao đổi với chuyên viên tư vấn cho người thuê nhà hoặc luật sư trước khi hành động.',
      keywords: [
        'phí ẩn',
        'phí thuê nhà',
        'tổng chi phí ước tính hằng tháng',
        'tin đăng trực tuyến',
        'phí nộp đơn',
        'phí xét duyệt',
        'công khai phí hợp đồng',
        'tháng 1 năm 2027',
        'hidden fees',
        'total estimated monthly cost',
      ],
      eligibility: [
        'Quý vị đang tìm hiểu hoặc đang thuê nhà tại San Francisco. Hãy hỏi chuyên viên tư vấn cho người thuê nhà xem Sắc lệnh Thuê nhà San Francisco (San Francisco Rent Ordinance, Chapter 37) có áp dụng cho căn hộ đó hay không.',
        'Quy định đối với tin đăng trực tuyến áp dụng từ ngày 1 tháng 1 năm 2027. Quy định đối với hợp đồng áp dụng cho các hợp đồng thuê nhà ghi ngày 1 tháng 1 năm 2027 trở về sau.',
      ],
      exceptions: [
        'Quy định đối với tin đăng trực tuyến không áp dụng trước ngày 1 tháng 1 năm 2027, và quy định đối với hợp đồng không áp dụng cho các hợp đồng thuê nhà ghi ngày sớm hơn ngày đó.',
        'Việc liệt kê một khoản phí không cho phép chủ nhà thu phí hoặc tăng tiền thuê nhà nếu Sắc lệnh Thuê nhà San Francisco (Chương 37) không cho phép điều đó đối với người thuê nhà thuộc diện kiểm soát tiền thuê nhà.',
        'Đối với khoản phí được yêu cầu trong hợp đồng thuộc diện điều chỉnh mà không được công khai tuân thủ cơ bản quy định, Mục 37.9G(d) cấm trục xuất vì không trả khoản phí đó và phạt chậm trả do khoản phí chưa đóng đó, nhưng không xóa bỏ khoản phí mà quý vị đã thỏa thuận hợp pháp trong hợp đồng hay ngăn chủ nhà thu hồi số tiền còn nợ.',
        'Việc công khai của chủ nhà có tuân thủ cơ bản theo luật hay không tùy thuộc vào chi tiết cụ thể trong trường hợp của quý vị. Nếu quý vị nhận được thông báo trục xuất hoặc giấy tờ tòa án, hãy tìm trợ giúp pháp lý ngay lập tức và đừng bỏ lỡ bất kỳ hạn chót phản hồi nào.',
      ],
      actionSteps: [
        {
          title:
            'Lưu và kiểm tra tin đăng trực tuyến từ ngày 1 tháng 1 năm 2027 trở đi',
          description:
            'Lưu lại bản sao tin đăng có hiển thị rõ ngày tháng. Kiểm tra xem mọi khoản phí nộp đơn, phí xét duyệt hoặc khoản phí tương tự có được hiển thị rõ ràng hay không. Nếu tin đăng nêu giá thuê, hãy kiểm tra xem Tổng Chi Phí Ước Tính Hằng Tháng (Total Estimated Monthly Cost) có nằm ngay bên cạnh với cùng cỡ chữ hay không, kèm danh sách nêu rõ mục đích và số tiền của từng khoản phí được tính vào. Tổng số này bao gồm tiền thuê cơ bản cộng với mọi khoản phí định kỳ hợp pháp khác mà quý vị phải trả cho chủ nhà, hoặc trả thay mặt chủ nhà, như một điều kiện thuê nhà.',
        },
        {
          title:
            'Kiểm tra hợp đồng thuê nhà ghi ngày 1 tháng 1 năm 2027 trở về sau',
          description:
            'Xem trang đầu tiên để tìm Tổng Chi Phí Ước Tính Hằng Tháng (Total Estimated Monthly Cost), và kiểm tra xem con số này có xuất hiện ngay bên cạnh giá thuê với cùng cỡ chữ ở mọi nơi giá thuê được nêu hay không. Hợp đồng phải liệt kê riêng từng khoản phí được tính vào, kèm mục đích và số tiền. Nếu một khoản phí thay đổi theo từng tháng, hợp đồng phải giải thích cách tính và nêu mức chi phí trung bình hằng tháng của căn hộ trong 12 tháng trước đó.',
        },
        {
          title:
            'Hỏi luật sư trước khi chấm dứt hợp đồng vì thiếu công khai phí',
          description:
            'Nếu một tin đăng trực tuyến không tuân thủ cơ bản quy định công khai tổng chi phí, người thuê nhà tại căn hộ đó có quyền chọn chấm dứt hợp đồng vào bất kỳ thời điểm nào trong thời hạn hợp đồng bằng cách gửi thông báo bằng văn bản cho chủ nhà. Chủ nhà không được phạt tiền hoặc khấu trừ tiền đặt cọc của quý vị chỉ vì việc chấm dứt sớm đó. Quý vị cũng có quyền chọn này theo S.F. Admin. Code § 37.9G(c) nếu hợp đồng của quý vị yêu cầu đóng một khoản phí mà không tuân thủ cơ bản các quy định công khai. Hãy nhờ luật sư xem xét giấy tờ và thông báo của quý vị trước khi hành động.',
        },
        {
          title:
            'Xin tư vấn pháp lý về khoản phí hợp đồng không được công khai',
          description:
            'Nếu một hợp đồng thuộc diện điều chỉnh yêu cầu đóng một khoản phí mà không tuân thủ cơ bản các quy định công khai, S.F. Admin. Code § 37.9G(d) ngăn chủ nhà trục xuất quý vị vì không đóng khoản phí đó. Điều khoản này cũng cấm thu phí trễ hạn, tiền phạt, tiền lãi, tiền bồi thường ấn định trước hoặc các khoản tương tự đối với khoản phí chưa trả đó. Tuy nhiên, quy định này không xóa bỏ khoản phí mà quý vị đã thỏa thuận hợp pháp, hay ngăn chủ nhà thu hồi số tiền còn nợ. Hãy hỏi luật sư quy định này áp dụng với quý vị thế nào, và đừng bỏ qua bất kỳ thông báo hay giấy tờ tòa án nào.',
        },
      ],
      evidenceChecklist: [
        'Ảnh chụp màn hình có ghi ngày tháng của toàn bộ tin đăng trực tuyến, bao gồm tiền thuê và các khoản phí',
        'Mọi trang của hợp đồng thuê nhà có ghi ngày tháng, cùng tất cả bảng phí hoặc phụ lục hợp đồng (addenda)',
        'Hóa đơn hoặc yêu cầu đóng phí, chứng từ thanh toán và tin nhắn liên quan đến việc công khai phí',
        'Mọi thông báo chấm dứt hợp đồng, thông báo trục xuất hoặc giấy tờ tòa án, kèm ngày nhận và cách thức giao nhận',
      ],
    },
  },
};
