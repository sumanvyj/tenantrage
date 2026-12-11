// Translations for the repairs-services slice, keyed by issue id. Merged into the
// issues in ../index.ts. English in the issue itself is the source of truth.

import { repairLetter } from './repairLetter.ts';
import type { IssueTranslations } from './types.ts';

export const translations: IssueTranslations = {
  'decreased-housing-services': {
    es: {
      reviewedBy: 'ai-only',
      featuredHook:
        'Si vive en una unidad con control de rentas y le quitan el estacionamiento, la lavandería o el almacenamiento, es posible que le bajen el alquiler.',
      title:
        'Mi propietario me quitó el estacionamiento, la lavandería, el almacén u otro servicio',
      shortDescription:
        'Es posible que pueda pedirle a la Junta de Rentas (Rent Board) que le baje la renta si su propietario elimina o reduce un servicio que venía con su vivienda.',
      summary:
        'Si su propietario reduce o quita un servicio sin bajarle la renta, es posible que pueda presentar una petición gratuita (una solicitud formal) ante la Junta de Rentas (Rent Board) para pedir una reducción de renta. Según la Ordenanza de Rentas de San Francisco (San Francisco Rent Ordinance), los «servicios de vivienda» son servicios relacionados con su unidad, como el estacionamiento, la lavandería, la calefacción, el ascensor, las reparaciones o los muebles. Cuando un propietario reduce sustancialmente o elimina un servicio de vivienda, la ley generalmente exige una reducción de renta equivalente. Hay reglas especiales si la pérdida es temporal durante trabajos sísmicos obligatorios (obras contra terremotos). Solo los inquilinos de unidades con control de rentas pueden presentar esta petición. La Junta de Rentas no puede obligar a su propietario a devolver el servicio; solo puede ordenar una reducción de renta. Por lo general, las reducciones cubren únicamente el año anterior a la fecha en que presenta la petición. Que usted califique depende de su unidad y de los hechos, por lo que esta guía no da por hecho que califica.',
      keywords: [
        'servicios de vivienda',
        'reducción de servicios',
        'estacionamiento',
        'parqueo',
        'garaje',
        'lavandería',
        'almacén',
        'bodega',
        'storage',
        'gimnasio',
        'comodidades',
        'quitaron servicio',
        'bajar la renta',
        'reducción de renta',
        'petición Junta de Rentas',
        'Rent Board',
        '10.10',
      ],
      eligibility: [
        'Usted vive en una unidad con control de rentas en San Francisco.',
        'El servicio se proporcionaba cuando comenzó su arrendamiento, se prometió antes de que comenzara de una manera que puede comprobar, es algo que razonablemente se espera tener (como calefacción o agua), o se agregó después y usted pagó un monto adicional por él.',
        'Su propietario redujo sustancialmente o eliminó el servicio sin bajarle la renta.',
      ],
      exceptions: [
        'La mayoría de las unidades más nuevas y muchas unidades reguladas por el gobierno no están cubiertas por esta petición. La cobertura depende de su unidad y del programa de vivienda, así que consulte con la Junta de Rentas en lugar de asumir que toda vivienda asequible queda excluida.',
        'Las reducciones de renta normalmente solo cubren el año anterior a la fecha en que presenta su petición. Las reducciones por más tiempo solo se aplican si existen circunstancias extraordinarias o si su propietario tuvo aviso del problema durante mucho tiempo.',
        'Si un servicio se agregó después de que se mudó y usted no pagó extra por él, se necesita una revisión individual. Un consejero de inquilinos puede ayudarle a verificar si fue prometido o si era razonablemente esperado.',
        'Si un servicio se suspende temporalmente por trabajos sísmicos obligatorios (obras contra terremotos), otras reglas bajo el Chapter 65A pueden exigir un pago o un servicio de reemplazo en lugar de una reducción de renta. Pida a un consejero de inquilinos que revise su situación.',
        'La Junta de Rentas puede ordenar una reducción de renta, pero no puede obligar a su propietario a devolver el servicio.',
      ],
      evidenceChecklist: [
        'Su contrato de arrendamiento o cualquier documento que demuestre que el servicio estaba incluido o prometido cuando se mudó (como anuncios, correos electrónicos o reglas de la casa)',
        'Fotos o videos que muestren el servicio antes y después del cambio',
        'Cualquier aviso o mensaje de su propietario sobre el cambio',
        'Copias con fecha de sus solicitudes por escrito a su propietario',
        'Recibos de renta o estados de cuenta bancarios que muestren que su renta no bajó',
      ],
      questions: {
        tenantName: { label: 'Su nombre completo' },
        landlordName: {
          label: 'Nombre del propietario o administrador de la propiedad',
        },
        unitAddress: { label: 'Dirección de su unidad en San Francisco' },
        serviceType: {
          label: '¿Qué servicio quitó o redujo su propietario?',
          options: {
            parking: 'Estacionamiento',
            laundry: 'Lavandería',
            storage: 'Almacén o bodega',
            'shared space': 'Gimnasio u otro espacio compartido',
            other: 'Otra cosa',
          },
        },
        serviceDescription: {
          label: 'Describa el servicio y qué cambió',
          helpText:
            'Por ejemplo: «Me quitaron mi espacio asignado en el garaje» o «Cerraron el cuarto de lavandería».',
        },
        rentControlled: {
          label:
            '¿Su unidad está cubierta por el control de rentas de San Francisco?',
          helpText:
            'La mayoría de las unidades construidas después del 13 de junio de 1979 y algunas viviendas reguladas por el gobierno no están cubiertas por esta petición. Las reglas de cobertura tienen excepciones, así que si no está seguro/a, un consejero de inquilinos o la Junta de Rentas puede ayudarle a verificarlo.',
          options: {
            yes: 'Sí',
            no: 'No',
          },
        },
        includedAtStart: {
          label: '¿Cómo pasó este servicio a ser parte de su renta?',
          helpText:
            'Un servicio cuenta si venía con su unidad, se lo prometieron antes de mudarse de una manera que puede comprobar, es razonablemente esperado (como calefacción o agua), o se agregó después y usted pagó extra por él.',
          options: {
            'in-lease': 'Está en mi contrato de arrendamiento',
            provided: 'Me lo daban o me lo prometieron antes de mudarme',
            expected:
              'Es algo razonablemente esperado (como calefacción, agua o ascensor)',
            'added-paid': 'Se agregó después y pago extra por él',
            no: 'Se agregó después sin costo adicional',
          },
        },
        substantialLoss: {
          label: '¿Fue una pérdida sustancial?',
          helpText:
            'Piense en cuánto tiempo duró la pérdida y cuánto afecta su vida diaria. La Junta de Rentas decide si una reducción es sustancial (lo suficientemente importante para calificar).',
        },
        rentReduced: {
          label: '¿Su propietario le bajó la renta para compensar la pérdida?',
        },
        seismicWork: {
          label:
            '¿El servicio está suspendido solo por un tiempo debido a trabajos sísmicos obligatorios (obras contra terremotos) exigidos por el Building Code Chapter 34B?',
          helpText:
            'Hay reglas diferentes para una pérdida temporal durante estos trabajos obligatorios. Si no está seguro/a, un consejero de inquilinos o la Junta de Rentas puede ayudarle a verificarlo.',
        },
        lossDate: {
          label: '¿Cuándo perdió el servicio (o cuándo se redujo)?',
        },
      },
      ruleExplanations: [
        'Según la Regla 10.10 de la Junta de Rentas (Rent Board Rule 10.10), la pérdida del servicio debe ser sustancial. Un consejero de inquilinos puede ayudarle a evaluar cuánto tiempo duró y cómo le afecta.',
        'Solo los inquilinos de unidades con control de rentas pueden presentar esta petición ante la Junta de Rentas.',
        'El San Francisco Administrative Code § 37.2(r) dice que los inquilinos no tienen derecho a una reducción de renta por la pérdida temporal de ciertos servicios de vivienda durante trabajos sísmicos obligatorios exigidos por el Building Code Chapter 34B. Pida a un consejero de inquilinos o a la Junta de Rentas que revise si esto se aplica a su servicio y qué otras reglas podrían ayudarle.',
        'Su propietario le bajó la renta. Antes de decidir si presenta una petición, pregunte a un consejero de inquilinos si la rebaja corresponde al valor del servicio perdido.',
        'La Regla 10.10 de la Junta de Rentas incluye específicamente los servicios agregados después por los que usted pagó extra. Si no pagó extra, pida a un consejero de inquilinos que revise si el servicio fue prometido o si era razonablemente esperado.',
        'Su unidad tiene control de rentas, el servicio formaba parte de su renta y su propietario no le bajó la renta. La Junta de Rentas toma la decisión final sobre si la pérdida es sustancial.',
      ],
      actionSteps: [
        {
          title: 'Documente la pérdida',
          description:
            'Anote cuál era el servicio, cuándo se detuvo o cambió y cómo le afecta. Tome fotos o videos, por ejemplo, de un cuarto de lavandería cerrado con llave o de un espacio de estacionamiento asignado a otra persona.',
        },
        {
          title: 'Avísele a su propietario por escrito',
          description:
            'Escríbale a su propietario pidiéndole que restablezca el servicio o baje su renta, y guarde una copia. La Regla 10.10 de la Junta de Rentas no establece un requisito aparte de que usted personalmente avise al propietario antes de presentar la petición. El aviso puede provenir de usted o de otra fuente confiable (por escrito o de forma verbal), y el aviso implícito (constructive notice, cuando la ley considera que el propietario ya estaba enterado) también puede importar. Guarde prueba del aviso: normalmente las reducciones de renta solo cubren el año anterior a la presentación, y que el propietario haya tenido aviso a largo plazo es una de las excepciones.',
        },
        {
          title: 'Presente una petición gratuita por disminución de servicios',
          description:
            'Si su propietario no restablece el servicio, puede presentar una Petición de Inquilino (Tenant Petition) ante la Junta de Rentas (Form 516A, más el Form A para enumerar cada servicio perdido). Presentarla es gratis. Incluya una declaración describiendo cada servicio, cuánto cree que vale y la fecha en que comenzó la pérdida (y cuándo terminó, si ya terminó). Por lo general, su caso pasa primero a mediación (una reunión para intentar llegar a un acuerdo) y luego a una audiencia de arbitraje si es necesario.',
        },
        {
          title: 'No espere demasiado para presentar la petición',
          description:
            'Las reducciones de renta suelen cubrir solo el año anterior a la fecha en que presenta su petición. Las reducciones por más tiempo solo aplican si su propietario tuvo aviso del problema durante mucho tiempo o si hay circunstancias extraordinarias.',
        },
        {
          title: 'Consulte reglas especiales con un consejero',
          description:
            'Si perdió un servicio temporalmente debido a trabajos sísmicos obligatorios (obras contra terremotos), puede aplicarse un proceso diferente para recibir compensación o un servicio de reemplazo. Pida a la Junta de Rentas o a un consejero de inquilinos que revise las obras y si su unidad está cubierta.',
        },
        {
          title: 'Sepa qué puede ordenar la Junta de Rentas',
          description:
            'La Junta de Rentas puede ordenar una reducción de renta por el servicio perdido, pero no puede obligar a su propietario a devolver el servicio.',
        },
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Para: {{landlordName}}',
        'Asunto: Disminución de servicios de vivienda en {{unitAddress}}',
        '',
        'Estimado/a {{landlordName}}:',
        '',
        'Le escribo sobre un servicio de vivienda en {{unitAddress}} que entiendo formaba parte de mi renta y que ha sido eliminado o reducido.',
        '',
        'Servicio: {{serviceType}}',
        'Qué cambió: {{serviceDescription}}',
        '',
        'Este cambio comenzó aproximadamente el {{lossDate}}. Me gustaría hablar sobre cómo restablecer el servicio o ajustar la renta para reflejar este cambio.',
        '',
        'Por favor, restablezca este servicio. Si no planea restablecerlo, le pido que me informe por escrito qué reducción de renta propone.',
        '',
        'Según el San Francisco Administrative Code § 37.2(r), una reducción sustancial o eliminación de un servicio de vivienda generalmente requiere una reducción de renta equivalente, sujeta a la cobertura y a reglas especiales como cambios temporales durante trabajos sísmicos obligatorios. Preferiría resolver esto directamente con usted.',
        '',
        'Le agradecería una respuesta dentro de 14 días a partir de esta carta. Esta es una fecha solicitada para responder, no un plazo legal.',
        '',
        'Atentamente,',
        '{{tenantName}}',
      ].join('\n'),
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      featuredHook:
        '如果您住在受租金管制的單位，失去停車位、洗衣設施或儲物空間，可能可以減租。',
      title: '房東取消了我的停車位、洗衣房、儲物空間或其他服務',
      shortDescription:
        '如果房東取消或縮減原本隨房屋提供的服務，您或許可以向租務委員會 (Rent Board) 申請減租。',
      summary:
        '如果房東縮減或取消一項服務，卻沒有相應降低您的租金，您或許可以向租務委員會 (Rent Board) 免費提交請願書（正式申請），要求減租。根據三藩市《租務條例》(San Francisco Rent Ordinance)，「住房服務」指與您的租住單位有關的服務，例如停車位、洗衣房、暖氣、電梯、維修或傢俱。當房東大幅縮減或取消某項住房服務時，法律通常要求給予相應的租金減免。如果服務是因強制性防震工程而暫時中斷，則適用特別規定。只有受租金管制單位的租客才能提交此類請願書。租務委員會無法強迫房東恢復服務，只能下令減租。減租通常只追溯至您提交請願書前的一年。您是否符合資格取決於您的單位及具體事實，因此本指南不會假設您一定符合資格。',
      keywords: [
        '住房服務',
        '服務減少',
        '停車位',
        '車位',
        '車庫',
        '洗衣房',
        '洗衣機',
        '儲物室',
        '儲物空間',
        '健身室',
        '設施取消',
        '減租',
        '租務委員會請願',
        'Rent Board',
        '10.10',
      ],
      eligibility: [
        '您居住在三藩市受租金管制的單位。',
        '該服務在您的租賃開始時已包含在內、租賃開始前曾獲房東以可證實的方式承諾、屬於合理預期的服務（例如暖氣或食水），或是後來新增且您為此額外付費的服務。',
        '您的房東大幅縮減或取消了該服務，卻沒有降低您的租金。',
      ],
      exceptions: [
        '大多數較新的單位和許多受政府規管的單位不適用此請願。單位是否受保障視乎單位本身及住房計劃而定，請向租務委員會查詢，不要假設所有可負擔房屋都被排除在外。',
        '減租通常只涵蓋提交請願書前的一年。只有在出現特殊情況，或房東長期已獲悉該問題時，才可追溯更長時間。',
        '如果某項服務是您搬入後才新增，而且您沒有為此額外付費，則需要個別審視。租客輔導員可以幫您了解該服務是否曾獲承諾或屬於合理預期。',
        '如果服務因強制性防震工程而暫時切斷，Chapter 65A 下的不同規則可能要求給予補償或替代服務，而非減租。請找租客輔導員檢視您的情況。',
        '租務委員會可以下令減租，但無法強迫房東恢復該服務。',
      ],
      evidenceChecklist: [
        '您的租約，或任何證明該服務在您搬入時已包含或獲承諾的資料（例如招租廣告、電郵或住戶守則）',
        '顯示服務改變前後情況的照片或影片',
        '房東發出的任何有關服務改變的通知或訊息',
        '您寄給房東並註明日期的書面要求副本',
        '證明您的租金沒有降低的租金收據或銀行紀錄',
      ],
      questions: {
        tenantName: { label: '您的全名' },
        landlordName: { label: '房東或物業管理人姓名' },
        unitAddress: { label: '您的三藩市住址' },
        serviceType: {
          label: '房東取消或縮減了哪一項服務？',
          options: {
            parking: '停車位',
            laundry: '洗衣房',
            storage: '儲物空間',
            'shared space': '健身室或其他共用空間',
            other: '其他服務',
          },
        },
        serviceDescription: {
          label: '請描述該項服務及發生的改變',
          helpText:
            '例如：「原本分配給我的車庫車位被收回」或「洗衣房已被關閉」。',
        },
        rentControlled: {
          label: '您的單位是否受三藩市租金管制保障？',
          helpText:
            '大多數在 1979 年 6 月 13 日之後建成的單位，以及部分受政府規管的房屋不適用此請願。保障範圍有例外情況；如您不確定，租客輔導員或租務委員會可以幫您查詢。',
          options: {
            yes: '是',
            no: '否',
          },
        },
        includedAtStart: {
          label: '這項服務最初是如何成為您租約一部分的？',
          helpText:
            '如果服務原本隨單位提供、搬入前曾獲房東以可證實的方式承諾、屬於合理預期（例如暖氣或食水），或後來新增且您為此額外付費，均屬合資格服務。',
          options: {
            'in-lease': '寫在我的租約內',
            provided: '我搬入前已提供或曾獲承諾',
            expected: '屬於合理預期的服務（例如暖氣、食水或電梯）',
            'added-paid': '後來才新增，而我為此額外付費',
            no: '後來才新增，而且無需額外費用',
          },
        },
        substantialLoss: {
          label: '這項服務損失是否屬於「大幅」（實質性）減少？',
          helpText:
            '請考慮損失持續了多久，以及對您日常生活的影響有多大。租務委員會會決定縮減是否屬於大幅（足以符合減租資格）。',
        },
        rentReduced: {
          label: '您的房東有沒有因為服務減少而降低您的租金？',
        },
        seismicWork: {
          label:
            '該項服務是否只是因為 Building Code Chapter 34B 規定的強制性防震工程而暫時中斷？',
          helpText:
            '在這類規定工程期間暫時失去服務，適用不同的規則。如果您不確定，租客輔導員或租務委員會可以協助您確認。',
        },
        lossDate: {
          label: '您是在何時失去（或被縮減）該項服務的？',
        },
      },
      ruleExplanations: [
        '根據租務委員會規則第 10.10 條 (Rent Board Rule 10.10)，服務損失必須屬於大幅減少。租客輔導員可以幫您評估損失的持續時間及影響。',
        '只有受租金管制單位的租客才能提交這項租務委員會請願書。',
        '根據 San Francisco Administrative Code § 37.2(r)，在 Building Code Chapter 34B 規定的強制性防震工程期間暫時失去某些住房服務，租客無權獲得減租。請向租客輔導員或租務委員會查詢這是否適用於您的服務，以及有哪些其他規則可能幫到您。',
        '您的房東已經降低了您的租金。在決定是否提交請願書前，請先詢問租客輔導員減租金額是否與失去的服務價值相符。',
        '租務委員會規則第 10.10 條明確涵蓋後來新增且您額外付費的服務。如果您沒有額外付費，請租客輔導員協助確認該服務是否曾獲承諾或屬於合理預期。',
        '您的單位受租金管制、該服務原屬您的租賃一部分，且房東沒有為您減租。損失是否屬於大幅減少，最終由租務委員會決定。',
      ],
      actionSteps: [
        {
          title: '記錄失去的服務',
          description:
            '寫下該服務原本是什麼、何時停止或改變，以及如何影響您。拍下照片或影片作為證據，例如被鎖上的洗衣房或被轉配給他人的停車位。',
        },
        {
          title: '以書面通知房東',
          description:
            '以書面要求房東恢復服務或減租，並保留一份副本。租務委員會規則第 10.10 條並未另行規定您在提交請願書前必須親自通知房東。通知可以來自您本人或其他可靠來源（書面或口頭皆可），而推定通知（constructive notice，即法律上視為房東理應已知悉的情況）也可能產生影響。請保留通知的證據：減租一般只追溯至提交請願書前的一年，而房東長期已知悉問題正是例外情況之一。',
        },
        {
          title: '免費提交「服務減少」請願書',
          description:
            '如果房東不恢復服務，您可以向租務委員會提交租客請願書（Tenant Petition，Form 516A，並附上列出各項受損服務的 Form A）。提交請願書完全免費。請附上說明，列明每項服務的性質、您認為的價值，以及服務減少的開始日期（如已結束，亦請註明結束日期）。您的個案通常會先進入調解程序（雙方開會嘗試和解），如有需要再進行仲裁聆訊。',
        },
        {
          title: '不要拖太久才提交',
          description:
            '減租通常只涵蓋提交請願書前的一年。只有當房東長期已獲悉該問題，或有特殊情況時，才可能涵蓋更長時期。',
        },
        {
          title: '向輔導員查詢特別規定',
          description:
            '如果您是因為強制性防震工程而暫時失去某項服務，可能適用另一套補償或替代服務的程序。請向租務委員會或租客輔導員查詢有關工程及您單位的保障範圍。',
        },
        {
          title: '了解租務委員會的權限',
          description:
            '租務委員會可以針對失去的服務下令減租，但無法強迫您的房東恢復該服務。',
        },
      ],
      letterTemplate: [
        '{{today}}',
        '',
        '收件人：{{landlordName}}',
        '主旨：{{unitAddress}} 住房服務減少事宜',
        '',
        '親愛的 {{landlordName}}：',
        '',
        '我寫這封信是關於 {{unitAddress}} 一項我理解原本屬於我租約一部分的住房服務，該服務已被取消或縮減。',
        '',
        '服務：{{serviceType}}',
        '改變情況：{{serviceDescription}}',
        '',
        '這項改變大約於 {{lossDate}} 開始。我希望與您商討恢復該項服務，或相應調整租金以反映這項改變。',
        '',
        '請恢復這項服務。如果您不打算恢復，請以書面告知您建議給予的減租金額。',
        '',
        '根據 San Francisco Administrative Code § 37.2(r)，當住房服務被大幅縮減或取消時，一般應給予相應的租金減免，但須視乎保障範圍及特別規定（例如強制性防震工程期間的暫時變更）。我希望能直接與您解決這個問題。',
        '',
        '希望您能在本信日期起 14 天內回覆。這只是建議的回覆日期，並非法定期限。',
        '',
        '此致',
        '{{tenantName}}',
      ].join('\n'),
    },
    fil: {
      reviewedBy: 'ai-only',
      featuredHook:
        'Kung rent-controlled ang unit ninyo, maaaring bumaba ang upa ninyo kapag nawalan kayo ng parking, laundry o storage.',
      title:
        'Inalis ng landlord ko ang parking, laundry, storage, o iba pang serbisyo',
      shortDescription:
        'Maaaring makahiling kayo sa Rent Board ng bawas sa upa kung inalis o binawasan ng landlord ninyo ang isang serbisyong kasama sa inyong unit.',
      summary:
        'Kung binawasan o inalis ng landlord ninyo ang isang serbisyo nang hindi binabawasan ang inyong upa, maaari kayong maghain ng libreng petisyon (pormal na kahilingan) sa Rent Board para humiling ng bawas sa upa. Sa ilalim ng San Francisco Rent Ordinance, kabilang sa “mga serbisyo sa pabahay” ang mga serbisyong konektado sa inyong unit—tulad ng parking, laundry, init (heat), elevator, pagkukumpuni, o muwebles. Kapag malaki ang pagbawas o pag-alis ng landlord sa isang serbisyo sa pabahay, karaniwang iniaatas ng batas ang katumbas na bawas sa upa. May hiwalay na patakaran kung pansamantala lang ang pagkawala dahil sa mandatory seismic work (sapilitang pagpapatibay laban sa lindol). Ang mga tenant lamang sa mga unit na sakop ng rent control ang maaaring maghain ng petisyong ito. Hindi maaaring pilitin ng Rent Board ang landlord ninyo na ibalik ang serbisyo; bawas sa upa lamang ang maaari nitong iutos. Karaniwang hanggang isang taon lang bago kayo maghain ang sakop ng bawas sa upa. Nakadepende sa inyong unit at sa mga pangyayari kung kwalipikado kayo, kaya hindi ipinapalagay ng gabay na ito na kwalipikado kayo.',
      keywords: [
        'mga serbisyo sa pabahay',
        'housing services',
        'bawas sa serbisyo',
        'parking',
        'garahe',
        'laundry',
        'labahan',
        'storage',
        'bodega',
        'gym',
        'inalis na serbisyo',
        'bawas sa upa',
        'rent reduction',
        'petisyon sa Rent Board',
        '10.10',
      ],
      eligibility: [
        'Nakatira kayo sa isang unit na sakop ng rent control sa San Francisco.',
        'Kasama na ang serbisyo nang magsimula ang inyong tenancy, ipinangako ito bago magsimula ang tenancy sa paraang mapapatunayan ninyo, makatuwirang inaasahan ito (tulad ng heat o tubig), o idinagdag ito kalaunan at nagbayad kayo nang dagdag para dito.',
        'Malaki ang ibinawas o inalis ng landlord ninyo sa serbisyo nang hindi binabawasan ang inyong upa.',
      ],
      exceptions: [
        'Karamihan sa mas bagong unit at maraming pabahay na pinangangasiwaan ng gobyerno ay hindi sakop ng petisyong ito. Nakadepende ang saklaw sa inyong unit at programa sa pabahay, kaya magtanong sa Rent Board sa halip na ipalagay na hindi sakop ang lahat ng affordable housing.',
        'Karaniwang hanggang isang taon lang bago kayo maghain ng petisyon ang sakop ng bawas sa upa. Mas mahabang panahon lamang ang sinasakop kung may pambihirang sitwasyon o matagal nang alam ng landlord ninyo ang problema.',
        'Kung idinagdag ang serbisyo pagkatapos ninyong lumipat at hindi kayo nagbayad nang dagdag, kailangan itong suriin nang isa-isa. Matutulungan kayo ng isang tenant counselor na tingnan kung ipinangako ito o makatuwirang inaasahan.',
        'Kung pansamantalang naputol ang serbisyo dahil sa mandatory seismic work (sapilitang pagpapatibay laban sa lindol), maaaring ibang patakaran sa ilalim ng Chapter 65A ang mag-atas ng kabayaran o pamalit na serbisyo sa halip na bawas sa upa. Magpasuri sa isang tenant counselor.',
        'Maaaring mag-utos ang Rent Board ng bawas sa upa, pero hindi nito mapipilit ang landlord ninyo na ibalik ang serbisyo.',
      ],
      evidenceChecklist: [
        'Ang inyong kontrata ng upa (lease), o anumang nagpapakitang kasama o ipinangako ang serbisyo nang lumipat kayo (tulad ng mga ad, email, o house rules)',
        'Mga litrato o video na nagpapakita ng serbisyo bago at pagkatapos ng pagbabago',
        'Anumang abiso o mensahe mula sa landlord ninyo tungkol sa pagbabago',
        'Mga kopyang may petsa ng inyong mga nakasulat na kahilingan sa landlord ninyo',
        'Mga resibo ng upa o bank record na nagpapakitang hindi bumaba ang upa ninyo',
      ],
      questions: {
        tenantName: { label: 'Buong pangalan ninyo' },
        landlordName: {
          label: 'Pangalan ng landlord o property manager',
        },
        unitAddress: { label: 'Address ng inyong unit sa San Francisco' },
        serviceType: {
          label: 'Aling serbisyo ang inalis o binawasan ng landlord ninyo?',
          options: {
            parking: 'Parking',
            laundry: 'Laundry',
            storage: 'Storage',
            'shared space': 'Gym o iba pang pinagsasaluhang espasyo',
            other: 'Iba pa',
          },
        },
        serviceDescription: {
          label: 'Ilarawan ang serbisyo at kung ano ang nagbago',
          helpText:
            'Halimbawa: “Binawi ang nakatalagang puwesto ko sa garahe” o “Isinara ang laundry room.”',
        },
        rentControlled: {
          label: 'Sakop ba ng San Francisco rent control ang inyong unit?',
          helpText:
            'Karamihan sa mga unit na itinayo pagkatapos ng June 13, 1979, at ilang pabahay na pinangangasiwaan ng gobyerno ay hindi sakop ng petisyong ito. May mga eksepsiyon ang mga patakaran, kaya kung hindi kayo sigurado, matutulungan kayo ng isang tenant counselor o ng Rent Board na alamin ito.',
          options: {
            yes: 'Oo',
            no: 'Hindi',
          },
        },
        includedAtStart: {
          label: 'Paano naging bahagi ng inyong upa ang serbisyong ito?',
          helpText:
            'Kasali ang isang serbisyo kung kasama ito sa inyong unit, ipinangako ito bago kayo lumipat sa paraang mapapatunayan, makatuwirang inaasahan (tulad ng heat o tubig), o idinagdag kalaunan at nagbayad kayo nang dagdag para dito.',
          options: {
            'in-lease': 'Nasa kontrata ng upa ko ito',
            provided: 'Ibinigay o ipinangako ito bago ako lumipat',
            expected:
              'Makatuwirang inaasahan ito (tulad ng heat, tubig, o elevator)',
            'added-paid':
              'Idinagdag ito kalaunan at nagbabayad ako nang dagdag',
            no: 'Idinagdag ito kalaunan nang walang dagdag na bayad',
          },
        },
        substantialLoss: {
          label: 'Malaki (substantial) ba ang pagkawala o pagbawas?',
          helpText:
            'Isipin kung gaano katagal nawala ang serbisyo at gaano kalaki ang epekto nito sa araw-araw ninyong pamumuhay. Ang Rent Board ang nagpapasya kung sapat na malaki (substantial) ang pagbawas para maging kwalipikado.',
        },
        rentReduced: {
          label:
            'Binawasan ba ng landlord ninyo ang upa para punan ang pagkawala ng serbisyo?',
        },
        seismicWork: {
          label:
            'Pansamantala lang bang naputol ang serbisyo dahil sa mandatory seismic work (sapilitang pagpapatibay laban sa lindol) na iniaatas ng Building Code Chapter 34B?',
          helpText:
            'Iba ang patakaran para sa pansamantalang pagkawala ng serbisyo habang ginagawa ang iniaatas na trabahong ito. Kung hindi kayo sigurado, matutulungan kayo ng isang tenant counselor o ng Rent Board na alamin ito.',
        },
        lossDate: {
          label: 'Kailan nawala (o nabawasan) ang serbisyo?',
        },
      },
      ruleExplanations: [
        'Sa ilalim ng Rent Board Rule 10.10, dapat malaki (substantial) ang pagkawala ng serbisyo. Matutulungan kayo ng isang tenant counselor na suriin kung gaano ito katagal at ano ang epekto nito sa inyo.',
        'Mga tenant lamang sa mga unit na sakop ng rent control ang maaaring maghain ng petisyong ito sa Rent Board.',
        'Ayon sa San Francisco Administrative Code § 37.2(r), walang karapatan ang mga tenant sa bawas sa upa para sa pansamantalang pagkawala ng ilang serbisyo sa pabahay habang ginagawa ang mandatory seismic work na iniaatas ng Building Code Chapter 34B. Magpasuri sa isang tenant counselor o sa Rent Board kung naaangkop ito sa inyong serbisyo at kung anong ibang patakaran ang maaaring makatulong.',
        'Binawasan ng landlord ninyo ang inyong upa. Bago magpasyang maghain ng petisyon, tanungin ang isang tenant counselor kung tugma ang bawas sa halaga ng nawalang serbisyo.',
        'Tahasang sinasakop ng Rent Board Rule 10.10 ang mga serbisyong idinagdag kalaunan kung nagbayad kayo nang dagdag para dito. Kung hindi kayo nagbayad nang dagdag, magpasuri sa isang tenant counselor kung ipinangako ito o makatuwirang inaasahan.',
        'Sakop ng rent control ang inyong unit, bahagi ng inyong upa ang serbisyo, at hindi binawasan ng landlord ninyo ang upa. Ang Rent Board ang magpapasya sa huli kung malaki (substantial) ang pagkawala.',
      ],
      actionSteps: [
        {
          title: 'Idokumento ang nawalang serbisyo',
          description:
            'Isulat kung ano ang serbisyo, kailan ito huminto o nagbago, at paano ito nakakaapekto sa inyo. Kumuha ng mga litrato o video—halimbawa, naka-lock na laundry room o parking space na ibinigay sa iba.',
        },
        {
          title: 'Sumulat sa landlord ninyo',
          description:
            'Sumulat sa landlord ninyo para hilingin na ibalik ang serbisyo o bawasan ang upa, at magtago ng kopya. Walang hiwalay na iniaatas ang Rent Board Rule 10.10 na kailangan ninyong personal na abisuhan ang landlord bago maghain. Maaaring manggaling ang abiso sa inyo o sa ibang mapagkakatiwalaang tao o tanggapan (pasulat man o pasalita), at maaari ring mahalaga ang constructive notice—kung saan itinuturing ng batas na dapat alam na ito ng landlord. Magtago ng patunay ng abiso: karaniwang hanggang isang taon lang bago kayo maghain ang sakop ng bawas sa upa, at ang matagal nang pagkaalam ng landlord ay isa sa mga eksepsiyon.',
        },
        {
          title: 'Maghain ng libreng decrease-in-services petition',
          description:
            'Kung hindi ibinalik ng landlord ninyo ang serbisyo, maaari kayong maghain ng Tenant Petition sa Rent Board (Form 516A, kasama ang Form A na naglilista ng bawat nawalang serbisyo). Libre ang paghahain. Magsama ng salaysay na naglalarawan sa bawat serbisyo, kung magkano sa tingin ninyo ang halaga nito, at ang petsa kung kailan nagsimula ang pagkawala (at kailan natapos, kung natapos na). Karaniwang dumadaan muna ang kaso sa mediation (pagpupulong para subukang magkasundo), at pagkatapos ay sa arbitration hearing kung kinakailangan.',
        },
        {
          title: 'Huwag maghintay nang masyadong matagal bago maghain',
          description:
            'Karaniwang hanggang isang taon lang bago kayo maghain ng petisyon ang sakop ng bawas sa upa. Mas mahabang panahon lamang ang sakop kung matagal nang alam ng landlord ang problema o kung may pambihirang sitwasyon.',
        },
        {
          title: 'Ipasuri ang mga espesyal na patakaran sa isang counselor',
          description:
            'Kung pansamantalang nawala ang isang serbisyo dahil sa mandatory seismic work (pagpapatibay laban sa lindol), maaaring ibang proseso ang naaangkop para sa kabayaran o pamalit na serbisyo. Magtanong sa Rent Board o sa isang tenant counselor para suriin ang trabaho at kung sakop ang inyong unit.',
        },
        {
          title: 'Alamin ang maaaring iutos ng Rent Board',
          description:
            'Maaaring mag-utos ang Rent Board ng bawas sa upa para sa nawalang serbisyo, ngunit hindi nito mapipilit ang landlord ninyo na ibalik ang serbisyo.',
        },
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Para kay: {{landlordName}}',
        'Paksa: Pagbawas sa mga serbisyo sa pabahay sa {{unitAddress}}',
        '',
        'Mahal na {{landlordName}},',
        '',
        'Sumusulat po ako tungkol sa isang serbisyo sa pabahay sa {{unitAddress}} na sa pagkakaunawa ko ay bahagi ng aking upa at inalis o binawasan.',
        '',
        'Serbisyo: {{serviceType}}',
        'Ano ang nagbago: {{serviceDescription}}',
        '',
        'Nagsimula ang pagbabagong ito noong o malapit sa {{lossDate}}. Nais ko pong pag-usapan ang pagbabalik ng serbisyo o ang pag-aayos ng upa upang tumugma sa pagbabagong ito.',
        '',
        'Pakibalik po ang serbisyong ito. Kung wala po kayong planong ibalik ito, pakisabi po sa akin nang nakasulat kung magkanong bawas sa upa ang iminumungkahi ninyo.',
        '',
        'Sa ilalim ng San Francisco Administrative Code § 37.2(r), ang malaking pagbawas o pag-alis ng isang serbisyo sa pabahay ay karaniwang nangangailangan ng katumbas na bawas sa upa, napapailalim sa saklaw at mga espesyal na patakaran tulad ng pansamantalang pagbabago sa panahon ng mandatory seismic work. Mas gugustuhin ko pong direktang ayusin ito kasama ninyo.',
        '',
        'Hinihiling ko po ang inyong sagot sa loob ng 14 na araw mula sa sulat na ito. Ito po ay hinihiling na petsa ng tugon, at hindi isang deadline ayon sa batas.',
        '',
        'Lubos na gumagalang,',
        '{{tenantName}}',
      ].join('\n'),
    },
    vi: {
      reviewedBy: 'ai-only',
      featuredHook:
        'Nếu quý vị ở căn hộ có kiểm soát tiền thuê nhà, việc mất chỗ đậu xe, chỗ giặt đồ hoặc kho chứa đồ có thể giúp quý vị được giảm tiền thuê.',
      title:
        'Chủ nhà đã cắt chỗ đậu xe, phòng giặt, kho chứa đồ hoặc dịch vụ khác của tôi',
      shortDescription:
        'Quý vị có thể yêu cầu Ủy ban Thuê nhà (Rent Board) giảm tiền thuê nhà nếu chủ nhà cắt bỏ hoặc giảm bớt một dịch vụ đi kèm với căn hộ của quý vị.',
      summary:
        'Nếu chủ nhà cắt giảm hoặc bỏ một dịch vụ mà không giảm tiền thuê nhà cho quý vị, quý vị có thể nộp đơn kiến nghị miễn phí (một yêu cầu chính thức) lên Ủy ban Thuê nhà (Rent Board) để xin giảm tiền thuê nhà. Theo Sắc lệnh Thuê nhà San Francisco (San Francisco Rent Ordinance), “dịch vụ nhà ở” là các dịch vụ gắn liền với căn hộ của quý vị—chẳng hạn như chỗ đậu xe, phòng giặt, hệ thống sưởi, thang máy, sửa chữa hoặc đồ nội thất. Khi chủ nhà cắt giảm đáng kể hoặc bỏ một dịch vụ nhà ở, luật thường yêu cầu phải giảm tiền thuê nhà tương ứng. Các quy định riêng được áp dụng nếu việc mất dịch vụ chỉ là tạm thời trong thời gian thi công chống động đất bắt buộc. Chỉ những người thuê nhà ở các căn hộ thuộc diện kiểm soát tiền thuê nhà mới có thể nộp đơn kiến nghị này. Ủy ban Thuê nhà không thể buộc chủ nhà khôi phục dịch vụ; cơ quan này chỉ có thể ra lệnh giảm tiền thuê nhà. Mức giảm thường chỉ áp dụng cho khoảng thời gian một năm trước ngày quý vị nộp đơn. Quý vị có đủ điều kiện hay không tùy thuộc vào căn hộ và tình huống cụ thể, nên hướng dẫn này không tự mặc định rằng quý vị đủ điều kiện.',
      keywords: [
        'dịch vụ nhà ở',
        'giảm dịch vụ',
        'chỗ đậu xe',
        'bãi đậu xe',
        'nhà xe',
        'phòng giặt',
        'giặt ủi',
        'kho chứa đồ',
        'phòng tập thể dục',
        'cắt dịch vụ',
        'giảm tiền thuê nhà',
        'đơn kiến nghị Ủy ban Thuê nhà',
        'Rent Board',
        '10.10',
      ],
      eligibility: [
        'Quý vị sống trong một căn hộ thuộc diện kiểm soát tiền thuê nhà tại San Francisco.',
        'Dịch vụ đó đi kèm khi thời gian thuê của quý vị bắt đầu, đã được chủ nhà hứa trước khi thời gian thuê bắt đầu theo cách quý vị có thể chứng minh, là dịch vụ hợp lý thường được kỳ vọng (như hệ thống sưởi hoặc nước), hoặc được thêm vào sau đó và quý vị đã trả thêm tiền cho dịch vụ đó.',
        'Chủ nhà của quý vị đã cắt giảm đáng kể hoặc bỏ dịch vụ đó mà không giảm tiền thuê nhà cho quý vị.',
      ],
      exceptions: [
        'Hầu hết các căn hộ mới xây hơn và nhiều căn hộ do chính quyền quản lý không thuộc diện nộp đơn kiến nghị này. Việc có được bảo vệ hay không tùy thuộc vào căn hộ và chương trình nhà ở của quý vị, vì vậy hãy hỏi Ủy ban Thuê nhà thay vì cho rằng mọi nhà ở giá phải chăng đều bị loại trừ.',
        'Việc giảm tiền thuê nhà thường chỉ tính lùi tối đa một năm trước khi quý vị nộp đơn. Thời gian giảm dài hơn chỉ áp dụng khi có hoàn cảnh đặc biệt hoặc chủ nhà đã biết về vấn đề này từ lâu.',
        'Nếu một dịch vụ được thêm vào sau khi quý vị dọn vào và quý vị không trả thêm tiền, trường hợp đó cần được xem xét riêng. Chuyên viên tư vấn cho người thuê nhà có thể giúp kiểm tra xem dịch vụ đó có từng được hứa hay hợp lý được kỳ vọng không.',
        'Nếu dịch vụ bị cắt tạm thời để thi công chống động đất bắt buộc, các quy định khác theo Chapter 65A có thể yêu cầu bồi thường hoặc cung cấp dịch vụ thay thế thay vì giảm tiền thuê nhà. Hãy nhờ chuyên viên tư vấn cho người thuê nhà xem xét trường hợp của quý vị.',
        'Ủy ban Thuê nhà có thể ra lệnh giảm tiền thuê nhà, nhưng không thể buộc chủ nhà khôi phục lại dịch vụ.',
      ],
      evidenceChecklist: [
        'Hợp đồng thuê nhà của quý vị, hoặc bất kỳ giấy tờ nào cho thấy dịch vụ được bao gồm hay đã hứa khi quý vị dọn vào (như tin đăng cho thuê, email hoặc nội quy tòa nhà)',
        'Ảnh chụp hoặc video cho thấy dịch vụ trước và sau khi bị thay đổi',
        'Mọi thông báo hoặc tin nhắn từ chủ nhà về sự thay đổi đó',
        'Bản sao có ghi ngày của các yêu cầu bằng văn bản quý vị gửi cho chủ nhà',
        'Biên lai tiền thuê nhà hoặc sao kê ngân hàng cho thấy tiền thuê nhà của quý vị không giảm',
      ],
      questions: {
        tenantName: { label: 'Họ và tên đầy đủ của quý vị' },
        landlordName: { label: 'Tên chủ nhà hoặc người quản lý tòa nhà' },
        unitAddress: { label: 'Địa chỉ căn hộ của quý vị tại San Francisco' },
        serviceType: {
          label: 'Chủ nhà của quý vị đã cắt bỏ hoặc giảm dịch vụ nào?',
          options: {
            parking: 'Chỗ đậu xe',
            laundry: 'Phòng giặt',
            storage: 'Kho chứa đồ',
            'shared space': 'Phòng tập gym hoặc không gian dùng chung khác',
            other: 'Dịch vụ khác',
          },
        },
        serviceDescription: {
          label: 'Mô tả dịch vụ đó và điều gì đã thay đổi',
          helpText:
            'Ví dụ: “Chỗ đậu xe trong nhà xe được giao cho tôi đã bị lấy lại” hoặc “Phòng giặt đã bị đóng cửa.”',
        },
        rentControlled: {
          label:
            'Căn hộ của quý vị có thuộc diện kiểm soát tiền thuê nhà của San Francisco không?',
          helpText:
            'Hầu hết các căn hộ xây sau ngày 13 tháng 6 năm 1979 và một số nhà ở do chính quyền quản lý không thuộc diện nộp đơn kiến nghị này. Quy định về phạm vi áp dụng có các trường hợp ngoại lệ, nên nếu quý vị không chắc, chuyên viên tư vấn cho người thuê nhà hoặc Ủy ban Thuê nhà có thể giúp kiểm tra.',
          options: {
            yes: 'Có',
            no: 'Không',
          },
        },
        includedAtStart: {
          label:
            'Dịch vụ này trở thành một phần trong việc thuê nhà của quý vị như thế nào?',
          helpText:
            'Một dịch vụ được tính nếu nó đi kèm với căn hộ, đã được hứa trước khi quý vị dọn vào theo cách có thể chứng minh, được kỳ vọng một cách hợp lý (như sưởi ấm hoặc nước), hoặc được thêm sau đó và quý vị trả thêm tiền.',
          options: {
            'in-lease': 'Có ghi trong hợp đồng thuê nhà của tôi',
            provided: 'Đã được cung cấp hoặc hứa trước khi tôi dọn vào',
            expected:
              'Là dịch vụ hợp lý được kỳ vọng (như sưởi ấm, nước hoặc thang máy)',
            'added-paid': 'Được thêm sau đó và tôi có trả thêm tiền',
            no: 'Được thêm sau đó mà không tốn thêm chi phí',
          },
        },
        substantialLoss: {
          label: 'Việc mất dịch vụ này có đáng kể không?',
          helpText:
            'Hãy nghĩ xem tình trạng này kéo dài bao lâu và ảnh hưởng thế nào đến sinh hoạt hằng ngày của quý vị. Ủy ban Thuê nhà sẽ quyết định liệu mức cắt giảm có đáng kể (đủ lớn để được xét) hay không.',
        },
        rentReduced: {
          label:
            'Chủ nhà của quý vị có giảm tiền thuê nhà để bù cho dịch vụ bị mất không?',
        },
        seismicWork: {
          label:
            'Có phải dịch vụ chỉ bị cắt tạm thời do thi công chống động đất bắt buộc theo Building Code Chapter 34B không?',
          helpText:
            'Việc mất dịch vụ tạm thời trong thời gian thi công bắt buộc này được áp dụng các quy định khác. Nếu quý vị không chắc chắn, chuyên viên tư vấn cho người thuê nhà hoặc Ủy ban Thuê nhà có thể giúp quý vị kiểm tra.',
        },
        lossDate: {
          label: 'Quý vị bị mất dịch vụ (hoặc bị cắt giảm) từ khi nào?',
        },
      },
      ruleExplanations: [
        'Theo Quy định 10.10 của Ủy ban Thuê nhà (Rent Board Rule 10.10), mức mất dịch vụ phải đáng kể. Chuyên viên tư vấn cho người thuê nhà có thể giúp quý vị xem xét thời gian kéo dài và mức độ ảnh hưởng.',
        'Chỉ người thuê nhà tại các căn hộ thuộc diện kiểm soát tiền thuê nhà mới có thể nộp đơn kiến nghị này lên Ủy ban Thuê nhà.',
        'Theo San Francisco Administrative Code § 37.2(r), người thuê nhà không được giảm tiền thuê nhà khi tạm thời mất một số dịch vụ nhà ở trong thời gian thi công chống động đất bắt buộc theo Building Code Chapter 34B. Hãy nhờ chuyên viên tư vấn cho người thuê nhà hoặc Ủy ban Thuê nhà kiểm tra xem quy định này có áp dụng cho dịch vụ của quý vị không và những quy định nào khác có thể giúp quý vị.',
        'Chủ nhà của quý vị đã giảm tiền thuê nhà. Trước khi quyết định có nộp đơn hay không, hãy hỏi chuyên viên tư vấn cho người thuê nhà xem mức giảm có tương xứng với giá trị dịch vụ bị mất hay không.',
        'Quy định 10.10 của Ủy ban Thuê nhà nêu rõ việc bảo vệ đối với các dịch vụ thêm sau mà quý vị có trả thêm tiền. Nếu quý vị không trả thêm tiền, hãy nhờ chuyên viên tư vấn cho người thuê nhà kiểm tra xem dịch vụ đó có từng được hứa hay hợp lý được kỳ vọng không.',
        'Căn hộ của quý vị thuộc diện kiểm soát tiền thuê nhà, dịch vụ là một phần trong việc thuê nhà của quý vị và chủ nhà chưa giảm tiền thuê nhà. Ủy ban Thuê nhà sẽ đưa ra quyết định cuối cùng về việc mức mất dịch vụ có đáng kể hay không.',
      ],
      actionSteps: [
        {
          title: 'Ghi chép lại dịch vụ bị mất',
          description:
            'Viết lại dịch vụ đó là gì, ngừng hoặc thay đổi từ khi nào, và ảnh hưởng đến quý vị ra sao. Chụp ảnh hoặc quay video—ví dụ như phòng giặt bị khóa hoặc chỗ đậu xe bị giao cho người khác.',
        },
        {
          title: 'Thông báo cho chủ nhà bằng văn bản',
          description:
            'Viết thư yêu cầu chủ nhà khôi phục dịch vụ hoặc giảm tiền thuê nhà, và giữ lại một bản sao. Quy định 10.10 của Ủy ban Thuê nhà không đặt ra yêu cầu riêng bắt buộc quý vị phải đích thân báo cho chủ nhà trước khi nộp đơn. Thông báo có thể đến từ quý vị hoặc nguồn đáng tin cậy khác (bằng văn bản hoặc bằng lời nói), và thông báo suy đoán (constructive notice—khi luật coi như chủ nhà đã biết) cũng có thể quan trọng. Hãy giữ bằng chứng đã thông báo: mức giảm tiền thuê nhà thường chỉ tính lùi một năm trước khi nộp đơn, và việc chủ nhà đã biết từ lâu là một trong các trường hợp ngoại lệ.',
        },
        {
          title: 'Nộp đơn kiến nghị miễn phí vì bị giảm dịch vụ',
          description:
            'Nếu chủ nhà không khôi phục dịch vụ, quý vị có thể nộp Đơn Kiến nghị của Người thuê nhà (Tenant Petition) lên Ủy ban Thuê nhà (Form 516A, kèm Form A liệt kê từng dịch vụ bị mất). Nộp đơn hoàn toàn miễn phí. Đính kèm bản trình bày mô tả từng dịch vụ, giá trị mà quý vị cho là tương ứng, và ngày bắt đầu mất dịch vụ (cũng như ngày kết thúc, nếu đã kết thúc). Hồ sơ của quý vị thường sẽ qua bước hòa giải (buổi gặp để tìm cách thỏa thuận) trước, rồi mới đến phiên điều trần trọng tài nếu cần.',
        },
        {
          title: 'Đừng chờ quá lâu mới nộp đơn',
          description:
            'Mức giảm tiền thuê nhà thường chỉ áp dụng cho một năm trước khi quý vị nộp đơn. Thời gian giảm dài hơn chỉ áp dụng nếu chủ nhà đã biết về vấn đề từ lâu hoặc có hoàn cảnh đặc biệt.',
        },
        {
          title: 'Hỏi chuyên viên tư vấn về các quy định riêng',
          description:
            'Nếu quý vị tạm thời mất dịch vụ do thi công chống động đất bắt buộc, có thể sẽ áp dụng quy trình khác về bồi thường hoặc dịch vụ thay thế. Hãy nhờ Ủy ban Thuê nhà hoặc chuyên viên tư vấn cho người thuê nhà xem xét công trình đó và căn hộ của quý vị có được bảo vệ không.',
        },
        {
          title: 'Hiểu rõ thẩm quyền của Ủy ban Thuê nhà',
          description:
            'Ủy ban Thuê nhà có thể ra lệnh giảm tiền thuê nhà cho dịch vụ bị mất, nhưng không thể buộc chủ nhà khôi phục lại dịch vụ đó.',
        },
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Kính gửi: {{landlordName}}',
        'Về việc: Giảm dịch vụ nhà ở tại {{unitAddress}}',
        '',
        'Kính gửi {{landlordName}},',
        '',
        'Tôi viết thư này về một dịch vụ nhà ở tại {{unitAddress}} mà theo tôi hiểu là một phần trong hợp đồng thuê nhà của tôi và đã bị cắt bỏ hoặc giảm bớt.',
        '',
        'Dịch vụ: {{serviceType}}',
        'Thay đổi: {{serviceDescription}}',
        '',
        'Sự thay đổi này bắt đầu vào khoảng ngày {{lossDate}}. Tôi muốn trao đổi về việc khôi phục dịch vụ hoặc điều chỉnh tiền thuê nhà cho phù hợp với sự thay đổi này.',
        '',
        'Xin vui lòng khôi phục dịch vụ này. Nếu quý vị không có kế hoạch khôi phục, xin hãy cho tôi biết bằng văn bản mức giảm tiền thuê nhà mà quý vị đề xuất.',
        '',
        'Theo San Francisco Administrative Code § 37.2(r), việc cắt giảm đáng kể hoặc bỏ một dịch vụ nhà ở thường đòi hỏi phải giảm tiền thuê nhà tương ứng, tùy thuộc vào phạm vi áp dụng và các quy định riêng như thay đổi tạm thời trong thời gian thi công chống động đất bắt buộc. Tôi mong muốn giải quyết vấn đề này trực tiếp với quý vị.',
        '',
        'Xin vui lòng phản hồi trong vòng 14 ngày kể từ ngày ghi trên thư này. Đây là thời điểm đề nghị phản hồi, không phải hạn chót theo luật định.',
        '',
        'Trân trọng,',
        '{{tenantName}}',
      ].join('\n'),
    },
  },

  'sf-no-heat': {
    es: {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'es',
        'Por ejemplo: El calentador de pared de la sala no enciende desde el 20 de noviembre, más o menos.',
      ),
      featuredHook:
        'En San Francisco, su propietario debe proveer calefacción permanente. Un calentador portátil no cuenta.',
      title: 'Mi apartamento no tiene suficiente calefacción (San Francisco)',
      shortDescription:
        'Su propietario en San Francisco debe proveer un sistema de calefacción permanente que mantenga las habitaciones lo suficientemente calientes (70°F en la mayoría de los apartamentos). Los calentadores portátiles no cuentan.',
      summary:
        'Si el frío peligroso pone en riesgo inmediato su salud o seguridad, busque ayuda médica o de emergencia de inmediato. En San Francisco, su propietario debe proveer calefacción: es un servicio de vivienda obligatorio. La mayoría de las unidades de renta deben tener un sistema de calefacción permanente que pueda mantener las habitaciones habitables (espacios de vivienda) a por lo menos 70°F. Para unidades que no sean cuartos de hotel residencial, la Junta de Rentas (Rent Board) indica que si usted no controla la calefacción, su propietario debe proveerla las 24 horas del día. Los cuartos de hotel residencial tienen una regla diferente: al menos 68°F de 5 AM a 11 AM y de 3 PM a 10 PM (13 horas al día), medidos a tres pies del suelo, a mitad de camino entre el calentador y la pared más lejana. Los calentadores portátiles (space heaters) no cumplen con la ley. Si su vivienda no está lo suficientemente caliente, puede reportarlo al Departamento de Inspección de Edificios (Department of Building Inspection, DBI). También puede preguntarle a un consejero de inquilinos si su unidad está cubierta por la Ordenanza de Rentas (Rent Ordinance) antes de pedir una reducción de renta ante la Junta de Rentas.',
      keywords: [
        'calefacción',
        'calentador',
        'sin calefacción',
        'frío',
        'heater',
        'calentador portátil',
        'space heater',
        'temperatura',
        'radiador',
        '70 grados',
        'DBI',
      ],
      eligibility: [
        'Usted alquila una vivienda en San Francisco y la calefacción que provee su propietario no alcanza para mantenerla lo suficientemente caliente.',
      ],
      exceptions: [
        'Los cuartos de hotel residencial tienen una regla diferente: al menos 68°F durante 13 horas al día (de 5 AM a 11 AM y de 3 PM a 10 PM).',
      ],
      evidenceChecklist: [
        'Copias de sus solicitudes por escrito pidiendo calefacción y cualquier respuesta de su propietario',
        'Un registro de lecturas de temperatura con fecha y hora',
        'Cualquier Aviso de Infracción del Departamento de Inspección de Edificios',
      ],
      actionSteps: [
        {
          title: 'Busque ayuda de inmediato si el frío es peligroso',
          description:
            'Si el frío amenaza su salud o seguridad, busque ayuda médica o de emergencia de inmediato y comuníquese con un inspector de edificios de la ciudad lo antes posible. Un consejero de inquilinos también puede ayudarle a explorar sus opciones de vivienda.',
        },
        {
          title: 'Pida calefacción a su propietario por escrito',
          description:
            'Escríbale a su propietario describiendo el problema de calefacción y guarde una copia. La Junta de Rentas dice que si usted no controla la calefacción, su propietario debe proveerla las 24 horas del día (los cuartos de hotel residencial siguen el horario aparte descrito abajo). Un calentador portátil no cumple con la ley.',
        },
        {
          title: 'Registre la temperatura de su vivienda',
          description:
            'Anote las lecturas de temperatura con fecha y hora. En apartamentos, mida a tres pies del suelo en las habitaciones habitables (espacios de vivienda); el mínimo es 70°F. En cuartos de hotel residencial, mida a tres pies del suelo a mitad de camino entre el calentador y la pared más lejana; el mínimo es 68°F de 5 AM a 11 AM y de 3 PM a 10 PM.',
        },
        {
          title:
            'Reporte el problema al Departamento de Inspección de Edificios',
          description:
            'Comuníquese con un inspector de edificios del Departamento de Inspección de Edificios. Un inspector puede emitir un Aviso de Infracción (Notice of Violation) ordenándole a su propietario proveer calefacción adecuada.',
        },
        {
          title: 'Pregunte a la Junta de Rentas sobre una reducción de renta',
          description:
            'Si su propietario sigue sin proveer suficiente calefacción después de que se lo pidió, hable con la Junta de Rentas o con un consejero de inquilinos. Pueden verificar si su unidad tiene control de rentas y si puede presentar una petición por disminución de servicios.',
        },
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'zh-Hant',
        '例如：客廳的壁掛暖氣大約從 11 月 20 日起就開不了。',
      ),
      featuredHook: '三藩市房東必須提供固定式暖氣設備，手提式電暖爐並不算數。',
      title: '我的住所暖氣不足（三藩市）',
      shortDescription:
        '三藩市房東必須提供固定式暖氣設備，使房間保持足夠溫暖（大多數公寓為 70°F）。手提式電暖爐不合規格。',
      summary:
        '如果嚴寒直接威脅您的健康或安全，請立即尋求醫療或緊急協助。在三藩市，房東必須提供暖氣——這是法定的住房服務。大多數租住單位必須裝有固定式暖氣設備，能將可居住房間（起居空間）保持在至少 70°F。對於非住宅旅館房間（residential hotel rooms）的單位，租務委員會 (Rent Board) 表示，如果您無法自行控制暖氣，房東必須全天候 24 小時供暖。住宅旅館房間則適用另一套標準：在上午 5 時至 11 時及下午 3 時至 10 時（每日共 13 小時），暖氣溫度須達至少 68°F，測量點位於暖氣機與最遠牆壁之間的中點、離地三呎處。提供手提式電暖爐並不符合法律要求。如果您的住所不夠溫暖，您可以向樓宇檢驗局 (Department of Building Inspection, DBI) 舉報。在向租務委員會申請減租前，您也可以先請租客輔導員確認您的單位是否受《租務條例》(Rent Ordinance) 保障。',
      keywords: [
        '暖氣',
        '沒暖氣',
        '無暖氣',
        '暖氣不足',
        '太冷',
        '好凍',
        '暖爐',
        '電暖爐',
        '溫度',
        '暖氣片',
        '70度',
        'DBI',
      ],
      eligibility: [
        '您在三藩市租屋，而房東提供的暖氣無法讓您的住所保持足夠溫暖。',
      ],
      exceptions: [
        '住宅旅館房間（residential hotel rooms）適用不同規定：每日 13 小時至少 68°F（上午 5 時至 11 時及下午 3 時至 10 時）。',
      ],
      evidenceChecklist: [
        '您要求提供暖氣的書面請求副本，以及房東的任何回覆',
        '註明日期和時間的室溫測量紀錄',
        '樓宇檢驗局發出的任何違規通知書',
      ],
      actionSteps: [
        {
          title: '嚴寒危及安全時立即求助',
          description:
            '如果寒冷威脅您的健康或安全，請立即尋求醫療或緊急協助，並盡快聯絡市府樓宇檢驗員。租客輔導員也可以幫助您了解其他住房選擇。',
        },
        {
          title: '以書面向房東要求供暖',
          description:
            '寫信給房東說明暖氣問題並保留副本。租務委員會表示，如果您無法自行控制暖氣，房東必須 24 小時供暖（住宅旅館房間適用下方另列的時間表）。手提式電暖爐不符合法律規定。',
        },
        {
          title: '記錄室溫讀數',
          description:
            '記下每次測量的溫度、日期和時間。在一般公寓中，請於可居住房間（起居空間）離地三呎處測量，最低標準為 70°F。在住宅旅館房間中，請於暖氣機與最遠牆壁之間的中點、離地三呎處測量，上午 5 時至 11 時及下午 3 時至 10 時的最低標準為 68°F。',
        },
        {
          title: '向樓宇檢驗局舉報問題',
          description:
            '聯絡樓宇檢驗局的樓宇檢驗員。檢驗員可以發出違規通知書 (Notice of Violation)，命令您的房東提供合適的暖氣。',
        },
        {
          title: '向租務委員會查詢減租事宜',
          description:
            '如果您要求後房東仍未提供足夠暖氣，請聯絡租務委員會或租客輔導員。他們可以幫您確認單位是否受租金管制，以及您是否可以提交「服務減少」請願書。',
        },
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'fil',
        'Halimbawa: Hindi na umaandar ang wall heater sa sala mula bandang Nobyembre 20.',
      ),
      featuredHook:
        'Dapat magbigay ng permanenteng heater ang landlord ninyo sa San Francisco. Hindi sapat ang portable space heater.',
      title: 'Walang sapat na init (heat) sa apartment ko (San Francisco)',
      shortDescription:
        'Dapat magbigay ang landlord ninyo sa San Francisco ng permanenteng heater na kayang magpanatili ng sapat na init sa mga kuwarto (70°F sa karamihan ng apartment). Hindi sapat ang portable space heater.',
      summary:
        'Kung ang delikadong lamig ay nagdudulot ng agarang panganib sa inyong kalusugan o kaligtasan, humingi agad ng tulong medikal o pang-emergency. Sa San Francisco, kailangang magbigay ng init (heat) ang landlord ninyo—isa itong kinakailangang serbisyo sa pabahay. Karamihan sa mga inuupahang unit ay dapat may permanenteng heater na kayang magpanatili ng hindi bababa sa 70°F sa mga habitable room (mga tinitirhang silid). Para sa mga unit na hindi residential hotel room, sinasabi ng Rent Board na kung hindi ninyo kontrolado ang heater, dapat itong ibigay ng landlord 24 na oras bawat araw. Iba ang patakaran sa mga residential hotel room: hindi bababa sa 68°F mula 5 AM hanggang 11 AM at 3 PM hanggang 10 PM (13 oras bawat araw), sinusukat tatlong talampakan mula sa sahig sa gitna ng heater at ng pinakamalayong dingding. Hindi nakakatugon sa batas ang mga portable space heater. Kung hindi sapat ang init sa inyong tirahan, maaari ninyo itong i-report sa Department of Building Inspection (DBI). Maaari rin kayong magtanong sa isang tenant counselor kung sakop ng Rent Ordinance ang inyong unit bago humiling sa Rent Board ng bawas sa upa.',
      keywords: [
        'heat',
        'heater',
        'init',
        'walang init',
        'malamig',
        'sobrang lamig',
        'space heater',
        'temperatura',
        'radiator',
        '70 degrees',
        'DBI',
      ],
      eligibility: [
        'Umuupa kayo ng tirahan sa San Francisco, at hindi sapat ang init na ibinibigay ng landlord ninyo para manatiling mainit ito.',
      ],
      exceptions: [
        'May ibang patakaran ang mga residential hotel room: hindi bababa sa 68°F sa loob ng 13 oras bawat araw (mula 5 AM hanggang 11 AM at 3 PM hanggang 10 PM).',
      ],
      evidenceChecklist: [
        'Mga kopya ng inyong mga nakasulat na kahilingan para sa heat at anumang sagot ng landlord ninyo',
        'Talaan ng mga sukat ng temperatura na may petsa at oras',
        'Anumang Notice of Violation mula sa Department of Building Inspection',
      ],
      actionSteps: [
        {
          title: 'Humingi agad ng tulong kung delikado ang lamig',
          description:
            'Kung nagbabanta sa inyong kalusugan o kaligtasan ang lamig, humingi agad ng tulong medikal o pang-emergency at makipag-ugnayan sa isang building inspector ng lungsod sa lalong madaling panahon. Matutulungan din kayo ng isang tenant counselor na tingnan ang mga opsyon ninyo sa pabahay.',
        },
        {
          title: 'Humingi ng heat sa landlord ninyo nang nakasulat',
          description:
            'Sumulat sa landlord ninyo na naglalarawan ng problema sa heater at magtago ng kopya. Sinasabi ng Rent Board na kung hindi ninyo kontrolado ang heater, dapat itong ibigay ng landlord 24 na oras sa isang araw (may hiwalay na iskedyul sa ibaba ang mga residential hotel room). Hindi nakakatugon sa batas ang portable space heater.',
        },
        {
          title: 'Subaybayan ang temperatura sa inyong tirahan',
          description:
            'Isulat ang mga sukat ng temperatura kasama ang petsa at oras. Sa mga apartment, sukatin tatlong talampakan mula sa sahig sa mga habitable room (tinitirhang silid); ang minimum ay 70°F. Sa mga residential hotel room, sukatin tatlong talampakan mula sa sahig sa gitna ng heater at ng pinakamalayong dingding; ang minimum ay 68°F mula 5 AM hanggang 11 AM at 3 PM hanggang 10 PM.',
        },
        {
          title: 'I-report ang problema sa Department of Building Inspection',
          description:
            'Makipag-ugnayan sa isang building inspector sa Department of Building Inspection. Maaaring maglabas ang inspector ng Notice of Violation na nag-uutos sa landlord ninyo na magbigay ng tamang init.',
        },
        {
          title: 'Magtanong sa Rent Board tungkol sa bawas sa upa',
          description:
            'Kung hindi pa rin nagbibigay ng sapat na init ang landlord ninyo matapos kayong humiling, kausapin ang Rent Board o ang isang tenant counselor. Maaari nilang tingnan kung sakop ng rent control ang inyong unit at kung maaari kayong maghain ng decrease-in-services petition.',
        },
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'vi',
        'Ví dụ: Máy sưởi gắn tường trong phòng khách không bật lên được từ khoảng ngày 20 tháng 11.',
      ),
      featuredHook:
        'Chủ nhà tại San Francisco phải cung cấp thiết bị sưởi cố định. Máy sưởi di động không được tính.',
      title: 'Căn hộ của tôi không có đủ hệ thống sưởi (San Francisco)',
      shortDescription:
        'Chủ nhà tại San Francisco phải cung cấp thiết bị sưởi cố định có thể giữ ấm đủ cho các phòng (70°F đối với hầu hết căn hộ). Máy sưởi di động không được tính.',
      summary:
        'Nếu cái lạnh nguy hiểm đe dọa trực tiếp đến sức khỏe hoặc sự an toàn của quý vị, hãy tìm trợ giúp y tế hoặc khẩn cấp ngay lập tức. Tại San Francisco, chủ nhà phải cung cấp hệ thống sưởi—đây là một dịch vụ nhà ở bắt buộc. Hầu hết các căn hộ cho thuê phải có thiết bị sưởi cố định có khả năng giữ các phòng ở (không gian sinh hoạt) ở mức tối thiểu 70°F. Đối với các căn hộ không phải phòng khách sạn cư trú (residential hotel rooms), Ủy ban Thuê nhà (Rent Board) cho biết nếu quý vị không tự điều khiển được hệ thống sưởi, chủ nhà phải cung cấp sưởi 24 giờ mỗi ngày. Phòng khách sạn cư trú có quy định riêng: tối thiểu 68°F từ 5 AM đến 11 AM và từ 3 PM đến 10 PM (13 giờ mỗi ngày), đo ở độ cao ba feet tính từ sàn nhà tại điểm chính giữa máy sưởi và bức tường xa nhất. Máy sưởi di động (space heaters) không đáp ứng yêu cầu pháp luật. Nếu nhà của quý vị không đủ ấm, quý vị có thể báo cáo cho Sở Thanh tra Xây dựng (Department of Building Inspection, DBI). Quý vị cũng có thể hỏi chuyên viên tư vấn cho người thuê nhà xem căn hộ của mình có thuộc phạm vi Sắc lệnh Thuê nhà (Rent Ordinance) hay không trước khi yêu cầu Ủy ban Thuê nhà giảm tiền thuê nhà.',
      keywords: [
        'sưởi',
        'hệ thống sưởi',
        'không có sưởi',
        'máy sưởi',
        'lạnh',
        'máy sưởi di động',
        'nhiệt độ',
        'lò sưởi',
        '70 độ',
        'DBI',
      ],
      eligibility: [
        'Quý vị thuê nhà tại San Francisco và hệ thống sưởi do chủ nhà cung cấp không giữ ấm đủ cho căn nhà.',
      ],
      exceptions: [
        'Phòng khách sạn cư trú (residential hotel rooms) có quy định riêng: tối thiểu 68°F trong 13 giờ mỗi ngày (từ 5 AM đến 11 AM và từ 3 PM đến 10 PM).',
      ],
      evidenceChecklist: [
        'Bản sao các yêu cầu bằng văn bản về việc sưởi ấm và mọi phản hồi từ chủ nhà',
        'Sổ ghi nhiệt độ có kèm ngày và giờ',
        'Bất kỳ Thông báo Vi phạm nào từ Sở Thanh tra Xây dựng',
      ],
      actionSteps: [
        {
          title: 'Tìm trợ giúp ngay nếu trời lạnh nguy hiểm',
          description:
            'Nếu cái lạnh đe dọa sức khỏe hoặc sự an toàn của quý vị, hãy tìm trợ giúp y tế hoặc khẩn cấp ngay lập tức và liên hệ thanh tra xây dựng thành phố càng sớm càng tốt. Chuyên viên tư vấn cho người thuê nhà cũng có thể giúp quý vị tìm hiểu các lựa chọn nhà ở.',
        },
        {
          title: 'Yêu cầu chủ nhà cung cấp sưởi bằng văn bản',
          description:
            'Viết thư cho chủ nhà mô tả vấn đề sưởi ấm và giữ lại một bản sao. Ủy ban Thuê nhà cho biết nếu quý vị không tự điều khiển hệ thống sưởi, chủ nhà phải cung cấp sưởi 24 giờ mỗi ngày (phòng khách sạn cư trú theo lịch riêng ở dưới). Máy sưởi di động không đáp ứng quy định của pháp luật.',
        },
        {
          title: 'Theo dõi nhiệt độ trong nhà',
          description:
            'Ghi lại chỉ số nhiệt độ cùng ngày và giờ. Ở căn hộ, đo ở độ cao ba feet tính từ sàn trong các phòng ở (không gian sinh hoạt); mức tối thiểu là 70°F. Ở phòng khách sạn cư trú, đo ở độ cao ba feet tính từ sàn tại điểm chính giữa máy sưởi và bức tường xa nhất; mức tối thiểu là 68°F từ 5 AM đến 11 AM và từ 3 PM đến 10 PM.',
        },
        {
          title: 'Báo cáo vấn đề cho Sở Thanh tra Xây dựng',
          description:
            'Liên hệ thanh tra viên tại Sở Thanh tra Xây dựng. Thanh tra viên có thể ban hành Thông báo Vi phạm (Notice of Violation) yêu cầu chủ nhà cung cấp hệ thống sưởi đạt chuẩn.',
        },
        {
          title: 'Hỏi Ủy ban Thuê nhà về việc giảm tiền thuê nhà',
          description:
            'Nếu chủ nhà vẫn không cung cấp đủ sưởi sau khi quý vị yêu cầu, hãy trao đổi với Ủy ban Thuê nhà hoặc chuyên viên tư vấn cho người thuê nhà. Họ có thể kiểm tra xem căn hộ của quý vị có thuộc diện kiểm soát tiền thuê nhà hay không và quý vị có thể nộp đơn kiến nghị vì giảm dịch vụ hay không.',
        },
      ],
    },
  },

  mold: {
    es: {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'es',
        'Por ejemplo: Hay moho en la pared del dormitorio, junto a la ventana, desde octubre, más o menos. La ventana gotea cuando llueve.',
      ),
      title: 'Hay moho o humedad en mi vivienda',
      shortDescription:
        'Documente el moho, las filtraciones o la humedad, pida reparaciones por escrito a su propietario y solicite una inspección de la ciudad.',
      summary:
        'Usted puede pedirle por escrito a su propietario que repare el moho, las filtraciones o la humedad, y solicitar a la ciudad que inspeccione su vivienda. Según el California Health and Safety Code § 17920.3, la humedad en habitaciones habitables y cierto crecimiento visible de moho son condiciones deficientes de vivienda (inseguras o inhabitables) cuando ponen en peligro la salud, la seguridad o el bienestar de los residentes o del público. Un oficial de salud o un inspector de cumplimiento de códigos decide si el moho visible cumple con este estándar legal. El moho menor en superficies que acumulan humedad durante su uso normal y adecuado no cuenta como una infracción. En San Francisco, puede reportar el problema al Departamento de Inspección de Edificios (Department of Building Inspection, DBI) y pedir una inspección. Si el moho o la humedad son peligrosos o enferman a alguien, busque ayuda médica o de emergencia de inmediato y hable con un consejero de inquilinos.',
      keywords: [
        'moho',
        'hongo',
        'hongos',
        'humedad',
        'gotera',
        'filtración',
        'fuga de agua',
        'daño por agua',
        'SB 655',
        'inspección',
        'DBI',
      ],
      eligibility: [
        'Usted alquila una vivienda con moho, humedad o un problema continuo de filtraciones o humedad.',
      ],
      exceptions: [
        'No toda mancha de moho es una infracción del código de construcción. La ley de California excluye el moho menor en superficies que normalmente acumulan humedad cuando funcionan bien y se usan como corresponde.',
      ],
      evidenceChecklist: [
        'Fotos con fecha del moho visible, la humedad y los daños por agua',
        'Copias de sus solicitudes de reparación por escrito, las respuestas de su propietario y notas sobre filtraciones anteriores',
        'Cualquier informe de inspección de la ciudad o Aviso de Infracción (Notice of Violation)',
      ],
      actionSteps: [
        {
          title: 'Busque ayuda de inmediato si las condiciones son peligrosas',
          description:
            'Si el moho o la humedad crean un peligro inmediato o enferman a alguien, busque ayuda médica o de emergencia de inmediato. Hable con un consejero de inquilinos sobre sus opciones de vivienda; en una emergencia, no espere los plazos habituales de reparación.',
        },
        {
          title: 'Registre el problema y pida reparaciones por escrito',
          description:
            'Tome fotos con fecha y anote detalles sobre las filtraciones y la humedad continua. Escríbale a su propietario con una lista de los problemas que desea que reparen y pídale que solucione tanto la fuente de la humedad como el moho o la humedad visibles. Guarde copias de sus mensajes y de cualquier respuesta.',
        },
        {
          title: 'Solicite una inspección de la ciudad',
          description:
            'Reporte el problema al Departamento de Inspección de Edificios en línea o llamando al 311. Un inspector de cumplimiento de códigos o un oficial de salud puede inspeccionar y decidir si existe una infracción; una foto por sí sola no establece el estándar legal del moho.',
        },
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'zh-Hant',
        '例如：睡房窗邊的牆壁大約從 10 月起發霉。下雨時窗戶會漏水。',
      ),
      title: '我的住所有發霉或潮濕問題',
      shortDescription:
        '記錄發霉、漏水或潮濕情況，以書面要求房東維修，並申請市府派員檢驗。',
      summary:
        '您可以以書面要求房東處理發霉、漏水或潮濕問題，並要求市府檢驗您的住所。根據 California Health and Safety Code § 17920.3，當可居住房間內的潮濕及特定肉眼可見的霉菌危及住戶或公眾的健康、安全或福祉時，便屬於不合標準（不安全或不適合居住）的樓宇狀況。肉眼可見的霉菌是否達到法定標準，須由衛生官員或執法檢驗官員判定。在正常且正確使用下原本就會積聚水氣的表面上出現輕微霉斑，不屬於違規。在三藩市，您可以向樓宇檢驗局 (Department of Building Inspection, DBI) 舉報問題並要求檢驗。如果發霉或潮濕構成危險或導致有人不適，請立即尋求醫療或緊急協助，並聯絡租客輔導員。',
      keywords: [
        '發霉',
        '霉菌',
        '潮濕',
        '漏水',
        '滲水',
        '水漬',
        '水浸損毀',
        'SB 655',
        '驗樓',
        '檢驗',
        'DBI',
      ],
      eligibility: ['您租住的單位有發霉、潮濕，或持續漏水、積聚濕氣的問題。'],
      exceptions: [
        '並非每一塊霉斑都構成違反建築法規。加州法律排除在正常運作及按原定用途使用時自然會積聚水氣的表面上出現的輕微霉斑。',
      ],
      evidenceChecklist: [
        '註明日期的明顯霉菌、潮濕和水漬損毀照片',
        '您的書面維修要求副本、房東的回覆以及過往漏水紀錄',
        '任何市府檢驗報告或違規通知書 (Notice of Violation)',
      ],
      actionSteps: [
        {
          title: '情況危險時立即尋求協助',
          description:
            '如果發霉或潮濕造成即時危險或導致有人生病，請立即尋求醫療或緊急協助。請向租客輔導員查詢您的住房選擇——在緊急情況下，切勿等待一般的維修排期。',
        },
        {
          title: '記錄問題並以書面要求維修',
          description:
            '拍攝註明日期的照片，並記下漏水和持續潮濕的情況。寫信給房東列出需要維修的問題，要求他們同時處理濕氣來源以及肉眼可見的霉菌或潮濕問題。保留您的訊息及任何回覆的副本。',
        },
        {
          title: '申請市府檢驗',
          description:
            '透過網上或致電 311 向樓宇檢驗局舉報問題。執法檢驗官員或衛生官員可以到場檢驗並判定是否違反法規——單靠照片本身無法確立法律上的霉菌違規標準。',
        },
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'fil',
        'Halimbawa: May amag sa dingding ng kuwarto sa tabi ng bintana mula bandang Oktubre. Tumutulo ang bintana kapag umuulan.',
      ),
      title: 'May amag (mold) o pamamasa sa tirahan ko',
      shortDescription:
        'Idokumento ang amag, tagas, o pamamasa, sumulat sa landlord para ipagawa ang mga ito, at humiling ng inspeksiyon mula sa lungsod.',
      summary:
        'Maaari kayong sumulat sa landlord ninyo para ipagawa ang amag (mold), tagas, o pamamasa, at humiling sa lungsod na inspeksiyunin ang inyong tirahan. Sa ilalim ng California Health and Safety Code § 17920.3, ang pamamasa sa mga tinitirhang silid at ang ilang nakikitang pagtubo ng amag ay itinuturing na substandard (hindi ligtas o hindi maayos tirahan) na kondisyon ng gusali kapag naglalagay ito sa panganib sa kalusugan, kaligtasan, o kapakanan ng mga nakatira o ng publiko. Isang health officer o code enforcement officer ang nagpapasya kung natutugunan ng nakikitang amag ang legal na pamantayang ito. Hindi itinuturing na paglabag ang kaunting amag sa mga ibabaw na karaniwang nag-iipon ng halumigmig habang maayos at tamang ginagamit. Sa San Francisco, maaari ninyong i-report ang problema sa Department of Building Inspection (DBI) at humiling ng inspeksiyon. Kung delikado ang amag o pamamasa o may nagkakasakit na, humingi agad ng tulong medikal o pang-emergency at makipag-usap sa isang tenant counselor.',
      keywords: [
        'amag',
        'mold',
        'pamamasa',
        'basa',
        'tagas',
        'tulo',
        'water damage',
        'SB 655',
        'inspeksyon',
        'DBI',
      ],
      eligibility: [
        'Umuupa kayo ng tirahan na may amag, pamamasa, o tuloy-tuloy na tagas o problema sa halumigmig.',
      ],
      exceptions: [
        'Hindi lahat ng mantsa ng amag ay paglabag sa building code. Hindi sakop ng batas ng California ang kaunting amag sa mga ibabaw na karaniwang nag-iipon ng halumigmig kapag maayos itong gumagana at ginagamit ayon sa layunin nito.',
      ],
      evidenceChecklist: [
        'Mga litratong may petsa ng nakikitang amag, pamamasa, at sira dahil sa tubig',
        'Mga kopya ng nakasulat ninyong kahilingan sa pagkukumpuni, mga sagot ng landlord, at tala ng mga nakaraang tagas',
        'Anumang ulat ng inspeksiyon mula sa lungsod o Notice of Violation',
      ],
      actionSteps: [
        {
          title: 'Humingi agad ng tulong kung delikado ang kondisyon',
          description:
            'Kung nagdudulot ng agarang panganib o pagkakasakit ang amag o pamamasa, humingi agad ng tulong medikal o pang-emergency. Makipag-usap sa isang tenant counselor tungkol sa mga opsyon ninyo sa pabahay—huwag maghintay ng karaniwang iskedyul ng pagkukumpuni kung may emergency.',
        },
        {
          title:
            'Itala ang problema at humiling ng pagkukumpuni nang nakasulat',
          description:
            'Kumuha ng mga litratong may petsa at magtala tungkol sa mga tagas at tuloy-tuloy na pamamasa. Sumulat sa landlord ninyo na naglilista ng mga problemang kailangang ayusin, at hilingin na ayusin kapwa ang pinagmumulan ng tubig o halumigmig at ang nakikitang amag o pamamasa. Magtago ng kopya ng inyong mga mensahe at anumang sagot.',
        },
        {
          title: 'Humiling ng inspeksiyon mula sa lungsod',
          description:
            'I-report ang problema sa Department of Building Inspection online o sa pagtawag sa 311. Maaaring mag-inspeksiyon ang isang code enforcement officer o health officer at magpasya kung may paglabag sa code—hindi sapat ang litrato lamang para matukoy ang legal na pamantayan para sa amag.',
        },
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'vi',
        'Ví dụ: Tường phòng ngủ cạnh cửa sổ bị mốc từ khoảng tháng 10. Cửa sổ bị dột khi trời mưa.',
      ),
      title: 'Nhà của tôi bị nấm mốc hoặc ẩm ướt',
      shortDescription:
        'Ghi lại bằng chứng về nấm mốc, rò rỉ nước hoặc ẩm ướt, yêu cầu chủ nhà sửa chữa bằng văn bản và đề nghị thành phố đến thanh tra.',
      summary:
        'Quý vị có thể viết thư yêu cầu chủ nhà sửa chữa tình trạng nấm mốc, rò rỉ nước hoặc ẩm ướt, và yêu cầu thành phố đến kiểm tra nhà của quý vị. Theo California Health and Safety Code § 17920.3, tình trạng ẩm ướt trong phòng ở và một số dạng nấm mốc nhìn thấy được bị coi là tình trạng nhà ở dưới chuẩn (không an toàn hoặc không đủ điều kiện sinh sống) khi gây nguy hiểm cho sức khỏe, sự an toàn hoặc phúc lợi của cư dân hay công chúng. Thanh tra y tế hoặc thanh tra quy chuẩn xây dựng là người xác định liệu nấm mốc nhìn thấy được có đáp ứng tiêu chuẩn pháp lý này hay không. Nấm mốc nhẹ trên các bề mặt vốn thường đọng hơi ẩm khi hoạt động và sử dụng đúng chức năng không bị tính là vi phạm. Tại San Francisco, quý vị có thể báo cáo vấn đề cho Sở Thanh tra Xây dựng (Department of Building Inspection, DBI) và yêu cầu kiểm tra. Nếu nấm mốc hoặc ẩm ướt gây nguy hiểm hoặc làm ai đó bị ốm, hãy tìm trợ giúp y tế hoặc khẩn cấp ngay lập tức và trao đổi với chuyên viên tư vấn cho người thuê nhà.',
      keywords: [
        'nấm mốc',
        'mốc',
        'ẩm ướt',
        'ẩm mốc',
        'dột',
        'rò rỉ nước',
        'thấm nước',
        'hư hại do nước',
        'SB 655',
        'thanh tra',
        'DBI',
      ],
      eligibility: [
        'Quý vị thuê một căn nhà bị nấm mốc, ẩm ướt, hoặc có tình trạng rò rỉ nước hay ẩm thấp kéo dài.',
      ],
      exceptions: [
        'Không phải mọi vết nấm mốc đều là vi phạm quy chuẩn xây dựng. Luật California loại trừ nấm mốc nhẹ trên các bề mặt thường đọng hơi ẩm khi đang hoạt động bình thường và được sử dụng đúng mục đích.',
      ],
      evidenceChecklist: [
        'Ảnh chụp có ghi ngày về nấm mốc nhìn thấy được, tình trạng ẩm ướt và hư hại do nước',
        'Bản sao các yêu cầu sửa chữa bằng văn bản, phản hồi từ chủ nhà và ghi chép về các lần rò rỉ trước đây',
        'Mọi báo cáo thanh tra của thành phố hoặc Thông báo Vi phạm (Notice of Violation)',
      ],
      actionSteps: [
        {
          title: 'Tìm trợ giúp ngay nếu tình trạng gây nguy hiểm',
          description:
            'Nếu nấm mốc hoặc ẩm ướt gây nguy hiểm trực tiếp hoặc làm ai đó bị bệnh, hãy tìm trợ giúp y tế hoặc khẩn cấp ngay lập tức. Hãy hỏi chuyên viên tư vấn cho người thuê nhà về các lựa chọn nhà ở của quý vị—đừng chờ lịch sửa chữa thông thường trong trường hợp khẩn cấp.',
        },
        {
          title: 'Ghi chép vấn đề và yêu cầu sửa chữa bằng văn bản',
          description:
            'Chụp ảnh có ghi ngày và ghi chú về các chỗ rò rỉ cũng như tình trạng ẩm ướt kéo dài. Viết thư cho chủ nhà liệt kê các vấn đề cần sửa, đồng thời đề nghị họ xử lý cả nguồn gây ẩm lẫn phần nấm mốc hoặc ẩm ướt nhìn thấy được. Giữ bản sao các tin nhắn của quý vị và mọi phản hồi.',
        },
        {
          title: 'Yêu cầu thành phố đến thanh tra',
          description:
            'Báo cáo vấn đề cho Sở Thanh tra Xây dựng trực tuyến hoặc gọi 311. Thanh tra quy chuẩn xây dựng hoặc thanh tra y tế có thể đến kiểm tra và xác định có vi phạm hay không—chỉ riêng ảnh chụp không đủ để xác lập tiêu chuẩn pháp lý về nấm mốc.',
        },
      ],
    },
  },

  'repairs-not-made': {
    es: {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'es',
        'Por ejemplo: El techo de la cocina gotea desde el 20 de noviembre, más o menos, y el lavamanos del baño no desagua.',
      ),
      title: 'Mi propietario no quiere hacer reparaciones',
      shortDescription:
        'Si su vivienda tiene moho, filtraciones, falta de calefacción u otro problema grave, puede pedir reparaciones por escrito y solicitar una inspección de la ciudad.',
      summary:
        'Si un problema de reparación amenaza su salud o seguridad, busque ayuda médica o de emergencia de inmediato y comuníquese con un inspector de edificios local. Según el California Civil Code § 1941.1, su propietario debe cumplir con estándares básicos de habitabilidad (vivienda segura y habitable), que incluyen protección contra el clima, plomería en buen funcionamiento y calefacción en buen funcionamiento. Para contratos de arrendamiento firmados (celebrados), modificados o extendidos a partir del 1 de enero de 2026, la ley de California (AB 628) también exige una estufa y un refrigerador seguros y en buen funcionamiento, aunque ciertos tipos de vivienda están excluidos y usted tiene la opción condicional de proveer su propio refrigerador. Ante problemas graves, pida a su agencia local de vivienda o de cumplimiento de códigos que haga una inspección; en San Francisco, comuníquese con el Departamento de Inspección de Edificios (Department of Building Inspection, DBI). El California Civil Code § 1942.4 ofrece protecciones adicionales cuando ciertas condiciones graves han sido citadas por un inspector y siguen sin repararse, y un abogado puede revisar si sus requisitos se aplican a su caso.',
      keywords: [
        'reparaciones',
        'arreglos',
        'moho',
        'gotera',
        'filtración',
        'daño por agua',
        'calefacción',
        'calentador',
        'plomería',
        'agua caliente',
        'ratas',
        'cucarachas',
        'roto',
        'estufa',
        'refrigerador',
        'nevera',
        'habitabilidad',
        'inspección de edificios',
      ],
      eligibility: [
        'Usted alquila una vivienda en California.',
        'Su vivienda tiene un problema de salud o seguridad que necesita reparación.',
      ],
      exceptions: [
        'Si usted causó el daño, es posible que tenga que pagar por la reparación.',
        'Las reglas sobre estufa y refrigerador no se aplican a viviendas de apoyo permanente, unidades de ocupación individual (SRO) que califiquen, unidades de hotel residencial ni unidades en edificios con cocinas compartidas o comunales (incluidos los centros de vivienda asistida).',
        'Al firmar un contrato de arrendamiento, usted y su propietario pueden acordar que usted proveerá y mantendrá su propio refrigerador, pero solo si el contrato cumple con las condiciones exigidas por la ley. Su propietario no puede exigirle que provea su propio refrigerador como condición para alquilar la unidad.',
      ],
      evidenceChecklist: [
        'Fotos o videos con fecha del problema de reparación',
        'Copias de sus solicitudes de reparación por escrito y cualquier respuesta de su propietario',
        'Un registro de llamadas telefónicas, con las fechas y lo que se dijo',
        'Cualquier informe de inspección de la ciudad o Aviso de Infracción (Notice of Violation)',
      ],
      actionSteps: [
        {
          title: 'Busque ayuda de inmediato ante condiciones peligrosas',
          description:
            'Si un problema de reparación amenaza su salud o seguridad, comuníquese de inmediato con su agencia local de vivienda o de cumplimiento de códigos y busque ayuda médica o de emergencia si es necesario. Pida ayuda a un consejero de inquilinos o a un abogado para tomar decisiones sobre su vivienda.',
        },
        {
          title: 'Pida reparaciones por escrito',
          description:
            'Escríbale a su propietario con una lista de cada problema que necesita reparación y pídale una fecha para hacer los arreglos. Guarde una copia de su mensaje y tome fotos o videos con fecha.',
        },
        {
          title: 'Haga seguimiento si el problema no se repara',
          description:
            'Vuelva a escribirle a su propietario y pida una inspección de la ciudad si no se hacen las reparaciones. Cuánto tiempo es razonable esperar depende del problema; no espere un calendario de reparaciones habitual si existe un peligro para la salud o la seguridad.',
        },
        {
          title: 'Verifique las reglas sobre estufa y refrigerador',
          description:
            'Si su contrato de arrendamiento se celebró, modificó o extendió a partir del 1 de enero de 2026, pregunte por una estufa y un refrigerador seguros y en buen funcionamiento. Estas reglas no se aplican a viviendas de apoyo permanente, unidades de ocupación individual (SRO) que califiquen, unidades de hotel residencial ni unidades en edificios con cocinas compartidas o comunales (incluida la vivienda asistida). Al firmar el contrato, usted y su propietario pueden acordar que usted proveerá y mantendrá su propio refrigerador solo si el contrato incluye la declaración escrita requerida y le da el derecho de pedir un refrigerador provisto por el propietario con un aviso por escrito de 30 días. Si usted entrega ese aviso de 30 días, su propietario debe instalar un refrigerador en buen funcionamiento al cumplirse los 30 días. Su propietario no puede exigirle que provea su propio refrigerador para poder alquilar la unidad. Pida a un consejero de inquilinos que revise su contrato y verifique si aplica alguna excepción.',
        },
        {
          title: 'Pida una inspección a su agencia local',
          description:
            'Comuníquese con su agencia local de vivienda o de cumplimiento de códigos y solicite una inspección. En San Francisco, puede presentar una queja ante el Departamento de Inspección de Edificios en línea o llamando al 311. En San Francisco puede presentar una queja de forma anónima, aunque los registros de quejas son públicos.',
        },
        {
          title:
            'Pida a un abogado que revise problemas citados que siguen sin repararse',
          description:
            'El California Civil Code § 1942.4 solo se aplica cuando se cumplen varias condiciones estrictas al mismo tiempo: existe una condición grave que califica, un oficial de vivienda o de cumplimiento de códigos inspeccionó y envió aviso por escrito a su propietario, el problema sigue sin repararse 35 días después de notificado ese aviso sin una buena causa para la demora, y usted no causó el problema al incumplir sus deberes legales como inquilino. Pregunte a un abogado si todos los requisitos aplican en su caso. Esta regla de 35 días no es un plazo general para reparaciones ni un permiso para dejar de pagar la renta.',
        },
        {
          title: 'Consulte sus opciones con un consejero de inquilinos',
          description:
            'Hable con un consejero de inquilinos local o un abogado sobre sus opciones para lograr reparaciones. En San Francisco, también puede preguntar a un consejero de la Junta de Rentas (Rent Board) si su unidad está cubierta por la Ordenanza de Rentas (Rent Ordinance) y si puede presentar una petición por disminución de servicios. Reparar y descontar de la renta (repair-and-deduct, bajo el Civil Code § 1942) y retener la renta tienen reglas estrictas bajo la ley estatal; esta guía no recomienda ninguna de las dos opciones ni dice que sean ilegales. Obtenga asesoría para su situación específica antes de cambiar cuánto paga de renta.',
        },
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'zh-Hant',
        '例如：廚房天花板大約從 11 月 20 日起漏水，浴室洗手盆的水也排不走。',
      ),
      title: '房東不肯維修',
      shortDescription:
        '如果您的住所有發霉、漏水、沒暖氣或其他嚴重維修問題，您可以以書面要求維修，並請市府派員檢驗。',
      summary:
        '如果維修問題威脅到您的健康或安全，請立即尋求醫療或緊急協助，並聯絡當地的樓宇檢驗員。根據 California Civil Code § 1941.1，您的房東必須符合基本的適居標準（安全且適合居住的住房要求），包括防風雨保護、正常運作的喉管設備及正常運作的暖氣。對於在 2026 年 1 月 1 日或之後簽訂、修訂或續期的租約，加州法律 (AB 628) 亦要求提供安全且運作正常的爐具和雪櫃（冰箱），但部分房屋類型除外，且您在符合法定條件下可選擇自備雪櫃。遇到嚴重問題時，請聯絡當地的房屋或執法部門安排檢驗；在三藩市，請聯絡樓宇檢驗局 (Department of Building Inspection, DBI)。當特定嚴重問題經檢驗員開出違規通知書 (Notice of Violation) 後仍未獲修復時，California Civil Code § 1942.4 提供額外保障，您可以請律師評估有關條件是否適用於您的個案。',
      keywords: [
        '維修',
        '不維修',
        '發霉',
        '漏水',
        '水漬',
        '暖氣',
        '暖爐',
        '喉管',
        '水管',
        '熱水',
        '老鼠',
        '曱甴',
        '蟑螂',
        '損壞',
        '爐頭',
        '雪櫃',
        '冰箱',
        '適居標準',
        '驗樓',
      ],
      eligibility: [
        '您在加州租住房屋。',
        '您的住所有涉及健康或安全並需要維修的問題。',
      ],
      exceptions: [
        '如果損壞是您造成的，您可能需要承擔維修費用。',
        '爐具和雪櫃規定不適用於永久性支援住房（permanent supportive housing）、合資格的單人房單位（SRO）、住宅旅館單位，或設有共用廚房的住房設施內的單位（包括輔助生活設施）。',
        '簽署租約時，您與房東可以共同協議由您自行提供及保養雪櫃，但前提是租約必須符合法定的全部條件。房東不能以您自備雪櫃作為租住該單位的條件。',
      ],
      evidenceChecklist: [
        '註明日期的維修問題照片或影片',
        '您的書面維修要求副本及房東的任何回覆',
        '通話紀錄，包括日期和談話內容',
        '任何市府檢驗報告或違規通知書',
      ],
      actionSteps: [
        {
          title: '遇上危險情況時立即求助',
          description:
            '如果維修問題威脅到您的健康或安全，請立即聯絡當地房屋或執法部門，並在有需要時尋求醫療或緊急協助。請向租客輔導員或律師諮詢，以協助您作出住房決定。',
        },
        {
          title: '以書面要求維修',
          description:
            '寫信給房東列出每項需要維修的問題，並要求對方提供維修日期。保留您的訊息副本，並拍攝註明日期的照片或影片。',
        },
        {
          title: '若問題未獲解決，請跟進',
          description:
            '如果房東沒有進行維修，請以書面向房東跟進，並申請市府檢驗。合理等待時間視乎問題而定——若存在健康或安全危險，切勿等待一般的維修排期。',
        },
        {
          title: '查核爐具和雪櫃規定',
          description:
            '如果您的租約是在 2026 年 1 月 1 日或之後簽訂、修訂或續期，請詢問安全且運作正常的爐具及雪櫃。這些規定不適用於永久性支援住房、合資格的單人房單位（SRO）、住宅旅館單位，或設有共用廚房的建築內單位（包括輔助生活設施）。簽署租約時，您與房東只有在租約包含法定書面聲明，並賦予您以 30 天書面通知要求房東提供雪櫃的權利下，方可協議由您自備及保養雪櫃。若您發出該 30 天通知，房東必須在 30 天期限結束時安裝一部運作正常的雪櫃。房東不得強迫您自備雪櫃作為租住單位的條件。請租客輔導員審閱您的租約，並確認是否有任何例外情況適用。',
        },
        {
          title: '請當地部門派員檢驗',
          description:
            '聯絡您當地的房屋或執法部門並要求檢驗。在三藩市，您可以透過網上或致電 311 向樓宇檢驗局提交投訴。三藩市的投訴可以匿名提交，但投訴紀錄屬於公開資料。',
        },
        {
          title: '請律師審視已獲發通知但仍未修復的問題',
          description:
            'California Civil Code § 1942.4 必須在同時滿足多項嚴格條件時才適用：存在合資格的嚴重問題、房屋或執法檢驗官員已檢驗並以書面通知房東、該通知送達 35 天後問題仍未修復且無合理延誤理由，而且該問題並非因您違反法定租客義務而造成。請向律師查詢所有條件是否均適用於您的個案。這項 35 天規則並非一般的維修期限，亦不是停止交租的許可。',
        },
        {
          title: '向租客輔導員查詢您的選擇',
          description:
            '向當地租客輔導員或律師查詢您的維修選項。在三藩市，您也可以向租務委員會 (Rent Board) 輔導員查詢您的單位是否受《租務條例》(Rent Ordinance) 保障，以及是否可以提交「服務減少」請願書。根據 Civil Code § 1942 自行維修並扣除租金（repair-and-deduct）以及扣起租金（withholding rent）均受嚴格的州法律規定約束；本指南既不建議採取這兩種做法，也不指稱它們違法。在改變您所繳租金金額之前，請先針對您的個別情況尋求專業意見。',
        },
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'fil',
        'Halimbawa: Tumutulo ang kisame ng kusina mula bandang Nobyembre 20, at barado ang lababo sa banyo.',
      ),
      title: 'Ayaw magpaayos ng landlord ko',
      shortDescription:
        'Kung may amag, tagas, walang heat, o ibang seryosong sira ang inyong tirahan, maaari kayong humiling ng pagkukumpuni nang nakasulat at humingi ng inspeksiyon mula sa lungsod.',
      summary:
        'Kung ang problema sa pagkukumpuni ay nagbabanta sa inyong kalusugan o kaligtasan, humingi agad ng tulong medikal o pang-emergency at makipag-ugnayan sa lokal na building inspector. Sa ilalim ng California Civil Code § 1941.1, kailangang tuparin ng landlord ninyo ang mga pangunahing pamantayan ng habitability (ligtas at maayos na tirahan)—kabilang ang proteksyon laban sa panahon, maayos na tubo (plumbing), at gumaganang heater. Para sa mga kontrata ng upa (lease) na pinasok, binago (amended), o pinalawig noong o pagkatapos ng January 1, 2026, iniaatas din ng batas ng California (AB 628) ang ligtas at gumaganang kalan (stove) at refrigerator, bagama’t may ilang uri ng pabahay na hindi sakop at may opsyon kayo sa ilalim ng mga kondisyon ng batas na magdala ng sarili ninyong refrigerator. Para sa mga seryosong problema, hilingin sa inyong lokal na ahensya sa pabahay o code enforcement na mag-inspeksiyon—sa San Francisco, makipag-ugnayan sa Department of Building Inspection (DBI). Nagbibigay ang California Civil Code § 1942.4 ng karagdagang proteksyon kapag ang ilang seryosong kondisyon ay binigyan na ng citation ng inspector at hindi pa rin inaayos, at maaaring suriin ng isang abogado kung naaangkop sa inyo ang lahat ng kinakailangan nito.',
      keywords: [
        'pagkukumpuni',
        'paayos',
        'repairs',
        'sira',
        'amag',
        'mold',
        'tagas',
        'tulo',
        'heat',
        'heater',
        'tubo',
        'plumbing',
        'mainit na tubig',
        'daga',
        'ipis',
        'kalan',
        'stove',
        'ref',
        'refrigerator',
        'habitability',
        'building inspection',
      ],
      eligibility: [
        'Umuupa kayo ng tirahan sa California.',
        'May problema sa kalusugan o kaligtasan sa inyong tirahan na kailangang kumpunihin.',
      ],
      exceptions: [
        'Kung kayo ang naging sanhi ng sira, maaaring kayo ang magbayad ng pagkukumpuni.',
        'Hindi naaangkop ang mga patakaran sa kalan at refrigerator sa permanent supportive housing, mga kwalipikadong single-room occupancy (SRO) unit, mga residential hotel unit, o mga unit sa mga gusaling may pinagsasaluhang kusina (kabilang ang mga assisted living facility).',
        'Sa pagpirma ng kontrata ng upa, maaari kayong magkasundo ng landlord ninyo na kayo ang magbibigay at magmamantini ng sarili ninyong refrigerator, ngunit kung natutugunan lamang ng kontrata ng upa ang mga kondisyong itinakda ng batas. Hindi maaaring gawing kondisyon ng landlord sa pag-upa ang pagdadala ninyo ng sariling refrigerator.',
      ],
      evidenceChecklist: [
        'Mga litrato o video na may petsa ng sirang kailangang kumpunihin',
        'Mga kopya ng inyong mga nakasulat na kahilingan sa pagkukumpuni at anumang sagot ng landlord ninyo',
        'Talaan ng mga tawag sa telepono, kasama ang petsa at kung ano ang napag-usapan',
        'Anumang ulat ng inspeksiyon mula sa lungsod o Notice of Violation',
      ],
      actionSteps: [
        {
          title: 'Humingi agad ng tulong para sa mga delikadong kondisyon',
          description:
            'Kung nagbabanta sa inyong kalusugan o kaligtasan ang isang problema sa pagkukumpuni, makipag-ugnayan agad sa inyong lokal na ahensya sa pabahay o code enforcement at humingi ng tulong medikal o pang-emergency kung kailangan. Magpatulong sa isang tenant counselor o abogado sa mga desisyon tungkol sa inyong pabahay.',
        },
        {
          title: 'Humiling ng pagkukumpuni nang nakasulat',
          description:
            'Sumulat sa landlord ninyo na naglilista ng bawat problemang nais ninyong ipagawa at humingi ng petsa ng pagkukumpuni. Magtago ng kopya ng inyong mensahe, at kumuha ng mga litrato o video na may petsa.',
        },
        {
          title: 'Mag-follow up kung hindi naayos ang problema',
          description:
            'Mag-follow up sa landlord ninyo nang nakasulat at humiling ng inspeksiyon mula sa lungsod kung hindi ginagawa ang pagkukumpuni. Nakadepende sa problema kung gaano katagal makatuwirang maghintay—huwag maghintay ng karaniwang iskedyul ng pagkukumpuni kung may panganib sa kalusugan o kaligtasan.',
        },
        {
          title: 'Tingnan ang mga patakaran sa kalan at refrigerator',
          description:
            'Kung ang inyong kontrata ng upa ay pinasok, binago (amended), o pinalawig noong o pagkatapos ng January 1, 2026, magtanong tungkol sa ligtas at gumaganang kalan (stove) at refrigerator. Hindi naaangkop ang mga patakarang ito sa permanent supportive housing, mga kwalipikadong single-room occupancy (SRO) unit, mga residential hotel unit, o mga unit sa mga gusaling may pinagsasaluhang kusina (kabilang ang assisted living). Kapag pumipirma ng kontrata ng upa, maaari kayong magkasundo ng landlord ninyo na kayo ang magbibigay at magmamantini ng sarili ninyong refrigerator kung nakalagay lamang sa kontrata ng upa ang kinakailangang nakasulat na pahayag at binibigyan kayo ng karapatang humiling ng refrigerator mula sa landlord na may 30 araw na nakasulat na abiso. Kung magbibigay kayo ng 30 araw na abisong iyon, kailangang magkabit ang landlord ninyo ng gumaganang refrigerator sa pagtatapos ng 30 araw. Hindi kayo maaaring obligahin ng landlord na magbigay ng sariling refrigerator para lang makaupa sa unit. Magpasuri ng kontrata ng upa sa isang tenant counselor para tingnan kung may naaangkop na eksepsiyon.',
        },
        {
          title: 'Humingi ng inspeksiyon sa inyong lokal na ahensya',
          description:
            'Makipag-ugnayan sa inyong lokal na ahensya sa pabahay o code enforcement at humiling ng inspeksiyon. Sa San Francisco, maaari kayong maghain ng reklamo sa Department of Building Inspection online o sa pagtawag sa 311. Maaari kayong maghain ng reklamo sa San Francisco nang hindi nagpapakilala (anonymous), bagama’t pampubliko ang mga rekord ng reklamo.',
        },
        {
          title:
            'Magpasuri sa abogado ng mga binigyan na ng citation na hindi pa rin naaayos',
          description:
            'Naaangkop lamang ang California Civil Code § 1942.4 kapag sabay-sabay na natutugunan ang ilang mahigpit na kondisyon: may kwalipikadong seryosong kondisyon, nag-inspeksiyon ang isang housing o code enforcement officer at nagpadala ng nakasulat na abiso sa landlord ninyo, hindi pa rin naaayos ang problema 35 araw pagkatapos maihatid ang abisong iyon nang walang sapat na dahilan para sa pagkaantala, at hindi kayo ang naging sanhi ng problema dahil sa paglabag sa inyong mga tungkulin bilang tenant sa ilalim ng batas. Tanungin ang isang abogado kung naaangkop ang lahat ng kinakailangan sa inyong kaso. Ang 35-araw na patakarang ito ay hindi pangkalahatang deadline sa pagkukumpuni at hindi pahintulot na tumigil sa pagbabayad ng upa.',
        },
        {
          title:
            'Magtanong sa isang tenant counselor tungkol sa inyong mga opsyon',
          description:
            'Kausapin ang isang lokal na tenant counselor o abogado tungkol sa mga opsyon ninyo sa pagkukumpuni. Sa San Francisco, maaari rin kayong magtanong sa isang counselor ng Rent Board kung sakop ng Rent Ordinance ang inyong unit at kung maaari kayong maghain ng decrease-in-services petition. May mahihigpit na patakaran sa batas ng estado ang repair-and-deduct (sa ilalim ng Civil Code § 1942) at ang hindi muna pagbabayad ng upa (withholding rent)—hindi inirerekomenda ng gabay na ito ang alinman sa dalawa, at hindi rin nito sinasabing ilegal ang mga ito. Humingi ng payo para sa partikular ninyong sitwasyon bago baguhin ang halagang ibinabayad ninyo sa upa.',
        },
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      ...repairLetter(
        'vi',
        'Ví dụ: Trần bếp bị dột từ khoảng ngày 20 tháng 11, và bồn rửa trong phòng tắm không thoát nước.',
      ),
      title: 'Chủ nhà của tôi không chịu sửa chữa',
      shortDescription:
        'Nếu nhà của quý vị bị nấm mốc, rò rỉ nước, không có sưởi hoặc có hư hỏng nghiêm trọng khác, quý vị có thể yêu cầu sửa chữa bằng văn bản và đề nghị thành phố đến thanh tra.',
      summary:
        'Nếu một vấn đề cần sửa chữa đe dọa đến sức khỏe hoặc sự an toàn của quý vị, hãy tìm trợ giúp y tế hoặc khẩn cấp ngay lập tức và liên hệ thanh tra xây dựng địa phương. Theo California Civil Code § 1941.1, chủ nhà của quý vị phải đáp ứng các tiêu chuẩn cơ bản về điều kiện sinh sống (nhà ở an toàn và ở được)—bao gồm chống chịu thời tiết, hệ thống ống nước hoạt động tốt và hệ thống sưởi hoạt động tốt. Đối với các hợp đồng thuê nhà được ký kết, sửa đổi hoặc gia hạn từ ngày 1 tháng 1 năm 2026 trở đi, luật California (AB 628) cũng yêu cầu phải có bếp nấu và tủ lạnh an toàn, hoạt động tốt, dù một số loại nhà ở được miễn trừ và quý vị có lựa chọn có điều kiện để tự trang bị tủ lạnh riêng. Với các vấn đề nghiêm trọng, hãy yêu cầu cơ quan nhà ở hoặc cơ quan thực thi quy chuẩn xây dựng địa phương đến kiểm tra—tại San Francisco, hãy liên hệ Sở Thanh tra Xây dựng (Department of Building Inspection, DBI). California Civil Code § 1942.4 cung cấp các biện pháp bảo vệ bổ sung khi một số tình trạng nghiêm trọng đã bị thanh tra lập biên bản nhưng vẫn chưa được sửa, và luật sư có thể xem xét liệu các điều kiện của luật có áp dụng cho trường hợp của quý vị hay không.',
      keywords: [
        'sửa chữa',
        'không sửa',
        'nấm mốc',
        'dột',
        'rò rỉ nước',
        'hư hại do nước',
        'sưởi',
        'máy sưởi',
        'ống nước',
        'nước nóng',
        'chuột',
        'gián',
        'hư hỏng',
        'bếp',
        'tủ lạnh',
        'điều kiện ở',
        'thanh tra xây dựng',
      ],
      eligibility: [
        'Quý vị thuê nhà tại California.',
        'Nhà của quý vị có vấn đề về sức khỏe hoặc an toàn cần được sửa chữa.',
      ],
      exceptions: [
        'Nếu quý vị là người gây ra hư hỏng, quý vị có thể phải trả chi phí sửa chữa.',
        'Các quy định về bếp nấu và tủ lạnh không áp dụng cho nhà ở hỗ trợ lâu dài (permanent supportive housing), các phòng đơn (SRO) đủ điều kiện, phòng trong khách sạn cư trú, hoặc căn hộ trong cơ sở nhà ở có bếp dùng chung (bao gồm cơ sở sinh hoạt có hỗ trợ).',
        'Khi ký hợp đồng thuê nhà, quý vị và chủ nhà có thể thỏa thuận rằng quý vị sẽ tự cung cấp và bảo trì tủ lạnh riêng, nhưng chỉ khi hợp đồng đáp ứng các điều kiện luật định. Chủ nhà không được bắt buộc quý vị tự trang bị tủ lạnh như một điều kiện để thuê nhà.',
      ],
      evidenceChecklist: [
        'Ảnh chụp hoặc video có ghi ngày về vấn đề cần sửa chữa',
        'Bản sao các yêu cầu sửa chữa bằng văn bản và mọi phản hồi từ chủ nhà',
        'Nhật ký các cuộc gọi điện thoại, bao gồm ngày gọi và nội dung đã trao đổi',
        'Mọi báo cáo thanh tra của thành phố hoặc Thông báo Vi phạm (Notice of Violation)',
      ],
      actionSteps: [
        {
          title: 'Tìm trợ giúp ngay khi có tình trạng nguy hiểm',
          description:
            'Nếu vấn đề cần sửa chữa đe dọa sức khỏe hoặc sự an toàn của quý vị, hãy liên hệ cơ quan nhà ở hoặc cơ quan thực thi quy chuẩn địa phương ngay lập tức và tìm trợ giúp y tế hoặc khẩn cấp nếu cần. Hãy nhờ chuyên viên tư vấn cho người thuê nhà hoặc luật sư hỗ trợ các quyết định về chỗ ở.',
        },
        {
          title: 'Yêu cầu sửa chữa bằng văn bản',
          description:
            'Viết thư cho chủ nhà liệt kê từng vấn đề quý vị muốn sửa và hỏi ngày sửa chữa. Giữ lại bản sao tin nhắn của quý vị và chụp ảnh hoặc quay video có ghi ngày.',
        },
        {
          title: 'Nhắc lại nếu vấn đề vẫn chưa được sửa',
          description:
            'Gửi thư nhắc lại cho chủ nhà và yêu cầu thành phố đến thanh tra nếu việc sửa chữa không được thực hiện. Thời gian chờ hợp lý tùy thuộc vào từng vấn đề—đừng chờ lịch sửa chữa thông thường nếu đang có nguy cơ về sức khỏe hoặc an toàn.',
        },
        {
          title: 'Kiểm tra quy định về bếp nấu và tủ lạnh',
          description:
            'Nếu hợp đồng thuê nhà của quý vị được ký kết, sửa đổi hoặc gia hạn từ ngày 1 tháng 1 năm 2026 trở đi, hãy hỏi về bếp nấu và tủ lạnh an toàn, hoạt động tốt. Các quy định này không áp dụng cho nhà ở hỗ trợ lâu dài, phòng đơn (SRO) đủ điều kiện, phòng khách sạn cư trú, hoặc căn hộ trong tòa nhà có bếp dùng chung (bao gồm cơ sở sinh hoạt có hỗ trợ). Khi ký hợp đồng, quý vị và chủ nhà chỉ có thể thỏa thuận để quý vị tự cung cấp và bảo trì tủ lạnh riêng nếu hợp đồng có tuyên bố bằng văn bản theo quy định và cho quý vị quyền yêu cầu chủ nhà cung cấp tủ lạnh với thông báo trước 30 ngày bằng văn bản. Nếu quý vị gửi thông báo 30 ngày đó, chủ nhà phải lắp đặt tủ lạnh hoạt động tốt khi hết hạn 30 ngày. Chủ nhà không thể bắt buộc quý vị tự lo tủ lạnh để được thuê căn hộ. Hãy nhờ chuyên viên tư vấn cho người thuê nhà xem xét hợp đồng của quý vị và kiểm tra xem có ngoại lệ nào áp dụng không.',
        },
        {
          title: 'Yêu cầu cơ quan địa phương đến thanh tra',
          description:
            'Liên hệ cơ quan nhà ở hoặc cơ quan thực thi quy chuẩn địa phương để yêu cầu kiểm tra. Tại San Francisco, quý vị có thể nộp đơn khiếu nại với Sở Thanh tra Xây dựng trực tuyến hoặc gọi 311. Quý vị có thể nộp khiếu nại ẩn danh tại San Francisco, tuy nhiên hồ sơ khiếu nại là thông tin công khai.',
        },
        {
          title:
            'Nhờ luật sư xem xét các vấn đề đã bị lập biên bản nhưng chưa sửa',
          description:
            'California Civil Code § 1942.4 chỉ áp dụng khi nhiều điều kiện nghiêm ngặt đều được đáp ứng cùng lúc: có tình trạng nghiêm trọng đủ điều kiện, thanh tra nhà ở hoặc thanh tra quy chuẩn đã kiểm tra và gửi thông báo bằng văn bản cho chủ nhà, vấn đề vẫn chưa được khắc phục sau 35 ngày kể từ khi tống đạt thông báo mà không có lý do chính đáng cho việc chậm trễ, và quý vị không gây ra vấn đề do vi phạm nghĩa vụ pháp lý của người thuê nhà. Hãy hỏi luật sư xem mọi yêu cầu có áp dụng cho trường hợp của quý vị hay không. Quy định 35 ngày này không phải là thời hạn sửa chữa chung và không phải là sự cho phép ngừng trả tiền thuê nhà.',
        },
        {
          title:
            'Hỏi chuyên viên tư vấn cho người thuê nhà về các lựa chọn của quý vị',
          description:
            'Trao đổi với chuyên viên tư vấn cho người thuê nhà hoặc luật sư địa phương về các phương án sửa chữa. Tại San Francisco, quý vị cũng có thể hỏi chuyên viên tư vấn của Ủy ban Thuê nhà (Rent Board) xem căn hộ có thuộc Sắc lệnh Thuê nhà (Rent Ordinance) hay không và quý vị có thể nộp đơn kiến nghị giảm dịch vụ hay không. Tự sửa chữa rồi trừ vào tiền thuê nhà (repair-and-deduct theo Civil Code § 1942) và giữ lại tiền thuê nhà đều có những quy định nghiêm ngặt theo luật tiểu bang—hướng dẫn này không khuyến nghị bất kỳ cách nào trong hai cách đó, và cũng không nói rằng chúng là bất hợp pháp. Hãy nhận tư vấn riêng cho tình huống của quý vị trước khi thay đổi số tiền thuê nhà quý vị thanh toán.',
        },
      ],
    },
  },

  'rent-increase': {
    es: {
      reviewedBy: 'ai-only',
      title: 'Mi aumento de renta parece demasiado alto',
      shortDescription:
        'Verifique si su aumento de renta en San Francisco cumple con los límites locales y las reglas de aviso, y aprenda cómo pedirle a la Junta de Rentas (Rent Board) que lo revise.',
      summary:
        'Si su renta en San Francisco va a subir, puede verificar si su vivienda está cubierta por los límites locales de renta y pedirle a la Junta de Rentas (Rent Board) que revise un aumento que parezca incorrecto. El control de rentas de San Francisco y la Ley de Protección al Inquilino de California (Tenant Protection Act, AB 1482) son leyes distintas; consulte nuestra guía relacionada sobre el límite estatal de renta en California para AB 1482. Para viviendas cubiertas por los límites anuales de renta de San Francisco, el aumento anual permitido es del 1.6% del 1 de marzo de 2026 al 28 de febrero de 2027, y del 2.3% del 1 de marzo de 2027 al 29 de febrero de 2028. Antes de subir la renta con un aumento anual o acumulado (aumentos guardados de años anteriores, o «banked increases»), su propietario debe reportar los datos de la unidad al Inventario de Viviendas de la Junta de Rentas (Rent Board Housing Inventory) y tener una licencia de aumento de renta. Los aumentos acumulados y los traspasos por mejoras de capital («capital-improvement passthroughs») tienen reglas separadas que pueden cambiar; consulte la página de aumentos de renta de la Junta de Rentas o pregunte a un consejero de inquilinos.',
      keywords: [
        'aumento de renta',
        'subida de renta',
        'subieron la renta',
        'renta demasiado alta',
        'control de rentas',
        'aviso de aumento',
        'aumento permitido',
        'aumento acumulado',
        'banked increase',
        '30 días',
        '90 días',
        'Rent Board',
      ],
      eligibility: [
        'Usted alquila una vivienda en San Francisco.',
        'Su propietario le subió la renta o le informó que planea hacerlo.',
      ],
      exceptions: [
        'No todas las viviendas en San Francisco están cubiertas por el control de rentas local. Si la suya no lo está, es posible que aún se aplique un límite estatal de California aparte.',
        'En algunos casos puede permitirse un aumento superior al límite anual; por ejemplo, si su propietario agrega aumentos guardados de años anteriores (aumentos acumulados o «banked») o traspasa ciertos costos.',
      ],
      evidenceChecklist: [
        'Su contrato de arrendamiento o acuerdo de renta',
        'El aviso de aumento de renta, más el sobre si llegó por correo',
        'Cualquier aviso anterior de aumento de renta que haya recibido',
        'Comprobantes de la renta que ha pagado (como recibos o estados de cuenta bancarios)',
      ],
      actionSteps: [
        {
          title: 'Revise su aviso de aumento de renta',
          description:
            'Guarde el aviso por escrito y el sobre en el que llegó. Pida a un consejero de inquilinos que revise los plazos, cómo se lo entregaron y si el aviso separa el aumento anual, los aumentos acumulados y cualquier otro cargo. Consulte nuestra guía relacionada sobre avisos de aumento de renta para más detalles.',
        },
        {
          title: 'Averigüe qué límite de renta se aplica a su vivienda',
          description:
            'Pregunte a un consejero de la Junta de Rentas si los límites anuales de renta de San Francisco cubren su unidad. Si desea revisar la protección estatal aparte, consulte nuestra guía relacionada sobre el límite estatal de renta en California: el porcentaje anual de San Francisco no es el mismo que el tope estatal de AB 1482.',
        },
        {
          title: 'Compare su aumento con el límite anual',
          description:
            'Verifique el porcentaje anual de San Francisco vigente en la fecha en que comienza su aumento (1.6% del 1 de marzo de 2026 al 28 de febrero de 2027, o 2.3% del 1 de marzo de 2027 al 29 de febrero de 2028). Los aumentos acumulados y los traspasos por mejoras de capital siguen reglas separadas que pueden cambiar, así que revise la página de aumentos de renta de la Junta de Rentas o pregunte a un consejero de inquilinos.',
        },
        {
          title:
            'Verifique el reporte en el Inventario de Viviendas y la licencia del propietario',
          description:
            'Antes de aplicar un aumento anual o acumulado en San Francisco, su propietario debe reportar los datos requeridos de la unidad al Inventario de Viviendas de la Junta de Rentas y tener una licencia de aumento de renta. Pida a la Junta de Rentas que verifique si su propietario tiene licencia y revise su aviso. Si hay un problema de reporte o de licencia, busque asesoría individualizada de un consejero de inquilinos o un abogado.',
        },
        {
          title: 'Pida a la Junta de Rentas que revise el aumento',
          description:
            'Si su unidad está cubierta por el control de rentas de San Francisco y el aumento parece incorrecto, puede presentar una petición gratuita ante la Junta de Rentas para que lo revisen.',
        },
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '我的加租幅度看來太高',
      shortDescription:
        '查看您的三藩市加租是否符合當地幅度和通知規定，並了解如何要求租務委員會 (Rent Board) 審核。',
      summary:
        '如果您在三藩市的租金即將調升，您可以查核您的住所是否受當地加租上限保障，並要求租務委員會 (Rent Board) 審核看似有問題的加租。三藩市租金管制與加州《租客保護法》(Tenant Protection Act, AB 1482) 是兩項獨立法律——有關 AB 1482，請參閱我們的相關「加州租金上限」指南。對於受三藩市年度加租上限保障的單位，2026 年 3 月 1 日至 2027 年 2 月 28 日期間的年度允許加幅為 1.6%，2027 年 3 月 1 日至 2028 年 2 月 29 日期間為 2.3%。房東在徵收年度加租或累積加租（以往年度未使用並保留下來的加幅，即 banked increases）前，必須先向租務委員會房屋清冊 (Rent Board Housing Inventory) 申報單位資料，並持有加租許可證。累積加租及資本改善轉嫁費（capital-improvement passthroughs）另有獨立且可能變動的規定，請查看租務委員會的加租專頁或諮詢租客輔導員。',
      keywords: [
        '加租',
        '加租金',
        '租金漲幅',
        '租金太高',
        '租金管制',
        '加租通知',
        '允許加幅',
        '累積加租',
        '30天',
        '90天',
        'Rent Board',
      ],
      eligibility: [
        '您在三藩市租住房屋。',
        '您的房東已經加租，或通知您打算加租。',
      ],
      exceptions: [
        '並非每個三藩市住宅單位都受當地租金管制。如果您的單位不受保障，另一項加州租金上限規定可能仍然適用。',
        '高於年度上限的加租有時可能是合法的——例如房東加上過往年份保留下來的加幅（「累積加租」或 banked increases），或將某些費用轉嫁給租客。',
      ],
      evidenceChecklist: [
        '您的租約或租賃協議',
        '加租通知書，以及郵寄信封（如經郵寄收到）',
        '您以往收過的任何加租通知書',
        '您已繳付租金的證明（例如收據或銀行月結單）',
      ],
      actionSteps: [
        {
          title: '核對您的加租通知書',
          description:
            '妥善保留書面通知書及寄來的信封。請租客輔導員檢查通知期、送達方式，以及通知書是否清楚分開列明年度加租、累積加租及其他收費。詳情請參閱我們的相關「加租通知」指南。',
        },
        {
          title: '確認哪一項租金上限適用於您的住所',
          description:
            '向租務委員會輔導員查詢您的單位是否受三藩市年度加租上限保障。如果想了解獨立的州法律保障，請參閱我們的相關「加州租金上限」指南——三藩市年度加租百分比並不等同 AB 1482 的州上限。',
        },
        {
          title: '將您的加幅與年度上限比較',
          description:
            '核對您加租生效當日適用的三藩市年度允許加幅（2026 年 3 月 1 日至 2027 年 2 月 28 日為 1.6%，或 2027 年 3 月 1 日至 2028 年 2 月 29 日為 2.3%）。累積加租與重大資本改善轉嫁費各有獨立且可能變動的規定，請查看租務委員會的加租專頁或諮詢租客輔導員。',
        },
        {
          title: '查核房屋清冊申報紀錄及房東的加租許可證',
          description:
            '在徵收三藩市年度加租或累積加租前，房東必須先向租務委員會房屋清冊申報所需的單位資料，並持有加租許可證。請要求租務委員會查核您的房東是否持有許可證並審閱您的通知書。如發現申報或許可證問題，請向租客輔導員或律師尋求針對您個案的意見。',
        },
        {
          title: '要求租務委員會審核該次加租',
          description:
            '如果您的單位受三藩市租金管制保障，而加租看來有誤，您可以向租務委員會免費提交請願書要求審核。',
        },
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title: 'Parang masyadong mataas ang pagtaas ng upa ko',
      shortDescription:
        'Tingnan kung sumusunod sa lokal na limitasyon at patakaran sa abiso ang pagtaas ng upa ninyo sa San Francisco, at alamin kung paano magpasuri sa Rent Board.',
      summary:
        'Kung tumataas ang upa ninyo sa San Francisco, maaari ninyong tingnan kung sakop ng lokal na limitasyon sa upa ang inyong tirahan at humiling sa Rent Board na suriin ang pagtaas ng upa na mukhang mali. Magkaibang batas ang San Francisco rent control at ang Tenant Protection Act ng California (AB 1482)—tingnan ang kaugnay naming gabay sa California rent cap para sa AB 1482. Para sa mga tirahang sakop ng taunang limitasyon sa upa ng San Francisco, ang pinapayagang taunang pagtaas ng upa ay 1.6% mula March 1, 2026 hanggang February 28, 2027, at 2.3% mula March 1, 2027 hanggang February 29, 2028. Bago magpataw ng taunang pagtaas ng upa o banked increase (mga pagtaas ng upa na naipon mula sa mga nakaraang taon), kailangang i-report ng landlord ninyo ang detalye ng unit sa Rent Board Housing Inventory at magkaroon ng rent increase license. May hiwalay na patakaran na maaaring magbago ang mga banked increase at capital-improvement passthrough, kaya tingnan ang pahina ng Rent Board tungkol sa pagtaas ng upa o magtanong sa isang tenant counselor.',
      keywords: [
        'taas-upa',
        'pagtaas ng upa',
        'rent increase',
        'mataas na upa',
        'rent control',
        'abiso ng taas-upa',
        'allowable increase',
        'banked increase',
        '30 araw',
        '90 araw',
        'Rent Board',
      ],
      eligibility: [
        'Umuupa kayo ng tirahan sa San Francisco.',
        'Tinaasan ng landlord ninyo ang inyong upa o sinabi nilang balak nilang gawin ito.',
      ],
      exceptions: [
        'Hindi lahat ng tirahan sa San Francisco ay sakop ng lokal na rent control. Kung hindi sakop ang sa inyo, maaaring may hiwalay pa ring limitasyon sa upa sa ilalim ng batas ng California.',
        'May mga pagkakataong pinapayagan ang pagtaas ng upa na mas mataas sa taunang limitasyon—halimbawa, kung nagdagdag ang landlord ng mga pagtaas ng upa na naipon mula sa mga nakaraang taon (“banked” increases) o nagpasa ng ilang partikular na gastos.',
      ],
      evidenceChecklist: [
        'Ang inyong kontrata ng upa (lease) o kasunduan sa upa',
        'Ang abiso ng pagtaas ng upa, pati na ang sobre kung ipinadala ito sa koreo',
        'Anumang naunang abiso ng pagtaas ng upa na natanggap ninyo',
        'Patunay ng upa na nabayaran na ninyo (tulad ng mga resibo o bank statement)',
      ],
      actionSteps: [
        {
          title: 'Suriin ang inyong abiso ng pagtaas ng upa',
          description:
            'Itago ang nakasulat na abiso at ang sobreng pinaglagyan nito. Magpasuri sa isang tenant counselor kung tama ang bilang ng araw ng abiso, paano ito inihatid, at kung malinaw nitong pinaghihiwalay ang taunang pagtaas ng upa, banked increases, at iba pang singilin. Tingnan ang kaugnay naming gabay sa rent increase notice para sa karagdagang detalye.',
        },
        {
          title:
            'Alamin kung aling limitasyon sa upa ang sakop ng inyong tirahan',
          description:
            'Magtanong sa isang counselor ng Rent Board kung sakop ng taunang limitasyon sa upa ng San Francisco ang inyong unit. Kung gusto ninyong tingnan ang hiwalay na proteksyon ng estado, basahin ang kaugnay naming gabay sa California rent cap—hindi pareho ang taunang porsyento ng San Francisco at ang limitasyon ng estado sa ilalim ng AB 1482.',
        },
        {
          title: 'Ikumpara ang pagtaas ng upa ninyo sa taunang limitasyon',
          description:
            'Tingnan ang taunang porsyento ng San Francisco na may bisa sa petsa kung kailan magsisimula ang pagtaas ng upa ninyo (1.6% mula March 1, 2026 hanggang February 28, 2027, o 2.3% mula March 1, 2027 hanggang February 29, 2028). May hiwalay na patakaran na maaaring magbago ang mga banked increase at capital-improvement passthrough, kaya tingnan ang pahina ng Rent Board tungkol sa pagtaas ng upa o magtanong sa isang tenant counselor.',
        },
        {
          title:
            'Tiyakin ang ulat sa Housing Inventory at ang lisensya ng landlord',
          description:
            'Bago magpataw ng taunang pagtaas ng upa o banked increase sa San Francisco, kailangang i-report ng landlord ninyo ang kinakailangang detalye ng unit sa Rent Board Housing Inventory at magkaroon ng rent increase license. Hilingin sa Rent Board na tingnan kung may lisensya ang landlord ninyo at suriin ang inyong abiso. Kung may problema sa pag-uulat o lisensya, humingi ng payo para sa partikular ninyong kaso mula sa isang tenant counselor o abogado.',
        },
        {
          title: 'Hilingin sa Rent Board na suriin ang pagtaas ng upa',
          description:
            'Kung sakop ng San Francisco rent control ang inyong unit at mukhang mali ang pagtaas ng upa, maaari kayong maghain ng libreng petisyon sa Rent Board upang ipasuri ito.',
        },
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title: 'Mức tăng tiền thuê nhà của tôi có vẻ quá cao',
      shortDescription:
        'Kiểm tra xem mức tăng tiền thuê nhà của quý vị tại San Francisco có tuân thủ giới hạn địa phương và quy định thông báo hay không, đồng thời tìm hiểu cách yêu cầu Ủy ban Thuê nhà (Rent Board) xem xét.',
      summary:
        'Nếu tiền thuê nhà của quý vị tại San Francisco sắp tăng, quý vị có thể kiểm tra xem nhà của mình có thuộc diện giới hạn tiền thuê nhà của địa phương không và yêu cầu Ủy ban Thuê nhà (Rent Board) xem xét nếu mức tăng có vẻ sai. Quy định kiểm soát tiền thuê nhà của San Francisco và Đạo luật Bảo vệ Người thuê nhà của California (Tenant Protection Act, AB 1482) là hai đạo luật riêng biệt—hãy xem hướng dẫn liên quan của chúng tôi về giới hạn tăng tiền thuê nhà của California đối với AB 1482. Đối với nhà ở thuộc diện giới hạn tăng tiền thuê nhà hằng năm của San Francisco, mức tăng hằng năm được phép là 1.6% từ ngày 1 tháng 3 năm 2026 đến hết ngày 28 tháng 2 năm 2027, và 2.3% từ ngày 1 tháng 3 năm 2027 đến hết ngày 29 tháng 2 năm 2028. Trước khi tăng tiền thuê nhà theo mức hằng năm hoặc mức tăng tích lũy (phần tăng được giữ lại từ các năm trước, gọi là “banked increases”), chủ nhà phải báo cáo thông tin căn hộ cho Danh mục Nhà ở của Ủy ban Thuê nhà (Rent Board Housing Inventory) và phải có giấy phép tăng tiền thuê nhà. Các mức tăng tích lũy và khoản chuyển giao chi phí cải tạo vốn (“capital-improvement passthroughs”) có quy định riêng có thể thay đổi, vì vậy hãy kiểm tra trang thông tin tăng tiền thuê nhà của Ủy ban Thuê nhà hoặc hỏi chuyên viên tư vấn cho người thuê nhà.',
      keywords: [
        'tăng tiền thuê nhà',
        'tăng giá thuê',
        'tiền nhà quá cao',
        'kiểm soát tiền thuê nhà',
        'thông báo tăng tiền nhà',
        'mức tăng cho phép',
        'tăng tích lũy',
        'banked increase',
        '30 ngày',
        '90 ngày',
        'Rent Board',
      ],
      eligibility: [
        'Quý vị thuê nhà tại San Francisco.',
        'Chủ nhà đã tăng tiền thuê nhà của quý vị hoặc thông báo sẽ tăng.',
      ],
      exceptions: [
        'Không phải căn nhà nào ở San Francisco cũng thuộc diện kiểm soát tiền thuê nhà của địa phương. Nếu nhà quý vị không thuộc diện này, một giới hạn tiền thuê nhà riêng của tiểu bang California vẫn có thể áp dụng.',
        'Mức tăng cao hơn giới hạn hằng năm đôi khi vẫn có thể được phép—ví dụ như khi chủ nhà cộng thêm các mức tăng được giữ lại từ các năm trước (tăng tích lũy hay “banked” increases) hoặc chuyển một số chi phí nhất định sang người thuê nhà.',
      ],
      evidenceChecklist: [
        'Hợp đồng thuê nhà hoặc thỏa thuận thuê nhà của quý vị',
        'Thông báo tăng tiền thuê nhà, kèm theo phong bì nếu được gửi qua bưu điện',
        'Mọi thông báo tăng tiền thuê nhà trước đây mà quý vị đã nhận',
        'Bằng chứng về số tiền thuê nhà quý vị đã trả (như biên lai hoặc sao kê ngân hàng)',
      ],
      actionSteps: [
        {
          title: 'Kiểm tra thông báo tăng tiền thuê nhà của quý vị',
          description:
            'Giữ lại thông báo bằng văn bản và phong bì đựng thư. Nhờ chuyên viên tư vấn cho người thuê nhà kiểm tra thời hạn báo trước, cách thức giao thông báo, và liệu thông báo có tách riêng mức tăng hằng năm, mức tăng tích lũy và các khoản phí khác hay không. Xem hướng dẫn liên quan của chúng tôi về thông báo tăng tiền thuê nhà để biết thêm chi tiết.',
        },
        {
          title: 'Tìm hiểu giới hạn tiền thuê nhà nào áp dụng cho nhà quý vị',
          description:
            'Hỏi chuyên viên tư vấn của Ủy ban Thuê nhà xem giới hạn tiền thuê nhà hằng năm của San Francisco có áp dụng cho căn hộ của quý vị không. Nếu muốn kiểm tra quy định bảo vệ riêng của tiểu bang, hãy xem hướng dẫn liên quan về giới hạn tiền thuê nhà của California—tỷ lệ hằng năm của San Francisco không giống với mức trần AB 1482 của tiểu bang.',
        },
        {
          title: 'So sánh mức tăng của quý vị với giới hạn hằng năm',
          description:
            'Kiểm tra tỷ lệ hằng năm của San Francisco có hiệu lực vào ngày mức tăng của quý vị bắt đầu (1.6% từ ngày 1 tháng 3 năm 2026 đến hết ngày 28 tháng 2 năm 2027, hoặc 2.3% từ ngày 1 tháng 3 năm 2027 đến hết ngày 29 tháng 2 năm 2028). Mức tăng tích lũy và khoản chuyển giao chi phí cải tạo lớn tuân theo quy định riêng có thể thay đổi, nên hãy kiểm tra trang tăng tiền thuê nhà của Ủy ban Thuê nhà hoặc hỏi chuyên viên tư vấn cho người thuê nhà.',
        },
        {
          title:
            'Kiểm tra việc khai báo Danh mục Nhà ở và giấy phép của chủ nhà',
          description:
            'Trước khi áp dụng mức tăng hằng năm hoặc tăng tích lũy tại San Francisco, chủ nhà phải khai báo thông tin căn hộ theo yêu cầu vào Danh mục Nhà ở của Ủy ban Thuê nhà và phải có giấy phép tăng tiền thuê nhà. Hãy nhờ Ủy ban Thuê nhà kiểm tra xem chủ nhà có giấy phép hay không và xem xét thông báo của quý vị. Nếu có vấn đề về khai báo hoặc giấy phép, hãy tìm tư vấn riêng cho trường hợp của quý vị từ chuyên viên tư vấn cho người thuê nhà hoặc luật sư.',
        },
        {
          title: 'Yêu cầu Ủy ban Thuê nhà xem xét mức tăng',
          description:
            'Nếu căn hộ của quý vị thuộc diện kiểm soát tiền thuê nhà của San Francisco và mức tăng có vẻ sai, quý vị có thể nộp đơn kiến nghị miễn phí lên Ủy ban Thuê nhà để được xem xét.',
        },
      ],
    },
  },
};
