/* Etichette famose per la domanda sul vino del Maître (Stefano 29/12/2026 20:17: «se metto il Paleo o il Turriga, che cosa sai?»).
   Solo fatti: nome | cantina | denominazione o tipo | regione | R B S D | famiglia. Ogni nome, cantina e denominazione è stato letto il 29/12/2026
   nelle pagine elencate in achdishes/fonti/etichette-vini.md; niente voti, prezzi o giudizi. La famiglia dice quali vini scritti nelle ricette
   della guida le somigliano (FAM: vitigno o zona), così il Maître può scegliere i piatti. Prova: strumenti/prove_dishes_maitre.py */
var ETICHETTE=(function(){
var FAM={sang:/sangiovese|chianti|montalcino|nobile di mont|morellino|montecucco|carmignano/,bolg:/bolgheri|cabernet|merlot|maremma/,syra:/syrah|cortona/,nebb:/nebbiolo|barolo|barbaresco|gattinara|ghemme|\bboca\b|roero(?! arneis)|valtellina/,barb:/barbera|nizza/,dolc:/dolcetto|dogliani|ovada/,ruch:/ruch|grignolino/,amar:/amarone|valpolicella/,agli:/aglianico|taurasi/,prim:/primitivo/,nega:/negroamaro|salice sal|squinzano|copertino/,troi:/nero di troia|castel del monte/,nero:/nero d.avola|cerasuolo di vitt/,etnr:/etna rosso|nerello|faro/,cann:/cannonau|carignano|monica/,moro:/montepulciano d.abr|conero|piceno|biferno/,sagr:/sagrantino|montefalco|torgiano/,cesa:/cesanese/,tero:/teroldego|marzemino/,lagr:/lagrein/,pino:/pinot nero|blauburg/,schi:/schiava|santa maddalena|caldaro/,ciro:/ciro/,came:/piedirosso|aglianico|campania/,
 verm:/vermentino|pigato/,verd:/verdicchio/,soav:/soave|garganega|custoza|lugana/,fian:/fiano/,grec:/greco di tufo|\bgreco\b/,fala:/falanghina|costa d.amalfi/,friu:/friulano|collio|ribolla|sauvignon|friuli|malvasia ist/,pbia:/pinot bianco|terlano|alto adige/,char:/chardonnay/,etnb:/etna bianco|carricante|grillo|catarratto/,treb:/trebbiano d|pecorino|passerina/,vern:/vernaccia di san g/,gewu:/gew|traminer/,gavi:/gavi|cortese/,arne:/arneis/,timo:/timorasso|derthona/,orvi:/orvieto|grechetto/,bell:/bellone|frascati|malvasia pun/,
 fran:/franciacorta|trento|metodo classico|alta langa/,pros:/prosecco|valdobbiadene|cartizze/,dure:/durello/,lamb:/lambrusco/,pass:/passito|pantelleria|malvasia delle lip|marsala|zibibbo|moscato/};
/* il colore nel bicchiere, famiglia per famiglia */
var COL={sang:"#94233a",bolg:"#5e1230",syra:"#54122f",nebb:"#a83a2c",barb:"#8a1838",dolc:"#7a1b44",ruch:"#a52f3f",amar:"#6d1626",agli:"#64142a",prim:"#5a1030",nega:"#611428",troi:"#6a1534",nero:"#6e1530",etnr:"#a63a35",cann:"#8d2130",moro:"#6b1238",sagr:"#5b0f24",cesa:"#8e2438",tero:"#7a1440",lagr:"#5d1036",pino:"#b0404a",schi:"#bb4a50",ciro:"#a63c3a",came:"#74182e",verm:"#eadf95",verd:"#e6dc84",soav:"#efe08c",fian:"#ecd77c",grec:"#ebd06c",fala:"#efe19a",friu:"#ecdc84",pbia:"#f0e6a6",char:"#ecc95c",etnb:"#efe29a",treb:"#ead57a",vern:"#ecd87e",gewu:"#f0d470",gavi:"#f1e8ae",arne:"#efe49e",timo:"#e9cd66",orvi:"#ecdc8a",bell:"#ecdc8a",fran:"#f0cd6a",pros:"#f4e4a2",dure:"#f2dd90",lamb:"#a8325c",pass:"#dc9a34"};
var L=`Sassicaia|Tenuta San Guido|Bolgheri Sassicaia|Toscana|R|bolg
Ornellaia|Ornellaia|Bolgheri Superiore|Toscana|R|bolg
Masseto|Masseto|Merlot|Toscana|R|bolg
Paleo|Le Macchiole|Cabernet Franc, Toscana IGT|Toscana|R|bolg
Messorio|Le Macchiole|Merlot, Toscana IGT|Toscana|R|bolg
Scrio|Le Macchiole|Syrah, Toscana IGT|Toscana|R|syra
Guado al Tasso|Antinori|Bolgheri Superiore|Toscana|R|bolg
Grattamacco|Grattamacco|Bolgheri Rosso Superiore|Toscana|R|bolg
Argentiera|Argentiera|Bolgheri Rosso Superiore|Toscana|R|bolg
Castello di Bolgheri|Castello di Bolgheri|Bolgheri Superiore|Toscana|R|bolg
Volpolo|Podere Sapaio|Bolgheri Rosso|Toscana|R|bolg
Orma|Orma|Merlot, Cabernet Sauvignon e Cabernet Franc|Toscana|R|bolg
Lupicaia|Castello del Terriccio|Cabernet Sauvignon e Petit Verdot|Toscana|R|bolg
Suisassi|Duemani|Syrah|Toscana|R|syra
Apice|Stefano Amerighi|Cortona Syrah|Toscana|R|syra
Petra|Petra|Rosso toscano|Toscana|R|bolg
Redigaffi|Tua Rita|Merlot|Toscana|R|bolg
Galatrona|Petrolo|Merlot, Valdarno di Sopra|Toscana|R|bolg
Saffredi|Fattoria Le Pupille|Cabernet Sauvignon, Merlot e Petit Verdot|Toscana|R|bolg
Poggio Valente|Fattoria Le Pupille|Rosso toscano|Toscana|R|sang
Oreno|Tenuta Sette Ponti|Merlot, Cabernet Sauvignon e Petit Verdot|Toscana|R|bolg
Tenuta di Trinoro|Tenuta di Trinoro|Cabernet Franc, Merlot e Cabernet Sauvignon|Toscana|R|bolg
Il Caberlot|Il Carnasciale|Caberlot|Toscana|R|bolg
Baffonero|Rocca di Frassinello|Maremma Toscana Merlot|Toscana|R|bolg
Solaia|Antinori|Cabernet Sauvignon, Sangiovese e Cabernet Franc|Toscana|R|bolg
Tignanello|Antinori|Sangiovese, Cabernet Sauvignon e Cabernet Franc|Toscana|R|sang
Le Pergole Torte|Montevertine|Sangiovese|Toscana|R|sang
Montevertine|Montevertine|Rosso toscano|Toscana|R|sang
Cepparello|Isole e Olena|Sangiovese|Toscana|R|sang
Flaccianello della Pieve|Fontodi|Sangiovese|Toscana|R|sang
Fontalloro|Fèlsina|Sangiovese|Toscana|R|sang
Percarlo|San Giusto a Rentennano|Sangiovese|Toscana|R|sang
I Sodi di San Niccolò|Castellare di Castellina|Rosso toscano|Toscana|R|sang
Colore|Bibi Graetz|Sangiovese|Toscana|R|sang
Il Blu|Brancaia|Merlot e Sangiovese|Toscana|R|sang
D'Alceo|Castello dei Rampolla|Cabernet Sauvignon e Petit Verdot|Toscana|R|bolg
L'Apparita|Castello di Ama|Merlot|Toscana|R|bolg
50 & 50|Avignonesi|Sangiovese e Merlot|Toscana|R|sang
Baron'Ugo|Monteraponi|Sangiovese, Canaiolo e Colorino|Toscana|R|sang
Coltassala|Castello di Volpaia|Chianti Classico Gran Selezione|Toscana|R|sang
Colledilà|Barone Ricasoli|Chianti Classico Gran Selezione|Toscana|R|sang
Il Grigio|San Felice|Chianti Classico Riserva|Toscana|R|sang
Il Poggio|Castello di Monsanto|Chianti Classico Gran Selezione|Toscana|R|sang
Montesodi|Frescobaldi|Chianti Rufina Riserva|Toscana|R|sang
Tenuta Nuova|Casanova di Neri|Brunello di Montalcino|Toscana|R|sang
Biondi-Santi|Biondi-Santi, Tenuta Greppo|Brunello di Montalcino|Toscana|R|sang
Montosoli|Altesino|Brunello di Montalcino|Toscana|R|sang
Pianrosso|Ciacci Piccolomini d'Aragona|Brunello di Montalcino|Toscana|R|sang
Vigna del Suolo|Argiano|Brunello di Montalcino|Toscana|R|sang
Asinone|Poliziano|Nobile di Montepulciano|Toscana|R|sang
Trefiano|Tenuta di Capezzana|Carmignano Riserva|Toscana|R|sang
Calestaia|Roccapesta|Morellino di Scansano Riserva|Toscana|R|sang
Poggio Lombrone|ColleMassari|Montecucco Sangiovese Riserva|Toscana|R|sang
Tenuta di Valgiano|Tenuta di Valgiano|Colline Lucchesi|Toscana|R|sang
Schidione|Castello di Montepò|Toscana IGT|Toscana|R|bolg
Monfortino|Giacomo Conterno|Barolo Riserva|Piemonte|R|nebb
Francia|Giacomo Conterno|Barolo|Piemonte|R|nebb
Monprivato|Giuseppe Mascarello e Figlio|Barolo|Piemonte|R|nebb
Vigna Rionda|Massolino|Barolo Riserva|Piemonte|R|nebb
Cannubi|Damilano|Barolo|Piemonte|R|nebb
Brunate|Vietti|Barolo|Piemonte|R|nebb
Arborina|Elio Altare|Barolo|Piemonte|R|nebb
Ginestra|Paolo Conterno|Barolo|Piemonte|R|nebb
Ciabot Mentin|Domenico Clerico|Barolo Ginestra|Piemonte|R|nebb
Cerequio|Michele Chiarlo|Barolo|Piemonte|R|nebb
Monvigliero|G. B. Burlotto|Barolo|Piemonte|R|nebb
Ravera|Elvio Cogno|Barolo|Piemonte|R|nebb
Bussia|Parusso|Barolo|Piemonte|R|nebb
Ornato|Pio Cesare|Barolo|Piemonte|R|nebb
Coste di Rose|G. D. Vajra|Barolo|Piemonte|R|nebb
Bartolo Mascarello|Bartolo Mascarello|Barolo|Piemonte|R|nebb
Sorì Tildin|Gaja|Barbaresco|Piemonte|R|nebb
Asili|Bruno Giacosa|Barbaresco|Piemonte|R|nebb
Crichet Pajé|Roagna|Barbaresco|Piemonte|R|nebb
Rabajà|Giuseppe Cortese|Barbaresco|Piemonte|R|nebb
Currà|Sottimano|Barbaresco|Piemonte|R|nebb
Bricco dell'Uccellone|Braida|Barbera d'Asti|Piemonte|R|barb
Bricco della Bigotta|Braida|Barbera d'Asti|Piemonte|R|barb
La Luna e i Falò|Vite Colte|Barbera d'Asti Superiore|Piemonte|R|barb
Lavignone|Pico Maccario|Barbera d'Asti|Piemonte|R|barb
Pomorosso|Coppo|Nizza|Piemonte|R|barb
Alfiera|Marchesi Alfieri|Barbera d'Asti Superiore|Piemonte|R|barb
Papà Celso|Marziano Abbona|Dogliani|Piemonte|R|dolc
Laccento|Montalbera|Ruchè di Castagnole Monferrato|Piemonte|R|ruch
Gaia & Rey|Gaja|Langhe Chardonnay|Piemonte|B|char
Costa del Vento|Vigneti Massa|Derthona, Timorasso|Piemonte|B|timo
Rovereto Minaia|Nicola Bergaglio|Gavi del Comune di Gavi|Piemonte|B|gavi
Renesio Incisa|Monchiero Carbone|Roero Arneis|Piemonte|B|arne
San Leonardo|San Leonardo|Rosso trentino|Trentino|R|bolg
Sangue di Drago|Marco Donati|Teroldego Rotaliano|Trentino|R|tero
Taber|Cantina Bolzano|Alto Adige Lagrein Riserva|Alto Adige|R|lagr
Klosteranger|Muri-Gries|Alto Adige Lagrein Riserva|Alto Adige|R|lagr
Sanct Valentin|San Michele Appiano|Alto Adige Pinot Nero Riserva|Alto Adige|R|pino
Schweizer|Franz Haas|Alto Adige Pinot Nero|Alto Adige|R|pino
Trattmann|Cantina Girlan|Alto Adige Pinot Nero Riserva|Alto Adige|R|pino
Quintessenz|Cantina Kaltern|Lago di Caldaro Classico Superiore|Alto Adige|R|schi
Kastelaz|Elena Walch|Alto Adige Gewürztraminer|Alto Adige|B|gewu
Troy|Cantina Tramin|Alto Adige Chardonnay Riserva|Alto Adige|B|char
Löwengang|Alois Lageder|Alto Adige Chardonnay|Alto Adige|B|char
Nova Domus|Cantina Terlano|Alto Adige Terlano Riserva|Alto Adige|B|pbia
Sirmian|Nals Margreid|Alto Adige Pinot Bianco|Alto Adige|B|pbia
Appius|San Michele Appiano|Chardonnay, Pinot Grigio, Pinot Bianco e Sauvignon|Alto Adige|B|char
Feldmarschall|Tiefenbrunner|Alto Adige Müller Thurgau|Alto Adige|B|pbia
Monte Olmi|Tedeschi|Amarone della Valpolicella Classico Riserva|Veneto|R|amar
De Buris|Tommasi|Amarone della Valpolicella Classico Riserva|Veneto|R|amar
Bosan|Gerardo Cesari|Amarone della Valpolicella Classico Riserva|Veneto|R|amar
La Grola|Allegrini|Valpolicella Classico Superiore|Veneto|R|amar
Sant'Urbano|Speri|Valpolicella Classico Superiore|Veneto|R|amar
Capo di Stato|Loredan Gasparini, Venegazzù|Montello Asolo Rosso Superiore|Veneto|R|bolg
La Rocca|Pieropan|Soave Classico|Veneto|B|soav
Calvarino|Pieropan|Soave Classico|Veneto|B|soav
Monte Carbonare|Suavia|Soave Classico|Veneto|B|soav
Capitel Croce|Anselmi|Bianco veneto|Veneto|B|soav
Ca' del Magro|Monte del Frà|Custoza Superiore|Veneto|B|soav
Molceo|Ottella|Lugana Riserva|Veneto|B|soav
Vecchie Viti|Ruggeri|Valdobbiadene Brut|Veneto|S|pros
La Rivetta|Villa Sandi|Cartizze Brut|Veneto|S|pros
Terre Alte|Livio Felluga|Rosazzo: Friulano, Pinot Bianco e Sauvignon|Friuli Venezia Giulia|B|friu
Vintage Tunina|Jermann|Venezia Giulia IGT|Friuli Venezia Giulia|B|friu
Capo Martino|Jermann|Bianco friulano|Friuli Venezia Giulia|B|friu
Braide Alte|Livon|Chardonnay, Sauvignon, Picolit e Moscato Giallo|Friuli Venezia Giulia|B|friu
Dut'Un|Vie di Romans|Chardonnay e Sauvignon|Friuli Venezia Giulia|B|friu
Broy|Collavini|Collio Bianco|Friuli Venezia Giulia|B|friu
Ograde|Skerk|Bianco del Carso|Friuli Venezia Giulia|B|friu
Jakot|Radikon|Venezia Giulia IGT|Friuli Venezia Giulia|B|friu
Annamaria Clementi|Ca' del Bosco|Franciacorta Riserva|Lombardia|S|fran
Cuvée Prestige|Ca' del Bosco|Franciacorta|Lombardia|S|fran
Vittorio Moretti|Bellavista|Franciacorta Riserva|Lombardia|S|fran
Alma|Bellavista|Franciacorta|Lombardia|S|fran
Cabochon|Monte Rossa|Franciacorta|Lombardia|S|fran
'61|Berlucchi|Franciacorta|Lombardia|S|fran
Palazzo Lana|Berlucchi|Franciacorta Riserva|Lombardia|S|fran
Giulio Ferrari Riserva del Fondatore|Ferrari|Trento|Trentino|S|fran
Perlé Nero|Ferrari|Trento Riserva|Trentino|S|fran
Etichetta Nera|Cantine Lunae|Colli di Luni Vermentino|Liguria|B|verm
Vigne Basse|Terenzuola|Colli di Luni Vermentino|Liguria|B|verm
Villa Bucci|Villa Bucci|Verdicchio dei Castelli di Jesi Classico Riserva|Marche|B|verd
Il Cantico della Figura|Andrea Felici|Castelli di Jesi Verdicchio Classico Riserva|Marche|B|verd
Kurni|Oasi degli Angeli|Rosso marchigiano|Marche|R|moro
Sassi Neri|Fattoria Le Terrazze|Conero Riserva|Marche|R|moro
Roggio del Filare|Velenosi|Rosso Piceno Superiore|Marche|R|moro
Cervaro della Sala|Antinori, Castello della Sala|Chardonnay e Grechetto|Umbria|B|char
San Giovanni della Sala|Antinori, Castello della Sala|Orvieto Classico Superiore|Umbria|B|orvi
Rubesco Vigna Monticchio|Lungarotti|Torgiano Rosso Riserva|Umbria|R|sagr
25 Anni|Arnaldo Caprai|Montefalco Sagrantino|Umbria|R|sagr
Montiano|Famiglia Cotarella (Falesco)|Rosso laziale|Lazio|R|bolg
Anthium|Casale del Giglio|Bellone|Lazio|B|bell
Fiorano Rosso|Tenuta di Fiorano|Rosso laziale|Lazio|R|bolg
Torre del Piano|Casale della Ioria|Cesanese del Piglio Superiore Riserva|Lazio|R|cesa
Trebbiano d'Abruzzo Valentini|Valentini|Trebbiano d'Abruzzo|Abruzzo|B|treb
Montepulciano Emidio Pepe|Emidio Pepe|Montepulciano d'Abruzzo|Abruzzo|R|moro
Trebbiano Emidio Pepe|Emidio Pepe|Trebbiano d'Abruzzo|Abruzzo|B|treb
Zanna|Illuminati|Colline Teramane Montepulciano d'Abruzzo Riserva|Abruzzo|R|moro
Iskra|Masciarelli|Montepulciano d'Abruzzo Riserva|Abruzzo|R|moro
Ramitello|Di Majo Norante|Biferno Rosso|Molise|R|moro
Montevetrano|Montevetrano|Colli di Salerno Rosso|Campania|R|came
Terra di Lavoro|Galardi|Aglianico e Piedirosso|Campania|R|came
Piano di Montevergine|Feudi di San Gregorio|Taurasi|Campania|R|agli
Fiorduva|Marisa Cuomo|Costa d'Amalfi Furore Bianco|Campania|B|fala
Pian di Stio|San Salvatore 1988|Cilento Fiano|Campania|B|fian
Giallo d'Arles|Quintodecimo|Greco di Tufo|Campania|B|grec
Titolo|Elena Fucci|Aglianico del Vulture|Basilicata|R|agli
Don Anselmo|Paternoster|Aglianico del Vulture|Basilicata|R|agli
Il Repertorio|Cantine del Notaio|Aglianico del Vulture|Basilicata|R|agli
Il Falcone|Rivera|Castel del Monte|Puglia|R|troi
Selvarossa|Cantine Due Palme|Salice Salentino Rosso Riserva|Puglia|R|nega
Jo|Gianfranco Fino|Negroamaro|Puglia|R|nega
Orfeo|Paolo Leo|Negroamaro|Puglia|R|nega
16 San Benedetto|Polvanera|Gioia del Colle Primitivo|Puglia|R|prim
Muro Sant'Angelo|Tenute Chiaromonte|Gioia del Colle Primitivo|Puglia|R|prim
Duca Sanfelice|Librandi|Cirò Rosso Classico Superiore Riserva|Calabria|R|ciro
Mille e una Notte|Donnafugata|Nero d'Avola, Petit Verdot e Syrah|Sicilia|R|nero
Sherazade|Donnafugata|Sicilia Nero d'Avola|Sicilia|R|nero
Tancredi|Donnafugata|Rosso siciliano|Sicilia|R|nero
SurSur|Donnafugata|Sicilia Grillo|Sicilia|B|etnb
Ben Ryé|Donnafugata|Passito di Pantelleria|Sicilia|D|pass
Rosso del Conte|Tasca d'Almerita|Nero d'Avola e Perricone|Sicilia|R|nero
Harmonium|Firriato|Rosso siciliano|Sicilia|R|nero
Dorilli|Planeta|Cerasuolo di Vittoria Classico|Sicilia|R|nero
Palari|Palari|Faro|Sicilia|R|etnr
Pietra Marina|Benanti|Etna Bianco Superiore|Sicilia|B|etnb
Arcurìa|Graci|Etna Rosso|Sicilia|R|etnr
Barbagalli|Pietradolce|Etna Rosso|Sicilia|R|etnr
Bukkuram|De Bartoli|Passito di Pantelleria|Sicilia|D|pass
Turriga|Argiolas|Isola dei Nuraghi Rosso|Sardegna|R|cann
Korem|Argiolas|Isola dei Nuraghi Rosso, Bovale|Sardegna|R|cann
Marchese di Villamarina|Sella & Mosca|Alghero Cabernet Riserva|Sardegna|R|bolg
Capichera|Capichera|Vermentino|Sardegna|B|verm
Santigaini|Capichera|Vermentino|Sardegna|B|verm
Sciala|Surrau|Vermentino di Gallura Superiore|Sardegna|B|verm
Maìa|Siddùra|Vermentino di Gallura Superiore|Sardegna|B|verm`.split("\n").map(function(r){var a=r.split("|");return {n:a[0],c:a[1],d:a[2],r:a[3],t:a[4],f:a[5]}});
/* i vitigni principali (Stefano 29/12/2026 22:06: «di più, più ordinati in modo elegante… metti solo i principali vitigni, sia per rosso che per
   bianco che per bollicine»): tipo, zona d'Italia, nome, dove cresce, che cosa cercare nei vini scritti nelle ricette, colore. Le bollicine vanno per
   metodo, con le uve accanto. Ogni voce ha almeno una ricetta che la consiglia (prova: strumenti/prove_dishes_maitre.py). */
var V=[
["R","no","Nebbiolo","Barolo, Barbaresco, Valtellina",/nebbiolo|barolo|barbaresco|gattinara|ghemme|\bboca\b|valtellina|sforzato|bramaterra|\blessona/,"nebb"],
["R","no","Barbera","Asti, Alba, Monferrato",/barbera|\bnizza\b/,"barb"],
["R","no","Dolcetto","Alba, Dogliani, Ovada",/dolcetto|dogliani|ormeasco/,"dolc"],
["R","no","Freisa","Asti, Chieri",/freisa/,"barb"],
["R","no","Grignolino","Asti, Monferrato",/grignolino/,"ruch"],
["R","no","Ruchè","Castagnole Monferrato",/ruche/,"ruch"],
["R","no","Croatina","Bonarda dell'Oltrepò",/bonarda|croatina/,"dolc"],
["R","no","Pinot nero","Oltrepò, Alto Adige",/pinot n|blauburgunder/,"pino"],
["R","no","Rossese","Dolceacqua",/rossese/,"ruch"],
["R","no","Petit Rouge","Torrette, Valle d'Aosta",/torrette|petit rouge|enfer/,"barb"],
["R","no","Fumin","Valle d'Aosta",/fumin/,"dolc"],
["R","ne","Corvina","Valpolicella, Amarone, Bardolino",/valpolicella|amarone|bardolino|corvina/,"amar"],
["R","ne","Teroldego","Piana Rotaliana",/teroldego/,"tero"],
["R","ne","Marzemino","Vallagarina",/marzemino/,"tero"],
["R","ne","Lagrein","Alto Adige, Trentino",/lagrein/,"lagr"],
["R","ne","Schiava","Santa Maddalena, Caldaro",/schiava|santa maddalena|caldaro/,"schi"],
["R","ne","Refosco","Friuli",/refosco/,"dolc"],
["R","ne","Schioppettino","Colli Orientali del Friuli",/schioppettino/,"dolc"],
["R","ne","Terrano","Carso",/terrano/,"barb"],
["R","ne","Raboso","Piave",/raboso/,"barb"],
["R","ne","Merlot","Friuli, Veneto",/merlot/,"bolg"],
["R","ne","Cabernet","Breganze, Friuli, Bolgheri",/cabernet|bolgheri/,"bolg"],
["R","ce","Sangiovese","Chianti, Montalcino, Romagna",/sangiovese|chianti|montalcino|nobile di mont|morellino|montecucco|carmignano/,"sang"],
["R","ce","Montepulciano","Abruzzo, Conero, Piceno",/montepulciano d.abr|conero|rosso piceno/,"moro"],
["R","ce","Sagrantino","Montefalco",/sagrantino/,"sagr"],
["R","ce","Cesanese","Piglio, Olevano, Affile",/cesanese/,"cesa"],
["R","ce","Ciliegiolo","Maremma, Tigullio",/ciliegiolo/,"sang"],
["R","ce","Fortana","Bosco Eliceo",/fortana|bosco eliceo/,"barb"],
["R","su","Aglianico","Taurasi, Vulture, Taburno",/aglianico|taurasi/,"agli"],
["R","su","Piedirosso","Campi Flegrei, Vesuvio",/piedirosso|lacryma christi del vesuvio rosso|lacryma christi rosso|gragnano/,"came"],
["R","su","Primitivo","Manduria, Gioia del Colle",/primitivo/,"prim"],
["R","su","Negroamaro","Salento",/negroamaro|salice sal|squinzano|copertino/,"nega"],
["R","su","Nero di Troia","Castel del Monte",/nero di troia|castel del monte rosso|cacc.e mmitte/,"troi"],
["R","su","Tintilia","Molise",/tintilia/,"moro"],
["R","su","Gaglioppo","Cirò, Savuto",/ciro rosso|gaglioppo|savuto/,"ciro"],
["R","su","Magliocco","Cosentino",/magliocco|terre di cosenza|pollino/,"ciro"],
["R","is","Nero d'Avola","Noto, Eloro, Vittoria",/nero d.avola|cerasuolo di vitt/,"nero"],
["R","is","Nerello mascalese","Etna, Faro",/etna rosso|nerello|\bfaro\b/,"etnr"],
["R","is","Frappato","Vittoria",/frappato|cerasuolo di vitt/,"etnr"],
["R","is","Cannonau","Sardegna",/cannonau/,"cann"],
["R","is","Carignano","Sulcis",/carignano/,"cann"],
["R","is","Monica","Sardegna",/monica/,"cann"],
["R","is","Bovale","Mandrolisai",/mandrolisai|bovale/,"cann"],
["B","no","Arneis","Roero",/arneis/,"arne"],
["B","no","Cortese","Gavi",/gavi|cortese/,"gavi"],
["B","no","Erbaluce","Caluso",/erbaluce/,"gavi"],
["B","no","Timorasso","Colli Tortonesi",/timorasso|derthona/,"timo"],
["B","no","Nascetta","Langhe",/nascetta/,"arne"],
["B","no","Favorita","Langhe",/favorita/,"verm"],
["B","no","Vermentino","Liguria, Toscana, Sardegna",/vermentino/,"verm"],
["B","no","Pigato","Riviera di Ponente",/pigato/,"verm"],
["B","no","Bianchetta","Golfo del Tigullio",/bianchetta/,"gavi"],
["B","no","Bosco","Cinque Terre",/cinque terre/,"verm"],
["B","no","Riesling","Oltrepò Pavese, Trentino",/riesling/,"gewu"],
["B","no","Petite Arvine","Valle d'Aosta",/petite arvine/,"pbia"],
["B","no","Prié blanc","Morgex e La Salle",/morgex/,"gavi"],
["B","ne","Garganega","Soave, Custoza, Gambellara",/soave|custoza|gambellara|garganega/,"soav"],
["B","ne","Turbiana","Lugana",/lugana|turbiana/,"soav"],
["B","ne","Friulano","Colli Orientali, Collio, Lison",/friulano|\blison/,"friu"],
["B","ne","Ribolla gialla","Collio, Colli Orientali",/ribolla/,"friu"],
["B","ne","Malvasia istriana","Isonzo, Carso",/isonzo malvasia|carso malvasia|annia malvasia|malvasia istr/,"friu"],
["B","ne","Vitovska","Carso",/vitovska/,"friu"],
["B","ne","Pinot grigio","Friuli, Trentino",/pinot gri/,"pbia"],
["B","ne","Pinot bianco","Alto Adige, Friuli",/pinot bianco/,"pbia"],
["B","ne","Chardonnay","Trentino, Langhe",/chardonnay/,"char"],
["B","ne","Sauvignon","Collio, Trentino",/(?<!cabernet )sauvignon/,"friu"],
["B","ne","Müller Thurgau","Trentino",/muller/,"gewu"],
["B","ne","Nosiola","Trentino",/nosiola/,"pbia"],
["B","ne","Sylvaner","Alto Adige",/sylvaner/,"pbia"],
["B","ne","Gewürztraminer","Alto Adige",/gewurz/,"gewu"],
["B","ne","Vespaiola","Breganze",/vespaiol/,"soav"],
["B","ce","Verdicchio","Jesi, Matelica",/verdicchio/,"verd"],
["B","ce","Pecorino","Offida, Abruzzo",/pecorino/,"treb"],
["B","ce","Trebbiano","Abruzzo, Romagna, Spoleto",/trebbiano/,"treb"],
["B","ce","Vernaccia","San Gimignano",/vernaccia di san g/,"vern"],
["B","ce","Albana","Romagna",/albana/,"vern"],
["B","ce","Grechetto","Todi, Orvieto",/grechetto|orvieto/,"orvi"],
["B","ce","Pignoletto","Colli Bolognesi",/pignoletto/,"verd"],
["B","ce","Malvasia del Lazio","Frascati, Castelli Romani",/frascati|malvasia punt|castelli romani/,"bell"],
["B","ce","Biancame","Metauro",/bianchello/,"gavi"],
["B","ce","Ansonica","Argentario, Giglio",/ansonic/,"etnb"],
["B","ce","Ortrugo","Piacenza",/ortrugo/,"gavi"],
["B","su","Falanghina","Sannio, Campi Flegrei",/falanghina/,"fala"],
["B","su","Fiano","Avellino, Cilento",/fiano/,"fian"],
["B","su","Greco","Tufo, Cirò",/greco|ciro bianco/,"grec"],
["B","su","Coda di Volpe","Vesuvio",/lacryma christi del vesuvio bianco|lacryma christi bianco|coda di volpe/,"fala"],
["B","su","Biancolella","Ischia, Ponza",/biancolella/,"fala"],
["B","su","Asprinio","Aversa",/asprinio/,"gavi"],
["B","su","Bombino bianco","Castel del Monte, San Severo",/bombino bianco|castel del monte bianco|san severo bianco/,"treb"],
["B","su","Verdeca","Locorotondo, Gravina",/locorotondo|verdeca|gravina/,"fala"],
["B","is","Carricante","Etna",/etna bianco|carricante/,"etnb"],
["B","is","Grillo","Sicilia occidentale",/grillo/,"etnb"],
["B","is","Catarratto","Alcamo",/catarratto|alcamo/,"etnb"],
["B","is","Inzolia","Sicilia",/inzolia/,"etnb"],
["B","is","Grecanico","Menfi",/grecanico/,"etnb"],
["B","is","Nuragus","Cagliari",/nuragus/,"gavi"],
["B","is","Torbato","Alghero",/torbato/,"verm"],
["S","mc","Franciacorta","Chardonnay e Pinot nero",/franciacorta/,"fran"],
["S","mc","Trento","Chardonnay e Pinot nero",/^trento\b/,"fran"],
["S","mc","Alta Langa","Pinot nero e Chardonnay",/alta langa/,"fran"],
["S","mc","Oltrepò Pavese","Pinot nero",/oltrepo pavese (metodo|spumante)/,"fran"],
["S","mc","Lessini Durello","Durella",/durello/,"dure"],
["S","fr","Prosecco","Glera",/prosecco/,"pros"],
["S","fr","Pignoletto","Grechetto gentile",/pignoletto/,"pros"],
["S","fr","Ortrugo","Piacenza",/ortrugo/,"pros"],
["S","fr","Asprinio","Aversa",/asprinio/,"pros"],
["S","fr","Serprino","Colli Euganei",/serprino/,"pros"],
["S","la","Lambrusco di Sorbara","Modena",/sorbara/,"lamb"],
["S","la","Lambrusco Grasparossa","Castelvetro",/grasparossa/,"lamb"],
["S","la","Lambrusco Salamino","Santa Croce",/salamino/,"lamb"],
["S","la","Lambrusco Reggiano","Reggio Emilia",/reggiano|scandiano/,"lamb"],
["S","la","Lambrusco Mantovano","Mantova",/mantovano/,"lamb"],
["S","la","Bonarda frizzante","Oltrepò, Piacenza",/bonarda/,"dolc"],
["S","la","Brachetto","Acqui",/brachetto/,"lamb"],
["S","la","Vernaccia nera","Serrapetrona",/serrapetrona/,"lamb"]];
V.forEach(function(v,i){FAM["v"+i]=v[4];COL["v"+i]=COL[v[5]]});
return {V:V,L:L,FAM:FAM,COL:COL}})();
