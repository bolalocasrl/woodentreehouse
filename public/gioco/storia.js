// La versione lunga: per ogni tappa tre cose da procurarsi, la missione di un amico, un'attesa, una domanda.
// Missioni, dialoghi e guai sono INVENTATI, in attesa di quelli veri. La tecnica è generale e va confermata da chi c'era.
// g: gioco in lavori.js, v: variante. "ore": attesa prevista nella versione finale (nella beta si salta).
const NOMI_GIOCHI = { taglio:"Segheria", strada:"Trasporto", cerca:"Caccia ai chiodi", lancio:"Tiro al secchio", incastri:"Carico a incastro", memoria:"Banco degli attrezzi", panini:"Ordinazioni", scava:"Scavo", gocce:"Temporale", lucine:"Fili ingarbugliati", animale:"Prendi la bestia", miscela:"Mescola i colori", indagine:"Indagine" };
const COME_GIOCHI = {
  taglio:"Trascina la sega sul metro fino alla misura richiesta, poi taglia. I tasti spostano di un filo.",
  strada:"Tocca per saltare. Evita le buche e raccogli le assi, anche quelle in alto.",
  cerca:"Trascina la calamita sull'erba. Più il segnale è forte, più sei vicino: quando ci sei, resta fermo.",
  lancio:"Tieni premuto per caricare il tiro, poi lascia. Più carichi, più va lontano.",
  incastri:"Trascina i pezzi nello spazio vuoto. Usa «Gira il pezzo» per ruotarlo. Deve starci tutto.",
  memoria:"Guarda gli attrezzi, poi scopri le coppie uguali.",
  panini:"Ricordati chi ha chiesto cosa. Poi tocca la cosa giusta per ognuno.",
  scava:"Tocca una zolla per scavare. Il numero dice quante radici ci sono intorno: non toccarle.",
  gocce:"Trascina il secchio sotto le gocce. Quando è pieno, portalo tutto a sinistra per svuotarlo.",
  lucine:"Trascina le lampadine finché nessun filo si incrocia. I fili rossi sono quelli da sistemare.",
  animale:"Tocca la bestia quando spunta dai cespugli. Non toccare gli amici.",
  miscela:"Tocca i barattoli in basso per aggiungere gocce, finché il colore è uguale a quello in alto.",
  indagine:"Leggi cosa dicono. Una sola persona mente: scopri chi ha i moduli e tocca il suo nome." };

const LISTA = {
  base:[ { g:"taglio", t:"Le travi della base", s:"La prima cosa da fare è tagliare. Si misura due volte e si taglia una, perché un'asse corta non si allunga più." },
         { g:"memoria", t:"Gli attrezzi del garage", s:"Nel garage c'è tutto, ma non dove dovrebbe essere. Prima di salire, ogni attrezzo va ritrovato." },
         { g:"cerca", t:"I bulloni caduti", s:"Il sacchetto si è rotto sul prato. Per fissare una trave a un albero servono pezzi robusti, e contati." } ],
  piano:[ { g:"incastri", t:"Una carriola, un viaggio solo", s:"Le assi vanno caricate piatte e strette: se restano buchi, il carico si muove e si rovescia." },
          { g:"lancio", v:"chiave", t:"Il peso per la fune", s:"Per far passare una fune sopra un ramo si lancia prima un filo sottile con un peso. Ci si allena col secchio." },
          { g:"panini", v:"attrezzi", t:"Passami quello lì", s:"Chi sta in alto non può scendere ogni volta. Chi sta sotto deve sapere cosa serve, e a chi." } ],
  tetto:[ { g:"taglio", t:"I listelli del tetto", s:"Le lastre poggiano sui listelli. Se non sono tutti uguali, il tetto fa le onde e l'acqua si ferma." },
          { g:"strada", t:"Le lastre dal ferramenta", s:"Il ferramenta è vicino, la strada un po' meno buona di come la ricordavi." },
          { g:"scava", t:"Lo scolo dell'acqua", s:"L'acqua che scende dal tetto deve andare da qualche parte. Si scava un canaletto, stando attenti alle radici." } ],
  nome:[ { g:"miscela", t:"Il colore giusto", s:"Si aggiunge poco colore alla volta e si prova sempre su un pezzo di scarto prima della porta." },
         { g:"panini", t:"Pausa merenda", s:"Verniciare a stomaco vuoto, con quei vapori, non è una buona idea. Si lavora all'aperto e si fanno pause." },
         { g:"animale", v:"cane", t:"Il cane ha lo stencil", s:"Lo stencil era appoggiato sull'erba. Per il cane, un invito." } ],
  vetta:[ { g:"taglio", t:"I montanti della torre", s:"I pali di una torre devono essere identici. Una differenza di due centimetri in basso diventa una torre storta in alto." },
          { g:"incastri", t:"Tutto sulla prima piattaforma", s:"Il materiale si porta su a tappe. Lo spazio in mezzo è poco e va usato tutto." },
          { g:"lucine", t:"Le funi per salire", s:"In alto si lavora legati. Una fune ingarbugliata non serve a nessuno, quindi prima si sbroglia." } ],
  alcolica1:[ { g:"memoria", t:"Il garage di notte", s:"Si lavora dopo cena, con una lampadina sola. Meglio sapere già dov'è ogni attrezzo." },
              { g:"miscela", t:"Bianco, ma non bianco ospedale", s:"Un goccio di giallo scalda il bianco. Il legno assorbe la prima mano, per questo se ne danno almeno due." },
              { g:"strada", t:"Le ruote usate", s:"Le ruote devono reggere tutto il peso, non solo la struttura: anche il bancone e chi ci si appoggia." } ],
  alcolica2:[ { g:"taglio", t:"Legno massiccio", s:"Il metro è rotto all'inizio e parte da 10. Succede in tutti i garage: basta tenerne conto." },
              { g:"lancio", v:"guanto", t:"Guanti al volo", s:"Il legno massiccio pesa e ha le schegge. Nessuno tocca niente senza guanti." },
              { g:"cerca", t:"I bulloni del cassone", s:"Prima di partire si controlla ogni fissaggio. Ne mancano alcuni, e sono da qualche parte qui sotto." } ],
  cantiere:[ { g:"incastri", t:"Le travi nuove", s:"Smontare è veloce. Il difficile è mettere via i pezzi buoni in modo da ritrovarli, senza occupare tutto il giardino." },
             { g:"scava", t:"I plinti", s:"I pali nuovi poggiano su basi in cemento, così il legno non sta a contatto con la terra bagnata e non marcisce." },
             { g:"lancio", v:"chiodo", t:"I chiodi vecchi", s:"I chiodi tolti vanno tutti nel secchio. Uno dimenticato nell'erba si ritrova sempre con un piede." } ],
  stufa:[ { g:"incastri", t:"La legnaia", s:"La legna va impilata al coperto e deve seccare a lungo: quella umida fa fumo e scalda poco." },
          { g:"cerca", t:"Le viti della canna fumaria", s:"I tubi della canna fumaria si fissano tra loro, un giunto alla volta. Ogni vite conta." },
          { g:"memoria", t:"Prima di accendere", s:"Estintore, guanti, secchio per la cenere: prima di accendere si controlla che ci sia tutto." } ],
  acqua:[ { g:"scava", t:"Il primo tratto di scavo", s:"Il tubo va sotto terra abbastanza da non gelare d'inverno. Vicino agli alberi si scava piano." },
          { g:"lucine", t:"I cavi vecchi", s:"Quando apri uno scavo trovi sempre qualcosa. Prima di tagliare un filo bisogna sapere cos'è, e che sia staccato." },
          { g:"panini", t:"Pranzo per chi scava", s:"Dopo mezza giornata di pala, sbagliare un'ordinazione è pericoloso." } ],
  colori:[ { g:"miscela", t:"La tavolozza di Jack", s:"Jack vuole colori precisi. Una goccia di troppo cambia tutto, quindi si va piano." },
           { g:"animale", v:"cane", t:"Zampe nella vernice", s:"Il cane è passato sul bancone fresco. Prima di ripassare il colore bisogna fermarlo." },
           { g:"lucine", t:"Le luci del bar", s:"Le luci si provano a terra, prima di appenderle. In cima a una scala è tardi." } ],
  alcolica3:[ { g:"strada", t:"In Comune prima che chiuda", s:"L'ufficio chiude alle 12:30. La strada è quella di sempre, buche comprese." },
              { g:"incastri", t:"Tutto nel furgone", s:"Si carica prima quello che si scarica per ultimo, e le cose pesanti in basso." },
              { g:"panini", v:"attrezzi", t:"Montaggio in piazza", s:"In piazza il tempo per montare è poco. Ognuno deve avere in mano l'attrezzo giusto." } ],
};

// a e b: due strade, due giochi diversi.
const MISSIONI = {
  base:{ chi:"Giova", t:"Il guanto di Giova", testo:"Giova ha un solo paio di guanti da lavoro. Da dieci minuti ne ha uno, e il cane ha un'aria molto innocente.",
    a:["Rincorri il cane", "animale", "cane", "Il guanto è tornato. Umido, ma è tornato."], b:["Cerca un altro paio nel garage", "memoria", "", "Ne hai trovati tre, tutti sinistri. Giova dice che vanno bene lo stesso."] },
  piano:{ chi:"Bico", t:"Le assi di Bico", testo:"Bico arriva in bici con le assi sulla spalla. Erano dieci, ne sono rimaste sei. Le altre sono lungo la strada.",
    a:["Rifai la strada in bici con lui", "strada", "", "Recuperate. Una faceva già da ponte su un fosso."], b:["Tagliane di nuove", "taglio", "", "Le nuove sono pure più dritte. Bico fa finta di niente."] },
  tetto:{ chi:"Dang", t:"Le lucine di Dang", testo:"Dang ha portato le lucine per la Casetta. Le ha tenute un anno in un sacchetto, e adesso sono una cosa sola.",
    a:["Sbrogliatele insieme", "lucine", "", "Accese al primo colpo. Dang dice che l'aveva sempre saputo."], b:["Cercate in garage quelle di Natale", "memoria", "", "Trovate. Una su tre lampeggia, ma fa atmosfera."] },
  nome:{ chi:"Gallo", t:"L'ordine di Gallo", testo:"Gallo ha riordinato gli attrezzi. Ora c'è un ordine preciso, ma lo conosce solo lui, e se l'è dimenticato.",
    a:["Ricostruite l'ordine", "memoria", "", "Ogni cosa al suo posto. Gallo giura che era così anche prima."], b:["Cercate solo quello che serve", "cerca", "", "Trovato tutto il necessario, più due monete e una chiave misteriosa."] },
  vetta:{ chi:"Nicj", t:"I tiri di Nicj", testo:"Nicj non passa i chiodi: li tira. Dice che dalla piattaforma al secchio è un tiro da tre.",
    a:["Sfidalo al secchio", "lancio", "chiodo", "Hai vinto tu. Nicj chiede la rivincita da più lontano."], b:["Raccogli quelli che ha sbagliato", "cerca", "", "Tutti raccolti. Erano molti più di quelli che ammette."] },
  alcolica1:{ chi:"Vale", t:"La torta di Vale", testo:"Vale porta da mangiare in garage. Il cantiere si ferma, e ognuno vuole una cosa diversa.",
    a:["Prendi le ordinazioni", "panini", "", "Tutti contenti, e si riparte. Vale ti promuove capo sala."], b:["Fai spazio sul tavolo da lavoro", "incastri", "", "Ci sta tutto, torta compresa. La sega un po' meno."] },
  alcolica2:{ chi:"Vince", t:"Il camion di Vince", testo:"Vince ha trovato il camion. È più piccolo di come l'aveva descritto al telefono.",
    a:["Fate stare tutto dentro", "incastri", "", "Dentro al millimetro. Nessuno apra quella porta."], b:["Legate il resto sul tetto", "lucine", "", "Le cinghie tengono. Vince dice che lo sapeva."] },
  cantiere:{ chi:"Berga", t:"«Parto adesso»", testo:"Appuntamento alle 9. Alle 11 Berga scrive: «parto adesso». Ha lui il furgone con il legno buono.",
    a:["Vai a prenderlo e guida tu", "strada", "furgone", "Arrivate a mezzogiorno, col legno e senza buche."], b:["Iniziate col legno che c'è", "taglio", "", "Quando Berga arriva, metà lavoro è fatto. Lui porta il caffè."] },
  stufa:{ chi:"Pulce", t:"Il gatto di Pulce", testo:"Un gatto è entrato in Casetta e ha scelto il posto più caldo: esattamente dove va la stufa. Pulce dice che ora è casa sua.",
    a:["Convincilo a spostarsi", "animale", "gatto", "Si è spostato di un metro. Adesso è davanti alla stufa, che è pure meglio."], b:["Preparagli una cuccia col legno avanzato", "taglio", "", "Cuccia perfetta. Il gatto preferisce la scatola."] },
  acqua:{ chi:"Zambo", t:"La mappa di Zambo", testo:"Zambo tiene la mappa dei tubi. Al contrario, da stamattina. Avete già tre buche nel posto sbagliato.",
    a:["Girate la mappa e scavate", "scava", "", "Buca giusta al primo colpo. La quarta, ma non contiamole."], b:["Richiudete le buche e cercate il tubo", "cerca", "", "Il tubo era sotto i piedi di Zambo."] },
  colori:{ chi:"Brici", t:"Il campione di Brici", testo:"Brici guarda il colore e scuote la testa: «È quasi quello». Il quasi, per Brici, è un problema serio.",
    a:["Rifate i colori con lui", "miscela", "", "Adesso è quello. Brici lo guarda ancora un po', per sicurezza."], b:["Portagli da mangiare, magari si distrae", "panini", "", "A stomaco pieno il colore gli piace moltissimo."] },
  alcolica3:{ chi:"Marte", t:"I moduli di Marte", testo:"Marte ha messo i moduli del Comune in un posto sicuro. Così sicuro che non lo ricorda. Qualcuno li ha presi, e qualcuno mente.",
    a:["Interroga tutti", "indagine", "", "Moduli ritrovati. Marte ora li tiene in un posto sicuro."], b:["Ribalta il garage", "memoria", "", "Erano nel cassetto dei moduli. L'unico posto che nessuno aveva guardato."] },
};
// In cosa è bravo ogni amico, dopo la sua missione. Aiuta una volta per tappa.
const BRAVI = { Giova:["scava","taglio"], Bico:["strada","incastri"], Dang:["lucine","gocce"], Gallo:["memoria","cerca"], Nicj:["lancio","animale"], Vale:["panini","miscela"], Vince:["incastri","taglio"], Berga:["strada","scava"], Pulce:["animale","memoria"], Zambo:["scava","lucine"], Brici:["miscela","lancio"], Marte:["cerca","panini"] };

const GUAI = {
  tetto:{ t:"Temporale!", testo:"Il cielo si chiude proprio col tetto a metà. Bisogna salvare il pavimento.", storta:"La Casetta pende, e l'acqua corre tutta da una parte: sarà più dura." },
  alcolica2:{ t:"Pioggia sul telone", testo:"Piove sulla Casetta Alcolica appena finita, e il telone ha più buchi che telo." },
  stufa:{ t:"Temporale d'inverno", testo:"Una tegola si è spostata per il vento. La stufa è accesa, l'acqua non deve arrivarci." },
  alcolica3:{ t:"Previsioni sbagliate", testo:"Il meteo diceva sole. Il bancone è già dipinto e il tetto va ancora sigillato." },
};
// Le attese della versione finale. Nella beta si vede il cartello e si prosegue.
const ATTESE = {
  base:[8,"Il cemento sotto il palo fa presa","Se carichi il palo troppo presto, si muove per sempre."], piano:[2,"La fune della teleferica si assesta","Una fune nuova si allunga: si tira, si aspetta, si tira ancora."],
  tetto:[4,"Il sigillante si asciuga","Se piove prima, è da rifare."], nome:[3,"La prima mano di vernice si asciuga","La seconda mano sulla prima ancora fresca fa le grinze."], vetta:[6,"Il legno arriva domattina","Il fornitore ha detto «presto»."],
  alcolica1:[5,"Il bancone si asciuga in garage","Di notte e col freddo ci mette di più."], alcolica2:[4,"La colla del bancone tira","I morsetti restano chiusi finché non è finita."], cantiere:[12,"I plinti di cemento maturano","È il pezzo più importante, e quello che non si vede."],
  stufa:[6,"La prima accensione, piano piano","La vernice della stufa si cuoce al primo fuoco, a finestre aperte."], acqua:[3,"La prova di tenuta","L'impianto resta in pressione: se dopo qualche ora non perde, si richiude lo scavo."], colori:[6,"Il fondo si asciuga prima di Jack","Senza fondo il legno beve tutto il colore."], alcolica3:[24,"Il Comune risponde","I permessi hanno i loro tempi. Tu intanto non hai scuse per non dipingere."],
};
const QUIZ = {
  base:["Un appoggio è più basso degli altri. Cosa succede alla base?",["Pende o balla","Si assesta da sola","Diventa più robusta"],"Gli appoggi devono essere alla stessa altezza. Il legno non si aggiusta da solo."],
  piano:["Devi impilare dieci assi sulla piattaforma. Dove le metti?",["Metà da una parte e metà dall'altra","Tutte vicino alla scala, è comodo","Tutte sul bordo, così si vedono"],"Il peso distribuito fa lavorare tutta la struttura, non un lato solo."],
  tetto:["Da dove si comincia a posare le lastre del tetto?",["Dal basso, e poi si sale","Dall'alto, e poi si scende","Dal centro, verso i lati"],"Così ogni lastra copre il bordo di quella sotto e l'acqua non trova fessure."],
  nome:["La vernice cola dallo stencil. Che errore hai fatto?",["Troppo colore in un punto","Troppo poco colore","Bomboletta troppo lontana"],"Meglio più mani leggere che una pesante."],
  vetta:["Un telaio quadrato si muove. Qual è il rimedio?",["Una diagonale","Un altro chiodo negli angoli","Un'asse più lunga sopra"],"La diagonale crea dei triangoli, e un triangolo non si deforma."],
  alcolica1:["Cosa si monta per prima, in una casetta con le ruote?",["La base","Il tetto","Il bancone"],"Si parte da ciò che regge tutto il resto."],
  alcolica2:["Sul camion, dove vanno le cose più pesanti?",["In basso","In alto","Tutte dietro"],"Così il baricentro resta basso ed è più difficile ribaltarsi."],
  cantiere:["Perché il palo non va piantato direttamente nella terra?",["Con l'umidità marcisce","Diventa troppo alto","Si scalda al sole"],"Per questo sotto si mette una base che lo tiene staccato dal terreno."],
  stufa:["Dove passa la canna fumaria?",["Lontano da travi e pareti in legno","Appoggiata alla trave, così è stabile","Dentro la parete, così non si vede"],"Scotta molto. Le distanze giuste le indica il produttore, e l'impianto va fatto controllare."],
  acqua:["Quando si richiude lo scavo?",["Dopo aver provato i giunti con l'acqua aperta","Appena posato il tubo","Quando smette di piovere"],"Una perdita trovata prima costa cinque minuti. Trovata dopo, un altro scavo."],
  colori:["Qual è l'ordine giusto per dipingere il legno all'aperto?",["Carteggiare, fondo, colore","Colore, fondo, carteggiare","Fondo, colore, carteggiare"],"La carta vetrata fa aderire il fondo, e il fondo fa durare il colore."],
  alcolica3:["Quando si chiedono i permessi per la piazza?",["Molto prima di costruire","Il giorno del montaggio","Dopo, se qualcuno protesta"],"Se la risposta è no, meglio saperlo prima di comprare il legno."],
};
// Quante volte si fa la prova principale: le più corte hanno più turni.
const TURNI = { bolla:[3,"La base","Il pavimento","Il terrazzino"], teleferica:[2,"Le assi","I pali"], tetto:[2,"Il lato del giardino","Il lato della casa"], stencil:[1], controventi:[1], telaio:[2,"Le prove in garage","La sera prima del carnevale"], camion:[2,"Dal garage alla provinciale","Dalla provinciale alla piazza"], cantiere:[2,"Il pavimento e il primo lato","L'altro lato"], stufa:[2,"Una stufa di prova","Quella vera"], tubi:[3,"Dalla casa al prato","Dal prato agli alberi","Dagli alberi al bar"], colori:[2,"I banconi","Le pareti"], permessi:[2,"Il Comune","La Pro Loco"] };

const ALBUM = [["casetta/2012-la-prima-casetta/02","Il tetto e le travi della prima Casetta"],["casetta/2012-la-prima-casetta/03","Dentro la prima Casetta, con le tende di perline"],["casetta/2013-si-allarga/03","La carrucola della teleferica"],["casetta/2013-si-allarga/04","La Casetta con la scala, ottobre 2013"],["casetta/2013-si-allarga/05","Il pavimento nuovo della piattaforma"],["casetta/2013-si-allarga/06","La Casetta nel verde, primavera 2013"],["casetta/2014-le-prime-serate/01","La Casetta tra gli alberi in primavera, 2014"],["casetta/2014-le-prime-serate/04","La Casetta illuminata di notte, dicembre 2014"],["casetta/2016-il-nome-sulla-porta/02","La Casetta d'inverno, dicembre 2016"],["casetta/2016-il-nome-sulla-porta/03","Il cancello della casa di Giova"],["casetta/2017-la-piattaforma/03","La struttura nuova sotto la Casetta"],["casetta/2017-la-piattaforma/04","Il bancone sotto la Casetta"],["casetta/2017-la-piattaforma/06","La Casetta con le luci di Natale, dicembre 2017"],["casetta-alcolica/2018-02-il-primo-carnevale/04","Lavori notturni in garage"],["casetta-alcolica/2018-02-il-primo-carnevale/02","Gli ultimi ritocchi prima del carnevale"],["casetta-alcolica/2018-02-il-primo-carnevale/03","La prima Casetta Alcolica, bianca con il logo"],["casetta-alcolica/2018-04-in-legno/01","La Casetta Alcolica a pois in giardino"],["casetta/2018-nuovi-interni/02","Il nuovo interno con il prato sintetico, dicembre 2018"],["casetta-alcolica/2019-si-rinnova/02","Le nuove pareti in legno massiccio"],["casetta-alcolica/2019-si-rinnova/06","La Casetta Alcolica caricata sul camion"],["casetta/2019-il-grande-cantiere/01","La Casetta smontata durante il cantiere del 2019"],["casetta/2019-il-grande-cantiere/02","La nuova struttura prende forma tra gli alberi"],["casetta/2019-il-grande-cantiere/04","Mani al lavoro sul pavimento nuovo"],["casetta/2019-il-grande-cantiere/06","Il telaio nuovo di notte, giugno 2019"],["casetta/2020-il-terrazzo/03","La base del terrazzo in costruzione"],["casetta/2020-il-terrazzo/02","La scritta sotto il tetto nuovo, gennaio 2020"],["casetta/2021-la-stufa/02","La passerella nuova all'ingresso, aprile 2021"],["casetta/2022-gli-interni/01","Il salotto dentro la Casetta"],["casetta/2022-gli-interni/03","Un gatto in visita sulla Casetta"],["casetta/2023-il-nuovo-ingresso/05","Si costruisce il nuovo ingresso"],["casetta/2023-il-nuovo-ingresso/06","La porta intagliata dell'ingresso"],["casetta/2023-il-nuovo-ingresso/07","Il viale con il cane della Casetta"],["casetta/2024-avanti-tutta/02","I banconi del bar pieni di piante"],["casetta/2024-avanti-tutta/03","Il rubinetto dell'acqua al bar"],["casetta/2024-avanti-tutta/04","Il bancone del bar con le onde dipinte"],["casetta/oggi/02","La Casetta vista dal giardino"]];
// Cosa si dice quando la Casetta cresce sullo schermo
const CRESCE = { base:"La prima Casetta è in piedi", piano:"Un piano nuovo, e la teleferica", tetto:"Il tetto tiene, le lucine si accendono", nome:"Ora ha un nome", vetta:"Una piattaforma in cima agli alberi", alcolica1:"È nata la Casetta Alcolica", alcolica2:"La Casetta Alcolica diventa di legno", cantiere:"Casetta nuova, tetto nuovo", stufa:"Dal camino esce il fumo", acqua:"Scala nuova, e arriva l'acqua", colori:"La Casetta prende colore", alcolica3:"L'Alcolica torna, tutta dipinta" };
