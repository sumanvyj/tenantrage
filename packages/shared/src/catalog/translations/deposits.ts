// Translations for the deposits slice, keyed by issue id. Merged into the
// issues in ../index.ts. English in the issue itself is the source of truth.

import type { IssueTranslations } from './types.ts';

export const translations: IssueTranslations = {
  'deposit-not-returned': {
    es: {
      reviewedBy: 'ai-only',
      title: 'Mi propietario se quedó con mi depósito de seguridad',
      shortDescription:
        'Usted ya se mudó y su propietario no le ha devuelto su depósito ni le ha enviado una lista de cargos.',
      summary:
        'Usted puede pedir su depósito de seguridad por escrito si han pasado más de 21 días desde que se mudó. En California, su propietario tiene 21 días calendario después de su mudanza para enviarle una lista de cargos (un estado detallado) y devolverle el resto de su depósito por un método permitido. Su propietario puede enviar un cheque por correo de primera clase con franqueo pagado dentro de esos 21 días, así que recibirlo después del día 21 no demuestra por sí solo que llegó tarde. Las reglas para pagos electrónicos y para varios inquilinos también pueden influir en cómo se envía el reembolso. Las deducciones son limitadas: su propietario puede descontar renta sin pagar, daños más allá del desgaste normal y la limpieza necesaria, pero nunca el desgaste normal en sí. Si los cargos por reparaciones y limpieza suman más de $125, por lo general su propietario debe incluir recibos u otros documentos y las fotos requeridas junto con el estado detallado. Una renuncia válida, o un presupuesto de buena fe mientras el trabajo o los documentos siguen pendientes, puede cambiar lo que debe enviarse al principio. Si aun después de escribirle a su propietario no recibe su depósito, puede presentar un reclamo en el Tribunal de Reclamos Menores (Small Claims Court). Si un tribunal determina que su propietario retuvo el depósito de mala fe, puede otorgar hasta el doble del depósito además de los daños reales.',
      keywords: [
        'depósito de seguridad',
        'depósito',
        'fianza',
        'reembolso',
        'mudanza',
        'me mudé',
        'estado detallado',
        'lista de cargos',
        'deducciones',
        'descuentos',
        'se quedó con mi depósito',
        'no me devolvió el depósito',
        '21 días',
        'reclamos menores',
        'small claims',
      ],
      eligibility: [
        'Pagó un depósito de seguridad por una vivienda que rentó en California.',
        'Ya se mudó.',
        'Han pasado más de 21 días calendario desde que se mudó y no ha recibido ni su depósito ni una lista de cargos (estado detallado).',
      ],
      exceptions: [
        'Si han pasado 21 días calendario o menos desde que se mudó, es posible que su propietario todavía esté dentro del plazo.',
        'Su propietario puede descontar renta sin pagar, daños más allá del desgaste normal y la limpieza necesaria para dejar la vivienda tan limpia como cuando usted se mudó, siempre que detalle cada cargo.',
        'Su propietario no tiene que enviar recibos ni fotos al principio si los cargos por reparaciones y limpieza suman $125 o menos, o si usted firmó una renuncia permitida. Aun así, usted puede pedir esos documentos dentro de los 14 días calendario posteriores a recibir el estado detallado. Si su propietario envía un presupuesto de buena fe permitido porque las reparaciones no han terminado o las facturas aún no están listas, debe enviar los documentos finales dentro de los 14 días calendario posteriores a terminar el trabajo o recibir las facturas.',
      ],
      questions: {
        tenantName: { label: 'Su nombre completo' },
        landlordName: {
          label: 'Nombre del propietario o administrador de la propiedad',
        },
        unitAddress: { label: 'Dirección de la unidad que rentó' },
        inCalifornia: { label: '¿La vivienda rentada está en California?' },
        moveOutDate: {
          label: 'Fecha en que se mudó y devolvió las llaves',
          helpText:
            'La ley cuenta desde el día en que usted se mudó, no desde la fecha en que terminó el contrato. Si se mudó y devolvió las llaves en días distintos, pregúntele a un consejero de inquilinos qué fecha cuenta.',
        },
        depositAmount: {
          label: 'Monto del depósito de seguridad',
          helpText:
            'El monto total del depósito que pagó al mudarse, en dólares.',
        },
        receivedSoFar: {
          label: '¿Qué ha recibido de su propietario desde que se mudó?',
          options: {
            nothing: 'Nada: ni reembolso ni lista de cargos',
            'partial-no-statement':
              'Una parte de mi depósito, sin lista de cargos',
            'itemized-statement': 'Una lista de cargos (con o sin reembolso)',
            'full-refund': 'Mi depósito completo',
          },
        },
        returnedAmount: {
          label: 'Monto de su depósito devuelto hasta ahora, en dólares',
        },
        forwardingAddress: {
          label: 'Su dirección postal actual',
          helpText:
            'Adonde quiere que su propietario envíe su depósito o la lista de cargos.',
        },
      },
      ruleExplanations: [
        'Esta guía solo cubre viviendas rentadas en California.',
        'Usted indicó que recibió su depósito completo, así que no queda nada por pedir.',
        'Han pasado 21 días o menos desde que se mudó, por lo que su propietario todavía puede estar dentro del plazo legal.',
        'Han pasado 21 días o menos desde que se mudó, por lo que su propietario todavía puede estar dentro del plazo legal.',
        'Han pasado más de 21 días desde que se mudó y no ha recibido ni su depósito ni una lista de cargos. Pregúntele a su propietario si los envió y cuándo; si los mandó por correo a tiempo, recibirlos después del día 21 no demuestra por sí solo que incumplió el plazo.',
        'Han pasado más de 21 días y su propietario se quedó con parte de su depósito sin enviarle una lista de cargos (un estado detallado).',
        'Usted recibió una lista de cargos. Revise cada uno con cuidado: su propietario no puede cobrarle por desgaste normal. Para un plan y una carta sobre esos cargos, use la guía “Mi propietario descontó dinero de mi depósito por desgaste normal”.',
      ],
      ruleDeadlines: [
        undefined,
        undefined,
        'Plazo para devolver su depósito',
        'Plazo para devolver su depósito',
        'Plazo para devolver su depósito',
        'Plazo para devolver su depósito',
      ],
      actionSteps: [
        {
          title: 'Reúna sus documentos',
          description:
            'Junte su contrato de arrendamiento, comprobantes de que pagó el depósito, fotos de cuando se mudó y cuando salió, y cualquier mensaje con su propietario sobre la mudanza. Puede comprobar el depósito con un contrato, recibo, cheque cobrado u otra prueba confiable.',
        },
        {
          title: 'Espere el plazo de 21 días',
          description:
            'Si se mudó hace 21 días o menos, es posible que su propietario todavía esté a tiempo. Su propietario tiene 21 días calendario después de su mudanza para enviar una lista de cargos y devolver cualquier saldo por un método permitido. Si envía un cheque por correo de primera clase a tiempo, no tiene que llegar para el día 21. Si pagó la renta o el depósito de forma electrónica, indique por escrito una cuenta bancaria o acuerde por escrito otra forma de recibir el reembolso. Déle por escrito su dirección postal actual; si no lo hace, el correo se enviará a la vivienda que acaba de dejar.',
        },
        {
          title: 'Envíe una solicitud por escrito',
          description:
            'Si se mudó hace más de 21 días y no ha recibido una lista de cargos ni el reembolso completo, pregúntele a su propietario si los envió y cuándo lo hizo, y guarde el sobre y el matasellos si llegan. Envíe la carta de su plan para pedir el saldo de su depósito o un estado detallado. Guarde una copia y anote la fecha en que la envió. El plazo de 14 días para responder que aparece en la carta es una solicitud cortés, no un plazo legal.',
        },
        {
          title: 'Revise cada cargo',
          description:
            'Si recibió una lista de cargos, compare cada cargo con sus fotos de entrada y salida. Su propietario no puede cobrarle por desgaste normal ni por daños que ya existían antes de que usted se mudara. La guía “Mi propietario descontó dinero de mi depósito por desgaste normal” tiene una carta que puede enviar.',
        },
        {
          title: 'Pida recibos y fotos',
          description:
            'Si los pide dentro de los 14 días calendario posteriores a recibir la lista de cargos, su propietario debe enviarle copias de los comprobantes requeridos por reparaciones y limpieza. Esto incluye las facturas, recibos o el detalle del trabajo y tarifa por hora del propietario que correspondan, además de las fotos requeridas. Su propietario debe enviarlos dentro de los 14 días calendario después de recibir su solicitud. Los presupuestos de buena fe permitidos tienen un plazo de seguimiento aparte.',
        },
        {
          title: 'Considere el Tribunal de Reclamos Menores',
          description:
            'Si se mudó hace más de 21 días y su propietario no responde, puede presentar un reclamo en el Tribunal de Reclamos Menores. Por lo general, las personas individuales pueden demandar allí por hasta $12,500. Si el tribunal determina que su propietario retuvo el depósito de mala fe, puede otorgar hasta el doble del depósito además de sus daños reales.',
        },
      ],
      evidenceChecklist: [
        'Su contrato de arrendamiento o acuerdo de renta',
        'Comprobante del depósito que pagó (cheque cobrado, recibo, registro bancario o cláusula del contrato)',
        'Sus propias fotos o video de la vivienda al mudarse y al salir',
        'Prueba de la fecha en que se mudó (devolución de llaves, mensajes o recibos de mudanza)',
        'Prueba de que le dio a su propietario su nueva dirección postal',
        'Cualquier lista de cargos (estado detallado), recibos, reembolso parcial y sobres o matasellos que muestren cuándo se enviaron por correo',
        'Fotos del propietario: para arrendamientos que comienzan a partir del 1 de julio de 2025, fotos al mudarse; a partir del 1 de abril de 2025, fotos tomadas antes y después de cualquier reparación o limpieza cobrada al depósito (Civil Code § 1950.5(g), (h)(2)(D))',
        'Copias de cada carta o mensaje que envíe a su propietario, con las fechas',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Para: {{landlordName}}',
        'Asunto: Depósito de seguridad de {{unitAddress}}',
        '',
        'Estimado/a {{landlordName}}:',
        '',
        'Me mudé de {{unitAddress}} y devolví las llaves el {{moveOutDate}}. Pagué un depósito de seguridad de {{depositAmount}}. Hasta ahora me han devuelto {{returnedAmount}}.',
        '',
        'De acuerdo con la sección 1950.5(h) del Código Civil de California (California Civil Code section 1950.5(h)), le pido que me envíe información sobre mi depósito de seguridad. Por favor incluya cualquier deducción, cualquier saldo pendiente y la fecha y el método de cualquier reembolso o estado detallado que ya haya enviado.',
        '',
        'Por favor envíe el estado detallado junto con los documentos de respaldo y las fotografías requeridas. También le pido que se comunique conmigo para confirmar cómo enviará el reembolso. Mi dirección postal actual es:',
        '',
        '{{forwardingAddress}}',
        '',
        'Agradecería una respuesta dentro de los 14 días a partir de esta carta. Si no recibo respuesta, podría presentar un reclamo en el Tribunal de Reclamos Menores.',
        '',
        'Atentamente,',
        '{{tenantName}}',
      ].join('\n'),
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '房東扣留了我的押金',
      shortDescription: '您已搬走，但房東仍未退還押金，也沒有寄出扣款清單。',
      summary:
        '如果您搬走已超過 21 天，您可以書面要求房東退還押金。根據加州法律，房東必須在您搬出後的 21 個日曆日內，以法定許可的方式退還剩餘押金，並提供扣款清單（費用明細表）。房東可在這 21 天內以預付郵資的一等郵件寄出支票，因此第 21 天之後才收到，單憑這一點並不能證明房東逾期。電子付款及多名租客的規定，也可能影響退款方式。扣款受到限制：房東可以扣除未付租金、超出正常損耗的損壞費用以及必要的清潔費，絕不能因正常損耗本身扣款。如果維修和清潔扣款合計超過 $125，房東通常必須隨費用明細表附上收據或其他證明文件及規定拍攝的照片。如果您簽署了合法的放棄聲明，或房東因維修或單據尚未完成而提供善意估價，最初需提供的文件可能會有所不同。如果寫信給房東後仍未取回押金，您可以向小額索償法庭 (Small Claims Court) 提出申索。如果法庭裁定房東惡意扣留押金，除了實際損失外，法庭還可能判處最高兩倍押金的賠償。',
      keywords: [
        '押金',
        '按金',
        '退還押金',
        '退按金',
        '搬出',
        '退租',
        '扣款明細',
        '費用清單',
        '扣押金',
        '不退押金',
        '21天',
        '小額錢債',
        '小額法庭',
      ],
      eligibility: [
        '您曾為在加州租住的住所支付押金。',
        '您已經搬走。',
        '您搬走已超過 21 個日曆日，但仍未收到押金或扣款清單（費用明細表）。',
      ],
      exceptions: [
        '如果距離您搬走只有 21 個日曆日或更少，您的房東可能仍在法定期限內。',
        '房東可以扣除未付租金、超出正常損耗的損壞，以及為使住所恢復到您入住時清潔程度所需的清潔費，前提是必須逐項列出每筆費用。',
        '如果維修與清潔扣款合計不超過 $125，或者您簽署了法律允許的放棄聲明，房東最初不必附上收據或照片。即使如此，您仍可在收到費用明細表後的 14 個日曆日內要求提供這些文件。如果房東因維修未完工或帳單尚未齊全而提供法律允許的善意估價，房東必須在完工或收到帳單後的 14 個日曆日內補發正式文件。',
      ],
      questions: {
        tenantName: { label: '您的全名' },
        landlordName: { label: '房東或物業管理人姓名' },
        unitAddress: { label: '您所租住所的地址' },
        inCalifornia: { label: '該租住住所位於加州嗎？' },
        moveOutDate: {
          label: '您搬出並交還鑰匙的日期',
          helpText:
            '法律是從您搬出住所當天開始計算，而不是從租約到期日計算。如果搬出日期與交還鑰匙日期不同，請向租客輔導員查詢應以哪一天為準。',
        },
        depositAmount: {
          label: '押金金額',
          helpText: '您入住時支付的押金總額（美元）。',
        },
        receivedSoFar: {
          label: '搬出後，您目前從房東那裡收到了什麼？',
          options: {
            nothing: '什麼都沒收到：沒有退款，也沒有扣款清單',
            'partial-no-statement': '退回部分押金，但沒有扣款清單',
            'itemized-statement': '扣款清單（有或沒有附上退款）',
            'full-refund': '全額押金',
          },
        },
        returnedAmount: { label: '目前已退還的押金金額（美元）' },
        forwardingAddress: {
          label: '您目前的郵寄地址',
          helpText: '您希望房東寄送押金或扣款清單的地址。',
        },
      },
      ruleExplanations: [
        '本指南僅適用於加州的租住住所。',
        '您表示已收到全額押金，因此沒有剩餘款項需要追討。',
        '您搬走還不到 21 天（含第 21 天），房東可能仍在法定期限內。',
        '您搬走還不到 21 天（含第 21 天），房東可能仍在法定期限內。',
        '您搬走已超過 21 天，但仍未收到押金或扣款清單。請詢問房東是否已寄出以及何時寄出——如果房東按時寄出，第 21 天後才收到本身並不能證明逾期。',
        '已超過 21 天，房東扣留了您的部分押金，但沒有提供扣款清單（費用明細表）。',
        '您收到了扣款清單。請仔細核對每一項收費——房東不能就正常損耗向您扣款。如需針對這些收費的計劃和信件，請使用指南「房東因正常損耗從我的押金中扣款」。',
      ],
      ruleDeadlines: [
        undefined,
        undefined,
        '退還押金的期限',
        '退還押金的期限',
        '退還押金的期限',
        '退還押金的期限',
      ],
      actionSteps: [
        {
          title: '整理您的記錄',
          description:
            '收集您的租約、支付押金的證明、入住和搬出時的照片，以及您與房東之間關於搬出的所有訊息。租約、收據、已兌現支票或其他可靠證明都可用來證明您付過押金。',
        },
        {
          title: '等待 21 天期限屆滿',
          description:
            '如果您搬出未超過 21 天，房東可能仍在期限之內。房東在您搬出後有 21 個日曆日，以法定許可的方式寄出扣款清單並退還餘款。如果房東按時以一等郵件寄出支票，不必在第 21 天前送達。如果您是以電子方式支付租金或押金，請以書面指定收款銀行帳戶，或以書面同意其他退款方式。請以書面提供您目前的郵寄地址；否則郵件可能會寄到您剛搬離的住所。',
        },
        {
          title: '寄出書面要求',
          description:
            '如果您搬出已超過 21 天，而且尚未收到扣款清單或全額退款，請詢問房東是否已寄出以及寄出日期；如果收到郵件，請保留信封和郵戳。寄出您計劃中的信，要求退還剩餘押金或提供費用明細表。請保留副本並記下寄出日期。信中提到的 14 天回覆時間只是禮貌請求，並非法律期限。',
        },
        {
          title: '核對每一筆扣款',
          description:
            '如果您收到扣款清單，請將清單上的每一筆費用與您入住和搬出時的照片比對。房東不能因正常損耗或入住前已存在的損壞而扣款。指南「房東因正常損耗從我的押金中扣款」有一封您可以寄出的信。',
        },
        {
          title: '索取收據和照片',
          description:
            '如果您在收到扣款清單後的 14 個日曆日內提出要求，房東必須寄出維修和清潔所需的證明副本，包括相關帳單、發票、收據，或房東自行施工的工作與時薪說明，以及規定拍攝的照片。房東必須在收到您的要求後 14 個日曆日內寄出。法律允許的善意估價另有後續補件期限。',
        },
        {
          title: '考慮向小額索償法庭申索',
          description:
            '如果您搬出已超過 21 天，而房東不作回應，您可以向小額索償法庭提出申索。個人在該法庭通常最高可追討 $12,500。如果法庭裁定房東惡意扣留押金，除了您的實際損失外，還可能判處最高兩倍押金的賠償。',
        },
      ],
      evidenceChecklist: [
        '您的租約或租賃協議',
        '您支付押金的證明（已兌現支票、收據、銀行記錄或租約條款）',
        '您自己在入住和搬出時拍攝的住所照片或影片',
        '您搬出日期的證明（交還鑰匙記錄、訊息或搬家收據）',
        '您曾向房東提供新郵寄地址的證明',
        '任何扣款清單（費用明細表）、收據、部分退款，以及顯示寄出日期的信封或郵戳',
        '房東拍攝的照片：2025 年 7 月 1 日或之後開始的租約，須有入住照片；2025 年 4 月 1 日起，凡從押金扣除維修或清潔費，須有施工前後的照片（Civil Code § 1950.5(g), (h)(2)(D)）',
        '您寄給房東的每封信件或訊息的副本（含日期）',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        '收件人：{{landlordName}}',
        '主旨：{{unitAddress}} 之押金事宜',
        '',
        '敬啟者 {{landlordName}}：',
        '',
        '我已於 {{moveOutDate}} 搬出 {{unitAddress}} 並交還鑰匙。我當時支付了 {{depositAmount}} 的押金。目前已退還給我的金額為 {{returnedAmount}}。',
        '',
        '根據加州民法第 1950.5(h) 條（California Civil Code section 1950.5(h)），請就我的押金提供說明，包括任何扣款項目、任何剩餘款項，以及任何已寄出退款或費用明細表的日期與方式。',
        '',
        '請提供費用明細表及任何規定的證明文件與照片，並請與我聯絡以確認退款方式。我目前的郵寄地址如下：',
        '',
        '{{forwardingAddress}}',
        '',
        '懇請於本信發出後 14 天內回覆。如未收到您的回覆，我可能會向小額索償法庭提出申索。',
        '',
        '此致',
        '{{tenantName}}',
      ].join('\n'),
    },
    fil: {
      reviewedBy: 'ai-only',
      title: 'Hindi ibinalik ng landlord ko ang deposito ko',
      shortDescription:
        'Umalis na kayo sa tirahan, at hindi pa ibinabalik ng landlord ninyo ang inyong deposito o nagpadala ng listahan ng mga bawas.',
      summary:
        'Maaari kayong humiling nang nakasulat na ibalik ang inyong deposito (security deposit) kung mahigit 21 araw na mula nang umalis kayo. Sa California, may 21 araw sa kalendaryo ang inyong landlord matapos kayong umalis upang magpadala ng detalyadong listahan ng mga singil (itemized statement) at ibalik ang natitirang deposito gamit ang pinapayagang paraan. Maaaring magpadala ang landlord ng tseke sa pamamagitan ng first-class mail na bayad na ang selyo sa loob ng 21 araw na iyon, kaya hindi agad patunay ng pagkahuli kung dumating ito pagkatapos ng ika-21 araw. Maaari ring makaapekto sa paraan ng pagbabalik ang mga tuntunin para sa elektronikong bayad at kapag maraming tenant. Limitado ang mga bawas: maaaring magbawas ang landlord para sa hindi nabayarang upa, pinsalang higit sa normal na pagkasira o pagkaluma (normal wear and tear), at kinakailangang paglilinis—hindi kailanman para sa normal na pagkasira o pagkaluma mismo. Kung ang kabuuang bawas para sa pagkukumpuni at paglilinis ay lampas sa $125, karaniwang dapat isama ng landlord ang mga resibo o ibang dokumento at ang mga kinakailangang litrato kasama ng listahan. Ang isang balidong waiver, o ang tapat na pagtataya (good-faith estimate) habang hindi pa tapos ang trabaho o wala pa ang mga dokumento, ay maaaring makaapekto sa kailangang ipadala sa simula. Kung hindi pa rin ninyo makuha ang inyong deposito matapos sumulat sa landlord, maaari kayong magsampa ng habol sa Small Claims Court. Kung mapatunayan ng korte na itinago ng landlord ang deposito nang may bad faith, maaari itong maggawad ng hanggang doble ng deposito bukod pa sa aktwal na danyos.',
      keywords: [
        'deposito',
        'security deposit',
        'deposit',
        'refund',
        'paglipat',
        'umalis na',
        'listahan ng kaltas',
        'itemized statement',
        'kaltas',
        'hindi binalik ang deposito',
        '21 araw',
        'small claims',
      ],
      eligibility: [
        'Nagbayad kayo ng deposito para sa isang bahay na inupahan ninyo sa California.',
        'Umalis na kayo sa inuupahan.',
        'Mahigit 21 araw sa kalendaryo na ang lumipas mula nang umalis kayo, at hindi pa kayo nakatanggap ng deposito o ng detalyadong listahan ng mga singil.',
      ],
      exceptions: [
        'Kung 21 araw sa kalendaryo o mas kaunti pa lang ang lumipas mula nang umalis kayo, maaaring nasa loob pa ng palugit ang inyong landlord.',
        'Maaaring magbawas ang inyong landlord para sa hindi nabayarang upa, pinsalang higit sa normal na pagkasira o pagkaluma, at paglilinis na kailangan para maging kasinglinis ng tirahan noong lumipat kayo, basta nakalista ang bawat singil.',
        'Hindi kailangang magpadala ng resibo o litrato sa simula ang landlord kung ang kabuuang singil sa pagkukumpuni at paglilinis ay $125 o mas mababa, o kung pumirma kayo sa isang pinapayagang waiver. Gayunman, maaari pa rin ninyong hingin ang mga dokumentong iyon sa loob ng 14 araw sa kalendaryo matapos matanggap ang listahan. Kung nagpadala ang landlord ng pinapayagang tapat na pagtataya (good-faith estimate) dahil hindi pa tapos ang pagkukumpuni o wala pa ang mga bill, kailangan nilang magpadala ng pinal na dokumento sa loob ng 14 araw sa kalendaryo matapos matapos ang trabaho o makuha ang mga bill.',
      ],
      questions: {
        tenantName: { label: 'Ang inyong buong pangalan' },
        landlordName: { label: 'Pangalan ng landlord o property manager' },
        unitAddress: { label: 'Address ng unit na inupahan ninyo' },
        inCalifornia: { label: 'Nasa California ba ang inuupahang bahay?' },
        moveOutDate: {
          label: 'Petsa nang umalis kayo at ibinalik ang mga susi',
          helpText:
            'Nagbibilang ang batas mula sa araw na umalis kayo sa tirahan, hindi sa petsa ng pagtatapos ng kontrata. Kung magkaibang araw kayo umalis at nagbalik ng susi, magtanong sa isang tenant counselor kung aling petsa ang susundin.',
        },
        depositAmount: {
          label: 'Halaga ng deposito',
          helpText:
            'Ang kabuuang deposito na binayaran ninyo nang lumipat kayo, sa dolyar.',
        },
        receivedSoFar: {
          label:
            'Ano ang natanggap ninyo mula sa inyong landlord mula nang umalis kayo?',
          options: {
            nothing: 'Wala — walang refund at walang listahan ng mga singil',
            'partial-no-statement':
              'Bahagi ng deposito ko, pero walang listahan ng mga singil',
            'itemized-statement':
              'Listahan ng mga singil (may refund man o wala)',
            'full-refund': 'Ang buong deposito ko',
          },
        },
        returnedAmount: {
          label: 'Halaga ng deposito ninyo na naibalik na sa ngayon, sa dolyar',
        },
        forwardingAddress: {
          label: 'Ang inyong kasalukuyang mailing address',
          helpText:
            'Kung saan ninyo gustong ipadala ng landlord ang inyong deposito o listahan ng mga singil.',
        },
      },
      ruleExplanations: [
        'Saklaw lamang ng gabay na ito ang mga inuupahang bahay sa California.',
        'Sinabi ninyong naibalik na ang buong deposito ninyo, kaya wala nang natitirang hihilingin.',
        '21 araw o mas kaunti pa lang mula nang umalis kayo, kaya maaaring nasa loob pa ng legal na palugit ang inyong landlord.',
        '21 araw o mas kaunti pa lang mula nang umalis kayo, kaya maaaring nasa loob pa ng legal na palugit ang inyong landlord.',
        'Mahigit 21 araw na mula nang umalis kayo at wala pa kayong natatanggap na deposito o listahan ng mga singil. Tanungin ang inyong landlord kung kailan at kung naipadala na nila ito—kung naipadala nila ito nang nasa oras sa koreo, hindi agad patunay ng pagkahuli ang pagdating nito pagkatapos ng ika-21 araw.',
        'Mahigit 21 araw na ang lumipas, at may itinirang bahagi ng deposito ang inyong landlord nang hindi nagpapadala ng detalyadong listahan ng mga singil.',
        'Nakatanggap kayo ng listahan ng mga singil. Suriing mabuti ang bawat isa—hindi kayo maaaring singilin ng landlord para sa normal na pagkasira o pagkaluma. Para sa plano at sulat tungkol sa mga singil na iyon, gamitin ang gabay na “Binawasan ng landlord ko ang deposito ko para sa normal na pagkasira o pagkaluma.”',
      ],
      ruleDeadlines: [
        undefined,
        undefined,
        'Deadline para ibalik ang inyong deposito',
        'Deadline para ibalik ang inyong deposito',
        'Deadline para ibalik ang inyong deposito',
        'Deadline para ibalik ang inyong deposito',
      ],
      actionSteps: [
        {
          title: 'Ipunin ang inyong mga dokumento',
          description:
            'Kolektahin ang inyong kontrata ng upa (lease), patunay na nagbayad kayo ng deposito, mga litrato noong lumipat at umalis kayo, at anumang mensahe sa landlord tungkol sa pag-alis. Maaari ninyong patunayan ang deposito gamit ang kontrata, resibo, tsekeng na-encash, o iba pang mapagkakatiwalaang patunay.',
        },
        {
          title: 'Hintayin ang 21-araw na palugit',
          description:
            'Kung 21 araw o mas kaunti pa lang mula nang umalis kayo, maaaring nasa oras pa ang inyong landlord. May 21 araw sa kalendaryo sila matapos kayong umalis para magpadala ng listahan ng mga singil at ibalik ang natitirang deposito gamit ang pinapayagang paraan. Kung magpadala sila ng tseke sa first-class mail nang nasa oras, hindi ito kailangang dumating bago o sa ika-21 araw. Kung nagbayad kayo ng upa o deposito nang elektroniko, magbigay nang nakasulat ng bank account o magkasundo nang nakasulat sa ibang paraan ng pagbabalik. Ibigay nang nakasulat ang kasalukuyan ninyong mailing address; kung hindi, maaaring ipadala ang sulat sa bahay na inalisan ninyo.',
        },
        {
          title: 'Magpadala ng nakasulat na kahilingan',
          description:
            'Kung mahigit 21 araw na mula nang umalis kayo at wala pa kayong natatanggap na listahan ng mga singil o buong refund, tanungin ang inyong landlord kung naipadala na nila ang mga ito at kung kailan, at itago ang sobre at postmark kung dumating ito. Ipadala ang sulat sa inyong plano upang hingin ang natitirang deposito o ang detalyadong listahan. Magtabi ng kopya at isulat ang petsa ng pagpapadala. Ang 14 araw na hinihiling na sagot sa sulat ay magalang na pakiusap lamang, hindi legal na palugit.',
        },
        {
          title: 'Suriin ang bawat singil',
          description:
            'Kung nakatanggap kayo ng listahan ng mga singil, ikumpara ang bawat singil sa listahan sa mga litrato ninyo noong lumipat at umalis kayo. Hindi kayo maaaring singilin ng landlord para sa normal na pagkasira o pagkaluma o para sa pinsalang naroon na bago kayo lumipat. May sulat na maaari ninyong ipadala sa gabay na “Binawasan ng landlord ko ang deposito ko para sa normal na pagkasira o pagkaluma.”',
        },
        {
          title: 'Humingi ng mga resibo at litrato',
          description:
            'Kung hihingi kayo sa loob ng 14 araw sa kalendaryo matapos matanggap ang listahan ng mga singil, dapat magpadala ang landlord ng mga kopya ng kinakailangang patunay para sa pagkukumpuni at paglilinis. Kasama rito ang mga nauugnay na bill, invoice, resibo, o pahayag ng trabaho at bayad kada oras ng landlord, pati ang mga kinakailangang litrato. Dapat itong ipadala ng landlord sa loob ng 14 araw sa kalendaryo matapos matanggap ang inyong kahilingan. May hiwalay na palugit para sa follow-up ang mga pinapayagang tapat na pagtataya.',
        },
        {
          title: 'Pag-isipan ang Small Claims Court',
          description:
            'Kung mahigit 21 araw na mula nang umalis kayo at hindi sumagot ang inyong landlord, maaari kayong magsampa ng habol sa Small Claims Court. Karaniwang maaaring maghabol ang isang indibidwal nang hanggang $12,500 doon. Kung mapatunayan ng korte na itinago ng landlord ang deposito nang may bad faith, maaari itong maggawad ng hanggang doble ng deposito bukod pa sa aktwal na danyos.',
        },
      ],
      evidenceChecklist: [
        'Ang inyong kontrata ng upa (lease) o rental agreement',
        'Patunay ng depositong binayaran ninyo (tsekeng na-encash, resibo, rekord sa bangko, o bahagi ng kontrata)',
        'Sarili ninyong mga litrato o video ng bahay noong lumipat at umalis kayo',
        'Patunay ng araw na umalis kayo (pagbabalik ng susi, mga mensahe, o resibo ng paglipat)',
        'Patunay na ibinigay ninyo sa landlord ang bago ninyong mailing address',
        'Anumang detalyadong listahan ng mga singil, resibo, bahagyang refund, at mga sobre o postmark na nagpapakita kung kailan ito ipinadala',
        'Mga litrato mula sa landlord: para sa mga pag-upang nagsimula noong o pagkatapos ng Hulyo 1, 2025, mga litrato noong paglipat; simula Abril 1, 2025, mga litrato bago at pagkatapos ng anumang pagkukumpuni o paglilinis na ibinawas sa deposito (Civil Code § 1950.5(g), (h)(2)(D))',
        'Mga kopya ng bawat sulat o mensaheng ipinadala ninyo sa landlord, kasama ang mga petsa',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Para kay: {{landlordName}}',
        'Paksa: Deposito para sa {{unitAddress}}',
        '',
        'Mahal na {{landlordName}},',
        '',
        'Umalis po ako sa {{unitAddress}} at ibinalik ang mga susi noong {{moveOutDate}}. Nagbayad po ako ng deposito na {{depositAmount}}. Ang halagang naibalik na po sa akin sa ngayon ay {{returnedAmount}}.',
        '',
        'Sa ilalim ng California Civil Code section 1950.5(h), pakipadala po ang update tungkol sa aking deposito. Pakisama po ang anumang bawas, anumang natitirang balanse, at ang petsa at paraan ng anumang refund o detalyadong listahan na naipadala na ninyo.',
        '',
        'Pakipadala rin po ang detalyadong listahan kasama ang anumang kinakailangang sumusuportang dokumento at mga litrato. Makipag-ugnayan din po sana kayo sa akin upang kumpirmahin kung paano ninyo ipapadala ang refund. Ang kasalukuyan kong mailing address ay:',
        '',
        '{{forwardingAddress}}',
        '',
        'Lubos ko pong pahahalagahan ang tugon sa loob ng 14 na araw mula sa petsa ng sulat na ito. Kung hindi po ako makatanggap ng sagot, maaari po akong magsampa ng habol sa Small Claims Court.',
        '',
        'Taos-puso,',
        '{{tenantName}}',
      ].join('\n'),
    },
    vi: {
      reviewedBy: 'ai-only',
      title: 'Chủ nhà giữ tiền đặt cọc của tôi',
      shortDescription:
        'Quý vị đã dọn ra nhưng chủ nhà vẫn chưa hoàn lại tiền đặt cọc hay gửi bảng kê các khoản khấu trừ.',
      summary:
        'Quý vị có thể viết thư yêu cầu hoàn lại tiền đặt cọc nếu đã quá 21 ngày kể từ khi dọn ra. Tại California, trong vòng 21 ngày theo lịch sau khi quý vị dọn ra, chủ nhà phải gửi bảng kê chi tiết các khoản khấu trừ (itemized statement) và hoàn trả số tiền đặt cọc còn lại theo phương thức được phép. Chủ nhà có thể gửi séc bằng thư hạng nhất đã trả trước bưu phí trong thời hạn 21 ngày đó, nên việc nhận được sau ngày thứ 21 tự nó không chứng minh là trễ hạn. Các quy định về thanh toán điện tử và trường hợp nhiều người thuê nhà cũng có thể ảnh hưởng đến cách hoàn tiền. Các khoản khấu trừ bị giới hạn: chủ nhà có thể trừ tiền thuê nhà còn thiếu, hư hại vượt quá mức hao mòn tự nhiên và chi phí dọn dẹp cần thiết—không bao giờ được trừ hao mòn tự nhiên. Nếu tổng chi phí sửa chữa và dọn dẹp vượt quá $125, thông thường chủ nhà phải gửi kèm biên lai hoặc chứng từ khác và các ảnh chụp theo quy định cùng với bảng kê. Giấy từ bỏ quyền hợp lệ, hoặc bảng ước tính thiện chí khi công việc hay chứng từ chưa hoàn tất, có thể ảnh hưởng đến giấy tờ phải gửi lúc đầu. Nếu sau khi viết thư cho chủ nhà mà vẫn chưa nhận được tiền đặt cọc, quý vị có thể nộp đơn kiện tại Tòa án Khiếu nại Nhỏ (Small Claims Court). Nếu tòa án xác định chủ nhà giữ tiền đặt cọc một cách thiếu thiện chí (bad faith), tòa có thể buộc bồi thường tối đa gấp đôi số tiền đặt cọc ngoài thiệt hại thực tế.',
      keywords: [
        'tiền đặt cọc',
        'tiền cọc',
        'hoàn tiền cọc',
        'dọn ra',
        'trả nhà',
        'bảng kê chi tiết',
        'khấu trừ',
        'giữ tiền cọc',
        'không trả tiền cọc',
        '21 ngày',
        'tòa án khiếu nại nhỏ',
        'small claims',
      ],
      eligibility: [
        'Quý vị đã đóng tiền đặt cọc cho một chỗ ở thuê tại California.',
        'Quý vị đã dọn ra.',
        'Đã quá 21 ngày theo lịch kể từ khi quý vị dọn ra và quý vị chưa nhận được tiền đặt cọc hay bảng kê chi tiết các khoản khấu trừ.',
      ],
      exceptions: [
        'Nếu mới qua 21 ngày theo lịch hoặc ít hơn kể từ khi quý vị dọn ra, chủ nhà vẫn có thể đang trong thời hạn gửi trả.',
        'Chủ nhà có thể khấu trừ tiền thuê nhà còn thiếu, hư hại vượt quá hao mòn tự nhiên và chi phí dọn dẹp cần thiết để căn nhà sạch như lúc quý vị mới dọn vào, miễn là họ liệt kê rõ từng khoản.',
        'Chủ nhà không phải gửi biên lai hay ảnh ngay từ đầu nếu tổng chi phí sửa chữa và dọn dẹp từ $125 trở xuống, hoặc nếu quý vị đã ký giấy từ bỏ quyền được phép. Dù vậy, quý vị vẫn có thể yêu cầu những giấy tờ đó trong vòng 14 ngày theo lịch sau khi nhận bảng kê. Nếu chủ nhà gửi bảng ước tính thiện chí được phép vì việc sửa chữa chưa xong hoặc hóa đơn chưa có sẵn, họ phải gửi tiếp chứng từ chính thức trong vòng 14 ngày theo lịch sau khi hoàn tất công việc hoặc nhận được hóa đơn.',
      ],
      questions: {
        tenantName: { label: 'Họ và tên đầy đủ của quý vị' },
        landlordName: { label: 'Tên chủ nhà hoặc người quản lý bất động sản' },
        unitAddress: { label: 'Địa chỉ căn hộ quý vị đã thuê' },
        inCalifornia: { label: 'Chỗ ở thuê đó có nằm ở California không?' },
        moveOutDate: {
          label: 'Ngày quý vị dọn ra và trả chìa khóa',
          helpText:
            'Luật tính từ ngày quý vị dọn khỏi nhà, không phải ngày hết hạn hợp đồng. Nếu ngày dọn ra và ngày trả chìa khóa khác nhau, hãy hỏi chuyên viên tư vấn cho người thuê nhà xem ngày nào được áp dụng.',
        },
        depositAmount: {
          label: 'Số tiền đặt cọc',
          helpText:
            'Tổng số tiền đặt cọc quý vị đã đóng khi dọn vào, tính bằng đô la.',
        },
        receivedSoFar: {
          label: 'Từ khi dọn ra, quý vị đã nhận được gì từ chủ nhà?',
          options: {
            nothing: 'Không có gì — không tiền hoàn lại và không bảng kê',
            'partial-no-statement':
              'Một phần tiền đặt cọc, nhưng không có bảng kê các khoản khấu trừ',
            'itemized-statement':
              'Bảng kê các khoản khấu trừ (có hoặc không kèm tiền hoàn lại)',
            'full-refund': 'Toàn bộ tiền đặt cọc của tôi',
          },
        },
        returnedAmount: {
          label:
            'Số tiền đặt cọc đã được hoàn lại cho đến nay, tính bằng đô la',
        },
        forwardingAddress: {
          label: 'Địa chỉ nhận thư hiện tại của quý vị',
          helpText:
            'Nơi quý vị muốn chủ nhà gửi tiền đặt cọc hoặc bảng kê các khoản khấu trừ.',
        },
      },
      ruleExplanations: [
        'Hướng dẫn này chỉ áp dụng cho nhà thuê tại California.',
        'Quý vị cho biết đã nhận lại toàn bộ tiền đặt cọc nên không còn khoản nào cần yêu cầu thêm.',
        'Mới qua 21 ngày hoặc ít hơn kể từ khi quý vị dọn ra, nên chủ nhà có thể vẫn đang trong thời hạn luật định.',
        'Mới qua 21 ngày hoặc ít hơn kể từ khi quý vị dọn ra, nên chủ nhà có thể vẫn đang trong thời hạn luật định.',
        'Đã quá 21 ngày kể từ khi quý vị dọn ra và quý vị chưa nhận được tiền đặt cọc hay bảng kê chi tiết. Hãy hỏi chủ nhà xem họ đã gửi chưa và gửi khi nào—nếu họ gửi qua bưu điện đúng hạn, việc thư đến sau ngày thứ 21 tự nó không chứng minh là họ trễ hạn.',
        'Đã quá 21 ngày và chủ nhà giữ lại một phần tiền đặt cọc của quý vị mà không gửi bảng kê chi tiết các khoản khấu trừ.',
        'Quý vị đã nhận được bảng kê các khoản khấu trừ. Hãy kiểm tra kỹ từng khoản—chủ nhà không được tính phí hao mòn tự nhiên. Để có kế hoạch và lá thư về các khoản đó, hãy dùng hướng dẫn “Chủ nhà trừ tiền đặt cọc của tôi vì hao mòn tự nhiên”.',
      ],
      ruleDeadlines: [
        undefined,
        undefined,
        'Hạn chót để hoàn lại tiền đặt cọc',
        'Hạn chót để hoàn lại tiền đặt cọc',
        'Hạn chót để hoàn lại tiền đặt cọc',
        'Hạn chót để hoàn lại tiền đặt cọc',
      ],
      actionSteps: [
        {
          title: 'Thu thập hồ sơ của quý vị',
          description:
            'Tập hợp hợp đồng thuê nhà, bằng chứng đã đóng tiền đặt cọc, ảnh chụp lúc dọn vào và dọn ra, cùng mọi tin nhắn với chủ nhà về việc dọn ra. Quý vị có thể chứng minh khoản đặt cọc bằng hợp đồng, biên lai, séc đã thanh toán hoặc bằng chứng đáng tin cậy khác.',
        },
        {
          title: 'Chờ hết thời hạn 21 ngày',
          description:
            'Nếu quý vị dọn ra chưa quá 21 ngày, chủ nhà có thể vẫn còn trong thời hạn. Chủ nhà có 21 ngày theo lịch sau khi quý vị dọn ra để gửi bảng kê các khoản khấu trừ và hoàn trả số tiền còn lại theo phương thức được phép. Nếu họ gửi séc qua thư hạng nhất đúng hạn, séc không nhất thiết phải đến tay quý vị vào ngày thứ 21. Nếu quý vị đã trả tiền thuê nhà hoặc tiền đặt cọc bằng hình thức điện tử, hãy cung cấp tài khoản ngân hàng bằng văn bản hoặc thỏa thuận bằng văn bản một cách hoàn tiền khác. Hãy cung cấp địa chỉ nhận thư hiện tại bằng văn bản; nếu không, thư từ sẽ được gửi đến địa chỉ cũ mà quý vị vừa dọn đi.',
        },
        {
          title: 'Gửi yêu cầu bằng văn bản',
          description:
            'Nếu quý vị dọn ra đã quá 21 ngày mà chưa nhận được bảng kê các khoản khấu trừ hoặc toàn bộ tiền hoàn lại, hãy hỏi chủ nhà xem họ đã gửi chưa, gửi vào ngày nào, và giữ lại phong bì cùng dấu bưu điện nếu nhận được. Gửi lá thư trong kế hoạch để yêu cầu phần tiền đặt cọc còn lại hoặc bảng kê chi tiết. Giữ lại một bản sao và ghi ngày gửi. Thời hạn phản hồi 14 ngày trong thư là đề nghị lịch sự, không phải hạn chót theo luật.',
        },
        {
          title: 'Kiểm tra từng khoản khấu trừ',
          description:
            'Nếu quý vị nhận được bảng kê các khoản khấu trừ, hãy đối chiếu từng khoản với ảnh chụp lúc dọn vào và dọn ra của quý vị. Chủ nhà không được tính phí hao mòn tự nhiên hoặc những hư hại đã có sẵn trước khi quý vị dọn vào. Hướng dẫn “Chủ nhà trừ tiền đặt cọc của tôi vì hao mòn tự nhiên” có lá thư quý vị có thể gửi.',
        },
        {
          title: 'Yêu cầu biên lai và ảnh chụp',
          description:
            'Nếu quý vị gửi yêu cầu trong vòng 14 ngày theo lịch sau khi nhận bảng kê, chủ nhà phải gửi bản sao các chứng từ bắt buộc cho việc sửa chữa và dọn dẹp. Điều này bao gồm hóa đơn, biên lai hoặc bản kê công việc và mức phí theo giờ nếu chủ nhà tự làm, cùng với ảnh chụp theo quy định. Chủ nhà phải gửi trong vòng 14 ngày theo lịch sau khi nhận được yêu cầu của quý vị. Các bảng ước tính thiện chí được phép có thời hạn bổ sung riêng.',
        },
        {
          title: 'Cân nhắc Tòa án Khiếu nại Nhỏ',
          description:
            'Nếu quý vị dọn ra đã quá 21 ngày và chủ nhà không phản hồi, quý vị có thể nộp đơn kiện tại Tòa án Khiếu nại Nhỏ. Cá nhân thường có thể kiện đòi tối đa $12,500 tại đây. Nếu tòa án xác định chủ nhà giữ tiền đặt cọc một cách thiếu thiện chí, tòa có thể buộc bồi thường tối đa gấp đôi tiền đặt cọc ngoài thiệt hại thực tế của quý vị.',
        },
      ],
      evidenceChecklist: [
        'Hợp đồng thuê nhà hoặc thỏa thuận thuê nhà của quý vị',
        'Bằng chứng đã đóng tiền đặt cọc (séc đã thanh toán, biên lai, sao kê ngân hàng hoặc điều khoản hợp đồng)',
        'Ảnh hoặc video do quý vị tự chụp/quay căn nhà lúc dọn vào và dọn ra',
        'Bằng chứng ngày quý vị dọn ra (việc trả chìa khóa, tin nhắn hoặc biên lai chuyển nhà)',
        'Bằng chứng quý vị đã cung cấp địa chỉ nhận thư mới cho chủ nhà',
        'Mọi bảng kê chi tiết, biên lai, khoản hoàn lại một phần và phong bì hoặc dấu bưu điện cho thấy ngày gửi',
        'Ảnh chụp của chủ nhà: đối với các hợp đồng thuê nhà bắt đầu từ ngày 1 tháng 7 năm 2025 trở đi, ảnh lúc dọn vào; từ ngày 1 tháng 4 năm 2025 trở đi, ảnh chụp trước và sau mọi việc sửa chữa hoặc dọn dẹp bị trừ vào tiền đặt cọc (Civil Code § 1950.5(g), (h)(2)(D))',
        'Bản sao mọi lá thư hoặc tin nhắn quý vị gửi cho chủ nhà, kèm theo ngày tháng',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Kính gửi: {{landlordName}}',
        'Về việc: Tiền đặt cọc cho căn hộ {{unitAddress}}',
        '',
        'Kính gửi {{landlordName}},',
        '',
        'Tôi đã dọn ra khỏi {{unitAddress}} và trả chìa khóa vào ngày {{moveOutDate}}. Tôi đã đóng khoản tiền đặt cọc là {{depositAmount}}. Số tiền tôi đã được hoàn lại cho đến nay là {{returnedAmount}}.',
        '',
        'Theo điều 1950.5(h) Bộ luật Dân sự California (California Civil Code section 1950.5(h)), xin vui lòng gửi cho tôi thông tin cập nhật về khoản tiền đặt cọc của tôi. Vui lòng nêu rõ mọi khoản khấu trừ, số dư còn lại, cùng ngày và phương thức của bất kỳ khoản hoàn tiền hoặc bảng kê chi tiết nào đã được gửi.',
        '',
        'Xin vui lòng gửi bảng kê chi tiết kèm theo các chứng từ hỗ trợ và ảnh chụp theo quy định. Xin cũng vui lòng liên hệ với tôi để xác nhận cách thức hoàn tiền. Địa chỉ nhận thư hiện tại của tôi là:',
        '',
        '{{forwardingAddress}}',
        '',
        'Tôi mong nhận được phản hồi trong vòng 14 ngày kể từ ngày ghi trên thư này. Nếu không nhận được hồi âm, tôi có thể nộp đơn khiếu nại tại Tòa án Khiếu nại Nhỏ.',
        '',
        'Trân trọng,',
        '{{tenantName}}',
      ].join('\n'),
    },
  },
  'deposit-interest-unpaid': {
    es: {
      reviewedBy: 'ai-only',
      featuredHook:
        'En San Francisco, su propietario le debe intereses cada año sobre un depósito de seguridad que haya retenido por un año o más.',
      title: 'Mi propietario nunca me pagó intereses sobre mi depósito',
      shortDescription:
        'En San Francisco, los propietarios deben pagar intereses anuales sobre los depósitos retenidos durante al menos un año.',
      summary:
        'Usted puede pedirle a su propietario por escrito un estado de cuentas y el pago de cualquier interés pendiente sobre su depósito de seguridad. En San Francisco, los propietarios deben pagar interés simple (interés solo sobre el depósito mismo) por cualquier depósito de seguridad que hayan retenido durante al menos un año. Deben pagarlo cada año en la fecha anual de vencimiento —por lo general, el aniversario de cuando recibieron el depósito, para depósitos recibidos después del 1 de septiembre de 1983—, ya sea mediante un pago directo o como crédito aplicado a su renta. Esto cubre casi todas las viviendas de renta de la ciudad, incluso las que no tienen control de rentas. La excepción son las viviendas donde una agencia del gobierno ayuda a pagar o subsidia su renta. La Junta de Rentas (Rent Board) fija la tasa de interés cada año a partir del 1 de marzo. Un propietario que solicite el reembolso autorizado de la tarifa de la Junta de Rentas puede descontar esa tarifa de su próximo pago de intereses. Una vez que su depósito se haya retenido durante al menos un año, cualquier interés acumulado sin pagar vence dentro de las dos semanas posteriores a su mudanza, aunque su propietario puede retener una parte para deducciones permitidas si el depósito solo no alcanza. Cualquier cláusula del contrato que renuncie a estos derechos es nula (no tiene validez). Las disputas sobre intereses del depósito generalmente van al Tribunal de Reclamos Menores (Small Claims Court), no a la Junta de Rentas.',
      keywords: [
        'intereses del depósito',
        'interés sobre el depósito',
        'intereses',
        'capítulo 49',
        'chapter 49',
        'interés anual',
        'crédito de renta',
        'depósito',
        'fianza',
        'junta de rentas',
        'rent board',
      ],
      eligibility: [
        'Renta una vivienda en San Francisco.',
        'Su propietario ha retenido su depósito de seguridad durante al menos un año.',
        'Su renta no recibe asistencia ni subsidio de una agencia del gobierno.',
      ],
      exceptions: [
        'Las viviendas donde una agencia del gobierno ayuda a pagar o subsidia su renta (como Section 8) no están cubiertas.',
        'No se deben intereses si su propietario ha retenido el depósito durante menos de un año.',
        'Si su propietario solicita el reembolso anual autorizado de la tarifa de la Junta de Rentas, puede descontarlo de su próximo pago de intereses. Usted puede pedir un desglose que muestre tanto la tarifa como los intereses pendientes.',
      ],
      questions: {
        tenantName: { label: 'Su nombre completo' },
        landlordName: {
          label: 'Nombre del propietario o administrador de la propiedad',
        },
        unitAddress: { label: 'Dirección de su unidad en San Francisco' },
        depositDate: {
          label: 'Fecha en que su propietario recibió su depósito de seguridad',
          helpText:
            'Por lo general, el día en que se mudó o firmó su contrato. Para depósitos recibidos después del 1 de septiembre de 1983, esta fecha suele fijar la fecha de pago anual. Los depósitos anteriores usan el 1 de septiembre.',
        },
        depositAmount: { label: 'Monto del depósito de seguridad' },
        inSanFrancisco: {
          label: '¿La vivienda rentada está en San Francisco?',
        },
        heldOneYear: {
          label:
            '¿Su propietario ha retenido su depósito durante al menos un año calendario completo?',
          helpText:
            'Cuente hasta la misma fecha del año siguiente, no un número fijo de días. Si se mudó antes de cumplir un año completo, responda que no.',
        },
        subsidized: {
          label:
            '¿Una agencia del gobierno ayuda a pagar o subsidia su renta (por ejemplo, Section 8)?',
        },
        interestReceived: {
          label:
            '¿Ha recibido intereses sobre su depósito (como pago o crédito de renta)?',
          options: {
            never: 'Nunca',
            'some-years': 'Algunos años, pero no todos',
            'every-year': 'Todos los años',
          },
        },
        tenancyStatus: {
          label: '¿Todavía vive allí?',
          options: {
            current: 'Sí, todavía vivo allí',
            'moved-out': 'No, ya me mudé',
          },
        },
      },
      ruleExplanations: [
        'Esta regla (S.F. Administrative Code Chapter 49) solo se aplica a viviendas de renta en San Francisco.',
        'Las reglas de San Francisco sobre intereses de depósitos no se aplican cuando una agencia del gobierno ayuda a pagar o subsidia su renta.',
        'Su propietario ha retenido su depósito durante menos de un año, así que todavía no se deben intereses.',
        'La fecha que indicó en que su propietario recibió su depósito es de hace menos de un año. Solo se deben intereses sobre depósitos retenidos durante al menos un año, así que todavía no se deben intereses.',
        'Usted indicó que ha recibido intereses todos los años. Aun así, puede pedir un desglose por escrito (un estado de cuentas) para verificar los montos.',
        'Su propietario ha retenido su depósito durante al menos un año, su renta no está subsidiada por el gobierno y usted no ha recibido intereses todos los años.',
      ],
      actionSteps: [
        {
          title: 'Busque los registros de su depósito',
          description:
            'Reúna su contrato de arrendamiento y comprobantes del monto del depósito y la fecha en que su propietario lo recibió. Revise sus recibos o registros de renta para ver si hubo pagos de intereses o créditos de renta.',
        },
        {
          title: 'Pida un desglose por escrito',
          description:
            'Si su propietario ha tenido su depósito por al menos un año, su renta no está subsidiada por el gobierno y usted no ha recibido intereses todos los años, envíe la carta de su plan para pedirle a su propietario un desglose por escrito (un estado de cuentas) de los intereses adeudados sobre su depósito y el pago de cualquier interés pendiente. La Junta de Rentas publica la tasa de cada año; la carta no indica un monto en dólares.',
        },
        {
          title: 'Si ya se mudó',
          description:
            'Si su propietario retuvo su depósito durante al menos un año, cualquier interés acumulado sin pagar —incluida una parte proporcional (prorrateada) por su último año parcial— debe pagarse dentro de las dos semanas posteriores a su mudanza. Su propietario puede retener una parte para deducciones permitidas si el depósito solo no alcanza.',
        },
        {
          title: 'Considere el Tribunal de Reclamos Menores',
          description:
            'Si su propietario no paga, las disputas sobre intereses del depósito generalmente se deciden en el Tribunal de Reclamos Menores. La Junta de Rentas no decide estas disputas.',
        },
      ],
      evidenceChecklist: [
        'Su contrato de arrendamiento que muestra el monto del depósito',
        'Comprobante de la fecha en que su propietario recibió su depósito',
        'Recibos de renta o registros bancarios que muestren cualquier pago de intereses o crédito de renta',
        'Copias de cualquier carta que envíe a su propietario, con las fechas',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Para: {{landlordName}}',
        'Asunto: Intereses sobre el depósito de seguridad de {{unitAddress}}',
        '',
        'Estimado/a {{landlordName}}:',
        '',
        'Pagué un depósito de seguridad de {{depositAmount}} por {{unitAddress}}, el cual usted recibió el {{depositDate}}.',
        '',
        'Le pido que revise mi depósito de acuerdo con la sección 49.2 del Código Administrativo de San Francisco (San Francisco Administrative Code section 49.2), incluida la regla de retención de un año y la excepción para rentas asistidas o subsidiadas por el gobierno. Si corresponde pagar intereses, por favor verifique los pagos o créditos de renta según las tasas anuales de la Junta de Rentas.',
        '',
        'Por favor envíeme un estado de cuentas por escrito que muestre los intereses adeudados por cada año en que ha retenido mi depósito, cualquier pago o crédito de renta ya aplicado y cualquier deducción realizada. También le pido que pague cualquier interés pendiente.',
        '',
        'Agradecería una respuesta dentro de los 14 días a partir de esta carta.',
        '',
        'Atentamente,',
        '{{tenantName}}',
      ].join('\n'),
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      featuredHook:
        '在三藩市，房東持有您的押金滿一年或以上，每年都要向您支付押金利息。',
      title: '房東從未支付我的押金利息',
      shortDescription: '三藩市房東必須為持有至少一年的押金每年支付利息。',
      summary:
        '您可以書面要求房東提供帳目明細並支付任何未付的押金利息。在三藩市，只要房東持有您的押金至少滿一年，就必須按單利（僅就押金本金計息）支付利息。房東必須在每年的到期日支付（如押金是在 1983 年 9 月 1 日之後收取，通常為收款週年日），方式為直接付款或從租金中抵扣。此規定幾乎涵蓋本市所有出租住所，包括不受租金管制的單位。唯一例外是租金獲得政府機構補助或資助的住所。租務委員會 (Rent Board) 每年會訂定新利率，並於 3 月 1 日生效。如果房東要求分攤法律允許的租務委員會年度費用，可以從下次支付的利息中扣除該費用。一旦押金持有滿一年，當您搬走時，任何尚未支付的累計利息都必須在您搬出後兩星期內支付；不過若押金本身不足以支付合法扣款，房東可保留部分利息。租約中任何放棄這些權利的條款均屬無效。有關押金利息的爭議通常由小額索償法庭 (Small Claims Court) 處理，而非租務委員會。',
      keywords: [
        '押金利息',
        '按金利息',
        '利息',
        '第49章',
        'chapter 49',
        '年度利息',
        '租金抵扣',
        '押金',
        '按金',
        '租務委員會',
      ],
      eligibility: [
        '您在三藩市租住住所。',
        '您的房東已持有您的押金至少滿一年。',
        '您的租金沒有獲得政府機構補助或資助。',
      ],
      exceptions: [
        '租金獲得政府機構補助或資助的住所（例如 Section 8 房屋補助）不適用此規定。',
        '如果房東持有押金未滿一年，則無須支付利息。',
        '如果房東要求分攤法律允許的租務委員會年度費用，可以從下次利息付款中扣除。您可以要求提供顯示該費用與未付利息的明細。',
      ],
      questions: {
        tenantName: { label: '您的全名' },
        landlordName: { label: '房東或物業管理人姓名' },
        unitAddress: { label: '您在三藩市的住所地址' },
        depositDate: {
          label: '房東收到您押金的日期',
          helpText:
            '通常是您入住或簽署租約的日期。對於 1983 年 9 月 1 日之後收取的押金，這通常決定每年的到期日。更早的押金則以 9 月 1 日為準。',
        },
        depositAmount: { label: '押金金額' },
        inSanFrancisco: { label: '該租住住所位於三藩市嗎？' },
        heldOneYear: {
          label: '房東持有您的押金是否已至少滿一個完整日曆年？',
          helpText:
            '請計算到下一年的同一日期，而不是固定天數。如果您未滿一年就搬走，請選「否」。',
        },
        subsidized: {
          label:
            '您的租金是否由政府機構協助支付或補助（例如 Section 8 房屋補助）？',
        },
        interestReceived: {
          label: '您是否收過押金利息（直接付款或抵扣租金）？',
          options: {
            never: '從未收到',
            'some-years': '有些年份收到，但不是每年',
            'every-year': '每年都有收到',
          },
        },
        tenancyStatus: {
          label: '您現在還住在那裡嗎？',
          options: {
            current: '是，我仍住在那裡',
            'moved-out': '否，我已經搬走了',
          },
        },
      },
      ruleExplanations: [
        '此規定（S.F. Administrative Code Chapter 49）僅適用於三藩市的出租住所。',
        '當租金由政府機構補助或資助時，三藩市押金利息規定並不適用。',
        '您的房東持有押金還不滿一年，因此目前尚未產生應付利息。',
        '您填寫的房東收到押金日期距今不足一年。押金須由房東持有滿一年才需支付利息，因此目前尚未產生應付利息。',
        '您表示每年都有收到利息。您仍可以要求一份書面明細帳目，以核對金額是否正確。',
        '您的房東已持有押金至少一年、您的租金未受政府補助，而且您並非每年都有收到利息。',
      ],
      actionSteps: [
        {
          title: '找出您的押金記錄',
          description:
            '找出您的租約，以及顯示押金金額與房東收款日期的證明。檢查您的租金記錄，確認是否曾有過利息付款或租金抵扣。',
        },
        {
          title: '要求書面明細帳目',
          description:
            '如果房東持有您的押金至少一年，您的租金沒有政府補助，而且您並非每年都收到利息，請寄出您計劃中的信，要求房東提供押金應付利息的書面明細帳目，並支付任何未付利息。租務委員會公布各年度利率；信中不會列出具體美元金額。',
        },
        {
          title: '如果您已經搬走',
          description:
            '如果房東持有您的押金至少滿一年，所有未付的累計利息（包括最後未滿一年期間按比例計算的部分）都應在您搬出後兩星期內支付。如果押金本身不足以支付合法扣款，房東可保留部分利息。',
        },
        {
          title: '考慮向小額索償法庭申索',
          description:
            '如果房東不支付，押金利息爭議通常由小額索償法庭裁決。租務委員會不處理這類爭議。',
        },
      ],
      evidenceChecklist: [
        '列明押金金額的租約',
        '房東收到押金日期的證明',
        '顯示任何利息付款或租金抵扣的租金收據或銀行記錄',
        '您寄給房東的任何信件副本（含日期）',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        '收件人：{{landlordName}}',
        '主旨：{{unitAddress}} 之押金利息',
        '',
        '敬啟者 {{landlordName}}：',
        '',
        '本人就 {{unitAddress}} 支付了 {{depositAmount}} 的押金，您於 {{depositDate}} 收訖。',
        '',
        '請根據三藩市行政法典第 49.2 條（San Francisco Administrative Code section 49.2），包括持有一年的規定以及政府補助或資助租金的例外情況，檢視本人的押金。如應支付利息，請按租務委員會的年度利率核對付款或租金抵扣。',
        '',
        '請寄給我一份書面明細帳目，列出您持有押金期間每年應付的利息、已支付或已抵扣租金的金額，以及任何已作出的扣款，並請支付任何未付的利息。',
        '',
        '懇請於本信發出後 14 天內回覆。',
        '',
        '此致',
        '{{tenantName}}',
      ].join('\n'),
    },
    fil: {
      reviewedBy: 'ai-only',
      featuredHook:
        'Sa San Francisco, may utang sa inyo ang landlord na interes sa deposito bawat taon kapag hawak nila ito nang isang taon o higit pa.',
      title:
        'Hindi kailanman nagbayad ng interes ang landlord ko sa deposito ko',
      shortDescription:
        'Kailangang magbayad ng taunang interes ang mga landlord sa San Francisco para sa mga depositong hawak nang hindi bababa sa isang taon.',
      summary:
        'Maaari kayong humiling nang nakasulat sa inyong landlord ng nakasulat na kwenta (accounting) at bayad para sa anumang hindi pa nabayarang interes sa inyong deposito (security deposit). Sa San Francisco, kailangang magbayad ng simpleng interes (interes sa mismong deposito) ang mga landlord para sa anumang deposito na hawak nila nang hindi bababa sa isang taon. Kailangan nila itong bayaran taon-taon sa taunang takdang petsa—karaniwang anibersaryo ng petsa kung kailan nila natanggap ang deposito para sa mga depositong natanggap pagkatapos ng Setyembre 1, 1983—bilang direktang bayad o bilang kredito sa inyong upa. Saklaw nito ang halos lahat ng inuupahang bahay sa lungsod, kabilang ang mga unit na walang rent control. Ang eksepsiyon ay ang pabahay kung saan tinutulungan o sinusustentuhan (subsidized) ng ahensiya ng gobyerno ang inyong upa. Itinatakda ng Rent Board ang antas ng interes bawat taon, simula Marso 1. Ang landlord na humihingi ng pinapayagang reimbursement ng bayarin sa Rent Board ay maaaring magbawas niyon sa inyong susunod na bayad sa interes. Kapag nahawakan na ang deposito nang hindi bababa sa isang taon, ang anumang hindi pa nabayarang naipong interes ay dapat bayaran sa loob ng dalawang linggo matapos kayong umalis, bagaman maaaring itabi ng landlord ang bahagi nito para sa pinapayagang bawas kung hindi sapat ang deposito lamang. Walang bisa (void) ang anumang bahagi ng kontrata na nagsusuko sa mga karapatang ito. Ang mga pagtatalo tungkol sa interes ng deposito ay karaniwang dinidinig sa Small Claims Court, hindi sa Rent Board.',
      keywords: [
        'interes ng deposito',
        'interes sa security deposit',
        'interes',
        'chapter 49',
        'taunang interes',
        'kredito sa upa',
        'rent credit',
        'deposito',
        'rent board',
      ],
      eligibility: [
        'Nangungupahan kayo sa isang bahay sa San Francisco.',
        'Hawak na ng inyong landlord ang inyong deposito nang hindi bababa sa isang taon.',
        'Hindi tinutulungan o sinusustentuhan ng ahensiya ng gobyerno ang inyong upa.',
      ],
      exceptions: [
        'Hindi saklaw ang mga bahay kung saan tinutulungan o sinusustentuhan ng ahensiya ng gobyerno ang upa (gaya ng Section 8).',
        'Walang utang na interes kung wala pang isang taong hawak ng landlord ang deposito.',
        'Kung humihingi ang landlord ng pinapayagang taunang reimbursement ng bayarin sa Rent Board, maaari nila itong ibawas sa inyong susunod na bayad sa interes. Maaari kayong humingi ng detalyadong kwenta na nagpapakita ng bayarin at ng hindi pa nabayarang interes.',
      ],
      questions: {
        tenantName: { label: 'Ang inyong buong pangalan' },
        landlordName: { label: 'Pangalan ng landlord o property manager' },
        unitAddress: { label: 'Address ng inyong unit sa San Francisco' },
        depositDate: {
          label: 'Petsa kung kailan natanggap ng landlord ang inyong deposito',
          helpText:
            'Karaniwang ang araw na lumipat kayo o pumirma sa kontrata. Para sa mga depositong natanggap pagkatapos ng Setyembre 1, 1983, ito ang karaniwang nagtatakda ng taunang takdang petsa. Setyembre 1 ang ginagamit para sa mas naunang deposito.',
        },
        depositAmount: { label: 'Halaga ng deposito' },
        inSanFrancisco: {
          label: 'Nasa San Francisco ba ang inuupahang bahay?',
        },
        heldOneYear: {
          label:
            'Hawak na ba ng landlord ang inyong deposito nang hindi bababa sa isang buong taon sa kalendaryo?',
          helpText:
            'Magbilang hanggang sa parehong petsa sa susunod na taon, hindi sa takdang bilang ng araw. Kung umalis kayo bago makumpleto ang isang buong taon, sumagot ng hindi.',
        },
        subsidized: {
          label:
            'Tumutulong ba o nagbibigay ng subsidiya ang isang ahensiya ng gobyerno sa inyong upa (halimbawa, Section 8)?',
        },
        interestReceived: {
          label:
            'Nakatanggap na ba kayo ng interes sa deposito (bilang bayad o kredito sa upa)?',
          options: {
            never: 'Hindi pa kailanman',
            'some-years': 'Ilang taon lang, hindi bawat taon',
            'every-year': 'Bawat taon',
          },
        },
        tenancyStatus: {
          label: 'Nakatira pa ba kayo roon?',
          options: {
            current: 'Oo, nakatira pa ako roon',
            'moved-out': 'Hindi na, umalis na ako',
          },
        },
      },
      ruleExplanations: [
        'Ang tuntuning ito (S.F. Administrative Code Chapter 49) ay naaangkop lamang sa mga inuupahan sa San Francisco.',
        'Hindi naaangkop ang mga tuntunin ng San Francisco sa interes ng deposito kapag tinutulungan o sinusustentuhan ng ahensiya ng gobyerno ang inyong upa.',
        'Wala pang isang taong hawak ng landlord ang inyong deposito, kaya wala pang interes na dapat bayaran.',
        'Wala pang isang taon mula sa petsang ibinigay ninyo kung kailan natanggap ng landlord ang inyong deposito. May interes lamang na dapat bayaran sa mga depositong hawak nang hindi bababa sa isang taon, kaya wala pang interes na dapat bayaran.',
        'Sinabi ninyong nakakatanggap kayo ng interes bawat taon. Maaari pa rin kayong humingi ng nakasulat na kwenta (accounting) upang suriin ang mga halaga.',
        'Hawak na ng landlord ang inyong deposito nang hindi bababa sa isang taon, hindi sinusustentuhan ng gobyerno ang inyong upa, at hindi kayo nakakatanggap ng interes bawat taon.',
      ],
      actionSteps: [
        {
          title: 'Hanapin ang mga rekord ng inyong deposito',
          description:
            'Ipunin ang inyong kontrata ng upa at patunay kung magkano ang deposito at kung kailan ito natanggap ng landlord. Suriin ang inyong mga rekord ng upa para sa anumang bayad sa interes o kredito sa upa.',
        },
        {
          title: 'Humingi ng nakasulat na kwenta',
          description:
            'Kung hawak ng inyong landlord ang inyong deposito nang hindi bababa sa isang taon, hindi subsidized ng gobyerno ang inyong upa, at hindi kayo nakatanggap ng interes taon-taon, ipadala ang sulat sa inyong plano upang humiling sa inyong landlord ng nakasulat na kwenta (accounting) ng interes na dapat ibayad sa deposito at bayad para sa anumang hindi pa nabayarang interes. Inilalathala ng Rent Board ang antas ng interes para sa bawat taon; walang nakalagay na halaga sa dolyar sa sulat.',
        },
        {
          title: 'Kung umalis na kayo',
          description:
            'Kung nahawakan ng landlord ang inyong deposito nang hindi bababa sa isang taon, ang anumang hindi pa nabayarang naipong interes—kasama ang katumbas na bahagi (pro-rated) para sa huling bahagi ng taon—ay dapat bayaran sa loob ng dalawang linggo matapos kayong umalis. Maaaring itabi ng landlord ang bahagi nito para sa mga pinapayagang bawas kung hindi sapat ang deposito lamang.',
        },
        {
          title: 'Pag-isipan ang Small Claims Court',
          description:
            'Kung hindi magbayad ang landlord, ang mga pagtatalo sa interes ng deposito ay karaniwang dinidinig sa Small Claims Court. Hindi nagpapasya ang Rent Board sa ganitong mga pagtatalo.',
        },
      ],
      evidenceChecklist: [
        'Ang inyong kontrata ng upa na nagpapakita ng halaga ng deposito',
        'Patunay ng petsa kung kailan natanggap ng landlord ang inyong deposito',
        'Mga resibo ng upa o rekord sa bangko na nagpapakita ng anumang bayad sa interes o kredito sa upa',
        'Mga kopya ng anumang sulat na ipinadala ninyo sa landlord, kasama ang mga petsa',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Para kay: {{landlordName}}',
        'Paksa: Interes sa deposito para sa {{unitAddress}}',
        '',
        'Mahal na {{landlordName}},',
        '',
        'Nagbayad po ako ng deposito na {{depositAmount}} para sa {{unitAddress}}, na natanggap ninyo noong {{depositDate}}.',
        '',
        'Pakisuri po ang aking deposito sa ilalim ng San Francisco Administrative Code section 49.2, kasama ang tuntunin sa isang taong paghawak at ang eksepsiyon para sa upa na tinutulungan o sinusustentuhan ng gobyerno. Kung may dapat bayarang interes, pakisuri po ang mga bayad o kredito sa upa batay sa taunang antas ng Rent Board.',
        '',
        'Pakipadala po sa akin ang nakasulat na kwenta (accounting) na nagpapakita ng interes na nararapat para sa bawat taong hawak ninyo ang deposito ko, anumang bayad o kredito sa upa na naibigay na, at anumang bawas na ginawa. Pakibayaran din po ang anumang hindi pa nabayarang interes.',
        '',
        'Lubos ko pong pahahalagahan ang tugon sa loob ng 14 na araw mula sa petsa ng sulat na ito.',
        '',
        'Taos-puso,',
        '{{tenantName}}',
      ].join('\n'),
    },
    vi: {
      reviewedBy: 'ai-only',
      featuredHook:
        'Ở San Francisco, chủ nhà phải trả tiền lãi đặt cọc cho quý vị mỗi năm nếu họ đã giữ tiền đặt cọc từ một năm trở lên.',
      title: 'Chủ nhà chưa bao giờ trả tiền lãi trên tiền đặt cọc của tôi',
      shortDescription:
        'Chủ nhà tại San Francisco phải trả tiền lãi hằng năm cho tiền đặt cọc đã giữ từ một năm trở lên.',
      summary:
        'Quý vị có thể gửi văn bản yêu cầu chủ nhà sao kê chi tiết và thanh toán mọi khoản tiền lãi chưa trả trên tiền đặt cọc. Tại San Francisco, chủ nhà phải trả lãi đơn (tiền lãi tính trên chính khoản tiền đặt cọc) cho mọi khoản tiền đặt cọc mà họ giữ ít nhất một năm. Họ phải trả mỗi năm vào ngày đến hạn hằng năm—thường là ngày kỷ niệm ngày nhận tiền đặt cọc đối với các khoản tiền đặt cọc nhận sau ngày 1 tháng 9 năm 1983—bằng cách trả trực tiếp hoặc khấu trừ vào tiền thuê nhà. Quy định này áp dụng cho hầu hết các căn hộ cho thuê trong thành phố, kể cả những căn không thuộc diện kiểm soát tiền thuê nhà. Ngoại lệ là nhà ở có tiền thuê được cơ quan chính phủ hỗ trợ hoặc trợ cấp. Ủy ban Thuê nhà (Rent Board) ấn định mức lãi suất mỗi năm, có hiệu lực từ ngày 1 tháng 3. Chủ nhà yêu cầu khoản hoàn trả lệ phí Ủy ban Thuê nhà được phép có thể trừ khoản phí đó vào lần trả lãi tiếp theo. Khi tiền đặt cọc đã được giữ ít nhất một năm, mọi tiền lãi phát sinh chưa trả phải được thanh toán trong vòng hai tuần sau khi quý vị dọn ra, mặc dù chủ nhà có thể giữ lại một phần cho các khoản khấu trừ được phép nếu chỉ riêng tiền đặt cọc không đủ. Mọi điều khoản trong hợp đồng từ bỏ các quyền này đều vô hiệu. Tranh chấp về tiền lãi đặt cọc thường do Tòa án Khiếu nại Nhỏ (Small Claims Court) giải quyết, không phải Ủy ban Thuê nhà.',
      keywords: [
        'tiền lãi đặt cọc',
        'lãi tiền cọc',
        'tiền lãi',
        'chương 49',
        'chapter 49',
        'lãi hằng năm',
        'khấu trừ tiền thuê',
        'tiền đặt cọc',
        'ủy ban thuê nhà',
        'rent board',
      ],
      eligibility: [
        'Quý vị thuê nhà tại San Francisco.',
        'Chủ nhà đã giữ tiền đặt cọc của quý vị ít nhất một năm.',
        'Tiền thuê nhà của quý vị không được cơ quan chính phủ hỗ trợ hoặc trợ cấp.',
      ],
      exceptions: [
        'Những chỗ ở có tiền thuê được cơ quan chính phủ hỗ trợ hoặc trợ cấp (như Section 8) không thuộc diện áp dụng.',
        'Không có tiền lãi phải trả nếu chủ nhà giữ tiền đặt cọc chưa đủ một năm.',
        'Nếu chủ nhà yêu cầu khoản hoàn trả lệ phí Ủy ban Thuê nhà hằng năm được phép, họ có thể trừ vào lần trả lãi tiếp theo. Quý vị có thể yêu cầu bảng tính chi tiết ghi rõ cả khoản phí lẫn số tiền lãi chưa trả.',
      ],
      questions: {
        tenantName: { label: 'Họ và tên đầy đủ của quý vị' },
        landlordName: { label: 'Tên chủ nhà hoặc người quản lý bất động sản' },
        unitAddress: { label: 'Địa chỉ căn hộ của quý vị tại San Francisco' },
        depositDate: {
          label: 'Ngày chủ nhà nhận tiền đặt cọc của quý vị',
          helpText:
            'Thường là ngày quý vị dọn vào hoặc ký hợp đồng thuê nhà. Đối với tiền đặt cọc nhận sau ngày 1 tháng 9 năm 1983, ngày này thường xác định ngày đến hạn hằng năm. Các khoản tiền đặt cọc trước đó áp dụng ngày 1 tháng 9.',
        },
        depositAmount: { label: 'Số tiền đặt cọc' },
        inSanFrancisco: {
          label: 'Chỗ ở thuê có nằm tại San Francisco không?',
        },
        heldOneYear: {
          label:
            'Chủ nhà đã giữ tiền đặt cọc của quý vị ít nhất trọn một năm theo lịch chưa?',
          helpText:
            'Tính đến cùng ngày đó của năm sau, không tính theo số ngày cố định. Nếu quý vị dọn ra trước khi đủ một năm trọn vẹn, hãy chọn Không.',
        },
        subsidized: {
          label:
            'Có cơ quan chính phủ nào giúp trả hoặc trợ cấp tiền thuê nhà của quý vị không (ví dụ: Section 8)?',
        },
        interestReceived: {
          label:
            'Quý vị đã nhận được tiền lãi đặt cọc (bằng tiền trực tiếp hoặc trừ vào tiền thuê) chưa?',
          options: {
            never: 'Chưa bao giờ',
            'some-years': 'Một vài năm, nhưng không phải năm nào cũng có',
            'every-year': 'Hằng năm',
          },
        },
        tenancyStatus: {
          label: 'Quý vị vẫn còn sống ở đó chứ?',
          options: {
            current: 'Có, tôi vẫn sống ở đó',
            'moved-out': 'Không, tôi đã dọn ra',
          },
        },
      },
      ruleExplanations: [
        'Quy định này (S.F. Administrative Code Chapter 49) chỉ áp dụng cho nhà cho thuê tại San Francisco.',
        'Quy định về tiền lãi đặt cọc của San Francisco không áp dụng khi tiền thuê nhà được cơ quan chính phủ hỗ trợ hoặc trợ cấp.',
        'Chủ nhà giữ tiền đặt cọc của quý vị chưa đủ một năm nên chưa đến hạn trả lãi.',
        'Ngày quý vị cho biết chủ nhà nhận tiền đặt cọc là chưa đầy một năm trước. Chỉ những khoản tiền đặt cọc được giữ ít nhất một năm mới phải trả lãi, nên chưa đến hạn trả lãi.',
        'Quý vị cho biết đã nhận tiền lãi hằng năm. Quý vị vẫn có thể yêu cầu bản sao kê chi tiết bằng văn bản để kiểm tra lại số tiền.',
        'Chủ nhà đã giữ tiền đặt cọc của quý vị ít nhất một năm, tiền thuê nhà không được chính phủ trợ cấp và quý vị chưa nhận được tiền lãi hằng năm.',
      ],
      actionSteps: [
        {
          title: 'Tìm lại hồ sơ tiền đặt cọc của quý vị',
          description:
            'Tập hợp hợp đồng thuê nhà và bằng chứng về số tiền đặt cọc cũng như ngày chủ nhà nhận tiền. Kiểm tra biên lai tiền thuê nhà để xem có khoản trả lãi hay khấu trừ tiền thuê nào không.',
        },
        {
          title: 'Yêu cầu bản sao kê chi tiết bằng văn bản',
          description:
            'Nếu chủ nhà đã giữ tiền đặt cọc của quý vị ít nhất một năm, tiền thuê nhà của quý vị không được chính phủ trợ cấp và quý vị không nhận được tiền lãi mỗi năm, hãy gửi lá thư trong kế hoạch để yêu cầu chủ nhà cung cấp bản sao kê chi tiết bằng văn bản về tiền lãi phải trả trên tiền đặt cọc và thanh toán mọi khoản lãi chưa trả. Ủy ban Thuê nhà công bố lãi suất của từng năm; lá thư không ghi một số tiền đô la cụ thể.',
        },
        {
          title: 'Nếu quý vị đã dọn ra',
          description:
            'Nếu chủ nhà đã giữ tiền đặt cọc ít nhất một năm, mọi khoản tiền lãi chưa trả—bao gồm khoản tính theo tỷ lệ (pro-rated) cho phần năm cuối chưa trọn vẹn—phải được trả trong vòng hai tuần sau khi quý vị dọn ra. Chủ nhà có thể giữ lại một phần cho các khoản khấu trừ được phép nếu chỉ riêng tiền đặt cọc không đủ.',
        },
        {
          title: 'Cân nhắc Tòa án Khiếu nại Nhỏ',
          description:
            'Nếu chủ nhà không thanh toán, tranh chấp về tiền lãi đặt cọc thường do Tòa án Khiếu nại Nhỏ quyết định. Ủy ban Thuê nhà không giải quyết các tranh chấp này.',
        },
      ],
      evidenceChecklist: [
        'Hợp đồng thuê nhà ghi rõ số tiền đặt cọc',
        'Bằng chứng ngày chủ nhà nhận tiền đặt cọc của quý vị',
        'Biên lai tiền thuê nhà hoặc sao kê ngân hàng cho thấy mọi khoản trả lãi hoặc khấu trừ vào tiền thuê',
        'Bản sao mọi lá thư quý vị gửi cho chủ nhà, kèm theo ngày tháng',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Kính gửi: {{landlordName}}',
        'Về việc: Tiền lãi trên tiền đặt cọc cho căn hộ {{unitAddress}}',
        '',
        'Kính gửi {{landlordName}},',
        '',
        'Tôi đã đóng khoản tiền đặt cọc {{depositAmount}} cho căn hộ {{unitAddress}}, được quý vị nhận vào ngày {{depositDate}}.',
        '',
        'Xin vui lòng xem xét khoản tiền đặt cọc của tôi theo điều 49.2 Bộ luật Hành chính San Francisco (San Francisco Administrative Code section 49.2), bao gồm quy định giữ tiền đặt cọc một năm và ngoại lệ đối với tiền thuê được chính phủ hỗ trợ hoặc trợ cấp. Nếu có tiền lãi phải trả, xin vui lòng đối chiếu các khoản thanh toán hoặc khấu trừ tiền thuê với mức lãi suất hằng năm của Ủy ban Thuê nhà.',
        '',
        'Xin vui lòng gửi cho tôi bản sao kê bằng văn bản nêu rõ tiền lãi phải trả cho từng năm quý vị giữ tiền đặt cọc của tôi, mọi khoản thanh toán hoặc khấu trừ vào tiền thuê đã áp dụng và bất kỳ khoản khấu trừ nào đã thực hiện. Xin cũng vui lòng thanh toán số tiền lãi chưa trả.',
        '',
        'Tôi mong nhận được phản hồi trong vòng 14 ngày kể từ ngày ghi trên thư này.',
        '',
        'Trân trọng,',
        '{{tenantName}}',
      ].join('\n'),
    },
  },
  'deposit-nonrefundable': {
    es: {
      reviewedBy: 'ai-only',
      title: 'Mi contrato dice que parte de mi depósito es “no reembolsable”',
      shortDescription:
        'En California, un contrato no puede llamar “no reembolsable” a ningún depósito de seguridad, sin importar cómo le llame al cargo.',
      summary:
        'Aun si su contrato dice que un depósito o cargo es “no reembolsable”, usted puede esperar una lista de cargos y cualquier saldo sobrante al mudarse. En California, un contrato de arrendamiento o acuerdo de renta no puede etiquetar ninguna parte de un depósito de seguridad como “no reembolsable”. Un depósito de seguridad incluye cualquier pago, tarifa o cargo cobrado al inicio del arrendamiento para cubrir cosas como renta sin pagar, daños o limpieza, incluso si su propietario le llama “cargo de limpieza”, “depósito por mascota” o “cargo de entrada (move-in fee)”. Después de que usted se mude, su propietario solo puede quedarse con ese dinero por motivos permitidos por la ley y debe entregarle una lista de cargos (un estado detallado).',
      keywords: [
        'no reembolsable',
        'nonrefundable',
        'cargo de limpieza',
        'depósito por mascota',
        'pet deposit',
        'cargo de entrada',
        'cargo de mudanza',
        'move-in fee',
        'depósito',
        'fianza',
      ],
      eligibility: [
        'Renta una vivienda en California y pagó un depósito o cargo cuando comenzó su arrendamiento.',
      ],
      exceptions: [
        'Su propietario todavía puede quedarse con los montos razonablemente necesarios para renta sin pagar, daños más allá del desgaste normal o limpieza, siempre que detalle cada cargo (un estado detallado).',
      ],
      actionSteps: [
        {
          title: 'Sepa que una cláusula de “no reembolsable” no aplica',
          description:
            'Un contrato no puede hacer que ningún depósito de seguridad sea no reembolsable. Esto incluye los pagos iniciales que funcionan como depósito de seguridad, como cargos de limpieza, depósitos por mascota o cargos de entrada.',
        },
        {
          title: 'Espere una lista de cargos cuando se mude',
          description:
            'Su propietario tiene 21 días calendario después de su mudanza para devolverle cualquier dinero restante por un método permitido y enviarle una lista de cargos (un estado detallado). Si envía un cheque por correo de primera clase a tiempo, no tiene que llegar para el día 21.',
        },
        {
          title:
            'Si su propietario se quedó con el cargo después de que usted se mudó',
          description:
            'Si aparece en su lista de cargos, puede cuestionarlo. La guía “Mi propietario descontó dinero de mi depósito por desgaste normal” tiene una carta que puede enviar. Si no recibió ninguna lista, use la guía “Mi propietario se quedó con mi depósito de seguridad”.',
        },
      ],
      evidenceChecklist: [
        'Su contrato de arrendamiento que muestra la cláusula de “no reembolsable”',
        'Recibos de cada depósito y cargo que pagó al mudarse',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '我的租約寫明部分押金「不可退還」',
      shortDescription:
        '在加州，無論這筆費用叫什麼名稱，租約都不能將任何押金標示為「不可退還」。',
      summary:
        '即使您的租約寫明某筆押金或費用「不可退還」，您在搬出時仍有權收到扣款清單和任何剩餘退款。在加州，租約或租賃協議不能將押金的任何部分標示為「不可退還」。押金包括租約開始時為支付未付租金、損壞或清潔等項目而收取的任何款項、費用或收費——即使房東稱之為「清潔費」、「寵物押金」或「入住費」。在您搬出後，房東只能基於法律允許的理由扣留這筆款項，而且必須給您一份扣款清單（費用明細表）。',
      keywords: [
        '不可退還',
        '不退還',
        '清潔費',
        '寵物押金',
        '寵物按金',
        '入住費',
        '押金',
        '按金',
      ],
      eligibility: ['您在加州租住住所，並在租約開始時支付了押金或相關費用。'],
      exceptions: [
        '只要逐項列明每筆收費（費用明細表），房東仍可扣除為支付未付租金、超出正常損耗的損壞或清潔所需的合理金額。',
      ],
      actionSteps: [
        {
          title: '了解「不可退還」條款不具效力',
          description:
            '租約不能將任何押金定為不可退還。這包括入住時收取、實際性質屬於押金的預付費用，例如清潔費、寵物押金或入住費。',
        },
        {
          title: '搬出時期待收到扣款清單',
          description:
            '房東在您搬出後有 21 個日曆日，須以法定許可的方式退還任何餘款，並寄給您一份扣款清單（費用明細表）。如果房東按時以一等郵件寄出支票，不必在第 21 天前送達。',
        },
        {
          title: '如果您搬走後房東扣留了這筆費用',
          description:
            '如果這筆費用列在扣款清單上，您可以提出質疑。指南「房東因正常損耗從我的押金中扣款」有一封您可以寄出的信。如果您沒有收到清單，請使用指南「房東扣留了我的押金」。',
        },
      ],
      evidenceChecklist: [
        '載有「不可退還」條款的租約',
        '您入住時支付每筆押金與費用的收據',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title:
        'Sinasabi sa kontrata ko na “nonrefundable” ang bahagi ng deposito ko',
      shortDescription:
        'Sa California, hindi maaaring tawaging “nonrefundable” sa kontrata ang anumang deposito (security deposit), anuman ang itawag sa bayaring iyon.',
      summary:
        'Maaari pa rin kayong umasa ng listahan ng mga singil at anumang matitirang refund pag-alis ninyo, kahit sabihin sa kontrata na “nonrefundable” ang isang deposito o bayarin. Sa California, hindi maaaring lagyan ng tatak na “nonrefundable” sa kontrata ng upa (lease) o rental agreement ang anumang bahagi ng deposito (security deposit). Kasama sa deposito ang anumang bayad, fee, o singil na kinolekta sa simula ng inyong pangungupahan upang saklawin ang mga bagay tulad ng hindi nabayarang upa, pinsala, o paglilinis—kahit tawagin pa ito ng landlord na “cleaning fee,” “pet deposit,” o “move-in fee.” Pagkatapos ninyong umalis, maaari lamang itabi ng landlord ang perang iyon para sa mga dahilang pinapayagan ng batas, at dapat silang magbigay sa inyo ng detalyadong listahan (itemized statement).',
      keywords: [
        'nonrefundable',
        'hindi maibabalik',
        'cleaning fee',
        'pet deposit',
        'move-in fee',
        'deposito',
        'security deposit',
      ],
      eligibility: [
        'Nangungupahan kayo sa isang bahay sa California at nagbayad ng deposito o fee nang magsimula ang inyong pangungupahan.',
      ],
      exceptions: [
        'Maaari pa ring itabi ng inyong landlord ang makatuwirang halagang kailangan para sa hindi nabayarang upa, pinsalang higit sa normal na pagkasira o pagkaluma, o paglilinis, basta ilista nila ang bawat singil sa detalyadong listahan.',
      ],
      actionSteps: [
        {
          title: 'Alamin na walang bisa ang sugnay na “nonrefundable”',
          description:
            'Hindi maaaring gawing nonrefundable ng isang kontrata ang anumang deposito. Kasama rito ang mga paunang bayarin na nagsisilbing security, gaya ng cleaning fee, pet deposit, o move-in fee.',
        },
        {
          title: 'Umasa ng listahan ng mga singil pag-alis ninyo',
          description:
            'May 21 araw sa kalendaryo ang inyong landlord matapos kayong umalis upang ibalik ang anumang natitirang pera gamit ang pinapayagang paraan at padalhan kayo ng detalyadong listahan ng mga singil. Kung magpadala sila ng tseke sa first-class mail nang nasa oras, hindi ito kailangang dumating bago o sa ika-21 araw.',
        },
        {
          title: 'Kung kinuha ng landlord ang bayad pagkatapos ninyong umalis',
          description:
            'Kung nasa listahan ito ng mga singil, maaari ninyo itong kuwestiyunin. May sulat na maaari ninyong ipadala sa gabay na “Binawasan ng landlord ko ang deposito ko para sa normal na pagkasira o pagkaluma.” Kung wala kayong natanggap na listahan, gamitin ang gabay na “Hindi ibinalik ng landlord ko ang deposito ko.”',
        },
      ],
      evidenceChecklist: [
        'Ang inyong kontrata ng upa na nagpapakita ng tuntuning “nonrefundable”',
        'Mga resibo para sa bawat deposito at bayaring binayaran ninyo nang lumipat kayo',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title: 'Hợp đồng của tôi ghi một phần tiền đặt cọc là “không hoàn lại”',
      shortDescription:
        'Tại California, hợp đồng không được ghi bất kỳ khoản tiền đặt cọc nào là “không hoàn lại”, dù khoản phí đó được gọi bằng tên gì.',
      summary:
        'Quý vị vẫn có quyền nhận bảng kê các khoản khấu trừ và bất kỳ số tiền hoàn lại nào còn dư khi dọn ra, ngay cả khi hợp đồng ghi một khoản đặt cọc hay lệ phí là “không hoàn lại” (nonrefundable). Tại California, hợp đồng thuê nhà không được ghi bất kỳ phần nào của tiền đặt cọc là “không hoàn lại”. Tiền đặt cọc bao gồm mọi khoản thanh toán, lệ phí hoặc khoản thu khi bắt đầu thuê nhà để trang trải cho những việc như tiền thuê còn thiếu, hư hại hoặc dọn dẹp—ngay cả khi chủ nhà gọi đó là “phí dọn dẹp” (cleaning fee), “tiền đặt cọc thú cưng” (pet deposit) hay “phí dọn vào” (move-in fee). Sau khi quý vị dọn ra, chủ nhà chỉ được giữ số tiền đó vì những lý do pháp luật cho phép và phải đưa cho quý vị bảng kê chi tiết các khoản khấu trừ (itemized statement).',
      keywords: [
        'không hoàn lại',
        'nonrefundable',
        'phí dọn dẹp',
        'tiền cọc thú cưng',
        'phí dọn vào',
        'tiền đặt cọc',
        'tiền cọc',
      ],
      eligibility: [
        'Quý vị thuê nhà tại California và đã đóng một khoản đặt cọc hoặc lệ phí khi bắt đầu thuê.',
      ],
      exceptions: [
        'Chủ nhà vẫn có thể giữ lại các khoản tiền cần thiết hợp lý cho tiền thuê còn thiếu, hư hại vượt quá hao mòn tự nhiên hoặc việc dọn dẹp, miễn là họ liệt kê rõ từng khoản trong bảng kê chi tiết.',
      ],
      actionSteps: [
        {
          title:
            'Biết rằng điều khoản “không hoàn lại” không có giá trị áp dụng',
          description:
            'Hợp đồng không thể biến bất kỳ khoản tiền đặt cọc nào thành khoản không hoàn lại. Điều này bao gồm các khoản phí trả trước có tính chất như tiền đặt cọc, chẳng hạn phí dọn dẹp, tiền đặt cọc thú cưng hoặc phí dọn vào.',
        },
        {
          title: 'Chờ nhận bảng kê các khoản khấu trừ khi dọn ra',
          description:
            'Chủ nhà có 21 ngày theo lịch sau khi quý vị dọn ra để hoàn trả số tiền còn lại theo phương thức được phép và gửi bảng kê chi tiết các khoản khấu trừ. Nếu họ gửi séc qua thư hạng nhất đúng hạn, séc không nhất thiết phải đến tay quý vị vào ngày thứ 21.',
        },
        {
          title: 'Nếu chủ nhà giữ khoản phí đó sau khi quý vị dọn ra',
          description:
            'Nếu khoản đó nằm trong bảng kê các khoản khấu trừ, quý vị có thể chất vấn. Hướng dẫn “Chủ nhà trừ tiền đặt cọc của tôi vì hao mòn tự nhiên” có lá thư quý vị có thể gửi. Nếu không nhận được bảng kê nào, hãy dùng hướng dẫn “Chủ nhà giữ tiền đặt cọc của tôi”.',
        },
      ],
      evidenceChecklist: [
        'Hợp đồng thuê nhà của quý vị có điều khoản “không hoàn lại” (nonrefundable)',
        'Biên lai của mọi khoản tiền đặt cọc và lệ phí quý vị đã đóng khi dọn vào',
      ],
    },
  },
  'deposit-unfair-deductions': {
    es: {
      reviewedBy: 'ai-only',
      title:
        'Mi propietario descontó dinero de mi depósito por desgaste normal',
      shortDescription:
        'Su propietario no puede cobrarle a su depósito por desgaste normal ni por daños que ya existían antes de que usted se mudara.',
      summary:
        'Usted puede impugnar por escrito los cargos injustos, pedir recibos y fotos dentro de los 14 días calendario después de recibir el estado detallado y llevar su caso al Tribunal de Reclamos Menores (Small Claims Court) si hace falta. En California, su propietario solo puede usar su depósito de seguridad para renta sin pagar, daños más allá del desgaste normal, la limpieza necesaria para dejar la vivienda tan limpia como cuando usted se mudó y ciertos bienes personales cubiertos por su contrato. No puede cobrarle por desgaste normal, por daños que ya existían antes de que usted se mudara ni por limpieza profesional de alfombras u otra limpieza profesional, a menos que sea razonablemente necesaria para devolver la vivienda a su condición inicial, sin contar el desgaste normal. Su propietario debe detallar cada cargo (un estado detallado). Si un tribunal determina que su propietario retuvo su depósito de mala fe, puede otorgar hasta el doble del depósito además de los daños reales.',
      keywords: [
        'desgaste normal',
        'wear and tear',
        'deducciones',
        'descuentos',
        'limpieza de alfombra',
        'pintura',
        'cargo de limpieza',
        'descuentos del depósito',
        'daños',
      ],
      eligibility: [
        'Usted se mudó de una vivienda que rentó en California y recibió una lista de cargos (un estado detallado) descontados de su depósito.',
      ],
      exceptions: [
        'Su propietario puede cobrar por daños más allá del desgaste normal causados por usted o sus invitados, y por la limpieza necesaria para dejar la vivienda tan limpia como cuando usted se mudó.',
        'Su propietario no tiene que enviar recibos ni fotos al principio si los cargos por reparaciones y limpieza suman $125 o menos, o si usted firmó una renuncia permitida. Pedirlos por escrito dentro de los 14 días calendario posteriores a recibir el estado detallado restablece la obligación de su propietario de enviarlos. Si su propietario envía un presupuesto de buena fe permitido porque las reparaciones no han terminado o las facturas aún no están listas, debe enviar los documentos finales dentro de los 14 días calendario posteriores a terminar el trabajo o recibir las facturas.',
      ],
      questions: {
        tenantName: {
          label: 'Su nombre completo',
        },
        landlordName: {
          label: 'Nombre del propietario o administrador de la propiedad',
        },
        unitAddress: {
          label: 'Dirección de la unidad que rentó',
        },
        inCalifornia: {
          label: '¿La vivienda rentada está en California?',
        },
        statementReceived: {
          label:
            '¿Su propietario le envió la lista final de cargos descontados de su depósito (un estado detallado)?',
          helpText:
            'No cuenta la lista de una inspección hecha antes de que usted se mudara. Si no recibió ninguna lista, use la guía “Mi propietario se quedó con mi depósito de seguridad”.',
        },
        statementDate: {
          label: 'Fecha en que recibió esa lista',
          helpText:
            'Si llegó por correo, use el día en que llegó y guarde el sobre.',
        },
        disputedCharges: {
          label:
            '¿Con qué cargos no está de acuerdo, o de cuáles quiere comprobantes, y por qué?',
          helpText:
            'Indique el monto y su motivo para cada uno. Por ejemplo: $300 por limpieza de alfombra, la alfombra estaba limpia cuando me fui; $150 por pintura, desgaste normal después de cuatro años; $200 por un cargo de entrada (move-in fee) que mi contrato llamaba no reembolsable. Sepárelos con punto y coma; puede ordenar la lista en la carta. La carta se envía en inglés, así que escriba esto en inglés si puede.',
        },
        forwardingAddress: {
          label: 'Su dirección postal actual',
        },
      },
      ruleExplanations: [
        'Esta guía solo cubre viviendas rentadas en California.',
        'Este plan es para revisar una lista de cargos. Si su propietario se quedó con dinero sin enviarle una lista, use la guía “Mi propietario se quedó con mi depósito de seguridad”.',
        'Usted recibió una lista de cargos. Su propietario solo puede quedarse con montos razonablemente necesarios para renta sin pagar, daños más allá del desgaste normal, la limpieza necesaria y ciertos artículos que cubre su contrato. Usted puede cuestionar los cargos por escrito y pedir los documentos que los respaldan.',
        'Usted recibió la lista hace 14 días o menos. Si los pide dentro de los 14 días calendario después de recibirla, su propietario debe enviarle los documentos que indica la ley sobre los cargos de reparación y limpieza, dentro de los 14 días calendario después de recibir su solicitud, aunque esos cargos sumen $125 o menos o usted haya firmado una renuncia. Envíe su solicitud hoy si puede.',
        'Han pasado más de 14 días desde que recibió la lista, así que la regla de los 14 días para pedir documentos quizás no se aplique. Si los cargos de reparación y limpieza suman más de $125 y usted no firmó una renuncia, por lo general su propietario debía enviar documentos junto con la lista. Aun así, usted puede pedirlos.',
        'La fecha importa: si los pide dentro de los 14 días calendario después de recibir la lista, su propietario debe enviarle los documentos que indica la ley sobre los cargos de reparación y limpieza. Envíe su solicitud hoy si puede.',
      ],
      actionSteps: [
        {
          title:
            'Si recibió la lista hace 14 días o menos: pida recibos y fotos ahora',
          description:
            'Dentro de los 14 días calendario después de recibir la lista de cargos, escríbale a su propietario pidiendo los documentos y fotos requeridos de reparaciones y limpieza. La carta de su plan los pide. Entréguela en persona o envíela por correo electrónico, además de por correo postal, para que llegue dentro de los 14 días. Su propietario debe enviarlos dentro de los 14 días calendario después de recibir su solicitud. Si la lista da un presupuesto porque el trabajo no estaba terminado o faltaban las facturas, su propietario tiene 14 días calendario después de terminar el trabajo o recibir las facturas para enviar los documentos finales.',
        },
        {
          title:
            'Si no está seguro/a de cuándo recibió la lista: pida recibos y fotos ahora',
          description:
            'Es posible que todavía esté dentro de los 14 días calendario después de recibirla. Si los pide por escrito en ese plazo, su propietario debe enviarle los documentos y fotos requeridos de reparaciones y limpieza. La carta de su plan los pide. Entréguela en persona o envíela por correo electrónico, además de por correo postal.',
        },
        {
          title:
            'Si la lista llegó más de 21 días después de que se mudó: dígalo',
          description:
            'Su propietario debía enviarle la lista dentro de los 21 días calendario después de que usted se mudó. Una lista enviada por correo a tiempo puede llegar después del día 21. Si la suya llegó más tarde, guarde pruebas del día en que se mudó y del día en que llegó (como el sobre), y agregue ambas fechas a su carta. Pregúntele a un consejero de inquilinos qué significa para usted una lista tardía.',
        },
        {
          title: 'Revise cada cargo de la lista',
          description:
            'Marque cualquier cargo por desgaste normal (como rozaduras leves o alfombra desgastada por el uso diario) o por daños que ya estaban allí cuando usted se mudó. Su propietario no puede cobrarle por eso. Los cargos por trabajo de reparación y materiales deben ser un monto razonable para devolver la vivienda a su condición de entrada, sin contar el desgaste normal. Si hubo una inspección antes de mudarse, compare también con esa lista.',
        },
        {
          title: 'Si le cobraron por limpieza profesional: cuestione el cargo',
          description:
            'Su propietario solo puede cobrar por limpieza profesional de alfombras u otra limpieza profesional si es razonablemente necesaria para devolver la vivienda a su condición de entrada, sin contar el desgaste normal.',
        },
        {
          title:
            'Si le descontaron un pago inicial “no reembolsable”: cuestiónelo',
          description:
            'Un contrato no puede llamar “no reembolsable” a ninguna parte de un depósito de seguridad. Su propietario solo puede quedarse con ese dinero por las mismas razones que con el resto de su depósito.',
        },
        {
          title: 'Envíe su carta',
          description:
            'La carta de su plan enumera los cargos y le pide a su propietario que envíe los documentos y que devuelva o explique cada cargo. Guarde una copia y una prueba de la fecha en que la envió.',
        },
        {
          title: 'Considere el Tribunal de Reclamos Menores',
          description:
            'Si no llegan a un acuerdo, puede presentar un reclamo en el Tribunal de Reclamos Menores. Por lo general, las personas individuales pueden demandar allí por hasta $12,500. En el tribunal, su propietario tiene que demostrar que los montos con los que se quedó eran razonables. Si el tribunal determina que su propietario retuvo su depósito de mala fe, puede otorgar hasta el doble del depósito además de sus daños reales.',
        },
      ],
      evidenceChecklist: [
        'La lista de cargos (estado detallado) y cualquier cheque de reembolso',
        'Sus fotos o video de cuando se mudó y cuando salió',
        'Cualquier lista de verificación de entrada o informe de inspección',
        'Recibos y fotos que le envíe su propietario',
        'Copias de su reclamo por escrito, con las fechas',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Para: {{landlordName}}',
        'Asunto: Deducciones de mi depósito de seguridad de {{unitAddress}}',
        '',
        'Estimado/a {{landlordName}}:',
        '',
        'Recibí su estado detallado de mi depósito de seguridad de {{unitAddress}} el {{statementDate}}.',
        '',
        'Le escribo sobre estos cargos:',
        '',
        '{{disputedCharges}}',
        '',
        'Según entiendo, la sección 1950.5 del Código Civil de California (California Civil Code section 1950.5) permite que el propietario se quede solo con los montos razonablemente necesarios para los fines que enumera la subdivisión (b), y no permite cobrar por el desgaste normal ni por daños o defectos que existían antes de que comenzara mi arrendamiento.',
        '',
        'Si todavía no los ha enviado, por favor envíeme los documentos y las fotografías que describe la sección 1950.5(h)(2) para estos cargos.',
        '',
        'Por favor devuélvame cualquiera de estos montos que la sección no permita, o explíqueme por escrito por qué se permite cada cargo. Mi dirección postal actual es:',
        '',
        '{{forwardingAddress}}',
        '',
        'Agradecería una respuesta por escrito. Si no podemos resolver esto, podría presentar un reclamo en el Tribunal de Reclamos Menores.',
        '',
        'Atentamente,',
        '{{tenantName}}',
      ].join('\n'),
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '房東因正常損耗從我的押金中扣款',
      shortDescription:
        '房東不能因正常損耗或您入住前已存在的損壞而從押金中扣款。',
      summary:
        '您可以書面質疑不合理的收費、在收到費用明細表後的 14 個日曆日內要求提供收據和照片，必要時可向小額索償法庭 (Small Claims Court) 提出申索。在加州，房東只能將您的押金用於未付租金、超出正常損耗的損壞、為使住所恢復至您入住時清潔程度所需的清潔費，以及租約涵蓋的特定個人財物。房東不能就正常損耗、您入住前已存在的損壞向您收費，也不能收取專業地毯清潔或其他專業清潔費，除非為使住所恢復到入住時的狀態（不計正常損耗）而合理需要該等清潔。房東必須逐項列出每筆費用（費用明細表）。如果法庭裁定房東惡意扣留您的押金，除了實際損失外，法庭還可能判處最高兩倍押金的賠償。',
      keywords: [
        '正常損耗',
        '扣款',
        '地毯清潔',
        '油漆',
        '清潔費',
        '押金扣款',
        '按金扣款',
        '損壞',
      ],
      eligibility: [
        '您搬出了在加州租住的住所，並收到從押金中扣除費用的清單（費用明細表）。',
      ],
      exceptions: [
        '房東可以就您或您的訪客造成、超出正常損耗的損壞收費，也可以就為使住所恢復至入住時清潔程度所需的清潔收費。',
        '如果維修與清潔扣款合計不超過 $125，或您簽署了法律允許的放棄聲明，房東最初不必附上收據或照片。在收到費用明細表後的 14 個日曆日內提出書面要求，即可恢復房東提供這些文件的義務。如果房東因維修未完工或帳單尚未齊全而提供法律允許的善意估價，房東必須在完工或收到帳單後的 14 個日曆日內補發正式文件。',
      ],
      questions: {
        tenantName: {
          label: '您的全名',
        },
        landlordName: {
          label: '房東或物業管理人姓名',
        },
        unitAddress: {
          label: '您所租住所的地址',
        },
        inCalifornia: {
          label: '該租住住所位於加州嗎？',
        },
        statementReceived: {
          label: '房東有沒有給您從押金扣款的最終清單（費用明細表）？',
          helpText:
            '搬出前檢查時給您的清單不算。如果您完全沒有收到清單，請改用指南「房東扣留了我的押金」。',
        },
        statementDate: {
          label: '您收到該清單的日期',
          helpText: '如果是郵寄的，請填寫收到當天的日期，並保留信封。',
        },
        disputedCharges: {
          label: '您不同意哪些收費，或想要哪些收費的證明？為甚麼？',
          helpText:
            '請逐項寫出金額和理由。例如：地毯清潔 $300，我搬走時地毯是乾淨的；油漆 $150，住了四年的正常損耗；租約稱為「不可退還」的入住費 $200。請用分號分隔；您可以在信中再整理這份清單。這封信會以英文寄出，如果可以，請用英文填寫這一題。',
        },
        forwardingAddress: {
          label: '您目前的郵寄地址',
        },
      },
      ruleExplanations: [
        '本指南僅適用於加州的租住住所。',
        '這份計劃用來核對扣款清單。如果房東扣留了款項卻沒有給您清單，請使用指南「房東扣留了我的押金」。',
        '您收到了扣款清單。房東只能扣留合理所需的金額，用於未付租金、超出正常損耗的損壞、必要的清潔，以及租約涵蓋的特定物品。您可以書面質疑這些收費，並索取相關證明文件。',
        '您收到清單至今不超過 14 天。如果您在收到清單後的 14 個日曆日內提出要求，房東必須在收到您的要求後 14 個日曆日內，寄出法律規定的維修和清潔收費文件，即使這些收費合計不超過 $125，或您簽署了放棄聲明也一樣。可以的話，請今天就寄出您的要求。',
        '您收到清單已超過 14 天，因此 14 天內提出要求的規定可能不適用。如果維修和清潔收費合計超過 $125，而您沒有簽署放棄聲明，房東一般本應隨清單附上文件。您仍然可以提出要求。',
        '日期很重要：如果您在收到清單後的 14 個日曆日內提出要求，房東必須寄出法律規定的維修和清潔收費文件。可以的話，請今天就寄出您的要求。',
      ],
      actionSteps: [
        {
          title: '如果您收到清單不超過 14 天：現在就索取收據和照片',
          description:
            '在收到扣款清單後的 14 個日曆日內，寫信向房東索取規定的維修與清潔文件及照片。您計劃中的信會提出這項要求。除郵寄外，請同時當面交付或以電郵發送，確保在 14 天內送達。房東必須在收到您的要求後 14 個日曆日內寄出。如果清單因工程未完成或帳單未齊而只列出估價，房東須在完工或收到帳單後的 14 個日曆日內寄出最終文件。',
        },
        {
          title: '如果您不確定何時收到清單：現在就索取收據和照片',
          description:
            '您可能仍在收到清單後的 14 個日曆日內。在這段時間內以書面提出要求，房東就必須寄出規定的維修與清潔文件及照片。您計劃中的信會提出這項要求。除郵寄外，請同時當面交付或以電郵發送。',
        },
        {
          title: '如果清單在您搬走超過 21 天後才到：請說明',
          description:
            '房東必須在您搬走後 21 個日曆日內寄出清單。準時寄出的清單可能在第 21 天之後才送達。如果您的清單較遲才到，請保留您搬走日期和清單到達日期的證明（例如信封），並在信中加上這兩個日期。請向租客輔導員查詢清單遲到對您有什麼影響。',
        },
        {
          title: '逐項核對清單上的每筆收費',
          description:
            '標記任何屬於正常損耗（例如日常使用造成的輕微刮痕或地毯磨損）或您入住時已存在之損壞的收費。房東不能就這些項目向您收費。維修工程和材料的收費必須是使住所恢復到入住時狀態（不計正常損耗）的合理金額。如果搬出前做過檢查，也請與當時的清單比對。',
        },
        {
          title: '如果您被收取專業清潔費：提出質疑',
          description:
            '房東只有在合理需要將住所恢復到入住時狀態（不計正常損耗）的情況下，才可收取專業地毯清潔或其他專業清潔費。',
        },
        {
          title: '如果收費屬於「不可退還」的費用：提出質疑',
          description:
            '租約不能把押金的任何部分稱為「不可退還」。房東只能基於與其餘押金相同的理由扣留這筆錢。',
        },
        {
          title: '寄出您的信',
          description:
            '您計劃中的信會列出各項收費，並要求房東寄出文件，以及退還每筆收費或說明理由。請保留副本和寄出日期的證明。',
        },
        {
          title: '考慮向小額索償法庭申索',
          description:
            '如果無法協商解決，您可以向小額索償法庭提出申索。個人在該法庭通常最高可追討 $12,500。在法庭上，房東須證明所扣金額是合理的。如果法庭裁定房東惡意扣留押金，除了您的實際損失外，還可能判處最高兩倍押金的賠償。',
        },
      ],
      evidenceChecklist: [
        '扣款清單（費用明細表）及任何退款支票',
        '您入住和搬出時拍攝的照片或影片',
        '任何入住檢查清單或檢查報告',
        '房東寄給您的收據和照片',
        '您書面異議信的副本（含日期）',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        '收件人：{{landlordName}}',
        '主旨：{{unitAddress}} 的押金扣款',
        '',
        '敬啟者 {{landlordName}}：',
        '',
        '我已於 {{statementDate}} 收到您就 {{unitAddress}} 的押金發出的費用明細表。',
        '',
        '我想就以下收費與您聯絡：',
        '',
        '{{disputedCharges}}',
        '',
        '據我理解，加州民法第 1950.5 條（California Civil Code section 1950.5）只容許房東扣留為 (b) 款所列用途而合理需要的金額，並且不容許就正常損耗，或在我的租期開始前已存在的損壞或缺陷收費。',
        '',
        '如您尚未寄出，請將第 1950.5(h)(2) 條所述、與這些收費有關的文件和照片寄給我。',
        '',
        '請退還其中該條文不容許的任何金額，或以書面說明每項收費為何獲得容許。我目前的郵寄地址如下：',
        '',
        '{{forwardingAddress}}',
        '',
        '希望您能以書面回覆。如果我們無法解決此事，我可能會向小額索償法庭提出申索。',
        '',
        '此致',
        '{{tenantName}}',
      ].join('\n'),
    },
    fil: {
      reviewedBy: 'ai-only',
      title:
        'Binawasan ng landlord ko ang deposito ko para sa normal na pagkasira o pagkaluma',
      shortDescription:
        'Hindi kayo maaaring singilin ng landlord sa inyong deposito para sa normal na pagkasira o pagkaluma o para sa pinsalang naroon na bago kayo lumipat.',
      summary:
        'Maaari ninyong tutulan nang nakasulat ang hindi patas na mga singil, humingi ng mga resibo at litrato sa loob ng 14 araw sa kalendaryo matapos matanggap ang detalyadong listahan (itemized statement), at magdala ng kaso sa Small Claims Court kung kinakailangan. Sa California, maaari lamang gamitin ng inyong landlord ang deposito (security deposit) para sa hindi nabayarang upa, pinsalang higit sa normal na pagkasira o pagkaluma (normal wear and tear), paglilinis na kailangan upang maiwang kasinglinis ng bahay noong lumipat kayo, at ilang personal na ari-arian na saklaw ng inyong kontrata. Hindi nila kayo maaaring singilin para sa normal na pagkasira o pagkaluma, para sa pinsalang naroon na bago kayo lumipat, o para sa propesyonal na paglilinis ng carpet o ibang paglilinis maliban kung makatuwirang kailangan ito upang maibalik ang bahay sa kondisyon nito noong lumipat kayo, hindi kabilang ang normal na pagkasira o pagkaluma. Dapat ilista ng landlord ang bawat singil sa detalyadong listahan. Kung mapatunayan ng korte na itinago ng landlord ang deposito nang may bad faith, maaari itong maggawad ng hanggang doble ng deposito bukod pa sa aktwal na danyos.',
      keywords: [
        'normal wear and tear',
        'pagkaluma',
        'kaltas',
        'carpet cleaning',
        'pintura',
        'cleaning fee',
        'kaltas sa deposito',
        'pinsala',
      ],
      eligibility: [
        'Umalis kayo sa isang bahay na inupahan ninyo sa California at nakatanggap ng detalyadong listahan ng mga singil na ibinawas sa inyong deposito.',
      ],
      exceptions: [
        'Maaaring maningil ang landlord para sa pinsalang higit sa normal na pagkasira o pagkaluma na dulot ninyo o ng inyong mga bisita, at para sa paglilinis na kailangan upang maiwang kasinglinis ng bahay noong lumipat kayo.',
        'Hindi kailangang magpadala ng resibo o litrato sa simula ang landlord kung ang kabuuang singil sa pagkukumpuni at paglilinis ay $125 o mas mababa, o kung pumirma kayo sa isang pinapayagang waiver. Ang paghingi nang nakasulat sa loob ng 14 araw sa kalendaryo matapos matanggap ang listahan ay nagbabalik ng tungkulin ng landlord na ipadala ang mga ito. Kung nagpadala ang landlord ng pinapayagang tapat na pagtataya (good-faith estimate) dahil hindi pa tapos ang pagkukumpuni o wala pa ang mga bill, kailangan nilang magpadala ng pinal na dokumento sa loob ng 14 araw sa kalendaryo matapos matapos ang trabaho o makuha ang mga bill.',
      ],
      questions: {
        tenantName: {
          label: 'Ang inyong buong pangalan',
        },
        landlordName: {
          label: 'Pangalan ng landlord o property manager',
        },
        unitAddress: {
          label: 'Address ng unit na inupahan ninyo',
        },
        inCalifornia: {
          label: 'Nasa California ba ang inuupahang bahay?',
        },
        statementReceived: {
          label:
            'Pinadalhan ba kayo ng inyong landlord ng pinal na listahan ng mga singil na ibinawas sa inyong deposito (itemized statement)?',
          helpText:
            'Hindi kasama ang listahan mula sa inspeksiyon bago kayo umalis. Kung wala kayong natanggap na anumang listahan, gamitin ang gabay na “Hindi ibinalik ng landlord ko ang deposito ko.”',
        },
        statementDate: {
          label: 'Petsa nang matanggap ninyo ang listahang iyon',
          helpText:
            'Kung dumating ito sa koreo, gamitin ang araw ng pagdating at itago ang sobre.',
        },
        disputedCharges: {
          label:
            'Aling mga singil ang hindi ninyo sinasang-ayunan o gusto ninyong makita ang patunay, at bakit?',
          helpText:
            'Ibigay ang halaga at dahilan ninyo para sa bawat isa. Halimbawa: $300 paglilinis ng carpet, malinis ang carpet nang umalis ako; $150 pintura, normal na pagkaluma pagkatapos ng apat na taon; $200 move-in fee na tinawag na nonrefundable sa kontrata ko. Paghiwalayin gamit ang semicolon; maaari ninyong ayusin ang listahan sa sulat. Ipapadala ang sulat sa Ingles, kaya isulat ito sa Ingles kung kaya ninyo.',
        },
        forwardingAddress: {
          label: 'Ang inyong kasalukuyang mailing address',
        },
      },
      ruleExplanations: [
        'Saklaw lamang ng gabay na ito ang mga inuupahang bahay sa California.',
        'Ang planong ito ay para sa pagsusuri ng listahan ng mga singil. Kung may hindi ibinalik na pera ang inyong landlord at hindi siya nagpadala ng listahan, gamitin ang gabay na “Hindi ibinalik ng landlord ko ang deposito ko.”',
        'Nakatanggap kayo ng listahan ng mga singil. Ang maaari lamang ibawas ng inyong landlord ay mga halagang makatwirang kailangan para sa hindi nabayarang upa, pinsalang higit sa normal na pagkasira o pagkaluma, kinakailangang paglilinis, at ilang gamit na saklaw ng inyong kontrata. Maaari ninyong kuwestiyunin ang mga singil nang nakasulat at hingin ang mga dokumentong pinagbatayan ng mga ito.',
        '14 araw o mas kaunti pa lamang mula nang matanggap ninyo ang listahan. Kung hihingi kayo sa loob ng 14 araw sa kalendaryo matapos ninyo itong matanggap, dapat ipadala ng inyong landlord ang mga dokumentong itinatakda ng batas para sa mga singil sa pagkukumpuni at paglilinis sa loob ng 14 araw sa kalendaryo matapos matanggap ang inyong kahilingan, kahit $125 o mas mababa ang kabuuan ng mga singil na iyon o pumirma kayo ng waiver. Ipadala ang inyong kahilingan ngayon kung kaya ninyo.',
        'Mahigit 14 araw na mula nang matanggap ninyo ang listahan, kaya maaaring hindi na naaangkop ang 14-araw na tuntunin sa paghingi. Kung higit sa $125 ang kabuuan ng mga singil sa pagkukumpuni at paglilinis at hindi kayo pumirma ng waiver, karaniwang kailangang nagpadala ang inyong landlord ng mga dokumento kasama ng listahan. Maaari pa rin kayong humingi.',
        'Mahalaga ang petsa: kung hihingi kayo sa loob ng 14 araw sa kalendaryo matapos matanggap ang listahan, dapat ipadala ng inyong landlord ang mga dokumentong itinatakda ng batas para sa mga singil sa pagkukumpuni at paglilinis. Ipadala ang inyong kahilingan ngayon kung kaya ninyo.',
      ],
      actionSteps: [
        {
          title:
            'Kung 14 araw o mas kaunti mula nang matanggap ninyo ang listahan: humingi na ng mga resibo at litrato',
          description:
            'Sa loob ng 14 araw sa kalendaryo matapos matanggap ang listahan ng mga singil, sumulat sa landlord upang hingin ang kinakailangang mga dokumento at litrato ng pagkukumpuni at paglilinis. Hinihingi ang mga ito ng sulat sa inyong plano. Iabot ito nang personal o i-email, bukod sa pagpapadala sa koreo, upang dumating ito sa loob ng 14 na araw. Dapat itong ipadala ng landlord sa loob ng 14 araw sa kalendaryo matapos matanggap ang inyong kahilingan. Kung pagtataya lamang ang nasa listahan dahil hindi pa tapos ang trabaho o wala pa ang mga bill, may 14 araw sa kalendaryo ang landlord matapos matapos ang trabaho o makuha ang mga bill upang ipadala ang mga pinal na dokumento.',
        },
        {
          title:
            'Kung hindi kayo sigurado kung kailan ninyo natanggap ang listahan: humingi na ng mga resibo at litrato',
          description:
            'Maaaring nasa loob pa kayo ng 14 araw sa kalendaryo matapos ninyo itong matanggap. Kapag humingi kayo nang nakasulat sa loob ng panahong iyon, kailangang ipadala ng landlord ang kinakailangang mga dokumento at litrato ng pagkukumpuni at paglilinis. Hinihingi ang mga ito ng sulat sa inyong plano. Iabot ito nang personal o i-email, bukod sa pagpapadala sa koreo.',
        },
        {
          title:
            'Kung dumating ang listahan nang mahigit 21 araw matapos kayong umalis: sabihin ito',
          description:
            'Kailangang ipadala ng landlord ang listahan sa loob ng 21 araw sa kalendaryo matapos kayong umalis. Maaaring dumating pagkatapos ng ika-21 araw ang listahang naipadala sa koreo sa tamang oras. Kung mas huling dumating ang sa inyo, magtago ng katibayan ng araw na umalis kayo at ng araw na dumating ito (gaya ng sobre), at idagdag ang dalawang petsa sa inyong sulat. Itanong sa isang tenant counselor kung ano ang kahulugan sa inyo ng listahang nahuli ng dating.',
        },
        {
          title: 'Suriin ang bawat singil sa listahan',
          description:
            'Markahan ang anumang singil para sa normal na pagkasira o pagkaluma (gaya ng maliliit na gasgas o gasgas na carpet mula sa araw-araw na paggamit) o para sa pinsalang naroon na nang lumipat kayo. Hindi kayo maaaring singilin ng landlord para sa mga iyon. Ang mga singil para sa pagkukumpuni at materyales ay dapat makatwirang halaga upang maibalik ang bahay sa kondisyon nito noong lumipat kayo, hindi kabilang ang normal na pagkasira o pagkaluma. Kung nagkaroon ng inspeksiyon bago kayo umalis, ikumpara rin sa listahang iyon.',
        },
        {
          title:
            'Kung siningil kayo para sa propesyonal na paglilinis: kuwestiyunin ito',
          description:
            'Maaari lamang maningil ang landlord para sa propesyonal na paglilinis ng carpet o iba pang paglilinis kung makatuwirang kailangan ito upang maibalik ang bahay sa kondisyon nito noong lumipat kayo, hindi kabilang ang normal na pagkasira o pagkaluma.',
        },
        {
          title:
            'Kung ang singil ay para sa “nonrefundable” na bayad: kuwestiyunin ito',
          description:
            'Hindi maaaring tawagin ng kontrata na “nonrefundable” ang anumang bahagi ng deposito. Maaari lamang ibawas ng landlord ang perang iyon sa parehong mga dahilan gaya ng natitirang bahagi ng inyong deposito.',
        },
        {
          title: 'Ipadala ang inyong sulat',
          description:
            'Inililista ng sulat sa inyong plano ang mga singil at hinihiling nito sa landlord na ipadala ang mga dokumento at ibalik o ipaliwanag ang bawat singil. Magtabi ng kopya at patunay ng petsa ng pagpapadala ninyo.',
        },
        {
          title: 'Pag-isipan ang Small Claims Court',
          description:
            'Kung hindi ninyo ito maayos, maaari kayong magsampa ng habol sa Small Claims Court. Karaniwang maaaring maghabol ang isang indibidwal nang hanggang $12,500 doon. Sa korte, kailangang patunayan ng landlord na makatwiran ang mga halagang ibinawas nila. Kung mapatunayan ng korte na itinago ng landlord ang deposito nang may bad faith, maaari itong maggawad ng hanggang doble ng deposito bukod pa sa aktwal na danyos.',
        },
      ],
      evidenceChecklist: [
        'Ang detalyadong listahan ng mga singil at anumang tseke ng refund',
        'Ang inyong mga litrato o video noong lumipat at umalis kayo',
        'Anumang checklist noong paglipat o ulat ng inspeksiyon',
        'Mga resibo at litratong ipinadala sa inyo ng landlord',
        'Mga kopya ng inyong nakasulat na pagtutol, kasama ang mga petsa',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Para kay: {{landlordName}}',
        'Paksa: Mga bawas sa aking deposito para sa {{unitAddress}}',
        '',
        'Mahal na {{landlordName}},',
        '',
        'Natanggap ko po ang inyong detalyadong listahan tungkol sa aking deposito para sa {{unitAddress}} noong {{statementDate}}.',
        '',
        'Sumusulat po ako tungkol sa mga singil na ito:',
        '',
        '{{disputedCharges}}',
        '',
        'Sa pagkakaunawa ko po, pinahihintulutan ng California Civil Code section 1950.5 ang landlord na ibawas lamang ang mga halagang makatwirang kailangan para sa mga layuning nakalista sa subdivision (b), at hindi nito pinahihintulutan ang mga singil para sa normal na pagkasira o pagkaluma o para sa pinsala o depektong naroon na bago nagsimula ang aking pangungupahan.',
        '',
        'Kung hindi pa po ninyo naipadala, pakipadala po sa akin ang mga dokumento at litratong inilalarawan ng section 1950.5(h)(2) para sa mga singil na ito.',
        '',
        'Pakibalik po ang alinman sa mga halagang ito na hindi pinahihintulutan ng section, o pakipaliwanag nang nakasulat kung bakit pinahihintulutan ang bawat singil. Ang kasalukuyan kong mailing address ay:',
        '',
        '{{forwardingAddress}}',
        '',
        'Lubos ko pong pahahalagahan ang nakasulat na tugon. Kung hindi po natin ito malutas, maaari po akong magsampa ng habol sa Small Claims Court.',
        '',
        'Taos-puso,',
        '{{tenantName}}',
      ].join('\n'),
    },
    vi: {
      reviewedBy: 'ai-only',
      title: 'Chủ nhà trừ tiền đặt cọc của tôi vì hao mòn tự nhiên',
      shortDescription:
        'Chủ nhà không được trừ tiền đặt cọc của quý vị cho hao mòn tự nhiên hoặc những hư hại đã có sẵn trước khi quý vị dọn vào.',
      summary:
        'Quý vị có thể phản đối bằng văn bản các khoản khấu trừ không công bằng, yêu cầu biên lai và ảnh chụp trong vòng 14 ngày theo lịch sau khi nhận bảng kê chi tiết (itemized statement), và đưa vụ việc ra Tòa án Khiếu nại Nhỏ (Small Claims Court) nếu cần. Tại California, chủ nhà chỉ được dùng tiền đặt cọc cho tiền thuê nhà còn thiếu, hư hại vượt quá hao mòn tự nhiên, việc dọn dẹp cần thiết để căn nhà sạch như lúc quý vị mới dọn vào và một số đồ đạc cá nhân được ghi trong hợp đồng. Họ không được tính phí hao mòn tự nhiên, hư hại đã có trước khi quý vị dọn vào, hoặc dịch vụ giặt thảm hay dọn dẹp chuyên nghiệp trừ khi thực sự cần thiết hợp lý để đưa căn nhà về tình trạng ban đầu khi dọn vào, không tính hao mòn tự nhiên. Chủ nhà phải liệt kê từng khoản khấu trừ trong bảng kê chi tiết. Nếu tòa án xác định chủ nhà giữ tiền đặt cọc một cách thiếu thiện chí (bad faith), tòa có thể buộc bồi thường tối đa gấp đôi tiền đặt cọc ngoài thiệt hại thực tế.',
      keywords: [
        'hao mòn tự nhiên',
        'wear and tear',
        'khấu trừ',
        'giặt thảm',
        'sơn tường',
        'phí dọn dẹp',
        'trừ tiền cọc',
        'hư hại',
      ],
      eligibility: [
        'Quý vị đã dọn ra khỏi nhà thuê tại California và nhận được bảng kê chi tiết các khoản khấu trừ từ tiền đặt cọc.',
      ],
      exceptions: [
        'Chủ nhà có thể tính phí cho hư hại vượt quá hao mòn tự nhiên do quý vị hoặc khách của quý vị gây ra, và cho việc dọn dẹp cần thiết để căn nhà sạch như lúc quý vị mới dọn vào.',
        'Chủ nhà không phải gửi biên lai hay ảnh ngay từ đầu nếu tổng chi phí sửa chữa và dọn dẹp từ $125 trở xuống, hoặc nếu quý vị đã ký giấy từ bỏ quyền được phép. Gửi yêu cầu bằng văn bản trong vòng 14 ngày theo lịch sau khi nhận bảng kê sẽ khôi phục nghĩa vụ gửi giấy tờ của chủ nhà. Nếu chủ nhà gửi bảng ước tính thiện chí được phép vì việc sửa chữa chưa xong hoặc hóa đơn chưa có sẵn, họ phải gửi tiếp chứng từ chính thức trong vòng 14 ngày theo lịch sau khi hoàn tất công việc hoặc nhận được hóa đơn.',
      ],
      questions: {
        tenantName: {
          label: 'Họ và tên đầy đủ của quý vị',
        },
        landlordName: {
          label: 'Tên chủ nhà hoặc người quản lý bất động sản',
        },
        unitAddress: {
          label: 'Địa chỉ căn hộ quý vị đã thuê',
        },
        inCalifornia: {
          label: 'Chỗ ở thuê đó có nằm ở California không?',
        },
        statementReceived: {
          label:
            'Chủ nhà có gửi cho quý vị bảng kê cuối cùng các khoản đã trừ vào tiền đặt cọc (itemized statement) không?',
          helpText:
            'Không tính danh sách từ buổi kiểm tra trước khi quý vị dọn ra. Nếu quý vị không nhận được bảng kê nào, hãy dùng hướng dẫn “Chủ nhà giữ tiền đặt cọc của tôi”.',
        },
        statementDate: {
          label: 'Ngày quý vị nhận được bảng kê đó',
          helpText:
            'Nếu bảng kê được gửi qua bưu điện, hãy ghi ngày thư đến và giữ lại phong bì.',
        },
        disputedCharges: {
          label:
            'Quý vị không đồng ý hoặc muốn có chứng từ cho những khoản nào, và vì sao?',
          helpText:
            'Ghi số tiền và lý do cho từng khoản. Ví dụ: $300 giặt thảm, thảm vẫn sạch khi tôi dọn đi; $150 tiền sơn, hao mòn tự nhiên sau bốn năm; $200 phí dọn vào mà hợp đồng gọi là không hoàn lại. Phân cách bằng dấu chấm phẩy; quý vị có thể sắp xếp lại danh sách trong thư. Lá thư được gửi bằng tiếng Anh, nên hãy viết phần này bằng tiếng Anh nếu có thể.',
        },
        forwardingAddress: {
          label: 'Địa chỉ nhận thư hiện tại của quý vị',
        },
      },
      ruleExplanations: [
        'Hướng dẫn này chỉ áp dụng cho nhà thuê tại California.',
        'Kế hoạch này dùng để kiểm tra bảng kê các khoản khấu trừ. Nếu chủ nhà giữ tiền mà không gửi bảng kê, hãy dùng hướng dẫn “Chủ nhà giữ tiền đặt cọc của tôi”.',
        'Quý vị đã nhận được bảng kê các khoản khấu trừ. Chủ nhà chỉ được giữ số tiền cần thiết hợp lý cho tiền thuê nhà còn thiếu, hư hại vượt quá hao mòn tự nhiên, việc dọn dẹp cần thiết và một số đồ đạc được ghi trong hợp đồng. Quý vị có thể chất vấn các khoản này bằng văn bản và yêu cầu chứng từ kèm theo.',
        'Quý vị nhận được bảng kê cách đây 14 ngày hoặc ít hơn. Nếu quý vị yêu cầu trong vòng 14 ngày theo lịch sau khi nhận bảng kê, chủ nhà phải gửi các chứng từ mà luật quy định cho các khoản sửa chữa và dọn dẹp trong vòng 14 ngày theo lịch sau khi nhận được yêu cầu, dù tổng các khoản đó từ $125 trở xuống hoặc quý vị đã ký giấy từ bỏ quyền. Hãy gửi yêu cầu ngay hôm nay nếu có thể.',
        'Đã quá 14 ngày kể từ khi quý vị nhận được bảng kê, nên quy định về yêu cầu trong vòng 14 ngày có thể không áp dụng. Nếu tổng các khoản sửa chữa và dọn dẹp vượt quá $125 và quý vị không ký giấy từ bỏ quyền, thông thường chủ nhà đã phải gửi chứng từ kèm theo bảng kê. Quý vị vẫn có thể yêu cầu.',
        'Ngày nhận rất quan trọng: nếu quý vị yêu cầu trong vòng 14 ngày theo lịch sau khi nhận bảng kê, chủ nhà phải gửi các chứng từ mà luật quy định cho các khoản sửa chữa và dọn dẹp. Hãy gửi yêu cầu ngay hôm nay nếu có thể.',
      ],
      actionSteps: [
        {
          title:
            'Nếu quý vị nhận bảng kê cách đây 14 ngày hoặc ít hơn: yêu cầu biên lai và ảnh chụp ngay',
          description:
            'Trong vòng 14 ngày theo lịch sau khi nhận bảng kê các khoản khấu trừ, hãy viết thư cho chủ nhà yêu cầu gửi chứng từ sửa chữa, dọn dẹp và ảnh chụp theo quy định. Lá thư trong kế hoạch của quý vị có yêu cầu này. Ngoài việc gửi bưu điện, hãy đưa tận tay hoặc gửi email để thư đến nơi trong vòng 14 ngày. Chủ nhà phải gửi trong vòng 14 ngày theo lịch sau khi nhận yêu cầu của quý vị. Nếu bảng kê chỉ ghi ước tính vì công việc chưa xong hoặc chưa có hóa đơn, chủ nhà có 14 ngày theo lịch sau khi hoàn tất công việc hoặc nhận được hóa đơn để gửi chứng từ chính thức.',
        },
        {
          title:
            'Nếu quý vị không chắc đã nhận bảng kê khi nào: yêu cầu biên lai và ảnh chụp ngay',
          description:
            'Có thể quý vị vẫn còn trong vòng 14 ngày theo lịch sau khi nhận bảng kê. Nếu quý vị yêu cầu bằng văn bản trong thời gian đó, chủ nhà phải gửi chứng từ sửa chữa, dọn dẹp và ảnh chụp theo quy định. Lá thư trong kế hoạch của quý vị có yêu cầu này. Ngoài việc gửi bưu điện, hãy đưa tận tay hoặc gửi email.',
        },
        {
          title:
            'Nếu bảng kê đến sau hơn 21 ngày kể từ khi quý vị dọn ra: hãy nêu rõ',
          description:
            'Chủ nhà phải gửi bảng kê trong vòng 21 ngày theo lịch sau khi quý vị dọn ra. Bảng kê gửi bưu điện đúng hạn vẫn có thể đến sau ngày thứ 21. Nếu bảng kê của quý vị đến trễ hơn, hãy giữ bằng chứng về ngày quý vị dọn ra và ngày bảng kê đến (chẳng hạn như phong bì), và ghi thêm cả hai ngày vào thư. Hãy hỏi chuyên viên tư vấn cho người thuê nhà xem bảng kê trễ có ý nghĩa gì đối với quý vị.',
        },
        {
          title: 'Kiểm tra từng khoản trên bảng kê',
          description:
            'Đánh dấu mọi khoản phí cho hao mòn tự nhiên (như vết trầy nhẹ hoặc thảm mòn do sử dụng hằng ngày) hoặc hư hại đã có sẵn khi quý vị dọn vào. Chủ nhà không được tính phí những khoản đó. Phí sửa chữa và vật liệu phải ở mức hợp lý để đưa căn nhà về tình trạng khi quý vị dọn vào, không tính hao mòn tự nhiên. Nếu đã có buổi kiểm tra trước khi dọn ra, hãy đối chiếu với cả danh sách đó.',
        },
        {
          title:
            'Nếu quý vị bị tính phí dọn dẹp chuyên nghiệp: hãy chất vấn khoản đó',
          description:
            'Chủ nhà chỉ được tính phí giặt thảm hoặc dọn dẹp chuyên nghiệp nếu việc đó thực sự cần thiết hợp lý để đưa căn nhà về tình trạng khi dọn vào, không tính hao mòn tự nhiên.',
        },
        {
          title: 'Nếu có khoản phí “không hoàn lại”: hãy chất vấn khoản đó',
          description:
            'Hợp đồng không được gọi bất kỳ phần nào của tiền đặt cọc là “không hoàn lại”. Chủ nhà chỉ được giữ số tiền đó vì những lý do giống như phần còn lại của tiền đặt cọc.',
        },
        {
          title: 'Gửi lá thư của quý vị',
          description:
            'Lá thư trong kế hoạch liệt kê các khoản khấu trừ và đề nghị chủ nhà gửi chứng từ, đồng thời hoàn trả hoặc giải thích từng khoản. Giữ lại một bản sao và bằng chứng về ngày gửi.',
        },
        {
          title: 'Cân nhắc Tòa án Khiếu nại Nhỏ',
          description:
            'Nếu không giải quyết được, quý vị có thể nộp đơn kiện tại Tòa án Khiếu nại Nhỏ. Cá nhân thường có thể kiện đòi tối đa $12,500 tại đây. Tại tòa, chủ nhà phải chứng minh số tiền họ giữ lại là hợp lý. Nếu tòa xác định chủ nhà giữ tiền đặt cọc một cách thiếu thiện chí, tòa có thể buộc bồi thường tối đa gấp đôi tiền đặt cọc ngoài thiệt hại thực tế của quý vị.',
        },
      ],
      evidenceChecklist: [
        'Bảng kê chi tiết các khoản khấu trừ và bất kỳ séc hoàn tiền nào',
        'Ảnh hoặc video lúc dọn vào và dọn ra của quý vị',
        'Bất kỳ danh sách kiểm tra lúc dọn vào hoặc biên bản kiểm tra nào',
        'Biên lai và ảnh chụp do chủ nhà gửi cho quý vị',
        'Bản sao thư phản đối bằng văn bản của quý vị, kèm theo ngày tháng',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Kính gửi: {{landlordName}}',
        'Về việc: Các khoản trừ vào tiền đặt cọc của tôi cho {{unitAddress}}',
        '',
        'Kính gửi {{landlordName}},',
        '',
        'Tôi đã nhận được bảng kê chi tiết của quý vị về tiền đặt cọc cho {{unitAddress}} vào ngày {{statementDate}}.',
        '',
        'Tôi viết thư này về các khoản sau:',
        '',
        '{{disputedCharges}}',
        '',
        'Theo tôi hiểu, điều 1950.5 Bộ luật Dân sự California (California Civil Code section 1950.5) chỉ cho phép chủ nhà giữ số tiền cần thiết hợp lý cho các mục đích nêu tại khoản (b), và không cho phép tính phí hao mòn tự nhiên hoặc những hư hại hay khiếm khuyết đã có trước khi tôi bắt đầu thuê nhà.',
        '',
        'Nếu quý vị chưa gửi, xin vui lòng gửi cho tôi các chứng từ và ảnh chụp mà điều 1950.5(h)(2) quy định cho những khoản này.',
        '',
        'Xin vui lòng hoàn trả những khoản mà điều luật này không cho phép, hoặc giải thích bằng văn bản vì sao từng khoản được phép. Địa chỉ nhận thư hiện tại của tôi là:',
        '',
        '{{forwardingAddress}}',
        '',
        'Tôi mong nhận được phản hồi bằng văn bản. Nếu chúng ta không giải quyết được, tôi có thể nộp đơn kiện tại Tòa án Khiếu nại Nhỏ.',
        '',
        'Trân trọng,',
        '{{tenantName}}',
      ].join('\n'),
    },
  },
  'deposit-pre-move-out-inspection': {
    es: {
      reviewedBy: 'ai-only',
      featuredHook:
        'Antes de mudarse, puede pedir una inspección y arreglar los problemas antes de que se los descuenten de su depósito.',
      title: 'Me voy a mudar y quiero proteger mi depósito',
      shortDescription:
        'Puede pedir una inspección antes de mudarse para tener la oportunidad de arreglar problemas primero.',
      summary:
        'Usted puede pedir un recorrido anticipado (una inspección inicial) antes de mudarse para tener la oportunidad de arreglar problemas y proteger su depósito. Una vez que usted o su propietario den aviso para terminar el arrendamiento, su propietario debe informarle por escrito que usted tiene derecho a pedir esta inspección y a estar presente. Si la pide, la inspección se realiza no antes de dos semanas antes de que termine el arrendamiento o el contrato. Después de la inspección, su propietario debe darle una lista de las reparaciones o la limpieza que planea cobrarle (un estado detallado), y usted puede encargarse de esos puntos antes de irse. En general, su propietario no puede cobrarle después a su depósito por reparaciones o limpieza que no estaban en esa lista, a menos que sus pertenencias las ocultaran durante la inspección o que los problemas surgieran después.',
      keywords: [
        'mudanza',
        'me voy a mudar',
        'inspección',
        'inspección inicial',
        'antes de mudarse',
        'recorrido',
        'walkthrough',
        'proteger el depósito',
      ],
      eligibility: [
        'Renta una vivienda en California, y usted o su propietario dieron aviso para terminar el arrendamiento (o su contrato está por terminar).',
      ],
      exceptions: [
        'Su propietario todavía puede cobrar por problemas que quedaron ocultos por sus pertenencias durante la inspección, o por daños que ocurran después.',
        'Estas reglas de inspección no se aplican a ciertos desalojos por falta de pago de renta o incumplimientos del contrato.',
      ],
      questions: {
        tenantName: {
          label: 'Su nombre completo',
        },
        landlordName: {
          label: 'Nombre del propietario o administrador de la propiedad',
        },
        unitAddress: {
          label: 'Dirección de su vivienda',
        },
        inCalifornia: {
          label: '¿La vivienda rentada está en California?',
        },
        movedOut: {
          label: '¿Ya se mudó?',
        },
        endReason: {
          label: '¿Cómo va a terminar su arrendamiento?',
          helpText:
            'Si recibió un aviso de 3 días o documentos judiciales, elija esa respuesta aunque también haya recibido otro aviso, y busque ayuda legal hoy: vea la guía “Recibí un aviso de desalojo o documentos judiciales”.',
          options: {
            'tenant-notice': 'Yo di aviso',
            'lease-end': 'Mi contrato está por terminar',
            'landlord-notice':
              'Mi propietario me dio un aviso de 30, 60 o 90 días',
            'three-day': 'Recibí un aviso de 3 días o documentos judiciales',
            'none-yet': 'Nadie ha dado aviso todavía',
            other: 'Otra situación, o no estoy seguro/a',
          },
        },
        availability: {
          label:
            'Días y horas que le convienen, y un teléfono o correo electrónico para acordar la cita',
          helpText:
            'Esto aparece en la carta. La carta se envía en inglés, así que escriba esto en inglés si puede.',
        },
      },
      ruleExplanations: [
        'Esta guía solo cubre viviendas rentadas en California.',
        'Esta inspección se hace antes de mudarse. Si ya se mudó, use la guía “Mi propietario se quedó con mi depósito de seguridad” o “Mi propietario descontó dinero de mi depósito por desgaste normal”.',
        'Un aviso de 3 días o los documentos judiciales son urgentes: busque ayuda legal hoy y no espere a una inspección. Los documentos judiciales tienen un plazo corto para responder. Es posible que estas reglas de inspección no se apliquen cuando el arrendamiento termina por los motivos de un aviso de 3 días (falta de pago de la renta, incumplimiento del contrato y similares). Un abogado puede decírselo.',
        'La obligación de su propietario de ofrecer la inspección comienza cuando usted o su propietario da aviso para terminar el arrendamiento, o antes de que termine su contrato. Vuelva cuando eso haya ocurrido.',
        'Si usted puede pedir esta inspección depende de cómo termina su arrendamiento. Un consejero de inquilinos puede ayudarle a averiguarlo.',
        'Recibir un aviso, o que termine su contrato, no siempre significa que tenga que mudarse. Hable con un consejero de inquilinos antes de enviar nada, a menos que esté seguro/a de que quiere irse. Pedir una inspección de salida puede parecer que usted acepta irse. Vea la guía “Recibí un aviso de desalojo o documentos judiciales”.',
        'Recibir un aviso, o que termine su contrato, no siempre significa que tenga que mudarse. Hable con un consejero de inquilinos antes de enviar nada, a menos que esté seguro/a de que quiere irse. Pedir una inspección de salida puede parecer que usted acepta irse. Vea la guía “Recibí un aviso de desalojo o documentos judiciales”.',
        'Usted puede pedir una inspección antes de mudarse y estar presente. Puede hacerse, como muy pronto, dos semanas antes de que termine su arrendamiento o contrato. Después, su propietario le da una lista de lo que planea cobrarle, y usted puede encargarse de esas cosas antes de irse, según lo permita su contrato.',
      ],
      actionSteps: [
        {
          title: 'Pida una inspección inicial por escrito',
          description:
            'Cuando usted o su propietario haya dado aviso, o antes de que termine su contrato, escríbale a su propietario para pedir una inspección inicial y dígale que quiere estar presente. Puede usar la carta de su plan. La inspección puede hacerse, como muy pronto, dos semanas antes de que termine su arrendamiento o contrato. Si recibió un aviso de 3 días o documentos judiciales, o no quiere mudarse, busque ayuda legal antes de enviar nada.',
        },
        {
          title: 'Acuerden una hora',
          description:
            'Usted y su propietario deben tratar de ponerse de acuerdo en una fecha y hora. Su propietario debe avisarle por escrito de la fecha y hora con al menos 48 horas de anticipación, a menos que ambos firmen una renuncia. La inspección puede hacerse esté usted o no, a menos que antes retire su solicitud.',
        },
        {
          title: 'Obtenga la lista por escrito y arregle lo que pueda',
          description:
            'Después de la inspección, su propietario debe darle una lista de las reparaciones o la limpieza que planea cobrarle (un estado detallado). Si usted no está, la lista se deja dentro de la vivienda. Usted puede reparar o limpiar esos puntos antes de mudarse, según lo permita su contrato, para evitar cargos.',
        },
        {
          title: 'Guarde la lista',
          description:
            'En general, su propietario no puede cobrarle después a su depósito por reparaciones o limpieza que no figuraban en esa lista.',
        },
        {
          title: 'Tome sus propias fotos al mudarse',
          description:
            'Tome fotos o video de cada habitación cuando devuelva las llaves. Para arrendamientos que comiencen a partir del 1 de julio de 2025, los propietarios deben tomar fotos al inicio. A partir del 1 de abril de 2025, deben tomar fotos después de que usted devuelva la vivienda, antes de cualquier reparación o limpieza cobrada al depósito y después de terminar ese trabajo. Salvo que se aplique una excepción legal de documentación, su propietario debe enviar las fotos requeridas junto con la lista de cargos.',
        },
        {
          title:
            'Cuando haya decidido mudarse: dé su nueva dirección por escrito',
          description:
            'El correo sobre su depósito se envía a la dirección que usted le dé a su propietario. Si no le da ninguna, se envía a la vivienda que dejó.',
        },
      ],
      evidenceChecklist: [
        'Su solicitud por escrito de una inspección inicial',
        'La lista de reparaciones o limpieza propuestas que le dio su propietario en la inspección',
        'Recibos de cualquier reparación o limpieza que usted hizo',
        'Fotos o video con fecha de cada habitación cuando se mudó',
        'Fotos de su propietario: fotos de entrada para arrendamientos que comienzan a partir del 1 de julio de 2025, y fotos de antes y después para deducciones a partir del 1 de abril de 2025 (Civil Code § 1950.5(g), (h)(2)(D))',
        'Prueba de que dio su nueva dirección postal por escrito',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Para: {{landlordName}}',
        'Asunto: Solicitud de una inspección inicial en {{unitAddress}}',
        '',
        'Estimado/a {{landlordName}}:',
        '',
        'Soy su inquilino/a en {{unitAddress}}. Conforme a la sección 1950.5(f) del Código Civil de California (California Civil Code section 1950.5(f)), solicito una inspección inicial de la unidad antes de que termine el arrendamiento. Me gustaría estar presente.',
        '',
        'Según entiendo, la inspección puede hacerse, como muy pronto, dos semanas antes de que termine el arrendamiento, debemos tratar de ponernos de acuerdo en una fecha y hora, y usted debe avisarme por escrito de la fecha y hora con al menos 48 horas de anticipación.',
        '',
        'Estos son los horarios que me convienen y cómo comunicarse conmigo: {{availability}}',
        '',
        'Después de la inspección, por favor entrégueme el estado detallado de las reparaciones o la limpieza que planea descontar.',
        '',
        'Esta carta es solo una solicitud de la inspección. No es un acuerdo para mudarme, y no renuncio a ningún derecho. Por favor responda lo antes posible para que podamos programarla a tiempo.',
        '',
        'Atentamente,',
        '{{tenantName}}',
      ].join('\n'),
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      featuredHook:
        '搬走之前，您可以要求先做一次檢查，在押金被扣錢之前把問題處理好。',
      title: '我準備搬走，想保障我的押金',
      shortDescription:
        '您可以在搬出前要求進行檢查，以便先有機會修補或處理問題。',
      summary:
        '您可以在搬走前要求提前驗樓（退租前初步檢查），讓自己有機會先處理問題並保障押金。當您或房東發出終止租約通知後，房東必須以書面告知您有權要求進行初步檢查並親自到場。如果您提出要求，檢查須在租期或租約結束前不早於兩星期進行。檢查後，房東必須給您一份預計扣款的維修或清潔清單（費用明細表），您可以在搬走前自行處理這些項目。一般而言，房東日後不能就未列在該清單上的維修或清潔項目扣款，除非該問題在檢查時被您的物品遮擋，或該問題是在檢查之後才發生的。',
      keywords: [
        '搬出',
        '退租',
        '檢查',
        '驗屋',
        '驗樓',
        '初步檢查',
        '搬出前檢查',
        '保障押金',
        '保護按金',
      ],
      eligibility: [
        '您在加州租住住所，且您或房東已發出終止租約通知（或您的租約即將到期）。',
      ],
      exceptions: [
        '如果在檢查期間有問題被您的物品遮擋，或檢查後才發生損壞，房東仍可就此收費。',
        '這些檢查規定不適用於因欠租或違反租約而進行的特定迫遷情況。',
      ],
      questions: {
        tenantName: {
          label: '您的全名',
        },
        landlordName: {
          label: '房東或物業管理人姓名',
        },
        unitAddress: {
          label: '您的住址',
        },
        inCalifornia: {
          label: '該租住住所位於加州嗎？',
        },
        movedOut: {
          label: '您已經搬走了嗎？',
        },
        endReason: {
          label: '您的租約會怎樣結束？',
          helpText:
            '如果您收到 3 天通知或法院文件，即使也收到其他通知，也請選這一項，並在今天就尋求法律協助：請看指南「我收到迫遷通知或法院文件」。',
          options: {
            'tenant-notice': '我已發出通知',
            'lease-end': '我的租約快到期',
            'landlord-notice': '房東給了我 30、60 或 90 天通知',
            'three-day': '我收到 3 天通知或法院文件',
            'none-yet': '還沒有人發出通知',
            other: '其他情況，或我不確定',
          },
        },
        availability: {
          label: '您方便的日期和時間，以及用來約時間的電話號碼或電郵',
          helpText:
            '這會印在信中。這封信會以英文寄出，如果可以，請用英文填寫這一題。',
        },
      },
      ruleExplanations: [
        '本指南僅適用於加州的租住住所。',
        '這項檢查是在您搬走之前進行的。如果您已經搬走，請使用指南「房東扣留了我的押金」或「房東因正常損耗從我的押金中扣款」。',
        '3 天通知或法院文件十分緊急：請今天就尋求法律協助，不要等待檢查。法院文件的回應期限很短。如果租約是因 3 天通知所針對的理由（欠租、違反租約等）而終止，這些檢查規定可能不適用。律師可以告訴您。',
        '房東提供這項檢查的責任，從您或房東發出終止租約的通知時開始，或在租約到期之前開始。請在那之後再回來。',
        '您能否要求這項檢查，取決於您的租約如何結束。租客輔導員可以協助您了解。',
        '收到通知，或租約到期，並不一定表示您必須搬走。除非您確定想搬走，否則請先諮詢租客輔導員，再寄出任何東西。要求搬出前檢查，可能看起來像是您同意搬走。請看指南「我收到迫遷通知或法院文件」。',
        '收到通知，或租約到期，並不一定表示您必須搬走。除非您確定想搬走，否則請先諮詢租客輔導員，再寄出任何東西。要求搬出前檢查，可能看起來像是您同意搬走。請看指南「我收到迫遷通知或法院文件」。',
        '您可以要求在搬走前進行檢查，並親自到場。檢查最早可在租期或租約結束前兩星期進行。之後，房東會給您一份預計扣款項目的清單，您可以在租約容許的範圍內，於搬走前處理這些項目。',
      ],
      actionSteps: [
        {
          title: '以書面要求初步檢查',
          description:
            '在您或房東發出通知後，或在租約到期之前，寫信向房東要求進行初步檢查，並說明您希望在場。您可以使用計劃中的信。檢查最早可在租期或租約結束前兩星期進行。如果您收到 3 天通知或法院文件，或不想搬走，請先尋求法律協助，再寄出任何信件。',
        },
        {
          title: '約定時間',
          description:
            '您和房東應嘗試商定日期和時間。除非您們雙方都簽署放棄聲明，否則房東必須至少提前 48 小時以書面通知您檢查的日期和時間。無論您是否在場，檢查都可以進行，除非您事先撤回要求。',
        },
        {
          title: '取得書面清單並盡力修補清理',
          description:
            '檢查後，房東必須給您一份預計扣款的維修或清潔清單（費用明細表）。如果您不在場，清單會留在住所內。您可以在租約容許的範圍內，於搬走前修補或清潔這些項目，以避免被扣款。',
        },
        {
          title: '保存這份清單',
          description:
            '一般而言，房東日後不能就未列在該清單上的維修或清潔項目從您的押金中扣款。',
        },
        {
          title: '自行拍攝搬出照片',
          description:
            '交還鑰匙時，為每個房間拍照或錄影。對於 2025 年 7 月 1 日或之後開始的租約，房東必須拍攝入住照片。自 2025 年 4 月 1 日起，房東必須在您交還住所後、在進行從押金扣款的維修或清潔之前，以及完工之後拍攝照片。除非適用法定的文件例外規定，否則房東必須隨扣款清單附上規定拍攝的照片。',
        },
        {
          title: '決定搬走之後：以書面提供您的新地址',
          description:
            '有關押金的郵件會寄到您給房東的地址。如果您沒有提供，郵件會寄到您搬離的住所。',
        },
      ],
      evidenceChecklist: [
        '您要求初步檢查的書面申請',
        '房東在檢查後提供的建議維修或清潔清單',
        '您自行進行任何維修或清潔的收據',
        '搬出時附有日期的每個房間照片或影片',
        '房東拍攝的照片：2025 年 7 月 1 日或之後開始的租約須有入住照片，以及自 2025 年 4 月 1 日起扣款項目的施工前後照片（Civil Code § 1950.5(g), (h)(2)(D)）',
        '您曾以書面提供新郵寄地址的證明',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        '收件人：{{landlordName}}',
        '主旨：要求對 {{unitAddress}} 進行初步檢查',
        '',
        '敬啟者 {{landlordName}}：',
        '',
        '我是您在 {{unitAddress}} 的租客。根據加州民法第 1950.5(f) 條（California Civil Code section 1950.5(f)），我要求在租約結束前對單位進行初步檢查。我希望在場。',
        '',
        '據我理解，檢查最早可在租約結束前兩星期進行，我們應嘗試商定日期和時間，而您須至少提前 48 小時以書面通知我檢查的日期和時間。',
        '',
        '以下是我方便的時間和聯絡方式：{{availability}}',
        '',
        '檢查後，請給我一份費用明細表，列出您打算扣款的任何維修或清潔項目。',
        '',
        '本信僅為要求進行檢查，並不表示我同意搬走，我也沒有放棄任何權利。請盡快回覆，以便我們及時安排。',
        '',
        '此致',
        '{{tenantName}}',
      ].join('\n'),
    },
    fil: {
      reviewedBy: 'ai-only',
      featuredHook:
        'Bago kayo lumipat, puwede kayong humiling ng inspeksiyon at ayusin ang mga problema bago ito ibawas sa inyong deposito.',
      title:
        'Aalis na ako sa inuupahan at gusto kong protektahan ang deposito ko',
      shortDescription:
        'Maaari kayong humiling ng inspeksiyon bago kayo umalis, para magkaroon kayo ng pagkakataong ayusin muna ang mga problema.',
      summary:
        'Maaari kayong humiling ng maagang pag-iikot sa bahay (paunang inspeksiyon o initial inspection) bago kayo umalis upang magkaroon kayo ng pagkakataong ayusin ang mga problema at protektahan ang inyong deposito. Kapag nagbigay kayo o ang inyong landlord ng abiso upang tapusin ang pangungupahan, dapat kayong abisuhan nang nakasulat ng landlord na may karapatan kayong humiling ng inspeksiyong ito at dumalo rito. Kung hihiling kayo nito, gagawin ito nang hindi mas maaga sa dalawang linggo bago magtapos ang pangungupahan o kontrata. Pagkatapos ng inspeksiyon, dapat magbigay sa inyo ang landlord ng detalyadong listahan (itemized statement) ng mga pagkukumpuni o paglilinis na balak nilang singilin, at maaari ninyong ayusin ang mga iyon bago kayo umalis. Sa pangkalahatan, hindi na maaaring magbawas kalaunan ang landlord sa deposito para sa pagkukumpuni o paglilinis na wala sa listahang iyon—maliban kung natakpan ito ng inyong mga gamit noong inspeksiyon o lumitaw ang mga problema pagkatapos nito.',
      keywords: [
        'paglipat',
        'aalis na',
        'inspeksiyon',
        'paunang inspeksiyon',
        'walk-through',
        'walkthrough',
        'protektahan ang deposito',
      ],
      eligibility: [
        'Nangungupahan kayo sa isang bahay sa California, at nagbigay kayo o ang inyong landlord ng abiso upang tapusin ang pangungupahan (o malapit nang magtapos ang inyong kontrata).',
      ],
      exceptions: [
        'Maaari pa ring maningil ang inyong landlord para sa mga problemang natakpan ng inyong mga gamit noong inspeksiyon, o para sa pinsalang nangyari pagkatapos nito.',
        'Hindi naaangkop ang mga tuntuning ito sa inspeksiyon sa ilang eviction dahil sa hindi nabayarang upa o paglabag sa kontrata.',
      ],
      questions: {
        tenantName: {
          label: 'Ang inyong buong pangalan',
        },
        landlordName: {
          label: 'Pangalan ng landlord o property manager',
        },
        unitAddress: {
          label: 'Address ng inyong tirahan',
        },
        inCalifornia: {
          label: 'Nasa California ba ang inuupahang bahay?',
        },
        movedOut: {
          label: 'Umalis na ba kayo sa inuupahan?',
        },
        endReason: {
          label: 'Paano magtatapos ang inyong pangungupahan?',
          helpText:
            'Kung nakatanggap kayo ng 3-day notice o mga papeles ng korte, piliin ang sagot na iyon kahit may natanggap din kayong ibang abiso, at humingi ng legal na tulong ngayon: tingnan ang gabay na “Nakatanggap ako ng abiso ng eviction o mga papeles ng korte.”',
          options: {
            'tenant-notice': 'Nagbigay ako ng abiso',
            'lease-end': 'Malapit nang magtapos ang kontrata ko',
            'landlord-notice':
              'Binigyan ako ng landlord ko ng 30-, 60- o 90-day notice',
            'three-day':
              'Nakatanggap ako ng 3-day notice o mga papeles ng korte',
            'none-yet': 'Wala pang nagbibigay ng abiso',
            other: 'Iba pa, o hindi ako sigurado',
          },
        },
        availability: {
          label:
            'Mga araw at oras na puwede kayo, at numero ng telepono o email para maiayos ito',
          helpText:
            'Lalabas ito sa sulat. Ipapadala ang sulat sa Ingles, kaya isulat ito sa Ingles kung kaya ninyo.',
        },
      },
      ruleExplanations: [
        'Saklaw lamang ng gabay na ito ang mga inuupahang bahay sa California.',
        'Ginagawa ang inspeksiyong ito bago kayo umalis. Kung nakaalis na kayo, gamitin ang gabay na “Hindi ibinalik ng landlord ko ang deposito ko” o “Binawasan ng landlord ko ang deposito ko para sa normal na pagkasira o pagkaluma.”',
        'Madalian ang 3-day notice o mga papeles ng korte: humingi ng legal na tulong ngayon, at huwag nang maghintay ng inspeksiyon. Maikli ang deadline sa pagsagot sa mga papeles ng korte. Maaaring hindi naaangkop ang mga tuntuning ito sa inspeksiyon kapag tinapos ang pangungupahan dahil sa mga dahilang ginagamitan ng 3-day notice (hindi nabayarang upa, paglabag sa kontrata, at mga katulad nito). Masasabi ito sa inyo ng isang abogado.',
        'Nagsisimula ang tungkulin ng inyong landlord na ialok ang inspeksiyon kapag nagbigay na kayo o ang inyong landlord ng abiso upang tapusin ang pangungupahan, o bago magtapos ang inyong kontrata. Bumalik kayo rito kapag nangyari na iyon.',
        'Kung maaari ninyong hilingin ang inspeksiyong ito ay depende sa kung paano magtatapos ang inyong pangungupahan. Matutulungan kayo ng isang tenant counselor na alamin ito.',
        'Hindi laging nangangahulugan ang isang abiso, o ang pagtatapos ng inyong kontrata, na kailangan ninyong umalis. Kausapin muna ang isang tenant counselor bago magpadala ng anuman, maliban kung sigurado kayong gusto ninyong umalis. Maaaring magmukhang pumapayag kayong umalis kapag humiling kayo ng inspeksiyon sa pag-alis. Tingnan ang gabay na “Nakatanggap ako ng abiso ng eviction o mga papeles ng korte.”',
        'Hindi laging nangangahulugan ang isang abiso, o ang pagtatapos ng inyong kontrata, na kailangan ninyong umalis. Kausapin muna ang isang tenant counselor bago magpadala ng anuman, maliban kung sigurado kayong gusto ninyong umalis. Maaaring magmukhang pumapayag kayong umalis kapag humiling kayo ng inspeksiyon sa pag-alis. Tingnan ang gabay na “Nakatanggap ako ng abiso ng eviction o mga papeles ng korte.”',
        'Maaari kayong humiling ng inspeksiyon bago kayo umalis at naroon kayo sa araw na iyon. Magagawa ito nang hindi mas maaga sa dalawang linggo bago magtapos ang inyong pangungupahan o kontrata. Pagkatapos, bibigyan kayo ng inyong landlord ng listahan ng balak nilang singilin, at maaari ninyong asikasuhin ang mga iyon bago kayo umalis, ayon sa pinapayagan ng inyong kontrata.',
      ],
      actionSteps: [
        {
          title: 'Humingi ng paunang inspeksiyon nang nakasulat',
          description:
            'Kapag nagbigay na kayo o ang inyong landlord ng abiso, o bago magtapos ang inyong kontrata, sumulat sa inyong landlord upang humiling ng paunang inspeksiyon at sabihing gusto ninyong naroon kayo. Maaari ninyong gamitin ang sulat sa inyong plano. Magagawa ang inspeksiyon nang hindi mas maaga sa dalawang linggo bago magtapos ang inyong pangungupahan o kontrata. Kung nakatanggap kayo ng 3-day notice o mga papeles ng korte, o ayaw ninyong umalis, humingi muna ng tulong legal bago magpadala ng anuman.',
        },
        {
          title: 'Magtakda ng oras',
          description:
            'Dapat subukan ninyo at ng inyong landlord na magkasundo sa petsa at oras. Kailangan kayong bigyan ng landlord ng nakasulat na abiso ng petsa at oras nang hindi bababa sa 48 oras bago ito, maliban kung pareho kayong pipirma ng waiver. Maaaring ituloy ang inspeksiyon naroon man kayo o wala, maliban kung bawiin muna ninyo ang inyong kahilingan.',
        },
        {
          title: 'Kunin ang nakasulat na listahan at ayusin ang makakaya ninyo',
          description:
            'Pagkatapos ng inspeksiyon, dapat magbigay sa inyo ang landlord ng detalyadong listahan ng mga pagkukumpuni o paglilinis na balak nilang singilin. Kung wala kayo roon, iiwan ang listahan sa loob ng bahay. Maaari ninyong kumpunihin o linisin ang mga iyon bago umalis, ayon sa pinapayagan ng inyong kontrata, upang maiwasan ang mga bawas.',
        },
        {
          title: 'Itago ang listahan',
          description:
            'Sa pangkalahatan, hindi na maaaring magbawas kalaunan ang landlord sa inyong deposito para sa pagkukumpuni o paglilinis na wala sa listahang iyon.',
        },
        {
          title: 'Kumuha ng sarili ninyong mga litrato pag-alis',
          description:
            'Kumuha ng litrato o video ng bawat kuwarto kapag ibinalik ninyo ang mga susi. Para sa mga pag-upang nagsimula noong o pagkatapos ng Hulyo 1, 2025, kailangang kumuha ng landlord ng mga litrato sa paglipat. Simula Abril 1, 2025, kailangan nilang kumuha ng litrato matapos ninyong ibalik ang bahay, bago ang anumang pagkukumpuni o paglilinis na ibabawas sa deposito, at matapos gawin ang trabahong iyon. Maliban kung may naaangkop na legal na eksepsiyon sa dokumentasyon, dapat ipadala ng landlord ang mga kinakailangang litrato kasama ng listahan ng mga singil.',
        },
        {
          title:
            'Kapag nagpasya na kayong umalis: ibigay nang nakasulat ang bago ninyong address',
          description:
            'Ipinapadala ang mga sulat tungkol sa inyong deposito sa address na ibinigay ninyo sa landlord. Kung wala kayong ibinigay, ipinapadala ang mga ito sa bahay na inalisan ninyo.',
        },
      ],
      evidenceChecklist: [
        'Ang inyong nakasulat na kahilingan para sa paunang inspeksiyon',
        'Ang listahan ng landlord ng mga iminungkahing pagkukumpuni o paglilinis mula sa inspeksiyon',
        'Mga resibo para sa anumang pagkukumpuni o paglilinis na ginawa ninyo mismo',
        'Mga litrato o video na may petsa ng bawat kuwarto nang umalis kayo',
        'Mga litrato mula sa landlord: mga litrato sa paglipat para sa mga pag-upang nagsimula noong o pagkatapos ng Hulyo 1, 2025, at mga litrato bago at pagkatapos ng bawas simula Abril 1, 2025 (Civil Code § 1950.5(g), (h)(2)(D))',
        'Patunay na ibinigay ninyo nang nakasulat ang bago ninyong mailing address',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Para kay: {{landlordName}}',
        'Paksa: Kahilingan para sa paunang inspeksiyon sa {{unitAddress}}',
        '',
        'Mahal na {{landlordName}},',
        '',
        'Ako po ang inyong tenant sa {{unitAddress}}. Sa ilalim ng California Civil Code section 1950.5(f), humihiling po ako ng paunang inspeksiyon ng unit bago magtapos ang pangungupahan. Gusto ko po sanang naroon ako.',
        '',
        'Sa pagkakaunawa ko po, magagawa ang inspeksiyon nang hindi mas maaga sa dalawang linggo bago magtapos ang pangungupahan, susubukan nating magkasundo sa petsa at oras, at bibigyan ninyo ako ng nakasulat na abiso ng petsa at oras nang hindi bababa sa 48 oras bago ito.',
        '',
        'Ito po ang mga oras na puwede ako at kung paano ako makokontak: {{availability}}',
        '',
        'Pagkatapos ng inspeksiyon, pakibigay po sa akin ang detalyadong listahan ng anumang pagkukumpuni o paglilinis na balak ninyong ibawas.',
        '',
        'Ang sulat na ito ay kahilingan lamang para sa inspeksiyon. Hindi po ito pagpayag na umalis, at wala po akong isinusukong karapatan. Pakisagot po sa lalong madaling panahon upang maitakda natin ito sa tamang oras.',
        '',
        'Lubos na gumagalang,',
        '{{tenantName}}',
      ].join('\n'),
    },
    vi: {
      reviewedBy: 'ai-only',
      featuredHook:
        'Trước khi dọn đi, quý vị có thể yêu cầu kiểm tra nhà và sửa các vấn đề trước khi bị trừ vào tiền đặt cọc.',
      title: 'Tôi sắp dọn ra và muốn bảo vệ tiền đặt cọc của mình',
      shortDescription:
        'Quý vị có thể yêu cầu kiểm tra nhà trước khi dọn ra để có cơ hội sửa chữa các vấn đề trước.',
      summary:
        'Quý vị có thể yêu cầu kiểm tra sơ bộ sớm (kiểm tra ban đầu / initial inspection) trước khi dọn ra để có cơ hội khắc phục các vấn đề và bảo vệ tiền đặt cọc của mình. Khi quý vị hoặc chủ nhà gửi thông báo chấm dứt việc thuê nhà, chủ nhà phải thông báo cho quý vị bằng văn bản rằng quý vị có quyền yêu cầu buổi kiểm tra này và có mặt tại đó. Nếu quý vị yêu cầu, buổi kiểm tra diễn ra không sớm hơn hai tuần trước khi kết thúc thời hạn thuê hoặc hợp đồng. Sau buổi kiểm tra, chủ nhà phải đưa cho quý vị bảng kê chi tiết (itemized statement) các khoản sửa chữa hoặc dọn dẹp dự kiến tính phí, và quý vị có thể tự xử lý những mục đó trước khi rời đi. Nói chung, chủ nhà không thể trừ tiền đặt cọc sau này cho những việc sửa chữa hay dọn dẹp không có trong danh sách đó—trừ khi chúng bị đồ đạc của quý vị che khuất trong buổi kiểm tra hoặc các vấn đề phát sinh sau đó.',
      keywords: [
        'dọn ra',
        'sắp dọn ra',
        'kiểm tra nhà',
        'kiểm tra ban đầu',
        'kiểm tra trước khi dọn ra',
        'walkthrough',
        'bảo vệ tiền đặt cọc',
      ],
      eligibility: [
        'Quý vị thuê nhà tại California, và quý vị hoặc chủ nhà đã gửi thông báo chấm dứt việc thuê nhà (hoặc hợp đồng thuê nhà sắp hết hạn).',
      ],
      exceptions: [
        'Chủ nhà vẫn có thể tính phí cho những vấn đề bị đồ đạc của quý vị che khuất trong buổi kiểm tra, hoặc cho hư hại xảy ra sau buổi kiểm tra.',
        'Các quy định kiểm tra này không áp dụng cho một số trường hợp trục xuất do không trả tiền thuê hoặc vi phạm hợp đồng.',
      ],
      questions: {
        tenantName: {
          label: 'Họ và tên đầy đủ của quý vị',
        },
        landlordName: {
          label: 'Tên chủ nhà hoặc người quản lý bất động sản',
        },
        unitAddress: {
          label: 'Địa chỉ nhà của quý vị',
        },
        inCalifornia: {
          label: 'Chỗ ở thuê đó có nằm ở California không?',
        },
        movedOut: {
          label: 'Quý vị đã dọn ra chưa?',
        },
        endReason: {
          label: 'Việc thuê nhà của quý vị sẽ kết thúc như thế nào?',
          helpText:
            'Nếu quý vị nhận được thông báo 3 ngày hoặc giấy tờ tòa án, hãy chọn câu trả lời đó ngay cả khi quý vị cũng nhận được thông báo khác, và tìm trợ giúp pháp lý ngay hôm nay: xem hướng dẫn “Tôi nhận được thông báo trục xuất hoặc giấy tờ tòa án”.',
          options: {
            'tenant-notice': 'Tôi đã gửi thông báo',
            'lease-end': 'Hợp đồng của tôi sắp hết hạn',
            'landlord-notice':
              'Chủ nhà đã gửi cho tôi thông báo 30, 60 hoặc 90 ngày',
            'three-day': 'Tôi nhận được thông báo 3 ngày hoặc giấy tờ tòa án',
            'none-yet': 'Chưa ai gửi thông báo',
            other: 'Trường hợp khác, hoặc tôi không chắc',
          },
        },
        availability: {
          label:
            'Ngày giờ thuận tiện cho quý vị, và số điện thoại hoặc email để hẹn',
          helpText:
            'Phần này sẽ được in trong thư. Lá thư được gửi bằng tiếng Anh, nên hãy viết phần này bằng tiếng Anh nếu có thể.',
        },
      },
      ruleExplanations: [
        'Hướng dẫn này chỉ áp dụng cho nhà thuê tại California.',
        'Buổi kiểm tra này diễn ra trước khi quý vị dọn ra. Nếu quý vị đã dọn ra, hãy dùng hướng dẫn “Chủ nhà giữ tiền đặt cọc của tôi” hoặc “Chủ nhà trừ tiền đặt cọc của tôi vì hao mòn tự nhiên”.',
        'Thông báo 3 ngày hoặc giấy tờ tòa án là việc khẩn cấp: hãy tìm trợ giúp pháp lý ngay hôm nay và đừng chờ buổi kiểm tra. Thời hạn phản hồi giấy tờ tòa án rất ngắn. Các quy định kiểm tra này có thể không áp dụng khi việc thuê nhà bị chấm dứt vì những lý do dùng thông báo 3 ngày (không trả tiền thuê, vi phạm hợp đồng và tương tự). Luật sư có thể cho quý vị biết.',
        'Nghĩa vụ của chủ nhà về việc đề nghị buổi kiểm tra bắt đầu khi quý vị hoặc chủ nhà gửi thông báo chấm dứt việc thuê nhà, hoặc trước khi hợp đồng hết hạn. Hãy quay lại khi điều đó đã xảy ra.',
        'Việc quý vị có thể yêu cầu buổi kiểm tra này hay không tùy thuộc vào cách việc thuê nhà kết thúc. Chuyên viên tư vấn cho người thuê nhà có thể giúp quý vị tìm hiểu.',
        'Nhận được thông báo, hoặc hợp đồng hết hạn, không phải lúc nào cũng có nghĩa là quý vị phải dọn đi. Hãy nói chuyện với chuyên viên tư vấn cho người thuê nhà trước khi gửi bất cứ điều gì, trừ khi quý vị chắc chắn muốn dọn đi. Yêu cầu kiểm tra trước khi dọn ra có thể trông giống như quý vị đồng ý dọn đi. Xem hướng dẫn “Tôi nhận được thông báo trục xuất hoặc giấy tờ tòa án”.',
        'Nhận được thông báo, hoặc hợp đồng hết hạn, không phải lúc nào cũng có nghĩa là quý vị phải dọn đi. Hãy nói chuyện với chuyên viên tư vấn cho người thuê nhà trước khi gửi bất cứ điều gì, trừ khi quý vị chắc chắn muốn dọn đi. Yêu cầu kiểm tra trước khi dọn ra có thể trông giống như quý vị đồng ý dọn đi. Xem hướng dẫn “Tôi nhận được thông báo trục xuất hoặc giấy tờ tòa án”.',
        'Quý vị có thể yêu cầu kiểm tra nhà trước khi dọn ra và có mặt tại đó. Buổi kiểm tra có thể diễn ra sớm nhất là hai tuần trước khi kết thúc thời hạn thuê hoặc hợp đồng. Sau đó, chủ nhà sẽ đưa cho quý vị danh sách những khoản họ dự kiến tính phí, và quý vị có thể xử lý những việc đó trước khi dọn đi, theo những gì hợp đồng cho phép.',
      ],
      actionSteps: [
        {
          title: 'Yêu cầu kiểm tra ban đầu bằng văn bản',
          description:
            'Khi quý vị hoặc chủ nhà đã gửi thông báo, hoặc trước khi hợp đồng hết hạn, hãy viết thư cho chủ nhà để yêu cầu buổi kiểm tra ban đầu và nói rõ quý vị muốn có mặt. Quý vị có thể dùng lá thư trong kế hoạch. Buổi kiểm tra có thể diễn ra sớm nhất là hai tuần trước khi kết thúc thời hạn thuê hoặc hợp đồng. Nếu quý vị nhận được thông báo 3 ngày hoặc giấy tờ tòa án, hoặc không muốn dọn đi, hãy tìm trợ giúp pháp lý trước khi gửi bất cứ thứ gì.',
        },
        {
          title: 'Hẹn giờ',
          description:
            'Quý vị và chủ nhà nên cố gắng thống nhất ngày giờ. Chủ nhà phải thông báo cho quý vị bằng văn bản về ngày giờ kiểm tra trước ít nhất 48 giờ, trừ khi cả hai bên cùng ký giấy từ bỏ quyền này. Buổi kiểm tra vẫn có thể diễn ra dù quý vị có mặt hay không, trừ khi quý vị rút lại yêu cầu trước đó.',
        },
        {
          title: 'Nhận danh sách bằng văn bản và sửa chữa những gì có thể',
          description:
            'Sau buổi kiểm tra, chủ nhà phải đưa cho quý vị bảng kê chi tiết các khoản sửa chữa hoặc dọn dẹp dự kiến tính phí. Nếu quý vị không có mặt, bảng kê sẽ được để lại trong nhà. Quý vị có thể tự sửa hoặc dọn những mục đó trước khi dọn ra, theo những gì hợp đồng cho phép, để tránh bị trừ tiền.',
        },
        {
          title: 'Giữ lại danh sách đó',
          description:
            'Nói chung, chủ nhà không thể trừ tiền đặt cọc sau này cho những việc sửa chữa hoặc dọn dẹp không nằm trong danh sách đó.',
        },
        {
          title: 'Tự chụp ảnh lúc dọn ra',
          description:
            'Chụp ảnh hoặc quay video mọi phòng khi quý vị trả chìa khóa. Đối với các hợp đồng thuê nhà bắt đầu từ ngày 1 tháng 7 năm 2025 trở đi, chủ nhà phải chụp ảnh lúc dọn vào. Từ ngày 1 tháng 4 năm 2025 trở đi, họ phải chụp ảnh sau khi quý vị bàn giao nhà, trước khi thực hiện việc sửa chữa hoặc dọn dẹp bị trừ vào tiền đặt cọc và sau khi hoàn tất công việc đó. Trừ khi có ngoại lệ pháp lý về chứng từ, chủ nhà phải gửi các ảnh bắt buộc kèm theo bảng kê các khoản khấu trừ.',
        },
        {
          title:
            'Khi quý vị đã quyết định dọn đi: cung cấp địa chỉ mới bằng văn bản',
          description:
            'Thư từ về tiền đặt cọc được gửi đến địa chỉ quý vị cung cấp cho chủ nhà. Nếu quý vị không cung cấp, thư sẽ được gửi đến nơi quý vị vừa dọn đi.',
        },
      ],
      evidenceChecklist: [
        'Yêu cầu bằng văn bản của quý vị về việc kiểm tra ban đầu',
        'Danh sách các khoản sửa chữa hoặc dọn dẹp dự kiến do chủ nhà lập từ buổi kiểm tra',
        'Biên lai cho bất kỳ việc sửa chữa hoặc dọn dẹp nào quý vị tự làm',
        'Ảnh hoặc video có ghi ngày của mọi phòng khi quý vị dọn ra',
        'Ảnh chụp của chủ nhà: ảnh lúc dọn vào đối với hợp đồng thuê nhà bắt đầu từ ngày 1 tháng 7 năm 2025 trở đi, và ảnh trước và sau cho các khoản khấu trừ từ ngày 1 tháng 4 năm 2025 trở đi (Civil Code § 1950.5(g), (h)(2)(D))',
        'Bằng chứng quý vị đã cung cấp địa chỉ nhận thư mới bằng văn bản',
      ],
      letterTemplate: [
        '{{today}}',
        '',
        'Kính gửi: {{landlordName}}',
        'Về việc: Yêu cầu kiểm tra ban đầu tại {{unitAddress}}',
        '',
        'Kính gửi {{landlordName}},',
        '',
        'Tôi là người thuê nhà của quý vị tại {{unitAddress}}. Theo điều 1950.5(f) Bộ luật Dân sự California (California Civil Code section 1950.5(f)), tôi yêu cầu kiểm tra ban đầu căn hộ trước khi việc thuê nhà kết thúc. Tôi muốn có mặt tại buổi kiểm tra.',
        '',
        'Theo tôi hiểu, buổi kiểm tra có thể diễn ra sớm nhất là hai tuần trước khi việc thuê nhà kết thúc, chúng ta cố gắng thống nhất ngày giờ, và quý vị thông báo cho tôi bằng văn bản về ngày giờ đó trước ít nhất 48 giờ.',
        '',
        'Đây là thời gian thuận tiện cho tôi và cách liên lạc với tôi: {{availability}}',
        '',
        'Sau buổi kiểm tra, xin vui lòng đưa cho tôi bảng kê chi tiết các khoản sửa chữa hoặc dọn dẹp mà quý vị dự kiến trừ vào tiền đặt cọc.',
        '',
        'Lá thư này chỉ là yêu cầu kiểm tra. Đây không phải là sự đồng ý dọn đi, và tôi không từ bỏ bất kỳ quyền nào. Xin vui lòng phản hồi sớm nhất có thể để chúng ta kịp sắp xếp.',
        '',
        'Trân trọng,',
        '{{tenantName}}',
      ].join('\n'),
    },
  },
  'deposit-too-high': {
    es: {
      reviewedBy: 'ai-only',
      title: 'Mi propietario me pide demasiado de depósito de seguridad',
      shortDescription:
        'En California, la mayoría de los depósitos de seguridad pedidos a partir del 1 de julio de 2024 tienen un límite de un mes de renta, con una excepción para propietarios pequeños.',
      summary:
        'Usted puede pedirle a su propietario por escrito que explique o reduzca el depósito solicitado, y pedirle a un consejero de inquilinos que lo revise. Según la sección 1950.5(c) del Código Civil de California (Civil Code § 1950.5(c), enmendada por la ley AB 12), si un propietario pide o cobra un depósito de seguridad a partir del 1 de julio de 2024, el depósito total por lo general no puede superar un mes de renta, además de la renta del primer mes. Este límite se aplica tanto a viviendas amuebladas como sin amueblar. Un propietario pequeño que califique solo puede pedir hasta dos meses de renta si cumple ambas condiciones: es una persona física (“natural person”) o una LLC cuyos miembros son todos personas físicas, y es dueño de no más de dos propiedades residenciales de renta con un total de no más de cuatro unidades ofrecidas en renta. Ciertos fideicomisos familiares cuentan como personas físicas bajo esta regla. La excepción para propietarios pequeños no se aplica si un posible inquilino es miembro de las fuerzas armadas. Como es posible que usted no sepa cómo posee la propiedad su propietario ni cuántas unidades tiene, pídale que lo aclare y haga que un consejero de inquilinos revise la solicitud.',
      keywords: [
        'depósito muy alto',
        'depósito excesivo',
        'límite del depósito',
        'AB 12',
        'un mes de renta',
        'dos meses de renta',
        'depósito de seguridad',
        'fianza',
      ],
      eligibility: [
        'Usted renta o está solicitando rentar una vivienda en California, y su propietario pidió o cobró un depósito de seguridad a partir del 1 de julio de 2024.',
      ],
      exceptions: [
        'Esta regla no se aplica a depósitos pedidos o cobrados antes del 1 de julio de 2024. Un depósito más antiguo no tiene que devolverse automáticamente solo por ser mayor que el límite nuevo.',
        'Para cobrar hasta dos meses de renta bajo la excepción de propietario pequeño, su propietario debe cumplir tanto la regla de propiedad como los límites de propiedades y unidades, y esta excepción no se aplica si un posible inquilino es miembro de las fuerzas armadas.',
        'La ley permite por separado el pago adelantado de al menos seis meses de renta en un contrato de seis meses o más, así como ciertos cargos acordados entre usted y su propietario por cambios que usted pida (que no sean limpieza ni reparaciones que correspondan al inquilino anterior). Hable con un consejero de inquilinos antes de aceptar esto.',
      ],
      actionSteps: [
        {
          title: 'Guarde las fechas de la solicitud y del pago',
          description:
            'Conserve el anuncio de renta, el contrato, la solicitud del depósito y los recibos. Anote tanto la fecha en que su propietario pidió el depósito como la fecha en que usted lo pagó: el límite actual no se aplica a depósitos pedidos o cobrados antes del 1 de julio de 2024.',
        },
        {
          title: 'Sume el depósito total y revise cualquier excepción',
          description:
            'Sume cada cargo inicial o depósito que funcione como garantía y compárelo con su renta mensual. El límite habitual es un mes de renta además de la renta del primer mes. Si su propietario dice que aplica la excepción de dos meses para propietarios pequeños, pregunte bajo qué tipo de propiedad es dueño y cuántas propiedades y unidades de renta posee en total. Si un posible inquilino es miembro de las fuerzas armadas, pídale a un consejero de inquilinos que revise cualquier excepción alegada.',
        },
        {
          title: 'Pida por escrito una explicación o un depósito menor',
          description:
            'Escríbale a su propietario con los montos y las fechas, y pregúntele cómo se ajusta el depósito a Civil Code § 1950.5(c). Lleve cualquier excepción alegada o solicitud inusual de renta adelantada a un consejero de inquilinos antes de decidir qué hacer.',
        },
      ],
      evidenceChecklist: [
        'El anuncio de renta y el contrato que muestran la renta y cada depósito o cargo',
        'Solicitudes de depósito con fecha y recibos de pago',
        'Cualquier explicación por escrito de su propietario sobre su forma de propiedad o la excepción alegada',
        'Cualquier acuerdo sobre renta adelantada o cambios que usted solicitó en la vivienda',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '房東要求的押金過高',
      shortDescription:
        '在加州，2024 年 7 月 1 日或之後要求收取的押金一般以一個月租金為上限，小型房東例外。',
      summary:
        '您可以書面要求房東解釋或調低押金金額，並請租客輔導員幫您審閱。根據經 AB 12 修訂的加州民法第 1950.5(c) 條（Civil Code § 1950.5(c)），如果房東在 2024 年 7 月 1 日或之後要求或收取押金，除首月租金外，押金總額一般不得超過一個月租金。此上限同時適用於附家具和不附家具的住所。符合資格的小型房東只有在同時符合以下兩項條件時，才可要求最高兩個月租金的押金：房東為自然人（個人），或成員全為自然人的有限責任公司 (LLC)；且名下擁有的住宅出租物業不超過兩處、供出租的住宅單位總數不超過四個。某些家庭信託在此規定下視為自然人。如果準租客是軍人（服役人員），小型房東例外則不適用。由於您未必清楚房東的業權形式或名下單位總數，請要求房東書面說明，並交由租客輔導員審閱該要求。',
      keywords: [
        '押金過高',
        '押金太貴',
        '按金上限',
        '押金上限',
        'AB 12',
        '一個月租金',
        '兩個月租金',
        '押金',
        '按金',
      ],
      eligibility: [
        '您在加州租屋或正在申請租屋，且房東在 2024 年 7 月 1 日或之後要求或收取了押金。',
      ],
      exceptions: [
        '此規定不適用於 2024 年 7 月 1 日之前要求或收取的押金。舊押金不會只因高於新上限而自動獲退還。',
        '房東必須同時符合業權形式和物業／單位總數限制，才可根據小型房東例外收取最高兩個月租金；此外，若準租客是軍人，該例外不適用。',
        '法律另行允許在六個月或以上的租約中預付至少六個月租金，以及您與房東雙方同意、就您要求改動住所所收取的特定費用（不包括應由前租客負擔的清潔或維修）。同意前請先諮詢租客輔導員。',
      ],
      actionSteps: [
        {
          title: '保存要求與付款日期記錄',
          description:
            '保留招租廣告、租約、押金要求及收據。記下房東要求支付押金的日期以及您實際付款的日期——現行上限不適用於 2024 年 7 月 1 日之前要求或收取的押金。',
        },
        {
          title: '計算押金總額並核對任何例外情況',
          description:
            '將所有具押金性質的預付費用或押金加總，並與您的月租比較。除首月租金外，一般上限為一個月租金。如果房東聲稱適用兩個月的小型房東例外，請詢問該物業的業權形式，以及其名下共擁有多少處出租物業和多少個出租單位。如果準租客是軍人，請租客輔導員審核房東所主張的任何例外情況。',
        },
        {
          title: '以書面要求解釋或調低押金',
          description:
            '寫信給房東列出金額和日期，並詢問該押金如何符合 Civil Code § 1950.5(c)。在決定如何回應之前，請將房東主張的任何例外情況或不尋常的預付租金要求帶給租客輔導員檢視。',
        },
      ],
      evidenceChecklist: [
        '列明租金及每筆押金或費用的招租廣告與租約',
        '附有日期的押金要求與付款收據',
        '房東就其業權形式或所主張例外情況提供的任何書面說明',
        '任何關於預付租金或您要求改動住所的協議',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title: 'Masyadong mataas ang hinihinging deposito ng landlord ko',
      shortDescription:
        'Sa California, karamihan sa mga deposito (security deposit) na hiningi noong o pagkatapos ng Hulyo 1, 2024 ay may limitasyong katumbas ng isang buwang upa, maliban sa eksepsiyon para sa maliliit na landlord.',
      summary:
        'Maaari kayong humiling nang nakasulat sa inyong landlord na ipaliwanag o babaan ang hinihinging deposito, at ipasuri ito sa isang tenant counselor. Sa ilalim ng California Civil Code § 1950.5(c) (inamyendahan ng AB 12), kung humingi o kumolekta ang landlord ng deposito (security deposit) noong o pagkatapos ng Hulyo 1, 2024, ang kabuuang deposito ay karaniwang hindi maaaring lumampas sa isang buwang upa—bukod pa sa upa para sa unang buwan. Ang limitasyong ito ay naaangkop sa parehong may kasangkapan (furnished) at walang kasangkapang (unfurnished) tirahan. Ang kwalipikadong maliit na landlord ay maaari lamang humingi nang hanggang dalawang buwang upa kung matutugunan nila ang parehong patakaran: sila ay isang indibidwal na tao (“natural person”) o isang LLC na binubuo lamang ng mga indibidwal na tao, at nagmamay-ari sila ng hindi hihigit sa dalawang paupahang ari-ariang pantirahan na may hindi hihigit sa apat na paupahang unit sa kabuuan. Ang ilang family trust ay itinuturing na indibidwal na tao sa ilalim ng patakarang ito. Hindi naaangkop ang eksepsiyon para sa maliit na landlord kung ang nag-aaplay na uupa ay isang miyembro ng militar (service member). Dahil maaaring hindi ninyo alam kung paano pagmamay-ari ng landlord ang ari-arian o kung ilang unit ang pagmamay-ari nila, hilingin sa kanilang linawin ito at ipasuri ang kahilingan sa isang tenant counselor.',
      keywords: [
        'masyadong mataas na deposito',
        'malaking deposito',
        'limitasyon sa deposito',
        'AB 12',
        'isang buwang upa',
        'dalawang buwang upa',
        'security deposit cap',
        'deposito',
      ],
      eligibility: [
        'Nangungupahan kayo o nag-aaplay upang umupa ng bahay sa California, at humingi o kumolekta ang landlord ng deposito noong o pagkatapos ng Hulyo 1, 2024.',
      ],
      exceptions: [
        'Hindi naaangkop ang tuntuning ito sa mga depositong hiningi o kinolekta bago ang Hulyo 1, 2024. Hindi awtomatikong kailangang ibalik ang mas lumang deposito dahil lamang mas mataas ito sa bagong limitasyon.',
        'Upang makapaningil ng hanggang dalawang buwang upa sa ilalim ng eksepsiyon para sa maliit na landlord, dapat matugunan ng landlord ang parehong tuntunin sa pagmamay-ari at mga limitasyon sa ari-arian/unit—at hindi naaangkop ang eksepsiyong ito kung ang nag-aaplay na uupa ay isang miyembro ng militar (service member).',
        'Hiwalay na pinapayagan ng batas ang paunang bayad ng hindi bababa sa anim na buwang upa para sa kontratang anim na buwan o mas matagal, at ilang bayaring napagkasunduan ninyo ng landlord para sa mga pagbabagong hiniling ninyo (bukod sa paglilinis o pagkukumpuni na dapat singilin sa naunang umupa). Makipag-usap sa isang tenant counselor bago sumang-ayon sa mga ito.',
      ],
      actionSteps: [
        {
          title: 'Itago ang mga petsa ng kahilingan at pagbabayad',
          description:
            'Itago ang listing ng paupahan, kontrata ng upa, kahilingan para sa deposito, at mga resibo. Tandaan pareho ang petsa nang hingin ng landlord ang deposito at ang petsa nang bayaran ninyo ito—hindi saklaw ng kasalukuyang limitasyon ang mga depositong hiningi o kinolekta bago ang Hulyo 1, 2024.',
        },
        {
          title:
            'Kwentahin ang kabuuang deposito at suriin ang anumang eksepsiyon',
          description:
            'Pagsamahin ang bawat paunang bayarin o deposito na nagsisilbing security at ikumpara ito sa inyong buwanang upa. Ang karaniwang limitasyon ay isang buwang upa bukod pa sa upa sa unang buwan. Kung sinasabi ng landlord na naaangkop ang dalawang-buwang eksepsiyon para sa maliit na landlord, tanungin kung paano pagmamay-ari ang ari-arian at kung ilang paupahang ari-arian at unit ang pagmamay-ari nila sa kabuuan. Kung ang nag-aaplay na uupa ay isang miyembro ng militar, ipasuri sa isang tenant counselor ang anumang inaangking eksepsiyon.',
        },
        {
          title: 'Humingi nang nakasulat ng paliwanag o mas mababang deposito',
          description:
            'Sumulat sa inyong landlord kasama ang mga halaga at petsa, at tanungin kung paano umaayon ang deposito sa Civil Code § 1950.5(c). Dalhin sa isang tenant counselor ang anumang inaangking eksepsiyon o hindi pangkaraniwang hiling na paunang upa bago magdesisyon kung ano ang gagawin.',
        },
      ],
      evidenceChecklist: [
        'Ang listing ng paupahan at kontrata na nagpapakita ng upa at bawat deposito o fee',
        'Mga may petsang kahilingan sa deposito at mga resibo ng pagbabayad',
        'Anumang nakasulat na paliwanag mula sa landlord tungkol sa kanilang pagmamay-ari o inaangking eksepsiyon',
        'Anumang kasunduan para sa paunang upa o mga pagbabagong hiniling ninyo sa bahay',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title: 'Chủ nhà đòi tiền đặt cọc quá cao',
      shortDescription:
        'Tại California, hầu hết các khoản tiền đặt cọc được yêu cầu từ ngày 1 tháng 7 năm 2024 trở đi bị giới hạn tối đa bằng một tháng tiền thuê nhà, trừ trường hợp ngoại lệ cho chủ nhà nhỏ.',
      summary:
        'Quý vị có thể gửi văn bản yêu cầu chủ nhà giải thích hoặc giảm số tiền đặt cọc, và nhờ chuyên viên tư vấn cho người thuê nhà xem xét. Theo điều 1950.5(c) Bộ luật Dân sự California (Civil Code § 1950.5(c), sửa đổi bởi đạo luật AB 12), nếu chủ nhà yêu cầu hoặc thu tiền đặt cọc từ ngày 1 tháng 7 năm 2024 trở đi, tổng tiền đặt cọc thông thường không được vượt quá một tháng tiền thuê—ngoài tiền thuê tháng đầu tiên. Giới hạn này áp dụng cho cả nhà có nội thất và không có nội thất. Chủ nhà nhỏ đủ điều kiện chỉ được đòi tối đa hai tháng tiền thuê nếu đáp ứng cả hai điều kiện: họ là cá nhân (“natural person”) hoặc công ty trách nhiệm hữu hạn (LLC) mà tất cả thành viên đều là cá nhân, và họ sở hữu không quá hai bất động sản nhà ở cho thuê với tổng cộng không quá bốn căn hộ cho thuê. Một số quỹ tín thác gia đình (family trust) được tính là cá nhân theo quy định này. Ngoại lệ dành cho chủ nhà nhỏ không áp dụng nếu người nộp đơn thuê nhà là quân nhân (service member). Vì quý vị có thể không biết chủ nhà đứng tên sở hữu theo hình thức nào hoặc họ có bao nhiêu căn hộ, hãy yêu cầu họ làm rõ và nhờ chuyên viên tư vấn cho người thuê nhà xem lại yêu cầu đó.',
      keywords: [
        'tiền đặt cọc quá cao',
        'đặt cọc quá nhiều',
        'giới hạn tiền cọc',
        'AB 12',
        'một tháng tiền thuê',
        'hai tháng tiền thuê',
        'tiền đặt cọc',
        'tiền cọc',
      ],
      eligibility: [
        'Quý vị đang thuê hoặc đang nộp đơn thuê nhà tại California, và chủ nhà yêu cầu hoặc thu tiền đặt cọc từ ngày 1 tháng 7 năm 2024 trở đi.',
      ],
      exceptions: [
        'Quy định này không áp dụng cho tiền đặt cọc được yêu cầu hoặc thu trước ngày 1 tháng 7 năm 2024. Khoản đặt cọc cũ hơn không tự động phải hoàn lại chỉ vì cao hơn mức giới hạn mới.',
        'Để thu tối đa hai tháng tiền thuê theo ngoại lệ dành cho chủ nhà nhỏ, chủ nhà phải đáp ứng cả quy định về hình thức sở hữu lẫn giới hạn số bất động sản/căn hộ—và ngoại lệ này không áp dụng nếu người nộp đơn thuê nhà là quân nhân (service member).',
        'Luật cho phép riêng việc trả trước ít nhất sáu tháng tiền thuê đối với hợp đồng thuê nhà từ sáu tháng trở lên, cũng như một số khoản phí do quý vị và chủ nhà thỏa thuận cho những thay đổi mà quý vị yêu cầu (ngoài việc dọn dẹp hoặc sửa chữa vốn thuộc trách nhiệm của người thuê nhà trước). Hãy trao đổi với chuyên viên tư vấn cho người thuê nhà trước khi đồng ý các điều khoản này.',
      ],
      actionSteps: [
        {
          title: 'Lưu giữ ngày yêu cầu và ngày thanh toán',
          description:
            'Giữ lại tin đăng cho thuê, hợp đồng thuê nhà, yêu cầu đóng tiền đặt cọc và các biên lai. Ghi rõ cả ngày chủ nhà yêu cầu tiền đặt cọc lẫn ngày quý vị thanh toán—mức giới hạn hiện tại không áp dụng cho tiền đặt cọc được yêu cầu hoặc thu trước ngày 1 tháng 7 năm 2024.',
        },
        {
          title: 'Cộng tổng tiền đặt cọc và kiểm tra mọi ngoại lệ',
          description:
            'Cộng tất cả các khoản phí trả trước hoặc tiền đặt cọc mang tính chất đặt cọc và so sánh với tiền thuê hằng tháng của quý vị. Mức giới hạn thông thường là một tháng tiền thuê ngoài tiền thuê tháng đầu tiên. Nếu chủ nhà nói rằng ngoại lệ hai tháng dành cho chủ nhà nhỏ được áp dụng, hãy hỏi hình thức sở hữu bất động sản và tổng số bất động sản cũng như căn hộ cho thuê mà họ sở hữu. Nếu người nộp đơn thuê nhà là quân nhân, hãy nhờ chuyên viên tư vấn cho người thuê nhà xem xét bất kỳ ngoại lệ nào mà chủ nhà nêu ra.',
        },
        {
          title: 'Gửi văn bản yêu cầu giải thích hoặc giảm tiền đặt cọc',
          description:
            'Viết thư cho chủ nhà nêu rõ các khoản tiền cùng ngày tháng, và hỏi số tiền đặt cọc đó phù hợp thế nào với Civil Code § 1950.5(c). Hãy mang bất kỳ ngoại lệ nào chủ nhà nêu ra hoặc yêu cầu trả trước tiền thuê bất thường nào đến gặp chuyên viên tư vấn cho người thuê nhà trước khi quyết định cách xử lý.',
        },
      ],
      evidenceChecklist: [
        'Tin đăng cho thuê và hợp đồng ghi rõ tiền thuê cùng mọi khoản đặt cọc hoặc lệ phí',
        'Các yêu cầu đóng tiền đặt cọc có ghi ngày và biên lai thanh toán',
        'Mọi giải thích bằng văn bản của chủ nhà về hình thức sở hữu hoặc ngoại lệ họ nêu ra',
        'Mọi thỏa thuận về việc trả trước tiền thuê hoặc các thay đổi quý vị yêu cầu đối với căn nhà',
      ],
    },
  },
};
