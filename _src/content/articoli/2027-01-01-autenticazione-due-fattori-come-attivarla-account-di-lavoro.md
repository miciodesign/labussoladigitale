---
title: "Autenticazione a due fattori: come attivarla sugli account di lavoro"
slug: autenticazione-due-fattori-come-attivarla-account-di-lavoro
category: sicurezza-digitale
date: 2027-01-01
description: "Come attivare la verifica in due passaggi su posta, conto, fatturazione e social, quale app usare e quando serve una chiave fisica. Prezzi del 1° gennaio 2027."
pillar: false
---
Una password rubata, da sola, apre quasi tutto: posta, conto, gestionale con le fatture dei clienti. L'autenticazione a due fattori aggiunge un secondo passaggio, un codice o un tocco su qualcosa che hai tu, e rende quella password inutile a chi l'ha copiata. Si attiva in un pomeriggio e costa zero nella versione che basta a quasi tutti: qui trovi l'ordine in cui farlo, l'app da scegliere e i casi in cui conviene spendere una trentina di euro per una chiave fisica, con i prezzi letti sulle pagine ufficiali il 1° gennaio 2027. Il posto di questo passo nella sequenza è nella [guida di partenza della sezione](/sicurezza-digitale/sicurezza-digitale-guida/); il password manager, che viene prima, è nell'articolo su [quando conviene pagarlo](/sicurezza-digitale/password-manager-gratuito-o-a-pagamento-quando-conviene-pagare/).

## Passo 1. Scegliere il tipo di secondo fattore

Ne esistono quattro, e non valgono uguale.

- **SMS.** Meglio di niente, ma la SIM si può duplicare con una telefonata convincente all'operatore. Usalo solo dove non c'è altro.
- **App autenticatore.** Genera sul telefono un codice a sei cifre che cambia ogni trenta secondi, anche senza rete. Gratuita, accettata da tutti i servizi seri, indipendente dalla SIM: è la scelta giusta per quasi tutti.
- **Notifica sull'app del servizio.** Confermi un accesso con un tocco. Comoda, ma insegna a dire "sì" senza leggere: una notifica che non hai chiesto è qualcuno che ha la tua password.
- **Chiave fisica o passkey.** Una chiavetta USB/NFC, oppure l'impronta o il volto registrati sul dispositivo. Non si inganna con una pagina finta, perché controlla che il sito sia quello vero. La passkey è gratis, la chiave costa.

La regola pratica: app autenticatore ovunque, passkey dove il servizio la offre, SMS solo come ripiego, chiave fisica se gestisci soldi o dati di altri.

## Passo 2. Installare l'app e decidere dove stanno i codici

Le app gratuite fanno tutte la stessa cosa; la differenza è cosa succede quando cambi telefono, e un'app che non sincronizza più un telefono rotto è una combinazione che si scopre al momento peggiore.

| App | Prezzo (1 gennaio 2027) | Dove finiscono i codici | Note |
| --- | --- | --- | --- |
| [Google Authenticator](https://support.google.com/accounts/answer/1066447?hl=en) | Gratuita (Android, iPhone e iPad) | Sincronizzati nell'account Google, oppure solo sul telefono se non accedi | Senza account si spostano con un codice QR da telefono a telefono |
| [Microsoft Authenticator](https://apps.apple.com/ch/app/microsoft-authenticator/id983156458?l=it) | "Gratis" sulla scheda dell'App Store | Backup legato all'account Microsoft personale | Obbligatoria di fatto se usi Microsoft 365; fa anche da notifica |
| [Bitwarden Authenticator](https://bitwarden.com/products/authenticator.md) | Gratuita (iOS e Android) | Backup del sistema operativo del telefono, nessun account richiesto | Codice pubblico; separata dal password manager Bitwarden |
| [Proton Authenticator](https://proton.me/it/authenticator) | Gratuita su iPhone, iPad, Mac, Android, Windows e Linux | In locale, oppure sincronizzati con un account Proton (facoltativo) | Codice pubblico, importa da Google Authenticator, 2FAS, Aegis e Bitwarden |

La domanda da farti è una: se il telefono cade in un tombino stasera, domani mattina riesci a entrare nella posta? Con Google o Proton Authenticator e la sincronizzazione attiva, sì, da un altro dispositivo. Con un'app che tiene i codici solo in locale, entri soltanto se hai conservato i codici di recupero (Passo 4). Se già paghi un password manager c'è una terza strada: Bitwarden Premium e Proton Pass Plus generano il codice accanto alla password; prezzi nel Passo 5.

## Passo 3. Attivarla nell'ordine giusto

Un account alla volta, partendo da quello che apre gli altri.

1. **La casella di posta principale.** Da lì si reimpostano le password di tutto il resto. Su Google: Account → Sicurezza → Verifica in due passaggi; su Microsoft: Sicurezza → Opzioni di sicurezza avanzate. Registra l'app e, se proposta, anche una passkey.
2. **Il conto corrente e il conto business.** Le banche la impongono già, ma dove puoi scegliere preferisci l'app all'SMS; nei [conti business online](/fatturare-e-incassare/conto-business-partita-iva-qonto-wise-revolut-finom/) attiva anche le notifiche di accesso.
3. **Il software di fatturazione e il gestionale.** Dentro ci sono i dati dei clienti. Quasi tutti hanno la voce nel profilo; se il tuo non ce l'ha, è un buon motivo per rileggere il confronto sui [software di fatturazione per forfettari](/fatturare-e-incassare/software-fatturazione-elettronica-forfettari/).
4. **Il password manager.** Proteggerlo con la sola password principale è un controsenso: secondo fattore anche lì, e i suoi codici di recupero su carta, non dentro la cassaforte.
5. **Il cloud dove stanno file e backup.** Google Drive, iCloud, Dropbox, OneDrive e il servizio di backup scelto nell'articolo sul [backup dei dati per freelance](/sicurezza-digitale/backup-dati-freelance-cloud-disco-esterno-backblaze-idrive-pcloud/): chi entra lì ha i tuoi documenti.
6. **Social, pubblicità, pagamenti e dominio.** Instagram, Facebook e LinkedIn soprattutto se c'è un account pubblicitario con una carta collegata; PayPal, Stripe, Amazon; il registrar del dominio, che chi lo controlla dirotta sito e posta.

Il procedimento è sempre lo stesso: impostazioni di sicurezza, "app di autenticazione", inquadri il QR con l'app, scrivi il codice a sei cifre per confermare e **salvi i codici di recupero** prima di chiudere la pagina.

## Passo 4. Mettere al sicuro i codici di recupero

Sono otto o dieci codici monouso che ogni servizio mostra una volta sola, all'attivazione. Servono quando perdi il telefono, e sono la parte che tutti saltano.

- Salvali nel password manager come nota allegata alla voce di quel servizio.
- Stampali, o scrivili a mano, e metti il foglio in un posto chiuso a chiave: vale soprattutto per la posta e per il password manager stesso.
- Non fotografarli: la foto finisce nella galleria sincronizzata, cioè nel posto che stai cercando di proteggere.

Quando cambi telefono, apri la nuova app, sincronizza o importa i codici con il QR di trasferimento e prova ad accedere a un servizio prima di formattare il vecchio apparecchio.

<div class="box" markdown="1">
Segna in agenda dieci minuti ogni sei mesi: apri l'app autenticatore e controlla che i servizi elencati esistano ancora, che il numero di telefono di recupero sia quello attuale e che i codici di recupero siano dove credi. Fallo lo stesso giorno in cui controlli i backup.
</div>

## Passo 5. Decidere se comprare una chiave fisica o pagare l'autenticatore integrato

Per chi lavora da solo, il Passo 3 chiude la partita: app gratuita, passkey dove c'è, fine. Le due spese possibili hanno senso in casi precisi.

| Strumento | Prezzo (1 gennaio 2027) | A cosa serve | Attenzione a |
| --- | --- | --- | --- |
| [Security Key NFC by Yubico](https://www.yubico.com/it/product/security-key-nfc-by-yubico/) | 35,38 € IVA inclusa (USB-A con NFC) | Solo passkey e FIDO: accesso con un tocco su Google, Microsoft, Apple, social, password manager | Non genera codici a sei cifre; solo USB-A, per il telefono si usa l'NFC |
| [YubiKey 5 NFC](https://www.yubico.com/it/product/yubikey-5-series/yubikey-5-nfc) | 70,76 € IVA inclusa (USB-A; la 5C NFC con USB-C costa uguale) | Tutto quello che fa la Security Key, più codici a sei cifre e protocolli avanzati | Prezzo letto su una copia della pagina del 27 novembre 2026; spedizione gratuita solo sopra i 100 € |
| [Bitwarden Premium](https://bitwarden.com/pricing/) | 1,65 $/mese, 19,80 $/anno, tasse escluse | Autenticatore integrato accanto alla password; fino a dieci chiavi fisiche per proteggere la cassaforte | Prezzo in dollari; il piano Free non include i codici |
| [Proton Pass Plus](https://proton.me/pass/pricing) | 2,99 $/mese (listino 4,99 $), 35,88 $ l'anno, rinnovo allo stesso prezzo | Autenticatore integrato, compilazione di password e codice in un passaggio | Prezzo mostrato in dollari, euro selezionabile; il Free non include il 2FA integrato |

**La chiave fisica** conviene se sei il punto unico di accesso a soldi o dati di altri: gestisci il conto o l'account pubblicitario di un cliente, amministri la posta di un piccolo team. Se compri, prendine due, una in tasca e una nel cassetto registrata sugli stessi account, altrimenti perderla significa restare fuori. La Security Key da 35 euro basta se i servizi che ti interessano accettano le passkey (Google, Microsoft, Apple, Meta e i password manager sì); la YubiKey 5 serve se vuoi anche i codici a sei cifre sulla chiave.

**L'autenticatore dentro il password manager** non è più sicuro di un'app separata, è più comodo. Se già paghi Bitwarden Premium o Proton Pass Plus per gli allegati o l'accesso di emergenza, usalo; se sei sul piano gratuito, non pagare solo per questo. 1Password, che non ha un gratuito, include i codici in tutti i piani; i prezzi sono nel confronto sul [miglior password manager per freelance e piccoli team](/sicurezza-digitale/miglior-password-manager-freelance-piccoli-team-nordpass-1password-bitwarden/).

## Cosa sceglierei al tuo posto

**Lavori da solo, un computer e un telefono.** Proton Authenticator o Google Authenticator con la sincronizzazione attiva, passkey su Google o Microsoft, codici di recupero stampati. Spesa: zero. È il secondo passo del [Kit di partenza per chi apre partita IVA](/fatturare-e-incassare/kit-partita-iva/), dopo il password manager e prima del software di fatturazione.

**Professionista con accessi dei clienti.** Come sopra, più una coppia di Security Key NFC (70,76 euro in tutto) registrate su posta, password manager e account dei clienti che amministri.

**Piccola società o team di tre o quattro persone.** L'autenticatore della suite che usate (Microsoft o Google), reso obbligatorio per tutti dal pannello di amministrazione. Una YubiKey 5 NFC per chi ha i permessi di amministratore e per chi gestisce i pagamenti. Le password condivise stanno in un piano Teams, non in chat.

**Studi.** App gratuita su posta, università, banca e social. Niente da comprare; impara adesso a salvare i codici di recupero e non dovrai farlo a spese tue.

## Errori da evitare

- **Attivarla e non salvare i codici di recupero.** È il modo più frequente di chiudersi fuori dalla propria posta; il recupero tramite assistenza può richiedere giorni, o non arrivare.
- **Confermare una notifica che non hai chiesto.** Le richieste a raffica servono a farti premere "approva" per stanchezza. Rifiuta e cambia la password.
- **Scegliere l'SMS perché è più semplice.** Finché non cambi operatore, non sei all'estero senza rete o qualcuno ottiene una SIM a tuo nome. L'app funziona anche in aereo.
- **Scrivere il codice in una pagina aperta da un link ricevuto per email.** Il codice va solo nella pagina o nell'app che hai aperto tu. Di come riconoscere queste email parleremo nel prossimo articolo della sezione.
- **Comprare una sola chiave fisica.** Senza una copia registrata, la chiave persa è un problema più grande della password rubata.

## Domande frequenti

### Cosa succede se cambio numero di telefono?

Con un'app autenticatore, niente: i codici non dipendono dal numero. Aggiorna però il numero di recupero nei singoli servizi, altrimenti alla prima emergenza il codice andrà a un numero che non è più tuo.

### Le passkey sostituiscono l'autenticazione a due fattori?

Dove funzionano, la includono: la passkey è legata al tuo dispositivo e si sblocca con impronta o volto, quindi vale già come due fattori. Tienila come metodo principale e lascia l'app autenticatore per i servizi che non la supportano.

### Posso usare la stessa app per lavoro e per uso personale?

Sì, ed è la cosa più pratica. Separa solo se l'azienda impone Microsoft Authenticator con criteri propri: le voci personali in una seconda app, così se l'account aziendale viene disattivato non perdi i tuoi codici.

## Fonti e prezzi verificati

Prezzi e caratteristiche letti il 1° gennaio 2027 sulle pagine ufficiali. La pagina della YubiKey 5 NFC ci è stata servita in una copia del 27 novembre 2026 e quella dei prezzi di Bitwarden in una copia del 31 dicembre 2026; le altre pagine sono state lette dal vivo. I prezzi Yubico sono in euro IVA inclusa sul negozio italiano; Bitwarden e Proton Pass mostrano i dollari (Proton offre anche l'euro nel selettore; Bitwarden dichiara le tasse escluse). 1Password non è stato riverificato oggi e nel testo non compare un suo prezzo. Di Google Authenticator la pagina di assistenza non stampa un prezzo: l'app è distribuita gratuitamente negli store; Microsoft Authenticator risulta "Gratis" sulla scheda dell'App Store.

- Yubico, Security Key NFC by Yubico → https://www.yubico.com/it/product/security-key-nfc-by-yubico/ (35,38 € IVA inclusa, USB-A e NFC, solo FIDO2/WebAuthn e FIDO U2F, niente codici OATH-TOTP; spedizione gratuita per ordini UE sopra 100 € IVA esclusa, resi entro 45 giorni; avviso di tempi di lavorazione più lunghi dal 18 dicembre 2026 al 5 gennaio 2027)
- Yubico, YubiKey 5 NFC → https://www.yubico.com/it/product/yubikey-5-series/yubikey-5-nfc (70,76 € IVA inclusa, USB-A e NFC; FIDO2/WebAuthn, FIDO U2F, Yubico OTP, OATH-TOTP, OATH-HOTP, smart card PIV e OpenPGP; varianti 5C NFC 70,76 €, 5C 79,30 €, 5C Nano e 5 Nano 82,96 €, 5Ci 103,70 €; copia della pagina del 27 novembre 2026)
- Bitwarden, prezzi → https://bitwarden.com/pricing/ (Premium 1,65 $/mese fatturato 19,80 $/anno; Families 3,99 $/mese, 47,88 $/anno, fino a 6 utenti; Teams 4 $ ed Enterprise 6 $ per utente al mese; "Integrated authenticator (TOTP)" in Premium e Families; accesso in due passaggi con fino a 10 chiavi fisiche; "Pricing shown in USD and based on an annual subscription. Taxes not included"; copia del 31 dicembre 2026)
- Bitwarden, Authenticator → https://bitwarden.com/products/authenticator.md ("Available free on iOS and Android", utilizzabile senza account Bitwarden, backup tramite il sistema operativo del telefono, codice sorgente pubblico)
- Proton Pass, prezzi → https://proton.me/pass/pricing (Free 0 $, "Integrated 2FA" non incluso; Pass Plus 2,99 $/mese su listino 4,99 $, "Billed at $35.88 for the first 12 months, then renews at $35.88 every 12 months", autenticatore integrato incluso; Pass Family 4,99 $/mese su listino 6,99 $, 59,88 $/anno; Proton Unlimited 9,99 $/mese su listino 12,99 $, 119,88 $/anno; passkey in tutti i piani; rimborso entro 30 giorni)
- Proton Authenticator → https://proton.me/it/authenticator ("completamente gratuito su tutte le piattaforme": iPhone, iPad, Apple Watch, Mac, Android, Linux e Windows; utilizzabile senza account; sincronizzazione cifrata con account Proton facoltativo; codice sorgente pubblico; importa da Google Authenticator, 2FAS, Aegis, Bitwarden Authenticator, Ente Auth e LastPass Authenticator)
- Google, Authenticator → https://support.google.com/accounts/answer/1066447?hl=en (codici salvati nell'account Google e sincronizzati fra i dispositivi; senza account, trasferimento da telefono a telefono con codice QR; Android 6.0 o successivo; copia della pagina del 17 dicembre 2026)
- Microsoft Authenticator, App Store → https://apps.apple.com/ch/app/microsoft-authenticator/id983156458?l=it (prezzo "Gratis"; iPhone e iPad con iOS 17 o successivo; versione 6.8.59 del 14 dicembre 2026)

Come scegliamo e verifichiamo gli strumenti lo spieghiamo nella pagina [Trasparenza](/trasparenza/).
