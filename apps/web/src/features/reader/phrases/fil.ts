import type { Phrases } from './index.ts';

// Filipino, including Taglish. Filipino words grow at the front, the middle and
// the end ("putol", "pinutol", "puputulan"), so phrases spell out the parts
// that change.

const p = String.raw;
const SERV =
  '(kuryente|tubig|ilaw|gas|electric|electricity|power|water|meralco|utilities|internet|pg ?e)';

export const fil: Phrases = {
  'eviction-notice': [
    p`bakante`,
    p`(kunin|hakutin|i ?empake|iligpit) .{0,15}\bgamit`,
    p`(ibigay|maibigay|isauli|isuko|ibalik) .{0,12}\bsusi .{0,20}\b(friday|lunes|biyernes|linggo|katapusan|bukas|agad)`,
    p`(dapat|kailangan) .{0,12}\bwala na|dapat .{0,10}alis`,
    p`eviction|evict|na ?evict|ma ?evict`,
    p`p(in)?a[a-z]{0,6}alis(in|an)?\b|p(in)?a[a-z]{0,6}layas[a-z]*|lumayas|layas|pinalalayas|pinapaalis`,
    p`(kailangan|dapat|gusto|sabi|sinabi|sinasabi|sinabihan|inutusan|utos|utusan|pilit|pinipilit|hanggang|bago|ngayong|bukas|kundi|gustong|pinag[a-z]*|kelangan|pwede|ako y|ako daw|daw|raw|o) ([a-z0-9]+ ){0,7}(umalis|lumipat|lumayas|mag ?impake|mag ?empake|lumabas|maghanap|mag ?move out|bakantehin|lisanin|mawala|aalis)`,
    p`(umalis|lumipat|lumayas|mag ?impake|lumabas|bakantehin|lisanin|makaalis|maka alis|mag ?move out|out|aalis|wala) (na |daw |raw |kami |ako |kaming |akong |sa |by |bago |hanggang |ng |nang |dito |rito |unit |bahay |apartment )*(biyernes|lunes|martes|miyerkules|huwebes|sabado|linggo|friday|monday|sunday|saturday|katapusan|bukas|ngayon|susunod|next|agad|end of)`,
    p`(abiso|notice|sulat|papel|papeles|liham|letter|dokumento) .{0,30}\b(umalis|alis|pag ?alis|korte|court|abogado|lawyer|pinto|sheriff|araw|days?|evict[a-z]*|dikit|vacate)\b`,
    p`(nakatanggap|natanggap|binigyan|binigay|inabot|iniwan|dinikit|dumating|nagpadala|pinadalhan|idinikit|nakadikit|nagdikit|inabutan|dinikitan|nag ?iwan|may|tinapalan|idinikit|nilagay) .{0,25}\b(notice|abiso|papel|papeles|sulat|dokumento|summons)\b(?! .{0,12}(upa|renta|rent|taas))`,
    p`korte|hukuman|hukom|demanda|dinemanda|idinemanda|idemanda|idedemanda|ide ?demanda|kakasuhan|kinasuhan|kasuhan|may kaso|kaso (sa|ng|laban)|hearing|summons|sheriff|subpoena|abogado`,
    p`([0-9]+|tatlong|limang|sampung|tatlumpung|animnapung|isang|three|thirty|sixty) (na )?(araw|days?|oras) .{0,20}\b(umalis|para|lang|notice|abiso|bago|magbayad|palugit|lumipat)`,
    p`palugit|taning|(hanggang|until) (sa )?(biyernes|lunes|martes|miyerkules|huwebes|sabado|linggo|friday|monday|sunday|katapusan|bukas|end of)`,
    p`(magbayad|bayaran|bayad) .{0,20}\b(o|kundi|or) .{0,12}(umalis|alis|quit|layas)`,
    p`(anak|kapatid|kamag ?anak|pamangkin|pamilya|nanay|magulang|relative) .{0,30}\b(titira|lilipat|gagamit|tumira|titirhan|gamitin|lumipat|kailangan)`,
    p`(titira|titirhan|lilipat|gagamitin|para) .{0,20}\b(anak|kapatid|kamag ?anak|pamilya|nanay|pamangkin|magulang) (niya|nya|nila|ng)`,
    p`bab?awiin|binabawi|bawiin|(kukunin|kunin|kinukuha) .{0,12}\b(unit|apartment|bahay|kwarto|place|tirahan)`,
    p`(ibebenta|binenta|ibinenta|benta|nabili|binili) .{0,20}\b(building|bahay|gusali|unit|apartment)|bagong (may ?ari|owner|landlord|tenant) .{0,40}\b[a-z]*(alis|lipat|bakante)`,
    p`(hindi|di|ayaw|wag) .{0,12}\b(i ?renew|ma ?renew|nire ?renew|renew[a-z]*)|(tapos|tatapusin|tinapos|putol|ka?canc[a-z]*) .{0,12}(kontrata|lease)|renovat[a-z]* .{0,30}(umalis|lumipat|alis)|ipapaayos .{0,10}(building|unit)`,
    p`(walang|wala kaming|wala akong|wala na kaming) (matitirhan|matutuluyan|mapuntahan|pupuntahan|tirahan|malilipatan|bahay)|saan (na )?(kami|ako) (titira|pupunta|lilipat)|(nasa|matulog sa|natutulog sa|palaboy sa) (kalye|kalsada)|homeless|mawalan ng (bahay|tirahan)`,
    p`ayaw na .{0,15}\b(kami|ako|namin|tayo) .{0,15}(dito|rito|tumira|diyan|unit)|hindi na (kami|ako) (pwede|puwede|dito)`,
    p`(hindi|di|d) (ko |kami |na |ako |pa )*(makabayad|nakabayad|nakakabayad) .{0,10}(upa|renta|rent)?`,
  ],
  'lockout-or-threats': [
    p`(ilalabas|itatapon|aalisin) .{0,20}\bgamit`,
    p`(pinatay|pinapatay|sinara|isinara|tinanggal|cut|hinarangan|pinasara)( [a-z]+){0,5} ${SERV}`,
    p`wala .{0,12}\bgamit|labas .{0,18}\bgamit|(bangketa|basurahan|sidewalk|kalsada) .{0,15}\b(kama|damit|gamit)`,
    p`(hindi|ayaw|di) .{0,10}\b(gumana|gumagana) .{0,10}\bsusi`,
    p`ipapa ?deport|ipade ?port`,
    p`${SERV} .{0,12}\b(niya|nya|nila) .{0,10}\bumalis|nagpatigil|pinatigil`,
    p`alam (niya|nya|nila) kung saan|susundan|hinihintay|naghihintay sa`,
    p`(nasa|sa) (sidewalk|basurahan|bangketa|hallway|garahe) .{0,15}\b(gamit|damit|kahon|kumot)|kahon .{0,15}basura[a-z]*`,
    p`[a-z]*k(in)?andad[a-z]*|seradura|padlock|lock ?out|na ?lock|ni ?lock|nilock`,
    p`susi\b.{0,25}\b(hindi|ayaw|di|gumagana|gumana|palit|pinalitan|kinuha|bago)|(pinalitan|papalitan|palitan|palit|nagpalit|binago|pinapalitan|kinuha|iba) .{0,20}\b(susi|lock|locks|seradura|code|pinto|doorknob)\b`,
    p`(hindi|di|d|ayaw|bawal|hnd) .{0,20}\b(maka ?pasok|papasukin|pinapasok|pinapapasok|makauwi|mabuksan|pumasok|makabukas|pasukin|nakapasok|makakapasok|mag ?open)`,
    p`(nasa|sa) labas (ako|kami|na ako|na kami)|natulog .{0,20}(labas|kotse)|hinarang|hinaharang|harangan|nakaharang`,
    p`[a-z]*p(in|um)?ut[ou]l[a-z]*( [a-z0-9]+){0,4} ${SERV}`,
    p`(pinatay|patay|pinapatay|tinanggal|isinara|sinara|pinasara|cut|kinat|ni ?cut|ni ?off|kinut|pinutulan|wala|walang|nawalan|nawala|pinaputol|in ?off|dinisconnect|disconnect[a-z]*)( na| pa| kami| ng| nang| ang| yung| kaming| akong| niya| nya| nila| ako| aming| namin)* ${SERV}`,
    p`${SERV} .{0,15}\b(pinutol|pinatay|putol|pinaputol|nawala|off|cut|patay|sinara)`,
    p`brownout|kandila|breaker|kontador|madilim`,
    p`(itinapon|tinapon|inilabas|nilabas|kinuha|hinagis|inihagis|tinatapon|inalis|nilagay|dinala|ninakaw|itatapon|pinagtatapon|hinakot|nilipat) .{0,25}\b(gamit|damit|kagamitan|muwebles|kama|bagahe|furniture)`,
    p`(gamit|damit|kagamitan|bagahe) .{0,30}\b(labas|kalsada|kalye|basura|basurahan|bangketa|hallway|sidewalk|wala|nawala|itinapon|tinapon|gate|ulan)`,
    p`[a-z]*bant[au][a-z]*|takot|tinatakot|nakakatakot|natatakot|pananakot|tinakot|saktan|sasaktan|sinaktan|sinuntok|susuntukin|papatayin|bugbog[a-z]*|bubugbugin|baril|kutsilyo|itak|tulak|itinulak|dinuro|susugod|sinugod`,
    p`immigration|deport|isusumbong|isumbong|ire ?report|(tawag|tatawag|tatawagan|tumawag) .{0,12}(pulis|ice|immigration)|tnt\b|walang papel`,
    p`sinira .{0,10}pinto|(tinanggal|inalis|kinuha) .{0,25}\b(pinto|bintana)|pagsisisihan|pagsisihan|lagot|mananagot|may mangyayari|mag ?ingat (ka|ako|kami)`,
  ],
  'sf-landlord-harassment': [
    p`(ibinabalik|binabalik) .{0,15}\b(check|tseke|bayad)`,
    p`harass|hina ?harass|ginugulo|panggugulo|guluhin|sinisigaw|sigaw|sumisigaw|sinigawan|minumura|nagmumura|minura|insulto|nililigalig|ligalig|pressure|pinipressure|bully|binu ?bully|inaaway|sinusundan|binabantayan|minamanmanan|pinipilit|namimilit`,
    p`(katok|tawag|text) (ng|nang) (katok|tawag|text)|(kumakatok|tumatawag|nagte ?text) .{0,20}\b(gabi|araw ?araw|oras|lagi|palagi|madaling)`,
    p`(ayaw|hindi|tinanggihan|binalik|ibinalik|di) .{0,20}\b(tanggap[a-z]*|tinatanggap|tinanggap|kunin|kinuha) .{0,15}\b(upa|renta|rent|bayad|cheke|check|tseke)|(binalik|ibinabalik|ibinalik) .{0,10}(upa|cheke|tseke|check|rent)`,
    p`social security|citizenship|papeles (namin|ko)`,
  ],
  'sf-buyout-offer': [
    p`buy ?out|cash for keys`,
    p`(pera|bayaran|babayaran|binabayaran|bayad|bigyan|bibigyan|binibigyan|alok|inaalok|inalok|nag ?aalok|offer[a-z]*|ino ?offer[a-z]*|dolyar|libo|[0-9]+k|dollars) .{0,40}\b(umalis|aalis|lumipat|pag ?alis|paglipat|lilipat|mag ?move)`,
    p`(umalis|aalis|lumipat|lilipat) .{0,25}\b(bayad|pera|babayaran|bibigyan|[0-9]{4,}|offer)`,
    p`(pumirma|pinirmahan|napirmahan|nakapirma|pirmahan) .{0,40}\b(umalis|aalis|pera|pag ?alis|lumipat)|bawiin .{0,15}(pirma|kasunduan)|magbago .{0,6}isip|i ?cancel`,
  ],
  retaliation: [
    p`(sumama|dumalo|pumunta) sa (meeting|pulong)`,
    p`gumaganti|ganti\b|gantihan|ginagantihan|paghihiganti|pinaparusahan|parusa|binabalikan|binalikan|pinag ?iinitan|pinepersonal|pinupuntirya`,
    p`(dahil|kasi|mula|simula|pagkatapos|matapos|noong|buhat) (ng |nang |nung |noong |sa |ako |na |kong |kaming )*(nag ?reklamo|magreklamo|nag ?sumbong|nireport|nag ?report|humingi|nagpa ?ayos|tumawag|nag ?complain|sumali|mag ?sumbong|mag ?report|inireport|reklamo)`,
    p`(nag ?reklamo|nag ?sumbong|nireport|nag ?report|nag ?complain|tumawag (ako|kami) sa|sumali) .{0,80}\b(ngayon|tapos|biglang|bigla|kinabukasan|saka|pagkatapos|after)|samahan ng|tenants? union`,
  ],
  discrimination: [
    p`pang ?adults?|(tatlo|dalawa|may) ang anak`,
    p`diskrimin|[a-z]*diskrimina|racist|lahi\b|kulay ng balat|section 8|voucher|kapansanan|disab|wheelchair|service (dog|animal)|emotional support|pilay`,
    p`(ayaw|hindi|tumanggi|tinanggihan|ayaw na) .{0,25}\b(paupahan|pinaupahan|magpaupa|pa ?upahan|pa ?rent|i ?rent|pinarentahan|parentahan)`,
    p`(ayaw|bawal|hindi pwede|walang|no) .{0,15}\b(bata|mga bata|pamilya|buntis|pilipino|pinoy|filipino)|dahil .{0,20}\b(pilipino|pinoy|filipino|buntis|anak|bata|immigrant|bakla|tomboy|muslim|matanda|accent)`,
    p`buntis|punto ko|accent`,
  ],
  'repairs-not-made': [
    p`(na|nasi|masi)?sira(ng)?\b|nasisira|tagas|tumatagas|tulo\b|tumutulo|butas|barado|bumabara|baha\b|binabaha|bumaha|basag|bitak|bulok|gumuho|bumagsak|babagsak|mabagsakan|pumutok`,
    p`(inaayos|ayusin|aayusin|inayos|pa ?ayos|pinaayos|naayos|magpaayos|ipaayos|pinapaayos|inaasikaso|aksyon|pagawa|kumpuni[a-z]*|[a-z]*kumpuni|kinukumpuni)\b`,
    p`gripo|lababo|inidoro|kubeta|toilet|kisame|bubong|tubo\b|mainit na tubig|hot water|kalan|saksakan|kable|smoke detector`,
    p`(hindi|di|ayaw) .{0,6}\b(gumagana|gumana|umandar|bumukas|magsara|maisara|ma ?flush|nag ?f[a-z]*)`,
  ],
  'sf-no-heat': [
    p`walang (init|heat|heater|heating)|heater|radiator|pampainit|heat\b|thermostat`,
    p`giniginaw|ginaw\b|nilalamig|naninigas sa lamig|(malamig|lamig) .{0,30}\b(bahay|apartment|kwarto|unit|loob|dito|rito|bata|gabi|matulog|natutulog|pag ?gabi)|(bahay|apartment|kwarto|unit|loob|gabi|dito) .{0,20}\b(malamig|lamig|yelo)`,
  ],
  mold: [
    p`maitim|tumutubo`,
    p`[a-z]*amag\b|inaamag|mold|mamasa ?masa|(basa|basang|mabasa) .{0,15}\b(pader|dingding|kisame|carpet)|itim .{0,25}\b(pader|dingding|kisame|banyo|mantsa|sulok)|(pader|dingding|kisame) .{0,20}\b(itim|basa|maitim)|amoy (kulob|lupa|basa|luma|amag)|kulob|mantsa|pamamasa|halumigmig`,
  ],
  pests: [
    p`ngatngat|nginatngat`,
    p`daga\b|dagang\b|bubwit|ipis|surot|langgam|anay\b|pulgas|garapata|peste|insekto|kagat|kinakagat|lamok|langaw|pest|bed ?bugs?|roach|kuto\b`,
  ],
  'entry-without-notice': [
    p`(nasa|sa) (sala|loob|kusina|kwarto|room|kuwarto) .{0,20}\b(may ?ari|landlord|owner|daw|yung)|walang emergency|tao na sa loob`,
    p`(buksan|binuksan|bumukas) .{0,20}\b(kuwarto|kwarto|pinto|unit)|hindi .{0,14}\bsinabihan|viewing`,
    p`(pumapasok|pumasok|pinasok|pasok|pinapasok|pumasok|nakapasok|papasok) .{0,45}\b(unit|kwarto|apartment|bahay|loob|paalam|abiso|sabi|katok|habang|wala kami|wala ako|notice|namin)\b(?! .{0,12}trabaho)`,
    p`(walang|nang hindi|hindi|di|wala) ([a-z]+ ){0,3}(paalam|abiso|pasabi|katok|kumakatok|kumatok|nagpapaalam|nagpaalam|nagsabi|nagsasabi|nag ?abiso|permiso|pahintulot) .{0,30}\b(pumapasok|pumasok|pasok|bahay|unit|kwarto|apartment|dumating|dumadating|binuksan)`,
    p`privacy|(susi|may susi) (niya|nya|sila|ang landlord)|sarili(ng)? susi|ginagamit .{0,10}susi|duplicate|cctv|camera|kamera|(binubuksan|binuksan|binubukas) .{0,15}pinto`,
    p`biglang (dumating|pasok|pumasok|sumusulpot|bumukas|bukas)|sumulpot|sumusulpot|(dinadala|nagdadala|nagpapasok|pinapakita|pinakita|dala) .{0,20}\b(tao|buyers?|bisita|mga)|24 oras|24 hours|kinakalkal|hinalungkat|nadatnan|naabutan`,
    p`(habang|nung|nang|noong|pag) .{0,15}\b(wala (ako|kami)|naliligo|nasa trabaho)`,
  ],
  'decreased-housing-services': [
    p`parking|paradahan|garahe|laundry|labahan|washing|dryer|storage|bodega|imbakan|elevator|gym\b|bakuran|likod ?bahay|rooftop|internet|wifi|(tinanggal|inalis|kinuha) .{0,20}(amenit|access|serbisyo)`,
  ],
  'deposit-not-returned': [
    p`(wala|hindi) .{0,12}\b(tseke|check|refund)\b|(perang|pera) .{0,12}\b(iniwan|hawak|binigay)|iniwan(g)? (kong|naming)? ?pera`,
    p`deposito|deposit|(ibalik|binalik|ibinalik|isauli|sinauli|isinauli|ibabalik|binabalik|ibinabalik) .{0,20}\b(pera|bayad)|pera ko|refund`,
  ],
  'deposit-interest-unpaid': [
    p`perang hawak|annual interest`,
    p`interes\b|interest\b|tubo (ng|sa) (deposit|pera)|kinikita`,
  ],
  'deposit-nonrefundable': [
    p`walang refund|kanila na|sa kanila na`,
    p`(hindi|di) (na |daw |raw )*(maibabalik|ibabalik|mababalik|maibalik|refundable|naibabalik|babalik|makukuha)|non ?refund`,
  ],
  'deposit-unfair-deductions': [
    p`pudpod|kupas|pagpinta|walang resibo`,
    p`sinisingil ako|pinapabayad ako|repaint[a-z]*`,
    p`[a-z]*k(in)?altas[a-z]*|ibinawas|binawas(an)? .{0,20}deposit[a-z]*|pagkaluma|wear and tear|(siningil|sinisingil|singil|bayad|pinagbayad|charge[a-z]*) .{0,30}\b(linis|pintura|carpet|sira|cleaning|repaint|damage)|(linis|pintura|carpet|cleaning|pagpintura|paglilinis) .{0,25}\b(bayad|singil|deposit[a-z]*)|dati na(ng)?|luma na`,
  ],
  'deposit-pre-move-out-inspection': [
    p`(makita|tingnan|ikot|mag ?ikot) .{0,25}(unit|landlord|muna)|bago ibalik ang susi`,
    p`bago (ako |kami |pa )*(umalis|lumipat|mag ?move|aalis)|inspeksi?yon|inspection|walk ?through|(aalis|lilipat|mag ?mo ?move ?out) na (ako|kami)|paalis na|mag ?move ?out|lilipat (na )?(ako|kami)|(ma)?protektahan .{0,12}deposit`,
  ],
  'deposit-too-high': [
    p`panghawak|(two|three|2|3) months na (security|deposit)`,
    p`[0-9]{3,5} .{0,25}\b(security|seguridad)|security bukod`,
    p`(malaki|mataas|laki|taas|malaking|mataas na) .{0,20}deposit|deposit[a-z]* .{0,30}\b(mataas|malaki|buwan|months?|doble|sobra|laki|mahal|[0-9]{4})|(dalawang|tatlong|2|3|apat na|dalawa|tatlo) (na )?(buwan|buwang|months?) .{0,25}(deposit|upa|renta)`,
  ],
  'move-in-fees': [
    p`(move ?in|application|screening|credit|cleaning|pet|processing|admin) ?(fee|fees|check|charge)|bayad (sa|para sa) (aplikasyon|application|pag ?apply|credit|alaga|aso|pusa|paglipat)|(siningil|sinisingil|singil|pinagbayad|nagbayad|binayad) .{0,30}\b(application|apply|credit|screening|move|alaga|aso|pusa|paglipat|aplikasyon)`,
  ],
  'rent-increase': [
    p`(dating|dati) .{0,10}(upa|renta)|laki ng dagdag|dagdag .{0,6}[0-9]{2,4}`,
    p`mula .{0,12}[0-9]{3,4} .{0,30}[0-9]{3,4}|(magiging|gagawin) .{0,12}[0-9]{3,4}|percent|porsyento|mas mataas na`,
    p`(tumaas|tinaas|itinaas|tataas|itataas|tinaasan|nagtaas|taas|pagtaas|magtataas|dinagdagan|dagdag|tinataasan|tataasan|dinoble|nadoble|tumataas|pataas) .{0,25}\b(upa|renta|rent|bayad)`,
    p`(upa|renta|rent) .{0,30}\b(tumaas|tinaas|itinaas|tataas|itataas|taas|mataas|mahal|sobra|doble|dagdag|nagtaas|increase|naging)|(mahal|taas) (na )?ng (upa|renta)|taas ?upa|rent control|rent increase|late fee|dagdag .{0,10}(kada|bawat) buwan`,
  ],
  'rent-increase-notice': [
    p`email lang|month to month|bagong amount`,
    p`(mataas|ibayad|bayad) .{0,20}\bsusunod na (linggo|buwan)|walang sulat|usapan lang`,
    p`(tinaas|taas|itinaas|tumaas|tataas|itataas|(upa|renta|rent) .{0,20}(taas|dagdag|bago)) .{0,50}\b(text|email|viber|messenger|sabi lang|verbal|abiso|notice|sulat|biglaan|bigla|susunod|next month|tawag|chat)|(tinext|text|email|abiso|notice|messenger|sulat|nag ?text|chat) .{0,40}\b(taas|tataas|itataas|tinaas|tumaas|dagdag)`,
  ],
  'ca-rent-cap': [
    p`masyadong bago`,
    p`ab ?1482|limit\b|limitasyon|hanggang magkano|magkano (ang |lang )*(pwede|puwede|maaari)|(walang|hindi|di) .{0,20}\brent control|bagong (building|gusali|tayo)|condo\b|(pwede|puwede|legal) ba .{0,25}(taas|itaas|tinaas|increase)`,
  ],
  'sf-rental-fee-disclosures': [
    p`(tago|tagong|nakatago|nakatagong|dagdag na|extra|hidden|junk|ibang|kung ano ?ano[a-z]*) (na )?(bayarin|bayad|fees?|singil|charges?)|listing|\bads?\b|anunsyo|patalastas|nakalista|zillow|craigslist|trash fee|bayad sa basura|bayarin`,
  ],
};
