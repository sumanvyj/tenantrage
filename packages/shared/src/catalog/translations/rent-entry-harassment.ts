// Translations for the rent-entry-harassment slice, keyed by issue id. Merged into the
// issues in ../index.ts. English in the issue itself is the source of truth.

import type { IssueTranslations } from './types.ts';

export const translations: IssueTranslations = {
  'rent-increase-notice': {
    es: {
      reviewedBy: 'ai-only',
      title:
        'Mi propietario me subió la renta por mensaje de texto o sin suficiente aviso',
      shortDescription:
        'En California, su propietario debe darle aviso por escrito antes de subir la renta: al menos 30 días para aumentos del 10% o menos, y al menos 90 días para aumentos mayores del 10%.',
      summary:
        'Verifique si su aviso de aumento de renta está por escrito y si le da suficiente tiempo. Según Civil Code § 827, si usted tiene un contrato mes a mes, semana a semana u otro alquiler periódico (un alquiler que se renueva automáticamente sin fecha fija de término), su propietario debe entregarle un aviso por escrito en persona o por correo postal; una llamada, un mensaje de texto o un correo electrónico no son suficientes. Debe recibir al menos 30 días de aviso para un aumento del 10% o menos, o al menos 90 días para más del 10%, contando cualquier otro aumento en los 12 meses anteriores a la fecha en que entra en vigor la nueva renta. Si el aviso se envía por correo postal, las reglas del correo pueden agregar días adicionales. Un cambio de renta debido a una recertificación de ingresos o composición familiar (una revisión oficial de sus ingresos o de quiénes viven en su hogar) exigida por la ley tiene una excepción de 30 días. Dar un aviso correcto no le permite a su propietario incumplir su contrato ni cobrar más de lo que permite un límite de renta.',
      keywords: [
        'aumento de renta',
        'subida de renta',
        'aviso de aumento',
        'aviso de 30 días',
        'aviso de 90 días',
        'aumento por texto',
        'aumento por mensaje',
        'aumento por correo electrónico',
        'me subieron la renta',
        'notificación',
      ],
      eligibility: [
        'Usted alquila una vivienda en California con un contrato semana a semana, mes a mes u otro alquiler periódico (que se renueva automáticamente) cubierto por Civil Code § 827.',
      ],
      exceptions: [
        'Civil Code § 827(b) cubre los alquileres periódicos, como los contratos mes a mes. Si usted tiene un contrato de plazo fijo (por ejemplo, un contrato de un año), pregúntele a un consejero de inquilinos qué reglas se aplican.',
        'Si su renta cambia debido a una recertificación de ingresos o composición familiar exigida por la ley, se aplica la regla de aviso de 30 días en lugar de la de 90 días.',
        'Los avisos enviados por correo postal siguen Code of Civil Procedure § 1013, que puede agregar días adicionales. No cuente solo desde la fecha en que el aviso llegó a su buzón; pregúntele a un consejero cómo contar los días.',
        'Otra ley, reglamento, acuerdo regulatorio registrado o contrato (como su contrato de alquiler) puede exigir un plazo de aviso más largo.',
        'Aunque el aviso sea correcto y a tiempo, su propietario igual no puede subir la renta por encima de ningún límite de renta que se aplique a su vivienda.',
      ],
      actionSteps: [
        {
          title: 'Verifique que el aviso esté por escrito',
          description:
            'Su propietario debe entregarle un aviso formal por escrito del aumento de renta. Una llamada telefónica, un mensaje de texto o un correo electrónico diciendo que la renta va a subir no es suficiente.',
        },
        {
          title: 'Cuente con cuidado los días de aviso',
          description:
            'En alquileres periódicos, revise el aumento propuesto junto con todos los demás aumentos de los 12 meses anteriores a su fecha de entrada en vigor. Un aumento total del 10% o menos generalmente requiere al menos 30 días de aviso, y más del 10% generalmente requiere al menos 90 días. Pregúntele a un consejero de inquilinos cómo contar los días para avisos enviados por correo, recertificaciones obligatorias o plazos de aviso más largos en su contrato u otro acuerdo.',
        },
        {
          title: 'Hable con un consejero si el aviso no cumple',
          description:
            'Si el aviso no estuvo por escrito o no dio suficientes días, hable con un consejero de inquilinos o un abogado sobre sus opciones antes de decidir qué hacer.',
        },
      ],
      evidenceChecklist: [
        'El aviso o mensaje de aumento de renta, con la fecha en que lo recibió (y el sobre, si llegó por correo postal)',
        'Su contrato de alquiler y comprobante del monto actual de su renta',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '我的房東用短訊加租，或沒有給予足夠的通知期',
      shortDescription:
        '在加州，房東加租前必須給予書面通知：加幅 10% 或以下至少須提前 30 天，加幅超過 10% 至少須提前 90 天。',
      summary:
        '請先核對您的加租通知是否為書面形式，以及通知期是否足夠。根據 Civil Code § 827，如果您屬於按月、按週或其他定期續約（沒有固定結束日期、會自動續期的租約），房東必須親自遞交或以郵寄方式給予書面通知——打電話、發短訊或電郵並不足夠。加幅為 10% 或以下時，至少須提前 30 天通知；超過 10% 時，至少須提前 90 天通知，並須將新租金生效前 12 個月內的其他加租一併計算在內。如果通知以郵寄方式送達，郵寄規則可能會增加額外的通知天數。因法律規定的收入或家庭成員資格重審（官方審核您的收入或住戶成員）而引起的租金變動，適用 30 天通知的例外規定。即使通知合乎規定，房東也不得違反您的租約，或收取超過適用租金上限的金額。',
      keywords: [
        '加租通知',
        '加租',
        '漲租',
        '30天通知',
        '90天通知',
        '短訊加租',
        '簡訊加租',
        '電郵加租',
        '書面通知',
        '通知期不足',
      ],
      eligibility: [
        '您在加州租住房屋，且屬於受 Civil Code § 827 涵蓋的按週、按月或其他定期續約（自動續期）租賃。',
      ],
      exceptions: [
        'Civil Code § 827(b) 涵蓋定期續約（例如按月租約）。如果您簽的是固定期限租約（例如一年期租約），請向租客輔導員查詢適用規則。',
        '如果您的租金變動是因法律規定的收入或家庭成員資格重審所引起，則適用 30 天通知規則，而非 90 天規則。',
        '郵寄送達的通知須遵守 Code of Civil Procedure § 1013，這可能會增加額外天數。不要只從通知寄到您信箱的那一天開始算起，請向租客輔導員詢問如何計算天數。',
        '其他法律、法規、已登記的監管協議或合約（例如您的租約）可能要求更長的通知期。',
        '即使通知合乎規定且準時送達，房東仍然不能將租金提高到超過適用於您住所的租金上限。',
      ],
      actionSteps: [
        {
          title: '核對通知是否為書面形式',
          description:
            '房東必須向您遞交正式的書面加租通知。只透過電話、短訊或電郵通知要加租並不足夠。',
        },
        {
          title: '仔細計算通知天數',
          description:
            '對於定期續約，請將擬議加租與其生效前 12 個月內的所有其他加租一併核對。總加幅 10% 或以下一般至少需要 30 天通知，超過 10% 一般至少需要 90 天通知。有關郵寄通知、法定資格重審，或租約及其他協議中較長通知期的計算方式，請諮詢租客輔導員。',
        },
        {
          title: '如果通知不符合規定，請向輔導員諮詢',
          description:
            '如果通知不是書面形式或天數不足，請在決定怎麼做之前，先與租客輔導員或律師討論您的選擇。',
        },
      ],
      evidenceChecklist: [
        '加租通知或訊息，並記錄您收到的日期（若是郵寄，請連同信封一起保留）',
        '您的租約以及目前租金金額的證明',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title:
        'Nagtaas ng upa ang landlord ko sa pamamagitan ng text, o kulang ang abiso',
      shortDescription:
        'Sa California, kailangang magbigay ng nakasulat na abiso ang landlord ninyo bago magtaas ng upa: hindi bababa sa 30 araw para sa pagtaas na 10% o mas mababa, at hindi bababa sa 90 araw kung higit sa 10%.',
      summary:
        'Suriin kung nakasulat ang abiso ng pagtaas ng upa at kung sapat ang binigay na panahon. Sa ilalim ng Civil Code § 827, kung kayo ay nangungupahan nang buwan-buwan (month-to-month), lingguhan, o iba pang periodic tenancy (pangungupahang kusang nagre-renew na walang nakatakdang petsa ng pagtatapos), kailangang magbigay ang landlord ninyo ng nakasulat na abiso nang personal o sa pamamagitan ng koreo—hindi sapat ang tawag, text, o email. Dapat kayong makatanggap ng hindi bababa sa 30 araw na abiso para sa pagtaas na 10% o mas mababa, o hindi bababa sa 90 araw para sa higit sa 10%, kasama ang anumang iba pang pagtaas ng upa sa loob ng 12 buwan bago magkabisa ang bagong upa. Kung ipinadala ito sa koreo, maaaring magdagdag ng karagdagang araw ang mga patakaran sa koreo. Ang pagbabago ng upa dahil sa recertification ng kita o komposisyon ng pamilya (opisyal na pagsusuri ng inyong kita o mga kasama sa bahay) na itinatakda ng batas ay may 30-araw na eksepsiyon. Hindi pinahihintulutan ng tamang abiso ang landlord ninyo na labagin ang inyong kontrata (lease) o maningil nang higit sa pinapayagang limitasyon sa upa.',
      keywords: [
        'pagtaas ng upa',
        'taas upa',
        'rent increase',
        'abiso ng pagtaas ng upa',
        '30 araw na abiso',
        '90 araw na abiso',
        'nagtaas ng upa sa text',
        'email rent increase',
        'walang abiso',
        'kulang ang notice',
      ],
      eligibility: [
        'Nangungupahan kayo sa California nang lingguhan, buwan-buwan, o iba pang periodic tenancy (kusang nagre-renew) na saklaw ng Civil Code § 827.',
      ],
      exceptions: [
        'Saklaw ng Civil Code § 827(b) ang mga periodic tenancy, tulad ng buwan-buwang pangungupahan. Kung mayroon kayong fixed-term lease (tulad ng isang taong kontrata), magtanong sa isang tenant counselor kung anong mga patakaran ang naaangkop.',
        'Kung nagbago ang inyong upa dahil sa recertification ng kita o komposisyon ng pamilya na itinatakda ng batas, ang 30-araw na patakaran sa abiso ang naaangkop sa halip na 90 araw.',
        'Ang mga abisong ipinadala sa koreo ay sumusunod sa Code of Civil Procedure § 1013, na maaaring magdagdag ng karagdagang araw. Huwag lamang magbilang mula sa petsa kung kailan dumating ang abiso sa inyong mailbox—magtanong sa isang counselor kung paano bibilangin ang mga araw.',
        'Maaaring magtakda ng mas mahabang panahon ng abiso ang ibang batas, regulasyon, nakatalang kasunduang pangregulasyon (recorded regulatory agreement), o kontrata (tulad ng inyong lease).',
        'Kahit tama at nasa oras ang abiso, hindi pa rin maaaring itaas ng landlord ninyo ang upa nang higit sa anumang limitasyon sa upa na naaangkop sa inyong tirahan.',
      ],
      actionSteps: [
        {
          title: 'Tiyaking nakasulat ang abiso',
          description:
            'Kailangang magbigay ang landlord ninyo ng pormal at nakasulat na abiso tungkol sa pagtaas ng upa. Hindi sapat ang tawag sa telepono, text, o email na nagsasabing tataas ang upa.',
        },
        {
          title: 'Bilangin nang mabuti ang mga araw ng abiso',
          description:
            'Para sa mga periodic tenancy, suriin ang iminungkahing pagtaas kasama ng lahat ng iba pang pagtaas sa loob ng 12 buwan bago ito magkabisa. Ang kabuuang pagtaas na 10% o mas mababa ay karaniwang nangangailangan ng hindi bababa sa 30 araw na abiso, at ang higit sa 10% ay karaniwang nangangailangan ng hindi bababa sa 90 araw. Magtanong sa isang tenant counselor kung paano bibilangin ang mga araw para sa mga abisong ipinadala sa koreo, kinakailangang recertification, o mas mahabang panahon ng abiso sa inyong lease o ibang kasunduan.',
        },
        {
          title: 'Kausapin ang isang counselor kung kulang ang abiso',
          description:
            'Kung hindi nakasulat ang abiso o kulang ang ibinigay na araw, kausapin ang isang tenant counselor o abogado tungkol sa inyong mga opsyon bago kayo magpasya kung ano ang gagawin.',
        },
      ],
      evidenceChecklist: [
        'Ang abiso o mensahe ng pagtaas ng upa, kasama ang petsa kung kailan ninyo ito natanggap (at ang sobre, kung dumating ito sa koreo)',
        'Ang inyong kontrata (lease) at patunay ng kasalukuyang halaga ng inyong upa',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title:
        'Chủ nhà tăng tiền thuê nhà qua tin nhắn hoặc không báo trước đủ ngày',
      shortDescription:
        'Tại California, chủ nhà phải gửi thông báo bằng văn bản trước khi tăng tiền thuê nhà: ít nhất 30 ngày nếu tăng từ 10% trở xuống, và ít nhất 90 ngày nếu tăng hơn 10%.',
      summary:
        'Hãy kiểm tra xem thông báo tăng tiền thuê nhà có được lập bằng văn bản và báo trước đủ ngày hay không. Theo Civil Code § 827, nếu quý vị thuê theo tháng, theo tuần hoặc theo chu kỳ định kỳ khác (hợp đồng tự động gia hạn, không có ngày kết thúc cố định), chủ nhà phải trao thông báo bằng văn bản tận tay hoặc gửi qua đường bưu điện—gọi điện, nhắn tin hay gửi email là chưa đủ. Quý vị phải nhận được thông báo trước ít nhất 30 ngày cho mức tăng từ 10% trở xuống, hoặc ít nhất 90 ngày cho mức tăng hơn 10%, tính gộp mọi lần tăng khác trong vòng 12 tháng trước ngày mức tiền thuê mới có hiệu lực. Nếu thông báo được gửi qua bưu điện, quy định bưu chính có thể cộng thêm ngày. Mức thay đổi tiền thuê do tái thẩm định thu nhập hoặc thành phần hộ gia đình (cuộc rà soát chính thức về thu nhập hoặc người ở trong hộ) theo yêu cầu của luật có ngoại lệ là 30 ngày. Thông báo đúng quy định không cho phép chủ nhà vi phạm hợp đồng thuê nhà hoặc thu vượt quá giới hạn tiền thuê được áp dụng.',
      keywords: [
        'tăng tiền thuê nhà',
        'thông báo tăng tiền nhà',
        'tăng tiền nhà qua tin nhắn',
        'thông báo 30 ngày',
        'thông báo 90 ngày',
        'tăng giá thuê',
        'báo trước không đủ ngày',
        'tăng tiền thuê qua email',
        'thông báo bằng văn bản',
      ],
      eligibility: [
        'Quý vị thuê nhà ở California theo hợp đồng từng tuần, từng tháng hoặc hợp đồng định kỳ khác (tự động gia hạn) thuộc phạm vi điều chỉnh của Civil Code § 827.',
      ],
      exceptions: [
        'Civil Code § 827(b) áp dụng cho hợp đồng thuê định kỳ, như thuê từng tháng. Nếu quý vị có hợp đồng thuê có thời hạn cố định (chẳng hạn hợp đồng một năm), hãy hỏi chuyên viên tư vấn cho người thuê nhà xem quy định nào được áp dụng.',
        'Nếu tiền thuê nhà của quý vị thay đổi do việc tái thẩm định thu nhập hoặc thành phần hộ gia đình theo yêu cầu của luật, quy tắc báo trước 30 ngày sẽ được áp dụng thay vì 90 ngày.',
        'Thông báo gửi qua đường bưu điện tuân theo Code of Civil Procedure § 1013, có thể cộng thêm ngày. Đừng chỉ đếm từ ngày thư đến hộp thư của quý vị—hãy hỏi chuyên viên tư vấn cách tính ngày.',
        'Một luật, quy định, thỏa thuận quản lý đã đăng ký hoặc hợp đồng khác (chẳng hạn hợp đồng thuê nhà của quý vị) có thể yêu cầu thời gian báo trước dài hơn.',
        'Ngay cả khi thông báo hợp lệ và đúng hạn, chủ nhà vẫn không thể tăng tiền thuê vượt quá bất kỳ giới hạn tiền thuê nào đang áp dụng cho chỗ ở của quý vị.',
      ],
      actionSteps: [
        {
          title: 'Kiểm tra xem thông báo có bằng văn bản không',
          description:
            'Chủ nhà phải giao thông báo tăng tiền thuê nhà chính thức bằng văn bản. Một cuộc gọi điện thoại, tin nhắn hay email báo sẽ tăng tiền nhà là chưa đủ.',
        },
        {
          title: 'Đếm kỹ số ngày báo trước',
          description:
            'Với hợp đồng thuê định kỳ, hãy kiểm tra mức tăng được đề nghị cùng với tất cả các lần tăng khác trong 12 tháng trước ngày mức tăng đó có hiệu lực. Tổng mức tăng từ 10% trở xuống thường cần báo trước ít nhất 30 ngày, và trên 10% thường cần báo trước ít nhất 90 ngày. Hãy hỏi chuyên viên tư vấn cho người thuê nhà cách tính ngày đối với thư gửi qua bưu điện, trường hợp tái thẩm định bắt buộc, hoặc thời gian báo trước dài hơn trong hợp đồng hay thỏa thuận khác.',
        },
        {
          title: 'Hỏi chuyên viên tư vấn nếu thông báo chưa đạt yêu cầu',
          description:
            'Nếu thông báo không bằng văn bản hoặc không đủ số ngày, hãy trao đổi với chuyên viên tư vấn cho người thuê nhà hoặc luật sư về các lựa chọn của quý vị trước khi quyết định bước tiếp theo.',
        },
      ],
      evidenceChecklist: [
        'Thông báo hoặc tin nhắn tăng tiền thuê nhà, kèm ngày quý vị nhận được (và cả phong bì nếu gửi qua bưu điện)',
        'Hợp đồng thuê nhà và giấy tờ chứng minh mức tiền thuê hiện tại của quý vị',
      ],
    },
  },

  'ca-rent-cap': {
    es: {
      reviewedBy: 'ai-only',
      title:
        'Mi vivienda no tiene control de renta. ¿Hay algún límite a los aumentos de renta?',
      shortDescription:
        'La Ley de Protección al Inquilino de California limita los aumentos anuales de renta para muchas viviendas que no están cubiertas por el control de renta local.',
      summary:
        'Verifique primero si el control de renta de San Francisco cubre su vivienda y pregúntele a un consejero de inquilinos si se aplica el límite estatal de California. Para las viviendas cubiertas, Civil Code § 1947.12 (AB 1482) limita los aumentos de renta durante cualquier período de 12 meses al 5% más el cambio porcentual en el costo de vida, o al 10%, lo que sea menor. Ese límite se calcula sobre la renta bruta más baja cobrada por su unidad en los 12 meses anteriores a la fecha en que entra en vigor el aumento. Existen exenciones detalladas, incluidas reglas estrictas sobre el tipo de propietario y avisos por escrito para propiedades que se pueden vender por separado (como casas y condominios). Las leyes locales de control de renta más estrictas se aplican por separado. Esta guía no calcula su límite ni confirma si su vivienda está cubierta. La sección actual comenzó a aplicarse el 1 de abril de 2024 y está programada para ser derogada el 1 de enero de 2030.',
      keywords: [
        'AB 1482',
        'límite de renta',
        'tope de renta',
        'control de renta estatal',
        'sin control de renta',
        'casa unifamiliar',
        'condominio',
        'edificio nuevo',
        'ley de protección al inquilino',
        'aumento de renta',
      ],
      eligibility: [
        'Usted alquila una vivienda en California que no está cubierta por una ley local de control de renta con límites más estrictos.',
        'Su vivienda no entra en ninguna de las categorías exentas de la ley indicadas abajo.',
      ],
      exceptions: [
        'Vivienda asequible restringida por escritura, acuerdo regulatorio gubernamental, otro documento registrado o acuerdo de subsidio de vivienda según Civil Code § 1947.12(d)(1). Tener un vale de la Sección 8 (Section 8) por sí solo no hace que una vivienda a precio de mercado quede exenta.',
        'Dormitorios estudiantiles que pertenecen y son operados por una universidad, colegio superior o escuela de kínder a 12.º grado (K–12).',
        'Viviendas que ya están cubiertas por una ley local de control de renta o precios que limita los aumentos anuales a menos que el límite estatal.',
        'Viviendas que recibieron un certificado de ocupación (certificate of occupancy) en los últimos 15 años, a menos que se trate de una casa móvil.',
        'Viviendas que se pueden vender por separado de cualquier otra unidad (como casas unifamiliares, condominios o algunas casas móviles), pero solo si se cumplen ambas condiciones: (1) el propietario no es un fideicomiso de inversión inmobiliaria (REIT), una corporación, una LLC con al menos un miembro corporativo ni la administración de un parque de casas móviles (Civil Code § 1947.12(d)(5)(A)); y (2) usted recibió el aviso escrito de exención requerido. Para contratos iniciados o renovados a partir del 1 de julio de 2020 (1 de julio de 2022 para casas móviles), ese aviso debe figurar en el contrato de alquiler.',
        'Un dúplex (dos unidades en un mismo edificio) donde el propietario vivía en una de las unidades como su residencia principal cuando comenzó su alquiler y sigue viviendo allí, siempre que ninguna de las unidades sea una unidad de vivienda accesoria (ADU, como un apartamento anexo) ni una ADU junior.',
        'Personas que son dueñas de su propia casa móvil (Civil Code § 1947.12 no cubre a los propietarios de casas móviles, aunque alquilar una casa móvil es diferente).',
      ],
      actionSteps: [
        {
          title: 'Verifique primero el control de renta de San Francisco',
          description:
            'Pregúntele a la Junta de Rentas de San Francisco (SF Rent Board) si la ley de control de renta de San Francisco —que puede ofrecerle límites más fuertes— cubre su vivienda.',
        },
        {
          title: 'Verifique si realmente se aplica una exención',
          description:
            'Una casa o un condominio no quedan exentos automáticamente. Pídale a un consejero de inquilinos que revise quién es el dueño de la propiedad, si usted recibió el aviso escrito de exención requerido, cuándo recibió la vivienda un certificado de ocupación y si se aplican reglas de vivienda asequible.',
        },
        {
          title: 'Reúna sus comprobantes de renta de los últimos 12 meses',
          description:
            'Lleve a un consejero todos los avisos de aumento de renta y sus comprobantes de pago de los últimos 12 meses. La ley basa el límite en la renta bruta más baja de ese período. Esta guía no calcula su aumento permitido.',
        },
        {
          title: 'Hable con un consejero antes de responder',
          description:
            'Si un aumento parece demasiado alto, pídale a un consejero de inquilinos o a un servicio de ayuda legal que verifique si su vivienda está cubierta y cómo se aplica la fórmula antes de decidir qué hacer.',
        },
      ],
      evidenceChecklist: [
        'Todos los avisos de aumento de renta que recibió en los últimos 12 meses',
        'Su contrato de alquiler y los registros de sus pagos de renta',
        'Cualquier dato sobre quién es el propietario de la vivienda (una persona, una LLC o una corporación)',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '我的單位不受租金管制。加租有任何限制嗎？',
      shortDescription:
        '加州《租客保護法》為許多不受地方租金管制涵蓋的住所設定了每年加租上限。',
      summary:
        '請先確認您的住所是否受三藩市租金管制保障，並向租客輔導員查詢加州全州加租上限是否適用。對於受涵蓋的住所，Civil Code § 1947.12 (AB 1482) 將任何 12 個月內的加租上限限制在「5% 加上生活成本百分比變化，或 10%，以較低者為準」。該上限以加租生效前 12 個月內您的單位所收取的最低總租金為計算基準。此法律有詳細的豁免條款，包括對可單獨出售的物業（例如獨立屋和共管公寓）設下嚴格的業主資格及書面通知規定。保護力度更高的地方租金管制法律則另行適用。本指南不會計算您的加租上限，也無法確認您的住所是否受涵蓋。現行條文於 2024 年 4 月 1 日開始施行，並預定於 2030 年 1 月 1 日廢止。',
      keywords: [
        'AB 1482',
        '租客保護法',
        '加租上限',
        '加州加租限制',
        '沒有租金管制',
        '新樓',
        '新建築',
        '獨立屋',
        '共管公寓',
        '加租',
      ],
      eligibility: [
        '您在加州租住房屋，且您的住所不受限制更嚴格的地方租金管制法律涵蓋。',
        '您的住所不屬於下方列出的法定豁免類別之一。',
      ],
      exceptions: [
        '根據 Civil Code § 1947.12(d)(1) 受契據、政府監管協議、其他已登記文件或住房補助協議限制的可負擔房屋。單憑租客持有第 8 條房屋補助券 (Section 8 voucher)，並不會令市場租金房屋獲得豁免。',
        '由學院、大學或幼稚園至 12 年級學校擁有及營運的學生宿舍。',
        '已受地方租金或價格管制法律涵蓋、且該地方法律將每年加租限制在低於州政府上限的房屋。',
        '在過去 15 年內獲發入住許可證 (certificate of occupancy) 的房屋，但活動房屋 (mobilehome) 除外。',
        '可與其他單位分開出售的住宅（例如獨立屋、共管公寓或部分活動房屋），但必須同時符合以下兩項條件：(1) 業主不是房地產投資信託基金 (REIT)、公司 (corporation)、至少有一名公司成員的有限責任公司 (LLC)，或活動房屋園區管理方 (Civil Code § 1947.12(d)(5)(A))；以及 (2) 您已收到法定的書面豁免通知。對於在 2020 年 7 月 1 日或之後開始或續簽的租約（活動房屋為 2022 年 7 月 1 日），該通知必須寫在租約內。',
        '雙拼住宅（同一建築內有兩個單位），在您開始租住時業主已將其中一個單位作為主要居所並一直居住至今，且兩個單位都不是附屬住宅單位（ADU，例如姻親單位）或小型 ADU (junior ADU)。',
        '擁有自己活動房屋的屋主（Civil Code § 1947.12 不適用於活動房屋屋主，但租住活動房屋的情況不同）。',
      ],
      actionSteps: [
        {
          title: '先查核三藩市租金管制',
          description:
            '詢問三藩市租務委員會 (SF Rent Board)，確認可能提供更強限制的三藩市租金管制法是否涵蓋您的住所。',
        },
        {
          title: '核對豁免條件是否真的適用',
          description:
            '獨立屋或共管公寓並不會自動獲得豁免。請租客輔導員核查物業業主身份、您是否收到所需的書面豁免通知、房屋何時獲發入住許可證，以及是否適用任何可負擔房屋規定。',
        },
        {
          title: '整理過去 12 個月的租金記錄',
          description:
            '將過去 12 個月內的所有加租通知及租金付款記錄帶給租客輔導員。法律以該段期間的最低總租金為上限計算基準；本指南不計算您可被加租的金額。',
        },
        {
          title: '回覆前先諮詢輔導員',
          description:
            '如果加租幅度看起來過高，在決定如何處理之前，請先請租客輔導員或法律協助機構核查您的住所是否受涵蓋及該公式如何適用。',
        },
      ],
      evidenceChecklist: [
        '您過去 12 個月收到的每一份加租通知',
        '您的租約以及租金付款記錄',
        '任何關於物業業主身份的資料（個人、LLC 或公司）',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title:
        'Hindi saklaw ng rent control ang unit ko. May limitasyon ba sa pagtaas ng upa?',
      shortDescription:
        'Nililimitahan ng Tenant Protection Act ng California ang taunang pagtaas ng upa para sa maraming tirahan na hindi saklaw ng lokal na rent control.',
      summary:
        'Suriin muna kung saklaw ng rent control (kontrol sa upa) ng San Francisco ang inyong tirahan, at magtanong sa isang tenant counselor kung naaangkop ang limitasyon ng buong estado ng California. Para sa mga saklaw na tirahan, nililimitahan ng Civil Code § 1947.12 (AB 1482) ang pagtaas ng upa sa loob ng anumang 12-buwang panahon sa 5% dagdag ang porsyentong pagbabago sa gastos sa pamumuhay (cost of living), o 10%, alinman ang mas mababa. Nakabatay ang limitasyong iyon sa pinakamababang kabuuang upa (gross rent) na siningil para sa inyong unit sa loob ng 12 buwan bago magkabisa ang pagtaas. May mga detalyadong eksepsiyon, kabilang ang mahigpit na patakaran sa may-ari at nakasulat na abiso para sa mga ari-ariang maaaring ibenta nang hiwalay (tulad ng mga bahay at condo). Hiwalay ang mas mahigpit na lokal na batas sa rent control. Hindi kinakalkula ng gabay na ito ang inyong limitasyon at hindi nito kinukumpirma kung saklaw ang inyong tirahan. Nagsimulang ipatupad ang kasalukuyang seksiyon noong Abril 1, 2024, at nakatakdang mapawalang-bisa sa Enero 1, 2030.',
      keywords: [
        'AB 1482',
        'tenant protection act',
        'rent cap',
        'limitasyon sa upa',
        'walang rent control',
        'bagong gusali',
        'bahay',
        'condo',
        'pagtaas ng upa',
        'statewide rent control',
      ],
      eligibility: [
        'Nangungupahan kayo sa California na hindi saklaw ng lokal na batas sa rent control na may mas mahigpit na limitasyon.',
        'Hindi kabilang ang inyong tirahan sa alinman sa mga exempted na kategorya ng batas sa ibaba.',
      ],
      exceptions: [
        'Abot-kayang pabahay (affordable housing) na may limitasyon sa pamamagitan ng titulo (deed), kasunduang pangregulasyon ng gobyerno, ibang nakatalang dokumento, o kasunduan sa subsidiya sa pabahay sa ilalim ng Civil Code § 1947.12(d)(1). Ang pagkakaroon ng Section 8 voucher ay hindi awtomatikong naglalagay sa market-rate na pabahay sa eksepsiyon.',
        'Mga dormitoryong pagmamay-ari at pinamamahalaan ng kolehiyo, unibersidad, o paaralang K–12.',
        'Pabahay na saklaw na ng lokal na batas sa rent control o pagkontrol ng presyo na naglilimita sa taunang pagtaas nang mas mababa kaysa sa limitasyon ng estado.',
        'Pabahay na nabigyan ng certificate of occupancy sa loob ng nakaraang 15 taon, maliban kung ito ay mobilehome.',
        'Mga tirahang maaaring ibenta nang hiwalay sa ibang unit (tulad ng mga single-family house, condo, o ilang mobilehome), ngunit lamang kung matutugunan ang parehong kundisyon: (1) ang may-ari ay hindi real estate investment trust (REIT), korporasyon, LLC na may kahit isang miyembrong korporasyon, o pamunuan ng mobilehome park (Civil Code § 1947.12(d)(5)(A)); at (2) nakatanggap kayo ng kinakailangang nakasulat na abiso ng eksepsiyon. Para sa mga kontratang nagsimula o na-renew noong o pagkatapos ng Hulyo 1, 2020 (Hulyo 1, 2022 para sa mga mobilehome), dapat nakalagay ang abisong iyon sa kontrata ng upa.',
        'Isang duplex (dalawang unit sa iisang gusali) kung saan nakatira ang may-ari sa isang unit bilang pangunahing tirahan nang magsimula ang inyong pangungupahan at patuloy na nakatira roon, hangga’t walang unit na accessory dwelling unit (ADU, tulad ng in-law unit) o junior ADU.',
        'Mga taong may-ari ng kanilang mobilehome (hindi saklaw ng Civil Code § 1947.12 ang mga may-ari ng mobilehome, bagama’t iba ang pangungupahan ng mobilehome).',
      ],
      actionSteps: [
        {
          title: 'Suriin muna ang rent control ng San Francisco',
          description:
            'Magtanong sa SF Rent Board (Lupon ng Upa ng San Francisco) kung saklaw ng batas sa rent control ng San Francisco—na maaaring magbigay sa inyo ng mas mahigpit na limitasyon—ang inyong tirahan.',
        },
        {
          title: 'Suriin kung talagang naaangkop ang eksepsiyon',
          description:
            'Hindi awtomatikong exempted ang isang bahay o condo. Humingi ng tulong sa isang tenant counselor upang suriin kung sino ang may-ari ng ari-arian, kung nakatanggap kayo ng kinakailangang nakasulat na abiso ng eksepsiyon, kailan nabigyan ng certificate of occupancy ang pabahay, at kung may naaangkop na mga patakaran sa affordable housing.',
        },
        {
          title:
            'Tipunin ang inyong mga tala ng upa mula sa nakaraang 12 buwan',
          description:
            'Dalhin sa isang counselor ang bawat abiso ng pagtaas ng upa at ang inyong mga tala ng bayad sa upa mula sa nakaraang 12 buwan. Ibinabatay ng batas ang limitasyon sa inyong pinakamababang kabuuang upa sa panahong iyon. Hindi kinakalkula ng gabay na ito ang pinapayagang pagtaas ng inyong upa.',
        },
        {
          title: 'Kausapin ang isang counselor bago sumagot',
          description:
            'Kung mukhang masyadong mataas ang pagtaas, humingi ng tulong sa isang tenant counselor o legal aid upang suriin kung saklaw ang inyong tirahan at paano naaangkop ang pormula bago kayo magpasya kung ano ang gagawin.',
        },
      ],
      evidenceChecklist: [
        'Bawat abiso ng pagtaas ng upa na natanggap ninyo sa nakaraang 12 buwan',
        'Ang inyong kontrata (lease) at mga tala ng inyong mga bayad sa upa',
        'Anumang detalye tungkol sa kung sino ang may-ari ng ari-arian (indibidwal, LLC, o korporasyon)',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title:
        'Nhà tôi không thuộc diện kiểm soát tiền thuê. Có giới hạn tăng tiền thuê không?',
      shortDescription:
        'Đạo luật Bảo vệ Người thuê nhà của California giới hạn mức tăng tiền thuê hằng năm đối với nhiều chỗ ở không thuộc diện kiểm soát tiền thuê của địa phương.',
      summary:
        'Trước tiên, hãy kiểm tra xem luật kiểm soát tiền thuê nhà (rent control) của San Francisco có bảo vệ chỗ ở của quý vị không, và hỏi chuyên viên tư vấn cho người thuê nhà xem mức trần toàn tiểu bang California có áp dụng không. Đối với các chỗ ở thuộc diện áp dụng, Civil Code § 1947.12 (AB 1482) giới hạn mức tăng tiền thuê trong bất kỳ khoảng thời gian 12 tháng nào ở mức 5% cộng với tỷ lệ phần trăm thay đổi chi phí sinh hoạt, hoặc 10%, tùy mức nào thấp hơn. Giới hạn này được tính dựa trên mức tiền thuê gộp thấp nhất áp dụng cho căn hộ của quý vị trong 12 tháng trước ngày việc tăng tiền có hiệu lực. Luật có các trường hợp miễn trừ chi tiết, bao gồm quy định chặt chẽ về chủ sở hữu và thông báo bằng văn bản đối với những bất động sản có thể bán riêng lẻ (như nhà riêng và căn hộ chung cư condo). Các luật kiểm soát tiền thuê của địa phương có mức bảo vệ cao hơn sẽ áp dụng riêng. Hướng dẫn này không tính mức trần cho quý vị và không xác nhận chỗ ở của quý vị có thuộc diện được bảo vệ hay không. Điều luật hiện hành bắt đầu được áp dụng từ ngày 1 tháng 4 năm 2024 và dự kiến bị bãi bỏ vào ngày 1 tháng 1 năm 2030.',
      keywords: [
        'AB 1482',
        'giới hạn tăng tiền thuê',
        'trần tiền thuê nhà',
        'kiểm soát tiền thuê nhà',
        'không có rent control',
        'nhà mới xây',
        'nhà riêng',
        'chung cư condo',
        'tăng tiền thuê nhà',
        'luật bảo vệ người thuê nhà',
      ],
      eligibility: [
        'Quý vị thuê nhà tại California và chỗ ở đó không thuộc diện điều chỉnh của luật kiểm soát tiền thuê địa phương có giới hạn chặt chẽ hơn.',
        'Chỗ ở của quý vị không nằm trong bất kỳ diện miễn trừ nào của đạo luật được liệt kê bên dưới.',
      ],
      exceptions: [
        'Nhà ở giá phải chăng bị ràng buộc bởi chứng thư sở hữu (deed), thỏa thuận quản lý với chính phủ, văn bản đã đăng ký khác, hoặc thỏa thuận trợ cấp nhà ở theo Civil Code § 1947.12(d)(1). Chỉ riêng việc quý vị có phiếu trợ cấp nhà ở Section 8 không làm cho nhà cho thuê theo giá thị trường bị miễn trừ.',
        'Ký túc xá do trường cao đẳng, đại học hoặc trường phổ thông từ mẫu giáo đến lớp 12 sở hữu và điều hành.',
        'Nhà ở đã được bảo vệ bởi luật kiểm soát tiền thuê hoặc kiểm soát giá của địa phương giới hạn mức tăng hằng năm thấp hơn mức trần của tiểu bang.',
        'Nhà ở đã được cấp giấy phép cư trú (certificate of occupancy) trong vòng 15 năm qua, trừ trường hợp là nhà di động (mobilehome).',
        'Nhà có thể bán tách biệt với bất kỳ đơn vị nào khác (như nhà riêng một gia đình, condo hoặc một số nhà di động), nhưng chỉ khi đáp ứng cả hai điều kiện: (1) chủ sở hữu không phải là quỹ tín thác đầu tư bất động sản (REIT), công ty cổ phần (corporation), công ty LLC có ít nhất một thành viên là công ty cổ phần, hoặc ban quản lý khu nhà di động (Civil Code § 1947.12(d)(5)(A)); và (2) quý vị đã nhận được thông báo miễn trừ bằng văn bản theo quy định. Với các hợp đồng bắt đầu hoặc gia hạn từ ngày 1 tháng 7 năm 2020 trở đi (ngày 1 tháng 7 năm 2022 đối với nhà di động), thông báo này phải nằm trong hợp đồng thuê nhà.',
        'Nhà song lập (hai căn trong cùng một tòa nhà) mà chủ sở hữu đã sống ở một căn làm nơi cư trú chính khi hợp đồng thuê của quý vị bắt đầu và vẫn tiếp tục sống ở đó, miễn là không có căn nào là đơn vị nhà ở phụ (ADU, như phòng phụ in-law) hoặc ADU loại nhỏ (junior ADU).',
        'Người sở hữu nhà di động của chính họ (Civil Code § 1947.12 không áp dụng cho chủ sở hữu nhà di động, dù việc thuê nhà di động lại khác).',
      ],
      actionSteps: [
        {
          title: 'Kiểm tra luật kiểm soát tiền thuê của San Francisco trước',
          description:
            'Hỏi Ủy ban Thuê nhà San Francisco (SF Rent Board) xem luật kiểm soát tiền thuê nhà của San Francisco—vốn có thể mang lại mức bảo vệ chặt chẽ hơn—có áp dụng cho chỗ ở của quý vị hay không.',
        },
        {
          title: 'Kiểm tra xem trường hợp miễn trừ có thực sự áp dụng không',
          description:
            'Nhà riêng hoặc condo không tự động được miễn trừ. Hãy nhờ chuyên viên tư vấn cho người thuê nhà kiểm tra xem ai là chủ sở hữu bất động sản, quý vị có nhận được thông báo miễn trừ bằng văn bản theo quy định hay không, nhà ở được cấp giấy phép cư trú khi nào và có quy định nhà ở giá phải chăng nào áp dụng không.',
        },
        {
          title: 'Thu thập hồ sơ tiền thuê nhà trong 12 tháng qua',
          description:
            'Mang mọi thông báo tăng tiền thuê và biên lai hoặc hồ sơ đóng tiền thuê trong 12 tháng qua đến gặp chuyên viên tư vấn. Luật tính mức trần dựa trên mức tiền thuê gộp thấp nhất trong thời gian đó. Hướng dẫn này không tính mức tăng được phép cho quý vị.',
        },
        {
          title: 'Hỏi chuyên viên tư vấn trước khi phản hồi',
          description:
            'Nếu mức tăng có vẻ quá cao, hãy nhờ chuyên viên tư vấn cho người thuê nhà hoặc tổ chức trợ giúp pháp lý kiểm tra xem chỗ ở của quý vị có được bảo vệ không và công thức áp dụng ra sao trước khi quyết định hướng xử lý.',
        },
      ],
      evidenceChecklist: [
        'Mọi thông báo tăng tiền thuê nhà mà quý vị nhận được trong 12 tháng qua',
        'Hợp đồng thuê nhà và hồ sơ các lần đóng tiền thuê của quý vị',
        'Mọi thông tin về chủ sở hữu bất động sản (cá nhân, công ty LLC hay công ty cổ phần)',
      ],
    },
  },

  'entry-without-notice': {
    es: {
      reviewedBy: 'ai-only',
      title: 'Mi propietario entra a mi vivienda sin aviso',
      shortDescription:
        'Su propietario solo puede entrar a su vivienda por motivos legales específicos y por lo general debe darle un aviso razonable por escrito antes.',
      summary:
        'Anote cada entrada y pídale a su propietario un aviso adecuado por escrito, pero hable con un consejero de inquilinos antes de negarle la entrada. Según Civil Code § 1954, su propietario solo puede entrar a su vivienda por motivos específicos: emergencias, reparaciones o servicios necesarios o acordados, ciertas visitas para mostrar la vivienda, después de que usted abandone o entregue la unidad, una orden judicial o inspecciones específicas permitidas por la ley. En la mayoría de los casos, su propietario debe darle un aviso razonable por escrito con la fecha, la hora aproximada y el motivo, y solo puede entrar durante el horario comercial normal. Se presume que un aviso de 24 horas es razonable salvo prueba en contrario, aunque no es un mínimo estricto en todos los casos. Su propietario no puede abusar del derecho de entrada ni usarlo para acosarlo.',
      keywords: [
        'privacidad',
        'entrar sin aviso',
        'entró sin permiso',
        'aviso de 24 horas',
        'propietario entra a mi casa',
        'inspección',
        'mostrar apartamento',
        'visita sin aviso',
        'acceso a la vivienda',
      ],
      eligibility: [
        'Usted alquila su vivienda en California.',
        'Su propietario, o alguien que actúa en su nombre, entró a su vivienda sin el aviso adecuado.',
      ],
      exceptions: [
        'No se requiere aviso en caso de emergencia, después de que usted abandone la unidad o se mude y la entregue (surrender), o cuando usted esté en casa y acepte dejarlos entrar en ese momento.',
        'Si el propietario muestra la vivienda a compradores, se permite el aviso verbal (en persona o por teléfono) si el propietario le dio un aviso por escrito dentro de los 120 días anteriores al aviso verbal indicando que la propiedad está en venta y que el propietario o agente puede comunicarse con usted verbalmente para organizar visitas. Se presume que 24 horas es razonable, y el propietario o agente debe dejar constancia escrita de la visita dentro de su unidad al momento de entrar.',
        'Usted y su propietario pueden acordar verbalmente una entrada para reparaciones o servicios acordados, siempre que acuerden la fecha y la hora aproximada y la visita ocurra dentro de la semana siguiente al acuerdo.',
        'Si el propietario envía el aviso por correo postal, enviarlo al menos 6 días antes de la visita se presume razonable salvo prueba en contrario; no es una regla absoluta para todos los avisos enviados por correo.',
        'Para entrar fuera del horario comercial normal, su propietario necesita su consentimiento en el momento de la entrada, excepto en una emergencia o después de que usted abandone o entregue la unidad.',
      ],
      actionSteps: [
        {
          title: 'Lleve un registro de cada entrada',
          description:
            'Anote la fecha, la hora, quién entró, el motivo que dieron y qué aviso (si hubo alguno) recibió usted.',
        },
        {
          title: 'Pida por escrito un aviso adecuado',
          description:
            'Envíele a su propietario un mensaje breve pidiendo un aviso razonable por escrito con la fecha, la hora aproximada y el motivo legal antes de entrar. Se presume que 24 horas es razonable salvo prueba en contrario, aunque existen excepciones. Guarde una copia de su mensaje.',
        },
        {
          title:
            'Hable con un consejero de inquilinos antes de negar la entrada',
          description:
            'Busque orientación antes de negar la entrada. Negarse de manera irrazonable a una solicitud legal de entrada podría ser motivo de desalojo y poner en riesgo su vivienda.',
        },
      ],
      evidenceChecklist: [
        'Un registro de cada entrada, con fechas y horas',
        'Cualquier aviso de entrada que le haya dado su propietario',
        'Mensajes de texto, correos electrónicos o cartas con su propietario sobre la entrada a su unidad',
        'Fotos o videos de la entrada, si los tiene',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '我的房東沒有通知就進入我的住所',
      shortDescription:
        '房東只能出於特定的法定理由進入您的住所，而且通常必須先給予合理的書面通知。',
      summary:
        '請記錄每一次進入並要求房東提供適當的書面通知，但在拒絕房東進入之前，請先諮詢租客輔導員。根據 Civil Code § 1954，房東只能基於特定理由進入您的住所：緊急情況、必要或已同意的維修或服務、特定看屋帶看、您棄租或交還單位之後、法院命令，或法律允許的特定檢查。在大多數情況下，房東必須提供合理的書面通知，註明日期、大約時間和理由，且只能在正常營業時間內進入。除非有相反證據，提前 24 小時通知推定為合理，但這並非在所有情況下都是絕對最低限度。房東不得濫用進入權，也不得以此騷擾您。',
      keywords: [
        '隱私',
        '未經通知進入',
        '擅自入屋',
        '沒通知就進來',
        '24小時通知',
        '檢查',
        '看屋',
        '帶看',
        '房東進屋',
      ],
      eligibility: [
        '您在加州租住房屋。',
        '您的房東或代其行事的人在沒有適當通知的情況下進入您的住所。',
      ],
      exceptions: [
        '遇緊急情況、您已棄租或搬離並交還 (surrender) 單位，或您在家且在對方進入當下同意讓其進入時，不需要事先通知。',
        '如果房東帶買家看屋，只要房東在口頭通知前 120 天內曾書面通知您該物業正在出售，以及房東或代理人可能以口頭方式聯絡您安排看屋，即可使用口頭通知（當面或電話）。24 小時推定為合理，且房東或代理人在進入時必須在單位內留下進入的書面證明。',
        '您與房東可以口頭約定進入進行已同意的維修或服務，只要雙方約定了日期與大約時間，且該次進入在約定後一週內進行。',
        '如果房東以郵寄方式寄送通知，在進入前至少 6 天寄出推定為合理（除非有相反證據）；但這並非適用於所有郵寄通知的絕對規則。',
        '要在正常營業時間以外進入，房東必須在進入當下獲得您的同意，除非屬於緊急情況，或您已棄租或交還單位。',
      ],
      actionSteps: [
        {
          title: '記錄每一次進入',
          description:
            '寫下日期、時間、進入的人是誰、對方給出的理由，以及您收到的任何通知（如有）。',
        },
        {
          title: '以書面要求適當通知',
          description:
            '傳送簡短訊息給房東，要求在進入前給予合理的書面通知，載明日期、大約時間及法定理由。除非有相反證據，24 小時推定為合理，但有例外情況。請保留您的訊息副本。',
        },
        {
          title: '拒絕進入前先諮詢租客輔導員',
          description:
            '拒絕對方進入前請先尋求意見。不合理地拒絕合法的進入要求可能成為驅逐理由，危及您的居住權。',
        },
      ],
      evidenceChecklist: [
        '每次進入的記錄，包含日期與時間',
        '房東給您的任何進入通知',
        '您與房東之間關於進入單位的短訊、電郵或信件',
        '進入情況的照片或影片（如有）',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title: 'Pumapasok ang landlord ko nang walang abiso',
      shortDescription:
        'Maaari lamang pumasok ang landlord ninyo sa inyong tirahan para sa mga tiyak na legal na dahilan at karaniwang kailangang magbigay muna ng makatwirang nakasulat na abiso.',
      summary:
        'Isulat ang bawat pagpasok at humingi sa landlord ninyo ng tamang nakasulat na abiso—ngunit kausapin muna ang isang tenant counselor bago tumangging magpapasok. Sa ilalim ng Civil Code § 1954, maaari lamang pumasok ang landlord ninyo sa inyong tirahan para sa mga tiyak na dahilan: mga emergency, kinakailangan o napagkasunduang pagkukumpuni o serbisyo, ilang pagpapakita ng unit (showings), matapos ninyong iwanan o isuko ang unit, utos ng korte, o mga tiyak na inspeksiyong pinahihintulutan ng batas. Sa karamihan ng mga kaso, kailangang magbigay ang landlord ninyo ng makatwirang nakasulat na abiso na may petsa, tinatayang oras, at dahilan, at maaari lamang pumasok sa normal na oras ng negosyo. Itinuturing na makatwiran ang 24 oras na abiso maliban kung may ebidensiyang nagpapakita ng iba, bagama’t hindi ito mahigpit na minimum sa lahat ng kaso. Hindi maaaring abusuhin ng landlord ninyo ang karapatang pumasok o gamitin ito upang ligaligin kayo.',
      keywords: [
        'privacy',
        'pumasok nang walang abiso',
        'walang paalam',
        '24 oras na abiso',
        '24 hours notice',
        'inspeksiyon',
        'showing',
        'pumapasok ang landlord',
        'pagpasok sa unit',
      ],
      eligibility: [
        'Nangungupahan kayo sa California.',
        'Pumasok ang landlord ninyo, o isang taong kumikilos para sa kanya, sa inyong tirahan nang walang tamang abiso.',
      ],
      exceptions: [
        'Hindi kailangan ng abiso sa isang emergency, matapos ninyong iwanan o lisanin at isuko (surrender) ang unit, o kapag nasa bahay kayo at pumayag kayong papasukin sila sa oras ng pagpasok.',
        'Kung ipinapakita ng landlord ang tirahan sa mga mamimili, pinapayagan ang pasalitang abiso (nang personal o sa telepono) kung nagbigay ang landlord sa inyo ng nakasulat na abiso sa loob ng 120 araw bago ang pasalitang abiso na ibinebenta ang ari-arian at na maaaring makipag-ugnayan sa inyo nang pasalita ang landlord o ahente upang mag-ayos ng pagpapakita nito. Itinuturing na makatwiran ang 24 oras, at kailangang mag-iwan ang landlord o ahente ng nakasulat na patunay ng pagbisita sa loob ng inyong unit sa oras ng pagpasok.',
        'Maaari kayong magkasundo nang pasalita (orally) ng inyong landlord para sa pagpasok upang magsagawa ng napagkasunduang pagkukumpuni o serbisyo, basta’t magkasundo kayo sa petsa at tinatayang oras at ang pagbisita ay nasa loob ng isang linggo mula sa inyong kasunduan.',
        'Kung ipinadala ng landlord ang abiso sa koreo, itinuturing na makatwiran ang pagpapadala nito nang hindi bababa sa 6 na araw bago ang pagbisita maliban kung may ebidensiyang nagpapakita ng iba; hindi ito ganap na patakaran para sa lahat ng abisong ipinadala sa koreo.',
        'Upang makapasok sa labas ng normal na oras ng negosyo, kailangan ng landlord ninyo ang inyong pahintulot sa oras ng pagpasok, maliban sa isang emergency o matapos ninyong iwanan o isuko ang unit.',
      ],
      actionSteps: [
        {
          title: 'Magtala ng bawat pagpasok',
          description:
            'Isulat ang petsa, oras, kung sino ang pumasok, ang dahilang ibinigay nila, at kung anong abiso (kung mayroon) ang natanggap ninyo.',
        },
        {
          title: 'Humingi nang nakasulat ng tamang abiso',
          description:
            'Magpadala sa landlord ninyo ng maikling mensahe na humihingi ng makatwirang nakasulat na abiso na may petsa, tinatayang oras, at legal na dahilan bago pumasok. Itinuturing na makatwiran ang 24 oras maliban kung may ebidensiyang nagpapakita ng iba, bagama’t may mga eksepsiyon. Magtago ng kopya ng inyong mensahe.',
        },
        {
          title:
            'Kausapin ang isang tenant counselor bago tumangging magpapasok',
          description:
            'Humingi muna ng payo bago kayo tumangging magpapasok. Ang hindi makatwirang pagtanggi sa isang legal na kahilingan sa pagpasok ay maaaring maging batayan ng pagpapaalis (eviction) at maglagay sa panganib sa inyong tirahan.',
        },
      ],
      evidenceChecklist: [
        'Isang talaan ng bawat pagpasok, na may mga petsa at oras',
        'Anumang abiso ng pagpasok na ibinigay sa inyo ng landlord ninyo',
        'Mga text, email, o sulat ninyo at ng landlord ninyo tungkol sa pagpasok sa inyong unit',
        'Mga litrato o video ng pagpasok, kung mayroon kayo',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title: 'Chủ nhà tự ý vào nhà tôi mà không báo trước',
      shortDescription:
        'Chủ nhà chỉ được vào nhà quý vị vì những lý do pháp lý cụ thể và thường phải gửi thông báo hợp lý bằng văn bản trước.',
      summary:
        'Hãy ghi lại mỗi lần chủ nhà vào nhà và yêu cầu họ gửi thông báo bằng văn bản đúng quy định—nhưng hãy hỏi chuyên viên tư vấn cho người thuê nhà trước khi từ chối cho vào. Theo Civil Code § 1954, chủ nhà chỉ được vào nhà quý vị vì các lý do cụ thể: tình huống khẩn cấp, sửa chữa hoặc cung cấp dịch vụ cần thiết hay đã thỏa thuận, một số trường hợp dẫn khách xem nhà, sau khi quý vị bỏ nhà hoặc bàn giao lại căn hộ, lệnh của tòa án, hoặc các cuộc kiểm tra cụ thể theo luật định. Trong hầu hết các trường hợp, chủ nhà phải gửi thông báo hợp lý bằng văn bản nêu rõ ngày, giờ dự kiến và lý do, và chỉ được vào trong giờ làm việc bình thường. Thông báo trước 24 giờ được suy đoán là hợp lý trừ khi có bằng chứng ngược lại, dù đây không phải là mức tối thiểu tuyệt đối trong mọi trường hợp. Chủ nhà không được lạm dụng quyền vào nhà hoặc dùng quyền này để quấy rối quý vị.',
      keywords: [
        'quyền riêng tư',
        'vào nhà không báo trước',
        'tự ý vào nhà',
        'không xin phép',
        'thông báo 24 giờ',
        'kiểm tra nhà',
        'dẫn khách xem nhà',
        'chủ nhà tự mở cửa',
      ],
      eligibility: [
        'Quý vị thuê nhà ở California.',
        'Chủ nhà, hoặc người hành động thay cho họ, đã vào nhà quý vị mà không có thông báo hợp lệ.',
      ],
      exceptions: [
        'Không cần báo trước trong trường hợp khẩn cấp, sau khi quý vị bỏ nhà hoặc dọn đi và bàn giao lại (surrender) căn hộ, hoặc khi quý vị đang có mặt ở nhà và đồng ý cho họ vào ngay lúc đó.',
        'Nếu chủ nhà dẫn người mua đi xem nhà, họ được phép báo miệng (trực tiếp hoặc qua điện thoại) nếu trong vòng 120 ngày trước khi báo miệng, chủ nhà đã gửi thông báo bằng văn bản cho quý vị biết bất động sản đang được rao bán và chủ nhà hoặc người đại diện có thể liên hệ bằng lời nói để sắp xếp việc xem nhà. Báo trước 24 giờ được suy đoán là hợp lý, và chủ nhà hoặc người đại diện phải để lại giấy xác nhận bằng văn bản về việc vào nhà bên trong căn hộ ngay lúc vào.',
        'Quý vị và chủ nhà có thể thỏa thuận bằng lời nói về việc vào nhà để thực hiện sửa chữa hoặc dịch vụ đã đồng ý, miễn là hai bên thống nhất ngày, giờ dự kiến và việc vào nhà diễn ra trong vòng một tuần kể từ lúc thỏa thuận.',
        'Nếu chủ nhà gửi thông báo qua đường bưu điện, việc gửi trước ngày vào nhà ít nhất 6 ngày được suy đoán là hợp lý trừ khi có bằng chứng ngược lại; đây không phải là quy tắc tuyệt đối cho mọi thông báo gửi qua bưu điện.',
        'Để vào nhà ngoài giờ làm việc bình thường, chủ nhà cần có sự đồng ý của quý vị ngay tại thời điểm vào nhà, trừ trường hợp khẩn cấp hoặc sau khi quý vị đã bỏ nhà hay bàn giao căn hộ.',
      ],
      actionSteps: [
        {
          title: 'Ghi nhật ký mỗi lần vào nhà',
          description:
            'Ghi lại ngày, giờ, ai đã vào, lý do họ đưa ra và thông báo (nếu có) mà quý vị nhận được.',
        },
        {
          title: 'Gửi yêu cầu bằng văn bản đề nghị báo trước đúng quy định',
          description:
            'Gửi cho chủ nhà một tin nhắn ngắn yêu cầu thông báo hợp lý bằng văn bản ghi rõ ngày, giờ dự kiến và lý do hợp pháp trước khi vào nhà. Thông báo trước 24 giờ được suy đoán là hợp lý trừ khi có bằng chứng ngược lại, dù có các trường hợp ngoại lệ. Hãy lưu lại bản sao tin nhắn của quý vị.',
        },
        {
          title:
            'Hỏi chuyên viên tư vấn cho người thuê nhà trước khi từ chối cho vào',
          description:
            'Hãy xin lời khuyên trước khi từ chối cho vào nhà. Từ chối vô lý một yêu cầu vào nhà hợp pháp có thể trở thành căn cứ để trục xuất và khiến chỗ ở của quý vị gặp rủi ro.',
        },
      ],
      evidenceChecklist: [
        'Nhật ký ghi lại từng lần vào nhà, kèm ngày và giờ',
        'Mọi thông báo vào nhà mà chủ nhà đã gửi cho quý vị',
        'Tin nhắn, email hoặc thư từ giữa quý vị và chủ nhà về việc vào căn hộ',
        'Ảnh hoặc video ghi lại việc vào nhà, nếu quý vị có',
      ],
    },
  },

  'lockout-or-threats': {
    es: {
      reviewedBy: 'ai-only',
      title:
        'Mi propietario me cerró el acceso, me cortó los servicios o me está amenazando',
      shortDescription:
        'Su propietario cambió las cerraduras, cortó los servicios públicos, sacó sus pertenencias o lo está amenazando. Busque ayuda legal hoy mismo.',
      summary:
        'Busque ayuda legal local hoy mismo, y llame al 911 primero si está en peligro. Su propietario no puede obligarlo a salir por su cuenta; debe seguir el proceso legal de desalojo ante un tribunal. Según Civil Code § 789.3, un propietario no puede cortar intencionalmente sus servicios públicos, cerrarle el acceso a la vivienda, quitar puertas o ventanas exteriores con el fin de hacerlo desocupar. La ley también contempla retirar sus pertenencias sin su consentimiento previo por escrito con ese fin, sujeto a la excepción de los procedimientos sobre bienes personales que se indica abajo. La ley de San Francisco también prohíbe que los propietarios lo amenacen con daño físico de mala fe. Un tribunal puede otorgar una indemnización por daños y perjuicios si su propietario infringe estas leyes. Pregúntele de inmediato a un abogado cómo volver a su vivienda y cómo pedir protección urgente a un tribunal.',
      keywords: [
        'cierre ilegal',
        'cambiaron las cerraduras',
        'me dejaron afuera',
        'lockout',
        'cortaron el agua',
        'cortaron la luz',
        'servicios públicos',
        'amenazas',
        'acoso',
        'desalojo ilegal',
        'sacaron mis cosas',
      ],
      eligibility: [
        'Usted alquila su vivienda en San Francisco.',
        'Su propietario le cerró el acceso, le cortó los servicios públicos, retiró sus pertenencias o lo está amenazando.',
      ],
      exceptions: [
        'Un alguacil (sheriff) puede desalojar a un inquilino después de una sentencia judicial. Si usted recibió documentos judiciales o un aviso del sheriff, busque ayuda legal de inmediato.',
        'Pregúntele a un consejero de inquilinos o a un abogado si la ley de acoso a inquilinos de San Francisco cubre su vivienda.',
        'Civil Code § 789.3 tiene reglas específicas sobre la intención del propietario de terminar su alquiler, una excepción para procedimientos legales sobre bienes personales y exclusiones para ciertas ocupaciones definidas en Civil Code § 1940(b). Pregúntele a un abogado cómo se aplican a su caso.',
      ],
      actionSteps: [
        {
          title: 'Busque ayuda legal hoy mismo',
          description:
            'Si está en peligro inmediato, llame al 911 primero. Luego llame de inmediato a Eviction Defense Collaborative (Colaborativa de Defensa contra el Desalojo) al 415-659-9184. Dígales que le cerraron el acceso, le cortaron los servicios o lo están amenazando.',
        },
        {
          title: 'Guarde pruebas, solo si es seguro hacerlo',
          description:
            'Si puede hacerlo de forma segura, tome fotos o videos de las cerraduras cambiadas, los cortes de servicios o los daños. Guarde cada mensaje de texto, correo electrónico o mensaje de voz, y anote qué ocurrió y cuándo.',
        },
        {
          title: 'Repórtelo ante la Junta de Rentas (Rent Board)',
          description:
            'Puede presentar un Informe de Presunto Desalojo Injustificado (Report of Alleged Wrongful Eviction) ante la Junta de Rentas de San Francisco (SF Rent Board). Hágalo además de llamar a un abogado hoy mismo, no en lugar de hacerlo. Presentar un informe ante la Junta de Rentas no detiene ni retrasa un desalojo judicial.',
        },
      ],
      evidenceChecklist: [
        'Su contrato de alquiler, correo postal o facturas de servicios que demuestren que usted vive allí',
        'Fotos o videos de cerraduras cambiadas, cortes de servicios públicos o daños',
        'Mensajes de texto, correos electrónicos, mensajes de voz o avisos de su propietario',
        'Fechas, horas y nombres de cualquier testigo',
        'Cualquier documento judicial o aviso del sheriff que haya recibido',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '我的房東把我鎖在門外、切斷水電或威脅我',
      shortDescription:
        '您的房東更換門鎖、切斷水電煤氣、搬走您的財物或威脅您。請今天就尋求法律協助。',
      summary:
        '請今天就尋求當地法律協助——如果您處於危險之中，請先撥打 911。您的房東不能自行強迫您搬走，必須透過法院的合法驅逐程序辦理。根據 Civil Code § 789.3，房東不得為了迫使您搬走而故意中斷您的水電煤氣等公用事業服務、將您鎖在門外、拆除大門或外窗。法律也規範為此目的在未經您事先書面同意下搬走您的個人財物，但須注意下述個人財物程序的例外。三藩市法律也禁止房東惡意 (in bad faith) 威脅對您造成人身傷害。如果房東違反這些法律，法院可能會判處損害賠償。請立即詢問律師如何返回您的住所，以及如何向法院申請緊急保護令。',
      keywords: [
        '被鎖在門外',
        '換鎖',
        '斷水',
        '斷電',
        '斷煤氣',
        '威脅',
        '恐嚇',
        '非法驅逐',
        '趕走',
        '搬走物品',
        '騷擾',
      ],
      eligibility: [
        '您在三藩市租住房屋。',
        '您的房東把您鎖在門外、切斷您的水電等公用事業服務、搬走您的物品或正在威脅您。',
      ],
      exceptions: [
        '在法院作出判決後，治安官 (sheriff)可以執行驅逐。如果您收到法院文件或治安官通知，請立即尋求法律協助。',
        '請向租客輔導員或律師查詢三藩市的租客反騷擾法是否涵蓋您的住所。',
        'Civil Code § 789.3 對房東意圖終止租約有特定規定，並包含合法處理個人財物程序的例外條款，以及排除 Civil Code § 1940(b) 所界定的特定住宿類型。請詢問律師這些規定如何適用於您。',
      ],
      actionSteps: [
        {
          title: '今天就尋求法律協助',
          description:
            '如果您有即時危險，請先打 911。然後立即致電反驅逐辯護合作社 (Eviction Defense Collaborative)，電話 415-659-9184。告訴他們您被鎖在門外、被斷水電或正受到威脅。',
        },
        {
          title: '僅在安全的情況下保留證據',
          description:
            '如果情況安全，請拍下被更換的門鎖、斷水電或損壞情況的照片或影片。保存每一條短訊、電郵或語音留言，並寫下發生的事情和時間。',
        },
        {
          title: '向租務委員會 (Rent Board) 舉報',
          description:
            '您可以向三藩市租務委員會 (SF Rent Board) 提交「涉嫌不當驅逐報告」(Report of Alleged Wrongful Eviction)。請將此作為今天聯絡律師以外的額外步驟，而非替代方案。向租務委員會提交報告並不會停止或延緩法院的驅逐程序。',
        },
      ],
      evidenceChecklist: [
        '您的租約、信件或水電帳單，以證明您居住於該處',
        '門鎖被換、水電被切斷或財物受損的照片或影片',
        '房東發出的短訊、電郵、語音留言或通知',
        '日期、時間及任何目擊證人的姓名',
        '您收到的任何法院文件或治安官 (sheriff) 通知',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title:
        'Ikinandado ako ng landlord ko sa labas, pinutol ang utilities ko, o pinagbabantaan ako',
      shortDescription:
        'Pinalitan ng landlord ninyo ang mga kandado, pinutol ang inyong utilities, kinuha ang inyong mga gamit, o pinagbabantaan kayo. Humingi ng legal na tulong ngayong araw.',
      summary:
        'Humingi ng lokal na legal na tulong ngayong araw—at tumawag muna sa 911 kung nasa panganib kayo. Hindi kayo maaaring pilitin ng landlord ninyo na umalis nang mag-isa; kailangan niyang sundin ang legal na proseso ng pagpapaalis (eviction) sa korte. Sa ilalim ng Civil Code § 789.3, hindi maaaring sadyang putulin ng landlord ang inyong utilities, ikandado kayo sa labas, alisin ang mga panlabas na pinto o bintana, upang mapilitan kayong umalis. Saklaw din ng batas ang pagkuha ng inyong mga gamit nang walang paunang nakasulat na pahintulot ninyo para sa layuning iyon, na napapailalim sa eksepsiyon sa pamamaraan para sa personal na ari-arian sa ibaba. Ipinagbabawal din ng batas ng San Francisco ang mga landlord na pagbantaan kayo ng pisikal na pananakit nang may bad faith. Maaaring maggawad ang korte ng danyos kung nilabag ng landlord ninyo ang mga batas na ito. Magtanong agad sa isang abogado tungkol sa pagbalik sa inyong tirahan at paghingi sa korte ng agarang proteksiyon.',
      keywords: [
        'lockout',
        'ikinandado sa labas',
        'pinalitan ang kandado',
        'pinutol ang kuryente',
        'pinutol ang tubig',
        'utilities',
        'banta',
        'pinagbabantaan',
        'panliligalig',
        'ilegal na pagpapaalis',
        'kinuha ang gamit',
      ],
      eligibility: [
        'Nangungupahan kayo sa San Francisco.',
        'Ikinandado kayo ng landlord ninyo sa labas, pinutol ang inyong utilities, inalis ang inyong mga gamit, o pinagbabantaan kayo.',
      ],
      exceptions: [
        'Ang isang sheriff ay maaaring magpaalis sa nangungupahan matapos ang hatol ng korte. Kung nakatanggap kayo ng mga papeles mula sa korte o abiso ng sheriff, humingi agad ng legal na tulong.',
        'Magtanong sa isang tenant counselor o abogado kung saklaw ng batas laban sa panliligalig sa nangungupahan ng San Francisco ang inyong tirahan.',
        'May mga tiyak na patakaran ang Civil Code § 789.3 tungkol sa layunin ng landlord na wakasan ang inyong pangungupahan, isang eksepsiyon para sa mga legal na pamamaraan sa personal na ari-arian, at mga hindi kasama para sa ilang paninirahan na tinukoy sa Civil Code § 1940(b). Magtanong sa isang abogado kung paano ito naaangkop sa inyo.',
      ],
      actionSteps: [
        {
          title: 'Humingi ng legal na tulong ngayong araw',
          description:
            'Kung nasa agarang panganib kayo, tumawag muna sa 911. Pagkatapos ay tumawag agad sa Eviction Defense Collaborative (samahan para sa libreng legal na tulong laban sa eviction) sa 415-659-9184. Sabihin sa kanila na ikinandado kayo sa labas, walang utilities, o pinagbabantaan kayo.',
        },
        {
          title: 'Magtago ng patunay, lamang kung ligtas ito',
          description:
            'Kung magagawa ninyo ito nang ligtas, kumuha ng mga litrato o video ng pinalitang kandado, pagkaputol ng utilities, o mga sira. Itago ang bawat text, email, o voicemail, at isulat kung ano ang nangyari at kailan.',
        },
        {
          title: 'Iulat ito sa Rent Board',
          description:
            'Maaari kayong maghain ng Report of Alleged Wrongful Eviction (Ulat ng Hinihinalang Maling Pagpapaalis) sa SF Rent Board (Lupon ng Upa ng San Francisco). Gawin ito bilang dagdag sa—hindi kapalit ng—pagtawag sa isang abogado ngayong araw. Ang paghahain ng ulat sa Rent Board ay hindi humihinto o nagpapabagal sa eviction sa korte.',
        },
      ],
      evidenceChecklist: [
        'Ang inyong kontrata (lease), mga sulat, o bayarin sa utilities na nagpapakitang nakatira kayo roon',
        'Mga litrato o video ng pinalitang kandado, pagkaputol ng utilities, o mga sira',
        'Mga text, email, voicemail, o abiso mula sa landlord ninyo',
        'Mga petsa, oras, at pangalan ng sinumang saksi',
        'Anumang papeles mula sa korte o abiso ng sheriff na natanggap ninyo',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title:
        'Chủ nhà khóa cửa không cho tôi vào, cắt điện nước hoặc đe dọa tôi',
      shortDescription:
        'Chủ nhà đã đổi ổ khóa, cắt điện nước, dọn đồ đạc của quý vị hoặc đang đe dọa quý vị. Hãy tìm trợ giúp pháp lý ngay hôm nay.',
      summary:
        'Hãy tìm trợ giúp pháp lý tại địa phương ngay hôm nay—và gọi 911 trước nếu quý vị đang gặp nguy hiểm. Chủ nhà không được tự ý ép quý vị ra khỏi nhà; họ phải thực hiện quy trình trục xuất hợp pháp tại tòa án. Theo Civil Code § 789.3, chủ nhà không được cố ý cắt các dịch vụ tiện ích (điện, nước, gas), khóa cửa không cho quý vị vào nhà, tháo cửa ra vào hay cửa sổ bên ngoài nhằm mục đích buộc quý vị phải dọn đi. Luật cũng điều chỉnh việc lấy đi đồ đạc của quý vị mà không có sự đồng ý trước bằng văn bản vì mục đích đó, có ngoại lệ về thủ tục xử lý tài sản cá nhân nêu bên dưới. Luật San Francisco cũng cấm chủ nhà đe dọa gây hại thân thể cho quý vị một cách thiếu thiện chí (bad faith). Tòa án có thể tuyên bồi thường thiệt hại nếu chủ nhà vi phạm các luật này. Hãy hỏi luật sư ngay về việc quay lại chỗ ở và xin tòa án biện pháp bảo vệ khẩn cấp.',
      keywords: [
        'khóa cửa không cho vào nhà',
        'đổi ổ khóa',
        'cắt điện',
        'cắt nước',
        'cắt tiện ích',
        'đe dọa',
        'hăm dọa',
        'trục xuất trái luật',
        'vứt đồ đạc',
        'quấy rối',
      ],
      eligibility: [
        'Quý vị thuê nhà tại San Francisco.',
        'Chủ nhà đã khóa cửa không cho quý vị vào, cắt các dịch vụ tiện ích, lấy đi đồ đạc hoặc đang đe dọa quý vị.',
      ],
      exceptions: [
        'Cảnh sát trưởng (sheriff) có thể buộc người thuê nhà rời đi sau khi có phán quyết của tòa án. Nếu quý vị nhận được giấy tờ tòa án hoặc thông báo của cảnh sát trưởng, hãy tìm trợ giúp pháp lý ngay lập tức.',
        'Hãy hỏi chuyên viên tư vấn cho người thuê nhà hoặc luật sư xem luật chống quấy rối người thuê nhà của San Francisco có áp dụng cho chỗ ở của quý vị không.',
        'Civil Code § 789.3 có các quy định cụ thể về ý định chấm dứt hợp đồng thuê của chủ nhà, một ngoại lệ cho các thủ tục pháp lý đối với tài sản cá nhân, và loại trừ một số loại hình lưu trú được định nghĩa tại Civil Code § 1940(b). Hãy hỏi luật sư xem những quy định này áp dụng với trường hợp của quý vị như thế nào.',
      ],
      actionSteps: [
        {
          title: 'Tìm trợ giúp pháp lý ngay hôm nay',
          description:
            'Nếu quý vị đang gặp nguy hiểm tức thì, hãy gọi 911 trước. Sau đó, gọi ngay cho Eviction Defense Collaborative (Tổ chức Bảo vệ Chống Trục xuất) theo số 415-659-9184. Cho họ biết quý vị đang bị khóa cửa không cho vào nhà, bị cắt điện nước hoặc đang bị đe dọa.',
        },
        {
          title: 'Lưu lại bằng chứng, nhưng chỉ khi an toàn',
          description:
            'Nếu quý vị có thể làm một cách an toàn, hãy chụp ảnh hoặc quay video ổ khóa bị đổi, tình trạng bị cắt điện nước hoặc hư hại. Lưu mọi tin nhắn, email, thư thoại và ghi lại chuyện gì đã xảy ra cùng thời gian cụ thể.',
        },
        {
          title: 'Báo cáo lên Ủy ban Thuê nhà (Rent Board)',
          description:
            'Quý vị có thể nộp Báo cáo Nghi ngờ Trục xuất Trái luật (Report of Alleged Wrongful Eviction) lên Ủy ban Thuê nhà San Francisco (SF Rent Board). Hãy làm việc này song song—chứ không thay thế—cho việc gọi luật sư ngay hôm nay. Việc nộp báo cáo lên Ủy ban Thuê nhà không ngăn chặn hay trì hoãn thủ tục trục xuất tại tòa án.',
        },
      ],
      evidenceChecklist: [
        'Hợp đồng thuê nhà, thư từ hoặc hóa đơn điện nước chứng minh quý vị đang sống tại đó',
        'Ảnh hoặc video về ổ khóa bị thay, việc cắt điện nước hoặc thiệt hại',
        'Tin nhắn, email, thư thoại hoặc thông báo từ chủ nhà',
        'Ngày, giờ và tên của bất kỳ nhân chứng nào',
        'Bất kỳ giấy tờ tòa án hoặc thông báo của cảnh sát trưởng (sheriff) nào quý vị nhận được',
      ],
    },
  },

  'sf-landlord-harassment': {
    es: {
      reviewedBy: 'ai-only',
      title: 'Mi propietario me está acosando (San Francisco)',
      shortDescription:
        'La ley de San Francisco prohíbe a los propietarios acosar a los inquilinos de mala fe, incluidas amenazas, abuso del derecho de entrada o corte de servicios.',
      summary:
        'Lleve un registro con fechas de lo que está pasando y hable con un consejero de inquilinos o un abogado sobre sus opciones. Según la Ordenanza de Rentas de San Francisco (S.F. Admin. Code § 37.10B), su propietario —y cualquier persona que trabaje para él— no puede acosarlo realizando ciertos actos enumerados de mala fe. Estos incluyen cortar servicios de vivienda obligatorios, no hacer reparaciones exigidas, abusar del derecho de entrada a su vivienda, amenazar con daño físico, negarse a aceptar un pago legal de renta o pedir información que viole su derecho a la privacidad, incluido su estatus migratorio o de ciudadanía o su número de Seguro Social. Puede reportar el acoso ante la Junta de Rentas de San Francisco (SF Rent Board). Si el acoso consiste en cortar servicios o no hacer reparaciones, también podría pedirle a la Junta de Rentas una reducción de renta. Un tribunal puede otorgar una indemnización por daños y perjuicios por infracciones.',
      keywords: [
        'acoso',
        'hostigamiento',
        'intimidación',
        'amenazas',
        'presión para mudarse',
        'mala fe',
        'no acepta la renta',
        'cortó servicios',
        'estatus migratorio',
        'propietario me acosa',
      ],
      eligibility: [
        'Usted alquila su vivienda en San Francisco.',
        'Su propietario, o alguien que trabaja para él, realizó de mala fe uno de los actos enumerados en S.F. Admin. Code § 37.10B.',
      ],
      exceptions: [
        'Section 37.10B no impide que un propietario lleve a cabo un desalojo legal mediante el debido proceso judicial.',
        'La Junta de Rentas solo puede conceder una reducción de renta por las infracciones de servicios de vivienda y reparaciones indicadas en § 37.10B(a)(1)–(3), no por los demás tipos de acoso.',
        'Algunas partes de Section 37.10B no se pueden hacer cumplir. La nota del editor del código publicado enumera las partes inválidas, incluidas (a)(7), (c)(6) y una frase en (a). Pregúntele a un abogado cuál es el estándar vigente de mala fe y qué recursos legales están disponibles.',
      ],
      actionSteps: [
        {
          title: 'Lleve un registro con fechas',
          description:
            'Anote cada incidente con la fecha, la hora, qué pasó y quién lo vio o escuchó. Guarde todos los mensajes de texto, correos electrónicos, cartas, mensajes de voz, fotos y videos.',
        },
        {
          title: 'Repórtelo ante la Junta de Rentas (Rent Board)',
          description:
            'Puede presentar un Informe de Presunto Desalojo Injustificado (Report of Alleged Wrongful Eviction) ante la Junta de Rentas de San Francisco (SF Rent Board). Para el acoso cubierto por Section 37.10B, la Junta de Rentas le indicará a su propietario que envíe una respuesta por escrito en un plazo de 7 días. Presentar un informe no detiene ni retrasa un desalojo judicial.',
        },
        {
          title: 'Pregunte por una reducción de renta',
          description:
            'Si su propietario cortó servicios de vivienda obligatorios o no hizo reparaciones exigidas, es posible que pueda presentar una petición ante la Junta de Rentas para reducir su renta.',
        },
        {
          title: 'Hable con un consejero de inquilinos o un abogado',
          description:
            'Un consejero o un abogado puede ayudarle a decidir sus próximos pasos. Si se siente físicamente inseguro, llame al 911 de inmediato.',
        },
      ],
      evidenceChecklist: [
        'Un registro con fechas de cada incidente',
        'Mensajes de texto, correos electrónicos, cartas y mensajes de voz de su propietario o de personas que trabajan para él',
        'Fotos o videos que muestren lo que ocurrió',
        'Nombres y datos de contacto de cualquier testigo',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '我的房東正在騷擾我（三藩市）',
      shortDescription:
        '三藩市法律禁止房東惡意騷擾租客，包括作出威脅、濫用進入權或切斷服務。',
      summary:
        '請為發生的事件保留附有日期的記錄，並與租客輔導員或律師討論您的選擇。根據三藩市《租務條例》(Rent Ordinance，S.F. Admin. Code § 37.10B)，您的房東及為其工作的任何人，均不得惡意 (in bad faith) 作出法例列明的特定騷擾行為。這些行為包括切斷規定的住房服務、拒絕進行規定的維修、濫用進入您住所的權利、威脅造成人身傷害、拒絕接受合法的租金付款，或索取侵犯您隱私權的資料，包括公民身分、居留身分或社會安全號碼。您可以向三藩市租務委員會 (SF Rent Board) 舉報騷擾行為。如果騷擾涉及切斷服務或未進行維修，您也可能可以向租務委員會申請減租。對於違法行為，法院可能會判處損害賠償。',
      keywords: [
        '騷擾',
        '恐嚇',
        '威脅',
        '逼遷',
        '迫遷',
        '惡意',
        '拒收租金',
        '切斷服務',
        '查身分',
        '不修房子',
      ],
      eligibility: [
        '您在三藩市租住房屋。',
        '您的房東或為其工作的人惡意作出了 S.F. Admin. Code § 37.10B 所列明的其中一項行為。',
      ],
      exceptions: [
        'Section 37.10B 不會阻止房東透過正當法律程序進行合法驅逐。',
        '租務委員會只能針對 § 37.10B(a)(1)–(3) 所列的住房服務及維修違規批出減租，不能就其他騷擾項目減租。',
        'Section 37.10B 的部分條文無法強制執行。已出版法典的編者註列出了無效部分，包括 (a)(7)、(c)(6) 以及 (a) 款中的一句措辭。請向律師查詢可強制執行的惡意標準及可用的補救措施。',
      ],
      actionSteps: [
        {
          title: '保留附日期的記錄',
          description:
            '記下每次事件的日期、時間、發生了什麼事，以及誰看到或聽到。保存所有短訊、電郵、信件、語音留言、照片和影片。',
        },
        {
          title: '向租務委員會 (Rent Board) 舉報',
          description:
            '您可以向三藩市租務委員會 (SF Rent Board) 提交「涉嫌不當驅逐報告」(Report of Alleged Wrongful Eviction)。對於 Section 37.10B 涵蓋的騷擾，租務委員會會要求房東在 7 天內提交書面回覆。提交報告並不會停止或延緩法院的驅逐程序。',
        },
        {
          title: '查詢申請減租',
          description:
            '如果房東切斷了規定的住房服務或未進行規定的維修，您可能可以向租務委員會遞交申請要求降低租金。',
        },
        {
          title: '與租客輔導員或律師商談',
          description:
            '輔導員或律師可以幫助您決定下一步行動。如果您感到人身安全受到威脅，請立即撥打 911。',
        },
      ],
      evidenceChecklist: [
        '每次事件附有日期的記錄',
        '房東或為其工作人員發出的短訊、電郵、信件及語音留言',
        '顯示發生情況的照片或影片',
        '任何目擊證人的姓名與聯絡方式',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title: 'Nililigalig ako ng landlord ko (San Francisco)',
      shortDescription:
        'Ipinagbabawal ng batas ng San Francisco ang mga landlord na ligaligin ang mga nangungupahan nang may bad faith—kabilang ang pagbabanta, pang-aabuso sa karapatang pumasok, o pagputol ng mga serbisyo.',
      summary:
        'Magtala nang may petsa ng mga nangyayari, at kausapin ang isang tenant counselor o abogado tungkol sa inyong mga opsyon. Sa ilalim ng Rent Ordinance ng San Francisco (S.F. Admin. Code § 37.10B), ang landlord ninyo—at sinumang nagtatrabaho para sa kanya—ay hindi maaaring mangligalig sa inyo sa pamamagitan ng paggawa ng ilang nakalistang gawain nang may bad faith. Kabilang dito ang pagputol sa kinakailangang mga serbisyo sa pabahay, hindi paggawa ng kinakailangang pagkukumpuni, pang-aabuso sa karapatang pumasok sa inyong tirahan, pagbabanta ng pisikal na pananakit, pagtangging tumanggap ng legal na bayad sa upa, o paghingi ng impormasyong lumalabag sa inyong karapatan sa privacy, kabilang ang inyong citizenship status o Social Security number. Maaari ninyong iulat ang panliligalig sa SF Rent Board (Lupon ng Upa ng San Francisco). Kung ang panliligalig ay may kinalaman sa pagputol ng serbisyo o hindi paggawa ng pagkukumpuni, maaari rin kayong humiling sa Rent Board ng bawas sa upa. Maaaring maggawad ang korte ng danyos para sa mga paglabag.',
      keywords: [
        'panliligalig',
        'harassment',
        'pangha-harass',
        'pananakot',
        'banta',
        'pinipilit umalis',
        'bad faith',
        'ayaw tanggapin ang upa',
        'pinutol ang serbisyo',
        'immigration status',
      ],
      eligibility: [
        'Nangungupahan kayo sa San Francisco.',
        'Ginawa ng landlord ninyo, o ng isang taong nagtatrabaho para sa kanya, ang isa sa mga gawaing nakalista sa S.F. Admin. Code § 37.10B nang may bad faith.',
      ],
      exceptions: [
        'Hindi pinipigilan ng Section 37.10B ang landlord na magsagawa ng legal na pagpapaalis (eviction) sa pamamagitan ng tamang proseso ng batas.',
        'Maaari lamang magbigay ang Rent Board ng bawas sa upa para sa mga paglabag sa serbisyo sa pabahay at pagkukumpuni sa § 37.10B(a)(1)–(3), hindi para sa iba pang uri ng panliligalig.',
        'Hindi maaaring ipatupad ang ilang bahagi ng Section 37.10B. Nakalista sa tala ng editor ng nailathalang kodigo ang mga bahaging walang bisa, kabilang ang (a)(7), (c)(6), at isang parirala sa (a). Magtanong sa isang abogado tungkol sa naipatutupad na pamantayan ng bad faith at kung anong mga remedyo ang magagamit.',
      ],
      actionSteps: [
        {
          title: 'Magtala nang may petsa',
          description:
            'Isulat ang bawat insidente kasama ang petsa, oras, kung ano ang nangyari, at kung sino ang nakakita o nakarinig. Itago ang lahat ng text, email, sulat, voicemail, litrato, at video.',
        },
        {
          title: 'Iulat ito sa Rent Board',
          description:
            'Maaari kayong maghain ng Report of Alleged Wrongful Eviction (Ulat ng Hinihinalang Maling Pagpapaalis) sa SF Rent Board (Lupon ng Upa ng San Francisco). Para sa saklaw na panliligalig sa ilalim ng Section 37.10B, sasabihan ng Rent Board ang landlord ninyo na magpadala ng nakasulat na sagot sa loob ng 7 araw. Ang paghahain ng ulat ay hindi humihinto o nagpapabagal sa eviction sa korte.',
        },
        {
          title: 'Magtanong tungkol sa bawas sa upa',
          description:
            'Kung pinutol ng landlord ninyo ang kinakailangang mga serbisyo sa pabahay o hindi gumawa ng kinakailangang pagkukumpuni, maaari kayong maghain ng petisyon sa Rent Board upang pababain ang inyong upa.',
        },
        {
          title: 'Kausapin ang isang tenant counselor o abogado',
          description:
            'Matutulungan kayo ng isang counselor o abogado na magpasya sa inyong mga susunod na hakbang. Kung pakiramdam ninyo ay nasa pisikal na panganib kayo, tumawag agad sa 911.',
        },
      ],
      evidenceChecklist: [
        'Isang talaan na may petsa ng bawat insidente',
        'Mga text, email, sulat, at voicemail mula sa landlord ninyo o mga taong nagtatrabaho para sa kanya',
        'Mga litrato o video na nagpapakita ng nangyari',
        'Mga pangalan at impormasyon sa pakikipag-ugnayan ng sinumang saksi',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title: 'Chủ nhà đang quấy rối tôi (San Francisco)',
      shortDescription:
        'Luật San Francisco cấm chủ nhà quấy rối người thuê nhà một cách thiếu thiện chí—bao gồm đe dọa, lạm dụng quyền vào nhà hoặc cắt dịch vụ.',
      summary:
        'Hãy ghi nhật ký có ngày tháng về những gì đang xảy ra, và trao đổi với chuyên viên tư vấn cho người thuê nhà hoặc luật sư về các lựa chọn của quý vị. Theo Sắc lệnh Thuê nhà của San Francisco (S.F. Admin. Code § 37.10B), chủ nhà—và bất kỳ ai làm việc cho họ—không được quấy rối quý vị bằng cách thực hiện một số hành vi được liệt kê một cách thiếu thiện chí (bad faith). Các hành vi này bao gồm cắt dịch vụ nhà ở bắt buộc, không thực hiện sửa chữa theo yêu cầu, lạm dụng quyền vào nhà quý vị, đe dọa gây hại thân thể, từ chối nhận tiền thuê nhà hợp pháp, hoặc đòi hỏi thông tin vi phạm quyền riêng tư của quý vị, bao gồm tình trạng quốc tịch hay số An sinh Xã hội. Quý vị có thể báo cáo hành vi quấy rối lên Ủy ban Thuê nhà San Francisco (SF Rent Board). Nếu hành vi quấy rối liên quan đến việc cắt dịch vụ hoặc không sửa chữa, quý vị cũng có thể nộp đơn xin Ủy ban Thuê nhà giảm tiền thuê. Tòa án có thể tuyên bồi thường thiệt hại đối với các hành vi vi phạm.',
      keywords: [
        'quấy rối',
        'chủ nhà quấy rối',
        'đe dọa',
        'hăm dọa',
        'ép dọn đi',
        'từ chối nhận tiền thuê',
        'cắt dịch vụ',
        'không sửa chữa',
        'tình trạng di trú',
        'thiếu thiện chí',
      ],
      eligibility: [
        'Quý vị thuê nhà tại San Francisco.',
        'Chủ nhà, hoặc người làm việc cho họ, đã thực hiện một trong các hành vi được liệt kê trong S.F. Admin. Code § 37.10B một cách thiếu thiện chí (bad faith).',
      ],
      exceptions: [
        'Section 37.10B không ngăn cản chủ nhà thực hiện việc trục xuất hợp pháp thông qua đúng quy trình pháp lý.',
        'Ủy ban Thuê nhà chỉ có thể quyết định giảm tiền thuê đối với các vi phạm về dịch vụ nhà ở và sửa chữa nêu tại § 37.10B(a)(1)–(3), không áp dụng cho các hành vi quấy rối khác.',
        'Một số phần của Section 37.10B không thể thi hành. Ghi chú của ban biên tập trong bộ luật công bố liệt kê các phần không có hiệu lực, bao gồm (a)(7), (c)(6) và một cụm từ trong khoản (a). Hãy hỏi luật sư về tiêu chuẩn thiếu thiện chí có hiệu lực thi hành và các biện pháp khắc phục hiện có.',
      ],
      actionSteps: [
        {
          title: 'Ghi nhật ký có ngày tháng',
          description:
            'Ghi lại từng sự việc kèm ngày, giờ, chuyện gì đã xảy ra và ai đã nhìn thấy hoặc nghe thấy. Lưu giữ mọi tin nhắn, email, thư từ, thư thoại, ảnh và video.',
        },
        {
          title: 'Báo cáo lên Ủy ban Thuê nhà (Rent Board)',
          description:
            'Quý vị có thể nộp Báo cáo Nghi ngờ Trục xuất Trái luật (Report of Alleged Wrongful Eviction) lên Ủy ban Thuê nhà San Francisco (SF Rent Board). Đối với hành vi quấy rối thuộc phạm vi Section 37.10B, Ủy ban Thuê nhà sẽ yêu cầu chủ nhà gửi phản hồi bằng văn bản trong vòng 7 ngày. Việc nộp báo cáo không ngăn chặn hay trì hoãn thủ tục trục xuất tại tòa án.',
        },
        {
          title: 'Hỏi về việc xin giảm tiền thuê nhà',
          description:
            'Nếu chủ nhà cắt dịch vụ nhà ở bắt buộc hoặc không thực hiện sửa chữa theo quy định, quý vị có thể nộp đơn lên Ủy ban Thuê nhà để xin giảm tiền thuê.',
        },
        {
          title:
            'Trao đổi với chuyên viên tư vấn cho người thuê nhà hoặc luật sư',
          description:
            'Chuyên viên tư vấn hoặc luật sư có thể giúp quý vị quyết định bước tiếp theo. Nếu quý vị cảm thấy không an toàn về mặt thân thể, hãy gọi 911 ngay lập tức.',
        },
      ],
      evidenceChecklist: [
        'Nhật ký có ghi ngày tháng của từng sự việc',
        'Tin nhắn, email, thư từ và thư thoại từ chủ nhà hoặc người làm việc cho họ',
        'Ảnh hoặc video ghi lại sự việc đã xảy ra',
        'Tên và thông tin liên hệ của bất kỳ nhân chứng nào',
      ],
    },
  },

  'sf-buyout-offer': {
    es: {
      reviewedBy: 'ai-only',
      title: 'Mi propietario me ofrece dinero para que me mude (San Francisco)',
      shortDescription:
        'Usted no tiene que aceptar un acuerdo de desocupación voluntaria (buyout). En San Francisco, su propietario debe darle un formulario de divulgación antes de iniciar conversaciones y, por lo general, usted tiene hasta el día 45 inclusive después de que todas las partes firmen para cancelar.',
      summary:
        'Usted puede decir que no a una oferta de buyout y debería hablar con un abogado o un consejero de inquilinos antes de firmar nada o mudarse. Según S.F. Admin. Code § 37.9E, antes de iniciar negociaciones de buyout, su propietario debe entregar a cada inquilino de la unidad un formulario escrito de divulgación de la Junta de Rentas de San Francisco (SF Rent Board). Usted tiene derecho a rechazar las conversaciones o cualquier acuerdo, y puede consultar primero con un abogado. Todo acuerdo de buyout debe estar por escrito y no puede firmarse antes de que pasen al menos 30 días desde que empezaron las conversaciones. Después de que todos firmen, usted por lo general tiene hasta 45 días inclusive para cancelar (rescindir) el acuerdo. Si usted no cancela, su propietario debe presentar el acuerdo ante la Junta de Rentas entre los días 46 y 59 después de que todos hayan firmado. Si faltan cláusulas obligatorias o las iniciales de los inquilinos, el acuerdo puede no ser válido y usted podría tener derechos adicionales para cancelar.',
      keywords: [
        'buyout',
        'dinero para mudarme',
        'me pagan para salir',
        'oferta para desocupar',
        'acuerdo de desocupación',
        'cancelar buyout',
        'rescindir',
        '45 días',
        'cash for keys',
      ],
      eligibility: [
        'Usted alquila su vivienda en San Francisco y su propietario le ofrece dinero para que se mude.',
      ],
      exceptions: [
        'Un acuerdo para resolver una demanda de desalojo activa (llamada caso de retención ilícita o unlawful detainer) no es un acuerdo de buyout bajo esta ley.',
        'Ciertos acuerdos para mudarse a una unidad sustituta según Planning Code § 317.2(d)(2)(D)(ii), subpárrafo a., tampoco están cubiertos por esta ley.',
        'El plazo de 45 días no siempre termina su derecho a cancelar. Según S.F. Admin. Code § 37.9E(f), un acuerdo que no cumple los requisitos especificados en los apartados (f)(1)–(5) no tiene efecto y puede cancelarse en cualquier momento. Pregúntele a un abogado antes de asumir que se le acabó el tiempo.',
      ],
      actionSteps: [
        {
          title: 'Sepa que puede decir que no',
          description:
            'Usted no tiene que conversar sobre un buyout ni tiene que firmar ningún acuerdo de buyout.',
        },
        {
          title: 'Pida el formulario de divulgación de la Junta de Rentas',
          description:
            'Antes de comenzar las conversaciones de buyout, su propietario debe entregar a cada inquilino de su unidad un formulario escrito de divulgación de la Junta de Rentas de San Francisco (SF Rent Board).',
        },
        {
          title: 'Hable con un abogado o consejero antes de firmar',
          description:
            'Usted tiene derecho a hablar primero con un abogado o un consejero de inquilinos. Dejar una vivienda con control de renta es difícil de deshacer.',
        },
        {
          title: 'Verifique el período de espera y las reglas de registro',
          description:
            'Todo acuerdo de buyout debe estar por escrito y no puede firmarse antes de 30 días desde que comienzan las conversaciones. Si usted no cancela, su propietario debe presentar el acuerdo ante la Junta de Rentas entre los días 46 y 59 después de que todos firmen. Los acuerdos cancelados no tienen que presentarse. Puede preguntarle a la Junta de Rentas sobre los registros presentados.',
        },
        {
          title: 'Actúe rápido si quiere cancelar',
          description:
            'Normalmente tiene hasta 45 días inclusive después de que todos firmen para cancelar (rescindir). Dentro de ese plazo, entregue en mano, envíe por correo electrónico o envíe por correo postal a su propietario una declaración diciendo que ha cancelado (rescindido) el acuerdo de buyout, y guarde prueba. Consulte pronto a un abogado sobre acuerdos defectuosos y cualquier derecho adicional.',
        },
        {
          title: 'Reporte amenazas o presiones',
          description:
            'Si su propietario intenta obligarlo a salir usando ofertas de buyout acompañadas de amenazas o intimidación, eso puede ser acoso ilegal. Puede reportarlo ante la Junta de Rentas.',
        },
      ],
      evidenceChecklist: [
        'El formulario de divulgación de la Junta de Rentas, si su propietario le dio uno, y la fecha en que lo recibió',
        'Cada oferta escrita de buyout y mensaje relacionado con el buyout',
        'La fecha en que se firmó cualquier acuerdo y prueba de cualquier aviso de cancelación que haya enviado',
      ],
    },
    'zh-Hant': {
      reviewedBy: 'ai-only',
      title: '我的房東出錢叫我搬走（三藩市）',
      shortDescription:
        '您不必接受買斷協議 (buyout)。在三藩市，房東在開始商談前必須先給您一份披露表格，而且所有當事人簽署後，您一般可在第 45 天結束前（含當天）取消。',
      summary:
        '您可以拒絕買斷 (buyout) 提議，而且在簽署任何文件或搬走之前，應先諮詢律師或租客輔導員。根據 S.F. Admin. Code § 37.9E，在開始買斷商談之前，您的房東必須向單位內的每位租客提供三藩市租務委員會 (SF Rent Board) 的書面披露表格。您有權拒絕商談或任何協議，並可先諮詢律師。任何買斷協議都必須採用書面形式，且在開始商談後至少滿 30 天才能簽署。在各方都簽署之後，您一般有最多 45 天（含第 45 天）可以取消（撤銷，rescind）該協議。如果您沒有取消，房東必須在各方簽署後的第 46 天至第 59 天之間將協議提交給租務委員會備案。如果協議缺少必要條款或租客簡簽 (initials)，該協議可能無效，您也可能擁有額外的取消權利。',
      keywords: [
        '買斷',
        '買斷協議',
        'buyout',
        '出錢叫我搬走',
        '賠錢搬家',
        '搬遷費',
        '取消買斷',
        '撤銷',
        '45天',
        '租客買斷',
      ],
      eligibility: ['您在三藩市租住房屋，而您的房東提出付錢請您搬走。'],
      exceptions: [
        '用來和解正在進行中的驅逐訴訟（非法佔用訴訟，unlawful detainer）的協議，不屬於本法所指的買斷協議。',
        '根據 Planning Code § 317.2(d)(2)(D)(ii) 第 a 小段搬入替代單位的特定協議，也不受本法涵蓋。',
        '45 天期限並不一定終止您的取消權利。根據 S.F. Admin. Code § 37.9E(f)，不符合第 (f)(1)–(5) 款指定要求的協議無效，且可隨時取消。在假定您的期限已過之前，請先諮詢律師。',
      ],
      actionSteps: [
        {
          title: '知道您有權說不',
          description: '您不必商談買斷，也不必簽署任何買斷協議。',
        },
        {
          title: '索取租務委員會披露表格',
          description:
            '在買斷商談開始前，您的房東必須向單位內的每位租客提供三藩市租務委員會 (SF Rent Board) 的書面披露表格。',
        },
        {
          title: '簽署前先諮詢律師或輔導員',
          description:
            '您有權先與律師或租客輔導員商談。放棄受租金管制的住所後很難挽回。',
        },
        {
          title: '核對等候期和備案規則',
          description:
            '任何買斷協議都必須是書面的，且不得早於商談開始後 30 天簽署。如果您沒有取消，房東必須在各方簽署後的第 46 天至第 59 天之間將協議交給租務委員會備案。已取消的協議無須備案。您可以向租務委員會查詢備案記錄。',
        },
        {
          title: '若想取消，請盡快行動',
          description:
            '您通常在各方簽署後最多 45 天內（含第 45 天）可以取消（撤銷，rescind）。請在該期限內親自遞交、電郵或郵寄聲明給房東，表明您已取消（撤銷）該買斷協議，並保留寄送證明。請儘快向律師查詢有缺陷的協議及任何額外權利。',
        },
        {
          title: '舉報威脅或施壓',
          description:
            '如果房東以買斷提議配合威脅或恐嚇手段迫使您搬走，這可能構成非法騷擾。您可以向租務委員會舉報。',
        },
      ],
      evidenceChecklist: [
        '租務委員會披露表格（若房東曾給您）以及您收到的日期',
        '每一份書面買斷提議及與買斷有關的訊息',
        '任何協議的簽署日期，以及您寄出任何取消通知的證明',
      ],
    },
    fil: {
      reviewedBy: 'ai-only',
      title:
        'Nag-aalok ng pera ang landlord ko para umalis ako (San Francisco)',
      shortDescription:
        'Hindi ninyo kailangang tumanggap ng buyout. Sa San Francisco, kailangang magbigay ang landlord ninyo ng disclosure form bago magsimula ang usapan, at karaniwang mayroon kayong hanggang at kabilang ang ika-45 araw pagkatapos pumirma ang lahat ng panig upang magkansela.',
      summary:
        'Maaari kayong tumanggi sa alok na buyout (alok na bayad upang umalis), at dapat kayong makipag-usap sa isang abogado o tenant counselor bago pumirma ng kahit ano o umalis. Sa ilalim ng S.F. Admin. Code § 37.9E, bago magsimula ang usapan tungkol sa buyout, kailangang bigyan ng landlord ninyo ang bawat nangungupahan sa unit ng nakasulat na disclosure form mula sa SF Rent Board (Lupon ng Upa ng San Francisco). May karapatan kayong tumanggi sa usapan o sa anumang kasunduan, at maaari muna kayong kumonsulta sa abogado. Ang anumang kasunduan sa buyout ay dapat nakasulat at hindi maaaring pirmahan nang mas maaga sa 30 araw matapos magsimula ang usapan. Pagkatapos pumirma ng lahat, karaniwang mayroon kayong hanggang at kabilang ang ika-45 araw upang kanselahin (rescind) ang kasunduan. Kung hindi kayo nagkansela, kailangang ihain ng landlord ninyo ang kasunduan sa Rent Board sa pagitan ng ika-46 at ika-59 na araw matapos pumirma ang lahat. Kung kulang ang kinakailangang mga tuntunin o inisyal ng nangungupahan, maaaring hindi balido ang kasunduan at maaaring may karagdagang karapatan kayong magkansela.',
      keywords: [
        'buyout',
        'binabayaran para umalis',
        'alok na pera para lumipat',
        'cash for keys',
        'kanselahin ang buyout',
        'rescind',
        '45 araw',
        'kasunduan sa pag-alis',
      ],
      eligibility: [
        'Nangungupahan kayo sa San Francisco at nag-aalok ang landlord ninyo na bayaran kayo upang umalis.',
      ],
      exceptions: [
        'Ang kasunduan upang ayusin ang isang nakabinbing kaso ng pagpapaalis (tinatawag na unlawful detainer case) ay hindi buyout agreement sa ilalim ng batas na ito.',
        'Hindi rin saklaw ng batas na ito ang ilang kasunduang lumipat sa kapalit na unit sa ilalim ng Planning Code § 317.2(d)(2)(D)(ii), subparagraph a.',
        'Hindi laging tinatapos ng 45-araw na deadline ang inyong karapatang magkansela. Sa ilalim ng S.F. Admin. Code § 37.9E(f), ang kasunduang hindi nakatutugon sa mga tinukoy na kinakailangan sa mga subsection (f)(1)–(5) ay walang bisa at maaaring kanselahin anumang oras. Magtanong sa isang abogado bago ipalagay na tapos na ang inyong panahon.',
      ],
      actionSteps: [
        {
          title: 'Alaming maaari kayong tumanggi',
          description:
            'Hindi ninyo kailangang makipag-usap tungkol sa buyout, at hindi ninyo kailangang pumirma ng anumang kasunduan sa buyout.',
        },
        {
          title: 'Hingin ang disclosure form ng Rent Board',
          description:
            'Bago magsimula ang usapan sa buyout, kailangang bigyan ng landlord ninyo ang bawat nangungupahan sa inyong unit ng nakasulat na disclosure form mula sa SF Rent Board (Lupon ng Upa ng San Francisco).',
        },
        {
          title: 'Kausapin ang isang abogado o counselor bago pumirma',
          description:
            'May karapatan kayong makipag-usap muna sa isang abogado o tenant counselor. Mahirap nang bawiin ang pagbitiw sa isang tirahang may rent control.',
        },
        {
          title:
            'Suriin ang panahon ng paghihintay at mga patakaran sa paghahain',
          description:
            'Ang anumang kasunduan sa buyout ay dapat nakasulat at hindi maaaring pirmahan nang mas maaga sa 30 araw matapos magsimula ang usapan. Kung hindi kayo nagkansela, kailangang ihain ng landlord ninyo ang kasunduan sa Rent Board sa pagitan ng ika-46 at ika-59 na araw matapos pumirma ang lahat. Hindi kailangang ihain ang mga kinanselang kasunduan. Maaari kayong magtanong sa Rent Board tungkol sa mga tala ng paghahain.',
        },
        {
          title: 'Kumilos agad kung gusto ninyong magkansela',
          description:
            'Karaniwang mayroon kayong hanggang at kabilang ang 45 araw pagkatapos pumirma ang lahat upang magkansela (rescind). Sa loob ng panahong iyon, ihatid nang personal, i-email, o ipadala sa koreo sa landlord ninyo ang isang pahayag na nagsasabing kinansela (rescinded) na ninyo ang kasunduan sa buyout, at magtago ng patunay. Magtanong agad sa isang abogado tungkol sa mga depektibong kasunduan at anumang karagdagang karapatan.',
        },
        {
          title: 'Iulat ang mga banta o panggigipit',
          description:
            'Kung sinusubukan kayong pilitin ng landlord ninyo na umalis gamit ang mga alok na buyout na may kasamang banta o pananakot, maaaring ilegal na panliligalig (harassment) iyan. Maaari ninyo itong iulat sa Rent Board.',
        },
      ],
      evidenceChecklist: [
        'Ang disclosure form ng Rent Board, kung binigyan kayo ng landlord ninyo, at ang petsa kung kailan ninyo ito natanggap',
        'Bawat nakasulat na alok ng buyout at mensahe tungkol sa buyout',
        'Ang petsa kung kailan pinirmahan ang anumang kasunduan, at patunay ng anumang abiso ng pagkansela na ipinadala ninyo',
      ],
    },
    vi: {
      reviewedBy: 'ai-only',
      title: 'Chủ nhà đề nghị trả tiền để tôi dọn đi (San Francisco)',
      shortDescription:
        'Quý vị không bắt buộc phải chấp nhận thỏa thuận mua lại hợp đồng thuê (buyout). Tại San Francisco, chủ nhà phải đưa mẫu công bố thông tin trước khi thương lượng, và quý vị thường có đến hết ngày thứ 45 sau khi tất cả các bên ký để hủy bỏ.',
      summary:
        'Quý vị có quyền từ chối đề nghị trả tiền để dọn đi (buyout), và nên trao đổi với luật sư hoặc chuyên viên tư vấn cho người thuê nhà trước khi ký bất cứ giấy tờ nào hay dọn đi. Theo S.F. Admin. Code § 37.9E, trước khi bắt đầu thương lượng buyout, chủ nhà phải cung cấp cho từng người thuê trong căn hộ một mẫu công bố thông tin bằng văn bản của Ủy ban Thuê nhà San Francisco (SF Rent Board). Quý vị có quyền từ chối thương lượng hoặc từ chối mọi thỏa thuận, và có thể tham khảo ý kiến luật sư trước. Mọi thỏa thuận buyout phải được lập bằng văn bản và không được ký sớm hơn 30 ngày kể từ khi bắt đầu thương lượng. Sau khi tất cả các bên đã ký, quý vị thường có tối đa và bao gồm ngày thứ 45 để hủy bỏ (rescind) thỏa thuận. Nếu quý vị không hủy bỏ, chủ nhà phải nộp thỏa thuận cho Ủy ban Thuê nhà từ ngày thứ 46 đến ngày thứ 59 sau khi tất cả các bên đã ký. Nếu thiếu các điều khoản bắt buộc hoặc chữ ký tắt của người thuê, thỏa thuận có thể không có hiệu lực và quý vị có thể có thêm quyền hủy bỏ.',
      keywords: [
        'buyout',
        'trả tiền để dọn đi',
        'mua lại hợp đồng thuê',
        'tiền đền bù dọn nhà',
        'cash for keys',
        'hủy thỏa thuận buyout',
        '45 ngày',
        'đề nghị dọn đi',
      ],
      eligibility: [
        'Quý vị thuê nhà tại San Francisco và chủ nhà đang đề nghị trả tiền để quý vị dọn đi.',
      ],
      exceptions: [
        'Thỏa thuận dàn xếp một vụ kiện trục xuất đang chờ xử lý (gọi là vụ kiện unlawful detainer) không phải là thỏa thuận buyout theo luật này.',
        'Một số thỏa thuận chuyển sang căn hộ thay thế theo Planning Code § 317.2(d)(2)(D)(ii), tiểu mục a., cũng không thuộc phạm vi điều chỉnh của luật này.',
        'Thời hạn 45 ngày không phải lúc nào cũng chấm dứt quyền hủy bỏ của quý vị. Theo S.F. Admin. Code § 37.9E(f), thỏa thuận không đáp ứng các yêu cầu cụ thể tại các khoản (f)(1)–(5) sẽ không có hiệu lực và có thể bị hủy bỏ bất cứ lúc nào. Hãy hỏi luật sư trước khi cho rằng thời hạn của quý vị đã hết.',
      ],
      actionSteps: [
        {
          title: 'Biết rằng quý vị có quyền từ chối',
          description:
            'Quý vị không phải trao đổi về việc buyout và cũng không phải ký bất kỳ thỏa thuận buyout nào.',
        },
        {
          title: 'Yêu cầu mẫu công bố thông tin của Ủy ban Thuê nhà',
          description:
            'Trước khi bắt đầu thương lượng buyout, chủ nhà phải đưa cho từng người thuê trong căn hộ một mẫu công bố thông tin bằng văn bản của Ủy ban Thuê nhà San Francisco (SF Rent Board).',
        },
        {
          title: 'Hỏi luật sư hoặc chuyên viên tư vấn trước khi ký',
          description:
            'Quý vị có quyền trao đổi với luật sư hoặc chuyên viên tư vấn cho người thuê nhà trước. Việc từ bỏ một chỗ ở thuộc diện kiểm soát tiền thuê nhà (rent control) rất khó đảo ngược.',
        },
        {
          title: 'Kiểm tra thời gian chờ và quy định nộp hồ sơ',
          description:
            'Mọi thỏa thuận buyout phải bằng văn bản và không được ký sớm hơn 30 ngày kể từ khi bắt đầu thương lượng. Nếu quý vị không hủy bỏ, chủ nhà phải nộp thỏa thuận lên Ủy ban Thuê nhà từ ngày thứ 46 đến ngày thứ 59 sau khi tất cả các bên đã ký. Các thỏa thuận đã bị hủy không cần phải nộp. Quý vị có thể hỏi Ủy ban Thuê nhà về hồ sơ đã nộp.',
        },
        {
          title: 'Hành động nhanh nếu quý vị muốn hủy bỏ',
          description:
            'Thông thường quý vị có tối đa và bao gồm 45 ngày sau khi tất cả các bên ký để hủy bỏ (rescind). Trong thời hạn đó, hãy giao tận tay, gửi email hoặc gửi thư qua bưu điện cho chủ nhà một thông báo nói rõ quý vị đã hủy bỏ (rescind) thỏa thuận buyout, và giữ lại bằng chứng. Hãy sớm hỏi luật sư về các thỏa thuận có thiếu sót và bất kỳ quyền bổ sung nào.',
        },
        {
          title: 'Báo cáo hành vi đe dọa hoặc gây áp lực',
          description:
            'Nếu chủ nhà cố ép quý vị dọn đi bằng các đề nghị buyout đi kèm đe dọa hoặc hăm dọa, đó có thể là hành vi quấy rối trái luật. Quý vị có thể báo cáo lên Ủy ban Thuê nhà.',
        },
      ],
      evidenceChecklist: [
        'Mẫu công bố thông tin của Ủy ban Thuê nhà, nếu chủ nhà có đưa, kèm ngày quý vị nhận được',
        'Mọi đề nghị buyout bằng văn bản và tin nhắn liên quan đến việc buyout',
        'Ngày ký của bất kỳ thỏa thuận nào, và bằng chứng của bất kỳ thông báo hủy bỏ nào quý vị đã gửi',
      ],
    },
  },
};
