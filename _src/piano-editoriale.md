# Piano editoriale La Bussola Digitale

Regole per chi scrive (persona o sistema automatico):

- Ogni articolo va in `_src/content/articoli/AAAA-MM-GG-slug.md` con front matter: title, slug, category, date, description, (pillar: true solo per le guide di partenza), image e image_png se c'è un'illustrazione in `_src/static/img/`.
- Tipi: A = confronto strumenti (2-4 strumenti reali, tabella con prezzo in euro e data di rilevazione, pro/contro, un consiglio chiaro per tipo di lettore: forfettario, professionista, piccola società, studente); P = problema risolto passo per passo ("come fare X"); I = informativo.
- Lunghezza: A e P 1.000-1.500 parole, I 800-1.200. Tono: pratico, diretto, seconda persona, niente gergo, niente elenchi di virtù. Nessun tema legato a servizi ambientali, rifiuti, energia, pubblica amministrazione o attività di rappresentanza.
- Ogni articolo linka la guida di partenza della sua sezione e almeno un altro articolo del sito. I link ai produttori sono normali finché il programma di affiliazione non è approvato; alla approvazione il link viene sostituito su tutti gli articoli. I link esterni ricevono automaticamente rel="nofollow sponsored".
- Disclosure: il template la inserisce in testa a ogni articolo; non ripeterla nel testo.
- Illustrazione: per le guide di partenza creare un SVG schematico 1200x700 (palette: #f6f4ef fondo, #16213a inchiostro, #1f9d6a verde, #4fd1a5 verde chiaro, #e2e0d8 linee; font Outfit) e il PNG corrispondente.
- Dopo la scrittura: `python3 _src/build.py`, controllo link interni, commit e push su main. Aggiornare lo stato qui sotto.
- Controllo prezzi mensile (il 1° di ogni mese, attività pianificata separata): per ogni articolo pubblicato si riaprono le pagine ufficiali elencate in "Fonti e prezzi verificati" e si confrontano con i prezzi scritti nel testo. Se un prezzo è cambiato si correggono tabella, testo e sezione fonti, si aggiorna la data di rilevazione e si aggiunge `updated: AAAA-MM-GG` nel front matter (la data di pubblicazione resta quella originale). Se un prezzo non è più verificabile si scrive "prezzo non pubblicato". Se un prezzo è invariato si aggiorna solo la data di rilevazione nella sezione fonti. Niente articoli di news: le novità entrano nel sito solo come aggiornamenti delle guide esistenti; se in un mese cambiano i prezzi di almeno tre strumenti, si può pubblicare una nota breve (tipo I, 500-800 parole) "Cosa è cambiato nei prezzi: <mese anno>" che rimanda alle guide aggiornate. Il registro dei controlli è qui sotto.

## Registro controlli prezzi

- 2026-11-01 · 78 strumenti controllati (13 articoli) · 7 prezzi cambiati: DataCamp (Premium 14→28 $), ClickUp (Unlimited 7 $ non più in listino → Core 9 $), Thinkific (Basic 40 $ → Start 82 $, guida sezione), LearnWorlds (Starter 24→44 $), BusinessinCloud (listino ufficiale: Basic 29 € annuale/49 € mensile, commissioni 4/3/2% + 0,25 €, prova 7 gg), Synthesia (Starter 29→19 $), NordVPN (annuale 65,88 $ → 74,85 $/15 mesi, promo) · corretti anche QuillBot (Free 100→125 parole), esempi Preply (22-46 $) e un nostro errore su Typeform Basic annuale (468→336 $) · 15 non verificabili: Fatturazione Italia, Revolut Business, Finom, Hostinger (IT), SiteGround (IT), MailerLite, Brevo, Writesonic, Chatbase, tl;dv, Udemy, italki, Duolingo, Jotform (pagina dinamica), Make (pagina dinamica) · pubblicata la nota "Cosa è cambiato nei prezzi: novembre 2026" (/insegnare-quello-che-sai/prezzi-novembre-2026/)
- 2026-12-01 · 96 strumenti controllati (24 articoli), 79 verificati sulla pagina ufficiale · 13 prezzi cambiati: Tally (Pro 24→29 $, Business 74→89 $), PandaDoc (Starter 19→25 $ annuale, 35→45 $ mensile), Jotform (listino ora leggibile: Bronze 34 $ annuale/39 $ mensile, Silver 39/49, Gold 99/129; "da 19 $" sparito), Dropbox Sign (prezzi ora pubblicati: Essentials 15 $, Standard 25 $/utente, -30% primo anno annuale), Mighty Networks (nuovo listino Starter 79/Momentum 209/Path to Pro 419 $ solo annuale, 2/1/1%; Launch/Scale/Growth spariti; URL onmighty.com), Circle (Email Hub 99 $/10.000 contatti → prezzo non pubblicato), InVideo (Plus 24 $/mese annuale = 288 $, Max 60 $ = 720 $, rinnovo non più indicato), Synthesia (Starter in crediti: 1.250/mese ≈150 min; primo mese 9 $ promo fino al 7/12), NordVPN (biennale 94,23→80,73 $/27 mesi, promo fino al 9/12), Proton VPN (biennale 83,76 $ sparito; annuale 35,88 $ primo anno, rinnovo 83,88), SumUp (promo lettori finita: 34/79/169 € + IVA), Brevo (prezzi ora leggibili su pricing.md: Starter 7 €/76 €, Standard 15 €/162 €; corretto errore "Starter toglie il logo" nella guida vendere), DataCamp (Premium 28→11 $ "Special Price" senza scadenza) · corretti anche Hostinger nella guida vendere (2,99→1,99 €/mese, allineata all'articolo del 18/11), Coursera promo annuale (239,40→239 $, prolungata al 2/12), esempi Preply/italki, Fatture in Cloud prova 30→31 gg, Aruba forfettari prezzo ora in pagina, Fattura24 non cita più i forfettari, Typeform Free 10 risposte/mese, Teachable prova 7 gg (30 = rimborso), BusinessinCloud e Skillshare durata prova non più in pagina, Babbel Live non più per privati, Holafly hotspot 1 GB per giorno acquistato · promo NON recepite (in scadenza): GetResponse BFCM26 (3/12), Domestika 49,99 $ (countdown), Teachable/LearnWorlds/WebinarJam/Circle Black Friday, MailerLite LITEFRIDAY26 (18/12) · 11 non apribili: Revolut Business (3° mese), Fireflies, tl;dv, Writesonic, Submagic, Chatbase, Manychat (listino anomalo), Udemy, Duolingo, Surfshark, Bitdefender (IT); parziali: SiteGround (IT), DocuSign (UK/IT) · 6 senza cifre in pagina: Finom (en-it mostra Basic/Smart/Pro, niente "Solo": da ricontrollare), Make, Zoho CRM, NordPass, Google One, Malwarebytes · la nota del 1° novembre non è stata toccata (registro storico) · pubblicata la nota "Cosa è cambiato nei prezzi: dicembre 2026" (/organizzare-il-lavoro/prezzi-dicembre-2026/)

Stato: [ ] da scrivere · [x] pubblicato

## Guide di partenza (una per sezione) e Kit

- [x] 0 P Kit di partenza per chi apre partita IVA: gli strumenti essenziali in una pagina · fatturare-e-incassare (pillar)
- [x] 1 I Fatturare e incassare da partita IVA: software, conto, pagamenti · fatturare-e-incassare
- [x] 2 I Farsi trovare e vendere senza agenzia: sito, email, CRM · vendere-e-farsi-trovare (pillar)
- [x] 3 I Organizzare il lavoro da soli o in pochi: firma, moduli, progetti, automazioni · organizzare-il-lavoro (pillar)
- [x] 4 I Vendere un corso online: piattaforme, costi, margini · insegnare-quello-che-sai (pillar)
- [x] 5 I Lavorare con l'AI senza perdere tempo: gli strumenti che servono davvero · lavorare-con-l-ai (pillar)
- [x] 6 I Imparare online nel 2026: piattaforme, lingue, certificazioni · imparare (pillar)

## Coda, in ordine di pubblicazione (3 a settimana: lunedì, mercoledì, venerdì)

- [x] 7 A Miglior software di fatturazione elettronica per forfettari · fatturare-e-incassare · pubblicato 2026-10-19
- [x] 7b A Lavorare in viaggio senza rischi: VPN ed eSIM a confronto (NordVPN, Surfshark o Proton VPN; Saily, Airalo, Holafly) · organizzare-il-lavoro · confronto onesto, non recensione di un solo prodotto; link ai produttori normali, i link affiliati li applica config.json · pubblicato 2026-10-21
- [x] 8 A Email marketing per chi parte: MailerLite, Brevo, GetResponse a confronto · vendere-e-farsi-trovare · pubblicato 2026-10-23
- [x] 10 A Thinkific, Teachable o systeme.io: dove vendere il primo corso · insegnare-quello-che-sai · pubblicato 2026-10-26
- [x] 9 A Moduli online: Tally, Typeform, Jotform a confronto · organizzare-il-lavoro · pubblicato 2026-10-28
- [x] 11 A Trascrivere le riunioni con l'AI: Fireflies, tl;dv e alternative · lavorare-con-l-ai · pubblicato 2026-10-30 (prezzi tl;dv non verificabili: pagina dinamica)
- [x] 12 A Imparare l'inglese online: Babbel, Preply, italki a confronto · imparare · pubblicato 2026-11-02 (Babbel: prezzo in euro non pubblicato, cifre dalla pagina USA)
- [x] 32 P Sicurezza digitale per chi lavora in proprio: password, backup, VPN e antivirus (guida di partenza) · sicurezza-digitale · pubblicato 2026-11-09 (prezzi NordPass, Google One e Malwarebytes non verificabili: pagine dinamiche)
- [x] 16 A Community a pagamento: Skool, Circle, Mighty Networks · insegnare-quello-che-sai · pubblicato 2026-11-11 (Skool: importi annuali non mostrati; Circle: prezzo mensile non pubblicato)
- [x] 22 P Come organizzare un webinar che vende · insegnare-quello-che-sai · pubblicato 2026-11-13 (systeme.io: pagina prezzi non raggiungibile, rimandato alla guida; MailerLite: solo limiti Free e prezzo di partenza Comfort)
- [x] 13 A Conto business per partita IVA: Qonto, Wise, Revolut, Finom · fatturare-e-incassare · pubblicato 2026-11-16 (Finom: pagine prezzi non raggiungibili, cifre del 18 ottobre dichiarate come non verificate; Revolut: IVA non specificata in pagina)
- [x] 14 P Come fare un sito professionale senza agenzia in un weekend · vendere-e-farsi-trovare · pubblicato 2026-11-18 (SiteGround: solo listino USA in dollari, pagina italiana non raggiungibile; Wix: prezzi di riferimento in dollari; dominio .it Hostinger: listino in dollari)
- [x] 15 A Firma digitale dei contratti: PandaDoc, Yousign e alternative · organizzare-il-lavoro · pubblicato 2026-11-20 (Yousign ora Youtrust, prezzi in euro verificati; DocuSign: solo pagina britannica in sterline, pagina italiana non raggiungibile; Dropbox Sign: prezzi a pagamento non pubblicati)
- [x] 17 A Sottotitoli e video brevi con l'AI: Submagic, Descript, InVideo · lavorare-con-l-ai · pubblicato 2026-11-23 (tutti i prezzi in dollari; Submagic non mostra più il listino in euro e non pubblica durata/limiti della prova; Descript e InVideo non etichettano quale cifra è il canone mensile; InVideo in promozione con rinnovo al doppio)
- [x] 18 A Coursera, edX, Udemy: quale piattaforma per quale obiettivo · imparare · pubblicato 2026-11-25 (Coursera ed edX verificati, solo dollari, promo annuale Coursera Plus a 239,40 $ fino al 30 novembre; Udemy: nessun prezzo pubblicato, home e pagine corso non raggiungibili)
- [x] 19 A POS per piccole attività: SumUp, Nexi, myPOS e Satispay a confronto · fatturare-e-incassare · pubblicato 2026-11-27 (SumUp, Nexi e Satispay verificati; prezzi lettori SumUp e Nexi in promozione fino al 30 novembre/4 dicembre; myPOS: solo prezzo Go 2 e commissione "da 1,20%" dalla pagina prodotto, tabella commissioni e schede Flex/Sigma non raggiungibili)
- [x] 20 A CRM per chi lavora da solo: HubSpot gratuito, Pipedrive e alternative · vendere-e-farsi-trovare · pubblicato 2026-11-30 (HubSpot Free e Starter, Pipedrive e Bigin verificati, tutti in dollari; HubSpot Starter a 7 $ è promo nuovi clienti su listino 20 $, mensile/annuale non distinti e Professional non in pagina; Zoho CRM: prezzi a pagamento non pubblicati, pagina dinamica)
- [x] 21 A Automazioni senza codice: Make, Zapier e alternative · organizzare-il-lavoro · pubblicato 2026-12-02 (Zapier verificato sulla versione testuale ufficiale zapier.com/pricing.md, in dollari; n8n verificato in euro, solo prezzi annuali; Make: solo Free a 1.000 crediti, piani a pagamento non pubblicati perché la pagina resta dinamica; IFTTT: pagina prezzi rimanda a ifttt.ai non apribile, pagina di aiuto senza cifre, escluso dalla tabella)
- [x] 23 A Scrivere con l'AI: Jasper, Writesonic e quando basta ChatGPT · lavorare-con-l-ai · pubblicato 2026-12-04 (Jasper, Claude e Gemini verificati in dollari; Writesonic verificato per la prima volta dal 18 ottobre: Starter 79 $/Basic 199 $/Growth 399 $ annuali, prezzo mensile non stampato in pagina; ChatGPT: pagina prezzi ancora senza cifre, Plus 20 $ dal centro assistenza OpenAI)
- [ ] 24 A Corsi creativi online: Domestika e Skillshare a confronto · imparare
- [ ] 25 P Preventivi: come farli, farli firmare e farli pagare · organizzare-il-lavoro
- [ ] 26 A Hosting per un sito piccolo: SiteGround, Hostinger e alternative · vendere-e-farsi-trovare
- [ ] 27 A Imparare a programmare: Codecademy, DataCamp e alternative · imparare
- [ ] 28 A Chatbot per Instagram e WhatsApp: Manychat e alternative · lavorare-con-l-ai
- [ ] 29 A Correttori e parafrasi: Grammarly, QuillBot e quando servono · imparare
- [ ] 30 P Come passare da Notion a un'alternativa che paga meglio il tuo tempo · organizzare-il-lavoro
- [ ] 31 A Migliore eSIM per lavorare in viaggio: Stati Uniti, Europa, Asia (Saily, Airalo, Holafly a confronto per destinazione) · organizzare-il-lavoro · taglio lavoro in viaggio, non turismo; se disponibile citare il codice sconto Saily presente in config.json
- [ ] 33 A Il miglior password manager per freelance e piccoli team (NordPass, 1Password, Bitwarden: prezzi verificati) · sicurezza-digitale
- [ ] 34 P Password manager gratuito o a pagamento? Quando conviene pagare · sicurezza-digitale
- [ ] 35 A Backup dei dati per freelance: cloud, disco esterno o entrambi (confronto servizi) · sicurezza-digitale
- [ ] 36 P Autenticazione a due fattori: come attivarla sugli account di lavoro · sicurezza-digitale
- [ ] 37 P Come riconoscere una email di phishing e cosa fare se hai cliccato · sicurezza-digitale
- [ ] 38 A VPN per lavorare da remoto: serve davvero e quale scegliere · sicurezza-digitale
- [ ] 39 A Antivirus nel 2026: serve ancora quello a pagamento? (confronto) · sicurezza-digitale
- [ ] 40 P Wi-Fi pubblico in viaggio o al bar: come proteggere il lavoro (linkare l'articolo VPN/eSIM) · sicurezza-digitale

Regola per la sezione sicurezza-digitale: solo taglio pratico e personale; NIENTE NIS2, GDPR, obblighi normativi o adeguamenti aziendali; nessun riferimento a rifiuti/ambiente/PA. Prezzi solo da pagine ufficiali verificate, con data.

Strumenti interattivi: il calcolatore /calcolatore-margine-corso-online/ usa i prezzi nella tabella PIATTAFORME di _src/static/calcolatore-corsi.js (data in PREZZI_DATA). Quando il controllo mensile dei prezzi trova una variazione per systeme.io, Teachable, Thinkific, Podia o LearnWorlds, aggiornare anche quel file. Niente calcolatori fiscali.
Anche /quanto-costa-il-tuo-kit-di-strumenti/ ha una tabella prezzi (_src/static/calcolatore-kit.js): aggiornarla insieme alle guide quando cambia un listino.
