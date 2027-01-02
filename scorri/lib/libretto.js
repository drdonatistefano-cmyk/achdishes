/* Il libretto di Dishes (28/12/2026 15:40, Stefano: «questo PDF tipo Pendolon di Lamon è possibile metterlo di default su tutte le
   ricette, italiano e inglese?… appesantirebbe troppo?»). Il PDF si compone QUI, nel telefono di chi legge, solo quando lo si tocca:
   niente PDF salvati sul sito (sarebbero 7 GB). Pagine da telefono 110 × 220 mm, un passaggio per pagina, indice e tasti da toccare.
   libretto(r, X): r è la ricetta della guida; X porta le funzioni della guida (foto, traduzione, luogo). Restituisce una Promise con
   il documento jsPDF. Se per la ricetta c'è il procedimento approfondito (X.piu), entra nelle pagine da solo.
   Prova: strumenti/prove_dishes_libretto.py */
var LIBRETTO=(function(){
var W=110,H=220,M=8,L=W-2*M,GIU=204,TC=[164,70,43],BR=[51,33,26],CR=[253,250,246],RQ=[248,236,226],LN=[236,223,210],AR=[217,142,95],GR=[94,74,60];
var IT={ind:"Indice",tocca:"Tocca per andare.",ingr:"Ingredienti",dosi:"Dosi per ",pers:" persone",perso:" persona",passo:"Passaggio ",di:" di ",serve:"Ti serve",sapere:"Da sapere",vino:"Nel bicchiere",cons:"Come si conserva",varr:"Varianti",storia:"La storia",fonte:"Fonte della ricetta",scheda:"La scheda nella guida",foto:"Foto degli ingredienti",ff:"Fonti e foto",av:"Avanti",ie:"Indietro",cop:"Copertina",apri:"Apri l'indice",prep:"preparazione",cott:"cottura",per:"persone",min:" min",qb:"q.b.",ok:"È pronto quando",no:"Da evitare",pe:"Perché",co:"Consiglio in più",dis:"I disegni sono illustrazioni dei gesti, non foto della ricetta.",ai:"Le voci «È pronto quando», «Da evitare», «Perché» e «Consiglio in più» sono state scritte con l'aiuto dell'intelligenza artificiale.",seg:"segue"},
 EN={ind:"Contents",tocca:"Tap to go there.",ingr:"Ingredients",dosi:"Quantities for ",pers:" people",perso:" person",passo:"Step ",di:" of ",serve:"You need",sapere:"Good to know",vino:"In the glass",cons:"How to store it",varr:"Variations",storia:"The history",fonte:"Source of the recipe",scheda:"The recipe in the guide",foto:"Ingredient photos",ff:"Sources and photos",av:"Next",ie:"Back",cop:"Cover",apri:"Open the contents",prep:"preparation",cott:"cooking",per:"people",min:" min",qb:"to taste",ok:"It is ready when",no:"Avoid",pe:"Why",co:"Extra tip",dis:"The drawings illustrate the techniques; they are not photos of the recipe.",ai:"The entries “It is ready when”, “Avoid”, “Why” and “Extra tip” were written with the help of artificial intelligence.",seg:"continued"};
var FNT={},DIS={};
function q(x){return String(x==null?"":x).replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}
function piatto(s){return q(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function carattere(base,n){return FNT[n]||(FNT[n]=fetch(base+"lib-"+n+".ttf").then(function(r){if(!r.ok)throw new Error("carattere "+n);return r.arrayBuffer()}).then(function(b){var u=new Uint8Array(b),s="";for(var i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)}).catch(function(e){delete FNT[n];throw e}))}
function immagine(u){return new Promise(function(ok){var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){ok(null)};i.src=u})}
/* un disegno SVG diventa un'immagine sola, riusata se il gesto torna */
function disegno(svg,w,h,k){var id=k+w;if(DIS[id])return DIS[id];return DIS[id]=immagine("data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="'+svg[0]+'">'+svg[1]+"</svg>")).then(function(i){if(!i)return null;var c=document.createElement("canvas");c.width=w;c.height=h;var g=c.getContext("2d");g.fillStyle=svg[2];g.fillRect(0,0,w,h);g.drawImage(i,0,0,w,h);return c.toDataURL("image/jpeg",.86)})}
/* la foto tonda di un ingrediente, tagliata dalla striscia della guida */
function tondo(X,n,fondo,px){var f=X.foto(n),l=px||240;if(!f)return Promise.resolve(null);return Promise.resolve(f.u).then(function(u){return u?immagine(u):null}).then(function(i){if(!i)return null;var w=i.naturalWidth,h=i.naturalHeight,d=Math.min(w,h),c=document.createElement("canvas");c.width=c.height=l;var g=c.getContext("2d");g.fillStyle="rgb("+fondo+")";g.fillRect(0,0,l,l);g.save();g.beginPath();g.arc(l/2,l/2,l/2-1,0,7);g.clip();g.drawImage(i,(w-d)/2,(h-d)/2,d,d,0,0,l,l);g.restore();return c.toDataURL("image/jpeg",.88)})}
/* tempo, gradi e fuoco scritti nel passaggio */
function segni(t,en){var o=[],m=(en?/(?:\d+(?:[.,]\d+)?\s*(?:-|to)\s*)?\d+(?:[.,]\d+)?\s*(?:minutes?|hours?|days?)(?: and a half)?/i:/(?:\d+(?:[.,]\d+)?\s*-\s*)?\d+(?:[.,]\d+)?\s*(?:minuti|minuto|ore|ora|giorni)(?: e mezz[ao])?/i).exec(t);if(m&&!/giorni|days?/i.test(m[0])||m&&!/conserv|si tiene|si tengono|\bkeeps?\b|\bstore/i.test(t))o.push(m[0]);
 m=/\d{2,3}(?:\s*-\s*\d{2,3})?\s*°\s*C?/.exec(t);if(m)o.push(m[0].replace(/\s*°\s*C?/," °C"));
 m=(en?/\b(?:very )?(low|gentle|medium-low|medium-high|medium|high|lively) heat\b/i:/fuoco (bassissimo|molto basso|medio-basso|medio-alto|medio|basso|dolce|vivo|vivace|alto|forte|lento)\b/i).exec(t);if(m)o.push(m[0].toLowerCase());return o}
/* gli ingredienti nominati in ogni passaggio: la parola principale del nome, senza l'ultima vocale; la dose solo se è usato in un passaggio solo */
var VUOTE=/^(?:di|da|in|con|per|del|della|dello|dei|delle|degli|al|alla|o|e|un|una|il|la|lo|le|gli|fresc\w+|secc\w+|gross\w+|piccol\w+|grand\w+|matur\w+|rametto|foglie|ciuffo|spicchi\w*|cost[ae]|polpa|carne|filett\w+|cime|succo|scorza|semi|farina|olio|brodo|pasta|pane|crema|salsa|noce)$/;
function chiavi(n){var w=piatto(n).replace(/\(.*?\)/g," ").split(/[^a-z]+/).filter(function(x){return x.length>2}),b=w.filter(function(x){return !VUOTE.test(x)}),k=[];
 if(w[0]&&/^(?:farina|olio|brodo|pasta|pane|crema|salsa)$/.test(w[0]))k.push(w[0]);else if(b[0])k.push(b[0]);else if(w[0])k.push(w[0]);return k.map(function(x){return x==="lievito"?"lievito\\b":x.length>4?x.slice(0,-1):x})}
function usati(r){var P=(r.procedimento||[]).map(piatto),I=(r.ingredienti||[]).map(function(i){var k=chiavi(i.nome),d=[];P.forEach(function(t,j){if(k.some(function(x){return new RegExp("\\b"+x).test(t)}))d.push(j)});return d});return P.map(function(_,j){var l=[];I.forEach(function(d,i){if(d.indexOf(j)>=0)l.push({i:i,solo:d.length===1})});return l})}
function crea(r,X){
 var en=!!X.en,D=en?EN:IT,T=function(x){return x?X.tr(q(x)):""},S=LIB_SCENE,piu=X.piu&&X.piu[en?"en":"it"],P=(r.procedimento||[]).map(q),V=P.map(T),NP=P.length,U=usati(r),porz=r.porzioni||4;
 var acceso=false,gest=P.map(function(t,i){var g=S.gesto(t,i===NP-1,acceso);if(/(?:accend|scald|port)\S* il forno|forno (?:statico|ventilato|caldo|a \d)/i.test(t))acceso=true;return g});
 var titoli=V.map(function(t,i){if(piu&&piu[i]&&piu[i].t)return piu[i].t;var m=/^([A-ZÀ-Ý][^:.;,]{2,24}):\s/.exec(t);return m?m[1]:S.NOMI[gest[i]][en?1:0]});
 var ingr=(r.ingredienti||[]).map(function(i){var d=q(i.quantita),qb=/^q\.?\s?b\.?$/i.test(d);return {d:qb?D.qb:T(d),n:T(i.nome),it:q(i.nome),qb:qb||!d}});
 /* titoli uguali nell'indice («In pentola» tre volte): si aggiunge il primo ingrediente del passaggio */
 var breve=function(i){return ingr[i].n.replace(/\s*\(.*?\)/g,"").split(/,| (?:da|di|in|for|of) /)[0]},indici=titoli.map(function(t,i){if(titoli.filter(function(x){return x===t}).length<2)return t;var u=U[i].filter(function(x){return !ingr[x.i].qb})[0]||U[i][0];return u?t+": "+breve(u.i):t});
 var nomiF=[],ordF=X.ingr(r)||[];ordF.forEach(function(n){if(X.foto(n)&&nomiF.indexOf(n)<0)nomiF.push(n)});
 var lavori=[carattere(X.base,"g"),carattere(X.base,"o"),carattere(X.base,"b")];
 var figure={},tondi={};
 gest.concat("cop").forEach(function(g){if(g in figure)return;figure[g]=null;lavori.push((g==="cop"?disegno(["0 0 640 330",copertina(S),"#a4462b"],1280,660,"cop"):disegno(["0 0 260 164",'<rect width="260" height="164" fill="#fdfaf6"/><rect width="260" height="164" rx="14" fill="'+S.fondo+'"/>'+S.S[g],"#fdfaf6"],910,574,g)).then(function(x){figure[g]=x}))});
 nomiF.slice(0,40).forEach(function(n){lavori.push(tondo(X,n,CR).then(function(x){if(x)tondi[n]=x}))});
 return Promise.all(lavori).then(function(F){
  var J=window.jspdf.jsPDF,d=new J({unit:"mm",format:[W,H],compress:true,putOnlyUsedFonts:true});
  d.addFileToVFS("g.ttf",F[0]);d.addFont("g.ttf","g","normal");d.addFileToVFS("o.ttf",F[1]);d.addFont("o.ttf","o","normal");d.addFileToVFS("b.ttf",F[2]);d.addFont("b.ttf","b","normal");
  d.setProperties({title:r.nome+" - Ach's Dishes",subject:T(r.descrizione),author:"Ach's Dishes",creator:"achdishes.com"});try{d.setLanguage(en?"en-GB":"it")}catch(e){/* muto: la lingua del PDF è un di più */}
  var y=0,vie=[];
  function col(c){d.setTextColor(c[0],c[1],c[2])}function pie(c){d.setFillColor(c[0],c[1],c[2])}function trat(c,w){d.setDrawColor(c[0],c[1],c[2]);d.setLineWidth(w||.25)}
  function righe(t,f,s,w){d.setFont(f,"normal");d.setFontSize(s);return d.splitTextToSize(t,w)}
  function alt(s,k){return s*.3528*(k||1.38)}
  function scrivi(t,x,f,s,c,w,k){var l=righe(t,f,s,w||L),a=alt(s,k);col(c);l.forEach(function(z,i){d.text(z,x,y+s*.3528*.95+i*a)});y+=l.length*a;if(y>GIU+.6)d.fuori=(d.fuori||0)+1;return l.length}
  function nuova(){d.addPage([W,H]);pie(CR);d.rect(0,0,W,H,"F");y=17}
  function titolo(t,s){scrivi(t,M,"g",s||26,TC,L,1.1);y+=3}
  function filo(){trat(LN,.3);d.line(M,y,M+L,y)}
  /* testo lungo: riga per riga, con pagina nuova quando finisce lo spazio */
  function lungo(t,f,s,c,su){var a=alt(s);righe(t,f,s,L).forEach(function(z){if(y+a>GIU-3){nuova();if(su)titolo(su+" · "+D.seg,18)}d.setFont(f,"normal");d.setFontSize(s);col(c);d.text(z,M,y+s*.3528*.95);y+=a})}
  function blocco(tit,t,su){if(!t)return;if(y+22>GIU-3){nuova();if(su)titolo(su+" · "+D.seg,18)}scrivi(tit,M,"b",14,TC);lungo(t,"o",14,BR,su);y+=4}
  /* copertina */
  pie(TC);d.rect(0,0,W,H,"F");col([255,255,255]);d.setFont("g","normal");d.setFontSize(15);d.text("Ach's",M,15);var wa=d.getTextWidth("Ach's ");col([246,207,174]);d.text("Dishes",M+wa,15);
  if(figure.cop)d.addImage(figure.cop,"JPEG",0,111,W,W*330/640);
  y=26;scrivi(X.luogo(r,en),M,"o",13,[248,217,194]);y+=1;var sz=44;while(sz>20&&(righe(r.nome,"g",sz,L).length*alt(sz,1.02)>46||r.nome.split(/\s+/).some(function(w){d.setFont("g","normal");d.setFontSize(sz);return d.getTextWidth(w)>L})))sz-=2;
  scrivi(r.nome,M,"g",sz,[255,255,255],L,1.02);y+=4;var ds=T(r.descrizione),z2=15;while(z2>10.5&&y+righe(ds,"o",z2,L).length*alt(z2)>111)z2-=.5;scrivi(ds,M,"o",z2,[255,240,230]);
  pie([94,36,19]);d.rect(0,167.5,W,H-167.5,"F");pie(CR);d.roundedRect(M,173,L,13,3.5,3.5,"F");col(TC);d.setFont("b","normal");d.setFontSize(15);d.text(D.apri,W/2,181.300,{align:"center"});vie.push([1,M,173,L,13,"ind"]);
  var da=[[r.tempo_preparazione?ore(r.tempo_preparazione,D):"",D.prep],[r.tempo_cottura?ore(r.tempo_cottura,D):"",D.cott],[String(porz),porz===1?D.perso.trim():D.per]].filter(function(x){return x[0]});
  da.forEach(function(x,i){var cx=M+i*L/da.length;col([255,255,255]);d.setFont("b","normal");d.setFontSize(16);d.text(x[0],cx,199);col([248,217,194]);d.setFont("o","normal");d.setFontSize(11.5);d.text(x[1],cx,205)});
  /* indice: si riempie alla fine, quando si sanno le pagine */
  var voci=[],seg=function(t,n){voci.push([t,d.getNumberOfPages(),n])};nuova();var pInd=2;var nVoci=NP+2+((r.storia||(r.fonti||[]).length)?1:0);if(nVoci>15)nuova();var nInd=d.getNumberOfPages()-1;
  /* ingredienti */
  nuova();seg(D.ingr);titolo(D.ingr);scrivi(D.dosi+porz+(porz===1?D.perso:D.pers)+".",M,"o",13,GR);y+=2;
  ingr.forEach(function(g,i){var c=X.canon(g.it).filter(function(n){return tondi[n]})[0],x=M+19,wq=L-19-28,ln=righe(g.n,"o",14,wq),lq=righe(g.d,"b",13,26),h=Math.max(12.500,Math.max(ln.length*alt(14,1.25),lq.length*alt(13,1.2))+4);
   if(y+h>GIU-3){nuova();titolo(D.ingr+" · "+D.seg,18)}trat(TC,.35);pie([255,255,255]);d.roundedRect(M,y+h/2-2.200,4.400,4.400,.9,.9,"FD");if(c)d.addImage(tondi[c],"JPEG",M+6.500,y+h/2-5,10,10,"t"+c);
   col(BR);d.setFont("o","normal");d.setFontSize(14);ln.forEach(function(z,k){d.text(z,x,y+h/2+1.700+(k-(ln.length-1)/2)*alt(14,1.25))});col(TC);d.setFont("b","normal");d.setFontSize(13);lq.forEach(function(z,k){d.text(z,M+L,y+h/2+1.600+(k-(lq.length-1)/2)*alt(13,1.2),{align:"right"})});y+=h;filo()});
  /* un passaggio per pagina */
  V.forEach(function(t,i){nuova();seg(indici[i],i+1);var a=piu&&piu[i],fi=figure[gest[i]],hi=54;y=16;if(fi)d.addImage(fi,"JPEG",M+4.300,y,85.400,85.400*164/260,"s"+gest[i]);y+=hi+3.500;
   pie(TC);d.circle(M+6.500,y+6.500,6.500,"F");col([255,255,255]);d.setFont("b","normal");d.setFontSize(19);d.text(String(i+1),M+6.500,y+8.900,{align:"center"});
   var sg=segni(t,en).join(" · ")||(D.passo+(i+1)+D.di+NP),st=23;while(st>15&&righe(titoli[i],"g",st,L-17).length>1)st--;col(TC);d.setFont("g","normal");d.setFontSize(st);d.text(righe(titoli[i],"g",st,L-17)[0],M+17,y+6);d.setFont("b","normal");d.setFontSize(12.500);d.text(righe(sg,"b",12.500,L-17)[0],M+17,y+12.300);y+=17;
   if(/^[A-ZÀ-Ý][^:.;,]{2,24}:\s/.test(t)&&t.indexOf(titoli[i]+":")===0){t=t.slice(titoli[i].length+1).trim();t=t.charAt(0).toUpperCase()+t.slice(1)}
   var gia={},el=U[i].filter(function(u){var k=piatto(ingr[u.i].it).replace(/\(.*?\)/g,"").trim();if(ingr[u.i].qb||gia[k])return false;return gia[k]=1}).slice(0,4),ft=el.filter(function(u){return X.canon(ingr[u.i].it).some(function(n){return tondi[n]})}),spF=a?0:(ft.length?36:0),lib=GIU-4-y-spF,s=a?14:19;
   var pezzi=a?[[D.ok,a.ok],[D.no,a.no]]:[],tot=function(s){var h=righe(t,"o",s,L).length*alt(s);pezzi.forEach(function(p){if(p[1])h+=4+alt(s)+righe(p[1],"o",s,L).length*alt(s)});if(a&&(a.pe||a.co))h+=0;return h};
   if(a)[[D.pe,a.pe],[D.co,a.co]].forEach(function(p){if(p[1]){pezzi.push(p);if(tot(12.500)>lib)pezzi.pop()}});
   while(s>12.500&&tot(s)>lib)s-=.5;if(!a&&tot(s)>lib){spF=0}
   lungo(t,"o",s,BR,titoli[i]);pezzi.forEach(function(p){if(!p[1])return;y+=2;filo();y+=2;scrivi(p[0],M,"b",s,TC);lungo(p[1],"o",s,BR,titoli[i])});
   if(spF&&y+spF<GIU+1){var yb=GIU-36,n=ft.length,cw=L/Math.max(n,3),x0=M+(L-cw*n)/2;trat(LN,.3);d.line(M,yb-1,M+L,yb-1);col(TC);d.setFont("b","normal");d.setFontSize(12);d.text(D.serve,M,yb+4.500);
     ft.slice(0,4).forEach(function(u,k){var g=ingr[u.i],c=X.canon(g.it).filter(function(n){return tondi[n]})[0],cx=x0+cw*k+cw/2,R=n>3?7.500:8.500;d.addImage(tondi[c],"JPEG",cx-R,yb+6,2*R,2*R,"t"+c);col(BR);d.setFont("b","normal");var nm=(u.solo?g.d+" ":"")+g.n.replace(/\s*\(.*?\)/g,""),z=righe(nm,"b",9.500,cw-1.500).slice(0,3);z.forEach(function(q1,j){d.text(q1,cx,yb+6+2*R+4+j*3.800,{align:"center"})})})}
   if(a)[["pe",D.pe],["co",D.co]].forEach(function(p){if(a[p[0]]&&!pezzi.some(function(z){return z[0]===p[1]}))(crea.resto=crea.resto||[]).push([i,p[1],a[p[0]]])})});
  /* da sapere, storia e fonti */
  var resto=crea.resto||[];crea.resto=null;
  if(resto.length){nuova();var tc=en?"To understand more":"Per capire meglio";seg(tc);titolo(tc);resto.forEach(function(z){blocco((z[0]+1)+". "+titoli[z[0]]+" · "+z[1],z[2],tc)})}
  if(r.vino||r.cons||r.varianti){nuova();seg(D.sapere);titolo(D.sapere);blocco(D.varr,T(r.varianti),D.sapere);blocco(D.cons,T(r.cons),D.sapere);blocco(D.vino,T(r.vino),D.sapere)}
  nuova();seg(D.storia);titolo(D.storia);if(r.storia)lungo(T(r.storia),"o",14,BR,D.storia);y+=5;
  /* fonti, avvertenza e autori delle foto stanno insieme: in fondo alla storia se ci entrano tutti, se no in una pagina loro */
  var ff=(r.fonti||[]).filter(function(f){return f&&f.titolo}).slice(0,3),nota=D.dis+(piu?" "+D.ai:""),cr={};nomiF.forEach(function(n){var c=tondi[n]&&X.crediti(n);if(c&&c.a)cr[q(c.a)+" ("+q(c.l)+")"]=1});
  var kc=Object.keys(cr),cred=kc.length?kc.join(", ")+". Wikimedia Commons, iNaturalist.":"",hf=ff.reduce(function(a,f){return a+righe(q(f.titolo),"o",12,L).length*alt(12)+2.500},alt(12))+3*alt(12)+2.500+righe(nota,"o",11,L).length*alt(11)+2+(cred?alt(10)+righe(cred,"o",9.500,L).length*alt(9.500):0);
  if(y+hf>GIU-2){nuova();titolo(D.ff)}
  function link(tit,t,u){if(tit)scrivi(tit,M,"b",12,TC);var y0=y;scrivi(t,M,"o",12,GR);if(u&&/^https?:\/\//.test(u))d.link(M,y0,L,y-y0,{url:u});y+=2.500}
  ff.forEach(function(f,i){link(i?"":D.fonte,q(f.titolo),f.url)});link(D.scheda,X.url.replace(/^https:\/\//,""),X.url);scrivi(nota,M,"o",11,GR);y+=2;if(cred){scrivi(D.foto,M,"b",10,TC);lungo(cred,"o",9.500,GR)}
  /* indice, tasti in fondo, segnalibri */
  var N=d.getNumberOfPages(),pv=voci.length>15?Math.ceil(voci.length/2):voci.length;
  for(var k=0;k<nInd;k++){d.setPage(pInd+k);y=17;titolo(D.ind);if(!k)scrivi(D.tocca,M,"o",13,GR);y=41;var fetta=nInd>1?voci.slice(k*pv,(k+1)*pv):voci,ah=Math.min(12.500,(GIU-3-y)/fetta.length);
   fetta.forEach(function(v){if(v[2]){pie(TC);d.circle(M+4.200,y+ah/2,3.900,"F");col([255,255,255]);d.setFont("b","normal");d.setFontSize(12);d.text(String(v[2]),M+4.200,y+ah/2+1.500,{align:"center"})}else{trat(AR,.4);pie(RQ);d.circle(M+4.200,y+ah/2,3.700,"FD")}
    col(BR);d.setFont("b","normal");d.setFontSize(14);d.text(righe(v[0],"b",14,L-22)[0],M+12,y+ah/2+1.700);col(AR);d.text("›",M+L-1,y+ah/2+1.600,{align:"right"});d.link(M,y,L,ah,{pageNumber:v[1]});y+=ah;filo()})}
  for(var n=2;n<=N;n++){d.setPage(n);d.setFont("g","normal");d.setFontSize(12.500);col(BR);d.text("Ach's",M,11);var w1=d.getTextWidth("Ach's ");col(TC);d.text("Dishes",M+w1,11);col([122,101,85]);d.setFont("o","normal");d.setFontSize(12);d.text(n+D.di+N,M+L,11,{align:"right"});
   tasto(M,"‹ "+D.ie,n-1);if(n>pInd+nInd-1)tasto(M+L/3+.7,D.ind,pInd);tasto(M+2*L/3+1.400,n<N?D.av+" ›":D.cop,n<N?n+1:1,1)}
  function tasto(x,t,p,pieno){var w=L/3-1.400;trat(pieno?TC:LN,.3);pie(pieno?TC:[255,255,255]);d.roundedRect(x,GIU+1,w,11,3,3,"FD");col(pieno?[255,255,255]:TC);d.setFont("b","normal");d.setFontSize(13);d.text(t,x+w/2,GIU+8.200,{align:"center"});d.link(x,GIU+1,w,11,{pageNumber:p})}
  d.setPage(1);vie.forEach(function(v){d.link(v[1],v[2],v[3],v[4],{pageNumber:pInd})});
  voci.forEach(function(v){d.outline.add(null,(v[2]?v[2]+". ":"")+v[0],{pageNumber:v[1]})});return d})}
function ore(m,D){if(m<60)return m+D.min;var h=Math.floor(m/60),r=m%60;return h+" h"+(r?" "+(r<10?"0":"")+r:"")}
/* copertina: i monti, il tagliere e il piatto pronto */
function copertina(S){return '<rect width="640" height="330" fill="#a4462b"/><path d="M0 150L110 66l70 56L300 34l120 90 70-42 150 84v164H0z" fill="#8c3a22"/><path d="M0 200c120-40 220-16 330 0s210 8 310-24v154H0z" fill="#7a3019"/><ellipse cx="320" cy="300" rx="280" ry="40" fill="#c98d5a"/><ellipse cx="320" cy="292" rx="280" ry="40" fill="#dba56f"/><g transform="translate(92 60) scale(1.75)">'+S.S.servire+"</g>"}
/* i pezzi che servono anche al libretto della dieta (dieta.js) */
return {crea:crea,usati:usati,segni:segni,q:q,ore:ore,carattere:carattere,disegno:disegno,tondo:tondo,copertina:copertina}})();
