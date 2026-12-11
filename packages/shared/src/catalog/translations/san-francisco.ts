// Translations of the San Francisco sections (../cities/san-francisco.ts), by
// the statewide guide's id. Notes and steps line up with the English by
// position. Sections with only a help list need none: those stay in English.

import type { CitySection } from '../../types.ts';

export const translations: Record<string, CitySection['translations']> = {
  'eviction-notice': {
    es: {
      firstStep: {
        title: 'Obtenga ayuda calificada hoy mismo',
        description:
          'Llame a Colaborativo de Defensa contra Desalojos (Eviction Defense Collaborative) al 415-659-9184. Dígales la fecha en que recibió el aviso o los documentos judiciales.',
      },
      notes: [
        'S.F. Admin. Code § 37.9(b) establece una excepción al requisito de causa justa de § 37.9(a) cuando el propietario vive en la misma unidad de renta con el inquilino.',
      ],
      steps: [
        {
          title:
            'Pregúntele a un abogado si la ley de desalojo de San Francisco cubre su vivienda',
          description:
            'Pregúntele si la Ordenanza de Rentas de San Francisco (San Francisco Rent Ordinance) § 37.9 cubre su vivienda, y si el motivo y el aviso de su propietario cumplen con esa ley. Las leyes de causa justa de San Francisco y del estado no se aplican ambas a la misma propiedad.',
        },
        {
          title:
            'Pídale a un abogado que revise los montos de renta impaga y los cargos',
          description:
            'A partir del 29 de noviembre de 2026, la ley de San Francisco (S.F. Admin. Code § 37.9(a)(1)(D)) limita los desalojos por falta de pago a montos adeudados que superen un mes de renta justa de mercado para una unidad de su tamaño en el área metropolitana de San Francisco, fijada cada año por el Departamento de Vivienda y Desarrollo Urbano de EE. UU. (U.S. Department of Housing and Urban Development, HUD). El aviso por escrito exigido por § 37.9(c) debe indicar cuántas habitaciones tiene su unidad. Pregúntele a un abogado cómo se aplica esta regla y qué hacer si falta esa información. Esta regla no cancela la renta que usted debe ni impide que su propietario cobre la renta adeudada. La sección 37.9(a)(1)(A) tampoco permite el desalojo por cargos impagos cobrados en violación de § 37.9G(d) u otra ley; las nuevas divulgaciones de cargos de § 37.9G(d) se aplican a contratos de arrendamiento fechados el 1 de enero de 2027 o después. Cumpla con todos los plazos de respuesta.',
        },
      ],
    },
    'zh-Hant': {
      firstStep: {
        title: '今天就尋求合資格的協助',
        description:
          '請致電反迫遷辯護協作組織 (Eviction Defense Collaborative)，電話 415-659-9184。告訴他們您收到通知或法院文件的日期。',
      },
      notes: [
        'S.F. Admin. Code § 37.9(b) 對 § 37.9(a) 的正當理由要求設有例外，適用於房東與租客同住一個出租單位的情況。',
      ],
      steps: [
        {
          title: '諮詢律師三藩市迫遷法是否涵蓋您的住所',
          description:
            '請查詢三藩市《租務條例》(San Francisco Rent Ordinance) § 37.9 是否涵蓋您的住所，以及您房東的理由和通知是否符合該法律。三藩市和州的正當理由法律不會同時適用於同一物業。',
        },
        {
          title: '請律師檢查欠租金額及相關費用',
          description:
            '自 2026 年 11 月 29 日起，三藩市法律（S.F. Admin. Code § 37.9(a)(1)(D)）將欠租迫遷限制於欠款超過三藩市都會區同類大小單位一個月公平市場租金的情況，該租金標準由美國住房及城市發展部 (U.S. Department of Housing and Urban Development, HUD) 每年訂定。根據 § 37.9(c) 規定發出的書面通知必須列明您單位的睡房數目。請向律師查詢這項規定如何適用，以及若缺少該資料應如何處理。此規定不會取消您所欠的租金，也不會阻止房東追討應付租金。S.F. Admin. Code § 37.9(a)(1)(A) 亦不容許房東因未繳付違反 § 37.9G(d) 或其他法律所收取的費用而迫遷租客；新的 § 37.9G(d) 費用披露規定適用於日期為 2027 年 1 月 1 日或之後的租約。請務必遵守所有回應期限。',
        },
      ],
    },
    fil: {
      firstStep: {
        title: 'Humingi ng kwalipikadong tulong ngayong araw',
        description:
          'Tawagan ang Eviction Defense Collaborative sa 415-659-9184. Sabihin sa kanila ang petsa kung kailan ninyo natanggap ang abiso o mga papeles ng korte.',
      },
      notes: [
        'May eksepsiyon ang S.F. Admin. Code § 37.9(b) sa kinakailangang makatwirang dahilan (just cause) ng § 37.9(a) kapag nakatira ang landlord sa parehong inuupahang unit kasama ng tenant.',
      ],
      steps: [
        {
          title:
            'Magtanong sa abogado kung saklaw ng batas ng San Francisco sa eviction ang inyong tirahan',
          description:
            'Itanong kung ang San Francisco Rent Ordinance § 37.9 ang sumasakop sa inyong tirahan, at kung sumusunod sa batas na iyon ang dahilan at abiso ng inyong landlord. Hindi sabay na naaangkop sa iisang ari-arian ang mga batas sa makatwirang dahilan ng San Francisco at ng estado.',
        },
        {
          title:
            'Magpatingin sa abogado tungkol sa halaga ng hindi nabayarang upa at mga singil',
          description:
            'Simula Nobyembre 29, 2026, nililimitahan ng batas ng San Francisco (S.F. Admin. Code § 37.9(a)(1)(D)) ang eviction dahil sa hindi pagbabayad ng upa sa mga hindi nabayarang halaga na lampas sa isang buwang fair market rent para sa isang unit na kasinglaki ng sa inyo sa San Francisco metropolitan area, na itinatakda taon-taon ng U.S. Department of Housing and Urban Development (HUD). Ang nakasulat na abiso na kailangan sa ilalim ng § 37.9(c) ay dapat magsaad kung ilang silid-tulugan (bedrooms) mayroon ang inyong unit. Magtanong sa abogado kung paano naaangkop ang patakarang ito at kung ano ang gagawin kung kulang ang impormasyong iyon. Hindi binubura ng patakarang ito ang upa na utang ninyo at hindi nito pinipigilan ang inyong landlord na singilin ang dapat bayarang upa. Hindi rin pinapayagan ng Section 37.9(a)(1)(A) ang eviction dahil sa hindi nabayarang mga singil na ipinataw nang labag sa § 37.9G(d) o iba pang batas; ang mga bagong pagbubunyag ng singil sa § 37.9G(d) ay naaangkop sa mga kontrata ng upa na may petsang Enero 1, 2027 o mas bago. Huwag palampasin ang anumang deadline ng pagsagot.',
        },
      ],
    },
    vi: {
      firstStep: {
        title: 'Tìm trợ giúp có chuyên môn ngay hôm nay',
        description:
          'Hãy gọi cho Tổ chức Bảo vệ Chống Trục xuất (Eviction Defense Collaborative) theo số 415-659-9184. Cho họ biết ngày quý vị nhận được thông báo hoặc giấy tờ tòa án.',
      },
      notes: [
        'S.F. Admin. Code § 37.9(b) quy định ngoại lệ đối với yêu cầu về lý do chính đáng của § 37.9(a) khi chủ nhà sống chung trong cùng căn hộ cho thuê với người thuê nhà.',
      ],
      steps: [
        {
          title:
            'Hỏi luật sư xem luật trục xuất của San Francisco có áp dụng cho căn nhà của quý vị không',
          description:
            'Hãy hỏi xem Sắc lệnh Thuê nhà San Francisco (San Francisco Rent Ordinance) § 37.9 có áp dụng cho căn nhà của quý vị không, và liệu lý do cùng thông báo của chủ nhà có tuân theo luật đó hay không. Hai luật về lý do chính đáng của San Francisco và của tiểu bang không cùng lúc áp dụng cho cùng một bất động sản.',
        },
        {
          title: 'Nhờ luật sư kiểm tra số tiền thuê còn nợ và các khoản phí',
          description:
            'Bắt đầu từ ngày 29 tháng 11 năm 2026, luật San Francisco (S.F. Admin. Code § 37.9(a)(1)(D)) giới hạn việc trục xuất do không trả tiền thuê ở những khoản nợ vượt quá một tháng tiền thuê theo giá thị trường hợp lý cho căn hộ cùng cỡ tại khu vực đô thị San Francisco, do Bộ Gia cư và Phát triển Đô thị Hoa Kỳ (U.S. Department of Housing and Urban Development, HUD) ấn định hằng năm. Thông báo bằng văn bản theo quy định tại § 37.9(c) phải ghi rõ căn hộ của quý vị có bao nhiêu phòng ngủ. Hãy hỏi luật sư quy định này áp dụng thế nào và phải làm gì nếu thiếu thông tin đó. Quy định này không xóa bỏ tiền thuê mà quý vị còn nợ hay ngăn chủ nhà thu hồi tiền thuê đến hạn. Mục § 37.9(a)(1)(A) cũng không cho phép trục xuất vì chưa trả các khoản phí bị thu trái với § 37.9G(d) hoặc luật khác; các quy định công khai phí mới theo § 37.9G(d) áp dụng cho hợp đồng thuê nhà ghi ngày 1 tháng 1 năm 2027 trở về sau. Hãy tuân thủ mọi hạn chót phản hồi.',
        },
      ],
    },
  },
  'lockout-or-threats': {
    es: {
      firstStep: {
        title: 'Busque ayuda legal hoy mismo',
        description:
          'Si está en peligro inmediato, llame al 911 primero. Luego llame de inmediato a Colaborativo de Defensa contra Desalojos (Eviction Defense Collaborative) al 415-659-9184. Dígales que le cerraron el acceso, le cortaron los servicios o lo están amenazando.',
      },
      notes: [
        'La ley de San Francisco prohíbe que los propietarios lo amenacen con daño físico de mala fe. Un tribunal puede otorgar una indemnización por daños y perjuicios si su propietario infringe esta ley.',
        'Pregúntele a un consejero de inquilinos o a un abogado si la ley de acoso a inquilinos de San Francisco cubre su vivienda.',
      ],
      steps: [
        {
          title: 'Repórtelo ante la Junta de Rentas (Rent Board)',
          description:
            'Puede presentar un Informe de Presunto Desalojo Injustificado (Report of Alleged Wrongful Eviction) ante la Junta de Rentas. Hágalo además de llamar a un abogado hoy mismo, no en lugar de hacerlo. Presentar un informe ante la Junta de Rentas no detiene ni retrasa un desalojo judicial.',
        },
      ],
    },
    'zh-Hant': {
      firstStep: {
        title: '今天就尋求法律協助',
        description:
          '如果您有即時危險，請先打 911。然後立即致電反迫遷辯護協作組織 (Eviction Defense Collaborative)，電話 415-659-9184。告訴他們您被鎖在門外、被斷水電或正受到威脅。',
      },
      notes: [
        '三藩市法律禁止房東惡意 (in bad faith) 威脅對您造成人身傷害。如果房東違反這項法律，法院可能會判處損害賠償。',
        '請向租客輔導員或律師查詢三藩市的租客反騷擾法是否涵蓋您的住所。',
      ],
      steps: [
        {
          title: '向租務委員會 (Rent Board) 舉報',
          description:
            '您可以向租務委員會提交「涉嫌不當迫遷報告」(Report of Alleged Wrongful Eviction)。請將此作為今天聯絡律師以外的額外步驟，而非替代方案。向租務委員會提交報告並不會停止或延緩法院的迫遷程序。',
        },
      ],
    },
    fil: {
      firstStep: {
        title: 'Humingi ng legal na tulong ngayong araw',
        description:
          'Kung nasa agarang panganib kayo, tumawag muna sa 911. Pagkatapos ay tumawag agad sa Eviction Defense Collaborative sa 415-659-9184. Sabihin sa kanila na ikinandado kayo sa labas, walang utilities, o pinagbabantaan kayo.',
      },
      notes: [
        'Ipinagbabawal ng batas ng San Francisco ang mga landlord na pagbantaan kayo ng pisikal na pananakit nang may bad faith. Maaaring maggawad ang korte ng danyos kung nilabag ng landlord ninyo ang batas na ito.',
        'Magtanong sa isang tenant counselor o abogado kung saklaw ng batas laban sa panliligalig sa tenant ng San Francisco ang inyong tirahan.',
      ],
      steps: [
        {
          title: 'Iulat ito sa Rent Board',
          description:
            'Maaari kayong maghain ng Report of Alleged Wrongful Eviction sa Rent Board. Gawin ito bilang dagdag sa—hindi kapalit ng—pagtawag sa isang abogado ngayong araw. Ang paghahain ng ulat sa Rent Board ay hindi humihinto o nagpapabagal sa eviction sa korte.',
        },
      ],
    },
    vi: {
      firstStep: {
        title: 'Tìm trợ giúp pháp lý ngay hôm nay',
        description:
          'Nếu quý vị đang gặp nguy hiểm tức thì, hãy gọi 911 trước. Sau đó, gọi ngay cho Tổ chức Bảo vệ Chống Trục xuất (Eviction Defense Collaborative) theo số 415-659-9184. Cho họ biết quý vị đang bị khóa cửa không cho vào nhà, bị cắt điện nước hoặc đang bị đe dọa.',
      },
      notes: [
        'Luật San Francisco cấm chủ nhà đe dọa gây hại thân thể cho quý vị một cách thiếu thiện chí (bad faith). Tòa án có thể tuyên bồi thường thiệt hại nếu chủ nhà vi phạm luật này.',
        'Hãy hỏi chuyên viên tư vấn cho người thuê nhà hoặc luật sư xem luật chống quấy rối người thuê nhà của San Francisco có áp dụng cho chỗ ở của quý vị không.',
      ],
      steps: [
        {
          title: 'Báo cáo lên Ủy ban Thuê nhà (Rent Board)',
          description:
            'Quý vị có thể nộp Báo cáo Nghi ngờ Trục xuất Trái luật (Report of Alleged Wrongful Eviction) lên Ủy ban Thuê nhà. Hãy làm việc này song song—chứ không thay thế—cho việc gọi luật sư ngay hôm nay. Việc nộp báo cáo lên Ủy ban Thuê nhà không ngăn chặn hay trì hoãn thủ tục trục xuất tại tòa án.',
        },
      ],
    },
  },
  'repairs-not-made': {
    es: {
      notes: [],
      steps: [
        {
          title:
            'Pida una inspección al Departamento de Inspección de Edificios',
          description:
            'Ante problemas graves, presente una queja ante el Departamento de Inspección de Edificios (Department of Building Inspection, DBI) en línea o llamando al 311. Puede presentarla de forma anónima, aunque los registros de quejas son públicos.',
        },
        {
          title:
            'Pregunte a un consejero de la Junta de Rentas sobre una petición',
          description:
            'Pregunte a un consejero de la Junta de Rentas (Rent Board) si su unidad está cubierta por la Ordenanza de Rentas (Rent Ordinance) y si puede presentar una petición por disminución de servicios.',
        },
      ],
    },
    'zh-Hant': {
      notes: [],
      steps: [
        {
          title: '請樓宇檢驗局派員檢驗',
          description:
            '遇到嚴重問題時，請透過網上或致電 311 向樓宇檢驗局 (Department of Building Inspection, DBI) 提交投訴。投訴可以匿名提交，但投訴紀錄屬於公開資料。',
        },
        {
          title: '向租務委員會輔導員查詢請願書',
          description:
            '向租務委員會 (Rent Board) 輔導員查詢您的單位是否受《租務條例》(Rent Ordinance) 保障，以及是否可以提交「服務減少」請願書。',
        },
      ],
    },
    fil: {
      notes: [],
      steps: [
        {
          title: 'Humingi ng inspeksiyon sa Department of Building Inspection',
          description:
            'Para sa mga seryosong problema, maghain ng reklamo sa Department of Building Inspection (DBI) online o sa pagtawag sa 311. Maaari kayong maghain nang hindi nagpapakilala (anonymous), bagama’t pampubliko ang mga rekord ng reklamo.',
        },
        {
          title: 'Magtanong sa counselor ng Rent Board tungkol sa petisyon',
          description:
            'Itanong kung sakop ng Rent Ordinance ang inyong unit at kung maaari kayong maghain ng decrease-in-services petition.',
        },
      ],
    },
    vi: {
      notes: [],
      steps: [
        {
          title: 'Yêu cầu Sở Thanh tra Xây dựng đến kiểm tra',
          description:
            'Với các vấn đề nghiêm trọng, hãy nộp đơn khiếu nại với Sở Thanh tra Xây dựng (Department of Building Inspection, DBI) trực tuyến hoặc gọi 311. Quý vị có thể nộp ẩn danh, tuy nhiên hồ sơ khiếu nại là thông tin công khai.',
        },
        {
          title: 'Hỏi chuyên viên tư vấn của Ủy ban Thuê nhà về đơn kiến nghị',
          description:
            'Hãy hỏi chuyên viên tư vấn của Ủy ban Thuê nhà (Rent Board) xem căn hộ có thuộc Sắc lệnh Thuê nhà (Rent Ordinance) hay không và quý vị có thể nộp đơn kiến nghị giảm dịch vụ hay không.',
        },
      ],
    },
  },
  mold: {
    es: {
      notes: [],
      steps: [
        {
          title: 'Repórtelo al Departamento de Inspección de Edificios',
          description:
            'Reporte el problema al Departamento de Inspección de Edificios (Department of Building Inspection, DBI) de San Francisco en línea o llamando al 311, y pida una inspección.',
        },
      ],
    },
    'zh-Hant': {
      notes: [],
      steps: [
        {
          title: '向樓宇檢驗局舉報',
          description:
            '透過網上或致電 311 向三藩市樓宇檢驗局 (Department of Building Inspection, DBI) 舉報問題，並要求檢驗。',
        },
      ],
    },
    fil: {
      notes: [],
      steps: [
        {
          title: 'I-report ito sa Department of Building Inspection',
          description:
            'I-report ang problema sa San Francisco Department of Building Inspection (DBI) online o sa pagtawag sa 311, at humiling ng inspeksiyon.',
        },
      ],
    },
    vi: {
      notes: [],
      steps: [
        {
          title: 'Báo cáo cho Sở Thanh tra Xây dựng',
          description:
            'Báo cáo vấn đề cho Sở Thanh tra Xây dựng (Department of Building Inspection, DBI) của San Francisco trực tuyến hoặc gọi 311, và yêu cầu kiểm tra.',
        },
      ],
    },
  },
  'entry-without-notice': {
    es: {
      notes: [],
      steps: [
        {
          title: 'Conozca la regla de San Francisco sobre negar la entrada',
          description:
            'Si la Ordenanza de Rentas de San Francisco (San Francisco Rent Ordinance) cubre su vivienda, sus reglas de desalojo se aplican en lugar de las del estado. Según S.F. Admin. Code § 37.9(a)(6), negarle al propietario el acceso que exige la ley estatal o local, después de un aviso por escrito para que deje de negarse, puede ser motivo de desalojo. No espere a recibir ese aviso para pedir orientación.',
        },
      ],
    },
    'zh-Hant': {
      notes: [],
      steps: [
        {
          title: '了解三藩市有關拒絕進入的規定',
          description:
            '如果三藩市《租務條例》(San Francisco Rent Ordinance) 涵蓋您的住所，便適用該條例的迫遷規定，而不是州法的規定。根據 S.F. Admin. Code § 37.9(a)(6)，如果您在收到要求停止拒絕的書面通知後，仍拒絕州法或地方法律規定的進入，可成為迫遷理由。請不要等到收到該通知才尋求意見。',
        },
      ],
    },
    fil: {
      notes: [],
      steps: [
        {
          title:
            'Alamin ang patakaran ng San Francisco sa pagtangging magpapasok',
          description:
            'Kung sakop ng San Francisco Rent Ordinance ang inyong tirahan, ang mga patakaran nito sa eviction ang naaangkop sa halip na ang sa estado. Sa ilalim ng S.F. Admin. Code § 37.9(a)(6), maaaring maging dahilan ng eviction ang pagtangging papasukin ang landlord kapag iniaatas ito ng batas ng estado o lokal na batas, pagkatapos ng nakasulat na abisong itigil ang pagtanggi. Huwag nang hintayin ang abisong iyon bago humingi ng payo.',
        },
      ],
    },
    vi: {
      notes: [],
      steps: [
        {
          title:
            'Tìm hiểu quy định của San Francisco về việc từ chối cho vào nhà',
          description:
            'Nếu Sắc lệnh Thuê nhà San Francisco (San Francisco Rent Ordinance) áp dụng cho chỗ ở của quý vị, các quy định trục xuất của sắc lệnh này được áp dụng thay cho quy định của tiểu bang. Theo S.F. Admin. Code § 37.9(a)(6), việc từ chối cho chủ nhà vào khi luật tiểu bang hoặc địa phương yêu cầu, sau khi đã có thông báo bằng văn bản yêu cầu ngừng từ chối, có thể là lý do trục xuất. Đừng đợi đến khi nhận thông báo đó mới xin lời khuyên.',
        },
      ],
    },
  },
  'ca-rent-cap': {
    es: {
      firstStep: {
        title: 'Verifique primero el control de rentas de San Francisco',
        description:
          'Pregúntele a la Junta de Rentas (Rent Board) si la ley de control de rentas de San Francisco —que puede ofrecerle límites más fuertes— cubre su vivienda.',
      },
      notes: [],
      steps: [],
    },
    'zh-Hant': {
      firstStep: {
        title: '先查核三藩市租金管制',
        description:
          '詢問租務委員會 (Rent Board)，確認可能提供更強限制的三藩市租金管制法是否涵蓋您的住所。',
      },
      notes: [],
      steps: [],
    },
    fil: {
      firstStep: {
        title: 'Suriin muna ang rent control ng San Francisco',
        description:
          'Magtanong sa Rent Board kung saklaw ng batas sa rent control ng San Francisco—na maaaring magbigay sa inyo ng mas mahigpit na limitasyon—ang inyong tirahan.',
      },
      notes: [],
      steps: [],
    },
    vi: {
      firstStep: {
        title: 'Kiểm tra luật kiểm soát tiền thuê nhà của San Francisco trước',
        description:
          'Hỏi Ủy ban Thuê nhà (Rent Board) xem luật kiểm soát tiền thuê nhà của San Francisco—vốn có thể mang lại mức bảo vệ chặt chẽ hơn—có áp dụng cho chỗ ở của quý vị hay không.',
      },
      notes: [],
      steps: [],
    },
  },
};
