/* Il libretto della dieta (29/12/2026 10:38, Stefano: «un libretto della dieta con l'intelligenza artificiale sulla scorta del libretto
   delle ricette… con i giorni, con le avvertenze, con un po' di approfondimento»). Come quello delle ricette (libretto.js, da cui prende
   caratteri, foto e disegni) si compone nel telefono al tocco: niente PDF salvati sul sito. Testi in dieta_testi.js.
   29/12/2026 mezzogiorno (Stefano: «140 pagine non ha senso… al massimo 10, 15… deve essere leggibile»): MAI più di 15 pagine (MAXP). Un giorno
   per pagina coi valori, una tabella della settimana, la spesa in due pagine; le ricette non si ricopiano, si aprono toccando il piatto.
   crea(D, X): D = il menu della scheda Dieta (pasti.js, datiLibretto), X = le funzioni della guida (libretto_ui.js).
   Prova: strumenti/prove_dishes_libretto_dieta.py */
var LIBRETTO_DIETA=(function(){
/* 29/12/2026 20:24 (Stefano: «più elegante, un pelo meno compresso»): stessa carta, stessi caratteri e stesso formato del libretto del menu */
/* 2/1/2027 15:20 (Stefano: «un po' più elegante, un po' più bello, un po' più arioso»): pagina alta come un telefono, le foto dei piatti e non più
   quelle dell'ingrediente crudo, una copertina chiara come la guida, i valori del giorno in una fascia sola senza barre, niente righe fra i piatti */
var W=132,H=236,M=14,L=W-2*M,GIU=219,GRI=[227,216,200],TC=[142,60,32],ORO=[158,112,40],BR=[45,32,26],CR=[253,250,245],RQ=[248,236,226],LN=[228,214,198],AR=[217,142,95],GR=[94,74,60],VE=[47,125,74],AM=[160,92,16];
var GC=[0,1,2,3,4,5,6].map(function(){return TC});
var MAXP=15;
var IT={g7:"La dieta di sette giorni",g1:"La dieta di un giorno",gg:["Lunedì","Martedì","Mercoledì","Giovedì","Venerdì","Sabato","Domenica"],gc:["Lun","Mar","Mer","Gio","Ven","Sab","Dom"],oggi:"La giornata",ie:"Indietro",av:"Avanti",cop:"Copertina",di:" di ",giorno:"Giorno ",sett:"Settimana",vaiS:"Vai alla settimana",vaiG:"Vai alla giornata",
 pasti:{colazione:"Colazione",pranzo:"Pranzo",merenda:"Merenda",cena:"Cena"},kg:"kcal al giorno",giorni:"giorni",giornoU:"giorno",piatti:"piatti",sguardo:"La settimana",tab:"I valori, giorno per giorno",leg:"In arancio i valori fuori dall'obiettivo di oltre il 10%. Tocca un giorno per aprirlo.",linea:"La linea è l'obiettivo: ",
 tavola:"In tavola: {v} piatti con molta verdura, {l} con i legumi, {p} con il pesce, {c} con la carne; circa {u} uova a testa. Indicazioni italiane: legumi 3-4 volte a settimana o più, pesce 2-3, uova 2-4.",parz:"I pasti scelti coprono il {p}% della giornata: anche gli obiettivi sono ridotti a quella parte.",
 alm:"almeno ",mass:"al massimo ",circa:"circa ",sotto:"sotto",sopra:"sopra",val:"I valori del giorno",sera:"Da preparare prima",oltre:"Oltre il limite",manca:"Manca",ol:"{n}, soprattutto per {p}",aiuta:"{n}. Aiutano: ",spesa:"La spesa",spesa1:"Per {n}. Sale e acqua esclusi. Di dolci e pani si fa almeno mezza ricetta.",pers:" persone",perso:" persona",qb:"q.b.",tocca:"Tocca un piatto per aprire la ricetta.",fonti:"Fonti",foto:"Foto dei piatti, alcune di piatti simili",
 cat:{verdure:"Verdura",selvatiche:"Erbe di campo",funghi:"Funghi e tartufi",frutta:"Frutta",legumi:"Legumi",cereali:"Pane, pasta, farine",carne:"Carne e salumi",pesce:"Pesce",mare:"Molluschi e crostacei",lago:"Pesce di lago e fiume",formaggi:"Latte, formaggi, uova",secca:"Frutta secca e semi",erbe:"Erbe e spezie",dispensa:"Dispensa",dolci:"Zucchero e dolci",vino:"Vino, caffè, liquori",altro:"Altro"},
 diete:{tutto:"","Senza carne":"senza carne",Vegetariano:"vegetariana",Vegano:"vegana"},stp:"I valori sono stime. Non è un consiglio medico."};
var EN={g7:"The seven-day diet",g1:"The one-day diet",gg:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],gc:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],oggi:"The day",ie:"Back",av:"Next",cop:"Cover",di:" of ",giorno:"Day ",sett:"Week",vaiS:"Go to the week",vaiG:"Go to the day",
 pasti:{colazione:"Breakfast",pranzo:"Lunch",merenda:"Snack",cena:"Dinner"},kg:"kcal a day",giorni:"days",giornoU:"day",piatti:"dishes",sguardo:"The week",tab:"The values, day by day",leg:"In orange the values more than 10% off the target. Tap a day to open it.",linea:"The line is the target: ",
 tavola:"On the table: {v} dishes with plenty of vegetables, {l} with pulses, {p} with fish, {c} with meat; about {u} eggs each. Italian guidance: pulses 3-4 times a week or more, fish 2-3, eggs 2-4.",parz:"The meals you chose cover {p}% of the day: the targets are reduced to that part too.",
 alm:"at least ",mass:"at most ",circa:"about ",sotto:"low",sopra:"high",val:"The values of the day",sera:"To prepare ahead",oltre:"Over the limit",manca:"Missing",ol:"{n}, mostly from {p}",aiuta:"{n}. These help: ",spesa:"Shopping list",spesa1:"For {n}. Salt and water left out. For cakes and breads, at least half the recipe.",pers:" people",perso:" person",qb:"to taste",tocca:"Tap a dish to open the recipe.",fonti:"Sources",foto:"Photos of the dishes, some of similar dishes",
 cat:{verdure:"Vegetables",selvatiche:"Wild greens",funghi:"Mushrooms, truffles",frutta:"Fruit",legumi:"Pulses",cereali:"Bread, pasta, flour",carne:"Meat, cured meat",pesce:"Fish",mare:"Shellfish",lago:"Freshwater fish",formaggi:"Milk, cheese, eggs",secca:"Nuts and seeds",erbe:"Herbs and spices",dispensa:"Larder",dolci:"Sugar and sweets",vino:"Wine, coffee, spirits",altro:"Other"},
 diete:{tutto:"","Senza carne":"meat-free",Vegetariano:"vegetarian",Vegano:"vegan"},stp:"The values are estimates. This is not medical advice."};
var ORD=["verdure","selvatiche","funghi","frutta","legumi","cereali","carne","pesce","mare","lago","formaggi","secca","erbe","dispensa","dolci","vino","altro"],ORDV=["pr","fi","fe","ca","kp","mg","vc","fo","b12","vd","na","sa"];
var FR={"1/2":.5,"1/3":1/3,"2/3":2/3,"1/4":.25,"3/4":.75,"½":.5,"¼":.25,"¾":.75};
function num(s){s=String(s).trim();var m=/^(?:(\d+)\s*(?=[\s½¼¾]))?\s*(\d\/\d|[½¼¾])$/.exec(s);if(m)return (m[1]?+m[1]:0)+(FR[m[2]]||0);return parseFloat(s.replace(",","."))}
/* una dose in grammi o millilitri; se è fra parentesi vale quella; «l'uno» si moltiplica */
function misura(t){t=String(t||"").toLowerCase();var R=/((?:\d+\s+)?\d\/\d|(?:\d+\s*)?[½¼¾]|\d+(?:[.,]\d+)?)(?:\s*-\s*(\d+(?:[.,]\d+)?))?\s*(?:di\s+)?(kg|g|grammi|hg|etti|etto|l|litri|litro|dl|cl|ml)\b(?!['’])/,m=R.exec(t);if(!m)return null;
 var n=num(m[2]||m[1]),u=m[3],k={kg:1000,hg:100,etti:100,etto:100,l:1000,litri:1000,litro:1000,dl:100,cl:10}[u]||1,v=n*k;
 if(/l['’]un[oa]|ciascun|cadaun/.test(t)){var c=/^\s*(\d+)/.exec(t);if(c)v*=+c[1]}return {v:v,u:/^(l|litr|dl|cl|ml)/.test(u)?"ml":"g"}}
function pezzi(t){var m=/^\s*((?:\d+\s+)?\d\/\d|[½¼¾]|\d+(?:[.,]\d+)?)(?:\s*-\s*(\d+))?\s*(?:grand\w+|medi\w*|piccol\w+|inter\w+)?\s*$/i.exec(String(t||""));return m?(m[2]?+m[2]:num(m[1])):null}
function bella(v,u,en){v=v<20?Math.ceil(v):v<200?Math.ceil(v/5)*5:Math.ceil(v/10)*10;return v>=1000?(Math.ceil(v/50)/20).toFixed(2).replace(/\.?0+$/,"").replace(".",en?".":",")+(u==="g"?" kg":" l"):v+" "+u}
var INTERE=/^(Dolce|Pane e lievitati)$/;
/* dolci e pani: almeno mezza ricetta (uno stampo per una porzione non si fa) */
function fattore(r,n){var p=r.porzioni||4;return INTERE.test(r.portata)?Math.max(.5,n/p):n/p}
/* le misure piccole si sommano per nome: 1/2 spicchio e 1 spicchio fanno 2 spicchi */
var UN=[[/^cucchiain/,"cucchiaino","cucchiaini","teaspoon","teaspoons",5],[/^cucchia/,"cucchiaio","cucchiai","tablespoon","tablespoons",15],[/^pizzic/,"pizzico","pizzichi","pinch","pinches"],[/^spicch/,"spicchio","spicchi","clove","cloves"],[/^fogli/,"foglia","foglie","leaf","leaves"],[/^ramett/,"rametto","rametti","sprig","sprigs"],[/^mazzett/,"mazzetto","mazzetti","small bunch","small bunches"],[/^mazz/,"mazzo","mazzi","bunch","bunches"],[/^ciuff/,"ciuffo","ciuffi","tuft","tufts"],[/^cost[ae]/,"costa","coste","stick","sticks"],[/^gambi/,"gambo","gambi","stalk","stalks"],[/^gocc/,"goccia","gocce","drop","drops"],[/^fett/,"fetta","fette","slice","slices"],[/^bicchierin/,"bicchierino","bicchierini","small glass","small glasses"],[/^bicchier/,"bicchiere","bicchieri","glass","glasses"],[/^manciat/,"manciata","manciate","handful","handfuls"],[/^bustin/,"bustina","bustine","sachet","sachets"]];
function unita(t){var m=/^\s*((?:\d+\s+)?\d\/\d|(?:\d+\s*)?[½¼¾]|\d+(?:[.,]\d+)?)(?:\s*-\s*(\d+(?:[.,]\d+)?))?\s*(?:grand\w+|piccol\w+|buon\w*)?\s*([a-zà-ù]+)/i.exec(t);if(!m)return null;for(var i=0;i<UN.length;i++)if(UN[i][0].test(m[3].toLowerCase()))return {i:i,v:num(m[2]||m[1])};return null}
/* la lista della spesa: ogni ingrediente una volta sola, le dosi sommate quando si possono sommare */
function spesa(R,X,D,en){var Z={};R.forEach(function(r){var f=fattore(r,D.n),tu=0,al=0;(r.ingredienti||[]).forEach(function(i){var no=String(i.nome),nt=/tuorl|rossi? d/i.test(no),na=/album|chiar[ae] d/i.test(no),pz=nt||na?pezzi(i.quantita):null;if(pz!=null){if(nt)tu+=pz;else al+=pz;return}if(/\bdi cottura\b/i.test(no))return;var pe=/\(\s*(?:circa|ca\.?)\s+([\d.,]+)\s*(k?g)\s*\)/i.exec(no);X.canon(i.nome).slice(0,1).forEach(function(c){
   if(!c||X.salta(c))return;var z=Z[c]||(Z[c]={n:c,g:0,ml:0,p:0,a:[],qb:0,u:{}}),t=String(i.quantita||""),m=misura(t),p=m?null:pezzi(t),w=m||p!=null?null:unita(t);if(!m&&p==null&&!w){var nn=/^\s*([\d.,\/½¼¾]+)\s+(\S{3})/.exec(t);if(nn&&nn[2].toLowerCase()===c.slice(0,3).toLowerCase())p=num(nn[1])}
   if(m)z[m.u]+=m.v*f;else if(p!=null&&pe)z.g+=num(pe[1])*(pe[2].length>1?1000:1)*f;else if(p!=null)z.p+=p*f;else if(w)z.u[w.i]=(z.u[w.i]||0)+w.v*f;else if(!t||/^q\.?\s?b/i.test(t))z.qb=1;else{var s=X.tr(X.scala(t,f));if(z.a.indexOf(s)<0)z.a.push(s)}})});if(tu||al){var uv=Z.uova||(Z.uova={n:"uova",c:"formaggi",g:0,ml:0,p:0,a:[],qb:0,u:{}});uv.p+=Math.max(tu,al)*f}});
 var C={};Object.keys(Z).forEach(function(k){var z=Z[k],l=[];if(/^(olio|aceto|vino|latte|panna|brodo)/i.test(k)){z.ml+=z.g;z.g=0;[0,1].forEach(function(i){z.ml+=(z.u[i]||0)*UN[i][5];delete z.u[i]});UN.forEach(function(x,i){if(x[1]==="bicchiere"&&z.u[i]){z.ml+=z.u[i]*150;delete z.u[i]}})}
   if(k==="aglio"&&z.u[3]){z.u[3]+=z.p;z.p=0}
   if(/^uov[ao]$/i.test(k)&&z.g){z.p+=z.g/55;z.g=0}if(z.g||z.ml){delete z.u[0];delete z.u[1];delete z.u[2]}
   if(z.u[0]&&z.u[1]){z.u[1]+=z.u[0]/3;delete z.u[0]}if(z.g)l.push(bella(z.g,"g",en));if(z.ml)l.push(bella(z.ml,"ml",en));if(z.p)l.push(String(Math.ceil(z.p-.01)));Object.keys(z.u).forEach(function(i){var v=Math.ceil(z.u[i]-.01)||1;l.push(v+" "+UN[i][(en?3:1)+(v>1?1:0)])});if(!l.length)l=z.a.slice(0,1);z.d=l.slice(0,2).join(" + ");var c=k==="uova"?"formaggi":X.cat(k);(C[c]||(C[c]=[])).push(z)});
 return ORD.filter(function(c){return C[c]}).map(function(c){return [c,C[c].sort(function(a,b){return a.n.localeCompare(b.n)})]})}
/* i grammi a porzione di una famiglia di ingredienti in una ricetta */
function grammi(r,X,cc){var g=0;(r.ingredienti||[]).forEach(function(i){var c=X.canon(i.nome)[0];if(!c||cc.indexOf(X.cat(c))<0)return;var m=misura(i.quantita);if(m&&m.u==="g")g+=m.v});return g/(r.porzioni||4)}
function legumi(r,X){var ok=false;(r.ingredienti||[]).forEach(function(i){var c=X.canon(i.nome)[0];if(!c||X.cat(c)!=="legumi")return;var m=misura(i.quantita);if(m&&m.u==="g"&&m.v/(r.porzioni||4)>=(/secch|farina/i.test(i.nome)?30:/fresc|scatol|lessat|cott|sgranat|pisell|\bfave\b/i.test(i.nome)?60:30))ok=true});return ok}
/* ammolli e riposi lunghi (da 6 ore in su): la frase del procedimento che li dice */
function lunghi(r){var o=[];(r.procedimento||[]).forEach(function(p){String(p).split(/(?<=[.;])\s+/).forEach(function(s){if(o.length>1)return;var h=0;s.replace(/(\d+)(?:\s*-\s*(\d+))?\s*ore\b/g,function(_,a,b){h=Math.max(h,+(b||a))});
   if(/conserv|si tien|si mangi|dura /i.test(s))return;if(h>=6||/la sera prima|sera precedente|il giorno prima|tutta la notte|una notte|per la notte/i.test(s))o.push(s)})});return o.slice(0,1)}
function crea(D,X){
 var en=!!X.en,T=en?EN:IT,TX=DIETA_TESTI[en?"en":"it"],q=LIBRETTO.q,tr=function(x){return x?X.tr(q(x)):""},NG=D.giorni.length,sette=NG>1,loc=en?"en-GB":"it-IT";
 var ids=[],per={};D.giorni.forEach(function(g){g.piatti.forEach(function(p){if(p.r&&!per[p.r.id]){per[p.r.id]=1;ids.push(p.r)}})});
 var minu=function(x){return x.charAt(0).toLowerCase()+x.slice(1)},nomeV=function(k){return k==="kcal"?TX.kcal:TX.voci[k][0]},R=function(t,o){return t.replace(/\{(\w)\}/g,function(_,k){return o[k]})};
 var f0=function(x){return Math.round(x).toLocaleString(loc)},f1=function(v){return v<10&&v!==Math.round(v)?(Math.round(v*10)/10).toLocaleString(loc):f0(v)},uni=function(k,v){return f1(v)+(k==="sa"?"%":" "+(k==="kcal"?"kcal":D.OB[k][4]))},gn=function(i){return sette?T.gg[D.giorni[i].i]:T.oggi};
 var b=D.b,LIM=["na","sa"].filter(function(k){return D.ob.indexOf(k)<0}),KK=D.ob.concat(LIM),okv=function(k,v){return k==="kcal"?Math.abs(v-b.kcal)/b.kcal<=.1:D.OB[k][3]>0?v>=b[k]*.9:v<=b[k]*1.1};
 var lav=["mg","mo","mb","mi"].map(function(n){return LIBRETTO.carattere(X.base,n)}),cop,tondi={},princ={},piatti={};
 /* la foto del piatto (o di un piatto simile, come nella guida); se non c'è, l'ingrediente principale */
 ids.forEach(function(r){var P=X.piatto&&X.piatto(r),n=P?P.k:(X.ingr(r)||[]).filter(function(x){return X.foto(x)})[0];princ[r.id]=n;if(P)piatti[n]=P;if(n&&!(n in tondi)){tondi[n]=null;lav.push(LIBRETTO.tondo(P?{foto:function(){return {u:P.u}}}:X,n,CR).then(function(x){tondi[n]=x}))}});
 var bel=ids.filter(function(r){return X.piatto&&X.piatto(r)}),sua=bel.filter(function(r){return X.piatto(r).suo&&/Primo|Secondo|Piatto/.test(r.portata)})[0]||bel.filter(function(r){return X.piatto(r).suo})[0]||bel[0];
 if(sua)lav.push(LIBRETTO.tondo({foto:function(){return {u:X.piatto(sua).g}}},"cop",CR,640).then(function(x){cop=x}));
 return Promise.all(lav).then(function(F){
  var J=window.jspdf.jsPDF,d=new J({unit:"mm",format:[W,H],compress:true,putOnlyUsedFonts:true});["g","o","b","i"].forEach(function(n,i){d.addFileToVFS(n+".ttf",F[i]);d.addFont(n+".ttf",n,"normal")});
  var tit=sette?T.g7:T.g1;d.setProperties({title:tit+" - Ach's Dishes",subject:T.stp,author:"Ach's Dishes",creator:"achdishes.com"});try{d.setLanguage(en?"en-GB":"it")}catch(e){/* muto: la lingua del PDF è un di più */}
  var y=0,voci=[],pagG=[],rinvii=[],pS=0;
  function col(c){d.setTextColor(c[0],c[1],c[2])}function pie(c){d.setFillColor(c[0],c[1],c[2])}function trat(c,w){d.setDrawColor(c[0],c[1],c[2]);d.setLineWidth(w||.25)}function fnt(f,s){d.setFont(f,"normal");d.setFontSize(s*(f==="g"?1.1:1.12))}
  function fregio(yy,c,l){l=l||16;trat(c,.3);d.line(W/2-l,yy,W/2-2.6,yy);d.line(W/2+2.6,yy,W/2+l,yy);pie(c);d.triangle(W/2-1.3,yy,W/2,yy-1.3,W/2+1.3,yy,"F");d.triangle(W/2-1.3,yy,W/2,yy+1.3,W/2+1.3,yy,"F")}
  function centro(t,f,s,c,w){var l=righe(t,f,s,w);col(c);l.forEach(function(z,i){d.text(z,W/2,y+s*.335+i*alt(s,1.2),{align:"center"})});y+=l.length*alt(s,1.2)}
  function righe(t,f,s,w){fnt(f,s);return d.splitTextToSize(t,w||L)}function alt(s,k){return s*.3528*(k||1.36)}function pag(){return d.getNumberOfPages()}
  function tonda(im,cx,cy,dd,k,e){e=e||.7;if(im)d.addImage(im,"JPEG",cx-dd/2,cy-dd/2,dd,dd,k);else{pie(RQ);d.circle(cx,cy,dd/2,"F")}trat([255,255,255],e);d.circle(cx,cy,dd/2+e/2-.15,"S");trat(GRI,.25);d.circle(cx,cy,dd/2+e-.1,"S")}
  /* un difetto di impaginazione: la prova lo conta e dice in che pagina sta */
  function fuori(){d.fuori=(d.fuori?d.fuori+", ":"")+"p."+pag()}
  function scrivi(t,x,f,s,c,w,k){var l=righe(t,f,s,w),a=alt(s,k);col(c);l.forEach(function(z,i){d.text(z,x,y+s*.3528*.95+i*a)});y+=l.length*a;if(y>GIU+.6)fuori()}
  function nuova(t,c,s){d.addPage([W,H]);pie(CR);d.rect(0,0,W,H,"F");y=22;if(t){voci.push([t,pag()]);centro(t,"g",s||28,c||TC,L);y+=2.4;fregio(y,ORO,12);y+=8}}
  /* voci [titolo, testo] su una pagina sola: il carattere scende (mai sotto 10) finché ci stanno */
  function tutte(vv,smax,fine){var s=smax,h=function(z){return vv.reduce(function(a,v){return a+alt(z+1.5)+righe(v[1],"o",z).length*alt(z)+gp},0)},gp=2.6;while(s>10&&y+h(s)>fine)s-=.25;while(gp>1&&y+h(s)>fine)gp-=.2;vv.forEach(function(v){scrivi(v[0],M,"i",s+1.5,ORO);scrivi(v[1],M,"o",s,BR);y+=gp});return s}
  /* copertina */
  pie(CR);d.rect(0,0,W,H,"F");trat(ORO,.25);d.rect(7,7,W-14,H-14);
  /* 2/1/2027 sera: la foto grande in copertina non va (Stefano): un tondo piccolo, lo spazio resta bianco */
  y=30;centro("Ach's Dishes","i",16,ORO);if(cop)tonda(cop,W/2,70,34,"cop",1.5);y=cop?101:84;
  centro(tit,"g",35,TC,L-6);y+=3.5;fregio(y,ORO,18);y+=6;var ob=[T.diete[D.dieta]||"",D.ob.map(function(k){return minu(nomeV(k)).replace(/ (\w+)$/,"\u00a0$1")}).join(", ")].filter(Boolean).join(" · ");if(ob)centro(ob.charAt(0).toUpperCase()+ob.slice(1),"i",D.ob.length>7?12:14,BR,L-10);
  [[String(NG),sette?T.giorni:T.giornoU],[f0(D.kcal),T.kg],[String(ids.length),T.piatti]].forEach(function(x,i){var cx=M+4+(L-8)*(i+.5)/3;col(TC);fnt("g",21);d.text(x[0],cx,191,{align:"center"});col(GR);fnt("i",11.5);d.text(x[1],cx,197.2,{align:"center"});if(i){trat(GRI,.3);d.line(M+4+(L-8)*i/3,184,M+4+(L-8)*i/3,198)}});
  pie(TC);d.roundedRect(W/2-31,205,62,11.5,5.75,5.75,"F");col([255,255,255]);fnt("i",14);d.text(sette?T.vaiS:T.vaiG,W/2,212.4,{align:"center"});y=219.6;centro(T.stp,"o",9.5,GR,L);
  /* avvertenze: una pagina */
  nuova(TX.prima);tutte(TX.avv.concat(D.dieta==="Vegano"?[TX.vegano]:[],D.ob.indexOf("kp")>=0?[TX.potassio]:[],[TX.manca]),12.5,GIU-2);
  /* la settimana: calorie e tabella */
  if(sette){nuova(T.sguardo);pS=pag();var righeT=["kcal"].concat(KK),nr=righeT.length,piccola=nr>10,hb=piccola?20:32,mx=Math.max.apply(null,D.giorni.map(function(g){return g.t.kcal}).concat(b.kcal))*1.05,x0=M+31,cw=(L-31)/NG,y0=y;
   D.giorni.forEach(function(g,i){var h=hb*g.t.kcal/mx;pie([226,190,156]);d.roundedRect(x0+i*cw+cw/2-2.1,y0+hb-h,4.2,h,1.4,1.4,"F")});trat(TC,.25);d.setLineDashPattern([.8,1.1],0);d.line(x0,y0+hb-hb*b.kcal/mx,M+L,y0+hb-hb*b.kcal/mx);d.setLineDashPattern([],0);
   var ys=y;y=y0+hb/2-8;scrivi(T.linea+f0(b.kcal)+" kcal",M,"o",11,GR,28);y=ys+hb+1.5;var hr=Math.min(13.5,(GIU-41-y)/nr),yT=y;
   D.giorni.forEach(function(g,i){fnt("b",11);col(GC[g.i%7]);d.text(T.gc[g.i],x0+i*cw+cw/2,y+4,{align:"center"})});y+=6.5;
   righeT.forEach(function(k){trat(LN,.3);d.line(M,y,M+L,y);fnt("b",10.5);col(BR);d.text(nomeV(k),M,y+hr*.42);fnt("o",9);col(GR);d.text((k==="kcal"?T.circa:D.OB[k][3]>0?T.alm:T.mass)+uni(k,b[k]),M,y+hr*.84);
    D.giorni.forEach(function(g,i){var v=g.t[k],ok=okv(k,v),tx=f1(v)+(k==="sa"?"%":"");if(!ok){pie([252,241,226]);d.roundedRect(x0+i*cw+.6,y+1.4,cw-1.2,hr-2.8,2,2,"F")}var z=11;fnt(ok?"o":"b",z);while(d.getTextWidth(tx)>cw-1.4&&z>8.5)fnt(ok?"o":"b",z-=.25);col(ok?BR:AM);d.text(tx,x0+i*cw+cw/2,y+hr/2+1.4,{align:"center"})});y+=hr});
   D.giorni.forEach(function(g,i){rinvii.push([pS,x0+i*cw,y0,cw,y-y0,i])});trat(LN,.3);d.line(M,y,M+L,y);y+=2;
   var n={v:0,l:0,p:0,c:0,u:0};D.giorni.forEach(function(g){g.piatti.forEach(function(p){if(!p.r)return;n.u+=p.uo||0;if(legumi(p.r,X))n.l++;if(grammi(p.r,X,["pesce","mare","lago"])>=40)n.p++;if(grammi(p.r,X,["carne"])>=40)n.c++;if(grammi(p.r,X,["verdure","selvatiche","funghi"])>=80)n.v++})});
   n.u=(Math.round(n.u*2)/2).toLocaleString(loc);scrivi(T.leg,M,"o",10.5,GR);y+=1;scrivi(b.q<.99?R(T.parz,{p:Math.round(b.q*100)}):R(T.tavola,n),M,"o",10.5,BR)}
  /* un giorno per pagina: piatti, valori, note */
  D.giorni.forEach(function(g,i){var c=GC[g.i%7],nm=gn(i);nuova();voci.push([nm,pag()]);pagG[i]=pag();y=21;centro(nm,"g",31,c,L);y+=.6;centro((sette?T.giorno+(i+1)+T.di+NG+" · ":"")+f0(g.t.kcal)+" kcal","i",13,ORO);y+=5.5;
   var top=function(k){var m=null;g.piatti.forEach(function(p){if(p.r&&(!m||p.v[k]>m.v[k]))m=p});return m?m.r.nome:""},note=[],an=[];
   g.piatti.forEach(function(p){if(p.r)lunghi(p.r).forEach(function(s){s=minu(tr(s)).replace(/[;,.]\s*$/,"");if(s.length>130)s=s.slice(0,s.lastIndexOf(" ",125)).replace(/[,;:]$/,"")+"…";an.push(p.r.nome+", "+s)})});if(an.length)note.push([T.sera,an.slice(0,3).join("; ")+"."]);
   var su=KK.filter(function(k){return D.OB[k][3]<0&&!okv(k,g.t[k])}),giu=KK.filter(function(k){return D.OB[k][3]>0&&!okv(k,g.t[k])});
   if(su.length)note.push([T.oltre,su.map(function(k,j){return R(T.ol,{n:j?minu(nomeV(k)):nomeV(k),p:top(k)})}).join("; ")+"."]);
   if(giu.length)note.push([T.manca,giu.length<3?giu.map(function(k){return R(T.aiuta,{n:nomeV(k)})+minu(TX.voci[k][1])}).join(" "):giu.map(function(k,j){return j?minu(nomeV(k)):nomeV(k)}).join(", ")+"."]);
   var mm=[];g.piatti.forEach(function(p){if(mm.indexOf(p.pasto)<0)mm.push(p.pasto)});var n=g.piatti.length,nc=KK.length>8?4:3,rv=Math.ceil(KK.length/nc),hv=rv*11.4+5,ns=11,hn=function(){return note.length?note.reduce(function(a,v){return a+righe(v[0]+": "+v[1],"o",ns,L-9).length*alt(ns,1.3)+1.6},0)+6:0};
   var hr=function(){return (GIU-1-y-mm.length*8-(mm.length-1)*3.4-hv-hn()-5)/n};while(ns>10&&hr()<14)ns-=.25;while(hr()<12&&note.length)note.pop();var rh=Math.min(21,hr()),piu=Math.min(5,Math.max(0,(hr()-21)*n/(mm.length+1))),ul="";
   g.piatti.forEach(function(p){if(p.pasto!==ul){if(ul)y+=3.4+piu;ul=p.pasto;fnt("i",14);col(ORO);d.text(T.pasti[p.pasto],M,y+4.8);var wl=d.getTextWidth(T.pasti[p.pasto]);trat(GRI,.25);d.line(M+wl+3.5,y+3.5,M+L,y+3.5);y+=8}
    var r=p.r;if(!r){y+=rh;return}var im=tondi[princ[r.id]],dd=Math.min(17,rh-2.6);tonda(im,M+dd/2+.8,y+rh/2,dd,"d"+princ[r.id]);
    var xx=M+dd+6,w=L-dd-6-5,z=15;while(z>11.5&&righe(r.nome,"g",z,w).length>1)z-=.5;if(righe(r.nome,"g",z,w).length>1){z=13;while(z>8&&(righe(r.nome,"g",z,w).length>2||2*alt(z,1.08)+4.8>rh-.4))z-=.25}var ln=righe(r.nome,"g",z,w);if(ln.length>2)fuori();
    var ht=ln.length*alt(z,1.12)+4.8,yy=y+(rh-ht)/2;fnt("g",z);col(BR);ln.forEach(function(t,j){d.text(t,xx,yy+z*.33+j*alt(z,1.12))});fnt("o",10.5);col(GR);d.text(righe([f0(p.k)+" kcal",f0(p.pr)+" g "+minu(nomeV("pr")),p.reg].join(" · "),"o",10.5,w)[0],xx,yy+ht-.6);
    fnt("o",14);col([205,176,140]);d.text("›",M+L,y+rh/2+1.6,{align:"right"});d.link(M,y,L,rh,{url:X.url(r)});y+=rh});
   /* i valori: un nome piccolo e un numero, in una fascia fra due fili; fuori dall'obiettivo è in arancio e lo dice anche a parole */
   y+=3.5+piu;trat(GRI,.25);d.line(M,y,M+L,y);var wc=L/nc;KK.forEach(function(k,j){var cx=M+(j%nc+.5)*wc,yk=y+2.4+Math.floor(j/nc)*11.4,v=g.t[k],ok=okv(k,v),tv=uni(k,v)+(ok?"":" "+(v<b[k]?T.sotto:T.sopra)),zv=10,zn=12;fnt("i",zv);while(d.getTextWidth(nomeV(k))>wc-2)fnt("i",zv-=.25);col(GR);d.text(nomeV(k),cx,yk+3.4,{align:"center"});fnt("b",zn);while(d.getTextWidth(tv)>wc-2)fnt("b",zn-=.25);col(ok?BR:AM);d.text(tv,cx,yk+8.4,{align:"center"})});y+=rv*11.4+2.5;d.line(M,y,M+L,y);y+=2.5;
   if(note.length){var hN=hn();pie([250,243,234]);d.roundedRect(M,y,L,hN-2,2.6,2.6,"F");y+=2.6}
   note.forEach(function(v){var l=righe(v[0]+": "+v[1],"o",ns,L-9),a=alt(ns,1.3);l.forEach(function(t,j){fnt("o",ns);col(BR);if(!j){fnt("i",ns);col(c);d.text(v[0]+":",M+4.5,y+ns*.335);var w0=d.getTextWidth(v[0]+":  ");fnt("o",ns);col(BR);d.text(t.slice(v[0].length+2),M+4.5+w0,y+ns*.335)}else d.text(t,M+4.5,y+ns*.335+j*a)});y+=l.length*a+1.6});if(y>GIU+.6)fuori()});
  var vk=TX.basi.concat(KK.map(function(k){var v=TX.voci[k];return [v[0]+": "+(D.OB[k][3]>0?T.alm:T.mass)+uni(k,k==="sa"?10:D.OB[k][2]*(k==="pr"||k==="fi"?D.kcal/2000:1))+(en?" a day":" al giorno"),v[2]]}));
  var hh=function(l,z){return l.reduce(function(a,v){return a+alt(z+.5)+righe(v[1],"o",z).length*alt(z)+2.6},0)};
  var capN=hh(vk,11)<=GIU-2-37?1:2,spMax=MAXP-pag()-capN-1;
  /* la spesa: due colonne; due pagine, o una terza solo se il carattere scenderebbe troppo e il libretto resta entro MAXP */
  var np1=D.n+(D.n===1?T.perso:T.pers),Lsp=spesa(ids,X,D,en),cwS=(L-6)/2,vs=[];Lsp.forEach(function(c){vs.push([T.cat[c[0]]||c[0]]);if(c[0]==="erbe"){vs.push([c[1].map(function(z,j){var t=tr(z.n);return j?t:t.charAt(0).toUpperCase()+t.slice(1)}).join(", ")+".",null]);return}c[1].forEach(function(z){var t=tr(z.n);vs.push([t.charAt(0).toUpperCase()+t.slice(1),z.d||T.qb])})});
  function impagina(s,fai){var a=alt(s,1.18),cl=0,pg=1,sopra=y,yy=y;vs.forEach(function(v,i){var tito=v.length<2,wd=0,ln,da=[];if(tito)ln=righe(v[0],"i",s+1.5,cwS);else if(v[1]===null)ln=righe(v[0],"o",s,cwS);else{fnt("o",s);var pl=Math.max.apply(null,v[0].split(" ").map(function(t){return d.getTextWidth(t)}));da=righe(v[1],"o",s,Math.max.apply(null,(fnt("o",s),v[1].split(" ").map(function(t){return d.getTextWidth(t)+.3})).concat(cwS*.25,Math.min(cwS*.5,cwS-6.7-pl))));da.forEach(function(t){wd=Math.max(wd,d.getTextWidth(t))});ln=righe(v[0],"o",s,cwS-5-wd-1.5)}
    var h=tito?alt(s+1,1.18)+3.6:Math.max(ln.length,da.length)*a+1.1;if(tito&&vs[i+1]&&vs[i+1][1]===null){var hs=righe(vs[i+1][0],"o",s,cwS).length*a;if(yy+h+hs>GIU-2)yy=GIU}if(yy+h+(tito?a*2+2.2:0)>GIU-2){cl++;if(cl>1){cl=0;pg++;if(fai){nuova(T.spesa+" ("+pg+")");sopra=y}}yy=sopra;}
    if(fai){var x=M+cl*(cwS+6);if(tito){var zt=s+1.5;fnt("i",zt);while(d.getTextWidth(v[0])>cwS)fnt("i",zt-=.25);col(TC);d.text(v[0],x,yy+s*.335+2.2)}else if(v[1]===null){fnt("o",s);col(BR);ln.forEach(function(t,j){d.text(t,x,yy+s*.335+.3+j*a)})}else{trat([205,176,140],.3);pie([255,255,255]);d.circle(x+1.5,yy+2.3,1.45,"FD");fnt("o",s);col(BR);ln.forEach(function(t,j){d.text(t,x+4.6,yy+s*.335+.3+j*a)});fnt("o",s);col(GR);da.forEach(function(t,j){d.text(t,x+cwS,yy+s*.335+.3+j*a,{align:"right"})})}}yy+=h});return pg}
  nuova(T.spesa);scrivi(R(T.spesa1,{n:np1}),M,"o",11,GR);y+=1.5;var ss=12,sp=2;while(ss>11&&impagina(ss)>sp)ss-=.25;if(impagina(ss)>sp&&spMax>2){sp=3;ss=12;while(ss>11&&impagina(ss)>sp)ss-=.25}while(ss>9&&impagina(ss)>sp)ss-=.25;if(impagina(ss)>sp)fuori();impagina(ss,true);
  /* per capire meglio: solo gli obiettivi scelti, più sale e grassi saturi */
  nuova(TX.cap);if(capN===1)tutte(vk,12.5,GIU-2);else{var m=1;while(m<vk.length&&hh(vk.slice(0,m+1),11.5)<=GIU-2-y)m++;tutte(vk.slice(0,m),11.5,GIU-2);nuova(TX.cap+" (2)");tutte(vk.slice(m),12.5,GIU-2)}
  /* fonti */
  nuova(T.fonti);scrivi(TX.ai,M,"o",11.5,BR);y+=3;DIETA_TESTI.FONTI.forEach(function(f){var y1=y;scrivi(f[0],M,"o",10.5,TC);d.link(M,y1,L,y-y1,{url:f[1]});y+=1.1});y+=1;scrivi(TX.valori,M,"o",11,GR);y+=2.5;
  var cr={};Object.keys(tondi).forEach(function(n){var c=tondi[n]&&(piatti[n]?piatti[n].cr():X.crediti(n));if(c&&c.a)cr[q(c.a)+" ("+q(c.l)+")"]=1});var kc=Object.keys(cr);if(kc.length){scrivi(T.foto,M,"b",10,TC);var tc=kc.join(", ")+". Wikimedia Commons, iNaturalist.",z=9.5;while(z>6&&y+righe(tc,"o",z).length*alt(z,1.25)>GIU-1)z-=.25;scrivi(tc,M,"o",z,GR,L,1.25)}
  /* tasti e segnalibri */
  var N=pag(),casa=sette?pS:pagG[0];voci.forEach(function(v){d.outline.add(null,v[0],{pageNumber:v[1]})});rinvii.forEach(function(r){d.setPage(r[0]);d.link(r[1],r[2],r[3],r[4],{pageNumber:pagG[r[5]]})});
  function tasto(x,t,p,al){fnt("i",12.5);col(TC);d.text(t,x,230,{align:al});d.link(x-(al==="right"?L/3:al==="center"?L/6:0),223,L/3,13,{pageNumber:p})}
  for(var n=2;n<=N;n++){d.setPage(n);fnt("i",11);col(GR);d.text("Ach's Dishes",M,11.5);d.text(n+T.di+N,M+L,11.5,{align:"right"});tasto(M,"‹ "+T.ie,n-1,"left");if(n!==casa)tasto(W/2,sette?T.sett:T.oggi,casa,"center");tasto(M+L,n<N?T.av+" ›":T.cop,n<N?n+1:1,"right")}
  d.setPage(1);d.link(M,203,L,16,{pageNumber:casa});if(N>MAXP)fuori();d.conta={giorni:pagG.length,spesa:vs.length-Lsp.length,caratteri:ss};return d})}
return {fattore:fattore,cat:function(c,en){return (en?EN:IT).cat[c]||c},crea:crea,misura:misura,pezzi:pezzi,unita:unita,bella:bella,lunghi:lunghi,spesa:spesa,MAXP:MAXP}})();
