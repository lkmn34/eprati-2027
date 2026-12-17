(function(){
function $(s){return document.querySelector(s)}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function low(s){return s.toLocaleLowerCase('tr')}
var KMAT=[['Şeffaf (LDPE)','#FBFCFD'],['Hışır (HDPE)','#E9ECEF']];
var MATS=[['seffaf','Şeffaf · LDPE','Tamamen şeffaf, içini gösterir'],['buzlu','Buzlu · MDPE','Hafif mat, buzlu görünüm']];
var R=document.body.getAttribute('data-root')||'',HOME=R||'./',ASIST=R+'poset-asistani/',URUN=R+'urunler/magaza-ambalajlari/atlet-poset/';

function find(arr,k){for(var i=0;i<arr.length;i++)if(arr[i][0]===k)return arr[i];return null}
/* ---------- ölçü çizimi (ortak) ---------- */
var COLS=[['Şeffaf','#EEF3F0'],['Beyaz','#FFFFFF'],['Krem','#F3E9D2'],['Sarı','#F6D34A'],['Yeşil','#5FAE6E'],['Diğer','#BFD6FA']];

/* ---------- maket motoru (çizim; üretici: tools/kaynak/mockup/cizim-uret.py) ----------
   assets/mockup/{id}.png: R=gölge (x2), G=gövde maskesi, B=kulp maskesi, A=şeffaflık */
var MOCK={atlet:{logo:[.5,.56,.62,.27],foot:[.5,.885,.6,.075]},elgecme:{logo:[.5,.47,.72,.27],foot:[.5,.87,.72,.075]},kulplu:{logo:[.5,.5,.58,.3],foot:[.5,.855,.7,.075]}};
var BODY=[['Beyaz','#FFFFFF'],['Krem','#EFE3C8'],['Sarı','#F2CF1D'],['Turuncu','#EE7D22'],['Kırmızı','#D42A2A'],['Yeşil','#3E9B50'],['Mavi','#2A6FC9'],['Lacivert','#2B3787'],['Siyah','#242424']];
var HANDLE=[['Siyah','#1E1E1E'],['Beyaz','#F4F4F2'],['Kırmızı','#D42A2A'],['Sarı','#F2CF1D'],['Lacivert','#2B3787'],['Yeşil','#3E9B50'],['Mavi','#2A6FC9'],['Altın','#C29A45']];
var MC={},MW={};
function loadMock(id,cb){if(MC[id])return cb(MC[id]);(MW[id]=MW[id]||[]).push(cb);if(MW[id].length>1)return;var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=im.width;c.height=im.height;var x=c.getContext('2d');x.drawImage(im,0,0);MC[id]={w:im.width,h:im.height,d:x.getImageData(0,0,im.width,im.height).data};MW[id].forEach(function(f){f(MC[id])});MW[id]=[]};im.src=R+'assets/mockup/'+id+'.png'}
function hexRGB(h){var n=parseInt(h.slice(1),16);return[(n>>16)/255,((n>>8)&255)/255,(n&255)/255]}
function placeholderLogo(ink){var c=document.createElement('canvas');c.width=420;c.height=230;var x=c.getContext('2d');x.fillStyle=ink;x.strokeStyle=ink;
  x.save();x.translate(210,62);x.beginPath();x.moveTo(-34,40);x.bezierCurveTo(-34,-10,0,-44,44,-46);x.bezierCurveTo(44,4,10,40,-34,40);x.fill();x.restore();
  x.textAlign='center';x.font='800 58px "Plus Jakarta Sans",Inter,Arial,sans-serif';x.fillText('FİRMA ADI',210,172);x.font='500 26px Inter,Arial,sans-serif';x.fillText('0212 000 00 00',210,214);return c}
function drawMock(cv,id,body,handle,logo){
  var tok=(cv._tok||0)+1;cv._tok=tok;
  loadMock(id,function(M){if(cv._tok!==tok)return;
    cv.width=M.w;cv.height=M.h;var x=cv.getContext('2d'),out=x.createImageData(M.w,M.h),o=out.data,d=M.d,B=hexRGB(body),H=hexRGB(handle||'#1E1E1E'),L=null;
    if(logo){var layers=logo.length!==undefined&&!logo.getContext&&!logo.naturalWidth?logo:[{c:logo,k:'logo'}];var lc=document.createElement('canvas');lc.width=M.w;lc.height=M.h;var lx=lc.getContext('2d');
      layers.forEach(function(Ly){if(!Ly||!Ly.c)return;var p=MOCK[id][Ly.k],im=Ly.c,sw=im.naturalWidth||im.width,sh=im.naturalHeight||im.height,sc=Math.min(M.w*p[2]/sw,M.h*p[3]/sh),dw=sw*sc,dh=sh*sc;lx.drawImage(im,M.w*p[0]-dw/2,M.h*p[1]-dh/2,dw,dh)});
      L=lx.getImageData(0,0,M.w,M.h).data}
    for(var i=0;i<d.length;i+=4){var a=d[i+3];o[i+3]=a;if(!a)continue;var s=d[i]/127.5,bm=d[i+1]/255,hm=d[i+2]/255,sb=s<1?s:1;
      var r=B[0]*sb,g=B[1]*sb,b=B[2]*sb;
      if(L&&L[i+3]&&bm>.5){var la=L[i+3]/255;r=r*(1-la)+L[i]/255*sb*la;g=g*(1-la)+L[i+1]/255*sb*la;b=b*(1-la)+L[i+2]/255*sb*la}
      var hl=(s-1)/.6;hl=hl<0?0:hl>1?1:hl;r=r*(1-hl)+hl;g=g*(1-hl)+hl;b=b*(1-hl)+hl;
      if(hm>0){var h2=(s-1)/.8;h2=h2<0?0:h2>1?1:h2;var hr=H[0]*sb*(1-h2)+h2,hg=H[1]*sb*(1-h2)+h2,hb=H[2]*sb*(1-h2)+h2;r=r*bm+hr*hm;g=g*bm+hg*hm;b=b*bm+hb*hm}
      o[i]=r*255;o[i+1]=g*255;o[i+2]=b*255}
    x.putImageData(out,0,0)})}
/* ---------- düz vektör TASLAK: poşet ölçüye (cm) göre çizilir ----------
   tip: atlet | elgecme | kulplu | duz ;  w=en, g=körük (atlet: yan, kulplu: dip), h=boy (cm)
   Döner: {s: px/cm, ar: baskı alanı (px), path: gövde yolu} — baskı katmanı ayrıca çizilir. */
var KORUK={atlet:1,kulplu:1};
function dimsLabel(tip,w,g,h){if(tip==='atlet'||tip==='ruloatlet'||(tip==='duz'&&g>0))return w+'+'+g+'+'+g+' × '+h+' cm';if(tip==='kulplu'&&g>0)return w+' × '+h+' × '+g+' cm';return w+' × '+h+' cm'}
/* ---- Kargo poşeti: ortak yardımcılar (ürün sayfası + teklif formu) ---- */
function kNum(n){return String(n).replace('.',',')}
function kKey(w,h){return w+'x'+h}
var KF=true; /* false: ölçüye +5 cm yapışkan kısım eklenmez (fatura cebi) */
function kLab(w,h){return kNum(w)+'\u00a0×\u00a0'+kNum(h)+(KF?'\u00a0+\u00a05':'')+'\u00a0cm'}
function kFmt(n){return Number(n).toLocaleString('tr-TR')}
function kType(K,t){for(var i=0;i<K.types.length;i++)if(K.types[i][0]===t)return K.types[i];return K.types[0]}
function kSizes(K,t){return K.sizes.filter(function(r){return K.links[t]&&K.links[t][kKey(r[0],r[1])]})}
function kLink(K,t,w,h){return (K.links[t]||{})[kKey(w,h)]||''}
/* Baskılı en az adet: standart ölçüde tablodaki değer; özel ölçüde içine sığdığı en küçük standart ölçünün değeri (en büyükten büyükse en büyüğünki) */
function kMin(K,w,h){if(!K.print)return 0;var c=K.sizes.filter(function(r){return r[0]>=w&&r[1]>=h}).sort(function(a,b){return a[0]*a[1]-b[0]*b[1]});return c.length?c[0][2]:K.sizes[K.sizes.length-1][2]}
function drawFcebi(x,CW,CH,FS,nv,W,H){
  /* fatura cebi: beyaz cep, üstte açık gri açılış şeridi (referans çizime göre) */
  var pl=FS*3,pr=FS*3.4,pt=FS*3,pb=FS*3.4,sc=Math.min((CW-pl-pr)/W,(CH-pt-pb)/H),bw=W*sc,bh=H*sc,x0=pl+(CW-pl-pr-bw)/2,y0=pt+(CH-pt-pb-bh)/2,y1=y0+bh;
  x.save();x.shadowColor='rgba(25,27,69,.16)';x.shadowBlur=24;x.shadowOffsetY=10;x.fillStyle='#fff';x.fillRect(x0,y0,bw,bh);x.restore();
  x.fillStyle='#F2F4F4';x.fillRect(x0,y0,bw,bh*.15);x.strokeStyle='#4A78E8';x.lineWidth=2;x.strokeRect(x0,y0,bw,bh);
  function arr(ax,ay,bx,by){var a=Math.atan2(by-ay,bx-ax),s=FS*.42;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke();[[ax,ay,a+Math.PI],[bx,by,a]].forEach(function(p){x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]-s*Math.cos(p[2]-.45),p[1]-s*Math.sin(p[2]-.45));x.lineTo(p[0]-s*Math.cos(p[2]+.45),p[1]-s*Math.sin(p[2]+.45));x.closePath();x.fill()})}
  x.strokeStyle=nv;x.fillStyle=nv;x.lineWidth=2;x.font='700 '+FS+'px Inter,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';
  var ya=y1+FS*1.3;arr(x0,ya,x0+bw,ya);x.fillText('En '+kNum(W)+' cm',x0+bw/2,ya+FS*1.1);
  var xa=x0+bw+FS*1.3;arr(xa,y0,xa,y1);x.save();x.translate(xa+FS*1.05,(y0+y1)/2);x.rotate(-Math.PI/2);x.fillText('Boy '+kNum(H)+' cm',0,0);x.restore();
}
/* ---- Kuru temizleme poşeti: çek-kopar rulo / makine rulosu çizimi ---- */
function drawKuru(cv,o){
  var CW=900,CH=900,dpr=Math.min(2,window.devicePixelRatio||1);cv.width=CW*dpr;cv.height=CH*dpr;var x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,CW,CH);
  var FS=30,nv='#2B3787',hd=/HDPE|Hışır/.test(o.mat||''),film=hd?'#E1E5EA':'#EBF1F7',edge=hd?'#98A2AE':'#9FB0C2';
  function arr(ax,ay,bx,by){var a=Math.atan2(by-ay,bx-ax),s=FS*.42;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke();[[ax,ay,a+Math.PI],[bx,by,a]].forEach(function(p){x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]-s*Math.cos(p[2]-.45),p[1]-s*Math.sin(p[2]-.45));x.lineTo(p[0]-s*Math.cos(p[2]+.45),p[1]-s*Math.sin(p[2]+.45));x.closePath();x.fill()})}
  function dimStyle(){x.strokeStyle=nv;x.fillStyle=nv;x.lineWidth=2;x.font='700 '+FS+'px Inter,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle'}
  /* yatay rulo: gövde + sağ uçta göbek (referans fotoğrafa göre) */
  function roll(x0,y0,len,R){var g=x.createLinearGradient(0,y0-R,0,y0+R);g.addColorStop(0,'#C9CED4');g.addColorStop(.35,'#F1F3F5');g.addColorStop(.6,'#D5DADF');g.addColorStop(1,'#9DA5AE');
    x.fillStyle=g;x.beginPath();x.moveTo(x0,y0-R);x.lineTo(x0+len,y0-R);x.ellipse(x0+len,y0,R*.32,R,0,-Math.PI/2,Math.PI/2);x.lineTo(x0,y0+R);x.ellipse(x0,y0,R*.32,R,0,Math.PI/2,Math.PI*1.5);x.closePath();x.fill();
    x.strokeStyle='#8E97A1';x.lineWidth=1.5;x.stroke();
    x.fillStyle='#E4E8EC';x.beginPath();x.ellipse(x0+len,y0,R*.32,R,0,0,Math.PI*2);x.fill();x.stroke();
    x.fillStyle='#3A3F45';x.beginPath();x.ellipse(x0+len,y0,R*.13,R*.38,0,0,Math.PI*2);x.fill();
    x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=3;x.beginPath();x.moveTo(x0+R*.2,y0-R*.55);x.lineTo(x0+len-R*.1,y0-R*.55);x.stroke()}
  if(o.form==='makine'){
    var W=o.w||60,len=Math.min(640,320+W*5),R=120,x0=(CW-len)/2-20,y0=CH/2-30;roll(x0,y0,len,R);
    dimStyle();var ya=y0+R+FS*1.6;arr(x0,ya,x0+len,ya);x.fillText('En '+kNum(W)+' cm',x0+len/2,ya+FS*1.15);
    x.font='600 '+Math.round(FS*.8)+'px Inter,Arial,sans-serif';x.fillStyle='#5B6470';x.fillText('Sonsuz rulo · boy, makinede kestiğiniz uzunluktur',x0+len/2,ya+FS*2.7);return}
  /* çek-kopar: üstte rulo, rulodan inen poşet; perfore çizgisi, askı deliği */
  var W=o.w||60,H=o.h||90,top=120,R=62,yp=top+R+26,avH=CH-yp-FS*3.6,avW=CW-FS*16,sc=Math.min(avW/W,avH/H),bw=W*sc,bh=H*sc,x0=(CW-bw)/2+FS*1.5,y1=yp+bh;
  x.save();x.globalAlpha=.9;x.fillStyle=film;x.fillRect(x0,top,bw,y1-top);x.restore();x.strokeStyle=edge;x.lineWidth=1.6;x.beginPath();x.moveTo(x0,top);x.lineTo(x0,yp);x.moveTo(x0+bw,top);x.lineTo(x0+bw,yp);x.stroke();
  x.save();x.beginPath();x.rect(x0,yp,bw,bh);x.clip();x.fillStyle='rgba(255,255,255,.75)';[[.1,.08],[.55,.05]].forEach(function(s){x.beginPath();x.moveTo(x0+bw*s[0],y1);x.lineTo(x0+bw*(s[0]+s[1]),y1);x.lineTo(x0+bw*(s[0]+s[1]+.3),yp);x.lineTo(x0+bw*(s[0]+.3),yp);x.closePath();x.fill()});x.restore();
  x.strokeStyle=edge;x.lineWidth=1.6;x.strokeRect(x0,yp,bw,bh);
  roll(x0-R*.25,top,bw+R*.5,R);
  x.setLineDash([10,7]);x.strokeStyle='#5B6470';x.lineWidth=2;x.beginPath();x.moveTo(x0,yp);x.lineTo(x0+bw,yp);x.stroke();x.setLineDash([]);
  var cx=x0+bw/2,hy=yp+Math.min(40,bh*.08);
  if(o.aski==='omuz'){var sw=bw*.5,sy=hy+Math.min(80,bh*.14);x.strokeStyle='#7A8591';x.lineWidth=2.5;x.beginPath();x.moveTo(cx-sw,sy);x.lineTo(cx-8,hy+4);x.moveTo(cx+8,hy+4);x.lineTo(cx+sw,sy);x.stroke()}
  x.fillStyle='#fff';x.strokeStyle='#7A8591';x.lineWidth=2;x.beginPath();x.arc(cx,hy,7,0,Math.PI*2);x.fill();x.stroke();
  x.font='600 '+Math.round(FS*.72)+'px Inter,Arial,sans-serif';x.fillStyle='#5B6470';x.strokeStyle='#5B6470';x.lineWidth=1.2;x.textAlign='right';x.textBaseline='middle';
  if(o.dims){var lx=x0-FS*.7;x.fillText('Perfore (çek-kopar)',lx-6,yp);x.beginPath();x.moveTo(lx,yp);x.lineTo(x0-2,yp);x.stroke();var ly=hy+FS*1.6;x.fillText(o.aski==='omuz'?'Omuzluklu askı deliği':'Askı deliği',lx-6,ly);x.beginPath();x.moveTo(lx,ly);x.lineTo(cx-9,hy+3);x.stroke()}
  if(o.dims){dimStyle();var ya=y1+FS*1.3;arr(x0,ya,x0+bw,ya);x.fillText('En '+kNum(W)+' cm',x0+bw/2,ya+FS*1.1);
    var xa=x0+bw+FS*1.2;arr(xa,yp,xa,y1);x.save();x.translate(xa+FS*1,(yp+y1)/2);x.rotate(-Math.PI/2);x.fillText('Boy '+kNum(H)+' cm',0,0);x.restore()}
}
function drawKargo(cv,o){
  var CW=o.size||900,CH=o.size||900,dpr=Math.min(2,window.devicePixelRatio||1);cv.width=CW*dpr;cv.height=CH*dpr;var x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,CW,CH);
  var FS=Math.round(CW/30),nv='#2B3787',pl=FS*5.2,pr=FS*3.4,pt=FS*3.2,pb=FS*3.4,W=o.w,H=o.h,fh=o.kind==='fcebi'?0:FS*2.4;
  if(o.kind==='fcebi')return drawFcebi(x,CW,CH,FS,nv,W,H);
  /* +5 cm yapışkan kısım her ölçüde aynı yükseklikte çizilir; yalnızca gövde ölçüye göre ölçeklenir */
  var sc=Math.min((CW-pl-pr)/W,(CH-pt-pb-fh)/H),bw=W*sc,bh=H*sc+fh,x0=pl+(CW-pl-pr-bw)/2,y0=pt+(CH-pt-pb-bh)/2,yb=y0+fh,y1=y0+bh;
  x.save();x.shadowColor='rgba(25,27,69,.16)';x.shadowBlur=24;x.shadowOffsetY=10;x.fillStyle='#fff';x.fillRect(x0,y0,bw,bh);x.restore();
  if(o.t==='seffaf'){var g=x.createLinearGradient(x0,yb,x0+bw,y1);g.addColorStop(0,'#F4F7FA');g.addColorStop(1,'#E3E9EF');x.fillStyle=g;x.fillRect(x0,yb,bw,y1-yb);
    x.save();x.beginPath();x.rect(x0,yb,bw,y1-yb);x.clip();x.fillStyle='rgba(255,255,255,.85)';[[.12,.10],[.30,.05],[.62,.08]].forEach(function(s){x.beginPath();x.moveTo(x0+bw*s[0],y1);x.lineTo(x0+bw*(s[0]+s[1]),y1);x.lineTo(x0+bw*(s[0]+s[1]+.35),yb);x.lineTo(x0+bw*(s[0]+.35),yb);x.closePath();x.fill()});x.restore();
    x.fillStyle='#7C8794';x.font='600 '+Math.round(FS*.8)+'px Inter,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('Şeffaf ön yüz',x0+bw/2,(yb+y1)/2)}
  else{var g2=x.createLinearGradient(0,yb,0,y1);g2.addColorStop(0,'#97A1AD');g2.addColorStop(1,'#8A95A2');x.fillStyle=g2;x.fillRect(x0,yb,bw,y1-yb);
    if(o.t==='cepli'){var ph=(y1-yb)*.36,py=y1-ph;x.fillStyle='#DCDEE1';x.fillRect(x0,py,bw,ph);x.strokeStyle='#B9BEC5';x.lineWidth=1.2;x.beginPath();x.moveTo(x0,py);x.lineTo(x0+bw,py);x.stroke();
      x.fillStyle='#6C7580';x.font='600 '+Math.round(FS*.8)+'px Inter,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('Fatura cebi',x0+bw/2,py+ph/2)}}
  x.fillStyle='#141416';x.fillRect(x0,y0,bw,fh);x.fillStyle='#D9D9D9';x.fillRect(x0,y0+fh*.32,bw,fh*.36);
  x.strokeStyle='#59616B';x.lineWidth=1.5;x.strokeRect(x0,y0,bw,bh);
  function arr(ax,ay,bx,by){var a=Math.atan2(by-ay,bx-ax),s=FS*.42;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke();[[ax,ay,a+Math.PI],[bx,by,a]].forEach(function(p){x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]-s*Math.cos(p[2]-.45),p[1]-s*Math.sin(p[2]-.45));x.lineTo(p[0]-s*Math.cos(p[2]+.45),p[1]-s*Math.sin(p[2]+.45));x.closePath();x.fill()})}
  x.strokeStyle=nv;x.fillStyle=nv;x.lineWidth=2;x.font='700 '+FS+'px Inter,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';
  var ya=y1+FS*1.3;arr(x0,ya,x0+bw,ya);x.fillText('En '+kNum(W)+' cm',x0+bw/2,ya+FS*1.1);
  var xa=x0+bw+FS*1.3;arr(xa,yb,xa,y1);x.save();x.translate(xa+FS*1.05,(yb+y1)/2);x.rotate(-Math.PI/2);x.fillText('Boy '+kNum(H)+' cm',0,0);x.restore();
  var xl=x0-FS*.9;arr(xl,y0,xl,yb);x.textAlign='right';x.fillText('+5 cm',xl-FS*.5,y0+fh/2);
  x.font='600 '+Math.round(FS*.82)+'px Inter,Arial,sans-serif';x.textAlign='center';x.fillText('Yapışkan kısım',x0+bw/2,y0-FS*1.1);x.lineWidth=1.4;x.beginPath();x.moveTo(x0+bw/2,y0-FS*.6);x.lineTo(x0+bw/2,y0+fh*.2);x.stroke();
}
function clampN(v,a,b){return v<a?a:v>b?b:v}
function shade(hex,k){var c=hexRGB(hex);return 'rgb('+c.map(function(v){return Math.round(clampN(k<1?v*k*255:(v+(1-v)*(k-1))*255,0,255))}).join(',')+')'}
function tGeom(tip,w,g,h,ust){
  /* cm cinsinden şekil; x: 0..T, y: 0..Ht (kulplu kulbu dahil) */
  var G=tip==='atlet'?g:0,T=w+2*G,o={T:T,G:G,top:0,parts:[]};
  if(tip==='atlet'){/* referans: en körükleri içerir; yanlarda körük, ortada açık şerit, ortada askı dili */
    G=0;T=w;o.T=T;o.G=0;o.KG=Math.min(g,T*.45);var hw=T*.22,D=clampN(h*.32,3,h*.5),r=Math.min(T*.045,D*.3),cx=T/2,tw=T*.075,th=Math.max(1,h*.05);
    o.Ht=h;o.body=[['M',0,0],['L',hw,0],['L',hw,D-r],['Q',hw,D,hw+r,D],['L',cx-tw,D],['C',cx-tw*.6,D,cx-tw*.75,D-th,cx,D-th],['C',cx+tw*.75,D-th,cx+tw*.6,D,cx+tw,D],['L',T-hw-r,D],['Q',T-hw,D,T-hw,D-r],['L',T-hw,0],['L',T,0],['L',T,h],['L',0,h],['Z']];
    o.ell=[cx,D-th*.45,Math.max(.35,tw*.2),Math.max(.5,th*.28)];
    o.strip=o.KG>0?[o.KG,D,T-2*o.KG,h-D]:null;o.lines=[];
    o.pa=[1.5,D+2.5,T-1.5,h-3];o.mouth=D}
  else if(tip==='ruloatlet'){/* rulo manav (rulo atlet): üstte rulo; rulodan çıkan sonraki poşetin sapları; perfore = bu poşetin dibi; saplar altta */
    G=0;T=w;o.T=T;o.G=0;o.KG=Math.min(g,T*.45);var hw=T*.22,Rb=clampN(T*.32,5,11),sl=clampN(h*.16,5,10),yp=Rb+sl,D=clampN(h*.32,3,h*.5),r=Math.min(T*.045,D*.3),yb=yp+h;
    o.roll=[ -T*.03,0,T*1.06,Rb];o.top=yp;o.Ht=yb;o.perf=yp;
    o.body=[['M',0,Rb*.6],['L',hw,Rb*.6],['L',hw,yp],['L',T-hw,yp],['L',T-hw,Rb*.6],['L',T,Rb*.6],['L',T,yb],['L',T-hw,yb],['L',T-hw,yb-D+r],['Q',T-hw,yb-D,T-hw-r,yb-D],['L',hw+r,yb-D],['Q',hw,yb-D,hw,yb-D+r],['L',hw,yb],['L',0,yb],['Z']];
    o.strip=o.KG>0?[o.KG,yp,T-2*o.KG,h-D]:null;o.lines=[];
    o.pa=[1.5,yp+2,T-1.5,yb-D-1.5];o.mouth=D;o.ra=1}
  else if(tip==='elgecme'){/* referans: düz gövde, oval tutma deliği; takviye isteğe bağlı */
    var hwid=clampN(w*.26,6,14),hh=clampN(h*.05,2.2,3.6),ht=clampN(h*.1,3,6);
    o.Ht=h;o.body=[['M',0,0],['L',w,0],['L',w,h],['L',0,h],['Z']];o.hole=[w/2-hwid/2,ht,hwid,hh];
    o.tak=[w/2-hwid*.68,ht-hh*.9,hwid*1.36,hh*2.8];o.lines=[];
    o.pa=[1.5,ht+hh+2.2,w-1.5,h-2.5]}
  else if(tip==='kulplu'){/* referans: üstte plastik kulp (pahlı), altta dip körüğü bandı; ölçüye göre yatay/dikey */
    var L=clampN(w*.27,9,14),Hh=L*.46,sw=L*.16,lx=w/2-L/2;
    o.Ht=Hh+h;o.top=Hh;o.body=[['M',0,Hh],['L',w,Hh],['L',w,Hh+h],['L',0,Hh+h],['Z']];
    o.handle={x:lx,y:Hh,L:L,H:Hh,sw:sw};
    o.lines=[];var gb=g>0?Math.min(g/2,h*.3):0;if(gb>0)o.band=[0,Hh+h-gb,w,gb];
    o.pa=[1.5,Hh+5.5,w-1.5,Hh+h-(gb>0?gb+1.5:2.5)]}
  else{o.Ht=h;o.body=[['M',0,0],['L',w,0],['L',w,h],['L',0,h],['Z']];o.lines=[[[0,h-1],[w,h-1]]];var u=0;
    if(ust==='bant'||ust==='bant5'){u=ust==='bant5'?5:Math.min(5,h*.15);o.flap=u;o.lines.push([[0,u],[w,u]])}
    if(ust==='kilit'){u=Math.min(3,h*.12);o.zip=u}
    o.pa=[1.5,(u?u+2:2.5),w-1.5,h-2.5]}
  /* güvenli baskı alanı: kenarlardan ve alttan 5'er cm (küçük poşette orantılı küçülür) */
  var mx=Math.min(5,T*.15),mb=Math.min(5,h*.12);o.pa[0]=mx;o.pa[2]=T-mx;
  o.pa[3]=o.top+h-(tip==='kulplu'?Math.max(mb,gb>0?gb+1:0):mb);
  if(o.ra){var m5=Math.min(5,h*.12),mx5=Math.min(5,T*.25);o.pa[0]=mx5;o.pa[2]=T-mx5;o.pa[1]=o.top+m5;o.pa[3]=o.top+h-o.mouth-Math.min(5,(h-o.mouth)*.2)}
  if(o.pa[2]-o.pa[0]<2){o.pa[0]=T*.1;o.pa[2]=T*.9}if(o.pa[3]-o.pa[1]<2){o.pa[1]=o.top+o.Ht*.3;o.pa[3]=o.top+o.Ht*.9}
  return o}
function tPath(x,cmd,s,ox,oy){x.beginPath();cmd.forEach(function(c){var p=[];for(var i=1;i<c.length;i++)p.push(i%2?ox+c[i]*s:oy+c[i]*s);
  if(c[0]==='M')x.moveTo(p[0],p[1]);else if(c[0]==='L')x.lineTo(p[0],p[1]);else if(c[0]==='Q')x.quadraticCurveTo(p[0],p[1],p[2],p[3]);else if(c[0]==='C')x.bezierCurveTo(p[0],p[1],p[2],p[3],p[4],p[5]);else x.closePath()})}
function rrect(x,X,Y,W,H,r){r=Math.min(r,W/2,H/2);x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()}
/* ---- Atlet poşet: fotoğraf tabanlı gerçekçi önizleme (yalnız önizleme; ölçü görseli vektör kalır) ----
   assets/urun/atlet-foto.webp: baskısız, arka planı ayrılmış gri poşet (alfa kanallı). Renk = gövde rengi × buruşukluk gölgesi + parlama. */
var ATP={ready:false,wait:[]};
(function(){var im=new Image();im.onload=function(){try{
  var W=im.naturalWidth,H=im.naturalHeight,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');x.drawImage(im,0,0);var d=x.getImageData(0,0,W,H),p=d.data;
  var sh=x.createImageData(W,H),gl=x.createImageData(W,H),mk=x.createImageData(W,H),s=sh.data,g=gl.data,m=mk.data;
  for(var i=0;i<p.length;i+=4){var L=p[i],a=p[i+3],v=Math.min(255,Math.round(L/246*255));s[i]=s[i+1]=s[i+2]=v;s[i+3]=255;var gg=Math.max(0,Math.min(1,(L-234)/18));g[i]=g[i+1]=g[i+2]=255;g[i+3]=Math.round(gg*170);m[i]=m[i+1]=m[i+2]=0;m[i+3]=a}
  function cvOf(id){var k=document.createElement('canvas');k.width=W;k.height=H;k.getContext('2d').putImageData(id,0,0);return k}
  ATP.shade=cvOf(sh);ATP.gloss=cvOf(gl);ATP.mask=cvOf(mk);ATP.W=W;ATP.H=H;ATP.ready=true;
  ATP.wait.forEach(function(cv){if(cv._atpOpt)drawTaslak(cv,cv._atpOpt)});ATP.wait=[]}catch(e){}};im.src=R+'assets/urun/atlet-foto.webp'})();
/* fotoğraftaki oranlar (ölçüldü): sap kesiminin dibi boyun %32,2si. Taban 17 Aralıktan beri Gemini Nano Banana 3 ile baskısı silinen ŞOK fotoğrafı (ağız oranı ölçüldü, değişmedi) */
var ATP_MOUTH=.322;
function drawAtletPhoto(cv,opt){
  var CW=(opt.size||[900,900])[0],CH=(opt.size||[900,900])[1];if(cv.width!==CW||cv.height!==CH){cv.width=CW;cv.height=CH}
  var x=cv.getContext('2d'),w=Math.max(1,opt.w),h=Math.max(1,opt.h),g=Math.max(0,opt.g||0),r=clampN(w/h,.45,.72),pad=opt.big?Math.max(14,CW*.02):Math.max(24,CW*.04),FS=Math.max(16,CW/27);
  var pl=opt.dims?FS*1.5:pad,prr=opt.dims?FS*3.6:pad,pt=opt.dims?30:pad,pb=opt.dims?FS*(g>0?6.1:3.4):pad+CH*.04;
  var bh=Math.min(CH-pt-pb,(CW-pl-prr)/r),bw=bh*r,ox=pl+(CW-pl-prr-bw)/2,oy=pt+(CH-pt-pb-bh)/2;
  x.clearRect(0,0,CW,CH);
  /* gölge */
  if(!opt.dims&&!opt.nosh){x.save();var sg=x.createRadialGradient(CW/2,oy+bh+CH*.012,1,CW/2,oy+bh+CH*.012,bw*.55);sg.addColorStop(0,'rgba(25,27,69,.22)');sg.addColorStop(1,'rgba(25,27,69,0)');x.fillStyle=sg;x.beginPath();x.ellipse(CW/2,oy+bh+CH*.012,bw*.55,CH*.022,0,0,Math.PI*2);x.fill();x.restore()}
  /* baskı alanı (cm → piksel; poşet ölçüye göre esnetilir) */
  var pw=bw/w,ph=bh/h,mx=Math.min(5,w*.15),mb=Math.min(5,h*.12);
  var ar={x0:ox+mx*pw,x1:ox+(w-mx)*pw,y0:oy+(ATP_MOUTH*h+2.5)*ph,y1:oy+(h-mb)*ph,ppc:ph};ar.wcm=(ar.x1-ar.x0)/pw;ar.hcm=(ar.y1-ar.y0)/ph;
  var pr2=opt.print?opt.print(ar,CW,CH):null;
  var t=document.createElement('canvas');t.width=Math.max(1,Math.round(bw));t.height=Math.max(1,Math.round(bh));var q=t.getContext('2d');
  q.fillStyle=opt.body||'#FFFFFF';q.fillRect(0,0,t.width,t.height);
  q.globalCompositeOperation='multiply';q.drawImage(ATP.shade,0,0,t.width,t.height);
  q.globalCompositeOperation='source-over';if(pr2&&pr2.c){q.drawImage(pr2.c,-ox,-oy)}
  q.globalCompositeOperation='multiply';q.globalAlpha=.6;q.drawImage(ATP.shade,0,0,t.width,t.height);q.globalAlpha=1;
  q.globalCompositeOperation='source-over';q.globalAlpha=hexL(opt.body||'#FFFFFF')>.6?.25:.7;q.drawImage(ATP.gloss,0,0,t.width,t.height);q.globalAlpha=1;
  q.globalCompositeOperation='destination-in';q.drawImage(ATP.mask,0,0,t.width,t.height);
  if(opt.nosh)x.drawImage(t,ox,oy);else{x.save();x.shadowColor='rgba(25,27,69,.16)';x.shadowBlur=Math.max(8,CW/60);x.shadowOffsetY=CW/180;x.drawImage(t,ox,oy);x.restore()}
  if(opt.dims){var nv='#2B3787',lw=Math.max(2,CW/360);x.save();x.strokeStyle=nv;x.fillStyle=nv;x.lineWidth=lw*.75;x.font='700 '+FS+'px Inter,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';
    var arw=function(x1,y1,x2,y2){var a=Math.atan2(y2-y1,x2-x1),k=FS*.5;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();[[x1,y1,a],[x2,y2,a+Math.PI]].forEach(function(q2){x.beginPath();x.moveTo(q2[0],q2[1]);x.lineTo(q2[0]+Math.cos(q2[2]+.45)*k,q2[1]+Math.sin(q2[2]+.45)*k);x.lineTo(q2[0]+Math.cos(q2[2]-.45)*k,q2[1]+Math.sin(q2[2]-.45)*k);x.closePath();x.fill()})};
    var by=oy+bh+FS*1.6;arw(ox,by,ox+bw,by);x.fillText('En '+w+' cm',ox+bw/2,by+FS*1.2);
    if(g>0){var kg=Math.min(g,w*.45)*pw,by2=by+FS*2.6;arw(ox,by2,ox+kg,by2);arw(ox+bw-kg,by2,ox+bw,by2);x.font='600 '+(FS*.85)+'px Inter,Arial,sans-serif';x.fillText('Körük '+g,ox+kg/2,by2+FS*1.1);x.fillText('Körük '+g,ox+bw-kg/2,by2+FS*1.1)}
    var rx=ox+bw+FS*1.6;x.font='700 '+FS+'px Inter,Arial,sans-serif';arw(rx,oy,rx,oy+bh);x.translate(rx+FS*1.2,oy+bh/2);x.rotate(-Math.PI/2);x.fillText('Boy '+h+' cm',0,0);x.restore()}
  return {s:ph,ar:ar,pr:pr2,o:{T:w,Ht:h,pa:[mx,ATP_MOUTH*h+2.5,w-mx,h-mb]},ox:ox,oy:oy,bw:bw,bh:bh}}
/* Fotoğraf tabanlı el geçmeli ve kulplu poşet (15 Aralık): baskısız gerçek poşet fotoğrafından gölge haritası; renk ve baskı üstüne */
var PHB={elgecme:{src:'elgecme-foto.webp',hole:.157,r:[.6,1.1]},kulplu:{src:'kulplu-foto.webp',bt:.232,r:[1.3,2.4],hx:[.28,.44]},kulpluD:{src:'kulplu-dikey-foto.webp',bt:.152,ht:.002,r:[.6,1.1],hx:[.29,.40]}};
/* kulplu: en/boy oranına göre yatay ya da dikey fotoğraf tabanı */
function phbKey(opt){return opt.tip==='kulplu'&&opt.w/Math.max(1,opt.h)<1.15?'kulpluD':opt.tip}
(function(){Object.keys(PHB).forEach(function(k){var P=PHB[k],im=new Image();im.onload=function(){try{
  var W=im.naturalWidth,H=im.naturalHeight,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');x.drawImage(im,0,0);var d=x.getImageData(0,0,W,H),p=d.data;
  var sh=x.createImageData(W,H),gl=x.createImageData(W,H),mk=x.createImageData(W,H),s=sh.data,g=gl.data,m=mk.data;
  for(var i=0;i<p.length;i+=4){var L=p[i],a=p[i+3],v=Math.min(255,Math.round(L/246*255));s[i]=s[i+1]=s[i+2]=v;s[i+3]=255;var gg=Math.max(0,Math.min(1,(L-234)/18));g[i]=g[i+1]=g[i+2]=255;g[i+3]=Math.round(gg*170);m[i]=m[i+1]=m[i+2]=0;m[i+3]=a}
  function cvOf(id){var q=document.createElement('canvas');q.width=W;q.height=H;q.getContext('2d').putImageData(id,0,0);return q}
  P.shade=cvOf(sh);P.gloss=cvOf(gl);P.mask=cvOf(mk);P.ready=true;(P.wait||[]).forEach(function(cv){if(cv._phOpt)drawTaslak(cv,cv._phOpt)});P.wait=[]}catch(e){}};im.src=R+'assets/urun/'+P.src})})();
function phbOk(opt){var P=PHB[phbKey(opt)];if(!P||opt.vector||opt.dims)return false;var r=opt.w/Math.max(1,opt.h);return r>=P.r[0]-.15&&r<=P.r[1]+.2}
function drawPhotoBag(cv,opt){var P=PHB[phbKey(opt)];
  var CW=(opt.size||[900,900])[0],CH=(opt.size||[900,900])[1];if(cv.width!==CW||cv.height!==CH){cv.width=CW;cv.height=CH}
  var x=cv.getContext('2d'),w=Math.max(1,opt.w),h=Math.max(1,opt.h),r=clampN(w/h,P.r[0],P.r[1]),bt=P.bt||0,pad=opt.big?Math.max(14,CW*.02):Math.max(24,CW*.04);
  var pl=pad,prr=pad,pt=pad,pb=pad+CH*.04,bodyH=Math.min((CH-pt-pb)*(1-bt),(CW-pl-prr)/r),bw=bodyH*r,th=bodyH/(1-bt),ox=pl+(CW-pl-prr-bw)/2,oy=pt+(CH-pt-pb-th)/2,by=oy+th*bt;
  x.clearRect(0,0,CW,CH);
  if(!opt.nosh){x.save();var sg=x.createRadialGradient(CW/2,oy+th+CH*.012,1,CW/2,oy+th+CH*.012,bw*.55);sg.addColorStop(0,'rgba(25,27,69,.22)');sg.addColorStop(1,'rgba(25,27,69,0)');x.fillStyle=sg;x.beginPath();x.ellipse(CW/2,oy+th+CH*.012,bw*.55,CH*.022,0,0,Math.PI*2);x.fill();x.restore()}
  var pw=bw/w,ph=bodyH/h,mx=Math.min(5,w*.15),mb=Math.min(5,h*.12),top=opt.tip==='elgecme'?P.hole*h+2.2:Math.min(3,h*.12);
  var ar={x0:ox+mx*pw,x1:ox+(w-mx)*pw,y0:by+top*ph,y1:by+(h-mb)*ph,ppc:ph};ar.wcm=(ar.x1-ar.x0)/pw;ar.hcm=(ar.y1-ar.y0)/ph;
  var pr2=opt.print?opt.print(ar,CW,CH):null;
  var t=document.createElement('canvas');t.width=Math.max(1,Math.round(bw));t.height=Math.max(1,Math.round(th));var q=t.getContext('2d');
  q.fillStyle=opt.body||'#FFFFFF';q.fillRect(0,0,t.width,t.height);if(bt&&opt.handle){q.fillStyle=opt.handle;var hx=P.hx||[.28,.44];q.fillRect(t.width*hx[0],0,t.width*hx[1],t.height*(bt-(P.ht||.012)))}
  q.globalCompositeOperation='multiply';q.drawImage(P.shade,0,0,t.width,t.height);
  q.globalCompositeOperation='source-over';if(pr2&&pr2.c){q.drawImage(pr2.c,-ox,-oy)}
  q.globalCompositeOperation='multiply';q.globalAlpha=.6;q.drawImage(P.shade,0,0,t.width,t.height);q.globalAlpha=1;
  q.globalCompositeOperation='source-over';q.globalAlpha=hexL(opt.body||'#FFFFFF')>.6?.25:.7;q.drawImage(P.gloss,0,0,t.width,t.height);q.globalAlpha=1;
  q.globalCompositeOperation='destination-in';q.drawImage(P.mask,0,0,t.width,t.height);
  if(opt.nosh)x.drawImage(t,ox,oy);else{x.save();x.shadowColor='rgba(25,27,69,.16)';x.shadowBlur=Math.max(8,CW/60);x.shadowOffsetY=CW/180;x.drawImage(t,ox,oy);x.restore()}
  var Ht=th/ph,off=th*bt/ph;
  return {s:ph,ar:ar,pr:pr2,o:{T:w,Ht:Ht,top:off,pa:[mx,off+top,w-mx,off+h-mb]},ox:ox,oy:oy,bw:bw,bh:th}}
/* opt: {tip,w,g,h,ust,body,handle,dims:bool,area:bool,print:fn(ar,s,cw,ch)->canvas|null, size:[px,px]} */
function drawTaslak(cv,opt){
  if(opt.tip==='atlet'&&!opt.vector){if(ATP.ready)return drawAtletPhoto(cv,opt);cv._atpOpt=opt;if(ATP.wait.indexOf(cv)<0)ATP.wait.push(cv)}
  if(phbOk(opt)){var P_=PHB[phbKey(opt)];if(P_.ready)return drawPhotoBag(cv,opt);cv._phOpt=opt;P_.wait=P_.wait||[];if(P_.wait.indexOf(cv)<0)P_.wait.push(cv)}
  var CW=(opt.size||[900,900])[0],CH=(opt.size||[900,900])[1];if(cv.width!==CW||cv.height!==CH){cv.width=CW;cv.height=CH}
  var x=cv.getContext('2d'),w=Math.max(1,opt.w),h=Math.max(1,opt.h),g=Math.max(0,opt.g||0),o=tGeom(opt.tip,w,g,opt.ust==='bant5'?h+5:h,opt.ust);
  var FS=Math.max(16,CW/27),pl=opt.dims?FS*1.5:30,pr=opt.dims?FS*3.6:30,pt=30,pb=opt.dims?FS*(o.KG>0?6.1:(o.G>0||((opt.tip==='kulplu'||opt.tip==='duz')&&g>0))?4.9:3.4):30;
  var s=Math.min((CW-pl-pr)/o.T,(CH-pt-pb)/o.Ht),ox=pl+((CW-pl-pr)-o.T*s)/2,oy=pt+((CH-pt-pb)-o.Ht*s)/2;
  var body=opt.body||'#FFFFFF',dark=hexL(body)<.25,wh=hexL(body)>.97,ink='#191B45',lw=Math.max(2,CW/360);
  x.clearRect(0,0,CW,CH);x.save();x.lineJoin='round';x.lineCap='round';
  /* gövde */
  var bodyP=function(){tPath(x,o.body,s,ox,oy);if(o.hole){var hb=o.hole;rrect(x,ox+hb[0]*s,oy+hb[1]*s,hb[2]*s,hb[3]*s,hb[3]*s/2)}if(o.ell){x.moveTo(ox+(o.ell[0]+o.ell[2])*s,oy+o.ell[1]*s);x.ellipse(ox+o.ell[0]*s,oy+o.ell[1]*s,o.ell[2]*s,o.ell[3]*s,0,0,Math.PI*2)}};
  bodyP();x.fillStyle=body;x.fill('evenodd');
  /* gövde içine kırp: körük, çizgiler, baskı */
  x.save();bodyP();x.clip('evenodd');
  var soft=wh?'#F3F4F3':shade(body,.95);
  if(o.strip){var sp=o.strip;x.fillStyle=soft;x.fillRect(ox+sp[0]*s,oy+sp[1]*s,sp[2]*s,sp[3]*s);x.strokeStyle=dark?'rgba(255,255,255,.18)':'rgba(25,27,69,.10)';x.lineWidth=lw*.6;x.beginPath();x.moveTo(ox+sp[0]*s,oy+sp[1]*s);x.lineTo(ox+sp[0]*s,oy+(sp[1]+sp[3])*s);x.moveTo(ox+(sp[0]+sp[2])*s,oy+sp[1]*s);x.lineTo(ox+(sp[0]+sp[2])*s,oy+(sp[1]+sp[3])*s);x.stroke()}
  if(o.band){var bd=o.band;x.fillStyle=soft;x.fillRect(ox+bd[0]*s,oy+bd[1]*s,bd[2]*s,bd[3]*s)}
  if(o.tak&&opt.takviye){var tk=o.tak;x.fillStyle=soft;x.fillRect(ox+tk[0]*s,oy+tk[1]*s,tk[2]*s,tk[3]*s)}
  if(o.G>0){x.fillStyle=wh?'#F1EEE6':shade(body,.95);x.fillRect(ox,oy,o.G*s,o.Ht*s);x.fillRect(ox+(o.T-o.G)*s,oy,o.G*s,o.Ht*s)}
  if(o.flap){x.fillStyle=wh?'#EEEBE2':shade(body,.93);x.fillRect(ox,oy,o.T*s,o.flap*s)}
  var sub=dark?'rgba(255,255,255,.35)':'rgba(25,27,69,.28)';x.strokeStyle=sub;x.lineWidth=lw*.7;
  (o.lines||[]).forEach(function(l){x.beginPath();x.moveTo(ox+l[0][0]*s,oy+l[0][1]*s);x.lineTo(ox+l[1][0]*s,oy+l[1][1]*s);x.stroke()});
  x.setLineDash([lw*3,lw*3]);(o.folds||[]).forEach(function(l){x.beginPath();x.moveTo(ox+l[0][0]*s,oy+l[0][1]*s);x.lineTo(ox+l[1][0]*s,oy+l[1][1]*s);x.stroke()});x.setLineDash([]);
  if(o.zip){x.strokeStyle=dark?'rgba(255,255,255,.55)':'rgba(25,27,69,.45)';x.lineWidth=lw*1.6;x.beginPath();x.moveTo(ox+.6*s,oy+o.zip*s);x.lineTo(ox+(o.T-.6)*s,oy+o.zip*s);x.stroke()}
  var ar={x0:ox+o.pa[0]*s,y0:oy+o.pa[1]*s,x1:ox+o.pa[2]*s,y1:oy+o.pa[3]*s,ppc:s,wcm:o.pa[2]-o.pa[0],hcm:o.pa[3]-o.pa[1]};
  var pr2=opt.print?opt.print(ar,CW,CH):null;if(pr2&&pr2.c)x.drawImage(pr2.c,0,0);
  x.restore();
  /* dış hat */
  tPath(x,o.body,s,ox,oy);x.strokeStyle=ink;x.lineWidth=lw;x.stroke();
  if(o.ell){x.beginPath();x.ellipse(ox+o.ell[0]*s,oy+o.ell[1]*s,o.ell[2]*s,o.ell[3]*s,0,0,Math.PI*2);x.lineWidth=lw*.7;x.stroke();x.lineWidth=lw}
  if(o.perf){x.save();x.setLineDash([lw*3.2,lw*2.6]);x.strokeStyle=ink;x.lineWidth=lw*.8;x.beginPath();x.moveTo(ox,oy+o.perf*s);x.lineTo(ox+o.T*s,oy+o.perf*s);x.stroke();x.restore()}
  if(o.roll){var rl=o.roll,rx0=ox+rl[0]*s,ry0=oy+rl[1]*s,rw=rl[2]*s,rh=rl[3]*s,ew=rh*.22,rg=x.createLinearGradient(0,ry0,0,ry0+rh);rg.addColorStop(0,shade(body,.9));rg.addColorStop(.4,body);rg.addColorStop(1,shade(body,.82));
    x.beginPath();x.moveTo(rx0+ew,ry0);x.lineTo(rx0+rw-ew,ry0);x.ellipse(rx0+rw-ew,ry0+rh/2,ew,rh/2,0,-Math.PI/2,Math.PI/2);x.lineTo(rx0+ew,ry0+rh);x.ellipse(rx0+ew,ry0+rh/2,ew,rh/2,0,Math.PI/2,Math.PI*1.5);x.closePath();x.fillStyle=rg;x.fill();x.strokeStyle=ink;x.lineWidth=lw;x.stroke();
    x.beginPath();x.ellipse(rx0+rw-ew,ry0+rh/2,ew,rh/2,0,0,Math.PI*2);x.fillStyle=shade(body,.93);x.fill();x.stroke();x.beginPath();x.ellipse(rx0+rw-ew,ry0+rh/2,ew*.42,rh*.2,0,0,Math.PI*2);x.fillStyle='#3A3F45';x.fill()}
  if(o.hole){var hb2=o.hole;x.beginPath();rrect(x,ox+hb2[0]*s,oy+hb2[1]*s,hb2[2]*s,hb2[3]*s,hb2[3]*s/2);x.stroke()}
  /* kulplu: kulp + yamalar */
  if(o.handle){var H=o.handle,hc=opt.handle||'#2E2D2C',X0=ox+H.x*s,X1=ox+(H.x+H.L)*s,Yb=oy+H.y*s,Yt=oy+(H.y-H.H)*s,sw=H.sw*s,c=sw*1.05,ir=sw*.45;
    x.beginPath();x.moveTo(X0,Yb);x.lineTo(X0,Yt+c);x.lineTo(X0+c,Yt);x.lineTo(X1-c,Yt);x.lineTo(X1,Yt+c);x.lineTo(X1,Yb);x.closePath();
    var ix0=X0+sw,ix1=X1-sw,iy0=Yt+sw*.9;x.moveTo(ix0,Yb);x.lineTo(ix0,iy0+ir);x.quadraticCurveTo(ix0,iy0,ix0+ir,iy0);x.lineTo(ix1-ir,iy0);x.quadraticCurveTo(ix1,iy0,ix1,iy0+ir);x.lineTo(ix1,Yb);x.closePath();
    x.fillStyle=hc;x.fill('evenodd');x.strokeStyle=hexL(hc)<.3?'rgba(25,27,69,.9)':ink;x.lineWidth=lw*.8;x.stroke()}
  /* ölçü okları */
  if(opt.dims){var nv='#2B3787',fs=FS;x.strokeStyle=nv;x.fillStyle=nv;x.lineWidth=lw*.75;x.font='700 '+fs+'px Inter,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';
    var arw=function(x1,y1,x2,y2){var a=Math.atan2(y2-y1,x2-x1),k=fs*.5;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();[[x1,y1,a],[x2,y2,a+Math.PI]].forEach(function(q){x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[0]+Math.cos(q[2]+.45)*k,q[1]+Math.sin(q[2]+.45)*k);x.lineTo(q[0]+Math.cos(q[2]-.45)*k,q[1]+Math.sin(q[2]-.45)*k);x.closePath();x.fill()})};
    var by=oy+o.Ht*s+fs*1.6;arw(ox+o.G*s,by,ox+(o.T-o.G)*s,by);x.fillText('En '+w+' cm',ox+o.T*s/2,by+fs*1.2);
    if(o.KG>0){var by2=by+fs*2.6;arw(ox,by2,ox+o.KG*s,by2);arw(ox+(o.T-o.KG)*s,by2,ox+o.T*s,by2);x.font='600 '+(fs*.85)+'px Inter,Arial,sans-serif';x.fillText('Körük '+g,ox+o.KG*s/2,by2+fs*1.1);x.fillText('Körük '+g,ox+(o.T-o.KG/2)*s,by2+fs*1.1);x.font='700 '+fs+'px Inter,Arial,sans-serif'}
    if(o.G>0){arw(ox,by,ox+o.G*s,by);arw(ox+(o.T-o.G)*s,by,ox+o.T*s,by);x.fillText('Körük '+g,ox+o.G*s/2,by+fs*2.5);x.fillText(String(g),ox+(o.T-o.G/2)*s,by+fs*2.5)}
    var f5=opt.ust==='bant5'&&o.flap,t0=f5?o.flap:(o.top||0),rx=ox+o.T*s+fs*1.6;arw(rx,oy+t0*s,rx,oy+o.Ht*s);if(f5){var lx5=ox-fs*.9;arw(lx5,oy,lx5,oy+o.flap*s);x.textAlign='right';x.fillText('+5 cm',lx5-fs*.4,oy+o.flap*s/2);x.textAlign='center'}x.save();x.translate(rx+fs*1.2,oy+(t0+o.Ht)*s/2);x.rotate(-Math.PI/2);x.fillText('Boy '+h+' cm',0,0);x.restore();
    if(o.perf){x.font='600 '+(fs*.75)+'px Inter,Arial,sans-serif';x.textAlign='right';x.fillText('Perfore',ox-fs*.4,oy+o.perf*s);x.textAlign='center';x.font='700 '+fs+'px Inter,Arial,sans-serif'}
    if(opt.tip==='kulplu'&&g>0){x.font='600 '+(fs*.85)+'px Inter,Arial,sans-serif';x.fillText('Dip körüğü '+g+' cm',ox+o.T*s/2,by+fs*2.6)}if(opt.tip==='duz'&&g>0){x.font='600 '+(fs*.85)+'px Inter,Arial,sans-serif';x.fillText('Yan körükler '+g+' + '+g+' cm',ox+o.T*s/2,by+fs*2.6)}}
  x.restore();
  return {s:s,ar:ar,pr:pr2,o:o,ox:ox,oy:oy}}
/* renk uyumu önerileri (poşet → önerilen kulplar) */
var PAIR={'Beyaz':['Siyah','Lacivert','Kırmızı'],'Krem':['Altın','Siyah','Lacivert'],'Sarı':['Siyah','Kırmızı','Lacivert'],'Turuncu':['Siyah','Beyaz','Lacivert'],'Kırmızı':['Sarı','Beyaz','Siyah'],'Yeşil':['Beyaz','Sarı','Siyah'],'Mavi':['Beyaz','Sarı','Lacivert'],'Lacivert':['Beyaz','Sarı','Altın'],'Siyah':['Altın','Kırmızı','Beyaz']};
var PAIRTXT={'Beyaz':'Beyaz poşette siyah ya da lacivert kulp kurumsal durur; logonuzun rengine uyan bir kulp da çok iyi bir seçim.','Krem':'Krem poşette altın ya da siyah kulp doğal ve şık bir görünüm verir.','Sarı':'Sarı poşette siyah ya da kırmızı kulp enerjik ve dikkat çekici durur.','Turuncu':'Turuncu poşette siyah ya da beyaz kulp rengi dengeler.','Kırmızı':'Kırmızı poşette sarı kulp canlı ve dikkat çekici, beyaz kulp ise ferah durur.','Yeşil':'Yeşil poşette beyaz ya da sarı kulp doğal ve taze bir his verir.','Mavi':'Mavi poşette beyaz ya da sarı kulp net bir kontrast yaratır.','Lacivert':'Lacivert poşette beyaz ya da altın kulp prestijli ve kurumsal görünür.','Siyah':'Siyah poşette altın ya da kırmızı kulp lüks ve güçlü bir görünüm verir.'};
var CLASH={'Kırmızı|Yeşil':1,'Yeşil|Kırmızı':1,'Mavi|Yeşil':1,'Yeşil|Mavi':1,'Turuncu|Kırmızı':1,'Kırmızı|Turuncu':1,'Lacivert|Siyah':1,'Siyah|Lacivert':1};
function nearestOf(pal,hex){var best=pal[0],bd=1e9,a=hexRGB(hex);pal.forEach(function(k){var b=hexRGB(k[1]),dd=Math.pow(a[0]-b[0],2)+Math.pow(a[1]-b[1],2)+Math.pow(a[2]-b[2],2);if(dd<bd){bd=dd;best=k}});return best}
function hexL(h){if(h.charAt(0)!=='#')return .9;var c=[1,3,5].map(function(i){var v=parseInt(h.substr(i,2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function cr(a,b){var x=hexL(a),y=hexL(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function logoColor(src,cb){var im=new Image();im.onload=function(){try{var cv=document.createElement('canvas'),s=48;cv.width=cv.height=s;var x=cv.getContext('2d');x.drawImage(im,0,0,s,s);var d=x.getImageData(0,0,s,s).data,bins={},best=null,bn=0;
  for(var i=0;i<d.length;i+=4){if(d[i+3]<128)continue;var r=d[i],g=d[i+1],b=d[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx>235&&mn>225)continue;var k=(r>>5)+','+(g>>5)+','+(b>>5);bins[k]=(bins[k]||0)+1;if(bins[k]>bn){bn=bins[k];best=[r,g,b]}}
  cb(best?'#'+best.map(function(v){return ('0'+v.toString(16)).slice(-2)}).join(''):null)}catch(e){cb(null)}};im.src=src}

/* logo hazırlama: kenarlardan tek renk arka planı bul ve şeffaflaştır */
function prepLogo(src,cb){var im=new Image();im.onload=function(){try{
  var W=im.naturalWidth,H=im.naturalHeight,sc=Math.min(1,900/Math.max(W,H));W=Math.round(W*sc);H=Math.round(H*sc);
  var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');x.drawImage(im,0,0,W,H);var id=x.getImageData(0,0,W,H),d=id.data;
  var edge=[],trans=0,i;function px(xx,yy){var k=(yy*W+xx)*4;return[d[k],d[k+1],d[k+2],d[k+3]]}
  for(i=0;i<W;i+=2){edge.push(px(i,0));edge.push(px(i,H-1))}for(i=0;i<H;i+=2){edge.push(px(0,i));edge.push(px(W-1,i))}
  edge.forEach(function(p){if(p[3]<20)trans++});
  if(trans>edge.length*.5)return cb(im,{bg:'seffaf'});
  var bins={},best=null,bn=0;edge.forEach(function(p){var k=(p[0]>>4)+','+(p[1]>>4)+','+(p[2]>>4);bins[k]=(bins[k]||0)+1;if(bins[k]>bn){bn=bins[k];best=p}});
  if(bn<edge.length*.6)return cb(im,{bg:'karisik'});
  var br=best[0],bg=best[1],bb=best[2],T=46,seen=new Uint8Array(W*H),st=[];
  function near(k){var dr=d[k]-br,dg=d[k+1]-bg,db=d[k+2]-bb;return dr*dr+dg*dg+db*db<T*T*3}
  for(i=0;i<W;i++){st.push(i);st.push((H-1)*W+i)}for(i=0;i<H;i++){st.push(i*W);st.push(i*W+W-1)}
  while(st.length){var p=st.pop();if(seen[p])continue;var k=p*4;if(!near(k))continue;seen[p]=1;d[k+3]=0;var xx=p%W,yy=(p/W)|0;
    if(xx>0)st.push(p-1);if(xx<W-1)st.push(p+1);if(yy>0)st.push(p-W);if(yy<H-1)st.push(p+W)}
  for(p=0;p<W*H;p++){if(seen[p])continue;k=p*4;var xx2=p%W,yy2=(p/W)|0,nb=0;if(xx2>0&&seen[p-1])nb++;if(xx2<W-1&&seen[p+1])nb++;if(yy2>0&&seen[p-W])nb++;if(yy2<H-1&&seen[p+W])nb++;if(nb){var dr=d[k]-br,dg=d[k+1]-bg,db=d[k+2]-bb,dist=Math.sqrt((dr*dr+dg*dg+db*db)/3);if(dist<T*2)d[k+3]=Math.round(255*Math.min(1,(dist-T*.5)/(T*1.5)))}}
  x.putImageData(id,0,0);var mnx=W,mny=H,mxx=0,mxy=0;for(var yy3=0;yy3<H;yy3++)for(var xx3=0;xx3<W;xx3++)if(d[(yy3*W+xx3)*4+3]>16){if(xx3<mnx)mnx=xx3;if(xx3>mxx)mxx=xx3;if(yy3<mny)mny=yy3;if(yy3>mxy)mxy=yy3}
  if(mxx>mnx&&mxy>mny){var cw=mxx-mnx+1,ch=mxy-mny+1,c2=document.createElement('canvas');c2.width=cw;c2.height=ch;c2.getContext('2d').drawImage(c,mnx,mny,cw,ch,0,0,cw,ch);c=c2}
  var out=new Image();out.onload=function(){cb(out,{bg:(br>235&&bg>235&&bb>235)?'beyaz':'renkli',orig:im})};out.src=c.toDataURL('image/png');
}catch(e){cb(im,{bg:'hata'})}};im.src=src}
function logoMsg(info){if(!info)return '';return {seffaf:'Logonuz şeffaf arka planlı, olduğu gibi kullanıldı.',beyaz:'Logonuzun beyaz arka planı otomatik kaldırıldı.',renkli:'Logonuzun renkli arka planı otomatik kaldırıldı. Sonuç beklediğiniz gibi değilse orijinali kullanabilirsiniz.',karisik:'Logonuzun arka planı tek renk olmadığı için kaldıramadık. En iyi sonuç için şeffaf arka planlı PNG yükleyin; şimdilik kutu olarak gösteriyoruz.',hata:''}[info.bg]||''}
function swatches(cur){return '<div class="swatches">'+COLS.map(function(c){return '<button type="button" data-color="'+c[0]+'" class="'+(cur===c[0]?'on':'')+'" aria-pressed="'+(cur===c[0])+'"><i style="background:'+c[1]+'"></i>'+c[0]+'</button>'}).join('')+'</div>'}

function sizeStr(o){return o.w+'+'+o.g+'+'+o.g+' x '+o.h+' cm'}
var PHOTOS={atlet:null};
var INKS=[['Lacivert','#2B3787'],['Siyah','#1E1E1E'],['Beyaz','#FFFFFF'],['Kırmızı','#C62828'],['Yeşil','#2E7D32'],['Mavi','#1565C0'],['Altın','#B08A2E']];
var BAG='M40 30Q40 18 52 18L88 18Q96 18 96 30L96 92Q96 128 150 128Q204 128 204 92L204 30Q204 18 212 18L248 18Q260 18 260 30L265 352Q265 368 249 368L51 368Q35 368 35 352Z';
function bagRender(hex,clear,ink,logo,showPrint){
  if(PHOTOS.atlet){ // gerçek fotoğraf modu
    var m='-webkit-mask-image:url('+PHOTOS.atlet+');mask-image:url('+PHOTOS.atlet+');-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center';
    return '<img src="'+PHOTOS.atlet+'" alt="" style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:contain">'+
      '<div style="position:absolute;top:0;left:0;background:'+hex+';mix-blend-mode:multiply;opacity:'+(clear?0.25:1)+';'+m+'"></div>'+
      (logo?'<img src="'+logo+'" alt="Logonuz" style="position:absolute;left:33%;top:50%;width:34%;height:28%;object-fit:contain;mix-blend-mode:multiply">':'');
  }
  var o=clear?0.42:1, fill=clear?'#DDEBF2':hex;
  var s='<svg width="100%" height="100%" viewBox="0 0 300 380" role="img" aria-label="Atlet poşet önizlemesi"><defs>'+
   '<clipPath id="bc"><path d="'+BAG+'"/></clipPath>'+
   '<linearGradient id="sheen" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".14" stop-color="#000" stop-opacity=".02"/><stop offset=".38" stop-color="#fff" stop-opacity=".38"/><stop offset=".55" stop-color="#fff" stop-opacity=".06"/><stop offset=".86" stop-color="#000" stop-opacity=".03"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>'+
   '<linearGradient id="vsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>'+
   '<filter id="bl"><feGaussianBlur stdDeviation="2.2"/></filter><filter id="bl2"><feGaussianBlur stdDeviation="6"/></filter></defs>'+
   '<ellipse cx="150" cy="372" rx="120" ry="8" fill="#191B45" opacity=".12" filter="url(#bl2)"/>'+
   '<path d="'+BAG+'" fill="'+fill+'" fill-opacity="'+o+'"/>'+
   '<g clip-path="url(#bc)">'+
     '<rect x="0" y="0" width="300" height="380" fill="url(#sheen)"/><rect x="0" y="0" width="300" height="380" fill="url(#vsh)"/>'+
     '<rect x="35" y="0" width="22" height="380" fill="#000" opacity=".07"/><rect x="243" y="0" width="22" height="380" fill="#000" opacity=".07"/>'+
     '<g fill="none" stroke-linecap="round" filter="url(#bl)">'+
       '<path d="M60 40Q70 80 64 120M236 40Q228 82 238 124M110 150Q140 210 120 300M190 160Q170 230 196 330M70 250Q120 270 150 330M232 220Q210 270 220 350" stroke="#000" stroke-opacity=".10" stroke-width="5"/>'+
       '<path d="M66 44Q76 82 70 120M230 44Q222 84 232 122M116 150Q146 212 126 300M196 160Q176 232 202 330M74 246Q124 266 154 326" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>'+
     '</g>'+
     '<path d="M35 354L265 354" stroke="#000" stroke-opacity=".12" stroke-width="2" stroke-dasharray="3 3"/>'+
   '</g>'+
   '<path d="'+BAG+'" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="1.5"/>';
  if(logo) s+='<image href="'+logo+'" xlink:href="'+logo+'" x="95" y="180" width="110" height="110" preserveAspectRatio="xMidYMid meet" style="mix-blend-mode:multiply"/>';
  else if(showPrint) s+='<g opacity=".92"><path d="M128 238c0-26 16-40 42-40 0 26-16 40-42 40z" fill="'+ink+'"/><path d="M130 236c10-12 20-22 34-32" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/><text x="150" y="272" text-anchor="middle" font-family="Plus Jakarta Sans,Inter,sans-serif" font-weight="800" font-size="19" fill="'+ink+'">FİRMA ADI</text><text x="150" y="292" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="'+ink+'">0212 000 00 00</text></g>';
  return s+'</svg>';
}
/* Ürün ikonları (48x48, çizgi) — gerçek ürün fotoğrafları gelince bunların yerini alabilir */
var IC={
 ruloatlet:'<path d="M12 12h31v7h-10a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h10v7H12"/><path d="M20 12v24" stroke-dasharray="2 2.2" opacity=".65"/><rect x="4" y="8" width="9" height="32" rx="4.5" fill="#fff"/><ellipse cx="8.5" cy="12" rx="4.5" ry="2" opacity=".7"/>',
 fcebi:'<rect x="9" y="8" width="30" height="32" rx="2"/><path d="M15 16h18M15 22h18M15 28h11" opacity=".55"/><path d="M9 31h30" stroke-dasharray="2 2.5"/>',
 atlet:'<path d="M8 43L9.5 17 11.5 5h7l.7 9c1.3 7 8.3 7 9.6 0l.7-9h7l2 12L38.5 43z"/><path d="M11.5 10h7M29.5 10h7M8.5 39h30" opacity=".5"/>',
 elgecme:'<rect x="12" y="7" width="24" height="35" rx="2"/><rect x="19" y="12" width="10" height="4" rx="2"/>',
 kulplu:'<rect x="10" y="18" width="28" height="24" rx="2"/><path d="M17 18c0-9 14-9 14 0"/>',
 kargo:'<rect x="7" y="12" width="34" height="26" rx="2"/><path d="M7 14l17 12 17-12"/><path d="M30 33h6" opacity=".5"/>',
 rulo:'<ellipse cx="15" cy="24" rx="5" ry="12"/><path d="M15 12h16M15 36h16"/><path d="M31 12a5 12 0 0 1 0 24"/><path d="M31 36v6h10V28" opacity=".6"/>',
 ekmek:'<path d="M17 5h14v38H17z"/><path d="M17 11h14" opacity=".5"/><path d="M21 20c2-2 4-2 6 0M21 27c2-2 4-2 6 0M21 34c2-2 4-2 6 0" opacity=".6"/>',
 bakliyat:'<path d="M15 14c-4 9-4 19 0 28h18c4-9 4-19 0-28z"/><path d="M15 14l3-6h12l3 6"/><circle cx="21" cy="30" r="1.6"/><circle cx="27" cy="26" r="1.6"/><circle cx="26" cy="34" r="1.6"/>',
 buz:'<rect x="12" y="10" width="24" height="32" rx="3"/><path d="M18 22l4 4-4 4M30 22l-4 4 4 4M24 18v16" opacity=".6"/>',
 aski:'<path d="M24 11a3 3 0 1 1 3-3"/><path d="M24 11v3L9 23h30L24 14"/><path d="M11 23v19h26V23"/>',
 hali:'<circle cx="15" cy="30" r="7"/><circle cx="15" cy="30" r="2.5"/><path d="M15 23h24v14H15"/>',
 opp:'<rect x="10" y="14" width="28" height="28" rx="2"/><path d="M10 14l4-6h20l4 6"/><path d="M19 24l5 4 5-4" opacity=".6"/>',
 kilitli:'<rect x="10" y="9" width="28" height="33" rx="2"/><path d="M10 16h28"/><path d="M13 12.5h22" stroke-dasharray="2 2" opacity=".6"/>',
 bardak:'<path d="M14 10h20l-3 32H17z"/><path d="M13 10h22" stroke-width="3"/><path d="M16 22h16" opacity=".5"/>',
 lastik:'<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="7"/><path d="M24 8v5M24 35v5M8 24h5M35 24h5" opacity=".5"/>',
 ekmeklik:'<path d="M6 30c0-9 8-15 18-15s18 6 18 15v4c0 2-1 3-3 3H9c-2 0-3-1-3-3z"/><path d="M16 20l3 6M23 18l3 7M30 19l3 6" opacity=".6"/>',
 simit:'<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="6"/><path d="M14 16l1 1M20 11l.5 1M29 11l-.5 1M34 16l-1 1M37 24h-1M11 24h1M15 32l1-1M33 32l-1-1" opacity=".7"/>',
 pasta:'<path d="M8 40V27l32-11v24z"/><path d="M8 27l32-11M8 33l32-9" opacity=".55"/><path d="M33 14c0-3 2-5 2-5s2 2 2 5"/>',
 baklava:'<path d="M24 8l14 16-14 16-14-16z"/><path d="M24 14l9 10-9 10-9-10z" opacity=".55"/>',
 bobin:'<ellipse cx="24" cy="12" rx="13" ry="4"/><path d="M11 12v24c0 2 6 4 13 4s13-2 13-4V12"/><ellipse cx="24" cy="12" rx="4" ry="1.3"/>'
};
function icon(k,size,col){return '<svg width="'+(size||28)+'" height="'+(size||28)+'" viewBox="0 0 48 48" fill="none" stroke="'+(col||'#2B3787')+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'}

/* ---------- hafif hareketler: kaydırınca belirme, sayaçlar ---------- */
var calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window&&!calm){
  var rv=document.querySelectorAll('.sec .h2, .sec .eyebrow, .card, .cat, .dcard, .mapwrap, .faq, .cta, .dstage, .dctl, .qform');
  Array.prototype.forEach.call(rv,function(el){var sib=el.parentNode?Array.prototype.indexOf.call(el.parentNode.children,el):0;el.classList.add('rv');el.style.transitionDelay=Math.min(sib,6)*60+'ms'});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  Array.prototype.forEach.call(rv,function(el){io.observe(el)});
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,to=+el.getAttribute('data-to'),fr=+(el.getAttribute('data-from')||0),t0=null;
    function step(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1400);p=1-Math.pow(1-p,3);el.textContent=Math.round(fr+(to-fr)*p);if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)})},{threshold:.6});
  Array.prototype.forEach.call(document.querySelectorAll('.count'),function(el){co.observe(el)});
}

/* ---------- her an erişilebilen Teklif Al paneli ---------- */
(function(){var qt=$('#qtab'),qp=$('#qpop');if(!qt||!qp)return;
  var hero=$('.asist'),closed=false;try{closed=sessionStorage.getItem('eprQ')==='0'}catch(e){}
  function open(v){qp.classList.toggle('show',v);qt.setAttribute('aria-expanded',v);qt.classList.toggle('hide',v);if(window.innerWidth<=760)document.documentElement.style.overflow=v?'hidden':''}
  function vis(){var past=!hero||hero.getBoundingClientRect().bottom<0;qt.classList.toggle('in',past);if(window.innerWidth>760){if(!past){qp.classList.remove('show');qt.classList.remove('hide')}}}
  qt.addEventListener('click',function(){open(true)});
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-qclose]')){open(false);closed=true;try{sessionStorage.setItem('eprQ','0')}catch(x){}}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&qp.classList.contains('show'))open(false)});
  window.addEventListener('scroll',vis,{passive:true});window.addEventListener('resize',vis);vis();
  Array.prototype.forEach.call(document.querySelectorAll('.mbar .pri'),function(a){a.addEventListener('click',function(e){e.preventDefault();open(true)})});
})();

var EP=window.EPR_P||[];var EMRE=/^\S+@\S+\.\S+$/;var NOTICE='<div class="pnote" role="note"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8h.01M11 12h1v5h1"/></svg><span><b>Bu bir önizlemedir.</b> Görseller temsilidir; nihai tasarım, renk tonları ve baskı yerleşimi sipariş aşamasında tasarım ekibimizle birlikte netleştirilir.</span></div>';function purlOf(name){for(var i=0;i<EP.length;i++)if(EP[i][0]===name)return R+EP[i][1];return R+'urunler/'}
/* ---- Kg – adet hesaplayıcı (fiyat yok). Tablo modu: Eprati'nin ölçtüğü değerler; ölçü modu: film alanı × kalınlık × yoğunluk ---- */
if($('#kgcalc'))(function(){
  function P(id){for(var i=0;i<EP.length;i++)if(EP[i][4]===id)return EP[i];return null}
  var KU=P('kuru-temizleme-poseti'),HA=P('hali-poseti');
  var TB=[];if(KU&&KU[11]&&KU[11].kp)TB.push({id:'kuru',name:'Kuru temizleme poşeti',url:KU[1],unit:'adet',rows:Object.keys(KU[11].kp).map(function(k){return [k,parseFloat(KU[11].kp[k])]})});
  if(HA&&HA[9])TB.push({id:'hali',name:'Halı poşeti (rulo)',url:HA[1],unit:'metre',rows:HA[9].map(function(r){return [r[0]+' cm en · '+r[2],r[1]]})});
  var DENS={'LDPE (şeffaf)':0.92,'HDPE (hışır)':0.95},S={m:'tablo',t:0,r:0,q:'',qu:'kg',en:'',boy:'',kor:'',mik:'',mat:'LDPE (şeffaf)'};
  function n(v){v=parseFloat(String(v).replace(',','.'));return isFinite(v)&&v>0?v:0}
  function f(v,d){return v.toLocaleString('tr-TR',{maximumFractionDigits:d==null?0:d,minimumFractionDigits:0})}
  function chips(k,arr,cur){return '<div class="szchips kcchips">'+arr.map(function(a,i){var on=i===cur;return '<button type="button" data-'+k+'="'+i+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+esc(a)+'</button>'}).join('')+'</div>'}
  function seg(k,arr,cur){return '<div class="seg" role="group">'+arr.map(function(a){return '<button type="button" data-'+k+'="'+a+'" class="'+(a===cur?'on':'')+'">'+a+'</button>'}).join('')+'</div>'}
  function form(){var h='';
    if(S.m==='tablo'){var T=TB[S.t];h+='<p class="ulab">Ürün</p>'+chips('kt',TB.map(function(x){return x.name}),S.t)+
      '<p class="ulab">Ölçü</p><select class="kcsel" data-kr>'+T.rows.map(function(r,i){return '<option value="'+i+'"'+(i===S.r?' selected':'')+'>'+esc(r[0])+'</option>'}).join('')+'</select>';
      var us=['kg',T.unit];if(us.indexOf(S.qu)<0)S.qu='kg';
      h+='<p class="ulab">Miktar</p><div class="kcqty"><input type="number" inputmode="decimal" min="0" data-kq value="'+esc(S.q)+'" placeholder="ör. '+(S.qu==='kg'?(T.id==='hali'?'30':'25'):(T.id==='hali'?'1000':'1000'))+'" aria-label="Miktar">'+seg('ku',us,S.qu)+'</div>'}
    else{h+='<div class="f3 two"><label class="fld">En (cm)<input type="number" inputmode="decimal" data-kf="en" value="'+esc(S.en)+'" placeholder="ör. 60"></label><label class="fld">Boy (cm)<input type="number" inputmode="decimal" data-kf="boy" value="'+esc(S.boy)+'" placeholder="ör. 90"></label></div>'+
      '<div class="f3 two"><label class="fld">Yan körük (cm) <small>varsa</small><input type="number" inputmode="decimal" data-kf="kor" value="'+esc(S.kor)+'" placeholder="ör. 14"></label><label class="fld">Kalınlık (mikron)<input type="number" inputmode="decimal" data-kf="mik" value="'+esc(S.mik)+'" placeholder="ör. 20"></label></div>'+
      '<p class="ulab">Hammadde</p>'+seg('kd',Object.keys(DENS),S.mat)+
      '<p class="ulab">Miktar <small class="muted">isteğe bağlı</small></p><div class="kcqty"><input type="number" inputmode="decimal" min="0" data-kq value="'+esc(S.q)+'" placeholder="ör. 10000" aria-label="Miktar">'+seg('ku',['adet','kg'],S.qu==='metre'?'adet':S.qu)+'</div>'+
      '<button type="button" class="kcex" data-kex>Örnek: 60 × 90 cm, 20 mikron şeffaf</button>'}
    $('#kcform').innerHTML=h;res()}
  function card(big,lab){return '<div class="kcbig"><b>'+big+'</b><span>'+lab+'</span></div>'}
  function res(){var h='',note='';
    if(S.m==='tablo'){var T=TB[S.t],r=T.rows[S.r],per=r[1],q=n(S.q),u=T.unit;
      h+='<span class="eyebrow">'+esc(T.name)+'</span><h3>'+esc(r[0])+'</h3>'+card('1 kg ≈ '+f(per,1)+' '+u,'Eprati üretim tablosu')+
        (u==='adet'?card(f(1000/per,1)+' g','bir poşetin yaklaşık ağırlığı'):'');
      if(q){var out=S.qu==='kg'?f(q*per)+' '+u:f(q/per,1)+' kg';h+='<div class="kcout"><span>'+f(q,S.qu==='kg'?1:0)+' '+S.qu+' ≈</span><b>'+out+'</b></div>'}
      note=T.id==='hali'?'Halı poşeti ortalama 30 kg\'lık sonsuz rulolar halinde, bobin darası düşülerek net kilo ile satılır. Metre değeri ortalamadır; kalınlığa göre değişir.':'Değerler Eprati üretim tablosundaki ortalamalardır; kalınlık ve hammaddeye göre değişebilir.';
      h+='<a class="btn kcbtn" href="'+R+T.url+'">'+esc(T.name)+' sayfası →</a>'}
    else{var en=n(S.en),bo=n(S.boy),ko=n(S.kor),mi=n(S.mik),d=DENS[S.mat];
      if(en&&bo&&mi){var cev=2*(en+2*ko),g=cev*bo*mi*1e-4*d,per=1000/g,q=n(S.q);
        h+='<span class="eyebrow">Yaklaşık sonuç</span><h3>'+f(en,1)+(ko?'+'+f(ko,1)+'+'+f(ko,1):'')+' × '+f(bo,1)+' cm · '+f(mi,1)+' mikron</h3>'+card(f(g,1)+' g','bir poşetin yaklaşık ağırlığı')+card('1 kg ≈ '+f(per,0)+' adet',S.mat);
        if(q){var out2=S.qu==='kg'?f(q*per)+' adet':f(q*g/1000,1)+' kg';h+='<div class="kcout"><span>'+f(q,S.qu==='kg'?1:0)+' '+S.qu+' ≈</span><b>'+out2+'</b></div>'}}
      else h+='<span class="eyebrow">Sonuç</span><p class="muted" style="margin:8px 0 0">En, boy ve kalınlığı girin; bir poşetin ağırlığı ve 1 kilodaki adet burada görünür.</p>';
      note='Hesap: poşetin açılmış film alanı (2 × (en + 2 × körük) × boy) × kalınlık × hammadde yoğunluğu (LDPE 0,92, HDPE 0,95 g/cm³). Sap kesimi, dikiş ve baskı payı hesaba katılmaz; gerçek değer birkaç yüzde farklı olabilir. Kesin miktarı teklifte netleştiririz.'}
    h+='<a class="btn ghost kcbtn" href="'+R+'poset-asistani/">Teklif al →</a>';
    $('#kcres').innerHTML=h;$('#kcnote').textContent=note}
  $('#kgcalc').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-km')){S.m=b.getAttribute('data-km');document.querySelectorAll('[data-km]').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});S.q='';S.qu=S.m==='tablo'?'kg':'adet';form();return}
    if(b.hasAttribute('data-kt')){S.t=+b.getAttribute('data-kt');S.r=0;S.q='';form();return}
    if(b.hasAttribute('data-ku')){S.qu=b.getAttribute('data-ku');form();return}
    if(b.hasAttribute('data-kd')){S.mat=b.getAttribute('data-kd');form();return}
    if(b.hasAttribute('data-kex')){S.en='60';S.boy='90';S.kor='';S.mik='20';S.mat='LDPE (şeffaf)';form();return}});
  $('#kgcalc').addEventListener('input',function(e){var t=e.target;
    if(t.hasAttribute('data-kq'))S.q=t.value;else if(t.hasAttribute('data-kf'))S[t.getAttribute('data-kf')]=t.value;else return;res()});
  $('#kgcalc').addEventListener('change',function(e){if(e.target.hasAttribute('data-kr')){S.r=+e.target.value;res()}});
  var qp=new URLSearchParams(location.search);if(qp.get('urun')==='hali')S.t=Math.max(0,TB.map(function(x){return x.id}).indexOf('hali'));
  form();
})();
/* dil seçici */
Array.prototype.forEach.call(document.querySelectorAll('.langsw'),function(w){var b=w.querySelector('.langbtn'),m=w.querySelector('.langmenu');
  b.addEventListener('click',function(e){e.stopPropagation();m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden)});
  m.addEventListener('click',function(e){var a=e.target.closest('a');if(a){e.preventDefault();if(a.classList.contains('soon')){a.classList.add('flash');setTimeout(function(){a.classList.remove('flash')},900)}else m.hidden=true}});
  document.addEventListener('click',function(){m.hidden=true;b.setAttribute('aria-expanded',false)})});
/* yatay kaydırıcı (ok + sürükleme) */
function slider(root){if(!root||root._s)return;root._s=1;var tr=root.querySelector('.strack'),pv=root.querySelector('.sprev2'),nx=root.querySelector('.snext');
  function step(){var c=tr.querySelector('.sitem');return c?c.getBoundingClientRect().width+16:300}
  function upd(){if(pv)pv.disabled=tr.scrollLeft<4;if(nx)nx.disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4}
  pv&&pv.addEventListener('click',function(){tr.scrollBy({left:-step(),behavior:'smooth'})});nx&&nx.addEventListener('click',function(){tr.scrollBy({left:step(),behavior:'smooth'})});
  var dn=false,sx=0,sl=0,moved=false;tr.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dn=true;moved=false;sx=e.clientX;sl=tr.scrollLeft;tr.classList.add('drag')});
  window.addEventListener('pointermove',function(e){if(!dn)return;var d=e.clientX-sx;if(Math.abs(d)>4)moved=true;tr.scrollLeft=sl-d});
  window.addEventListener('pointerup',function(){if(!dn)return;dn=false;tr.classList.remove('drag')});
  tr.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
  tr.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);root._upd=upd;upd()}
Array.prototype.forEach.call(document.querySelectorAll('.relic'),function(el){var k=el.getAttribute('data-ic');if(IC[k])el.innerHTML=icon(k,30)});
var P=[['Atlet Poşet','Mağaza','market, hışır, alışveriş, bakkal'],['El Geçmeli Poşet','Mağaza','butik, giyim, mağaza'],['Kulplu Poşet','Mağaza','ayakkabı, kutu, tekstil'],['Kargo Poşeti','Mağaza','e-ticaret, gönderi, kurye'],['Fatura Cebi','Mağaza','fatura, belge, kargo, e-ticaret'],
['Rulo Manav Poşeti','Gıda','manav, meyve, sebze, pazar'],['Bakliyat Poşeti','Gıda','pirinç, mercimek, kuru gıda'],['Plast Kağıt','Gıda','kasap, şarküteri, peynir'],['Koli-Kasa Poşeti','Gıda','kasa, koli içi, toptan'],['Ekmek Poşeti','Gıda','fırın, pastane, simit'],['Dondurma-Buz Poşeti','Gıda','buz, dondurma, soğuk'],
['Kuru Temizleme Poşeti','Tekstil ve Temizlik','askı, elbise, ütü'],['Halı Poşeti','Tekstil ve Temizlik','halı yıkama, rulo'],['OPP-CPP Torba','Tekstil ve Temizlik','şeffaf, gömlek, ürün paketleme'],['OPP-CPP Bantlı Torba','Tekstil ve Temizlik','yapışkan, bantlı, şeffaf'],['OPP-Film Bobin','Tekstil ve Temizlik','bobin, makine'],['Jelatin','Tekstil ve Temizlik','ambalaj, sarma'],['Taşıma Torbası','Tekstil ve Temizlik','çamaşır, büyük torba'],
['Torba','Endüstriyel','sanayi, depo'],['Bantlı Torba','Endüstriyel','yapışkan kapama'],['Bardak Poşeti','Endüstriyel','karton bardak, tek kullanımlık'],['Fermuarlı Kilitli Torba','Endüstriyel','ziplock, fermuar'],['Kilitli Torba','Endüstriyel','buzdolabı, kilitli, numune'],['Oto Lastik Poşeti','Endüstriyel','lastik, otomotiv, depolama'],['Film (Bobin)','Endüstriyel','streç, bobin']];
/* ---------- menü (niyete göre) ---------- */
(function(){var xb=$('#xbtn'),xm=$('#xmenu');if(!xb||!xm)return;
  Array.prototype.forEach.call(xm.querySelectorAll('[data-ic]'),function(el){var k=el.getAttribute('data-ic');if(IC[k])el.innerHTML=icon(k,26)});
  function fitX(){var bd=xm.querySelector('.xbody'),p=xm.querySelector('.xi.on .xp');if(!bd)return;bd.style.minHeight='';if(p&&window.innerWidth>900&&getComputedStyle(p).position==='absolute'){var need=p.getBoundingClientRect().bottom-bd.getBoundingClientRect().top+30;if(need>bd.offsetHeight)bd.style.minHeight=need+'px'}}
  xm.addEventListener('click',function(){requestAnimationFrame(fitX)});window.addEventListener('resize',function(){if(!xm.hidden)fitX()});
  function open(o){if(o){var wide=window.innerWidth>900,its=xm.querySelectorAll('.xi');Array.prototype.forEach.call(its,function(x,i){var on=(i===0||x.classList.contains('on'))&&(i===0?!xm.querySelector('.xi.on:not([data-xi="0"])'):true);x.classList.toggle('on',!!on);x.querySelector('.xh').setAttribute('aria-expanded',!!on)});if(!xm.querySelector('.xi.on')){its[0].classList.add('on');its[0].querySelector('.xh').setAttribute('aria-expanded',true)}}xm.hidden=!o;if(o)requestAnimationFrame(fitX);xb.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';document.body.classList.toggle('xopen',o);if(o){var f=xm.querySelector('.xclose');f&&f.focus({preventScroll:true})}else xb.focus()}
  xb.addEventListener('click',function(){open(xm.hidden)});
  xm.addEventListener('click',function(e){if(e.target.closest('[data-xclose]')){open(false);return}var a=e.target.closest('a');if(a&&a.getAttribute('href')!=='#'){open(false);return}if(a)e.preventDefault();
    var h=e.target.closest('.xh');if(!h)return;var it=h.parentNode,wide=window.innerWidth>900;
    Array.prototype.forEach.call(xm.querySelectorAll('.xi'),function(x){var on=x===it?(wide?true:!x.classList.contains('on')):false;x.classList.toggle('on',on);x.querySelector('.xh').setAttribute('aria-expanded',on)})});
  xm.addEventListener('mouseover',function(e){if(window.innerWidth<=900)return;var h=e.target.closest('.xh');if(!h||h.parentNode.classList.contains('on'))return;var it=h.parentNode;
    Array.prototype.forEach.call(xm.querySelectorAll('.xi'),function(x){x.classList.toggle('on',x===it);x.querySelector('.xh').setAttribute('aria-expanded',x===it)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!xm.hidden)open(false)});
})();
/* ---------- site içi arama ---------- */
(function(){var q=$('#gq'),res=$('#gres'),box=$('.gsearch'),sb=$('#gsbtn');if(!q)return;
  var SECN=[['market','Market ve mağaza'],['firin','Fırın ve pastane'],['eticaret','E-ticaret ürünleri'],['kuru','Kuru temizleme'],['sanayi','Sanayi ve otomotiv'],['hali','Halı poşeti']];
  var PAGES=[['Poşet Asistanı','teklif al fiyat öneri tasarım',ASIST,'Sayfa'],['Ürün kataloğu','pdf katalog indir','https://eprati.com/wp-content/uploads/2022/12/EPRAT%C4%B0-PLAST%C4%B0K-%C3%9CR%C3%9CN-KATALO%C4%9EU-2022.pdf','Sayfa'],['Sıkça sorulan sorular','sss soru ölçü gıda belge minimum teslim',R+'sss/','Sayfa'],['Hakkımızda','hakkımızda kurumsal vizyon misyon tarihçe fabrika üretim',R+'hakkimizda/','Kurumsal'],['Sertifikalarımız','sertifika belge iso 45001 gıda tescil kalite',R+'sertifikalarimiz/','Kurumsal'],['Referanslar','referans müşteri marka örnek iş',R+'referanslar/','Kurumsal'],['İletişim','iletişim adres harita konum yol tarifi form mesaj çalışma saatleri',R+'iletisim/','İletişim'],['Tüm ürünler','ürünler liste hepsi katalog',R+'urunler/','Sayfa'],['KVKK','kvkk kişisel veri gizlilik aydınlatma',R+'kvkk/','Yasal'],['Çerez politikası','çerez cookie',R+'cerez-politikasi/','Yasal'],['Kargo poşeti satın al (Eldora)','kargo poşeti satın al online sipariş mağaza eldora hazır stok e-ticaret','https://www.eldora.com.tr/','Mağaza ↗'],['Fabrikamız','tesis üretim fabrika',HOME+'#kurumsal','Sayfa'],['İhracat','yurt dışı ihracat ülke alibaba export',HOME+'#ihracat','Sayfa'],['WhatsApp','whatsapp mesaj iletişim','https://wa.me/905357183598','İletişim'],['Telefon','telefon ara iletişim','tel:+902126516669','İletişim']];
  var CATN={'magaza-ambalajlari':'Mağaza','gida-ambalajlari':'Gıda','tekstil-ve-temizlik-ambalajlari':'Tekstil ve Temizlik','endustriyel-ambalajlar':'Endüstriyel'};
  var IDX=EP.map(function(e){var kw=(find(P,e[0])||[0,0,''])[2];return {t:e[0],k:low(e[0]+' '+kw+' '+CATN[e[2]]),u:R+e[1],g:'Ürün · '+CATN[e[2]],ic:e[3]}})
    .concat(SECN.map(function(x){return {t:x[1],k:low(x[1]+' sektör'),u:ASIST+'?sektor='+x[0],g:'Sektör · asistanla başla',ic:null}}))
    .concat(PAGES.map(function(x){return {t:x[0],k:low(x[0]+' '+x[1]),u:x[2],g:x[3],ic:null}}));
  var sel=-1,cur=[];
  function run(){var v=low(q.value.trim());if(!v){res.hidden=true;return}var ws=v.split(/\s+/).filter(function(w){return w.length>1});
    cur=IDX.map(function(it){var n=low(it.t),sc=0;if(n.indexOf(v)===0)sc+=100;else if(n.indexOf(v)>=0)sc+=60;else if(it.k.indexOf(v)>=0)sc+=30;ws.forEach(function(w){if(n.indexOf(w)>=0)sc+=10;else if(it.k.indexOf(w)>=0)sc+=4});return [sc,it]}).filter(function(x){return x[0]>0}).sort(function(a,b){return b[0]-a[0]}).slice(0,7).map(function(x){return x[1]});
    sel=-1;res.innerHTML=cur.length?cur.map(function(it,i){return '<a href="'+it.u+'" data-gi="'+i+'"><span class="gric">'+(it.ic&&IC[it.ic]?icon(it.ic,22):'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>')+'</span><span><b>'+esc(it.t)+'</b><small>'+esc(it.g)+'</small></span></a>'}).join('')+'<a class="gall" href="'+ASIST+'">Aradığınızı bulamadınız mı? <b>Poşet Asistanı size önersin →</b></a>'
      :'<div class="gnone">Sonuç bulunamadı. <a href="'+ASIST+'">Poşet Asistanı</a> birkaç soruyla size uygun olanı önersin.</div>';res.hidden=false}
  function mark(){Array.prototype.forEach.call(res.querySelectorAll('[data-gi]'),function(a,i){a.classList.toggle('sel',i===sel)})}
  q.addEventListener('input',run);q.addEventListener('focus',function(){if(q.value)run()});
  q.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){sel=Math.min(cur.length-1,sel+1);mark();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);mark();e.preventDefault()}else if(e.key==='Enter'){var it=cur[sel<0?0:sel];if(it)location.href=it.u}else if(e.key==='Escape'){res.hidden=true;q.blur();document.body.classList.remove('sopen')}});
  document.addEventListener('click',function(e){if(!e.target.closest('.gsearch')&&!e.target.closest('#gsbtn')){res.hidden=true;document.body.classList.remove('sopen')}});
  document.addEventListener('keydown',function(e){if(e.key==='/'&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();q.focus()}});
  sb&&sb.addEventListener('click',function(){document.body.classList.toggle('sopen');if(document.body.classList.contains('sopen'))setTimeout(function(){q.focus()},50)});
})();
/* demo formlar + harita */
Array.prototype.forEach.call(document.querySelectorAll('form[data-demoform]'),function(fm){
  fm.addEventListener('submit',function(e){e.preventDefault();var bad=[],first=null;
    Array.prototype.forEach.call(fm.querySelectorAll('[required]'),function(el){var ok=el.type==='checkbox'?el.checked:(el.value.trim()!==''&&(el.type!=='email'||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim())));
      if(el.type==='checkbox')el.closest('.cbx').classList.toggle('err',!ok);else el.classList.toggle('err',!ok);if(!ok){bad.push(el);if(!first)first=el}});
    var er=fm.querySelector('.ferr');if(bad.length){er.textContent='Lütfen işaretli alanları kontrol edin.';first.focus();return}
    er.textContent='';var b=fm.querySelector('button[type=submit]');if(b){b.disabled=true;b.textContent='Gönderildi ✓'}var ok=fm.querySelector('.fok');if(ok){ok.hidden=false;ok.scrollIntoView({block:'nearest',behavior:'smooth'})}});
  fm.addEventListener('input',function(e){var t=e.target;if(t.classList.contains('err'))t.classList.remove('err');var c=t.closest('.cbx');if(c)c.classList.remove('err')});
});
Array.prototype.forEach.call(document.querySelectorAll('[data-loadmap]'),function(b){b.addEventListener('click',function(){var box=b.closest('.mapbox');box.innerHTML='<iframe title="Eprati Plastik konum haritası" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="'+b.getAttribute('data-loadmap')+'"></iframe>'})});
Array.prototype.forEach.call(document.querySelectorAll('.audi'),function(el){var k=el.getAttribute('data-ic');if(IC[k])el.innerHTML=icon(k,34)});
Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'),function(b){b.addEventListener('click',function(){var v=b.getAttribute('data-copy'),done=function(){b.textContent='Kopyalandı ✓';setTimeout(function(){b.textContent='Kopyala'},1800)};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(done,function(){})}else{var t=document.createElement('textarea');t.value=v;document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(e){}document.body.removeChild(t)}})});
(function(){var lb=$('#lb');if(!lb)return;var items=[],seen={},cur=0,last=null;
  Array.prototype.forEach.call(document.querySelectorAll('[data-lb]'),function(b){var i=+b.getAttribute('data-lb');if(!seen[i]){seen[i]=1;items[i]={t:b.getAttribute('data-t'),s:b.getAttribute('data-s'),img:b.getAttribute('data-img')}}
    b.addEventListener('click',function(){last=b;show(i)})});
  function show(i){cur=(i+items.length)%items.length;var it=items[cur];$('#lbt').textContent=it.t;$('#lbs').textContent=it.s;$('#lbn').textContent=(cur+1)+' / '+items.length;
    $('#lbimg').innerHTML=it.img?'<img src="'+R+'assets/sertifikalar/'+it.img+'" alt="'+esc(it.t)+'">':'<div class="lbph"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg><b>Belge görseli henüz eklenmedi</b><span>Bir kopyasını isterseniz satis@eprati.com adresine yazın.</span></div>';
    if(lb.hidden){lb.hidden=false;document.body.classList.add('lbopen');lb.querySelector('.lbx').focus()}}
  function close(){lb.hidden=true;document.body.classList.remove('lbopen');if(last)last.focus()}
  lb.addEventListener('click',function(e){if(e.target.closest('[data-lbclose]'))close();var g=e.target.closest('[data-lbgo]');if(g)show(cur+(+g.getAttribute('data-lbgo')))});
  document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')show(cur+1);else if(e.key==='ArrowLeft')show(cur-1)});
})();
Array.prototype.forEach.call(document.querySelectorAll('.pcic'),function(el){var k=el.getAttribute('data-ic');if(IC[k])el.innerHTML=icon(k,40)});

/* ---------- geri bildirim ---------- */
(function(){var K='eprFb';try{if(localStorage.getItem(K))return}catch(e){}
  var shown=false,t0=Date.now();
  var el=document.createElement('div');el.className='fb';el.setAttribute('role','dialog');el.setAttribute('aria-label','Geri bildirim');
  el.innerHTML='<button type="button" class="fbx" aria-label="Kapat">×</button><div class="fb1"><b>Yeni sitemizi beğendiniz mi?</b><div class="fbst" role="radiogroup" aria-label="Puan">'+[1,2,3,4,5].map(function(i){return '<button type="button" role="radio" aria-checked="false" data-r="'+i+'" aria-label="'+i+' yıldız">★</button>'}).join('')+'</div><small>Görüşünüz yeni siteyi geliştirmemize yardımcı olur.</small></div>'+
    '<div class="fb2" hidden><b class="fbt"></b><textarea rows="3" maxlength="500" placeholder="İsterseniz birkaç kelime yazın (isteğe bağlı)" aria-label="Yorumunuz"></textarea><div class="fbr"><button type="button" class="fbskip">Geç</button><button type="button" class="btn fbsend">Gönder</button></div></div>'+
    '<div class="fb3" hidden><b>Teşekkür ederiz!</b><small>Geri bildiriminiz bize ulaştı.</small></div>';
  var rate=0;function done(v){try{localStorage.setItem(K,JSON.stringify(v))}catch(e){}}
  function close(){el.classList.remove('in');setTimeout(function(){el.remove()},300)}
  el.addEventListener('mouseover',function(e){var b=e.target.closest('[data-r]');if(!b)return;var r=+b.getAttribute('data-r');Array.prototype.forEach.call(el.querySelectorAll('[data-r]'),function(x){x.classList.toggle('hv',+x.getAttribute('data-r')<=r)})});
  el.addEventListener('mouseout',function(){Array.prototype.forEach.call(el.querySelectorAll('[data-r]'),function(x){x.classList.remove('hv')})});
  el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    if(b.classList.contains('fbx')){done({dismissed:true,at:Date.now()});close();return}
    if(b.hasAttribute('data-r')){rate=+b.getAttribute('data-r');Array.prototype.forEach.call(el.querySelectorAll('[data-r]'),function(x){var on=+x.getAttribute('data-r')<=rate;x.classList.toggle('on',on);x.setAttribute('aria-checked',+x.getAttribute('data-r')===rate)});
      setTimeout(function(){el.querySelector('.fb1').hidden=true;el.querySelector('.fb2').hidden=false;el.querySelector('.fbt').textContent=rate>=4?'Çok sevindik! Neyi beğendiniz?':rate===3?'Teşekkürler! Neyi geliştirelim?':'Üzgünüz. Neyi daha iyi yapabiliriz?';el.querySelector('textarea').focus()},250);return}
    if(b.classList.contains('fbsend')||b.classList.contains('fbskip')){var txt=b.classList.contains('fbsend')?el.querySelector('textarea').value.trim():'';
      done({rating:rate,comment:txt,page:location.pathname,at:Date.now()});/* gerçek sitede WordPress'e gönderilecek */
      el.querySelector('.fb2').hidden=true;el.querySelector('.fb3').hidden=false;setTimeout(close,2200)}});
  function show(){if(shown)return;shown=true;document.body.appendChild(el);requestAnimationFrame(function(){el.classList.add('in')})}
  function check(){if(shown)return;var sc=(window.pageYOffset+window.innerHeight)/document.documentElement.scrollHeight;if(Date.now()-t0>40000&&sc>.45)show()}
  window.addEventListener('scroll',check,{passive:true});setInterval(check,5000);
  document.addEventListener('epr:done',function(){setTimeout(show,1500)});
})();
if($('#pg-home')){
/* ---------- ana sayfa ---------- */

var ara=$('#ara'), sres=$('#sres');
function doSearch(){
  var q=low(ara.value.trim()); if(!q){sres.hidden=true;return}
  var words=q.split(' ').filter(function(w){return w.length>2});
  var r=P.map(function(p){var n=low(p[0]),t=low(p[0]+' '+p[2]),sc=0;if(n.indexOf(q)===0)sc+=100;else if(n.indexOf(q)>=0)sc+=60;else if(t.indexOf(q)>=0)sc+=30;
      words.forEach(function(w){if(n.indexOf(w)>=0)sc+=10;else if(t.indexOf(w)>=0)sc+=4});return [sc,p]}).filter(function(x){return x[0]>0}).sort(function(a,b){return b[0]-a[0]}).slice(0,5).map(function(x){return x[1]});
  sres.innerHTML=r.length?r.map(function(p){return '<a href="'+purlOf(p[0])+'"><span><b style="font-weight:600">'+esc(p[0])+'</b><small>'+esc(p[1])+' · '+esc(p[2].split(',')[0])+'</small></span><span style="color:#24803A;font-weight:600;font-size:13px">Gör →</span></a>'}).join('')
    :'<div style="padding:12px;font-size:14px;color:#4D5170">Tam eşleşme bulamadık. <a href="'+ASIST+'">Poşet Asistanı</a> birkaç soruyla size uygun olanı önersin.</div>';
  sres.hidden=false;
}
ara.addEventListener('input',doSearch);
document.addEventListener('click',function(e){if(!e.target.closest||!e.target.closest('.search'))sres.hidden=true});
['Market poşeti','Ekmek poşeti','Kargo poşeti','Kilitli torba'].forEach(function(l){
  var b=document.createElement('button');b.type='button';b.textContent=l;
  b.onclick=function(e){e.stopPropagation();ara.value=l.split(' ')[0];doSearch();ara.focus()};$('#chips').appendChild(b)});
$('#minigrid').innerHTML=[['market','atlet','Market ve Mağaza'],['firin','ekmek','Fırın ve Pastane'],['eticaret','kargo','E-ticaret Ürünleri'],['kuru','aski','Kuru Temizleme'],['sanayi','lastik','Sanayi ve Otomotiv'],['hali','hali','Halı Poşeti']].map(function(s){return '<a href="'+ASIST+'?sektor='+s[0]+'"><span class="mi">'+icon(s[1],22)+'</span>'+s[2]+'</a>'}).join('');
$('#sectors').innerHTML=[['atlet','#E8F3E3','Market ve Mağaza','Atlet Poşet, El Geçmeli Poşet, Kulplu Poşet'],['ekmek','#F3EFE6','Fırın ve Pastane','Atlet, El Geçmeli, Kulplu, Ekmek, Kasa ve Rulo Manav Poşeti'],['kargo','#F3EFE6','E-ticaret Ürünleri','Kargo Poşeti, OPP-CPP Bantlı Torba, Fatura Cebi'],['aski','#E6EAF7','Kuru Temizleme','Kuru Temizleme Poşeti'],['lastik','#F3EFE6','Sanayi ve Otomotiv','Torba, Bantlı ve Kilitli Torba, Oto Lastik Poşeti, Bardak Poşeti, Film (Bobin)'],['hali','#E8F3E3','Halı Poşeti','Baskısız, standart baskılı ve özel baskılı']]
  .map(function(s,i){return '<a class="card sector" href="'+ASIST+'?sektor='+['market','firin','eticaret','kuru','sanayi','hali'][i]+'"><span class="badge" style="background:'+s[1]+'">'+icon(s[0],34)+'</span><b>'+s[2]+'</b><span class="muted" style="font-size:14px">'+s[3]+'</span></a>'}).join('');
var CATD=[['magaza-ambalajlari','Mağaza Ambalajları','#E8F3E3'],['gida-ambalajlari','Gıda Ambalajları','#F3EFE6'],['tekstil-ve-temizlik-ambalajlari','Tekstil ve Temizlik','#E6EAF7'],['endustriyel-ambalajlar','Endüstriyel Ambalajlar','#EEF1EC']];
$('#cats').innerHTML=CATD.map(function(c){var ps=EP.filter(function(p){return p[2]===c[0]}),ics=[];ps.forEach(function(p){if(ics.indexOf(p[3])<0&&ics.length<4)ics.push(p[3])});
  return '<div class="cat" style="background:'+c[2]+'"><h3 style="font-size:20px;margin:0 0 14px">'+c[1]+'</h3><div class="tags">'+ps.map(function(p){return '<a href="'+R+p[1]+'">'+esc(p[0])+'</a>'}).join('')+'</div><div class="collage" aria-hidden="true">'+ics.map(function(k,i){return '<span style="transform:rotate('+[-6,4,-3,6][i]+'deg)">'+icon(k,40)+'</span>'}).join('')+'</div></div>'}).join('');
var REFS=([{"ad": "Kuveyt Türk", "f": "kuveyt-turk.webp"}, {"ad": "The Ritz-Carlton", "f": "the-ritz-carlton.webp"}, {"ad": "Koçtaş", "f": "koctas.webp"}, {"ad": "THY"}, {"ad": "Brisa", "f": "brisa.webp"}, {"ad": "Carl's Jr.", "f": "carls-jr.webp"}, {"ad": "Kisbu Group", "f": "kisbu-group.webp"}, {"ad": "İpek Pişmaniye", "f": "ipek-pismaniye.webp"}, {"ad": "Volvo"}, {"ad": "Sütiş", "f": "sutis.webp"}, {"ad": "Keban Et", "f": "keban-et.webp"}, {"ad": "Niltex", "f": "niltex.webp"}, {"ad": "Tarihi Beykızı", "f": "tarihi-beykizi.webp"}, {"ad": "Köylü", "f": "koylu.webp"}, {"ad": "ŞOK", "f": "sok.webp"}, {"ad": "Ayvazoğlu Unlu Mamulleri", "f": "ayvazoglu-unlu-mamulleri.webp"}, {"ad": "Mevlana Market", "f": "mevlana-market.webp"}, {"ad": "İnci Pastanesi", "f": "inci-pastanesi.webp"}, {"ad": "Tatlıses Çiğ Köfte", "f": "tatlises-cig-kofte.webp"}, {"ad": "Ünver Pasta Cafe", "f": "unver-pasta-cafe.webp"}, {"ad": "Garanti Bankası"}, {"ad": "Onur Fırın", "f": "onur-firin.webp"}, {"ad": "Turkish Support Services", "f": "turkish-support-services.png"}, {"ad": "Anteplioğlu Örnek", "f": "anteplioglu-ornek.webp"}, {"ad": "Tergan", "f": "tergan.webp"}, {"ad": "Kamil Şan Pide Lahmacun", "f": "kamil-san-pide-lahmacun.webp"}, {"ad": "Çaşnigir", "f": "casnigir.webp"}, {"ad": "Seyidoğlu"}, {"ad": "Nefise", "f": "nefise.webp"}, {"ad": "Beykızı Restoran", "f": "beykizi-restoran.webp"}, {"ad": "Elif Fırın", "f": "elif-firin.webp"}, {"ad": "Bafra Pidesi", "f": "bafra-pidesi.webp"}, {"ad": "Blanca", "f": "blanca.webp"}, {"ad": "BRY Net İnşaat", "f": "bry-net-insaat.webp"}, {"ad": "Sultanbacı"}, {"ad": "3Gen Taban", "f": "3gen-taban.webp"}, {"ad": "Otantik Fırın", "f": "otantik-firin.webp"}, {"ad": "Palamut Group", "f": "palamut-group.webp"}, {"ad": "Şahkonak Restaurant", "f": "sahkonak-restaurant.webp"}, {"ad": "İyilikder", "f": "iyilikder.webp"}, {"ad": "Bereket Fırın 1969", "f": "bereket-firin-1969.webp"}, {"ad": "Çiğköftem"}, {"ad": "Kookah", "f": "kookah.webp"}, {"ad": "Lubberink Asperges", "f": "lubberink-asperges.webp"}, {"ad": "Mert-er Elektronik", "f": "mert-er-elektronik.webp"}, {"ad": "Rabve Vakfı", "f": "rabve-vakfi.webp"}, {"ad": "Fibril", "f": "fibril.webp"}, {"ad": "Gönenli Peynircim", "f": "gonenli-peynircim.webp"}, {"ad": "Zırhlı"}, {"ad": "Hot Bakery", "f": "hot-bakery.webp"}, {"ad": "Özdemirler Unmek", "f": "ozdemirler-unmek.webp"}, {"ad": "Karef Ekmek Pasta", "f": "karef-ekmek-pasta.webp"}, {"ad": "Bizim Fırın", "f": "bizim-firin.webp"}, {"ad": "Ekin Fırın", "f": "ekin-firin.webp"}, {"ad": "Mevlana Pide", "f": "mevlana-pide.webp"}, {"ad": "Öztürk Bey Baklava", "f": "ozturk-bey-baklava.webp"}]).map(function(r){return {ad:r.ad,img:r.f?R+'assets/refs/'+r.f:null}});
function tile(r){return '<div class="logo-tile" title="'+esc(r.ad)+'">'+(r.img?'<img src="'+r.img+'" alt="'+esc(r.ad)+'">':esc(r.ad))+'</div>'}
var h1=REFS.filter(function(r,i){return i%2===0}),h2=REFS.filter(function(r,i){return i%2===1});var r1=h1.map(tile).join(''), r2=h2.map(tile).join('');
$('#mrow1').innerHTML=r1+r1+r1+r1; $('#mrow2').innerHTML=r2+r2+r2+r2;
/* kayan logo hızı: ekran genişliğinden bağımsız, sabit ve sakin (piksel/saniye) */
function mqSpeed(){[['#mrow1',45],['#mrow2',38]].forEach(function(q){var t=$(q[0]);if(!t)return;var d=Math.max(60,t.scrollWidth/2/q[1]);t.style.webkitAnimationDuration=d+'s';t.style.animationDuration=d+'s'})}
mqSpeed();window.addEventListener('load',mqSpeed);
var FAQ=[['Ürünleriniz gıdaya uygun mu?','Evet. Gıda ambalajlarımız TR-34-K-282635 kayıt numaralı belgeyle üretilir.'],['Standart dışı ölçü ve baskı yapıyor musunuz?','Evet. Özel ölçü ve kalınlıkta üretim yapıyor, logo veya tasarımınızı fotoğraf baskı dahil tüm renklerde basabiliyoruz.'],['Atlet poşet ölçüleri nelerdir?','Mini Boy (21+7+7 × 35 cm) ile Ultra Mega Boy (60+20+20 × 93 cm) arasında 14 standart ölçümüz var. Özel ölçü de üretilir.'],['Halı poşeti nasıl satılıyor?','Halı poşetleri ortalama 30 kg ağırlığında sonsuz rulo olarak sunulur.'],['Sipariş süreci nasıl işliyor?','İhtiyaç ve ölçüyü belirliyor, tasarım ve baskı talebinizi alıyor, ardından üretim ve teslimatı planlıyoruz.']];
var openF=0;
function drawFaq(){$('#faqs').innerHTML=FAQ.map(function(f,i){var o=i===openF;return '<div class="faq"><button type="button" data-f="'+i+'" aria-expanded="'+o+'">'+f[0]+'<span>'+(o?'−':'+')+'</span></button>'+(o?'<p>'+f[1]+'</p>':'')+'</div>'}).join('')}
$('#faqs').addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b)return;var i=+b.getAttribute('data-f');openF=openF===i?-1:i;drawFaq()});
drawFaq();



/* ihracat haritası: ülke noktaları */
var PINS=[{"ad": "ABD", "x": 21.61, "y": 30.87}, {"ad": "Birleşik Krallık", "x": 48.71, "y": 19.72}, {"ad": "İsveç", "x": 53.49, "y": 13.85}, {"ad": "Fransa", "x": 47.56, "y": 27.88}, {"ad": "Almanya", "x": 52.23, "y": 21.86}, {"ad": "Polonya", "x": 54.64, "y": 21.09}, {"ad": "Macaristan", "x": 54.78, "y": 24.73}, {"ad": "Romanya", "x": 56.38, "y": 25.71}, {"ad": "Bulgaristan", "x": 56.55, "y": 28.02}, {"ad": "Sırbistan", "x": 55.26, "y": 26.94}, {"ad": "Gürcistan", "x": 61.75, "y": 28.47}, {"ad": "Azerbaycan", "x": 63, "y": 29.9}, {"ad": "Irak", "x": 62.29, "y": 35.44}, {"ad": "Libya", "x": 54.84, "y": 40.02}, {"ad": "Moğolistan", "x": 77.9, "y": 24.89}, {"ad": "Kırgızistan", "x": 70.58, "y": 29}, {"ad": "İstanbul — üretim tesisimiz", "x": 59.97, "y": 30.29, "ev": 1}];
$('#pins').innerHTML=PINS.map(function(p,i){return '<button type="button" class="pin'+(p.ev?' ev':'')+'" data-i="'+i+'" style="left:'+p.x+'%;top:'+p.y+'%;animation-delay:'+(i*0.12)+'s" aria-label="'+esc(p.ad)+'"><span class="tip">'+esc(p.ad)+'</span></button>'}).join('');
function hl(i,on){var b=$('#pins').querySelector('[data-i="'+i+'"]');if(b)b.classList.toggle('on',on)}
$('#pins').addEventListener('click',function(e){var b=e.target.closest('.pin');if(!b)return;var was=b.classList.contains('on');Array.prototype.forEach.call(document.querySelectorAll('.pin.on'),function(x){x.classList.remove('on')});if(!was)b.classList.add('on')});
var cc=$('#countries');
['mouseover','focusin'].forEach(function(ev){cc.addEventListener(ev,function(e){var b=e.target.closest('[data-p]');if(b)hl(b.getAttribute('data-p'),true)})});
['mouseout','focusout'].forEach(function(ev){cc.addEventListener(ev,function(e){var b=e.target.closest('[data-p]');if(b)hl(b.getAttribute('data-p'),false)})});
cc.addEventListener('click',function(e){var b=e.target.closest('[data-p]');if(!b)return;Array.prototype.forEach.call(document.querySelectorAll('.pin.on'),function(x){x.classList.remove('on')});hl(b.getAttribute('data-p'),true)});

/* yaptığımız işler: gerçek fotoğraflar şimdilik kaldırıldı; müşteri adı + ürün ikonu gösterilir */
var WORKS=[['atlet','Atlet Poşet','sok-atlet.webp','ŞOK Market'],['elgecme','El Geçmeli Poşet','turkish-support-services-elgecme.webp','Turkish Support Services'],['kulplu','Kulplu Poşet','ipek-pismaniye-kulplu.webp','İpek Pişmaniye'],['kulplu','Kulplu Poşet','sok-yemek-kulplu.webp','ŞOK Market · Yemek'],['kulplu','Kulplu Poşet','neva-butik-kulplu.webp','Neva Butik'],['atlet','Atlet Poşet','ladin-atlet.webp','Ladin Patisserie'],['atlet','Atlet Poşet','hot-bakery-atlet.webp','Hot Bakery'],['atlet','Atlet Poşet','hot-bakery-zeytin-atlet.webp','Hot Bakery'],['atlet','Atlet Poşet','koylu-baba-atlet.webp','Köylü Baba'],['atlet','Atlet Poşet','lubberink-atlet.webp','Lubberink Asperges'],['atlet','Atlet Poşet','zirhlioglu-atlet.webp','Zırhlıoğlu Şirketler Grubu'],['atlet','Atlet Poşet','al-taiba-atlet.webp','Al-Taiba Halal Market'],['atlet','Atlet Poşet','raleighs-first-atlet.webp',"Raleigh's First Halal Market"],['atlet','Atlet Poşet','ipek-pismaniye-atlet.webp','İpek Pişmaniye'],['atlet','Atlet Poşet','baruthane-pilavcisi-atlet.webp','Baruthane Pilavcısı'],['kulplu','Kulplu Poşet','ladin-kulplu.webp','Ladin Patisserie'],['elgecme','El Geçmeli Poşet','ness-mayo-elgecme.webp','Ness Mayo'],['kargo','Kargo Poşeti','kargo-matt-notebook.webp','Matt Notebook'],['atlet','Atlet Poşet','keban-et-atlet.webp','Keban Et'],['kulplu','Kulplu Poşet','seyidoglu-kulplu.webp','Seyidoğlu'],['atlet','Atlet Poşet','yemeksepeti-atlet.webp','Yemeksepeti'],['kulplu','Kulplu Poşet','ekmekci-gurme-kulplu.webp','Ekmekçi Gurme'],['atlet','Atlet Poşet','zirhli-gross-atlet.webp','Zırhlı Gross'],['atlet','Atlet Poşet','et-ve-sut-kurumu-atlet.webp','Et ve Süt Kurumu'],['atlet','Atlet Poşet','green-salads-atlet.webp','Green Salads'],['metalize','Metalize ve Lamineli Torba','metalize-lamineli-torba.webp','Metalize ve lamineli torba'],['ekmek','Ekmek Poşeti'],['aski','Kuru Temizleme Poşeti']];
$('#works').innerHTML=WORKS.map(function(w){return '<article class="work sitem"><div class="wimg">'+(w[2]?'<img src="'+R+'assets/isler/'+w[2]+'" alt="'+esc(w[3])+' için üretilen '+esc(w[1].toLowerCase())+'" loading="lazy">':icon(w[0],72,'#2B3787'))+'</div><div class="wbody"><span class="wtag">'+esc(w[1])+'</span>'+'</div></article>'}).join('');
slider($('#workslider'));

/* fabrika videosu: yakına gelince yükle, masaüstünde, hareket azaltılmamışsa */
(function(){var bg=$('#fvbg');if(!bg)return;var id=bg.getAttribute('data-vid');
  function load(){if(bg._ok||window.innerWidth<760||calm)return;bg._ok=1;var f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&mute=1&controls=0&loop=1&playlist='+id+'&playsinline=1&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=1';
    f.title='Eprati fabrika videosu';f.tabIndex=-1;f.setAttribute('allow','autoplay; encrypted-media');f.setAttribute('loading','lazy');f.onload=function(){setTimeout(function(){bg.classList.add('playing')},1200)};bg.appendChild(f)}
  if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){load();o.disconnect()}},{rootMargin:'300px'});o.observe(bg)}else load()})();
$('#cvicons')&&($('#cvicons').innerHTML=['atlet','kulplu','elgecme','rulo','kilitli','bobin'].map(function(k){return '<span>'+icon(k,30,'#fff')+'</span>'}).join(''));
/* nasıl teklif alınır: tek, sabit beyaz atlet önizlemesi */
/* Ana sayfa: "Poşetinizi tasarlayın" penceresi — kısa, döngülü tasarım animasyonu (vektör atlet poşet) */
(function(){var cv=$('#tkcv'),vis=cv&&cv.parentNode;if(!cv)return;
  var chip=$('#tkchip'),pal=$('#tkpal'),cur=$('#tkcur'),CS=[['Beyaz','#FFFFFF'],['Sarı','#F2CF1D'],['Kırmızı','#D42A2A'],['Lacivert','#2B3787'],['Yeşil','#3E9B50']];
  var NAME='YILDIZ MARKET',TEL='0212 000 00 00',LOOP=11.5,S={col:'#FFFFFF',n:0,tel:0,logo:0,caret:false};
  function hex2(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
  function mix(a,b,t){var A2=hex2(a),B2=hex2(b);return '#'+A2.map(function(v,k){var n=Math.round(v+(B2[k]-v)*t).toString(16);return n.length<2?'0'+n:n}).join('')}
  function eo(t){t=Math.max(0,Math.min(1,t));return 1-Math.pow(1-t,3)}
  function print(ar){var c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;var x=c.getContext('2d'),aw=ar.x1-ar.x0,ah=ar.y1-ar.y0,cx=(ar.x0+ar.x1)/2,
      m=hex2(S.col),lum=m?(.299*m[0]+.587*m[1]+.114*m[2])/255:1,ink=lum<.5?'#FFFFFF':'#191B45';
    x.fillStyle=ink;x.strokeStyle=ink;x.textAlign='center';x.textBaseline='alphabetic';
    if(S.logo>0){var k=eo(S.logo),lw=Math.min(aw*.4,ar.ppc*12)*(.6+.4*k),ly=ar.y0+ah*.24;x.globalAlpha=k;x.save();x.translate(cx,ly);var u=lw/78;x.scale(u,u);
      x.beginPath();x.moveTo(-34,40);x.bezierCurveTo(-34,-10,0,-44,44,-46);x.bezierCurveTo(44,4,10,40,-34,40);x.fill();x.restore();x.globalAlpha=1}
    x.font='800 100px "Plus Jakarta Sans",Inter,Arial,sans-serif';var fs=Math.min(100*aw*.92/x.measureText(NAME).width,ar.ppc*4);x.font='800 '+fs+'px "Plus Jakarta Sans",Inter,Arial,sans-serif'
    var t=NAME.slice(0,S.n),ty=ar.y0+ah*.58;
    if(t){x.textAlign='left';var w0=x.measureText(NAME).width;x.fillText(t,cx-w0/2,ty);
      if(S.caret){var tw=x.measureText(t).width;x.fillRect(cx-w0/2+tw+fs*.05,ty-fs*.82,Math.max(2,fs*.07),fs*.95)}}
    if(S.tel>0){x.textAlign='center';x.globalAlpha=eo(S.tel);var f2=fs*.5;x.font='600 '+f2+'px Inter,Arial,sans-serif';x.fillText(TEL,cx,ty+fs*1.2+(1-eo(S.tel))*f2*.6);x.globalAlpha=1}
    return {c:c}}
  function draw(){drawTaslak(cv,{tip:'atlet',w:30,g:10,h:60,body:S.col,size:[720,720],print:print})}
  function pt(sw){var vr=vis.getBoundingClientRect(),r=sw.getBoundingClientRect();return [r.left-vr.left+r.width/2-4,r.top-vr.top+r.height/2-3]}
  function setChip(t){if(chip&&chip.textContent!==t)chip.textContent=t}
  function sw(name){return pal.querySelector('[data-c="'+name+'"]')}
  function pick(name){var cs=pal.querySelectorAll('i');for(var q=0;q<cs.length;q++)cs[q].classList.toggle('on',cs[q].getAttribute('data-c')===name)}
  /* sahne: zaman çizelgesi (saniye) */
  function frame(t){
    S.n=Math.max(0,Math.min(NAME.length,Math.floor((t-1.1)/.11)));S.caret=t>=1.0&&t<4.2&&(Math.floor(t*2.2)%2===0||S.n<NAME.length);
    S.tel=(t-3.7)/.6;S.logo=(t-4.5)/.6;
    var step=[[0,'Beyaz','#FFFFFF'],[6.2,'Sarı','#F2CF1D'],[7.4,'Kırmızı','#D42A2A'],[8.6,'Lacivert','#2B3787']],cn=step[0],i2;for(i2=0;i2<step.length;i2++)if(t>=step[i2][0])cn=step[i2];
    var prev=step[Math.max(0,step.indexOf(cn)-1)],k=Math.min(1,(t-cn[0])/.45);S.col=cn===step[0]?cn[2]:mix(prev[2],cn[2],eo(k));
    var ct=t<1?'Poşetinizi seçin':t<3.6?'Firma adınızı yazın':t<4.4?'İletişim bilginizi ekleyin':t<6.0?'Logonuzu yerleştirin':t<9.8?'Rengini seçin':'Hazır: teklifinizi isteyin';setChip(ct);
    /* imleç: renk düğmelerine gider ve tıklar */
    if(cur){var tg=t>=5.7&&t<9.9?(t<6.9?'Sarı':t<8.1?'Kırmızı':'Lacivert'):null;
      if(tg){var p=pt(sw(tg));cur.classList.add('show');cur.style.transform='translate('+p[0]+'px,'+p[1]+'px)';var at=tg==='Sarı'?6.2:tg==='Kırmızı'?7.4:8.6;cur.classList.toggle('press',t>=at&&t<at+.18);pick(t>=at?tg:(tg==='Sarı'?'Beyaz':(tg==='Kırmızı'?'Sarı':'Kırmızı')))}
      else{cur.classList.remove('show');pick(t<5.7?'Beyaz':'Lacivert')}}
    draw()}
  if(calm||!('requestAnimationFrame' in window)){S.col='#F2CF1D';S.n=NAME.length;S.tel=1;S.logo=1;S.caret=false;setChip('Tasarımınız poşet üzerinde');pick('Sarı');draw();if(cur)cur.style.display='none';return}
  var t0=0,on=false,raf=0;
  function tick(ts){if(!on)return;if(!t0)t0=ts;var t=((ts-t0)/1000)%LOOP;frame(t);raf=requestAnimationFrame(tick)}
  function start(){if(on)return;on=true;t0=0;raf=requestAnimationFrame(tick)}
  function stop(){on=false;cancelAnimationFrame(raf)}
  frame(0);
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting&&!document.hidden?start():stop()})},{threshold:.25}).observe(vis)}else start();
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop()});
})();
}
if($('#pg-asistan')){
/* ---------- asistan ---------- */
var A={au:{tab:'yeni',email:'',pass:'',kvkk:false,sent:false,code:'',demo:'',err:''},step:0,sector:null,content:null,prod:null,size:null,print:null,mat:'seffaf',color:'Beyaz',kulp:'Siyah',logoImg:null,logoCol:null,ink:'Otomatik',pt:{firma:'',slogan:'',tel:'',adres:'',web:''},unit:'adet',w:30,g:10,h:60,name:'',phone:'',file:'',tried:false};
var SEC=[['market','Market ve Mağaza','Bakkal, market, manav, butik','Atlet Poşet'],['firin','Fırın ve Pastane','Ekmek, simit, pasta, manav','Ekmek Poşeti'],['eticaret','E-ticaret Ürünleri','Online satış, gönderi','Kargo Poşeti'],['kuru','Kuru Temizleme','Askılı kıyafet, gömlek, takım','Kuru Temizleme Poşeti'],['sanayi','Sanayi ve Otomotiv','Parça, lastik, depolama','Kilitli Torba'],['hali','Halı Poşeti','Halı, kilim, perde, yorgan','Halı Poşeti']];
var CON=[['hafif','Hafif ürünler','Giyim, aksesuar, kozmetik'],['orta','Günlük alışveriş','Market ürünleri, karışık'],['agir','Ağır ürünler','Şişe, konserve, bakliyat'],['gida','Doğrudan gıda','Ekmek, meyve, açık gıda'],['soguk','Soğuk veya donuk','Buz, dondurma, donuk ürün'],['parca','Parça veya büyük eşya','Yedek parça, büyük eşya']];
/* sektör → ürünler (eprati.com kategorilerindeki gerçek ürünler; ilgisiz ürün gösterilmez) */
var SECP={market:['atlet-poset','rulo-manav-poseti','el-gecmeli-poset','kulplu-poset'],firin:['atlet-poset','rulo-manav-poseti','el-gecmeli-poset','kulplu-poset','ekmek-poseti','koli-kasa-poseti'],
  eticaret:['kargo-poseti','opp-cpp-bantli-torba','fatura-cebi'],kuru:['kuru-temizleme-poseti'],hali:['hali-poseti'],
  sanayi:['torba','bantli-torba','kilitli-torba','fermuarli-kilitli-torba','oto-lastik-poseti','bardak-poseti','film-bobin']};
var SECOZ=['market','firin','sanayi']; /* "Siz önerin" seçeneği yalnızca bu sektörlerde */
function prodOf(e){return e?{name:e[0],url:e[1],cat:e[2],icon:e[3],id:e[4],draw:e[5],koruk:!!e[6],std:e[7]||[],ust:e[8],ht:e[9]||null,kisa:e[10]||'',info:e[11]||{}}:null}
function prodById(id){for(var i=0;i<EP.length;i++)if(EP[i][4]===id)return prodOf(EP[i]);return null}
function prodByName(n){for(var i=0;i<EP.length;i++)if(EP[i][0]===n)return prodOf(EP[i]);return null}
var MODELLE=false; /* false yapılırsa "Önizleme" (poşet üzerinde gör) adımı tamamen kalkar */
var DEFD={atlet:[30,10,60],elgecme:[35,0,45],kulplu:[49,10,28],duz:[30,0,40]};
var SIZ=[['kucuk','Küçük','Eczane, butik, tek ürün'],['orta','Orta','Günlük alışveriş'],['buyuk','Büyük','Battal, toplu taşıma'],['ozel','Özel ölçü','Ölçüyü ben gireceğim'],['bilmiyorum','Bilmiyorum','Siz önerin']];
var PRI_H=[['yok','Baskısız','Stoktan, hemen teslim'],['std','Standart baskılı','Hazır uyarı baskılı'],['logo','Özel baskılı','Logonuz ve firma bilginiz']];
function haliPrev(){var f=A.print==='std'?'hali-standart.webp':A.print==='logo'?'':'hali-baskisiz.webp';return '<div class="hprev">'+(f?'<img src="'+R+'assets/urun/'+f+'" alt="'+(A.print==='std'?'Standart baskılı':'Baskısız')+' halı poşeti rulosu" width="160" height="160">':'<span class="hcimg" aria-hidden="true">Aa</span>')+'<div><b>'+(A.print==='std'?'Standart baskılı':A.print==='logo'?'Özel baskılı':'Baskısız')+' rulo</b><span>'+(A.print==='logo'?'Logonuzu aşağıdan yükleyin; baskı yerleşimini ekibimiz sizinle birlikte hazırlar.':'Fotoğraf temsilidir; üç türde de ölçü ve teknik özellikler aynıdır.')+'</span></div></div>'}
/* ürüne özel asistan profilleri */
var CONP=['atlet-poset','el-gecmeli-poset','kulplu-poset'];
var LONG='Pardesü, kaban gibi uzun giysiler';
var PROF={'kuru-temizleme-poseti':{
  sizeH:'Ölçü seçin',
  sizeP:'Ceket, gömlek ve bluz için genelde 60 × 90 cm tercih edilir; pardesü ve kaban için daha uzun ölçüler kullanılır. Makine rulosu sonsuz rulodur, makinede istediğiniz uzunlukta kesilir.',
  hint:{'60 cm makine rulosu':'Sonsuz rulo · makinede istediğiniz uzunlukta kesilir','60 × 90 cm':'Ceket, gömlek, bluz · en çok tercih edilen','60 × 120 cm':LONG,'60 × 150 cm':LONG,'60 × 180 cm':LONG},
  colors:KMAT,colLab:'Malzeme',
  pri:[['yok','Baskısız','Stoktan, hızlı teslim'],['logo','Baskılı','Logonuz ve iletişim bilgileriniz']],
  extra:function(){var mk=/makine/.test(sizeLabel());return [['Satış şekli',mk?'Makine rulosu (sonsuz)':A.size&&A.size!=='bilmiyorum'?'Çek-kopar (perforeli)':'—']].concat(!mk&&A.size&&A.size!=='bilmiyorum'?[['Askı deliği',A.aski==='omuz'?'Omuzluklu':'Düz']]:[])}}};
function prof(){return PROF[A.prod]||null}
function skipCon(){if(A.sector==='firin'&&allowG(curProd()))return true;var sp=curProd();if(sp&&/^s\d+$/.test(A.size||'')){var sr=sp.std[+A.size.slice(1)];if(sr&&sr[2]&&sr[2]!=='std')return true}return !!(A.prod&&A.prod!=='oneri'&&CONP.indexOf(A.prod)<0)}
function bodyList(){var p=prof();return p&&p.colors?p.colors:BODY}
function bodyHex(){if(A.noprint)return '#EEF3F8';var c=find(bodyList(),A.color)||find(BODY,A.color)||BODY[0];return c[1]}
function goProduct(rep){var p=curProd();if(!p)return;var q=[];if(A.sector==='firin'&&p.std.some(function(r){return r[2]==='firin'}))q.push('grp=firin');if(/^s\d+$/.test(A.size||''))q.push('olcu='+A.size);else if(A.size==='ozel'){q.push('en='+A.w,'boy='+A.h);if(A.g)q.push('koruk='+A.g)}if(A.content)q.push('icerik='+A.content);var u=R+p.url+(q.length?'?'+q.join('&'):'');if(rep)location.replace(u);else location.href=u}
function isHali(){var p=curProd();return !!(p&&p.ht)}
function pri(){var p=prof();return isHali()?PRI_H:p&&p.pri?p.pri:PRI}
var PRI=[['yok','Baskısız','En hızlı ve ekonomik'],['logo','1–3 renk logo','Logonuz ve iletişim bilgileriniz'],['foto','Çok renkli / fotoğraf','CMYK, tam renkli tasarım']];
function hasModel(){return MODELLE&&!!mockId()}
function order(){if(A.kargo||A.noprint)return [5,7];return A.studio?[4].concat(hasModel()?[8]:[]).concat([5,7]):[0,2,3]}
function nxt(s){var o=order(),i=o.indexOf(s);return o[Math.min(o.length-1,i+1)]}function prv(s){var o=order(),i=o.indexOf(s);return o[Math.max(0,i-1)]}
function curProd(){return (A.prod&&A.prod!=='oneri'?prodById(A.prod):null)||prodByName(recommend())}
function dimsOkA(){var p=curProd();if(p&&p.ht)return A.w>=10&&A.w<=200;return A.w>=5&&A.w<=200&&A.h>=5&&A.h<=300&&(!(p&&p.koruk)||(A.g>=0&&A.g<=A.w))}
function sizeHtml(){var p=curProd();if(!p)return '';var G=[];p.std.forEach(function(r){var k=r[2]||'std';if(G.indexOf(k)<0)G.push(k)});
  if(!A.sgrp||G.indexOf(A.sgrp)<0)A.sgrp=A.sector==='firin'&&G.indexOf('firin')>=0?'firin':G[0]||'std';
  var GN={std:'Standart',firin:'Fırınlar için',pasta:'Pasta ve tatlılar için'},h='';
  if(G.length>1)h+='<div class="szgrp" role="group" aria-label="Ölçü grubu">'+G.map(function(k){var on=A.sgrp===k;return '<button type="button" data-sg="'+k+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+(GN[k]||k)+'</button>'}).join('')+'</div>';
  var cards=[];if(A.prod==='kuru-temizleme-poseti')cards.push(['makine','60 cm makine rulosu',prof().hint['60 cm makine rulosu'],'']);
  p.std.forEach(function(r,i){var gk=r[2]||'std';if(G.length>1&&gk!==A.sgrp)return;
    if(p.ht&&p.ht[i])cards.push(['s'+i,p.ht[i][2],r[0]+' · 1 kg ≈ '+p.ht[i][1]+' m','']);
    else if(gk!=='std')cards.push(['s'+i,r[5],r[0],r[4]]);
    else{var hn=(prof()&&prof().hint&&prof().hint[r[0]])||(r[5]&&r[5].length<44?r[5]:'');cards.push(['s'+i,r[0],hn,''])}});
  if(!p.ht)cards.push(['ozel','Özel ölçü','Ölçünüzü yazın','']);cards.push(['bilmiyorum','Bilmiyorum','Siz önerin','']);
  return h+'<div class="szchips szgrid aszg">'+cards.map(function(c){var on=A.size===c[0];return '<button type="button" data-k="size" data-v="'+c[0]+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+(c[3]&&IC[c[3]]?'<i aria-hidden="true">'+icon(c[3],24)+'</i>':'')+'<span><b>'+esc(c[1])+'</b>'+(c[2]?'<small>'+esc(c[2])+'</small>':'')+'</span></button>'}).join('')+'</div>'}
function allowG(p){var g=[];(p?p.std:[]).forEach(function(r){var k=r[2]||'std';if(g.indexOf(k)<0)g.push(k)});if(g.length<2)return null;return A.sector==='firin'?['firin','pasta']:['std']}
function sizeOpts(onlyG){var p=curProd(),AG=allowG(p),o=(p?p.std:[]).map(function(r,i){var gk=r[2]||'std';if(AG&&AG.indexOf(gk)<0||onlyG&&gk!==onlyG)return null;if(gk!=='std')return ['s'+i,(r[4]&&IC[r[4]]?'<span class="oic">'+icon(r[4],26)+'</span>':'')+esc(r[5]),r[0]];return p.ht&&p.ht[i]?['s'+i,p.ht[i][2],r[0]+' genişlik · 1 kg ≈ '+p.ht[i][1]+' m']:['s'+i,r[0],(prof()&&prof().hint&&prof().hint[r[0]])||(function(){var z=(p.info&&p.info.z)||[];for(var k=0;k<z.length;k++)if(z[k][0]===r[0]&&z[k][1])return z[k][1];return 'Standart ölçü'})()]}).filter(function(x){return x});if(onlyG)return o;if(A.prod==='kuru-temizleme-poseti')o.unshift(['makine','60 cm makine rulosu',prof().hint['60 cm makine rulosu']]);if(p&&p.ht)return o.concat([['bilmiyorum','Bilmiyorum','Siz önerin']]);return o.concat([['ozel','Özel ölçü','Ölçüyü ben yazacağım'],['bilmiyorum','Bilmiyorum','Siz önerin']])}
function applySize(){var p=curProd();if(!p)return;var k=p.koruk;
  if(A.size==='makine'){A.w=60;A.g=0;A.h=90;return}
  if(/^s\d+$/.test(A.size||'')){var r=p.std[+A.size.slice(1)];if(r){A.w=r[1][0];A.g=k?r[1][1]:0;A.h=r[1][2]}}
  else if(A.size==='bilmiyorum'||(A.size==='ozel'&&!A._dimsSet)){var d=p.std.length?p.std[Math.floor(p.std.length/2)][1]:(DEFD[p.draw]||DEFD.duz);A.w=d[0];A.g=k?d[1]:0;A.h=d[2];if(A.size==='ozel')A._dimsSet=1}}
/* Kargo teklif formu (tasarımsız): seçim özeti, baskı türü, adet ve en az adet uyarısı */
function minQ(){var p=curProd();return p&&p.info&&p.info.m||0}
function kHead(){var K=A.kargo.K,t=kType(K,A.kargo.t),u=R+curProd().url+'?tur='+A.kargo.t+'&en='+A.w+'&boy='+A.h;
  return '<div class="ksum"><span>'+esc(curProd().name)+(K.types.length>1?' · <b>'+esc(t[1])+'</b>':'')+' · <b>'+kLab(A.w,A.h)+'</b></span><a href="'+u+'">Değiştir</a></div>'}
function kQty(){var pb=A.kpr==='baskili';
  return '<div class="full">'+(A.kargo.K.print?'<span style="font-size:14px;font-weight:600">Baskı</span><div class="szgrp" role="group" aria-label="Baskı" style="margin:6px 0 14px">'+[['baskili','Baskılı (logonuzla)'],['baskisiz','Baskısız']].map(function(b){var on=A.kpr===b[0];return '<button type="button" data-kpr="'+b[0]+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+b[1]+'</button>'}).join('')+'</div>':'')+
    '<label class="fld" style="margin:0">Adet<input type="number" inputmode="numeric" min="1" data-kq placeholder="ör. '+(pb?kFmt(kMin(A.kargo.K,A.w,A.h)).replace(/\./g,''):'5000')+'" value="'+esc(A.kq)+'"></label><div id="kwarn" aria-live="polite">'+kWarn()+'</div></div></div>'}
function kWarn(){var K=A.kargo.K,mn=kMin(K,A.w,A.h),n=parseInt(A.kq,10)||0,lk=kLink(K,A.kargo.t,A.w,A.h),buy=lk?' <a href="'+lk+'" target="_blank" rel="noopener">Baskısız olarak sitemizden hemen satın alın ↗</a>':'';
  if(A.kpr==='baskili'){if(n>0&&n<mn)return '<p class="kwarn"><b>Bu ölçüde baskılı üretim en az '+kFmt(mn)+' adettir.</b> '+kFmt(n)+' adette bu ölçüyü yalnızca baskısız alabilirsiniz.'+buy+'</p>';
    return '<p class="kinfo">Bu ölçüde baskılı üretim en az '+kFmt(mn)+' adet ile yapılır.</p>'}
  return '<p class="kinfo">'+(lk?'Bu ölçü stokta. Az adet için <a href="'+lk+'" target="_blank" rel="noopener">sitemizden hemen satın alabilirsiniz ↗</a>; yüksek adet için teklif gönderin.':'Özel ölçü yalnızca baskılı üretilir.')+'</p>'}
function sizeLabel(){if(A.kargo)return kLab(A.w,A.h);var p=curProd();if(!A.size)return '—';if(/^s\d+$/.test(A.size)&&p&&p.std[+A.size.slice(1)]){var sr=p.std[+A.size.slice(1)];return (sr[2]&&sr[2]!=='std'?sr[5]+' · ':'')+sr[0]}if(A.size==='bilmiyorum')return 'Siz önerin';if(A.size==='makine')return kNum(A.w||60)+' cm makine rulosu';if(p&&p.ht)return A.w+' cm (ara ölçü)';return dimsLabel(p?p.draw||'duz':'duz',A.w,A.g,A.h)}
function canGo(s){if(s===0)return !!A.sector;if(s===2)return !!A.prod;if(s===3)return !!A.size&&(A.size!=='ozel'||dimsOkA());if(s===4)return !!A.print;return true}
function opts(arr,key,icon){return '<div class="opts">'+arr.map(function(o){var on=A[key]===o[0];return '<button type="button" class="opt'+(icon?' icon':'')+(on?' on':'')+'" aria-pressed="'+on+'" data-k="'+key+'" data-v="'+o[0]+'">'+(icon?'<svg width="64" height="72" viewBox="0 0 64 72" fill="none" stroke="#24803A" stroke-width="2.5" stroke-linejoin="round" aria-hidden="true"><path d="'+o[2]+'"/></svg>'+o[1]:o[1]+'<small>'+o[2]+'</small>')+'</button>'}).join('')+'</div>'}
function recommend(){
  var sec=find(SEC,A.sector),rec=sec?sec[3]:'Atlet Poşet';
  if(A.prod&&A.prod!=='oneri'){var p=prodById(A.prod);if(p)return p.name}
  if(A.content==='soguk')rec='Dondurma-Buz Poşeti';
  if(A.sector==='sanayi'&&A.content==='parca')rec='Oto Lastik Poşeti';
  return rec;
}
function mockId(){var p=curProd();return p&&/^(atlet|elgecme|kulplu)$/.test(p.draw||'')?p.draw:null}
var AINKS=[['Otomatik','auto'],['Lacivert','#2B3787'],['Siyah','#1E1E1E'],['Beyaz','#FFFFFF'],['Kırmızı','#C62828'],['Yeşil','#2E7D32'],['Mavi','#1565C0'],['Altın','#B08A2E'],['Turuncu','#E8731F']];
/* ---- baskı editörü ---- */
var FONTS=[['Montserrat','800','Montserrat'],['Poppins','700','Poppins'],['Oswald','700','Oswald'],['Bebas Neue','400','Bebas Neue'],['Playfair Display','700','Playfair'],['Roboto Slab','700','Roboto Slab'],['Lobster','400','Lobster'],['Inter','600','Inter']];
var fontsAdded=false;function addFonts(){if(fontsAdded)return;fontsAdded=true;var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700;800&family=Poppins:wght@500;700&family=Oswald:wght@500;700&family=Bebas+Neue&family=Playfair+Display:wght@700&family=Roboto+Slab:wght@500;700&family=Lobster&display=swap';document.head.appendChild(l)}
function fontW(f){return (find(FONTS,f)||FONTS[7])[1]}
function ensureFont(f,cb){if(!document.fonts||!document.fonts.load)return cb();document.fonts.load(fontW(f)+' 40px "'+f+'"','ŞĞİöç').then(function(){cb()},function(){cb()})}
/* poşet ölçüleri (en × boy, cm) ve fotoğraftaki ön yüz sınırları */
var BAGSZ={atlet:{kucuk:[20,35],orta:[25,45],buyuk:[30,60]},elgecme:{kucuk:[25,35],orta:[35,45],buyuk:[45,55]},kulplu:{kucuk:[40,30],orta:[49,35],buyuk:[54,40]}};
var FACE={atlet:{x0:.075,x1:.925,top:.008,cut:.25,bot:.975},elgecme:{x0:.025,x1:.975,top:.003,cut:.16,bot:.99},kulplu:{x0:.045,x1:.955,top:.185,cut:.31,bot:.965}};
function bagCm(mid){if(A.w>0&&A.h>0)return [A.w,A.h];var t=BAGSZ[mid];return t.orta}
/* güvenli baskı alanı (çizim üzerinde, oransal) */
var SAFE={atlet:[.174,.437,.835,.904],elgecme:[.109,.283,.908,.913],kulplu:[.093,.387,.915,.889]};
function printArea(mid,M){var f=FACE[mid],cm=bagCm(mid),fw=(f.x1-f.x0)*M.w,ppc=fw/cm[0],r=SAFE[mid];
  var x0=r[0]*M.w,x1=r[2]*M.w,y0=r[1]*M.h,y1=r[3]*M.h;
  return {x0:x0,x1:x1,y0:y0,y1:y1,ppc:ppc,wcm:(r[2]-r[0])/(f.x1-f.x0)*cm[0],hcm:(r[3]-r[1])/(f.bot-f.top)*cm[1],cm:cm}}
A.els={logo:{y:.12,size:7,font:'',col:'Otomatik'},firma:{text:'',font:'Montserrat',size:4,col:'Otomatik',y:.33},slogan:{text:'',font:'Montserrat',size:1.5,col:'Otomatik',y:.47},iletisim:{text:'',font:'Inter',size:1.2,col:'Otomatik',y:.82},adres:{text:'',font:'Inter',size:1.3,col:'Otomatik',y:.94}};
A.sel='firma';A.adv=true;A.side='tek';A.face='on';A.showArea=true;A.F={on:A.els,arka:null};A.LG={on:null,arka:null};
function setFace(f){A.LG[A.face]=A.logoImg;A.face=f;if(!A.F[f]){A.F[f]=JSON.parse(JSON.stringify(A.F.on))}A.els=A.F[f];A.logoImg=A.LG[f]||null}
var SIDES=[['tek','Tek yüz','Sadece ön yüze baskı'],['ayni','Çift yüz · aynı','İki yüze aynı baskı'],['ayri','Çift yüz · ayrı','Ön ve arka farklı tasarım']];
var ELN=[['firma','Firma adı','ör. Yıldız Market','FİRMA ADI'],['slogan','Slogan','ör. Her zaman taze','Sloganınız'],['iletisim','Telefon / web','ör. 0212 000 00 00 · www.firma.com','0212 000 00 00 · www.firmaniz.com'],['adres','Adres','ör. Cumhuriyet Mah. Ekin Sk. No:5 Esenyurt / İstanbul','Adresiniz, İlçe / İl']];
var SZR={logo:[2,14],firma:[1.5,9],slogan:[.6,4],iletisim:[.5,3],adres:[.5,2.5]};
function elInk(k){var e=A.els[k];if(e.col!=='Otomatik')return find(AINKS,e.col)[1];var bg=bodyHex();return ['#2B3787','#1E1E1E','#FFFFFF'].sort(function(a,b){return cr(bg,b)-cr(bg,a)})[0]}
function anyText(){return ELN.some(function(n){return A.els[n[0]].text})}
/* boyut kaydırıcısı ve uyarıyı gerçek (sığan) boyutla eşitle */
function syncSz(k){var e=A.els[k];var q=document.querySelector('[data-elsize="'+k+'"]');if(q)q.value=e.size;var v=document.querySelector('[data-szv="'+k+'"]');if(v)v.textContent=e.size.toFixed(1).replace('.',',')+' cm';var w=document.querySelector('[data-elwarn="'+k+'"]');if(w){w.hidden=!e.fit;w.textContent=fitMsg(k)}}
/* baskı katmanını oluştur: tuval + öğe kutuları */
function buildPrint(ar,CW,CH){var c=document.createElement('canvas');c.width=CW;c.height=CH;var x=c.getContext('2d'),boxes={},cx=(ar.x0+ar.x1)/2,aw=ar.x1-ar.x0,ah=ar.y1-ar.y0,ph=!anyText()&&!A.logoImg,items=[];
  /* 1) ölç */
  if(A.logoImg){var e=A.els.logo,lh=e.size*ar.ppc,lw=A.logoImg.naturalWidth*lh/A.logoImg.naturalHeight;if(lw>aw){lw=aw;lh=A.logoImg.naturalHeight*lw/A.logoImg.naturalWidth}items.push({k:'logo',w:lw,h:lh,img:true})}
  ELN.forEach(function(n){var k=n[0],e=A.els[k],t=e.text||(ph?n[3]:'');if(!t)return;var px=e.size*ar.ppc/0.72,FN=function(p){return fontW(e.font)+' '+p+'px "'+e.font+'",Inter,Arial,sans-serif'};x.font=FN(px);
    var lines=t.split('\n').map(function(l){return l.trim()}).filter(function(l){return l}).slice(0,2);if(!lines.length)lines=[t];var w=Math.max.apply(null,lines.map(function(l){return x.measureText(l).width}));
    if((k==='firma'||k==='slogan')&&lines.length===1&&w>aw&&/ /.test(lines[0])){var L0=lines[0],bb=null;for(var ii=1;ii<L0.length;ii++)if(L0.charAt(ii)===' '){var a1=L0.slice(0,ii).trim(),a2=L0.slice(ii+1).trim(),mm=Math.max(x.measureText(a1).width,x.measureText(a2).width);if(!bb||mm<bb[2])bb=[a1,a2,mm]}if(bb){lines=[bb[0],bb[1]];w=bb[2]}}
    t=lines.join(' ');
    if(((k==='adres'&&w>aw*.7)||(k==='iletisim'&&w>aw))&&t.length>1){var best=null,cands=[];for(var i=1;i<t.length;i++)if(t.charAt(i)===' ')cands.push([t.slice(0,i),t.slice(i+1)]);
      var tryC=function(cs){cs.forEach(function(c){var m=Math.max(x.measureText(c[0]).width,x.measureText(c[1]).width);if(!best||m<best[2])best=[c[0],c[1],m]})};tryC(cands);
      if(!best||best[2]>aw){var cc=[];for(var j=1;j<t.length;j++)cc.push([t.slice(0,j)+(t.charAt(j-1)!==' '&&t.charAt(j)!==' '?'-':''),t.slice(j).replace(/^ /,'')]);var keep=best;best=null;tryC(cc);if(keep&&keep[2]<=best[2]*1.08)best=keep}
      lines=[best[0].replace(/ $/,''),best[1]];w=best[2]}
    e._lines=lines.length;
    if(w>aw){var mx=Math.floor(e.size*aw/w*10)/10;e.size=Math.max(SZR[k][0],mx);px=e.size*ar.ppc/0.72;x.font=FN(px);w=Math.max.apply(null,lines.map(function(l){return x.measureText(l).width}));e.fit=true;e._mx=e.size}else e.fit=e._mx!=null&&Math.abs(e.size-e._mx)<.05;
    syncSz(k);
    var lh=px*1.12;items.push({k:k,w:w,h:px*.95+(lines.length-1)*lh,px:px,lh:lh,lines:lines,font:FN(px)})});
  /* 2) yerleştir: istenen konum, sonra çakışmaları çöz, alana sığdır */
  var gap=ar.ppc*.5,tot=items.reduce(function(t,it){return t+it.h},0)+gap*Math.max(0,items.length-1);
  if(tot>ah&&items.length){var sc=ah/tot;items.forEach(function(it){it.h*=sc;it.w*=sc;if(it.px){it.px*=sc;it.lh*=sc;it.font=it.font.replace(/ [\d.]+px /,' '+it.px+'px ')}});gap*=sc}
  items.forEach(function(it){it.cy=ar.y0+A.els[it.k].y*ah});
  items.sort(function(a,b){return a.cy-b.cy});
  for(var p=0;p<items.length;p++){var it=items[p],top=it.cy-it.h/2,min=p?items[p-1].cy+items[p-1].h/2+gap:ar.y0;if(top<min)it.cy=min+it.h/2}
  var over=items.length?items[items.length-1].cy+items[items.length-1].h/2-ar.y1:0;
  if(over>0){for(var q=items.length-1;q>=0;q--){var it2=items[q],maxB=q<items.length-1?items[q+1].cy-items[q+1].h/2-gap:ar.y1;if(it2.cy+it2.h/2>maxB)it2.cy=maxB-it2.h/2}}
  /* 3) çiz */
  items.forEach(function(it){var e=A.els[it.k];if(!A._drag||A._drag!==it.k)e.y=ah>0?(it.cy-ar.y0)/ah:e.y;boxes[it.k]={x:cx-it.w/2,y:it.cy-it.h/2,w:it.w,h:it.h};
    if(it.img){x.drawImage(A.logoImg,cx-it.w/2,it.cy-it.h/2,it.w,it.h);return}
    x.font=it.font;x.globalAlpha=ph?0.55:1;x.fillStyle=elInk(it.k);x.textAlign='center';x.textBaseline='middle';
    it.lines.forEach(function(l,i){x.fillText(l,cx,it.cy-it.h/2+it.px*.475+i*it.lh+it.px*.04)});x.globalAlpha=1});
  return {c:c,boxes:boxes,ar:ar}}
/* poşet tabanı önbelleği */
var BASE={};
function baseData(mid,M,body,handle){var key=mid+body+handle;if(BASE[key])return BASE[key];var d=M.d,o=new Uint8ClampedArray(d.length),B=hexRGB(body),H=hexRGB(handle);
  for(var i=0;i<d.length;i+=4){var a=d[i+3];o[i+3]=a;if(!a)continue;var s=d[i]/127.5,bm=d[i+1]/255,hm=d[i+2]/255,sb=s<1?s:1,hl=(s-1)/.6;hl=hl<0?0:hl>1?1:hl;
    var r=B[0]*sb*(1-hl)+hl,g=B[1]*sb*(1-hl)+hl,b=B[2]*sb*(1-hl)+hl;
    if(hm>0){var h2=(s-1)/.8;h2=h2<0?0:h2>1?1:h2;r=r*bm+(H[0]*sb*(1-h2)+h2)*hm;g=g*bm+(H[1]*sb*(1-h2)+h2)*hm;b=b*bm+(H[2]*sb*(1-h2)+h2)*hm}
    o[i]=r*255;o[i+1]=g*255;o[i+2]=b*255}
  BASE[key]=o;return o}
function printing(){return A.print==='logo'||A.print==='foto'}
function drawOverlay(x,pr,CW){var ar=pr.ar;x.save();x.setLineDash([10,8]);x.lineWidth=Math.max(2,CW/420);x.strokeStyle='rgba(36,128,58,.9)';x.strokeRect(ar.x0,ar.y0,ar.x1-ar.x0,ar.y1-ar.y0);
  x.setLineDash([]);var fh=Math.max(13,CW*.026);x.font='600 '+fh+'px Inter,sans-serif';var lab='Baskı alanı ≈ '+Math.round(ar.wcm)+' × '+Math.round(ar.hcm)+' cm';var tw=x.measureText(lab).width;x.fillStyle='rgba(36,128,58,.92)';x.fillRect(ar.x0,ar.y0-fh*1.6,tw+16,fh*1.6);x.fillStyle='#fff';x.textBaseline='middle';x.textAlign='left';x.fillText(lab,ar.x0+8,ar.y0-fh*.8);
  var bx=pr.boxes[A.sel];if(bx){x.strokeStyle='#2B3787';x.setLineDash([5,4]);x.lineWidth=1.5;x.strokeRect(bx.x-6,bx.y-4,bx.w+12,bx.h+8);x.setLineDash([]);x.fillStyle='#2B3787';x.beginPath();x.arc(bx.x+bx.w+6,bx.y+bx.h/2,5,0,7);x.fill()}x.restore()}
/* view: 'taslak' (düz vektör, ölçüye göre) | 'model' (gölgeli poşet çizimi) */
function renderAst(cv,overlay,view){var p=curProd();if(!cv||!p)return;view=view||(A.step===8?'model':'taslak');
  if(view==='taslak'){if(!p.draw)return;cv._tok=(cv._tok||0)+1;
    var r=drawTaslak(cv,{tip:p.draw,w:A.w,g:A.g,h:A.h,ust:p.ust,body:bodyHex(),takviye:A.tak,handle:find(HANDLE,A.kulp)[1],dims:false,big:overlay,size:overlay?[900,900]:[600,600],
      print:printing()?function(ar,CW,CH){return buildPrint(ar,CW,CH)}:null});
    cv._pr=r.pr||null;if(overlay&&r.pr&&A.showArea!==false)drawOverlay(cv.getContext('2d'),r.pr,cv.width);return}
  var mid=mockId();if(!mid)return;var tok=(cv._tok||0)+1;cv._tok=tok;
  loadMock(mid,function(M){if(cv._tok!==tok)return;if(cv.width!==M.w||cv.height!==M.h){cv.width=M.w;cv.height=M.h}
    var x=cv.getContext('2d'),img=x.createImageData(M.w,M.h),o=img.data;o.set(baseData(mid,M,bodyHex(),find(HANDLE,A.kulp)[1]));
    var pr=printing()?buildPrint(printArea(mid,M),M.w,M.h):null;
    if(pr){var ar=pr.ar,L=pr.c.getContext('2d').getImageData(0,0,M.w,M.h).data,d=M.d,X0=Math.max(0,ar.x0-4|0),X1=Math.min(M.w,ar.x1+4|0),Y0=Math.max(0,ar.y0-4|0),Y1=Math.min(M.h,ar.y1+4|0);
      for(var y=Y0;y<Y1;y++)for(var xx=X0;xx<X1;xx++){var i=(y*M.w+xx)*4,la=L[i+3];if(!la||!d[i+3]||d[i+1]<128)continue;la/=255;var s=d[i]/127.5,sb=s<1?s:1,hl=(s-1)/.6;hl=hl<0?0:hl>1?1:hl;
        for(var c=0;c<3;c++){var v=(L[i+c]/255*sb)*(1-hl)+hl;o[i+c]=o[i+c]*(1-la)+v*255*la}}}
    cv._pr=null;x.putImageData(img,0,0)})}
function redrawAst(){if(A._raf)return;A._raf=requestAnimationFrame(function(){A._raf=0;renderAst($('#pvc'),true);renderAst($('#spc'),false)})}
function redrawSize(){var c=$('#adimc');if(c){var p=curProd();if(p&&p.draw&&dimsOkA())drawTaslak(c,{tip:p.draw,w:A.w,g:A.g,h:A.h,ust:p.ust,body:bodyHex(),handle:find(HANDLE,A.kulp)[1],dims:true,vector:true,size:[700,700]})}}
function bindCanvas(){var cv=$('#pvc');if(!cv||cv._bound)return;cv._bound=1;var drag=null;
  function pt(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]}
  cv.addEventListener('pointerdown',function(e){var pr=cv._pr;if(!pr)return;var p=pt(e),hit=null,ha=1e12;Object.keys(pr.boxes).forEach(function(k){var b=pr.boxes[k];if(p[0]>=b.x-10&&p[0]<=b.x+b.w+10&&p[1]>=b.y-8&&p[1]<=b.y+b.h+8){var ar2=k===A.sel?-1:b.w*b.h;if(ar2<ha){ha=ar2;hit=k}}});
    if(!hit)return;e.preventDefault();cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);var ah=pr.ar.y1-pr.ar.y0;drag={k:hit,y0:p[1],e0:A.els[hit].y,ah:ah};A._drag=hit;if(A.sel!==hit){A.sel=hit;syncCards()}redrawAst()});
  cv.addEventListener('pointermove',function(e){var pr=cv._pr;if(!pr)return;var p=pt(e);if(!drag){var over=Object.keys(pr.boxes).some(function(k){var b=pr.boxes[k];return p[0]>=b.x-10&&p[0]<=b.x+b.w+10&&p[1]>=b.y-8&&p[1]<=b.y+b.h+8});cv.style.cursor=over?'ns-resize':'default';return}
    A.els[drag.k].y=Math.max(0,Math.min(1,drag.e0+(p[1]-drag.y0)/drag.ah));redrawAst()});
  ['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){drag=null;A._drag=null;redrawAst()})})}
function syncCards(){Array.prototype.forEach.call(document.querySelectorAll('.elcard'),function(c){var k=c.getAttribute('data-card'),on=k===A.sel;c.classList.toggle('on',on);var b=c.querySelector('.elbody');if(b)b.hidden=!(on&&(A.adv||k==='logo'))})}
function elCard(k,label,ph,isLogo){var e=A.els[k],on=A.sel===k,r=SZR[k];
  var cols='<div class="pcolors sm">'+AINKS.map(function(c){var o=e.col===c[0];return '<button type="button" data-elcol="'+k+'|'+c[0]+'" class="'+(o?'on':'')+(c[1]==='auto'?' autoink':'')+'" aria-pressed="'+o+'" aria-label="'+label+' rengi '+c[0]+'" title="'+c[0]+'"'+(c[1]==='auto'?'':' style="background:'+c[1]+'"')+'>'+(c[1]==='auto'?'A':'')+'</button>'}).join('')+'</div>';
  return '<div class="elcard'+(on?' on':'')+'" data-card="'+k+'"><div class="elhead" data-elsel="'+k+'"><b>'+label+'</b>'+(isLogo?'<span class="muted">'+esc(A.file)+'</span>':(k==='firma'||k==='slogan')?'<textarea data-eltext="'+k+'" rows="'+Math.min(2,(e.text||'').split('\n').length)+'" placeholder="'+esc(ph)+'" maxlength="70" aria-label="'+label+'">'+esc(e.text)+'</textarea>':'<input data-eltext="'+k+'" value="'+esc(e.text)+'" placeholder="'+esc(ph)+'" maxlength="70" aria-label="'+label+'">')+'</div>'+(k==='firma'?'<p class="elhint">İki satır yazmak için satır sonunda Enter\'a basın.</p>':'')+
   '<div class="elbody"'+(on&&(A.adv||isLogo)?'':' hidden')+'>'+(isLogo&&A.logoInfo&&logoMsg(A.logoInfo)?'<p class="elinfo">'+esc(logoMsg(A.logoInfo))+(A.logoInfo.orig?' <button type="button" class="linkbtn" data-logoorig>'+(A.logoImg===A.logoInfo.orig?'Arka planı kaldır':'Orijinali kullan')+'</button>':'')+'</p>':'')+(isLogo?'':'<label class="elrow">Yazı tipi<select data-elfont="'+k+'">'+FONTS.map(function(f){return '<option value="'+f[0]+'"'+(e.font===f[0]?' selected':'')+' style="font-family:\''+f[0]+'\'">'+f[2]+'</option>'}).join('')+'</select></label>')+
   '<label class="elrow">Boyut <span class="szv" data-szv="'+k+'">'+e.size.toFixed(1).replace('.',',')+' cm</span><input type="range" min="'+r[0]+'" max="'+r[1]+'" step="0.1" value="'+e.size+'" data-elsize="'+k+'"></label>'+
   (isLogo?'':'<div class="elrow">Renk'+cols+'</div>')+'<p class="elwarn" data-elwarn="'+k+'"'+(e.fit?'':' hidden')+'>'+fitMsg(k)+'</p></div></div>'}
function fitMsg(k){var e=A.els[k],two=(e._lines||1)>1;return 'Bu, baskı alanına sığan en büyük boyut.'+((k==='firma'||k==='slogan')&&!two?' Daha büyük yazı için metni iki satıra bölün (Enter).':'')}

function drawSide(){
  var sec=find(SEC,A.sector);
  $('#rec').textContent=recommend();var mr=$('#mrec');if(mr)mr.innerHTML='<span>Önerimiz</span><b>'+esc(recommend())+'</b><a href="#oneri">Özet ↓</a>';
  var cpw=A.prod&&A.prod!=='oneri'?prodById(A.prod):null;$('#why').textContent=cpw&&cpw.kisa?cpw.kisa+(A.noprint?' Ölçü ve kalınlığı birlikte netleştiririz.':' Seçimlerinize göre ölçü, kalınlık ve baskıyı birlikte netleştiririz.'):sec?sec[1]+' işletmelerinin en çok tercih ettiği çözümlerden biri. Seçimlerinize göre ölçü, kalınlık ve baskıyı birlikte netleştiririz.':'Sektörünüzü seçtiğinizde size en uygun poşeti burada göstereceğiz.';
  function lab(arr,k){var f=find(arr,A[k]);return f?f[1]:'—'}
  var rows=[['Sektör',sec?sec[1]:'—'],['Ürün',A.prod?recommend():'—'],['Ölçü',sizeLabel()]].concat(curProd()&&curProd().draw==='elgecme'?[['Takviye',A.tak?'Var':'Yok']]:[]).concat(prof()&&prof().extra?prof().extra():[]).concat(isHali()?[['Malzeme',lab(MATS,'mat')]]:(skipCon()?[]:[['İçerik',lab(CON,'content')]]).concat([[(prof()&&prof().colLab)||'Poşet rengi',A.color]])).concat(mockId()==='kulplu'?[['Kulp rengi',A.kulp]]:[]).concat([['Baskı',lab(pri(),'print')||'—']]).concat(isHali()?[['Satış','Net kg, bobin darası düşülür']]:[]).concat((A.print==='logo'||A.print==='foto')&&!isHali()?[['Baskı tarafı',find(SIDES,A.side)[1]]]:[]);
  if(A.noprint){rows=[['Ürün',curProd().name],['Ölçü',sizeLabel()],['Renk','Şeffaf'],['Baskı','Baskısız']]}
  if(A.kargo){var kn=parseInt(A.kq,10)||0;rows=[['Ürün',curProd().name]].concat(A.kargo.K.types.length>1?[['Çeşit',kType(A.kargo.K,A.kargo.t)[1]]]:[]).concat([['Ölçü',kLab(A.w,A.h)]]).concat(A.kargo.K.print?[['Baskı',A.kpr==='baskisiz'?'Baskısız':'Baskılı']]:[]).concat([['Adet',kn?kFmt(kn):'—']])}
  var sp=$('#sprev'),cp=curProd(),okp=!A.kargo&&!!(cp&&cp.draw&&A.size&&A.step>=3&&A.step!==4&&A.step!==8);if(sp){sp.hidden=!okp;if(okp)renderAst($('#spc'),false,hasModel()?'model':'taslak')}if(sp&&A.kargo&&$('#spc')){sp.hidden=false;drawKargo($('#spc'),{t:A.kargo.t,kind:A.kargo.K.kind,w:A.w,h:A.h,size:600})}
  $('#summary').innerHTML=rows.map(function(r){return '<li><span>'+r[0]+'</span><b style="font-weight:600;text-align:right">'+esc(r[1])+'</b></li>'}).join('');
  var n=[];
  if(A.content==='agir')n.push('Kalın ve dayanıklı film önerilir');
  if(A.content==='gida'||['firin'].indexOf(A.sector)>=0)n.push('Gıdaya uygun · TR-34-K-282635');
  if(A.print&&A.print!=='yok'&&!(isHali()&&A.print==='std'))n.push('Firmanıza özel tasarım');
  if(A.size==='ozel')n.push('Özel ölçü üretim');var pp=curProd();if(pp&&pp.koruk&&A.size&&A.g>0)n.push('Körüklü');
  var rl=$('#recl');if(rl)rl.textContent=A.kargo?'SEÇİMİNİZ':'ÖNERİMİZ';
  if(A.kargo)n=kLink(A.kargo.K,A.kargo.t,A.w,A.h)?[]:['Özel ölçü üretim'];
  $('#notes').innerHTML=n.map(function(x){return '<span class="note">'+x+'</span>'}).join('');
}

function drawTip(){var el=$('#ctip');if(!el)return;if(isHali()){el.hidden=true;return}var mid=mockId(),t='',btns=[];
  if(mid==='kulplu'){var rec=PAIR[A.color]||[];
    if(A.kulp===A.color)t='Poşet ve kulp aynı renkte: sade ve bütünlüklü bir görünüm.';
    else if(CLASH[A.color+'|'+A.kulp])t=A.color+' poşet ile '+A.kulp.toLocaleLowerCase('tr')+' kulp yan yana yorucu durabilir. '+PAIRTXT[A.color];
    else if(rec.indexOf(A.kulp)>=0)t='Uyumlu seçim. '+PAIRTXT[A.color];
    else t=PAIRTXT[A.color];
    rec.forEach(function(k){if(k!==A.kulp)btns.push(['data-kulp',k,k+' kulp'])});
    if(A.logoCol){var lk=nearestOf(HANDLE,A.logoCol)[0];if(lk!==A.kulp){t+=' Logonuzun ana rengi '+lk.toLocaleLowerCase('tr')+' tonunda; kulbu bu renkte seçmek tasarımı bütünleştirir.';btns.unshift(['data-kulp',lk,lk+' kulp (logonuzun rengi)'])}}
  }else{
    var dark=hexL(bodyHex())<.25;
    var bad=(A.print==='logo'||A.print==='foto')?ELN.map(function(n){return n[0]}).filter(function(k){return A.els[k].col!=='Otomatik'&&cr(bodyHex(),elInk(k))<2.2}):[];if(bad.length){var bi=AINKS.slice(1).sort(function(a,b){return cr(bodyHex(),b[1])-cr(bodyHex(),a[1])})[0];t=A.color+' poşet üzerinde '+bad.map(function(k){return find(ELN,k)[1].toLocaleLowerCase('tr')}).join(', ')+' rengi zor okunur. '+bi[0]+' öneririz.';btns.push(['data-elcol',bad[0]+'|'+bi[0],bi[0]+' renk'])}
    else t=dark?A.color+' poşette beyaz ya da açık renkli baskı en iyi okunur.':A.color+' poşette koyu renkli baskı uzaktan net okunur.';
    if(A.logoCol&&cr(bodyHex(),A.logoCol)<2){t='Logonuzun ana rengi bu zemine çok yakın, logonuz kaybolabilir. Daha zıt bir poşet rengi deneyin.';var alt=BODY.slice().sort(function(a,b){return cr(b[1],A.logoCol)-cr(a[1],A.logoCol)});btns.push(['data-body',alt[0][0],alt[0][0]+' poşet']);if(alt[1][0]!=='Siyah')btns.push(['data-body',alt[1][0],alt[1][0]+' poşet'])}
  }
  el.innerHTML='<p><span aria-hidden="true">💡</span>'+esc(t)+'</p>'+(btns.length?'<div class="ctb">'+btns.slice(0,3).map(function(b){return '<button type="button" '+b[0]+'="'+b[1]+'">'+esc(b[2])+' uygula</button>'}).join('')+'</div>':'');
}
function drawSteps(){
  var L5=(A.kargo||A.noprint)?['İletişim']:A.studio?['Tasarım'].concat(hasModel()?['Önizleme']:[]).concat(['İletişim']):['Sektör','Ürün','İçerik'],o=order(),v=A.step===6?L5.length-1:Math.min(L5.length-1,o.indexOf(A.step));var st=$('#steptxt');if(st)st.textContent=A.step!==7?(L5.length>1?'Adım '+(v+1)+' / '+L5.length+' · ':'Son adım · ')+L5[v]:'Tamamlandı';
  $('#steps').innerHTML=L5.map(function(l,i){return '<li class="'+(i<v?'done':i===v?'cur':'')+'"><span></span>'+(i+1)+'. '+l+'</li>'}).join('');
}
function dimHint(){var el=$('#dimhint');if(!el)return;if(isHali()){el.textContent=dimsOkA()?'Boy, halının uzunluğuna göre kesilir.':'Genişlik 10–200 cm arasında olmalı.';return}var cp=curProd();el.textContent=dimsOkA()?(cp&&cp.koruk?(cp.draw==='kulplu'?'Dip körüğü, poşetin tabanındaki katlamadır.':'Körük, poşetin yanlarındaki kıvrımdır. Ölçü "en + körük + körük × boy" diye yazılır.'):'Ölçüyü santimetre olarak yazın.'):'En 5–200 cm, boy 5–300 cm arasında olmalı'+(cp&&cp.koruk?'; körük enden büyük olamaz':'')+'.';el.className='muted full'+(dimsOkA()?'':' bad')}
function normA(){if(!find(bodyList(),A.color))A.color=bodyList()[0][0];if(A.step===4&&!A.print&&!isHali())A.print='logo';if(!find(bodyList(),A.color))A.color='Beyaz';if(A.print&&!find(pri(),A.print))A.print=null;if(skipCon())A.content=null}
function drawQ(){normA();
  var s=A.step,h='';
  if(s===0)h='<h2 class="qh">Merhaba! Hangi işle uğraşıyorsunuz?</h2><p class="muted" style="margin:0 0 24px">Sektörünüzü seçin, size en çok kullanılan poşetlerden başlayalım.</p>'+opts(SEC,'sector');
  if(s===1)h='';
  if(s===9){var cp=A.prod&&A.prod!=='oneri'?prodById(A.prod):curProd(),I=(cp&&cp.info)||{};
    var vis=I.img?'<img src="'+R+I.img+'" alt="'+esc(cp.name)+'" width="320" height="320">':cp&&cp.draw?'<canvas id="tanicv" role="img" aria-label="'+esc(cp.name)+' çizimi"></canvas>':'<span class="tnic">'+(cp&&IC[cp.icon]?icon(cp.icon,120,'#2B3787'):'')+'</span>';
    h='<span class="eyebrow">ÜRÜNÜ TANIYIN</span><h2 class="qh" style="margin-top:4px">'+esc(cp?cp.name:'')+'</h2>'
     +'<div class="tani"><div class="tvis">'+vis+'</div><div><p class="muted" style="margin:0 0 14px">'+esc(I.d||'')+'</p>'
     +((I.f||[]).length?'<ul class="tfeat">'+I.f.map(function(f){return '<li>'+esc(f)+'</li>'}).join('')+'</ul>':'')
     +((I.x||[]).length?'<div class="tfacts">'+I.x.map(function(f){return '<div><span>'+esc(f[0])+'</span><b>'+esc(f[1])+'</b></div>'}).join('')+'</div>':'')+'</div></div>'
     +(cp&&cp.ht?'<div class="tdara"><b>Bobin darası düşülür.</b> Ruloyu tartar, içteki karton bobinin ağırlığını düşer ve yalnızca poşetin net ağırlığını faturalarız.</div>':'')
     +((I.z||[]).length?'<h3 class="th3">Ölçüler</h3><div class="tsz">'+I.z.map(function(r){return '<div><b>'+esc(r[0])+'</b><span>'+esc(r[1]||'')+'</span></div>'}).join('')+'</div>'+(I.n&&!/aktarılacak|\[/.test(I.n)?'<p class="muted" style="font-size:13px;margin:8px 0 0">'+esc(I.n)+'</p>':''):'')
     +((I.q||[]).length?'<h3 class="th3">Sık sorulanlar</h3><div class="doc">'+I.q.map(function(x){return '<details class="qa"><summary>'+esc(x[0])+'<span aria-hidden="true"></span></summary><div>'+esc(x[1])+'</div></details>'}).join('')+'</div>':'')
     +(cp?'<p style="margin:18px 0 0"><a href="'+R+cp.url+'" target="_blank" rel="noopener" style="font-weight:600">Tüm detaylar: ürün sayfası ↗</a></p>':'');}
  if(s===2){var ids=SECP[A.sector]||(A.prod&&A.prod!=='oneri'?[A.prod]:SECP.market),sn=find(SEC,A.sector);
    h=(A.sector==='eticaret'?'<div class="eldmini"><span><b>Az adette, baskısız kargo poşeti mi lazım?</b> Stok ölçüleri sitemizden hemen satın alabilirsiniz.</span><a href="https://www.eldora.com.tr/" target="_blank" rel="noopener">Hemen satın al ↗</a></div>':'')+
      '<h2 class="qh">Hangi ürünü istiyorsunuz?</h2><p class="muted" style="margin:0 0 24px">'+(sn?esc(sn[1])+' için ürettiğimiz poşetler.':'')+(SECOZ.indexOf(A.sector)>=0||!SECP[A.sector]?' Emin değilseniz "Siz önerin" deyin.':'')+'</p><div class="opts prods">'+
      ids.map(function(id){var p=prodById(id);if(!p)return '';var on=A.prod===id;return '<button type="button" class="opt icon prod'+(on?' on':'')+'" aria-pressed="'+on+'" data-k="prod" data-v="'+id+'">'+(IC[p.icon]?icon(p.icon,54,'#24803A'):'')+esc(p.name)+'</button>'}).join('')+
      (SECOZ.indexOf(A.sector)>=0||!SECP[A.sector]?'<button type="button" class="opt icon prod'+(A.prod==='oneri'?' on':'')+'" aria-pressed="'+(A.prod==='oneri')+'" data-k="prod" data-v="oneri"><svg width="54" height="54" viewBox="0 0 64 72" fill="none" stroke="#24803A" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M26 22a6 6 0 1 1 8 6c-2 1-2 3-2 6M32 42v2"/></svg>Siz önerin</button>':'')+'</div>';}
  if(s===3&&A.s3==='content'){h='<h2 class="qh">Poşete ne koyacaksınız?</h2><p class="muted" style="margin:0 0 24px">İsteğe bağlı. Kalınlığı doğru belirlememize yardımcı olur; emin değilseniz atlayabilirsiniz.</p>'+opts(CON,'content')}
  else if(s===3){var cp=curProd();h=cp&&cp.ht?'<h2 class="qh">Ne paketleyeceksiniz?</h2><p class="muted" style="margin:0 0 24px">Ölçüyü bilmenize gerek yok. Halı türünü seçin, uygun genişliği biz önerelim. Ölçünüzü biliyorsanız kendiniz de yazabilirsiniz.</p>'+sizeHtml():(prof()&&prof().sizeH?'<h2 class="qh">'+prof().sizeH+'</h2><p class="muted" style="margin:0 0 24px">'+prof().sizeP+'</p>'+sizeHtml():(A.sector==='firin'&&allowG(curProd())?'<h2 class="qh">Poşete ne koyacaksınız?</h2><p class="muted" style="margin:0 0 24px">Ekmek sayısına ya da kutunuza göre seçin; uygun poşet ölçüsü kartta yazar.</p>'+sizeHtml():'<h2 class="qh">Ölçüsü ne olsun?</h2><p class="muted" style="margin:0 0 24px">'+(cp&&cp.std.length?'Standart ölçülerimizden birini seçin ya da kendi ölçünüzü yazın. ':'Ölçünüzü yazın; bilmiyorsanız biz önerelim. ')+'Seçtiğiniz ölçüyle ürün sayfası açılır; tasarımı orada yaparsınız.</p>'+sizeHtml()));
    if(A.size==='ozel'&&cp&&cp.ht){h+='<div class="dims"><div class="f3 two"><label class="fld">Genişlik (cm)<input type="number" inputmode="numeric" min="10" max="200" data-dim="w" value="'+A.w+'"></label><p class="muted full" id="dimhint" style="font-size:13px;margin:0">Boy, halının uzunluğuna göre kesilir.</p></div></div>'}
    else if(A.size==='ozel'){var kk=cp&&cp.koruk;h+='<div class="dims"><div class="f3'+(kk?'':' two')+'"><label class="fld">En (cm)<input type="number" inputmode="numeric" min="5" max="200" data-dim="w" value="'+A.w+'"></label>'+(kk?'<label class="fld">'+(cp.draw==='kulplu'?'Dip körüğü':'Körük')+' (cm)<input type="number" inputmode="numeric" min="0" data-dim="g" value="'+A.g+'"></label>':'')+'<label class="fld">Boy (cm)<input type="number" inputmode="numeric" min="5" max="300" data-dim="h" value="'+A.h+'"></label><p class="muted full" id="dimhint" style="font-size:13px;margin:0"></p></div>'+(cp&&cp.draw?'<div class="adim"><canvas id="adimc" role="img" aria-label="Ölçü çizimi"></canvas></div>':'')+'</div>';}}
  if(s===4){var cpp=curProd(),mid=cpp&&cpp.draw,kul=mockId()==='kulplu';
    var sw=function(pal,cur,attr){return '<div class="pcolors">'+pal.map(function(c){return '<button type="button" '+attr+'="'+c[0]+'" class="'+(cur===c[0]?'on':'')+'" aria-pressed="'+(cur===c[0])+'" aria-label="'+c[0]+'" title="'+c[0]+'" style="background:'+c[1]+'"></button>'}).join('')+'</div>'};
    h='<h2 class="qh">'+(isHali()?'Baskı türünü seçin':'Tasarımınızı yapın')+'</h2>'+(mid&&!isHali()&&A.studio?'<div class="szbar"><span>Seçtiğiniz ölçü: <b>'+esc(sizeLabel())+'</b></span><a href="'+(curProd()?R+curProd().url+(A.backq||''):'#')+'">Ölçüyü değiştir</a></div>':'')+'<p class="muted" style="margin:0 0 20px">'+(isHali()?'Baskısız ve standart baskılı ruloları stoktan veririz. Özel baskıda logonuzu yükleyin, yerleşimi ekibimiz sizinle birlikte hazırlar.':mid?''+'Firma adınızı yazın ya da logonuzu yükleyin'+(hasModel()?'; sonraki adımda poşet üzerinde nasıl duracağını göreceksiniz.':'.'):'Bu üründe baskı tasarımını ekibimiz sizinle birlikte hazırlar. Renk ve baskı tercihinizi seçin, logonuzu yükleyin.')+'</p>'+
      '<div class="pvwrap'+(mid?'':' solo')+'">'+(mid?'<div class="pv taslak"><canvas id="pvc" role="img" aria-label="Poşet tasarım taslağı"></canvas><span class="pvnote">Taslak · ölçüye göre</span>'+((A.print==='logo'||A.print==='foto')?'<button type="button" class="areabtn" id="areabtn">'+(A.showArea===false?'Baskı alanını göster':'Baskı alanını gizle')+'</button>'+(A.side==='ayri'?'<span class="facelab">'+(A.face==='on'?'Ön yüz':'Arka yüz')+'</span>':''):'')+'</div>':'')+
      '<div class="pvctl">'+(isHali()?haliPrev()+'<p class="dlab">Malzeme</p>'+opts(MATS,'mat'):NOTICE+'<p class="dlab">'+((prof()&&prof().colLab)||'Poşet rengi')+' <span>· '+A.color+'</span></p>'+sw(bodyList(),A.color,'data-body'))+
      (kul?'<p class="dlab">Kulp rengi <span>· '+A.kulp+'</span></p>'+sw(HANDLE,A.kulp,'data-kulp'):'')+
      '<div class="ctip" id="ctip"></div>'+
      '<p class="dlab" style="margin-top:18px">'+(isHali()?'Baskı türü':'Baskı')+'</p>'+opts(pri(),'print')+(isHali()?'<p class="muted" style="font-size:13px;margin:8px 0 0">Üç türde de ölçü ve teknik özellikler aynıdır.</p>':'')+
      ((A.print==='logo'||A.print==='foto')&&!isHali()?'<p class="dlab" style="margin-top:16px">Baskı tarafı</p><div class="sides">'+SIDES.map(function(o){var on=A.side===o[0];return '<button type="button" data-side="'+o[0]+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'"><b>'+o[1]+'</b><span>'+o[2]+'</span></button>'}).join('')+'</div>'+
        (A.side==='ayri'?'<div class="faces" role="tablist" aria-label="Yüz seçimi">'+[['on','Ön yüz'],['arka','Arka yüz']].map(function(f){var on=A.face===f[0];return '<button type="button" role="tab" data-face="'+f[0]+'" aria-selected="'+on+'" class="'+(on?'on':'')+'">'+f[1]+'</button>'}).join('')+'</div><p class="muted" style="font-size:13px;margin:6px 0 0">'+(A.face==='on'?'Ön yüzü tasarlıyorsunuz.':'Arka yüzü tasarlıyorsunuz. İlk açılışta ön yüzün kopyası gelir, dilediğiniz gibi değiştirin.')+'</p>':''):'')+
      ((A.print==='logo'||A.print==='foto')&&!mid?'<label class="drop" style="margin-top:18px"><b>'+(A.file?'Yüklendi: '+esc(A.file):'Logonuzu veya tasarımınızı yükleyin (isteğe bağlı)')+'</b><span class="muted" style="font-size:13px">PNG, JPG, PDF ya da AI. Baskı yerleşimini ekibimiz hazırlar.</span><input type="file" accept="image/*,.pdf,.ai" data-file="a"></label>':'')+
      ((A.print==='logo'||A.print==='foto')&&mid?'<div class="ptx"><p class="dlab" style="margin-top:18px">Poşetin üzerine yazılacaklar</p><p class="muted" style="font-size:13px;margin:-4px 0 12px">Firma adınızı ve iletişim bilgilerinizi yazın, poşette anında görün. İsterseniz yazıyı önizlemede <b>sürükleyerek</b> yerini değiştirebilirsiniz.</p>'+
        (A.logoImg?elCard('logo','Logo','',true):'')+ELN.map(function(n){return elCard(n[0],n[1],n[2])}).join('')+'<button type="button" class="advbtn" data-adv aria-expanded="'+A.adv+'">'+(A.adv?'Yazı tipi, boyut ve renk ayarlarını gizle ▴':'Yazı tipi, boyut ve renk ayarları ▾')+'</button>'+
        '<label class="drop"><b>'+(A.logoImg?'Logoyu değiştir':'Logonuz varsa yükleyin (isteğe bağlı)')+'</b><span class="muted" style="font-size:13px">PNG, JPG ya da SVG. Logo da sürüklenebilir ve boyutlandırılabilir.</span><input type="file" accept="image/*,.pdf,.ai" data-file="a"></label></div>':'')+
      '</div></div>';}
  if(s===8){h='<h2 class="qh">Poşetinizde nasıl duracak?</h2><p class="muted" style="margin:0 0 20px">Tasarımınızı poşetin çizimi üzerinde, aşağı yukarı nasıl görüneceğini gösteriyoruz. Kesin baskı yerleşimini sipariş aşamasında birlikte netleştiririz.</p>'+
    '<div class="pvwrap"><div class="pv model"><canvas id="pvc" role="img" aria-label="Poşet üzerinde tasarım önizlemesi"></canvas><span class="pvnote">Önizleme temsilidir</span>'+(A.side==='ayri'?'<span class="facelab">'+(A.face==='on'?'Ön yüz':'Arka yüz')+'</span>':'')+'</div>'+
    '<div class="pvctl">'+NOTICE+'<ul class="msum">'+[['Ürün',recommend()],['Ölçü',sizeLabel()],['Poşet rengi',A.color]].concat(mockId()==='kulplu'?[['Kulp rengi',A.kulp]]:[]).concat([['Baskı',(find(PRI,A.print)||[0,'—'])[1]]]).map(function(r){return '<li><span>'+r[0]+'</span><b>'+esc(r[1])+'</b></li>'}).join('')+'</ul>'+
    (A.side==='ayri'?'<div class="faces" role="tablist" aria-label="Yüz seçimi">'+[['on','Ön yüz'],['arka','Arka yüz']].map(function(f){var on=A.face===f[0];return '<button type="button" role="tab" data-face="'+f[0]+'" aria-selected="'+on+'" class="'+(on?'on':'')+'">'+f[1]+'</button>'}).join('')+'</div>':'')+'</div></div>';}
  if(s===5){var e=A.tried;h=(A.kargo?kHead():A.noprint?'<div class="szbar"><span>'+esc(curProd().name)+' · Seçtiğiniz ölçü: <b>'+esc(sizeLabel())+'</b></span><a href="'+R+curProd().url+(A.backq||'')+'">Ölçüyü değiştir</a></div>':'')+'<h2 class="qh">'+(A.kargo?'Teklif için bilgileriniz':'Son adım: size nasıl ulaşalım?')+'</h2><p class="muted" style="margin:0 0 24px">Bilgilerinizi girin; satış ekibimiz teklifinizi e-posta ya da telefonla iletir. Üyelik gerekmez.</p><div class="f2">'+
    '<label class="fld">Ad soyad<em class="req">Zorunlu</em><input data-in="name" autocomplete="name" value="'+esc(A.name)+'" class="'+(e&&!A.name.trim()?'err':'')+'"></label>'+
    '<label class="fld">Telefon<em class="req">Zorunlu</em><input type="tel" data-in="phone" placeholder="05xx xxx xx xx" value="'+esc(A.phone)+'" class="'+(e&&A.phone.trim().length<7?'err':'')+'"></label>'+
    '<label class="fld">Firma adı<em>İsteğe bağlı</em><input autocomplete="organization" value="'+esc(A.pt.firma)+'"></label><label class="fld">E-posta<em class="req">Zorunlu</em><input type="email" data-in="email" autocomplete="email" value="'+esc(A.email||'')+'" class="'+(e&&!EMRE.test(A.email||'')?'err':'')+'"></label>'+
    (A.kargo?kQty():'<div class="full"><span style="font-size:14px;font-weight:600">Yaklaşık miktar</span><div style="display:flex;flex-wrap:wrap;align-items:center"><input type="number" aria-label="Miktar" data-gq value="'+esc(A.qty||'')+'" placeholder="ör. '+(minQ()?String(minQ()):'5000')+'" class="'+(e&&minQ()&&(parseInt(A.qty,10)||0)<minQ()?'err':'')+'" style="flex:1 1 200px;min-height:50px;border:2px solid #DDE1EA;border-radius:12px;padding:0 14px;margin:6px 10px 0 0">'+(minQ()?'<span style="font-weight:600;margin-top:6px">adet</span>':'<div class="seg" role="group" aria-label="Birim"><button type="button" data-unit="adet" class="'+(A.unit==='adet'?'on':'')+'">Adet</button><button type="button" data-unit="kg" class="'+(A.unit==='kg'?'on':'')+'">Kg</button></div>')+'</div><p class="muted" style="font-size:13px;margin:6px 0 0">'+(minQ()?'Bu üründe en az teklif miktarı: <b>'+kFmt(minQ())+' adet</b>.':'Adet ya da kilogram, hangisi kolayınıza gelirse. Emin değilseniz tahmini yazın, biz hesaplarız.')+'</p>'+(e&&minQ()&&(parseInt(A.qty,10)||0)<minQ()?'<p class="errmsg" role="alert">Bu ürün için en az '+kFmt(minQ())+' adet yazın.</p>':'')+'</div></div>')+
    (e&&(!A.name.trim()||A.phone.trim().length<7||!EMRE.test(A.email||''))?'<p class="errmsg" role="alert">Ad soyad, telefon ve geçerli bir e-posta adresi gerekli.</p>':'')+'<label class="chk"><input type="checkbox" data-in2="kvkk"'+(A.kvkk?' checked':'')+'> <span><a href="#" onclick="return false">Aydınlatma metnini</a> okudum; teklif için bilgilerimin işlenmesini kabul ediyorum.</span></label>'+(e&&!A.kvkk?'<p class="errmsg" role="alert">Devam etmek için aydınlatma metnini onaylayın.</p>':'');}
  if(s===6){var V=A.au;h='<h2 class="qh">E-postanızı doğrulayın</h2><p class="muted" style="margin:0 0 18px"><b>'+esc(A.email)+'</b> adresine 6 haneli bir kod gönderdik. Kodu girdiğinizde teklif talebiniz satış ekibimize iletilir.</p>'+
    '<div class="f2"><label class="fld">Doğrulama kodu<input inputmode="numeric" autocomplete="one-time-code" maxlength="6" data-au="code" value="'+esc(V.code)+'" class="'+(V.err?'err':'')+'"></label></div>'+
    '<p class="demo">Prototip notu: gerçek sitede kod e-postayla gelir. Burada denemek için <b>'+V.demo+'</b> girin.</p>'+(V.err?'<p class="errmsg" role="alert">'+esc(V.err)+'</p>':'')+
    '<div class="qnav"><button type="button" class="btn ghost" data-auact="change">← E-postayı değiştir</button><div><button type="button" class="btn ghost" data-auact="resend">Kodu tekrar gönder</button><button type="button" class="btn" data-auact="verify">Doğrula ve teklifi gönder</button></div></div>';}
  if(s===7){h='<div class="ok"><span class="circ"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#24803A" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></span><h2 class="qh" style="margin:18px 0 8px">Teşekkürler '+esc(A.name.trim().split(' ')[0])+', talebiniz bize ulaştı.</h2><p class="muted" style="margin:0 0 8px">Talebinizin özeti <b>'+esc(A.email)+'</b> adresine de gönderilecek.</p><p class="muted" style="max-width:480px;margin:0 auto 24px">Satış ekibimiz en kısa sürede '+esc(A.phone)+' numarasından size dönecek. Acele ediyorsanız WhatsApp\'tan da yazabilirsiniz.</p><a class="btn ghost" href="'+HOME+'" style="margin:4px">Ana sayfaya dön</a> <a class="btn" href="'+purlOf(recommend())+'" style="margin:4px">'+esc(recommend())+' sayfasına git</a></div>';}
  if(s<6||s===8||s===9){var can=s===5||(s===3&&A.s3==='content')||canGo(s);
    h+='<div class="qnav"><button type="button" class="btn ghost" data-nav="back" style="visibility:'+(s===0?'hidden':'visible')+'">← Geri</button><div>'+'<button type="button" class="btn" data-nav="next"'+(can?'':' disabled')+'>'+(s===5?'Teklifi gönder →':(s===3&&A.s3==='content'&&!A.content?'Bu adımı atla →':s===4&&hasModel()?'Poşette gör →':(s===3?'Ürün sayfasına geç →':'Devam et →')))+'</button></div></div>';}
  $('#qpanel').innerHTML=h; drawSteps(); drawSide(); if(s===3&&A.size==='ozel'){redrawSize();dimHint()} if(s===9){var tc=$('#tanicv'),tp=curProd();if(tc&&tp&&tp.draw){var dd=tp.std.length?tp.std[Math.floor(tp.std.length/2)][1]:(DEFD[tp.draw]||DEFD.duz);drawTaslak(tc,{tip:tp.draw,w:dd[0],g:tp.koruk?dd[1]:0,h:dd[2],ust:tp.ust,body:'#FFFFFF',handle:find(HANDLE,'Siyah')[1],dims:true,size:[700,700]})}}
  if(s===4){addFonts();renderAst($('#pvc'),true);bindCanvas();drawTip();FONTS.forEach(function(f){ensureFont(f[0],redrawAst)})} if(s===8){addFonts();renderAst($('#pvc'),false,'model');FONTS.forEach(function(f){ensureFont(f[0],function(){renderAst($('#pvc'),false,'model')})})}
}
var qs=location.search.match(/[?&]sektor=([a-z]+)/);if(qs){var sk=qs[1]==='kt'?'kuru':qs[1];if(find(SEC,sk)){A.sector=sk;A.step=2;if(SECP[sk]&&SECP[sk].length===1){A.prod=SECP[sk][0];if(skipCon()){A._go=1}else{A.step=3;A.s3='content'}}}}
(function(){function q(k){var m=location.search.match(new RegExp('[?&]'+k+'=([^&#]+)'));return m?decodeURIComponent(m[1]):null}
  var pid=q('urun')||{atlet:'atlet-poset',elgecme:'el-gecmeli-poset',kulplu:'kulplu-poset'}[q('tip')];var pp=pid&&prodById(pid);
  if(q('renk')&&find(BODY,q('renk')))A.color=q('renk');if(q('kulp')&&find(HANDLE,q('kulp')))A.kulp=q('kulp');
  if(pp){A.prod=pp.id;var w=+q('en'),g=+q('koruk')||0,hh=+q('boy');
    if(w&&hh){A.w=w;A.g=pp.koruk?g:0;A.h=hh;A.size='ozel';A._dimsSet=1;pp.std.forEach(function(r,i){if(r[1][0]===A.w&&r[1][2]===A.h&&(!pp.koruk||r[1][1]===A.g))A.size='s'+i})}
    else{A.size=pp.std.length?'s'+Math.floor(pp.std.length/2):'bilmiyorum';applySize()}
    if(!A.sector)for(var k in SECP)if(SECP[k].indexOf(pp.id)>=0){A.sector=k;break}
    if(q('mat')&&find(MATS,q('mat')))A.mat=q('mat');if(q('aski')==='omuz')A.aski='omuz';
    if(q('olcu')&&(/^s\d+$/.test(q('olcu'))&&pp.std[+q('olcu').slice(1)]||q('olcu')==='makine')){A.size=q('olcu');applySize();if(A.size==='makine'&&w>=20&&w<=200)A.w=w}else if(pp.ht&&w){A.size='bilmiyorum'}
    A.print=q('pr')&&find(pri(),q('pr'))?q('pr'):(pp.ht?'yok':'logo');A.step=4;A.studio=true;if(q('tak')==='1')A.tak=true;if(q('icerik'))A.content=q('icerik');A.backq=(/^s\d+$/.test(A.size||'')?'?olcu='+A.size+'&':'?')+'renk='+encodeURIComponent(A.color);if(pp.info.np){A.noprint=true;A.step=5;A.print='yok'}if(q('kargo')&&pp.info.k){A.kargo={t:kType(pp.info.k,q('kargo'))[0],K:pp.info.k};KF=pp.info.k.flap!==false;A.step=5;A.print='yok';A.kpr=pp.info.k.print?'baskili':'baskisiz';A.kq=''}else try{var ls=sessionStorage.getItem('eprLogo');if(ls){prepLogo(ls,function(im,info){A.logoImg=im;A.logoInfo=info;A.LG.on=im;A.file='Ürün sayfasında yüklediğiniz logo';A.sel='logo';logoColor(ls,function(c){A.logoCol=c;drawQ()})})}}catch(e){}}})();
function s3top(){var top=$('#steptxt');var el=(top&&top.offsetParent?top:$('#steps'));if(!el)return;var y=el.getBoundingClientRect().top+window.pageYOffset-90;if(window.pageYOffset>y)window.scrollTo(0,y)}
var qp=$('#qpanel');
qp.addEventListener('input',function(e){var t=e.target;if(t.hasAttribute&&t.hasAttribute('data-gq')){A.qty=t.value;return}if(!t.hasAttribute||!t.hasAttribute('data-kq'))return;A.kq=t.value;var w=$('#kwarn');if(w)w.innerHTML=kWarn();drawSide()});
qp.addEventListener('click',function(e){
  var t=e.target.closest?e.target.closest('button'):null; if(!t)return;
  if(t.hasAttribute('data-kpr')){A.kpr=t.getAttribute('data-kpr');if(A.kpr==='baskisiz'&&!kLink(A.kargo.K,A.kargo.t,A.w,A.h))A.kpr='baskili';drawQ();drawSide();return}
  if(t.hasAttribute('data-sg')){A.sgrp=t.getAttribute('data-sg');drawQ();return}
  if(t.hasAttribute('data-s3')){A.s3=t.getAttribute('data-s3');drawQ();s3top();return}
  if(t.hasAttribute('data-k')){var k=t.getAttribute('data-k'),v=t.getAttribute('data-v');
    if(k==='prod'&&A.prod!==v){A.size=null;A._dimsSet=0}if(k==='sector'&&A.sector!==v){A.prod=null;A.size=null;A._dimsSet=0}
    A[k]=v;if(k==='size')applySize();drawQ();
    if(A.step===3&&k==='size'&&A.size!=='ozel'){setTimeout(function(){if(A.step===3&&A.s3==='size')goProduct()},280)}
    if(A.step===3&&k==='content'){setTimeout(function(){if(A.step===3)goProduct()},280)}
    if((A.step===0&&k==='sector')||(A.step===2&&k==='prod')){var cur=A.step;setTimeout(function(){if(A.step===cur){A.step=nxt(A.step);if(cur===0&&SECP[A.sector]&&SECP[A.sector].length===1){A.prod=SECP[A.sector][0];A.step=nxt(A.step)}if(A.step===3){if(skipCon()){goProduct();return}A.s3='content'}drawQ();s3top()}},280)}
    return}
  if(t.hasAttribute('data-body')){A.color=t.getAttribute('data-body');drawQ();return}
  if(t.hasAttribute('data-kulp')){A.kulp=t.getAttribute('data-kulp');drawQ();return}
  if(t.hasAttribute('data-logoorig')&&A.logoInfo){var o=A.logoInfo.orig;if(!A.logoInfo.clean)A.logoInfo.clean=A.logoImg;A.logoImg=A.logoImg===o?A.logoInfo.clean:o;A.LG[A.face]=A.logoImg;drawQ();return}
  if(t.hasAttribute('data-autab')){A.au.tab=t.getAttribute('data-autab');A.au.err='';drawQ();return}
  if(t.hasAttribute('data-auact')){var V=A.au,act=t.getAttribute('data-auact');V.err='';
    if(act==='send'){if(!/^\S+@\S+\.\S+$/.test(V.email))V.err='Geçerli bir e-posta adresi girin.';else if(V.pass.length<6)V.err='Şifre en az 6 karakter olmalı.';else if(!V.kvkk)V.err='Devam etmek için aydınlatma metnini onaylayın.';else{V.sent=true;V.demo=String(Math.floor(100000+Math.random()*900000))}}
    if(act==='change'){V.code='';A.step=5}
    if(act==='resend'){V.code='';V.demo=String(Math.floor(100000+Math.random()*900000))}
    if(act==='verify'){if(V.code.trim()===V.demo){A.step=7;setTimeout(function(){document.dispatchEvent(new Event('epr:done'))},10)}else V.err='Kod hatalı, tekrar deneyin.'}
    if(act==='login'){if(!/^\S+@\S+\.\S+$/.test(V.email)||!V.pass)V.err='E-posta ve şifrenizi girin.';else A.step=7}
    drawQ();return}
  if(t.hasAttribute('data-adv')){A.adv=!A.adv;drawQ();return}
  if(t.id==='areabtn'){A.showArea=A.showArea===false;t.textContent=A.showArea?'Baskı alanını gizle':'Baskı alanını göster';redrawAst();return}
  if(t.hasAttribute('data-side')){var sd=t.getAttribute('data-side');if(sd!=='ayri'&&A.face!=='on')setFace('on');A.side=sd;drawQ();return}
  if(t.hasAttribute('data-face')){setFace(t.getAttribute('data-face'));A.sel=A.logoImg?'logo':'firma';drawQ();return}
  if(t.hasAttribute('data-elcol')){var kv=t.getAttribute('data-elcol').split('|');A.els[kv[0]].col=kv[1];A.sel=kv[0];if(t.closest('.ctb')){drawQ();return}Array.prototype.forEach.call(t.parentNode.children,function(b){b.classList.toggle('on',b===t)});redrawAst();drawTip();return}
  if(t.hasAttribute('data-unit')){A.unit=t.getAttribute('data-unit');Array.prototype.forEach.call(qp.querySelectorAll('[data-unit]'),function(b){b.className=b===t?'on':''});return}
  var n=t.getAttribute('data-nav');
  if(n==='back'){if(A.noprint&&A.step===5){var bq=curProd();location.href=R+bq.url+(A.backq||'');return}if(A.kargo&&A.step===5){location.href=R+curProd().url+'?tur='+A.kargo.t+'&en='+A.w+'&boy='+A.h;return}if(A.studio&&A.step===4){var bp=curProd();location.href=bp?R+bp.url+(A.backq||''):R+'urunler/';return}A.step=prv(A.step);if(A.step===2&&SECP[A.sector]&&SECP[A.sector].length===1)A.step=0;if(A.step===3)A.s3=skipCon()?'size':'content';drawQ();s3top()}
  if(n==='next'){if(A.step===5){if(!A.name.trim()||A.phone.trim().length<7||!EMRE.test(A.email||'')||!A.kvkk||(!A.kargo&&minQ()&&(parseInt(A.qty,10)||0)<minQ())){A.tried=true;drawQ();return}A.step=7;drawQ();setTimeout(function(){document.dispatchEvent(new Event('epr:done'))},10);return}
    if(A.step===3){goProduct();return}
    if(A.step===3){if(canGo(3))goProduct();return}
    if(canGo(A.step)){A.step=nxt(A.step);if(A.step===3){if(skipCon()){goProduct();return}A.s3='content'}if(A.step===4&&!A.print&&!isHali())A.print='logo';drawQ();s3top()}}
});
qp.addEventListener('click',function(e){var h=e.target.closest&&e.target.closest('[data-elsel]');if(!h)return;var k=h.getAttribute('data-elsel');if(A.sel!==k){A.sel=k;syncCards();redrawAst()}});
qp.addEventListener('focusin',function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-eltext');if(k&&A.sel!==k){A.sel=k;syncCards();redrawAst()}});
qp.addEventListener('input',function(e){
  var t=e.target;
  if(t.hasAttribute('data-dim')){A[t.getAttribute('data-dim')]=Math.max(0,Math.round(+t.value||0));A._dimsSet=1;redrawSize();dimHint();drawSide();var nb=qp.querySelector('[data-nav="next"]');if(nb)nb.disabled=!canGo(3)}
  if(t.hasAttribute('data-in2')){A.kvkk=t.checked;return}
  if(t.hasAttribute('data-au')){var f=t.getAttribute('data-au');A.au[f]=t.type==='checkbox'?t.checked:t.value;return}
  if(t.hasAttribute('data-eltext')){var k=t.getAttribute('data-eltext');if(t.tagName==='TEXTAREA'){var ls=t.value.split('\n');if(ls.length>2){var pos=t.selectionStart;t.value=ls.slice(0,2).join('\n')+(ls.slice(2).join(' ')?' '+ls.slice(2).join(' '):'');try{t.setSelectionRange(pos-1,pos-1)}catch(_){}}t.rows=Math.min(2,t.value.split('\n').length)}A.els[k].text=t.value;A.els[k]._mx=null;if(k==='firma')A.pt.firma=t.value;redrawAst();return}
  if(t.hasAttribute('data-elsize')){var k2=t.getAttribute('data-elsize');A.els[k2].size=+t.value;A.els[k2]._mx=null;A.sel=k2;var sv=qp.querySelector('[data-szv="'+k2+'"]');if(sv)sv.textContent=(+t.value).toFixed(1).replace('.',',')+' cm';redrawAst();return}
  if(t.hasAttribute('data-in')){A[t.getAttribute('data-in')]=t.value;if(A.tried&&t.value.trim())t.className=''}
});
qp.addEventListener('change',function(e){var t=e.target;if(t.hasAttribute('data-elfont')){var k=t.getAttribute('data-elfont');A.els[k].font=t.value;A.sel=k;ensureFont(t.value,redrawAst);redrawAst();return}if(!t.hasAttribute('data-file'))return;var f=t.files&&t.files[0];A.file=f?f.name:'';if(f&&/^image\//.test(f.type)){var fr=new FileReader();fr.onload=function(){prepLogo(fr.result,function(im,info){A.logoImg=im;A.logoInfo=info;A.LG[A.face]=im;A.sel='logo';logoColor(fr.result,function(c){A.logoCol=c;drawQ()})})};fr.readAsDataURL(f)}else drawQ()});
if(A._go)goProduct(true);else drawQ();

}
if($('#pg-urun')){
/* ---------- ürün sayfası ---------- */
var PR=JSON.parse($('#pg-urun').getAttribute('data-product')||'{}'),MID=PR.mock||null,PNAME=PR.name||'Ürün';
var U={color:'Beyaz',kulp:'Siyah',print:'yok',w:30,g:0,h:40,std:-1,fs:0,unit:'adet',name:'',phone:'',file:'',tried:false};
var KURU=PR.id==='kuru-temizleme-poseti';if(PR.noprint){BODY=[['Şeffaf','#EEF3F8']];U.color='Şeffaf'}U.form='cek';U.aski='duz';
function kOpt(d){return {form:U.form,w:U.w,h:U.h,mat:U.color,aski:U.aski,dims:d}}
if(KURU){BODY=KMAT;U.color=BODY[0][0];(function(){var cn=$('#cname');if(cn&&cn.parentNode&&cn.parentNode.firstChild)cn.parentNode.firstChild.nodeValue='Malzeme: '})()}
var STD=PR.std||[],TIP=PR.draw||'duz',SZ=(PR.sizes||[]),HT=PR.halitab||null;
var DEFD={atlet:[30,10,60],elgecme:[35,0,45],kulplu:[49,10,28],duz:[30,0,40]};
function setStd(i){if(STD[i])U.grp=STD[i][2]||'std';var r=STD[i];if(!r)return;U.std=i;U.w=r[1][0];U.g=PR.koruk?r[1][1]:0;U.h=r[1][2]}
if(STD.length){var s0=STD.filter(function(r){return (r[2]||'std')==='std'});setStd(STD.indexOf(s0[Math.floor(s0.length/2)]))}else{var d0=DEFD[TIP]||DEFD.duz;U.w=d0[0];U.g=PR.koruk?d0[1]:0;U.h=d0[2]}
if(!SZ.length){var os=$('#olcusec');if(os)os.hidden=true}
function uLabel(){if(HT&&U.std<0)return U.w+' cm (ara ölçü)';return U.std>=0&&STD[U.std]?STD[U.std][0]:dimsLabel(TIP,U.w,U.g,U.h)}
function dimsOk(o,kor){return o.w>=5&&o.w<=200&&o.h>=5&&o.h<=300&&(!kor||(o.g>=0&&o.g<=o.w))}
var GRN={std:'Standart',firin:'Fırınlar için',pasta:'Pasta ve tatlılar için'};
function grps(){var g=[];STD.forEach(function(r){var k=r[2]||'std';if(g.indexOf(k)<0)g.push(k)});return g}
function drawSize(){if(HT){drawHaliSize();return}var c=$('#szchips');if(!c)return;if(KURU&&U.form==='makine'&&window.kuruMak){kuruMak();return}var g0=$('#szgrp');if(g0)g0.hidden=false;
  var G=grps();if(!U.grp)U.grp=U.std>=0&&STD[U.std]?STD[U.std][2]||'std':'std';var gt=$('#szgrp');if(G.length>1){if(!gt){gt=document.createElement('div');gt.id='szgrp';gt.className='szgrp';gt.setAttribute('role','group');gt.setAttribute('aria-label','Ölçü grubu');c.parentNode.insertBefore(gt,c)}gt.innerHTML=G.map(function(k){var on=U.grp===k;return '<button type="button" data-grp="'+k+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+(GRN[k]||k)+'</button>'}).join('')}
  c.className='szchips szgrid';c.innerHTML=STD.map(function(r,i){if(G.length>1&&(r[2]||'std')!==U.grp)return '';var on=U.std===i,nm=(r[2]||'std')!=='std',sub=nm?r[0]:(r[5]&&r[5].length<40?r[5]:'');if(KURU&&PR.kpk&&PR.kpk[r[0]])sub=r[5]+' · ≈ '+PR.kpk[r[0]]+' adet/kg';return '<button type="button" data-std="'+i+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+(nm&&r[4]&&IC[r[4]]?'<i aria-hidden="true">'+icon(r[4],24)+'</i>':'')+'<span><b>'+esc(nm?r[5]:r[0])+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</span></button>'}).join('')+'<button type="button" data-std="-1" class="'+(U.std<0?'on':'')+'" aria-pressed="'+(U.std<0)+'"><span><b>'+(STD.length?'Özel ölçü':'Ölçünüzü yazın')+'</b><small>'+(STD.length?'Ölçünüzü yazın':'En, boy (cm)')+'</small></span></button>';
  var d=$('#udims');d.hidden=U.std>=0;
  if(U.std<0&&!d._open){d._open=1;d.innerHTML='<div class="f3'+(PR.koruk?'':' two')+'"><label class="fld">En (cm)<input type="number" inputmode="numeric" min="5" max="200" data-ud="w" value="'+U.w+'"></label>'+(PR.koruk?'<label class="fld">'+(TIP==='kulplu'?'Dip körüğü':'Körük')+' (cm)<input type="number" inputmode="numeric" min="0" data-ud="g" value="'+U.g+'"></label>':'')+'<label class="fld">Boy (cm)<input type="number" inputmode="numeric" min="5" max="300" data-ud="h" value="'+U.h+'"></label></div><p class="muted uhint" id="uhint"></p>'}
  if(U.std>=0)d._open=0;
  var hint=$('#uhint');if(hint)hint.textContent=dimsOk(U,PR.koruk)?(PR.koruk?(TIP==='kulplu'?'Dip körüğü, poşetin tabanındaki katlamadır.':'Körük, poşetin yanlarındaki kıvrımdır. Ölçü "en + körük + körük × boy" diye yazılır.'):(PR.ust==='bant5'?'Boy, 5 cm yapışkan kısım hariç ölçülür.':'Ölçüyü santimetre olarak yazın.')):'En 5–200 cm, boy 5–300 cm arasında olmalı.';
  $('#usizelab').textContent=uLabel()}
function drawOlcu(){var cv=$('#olcucv');if(!cv||HT)return;if(KURU){drawKuru(cv,kOpt(true));return}var mk=!!MID;drawTaslak(cv,{tip:TIP,w:U.w,g:U.g,h:U.h,ust:PR.ust,body:mk?find(BODY,U.color)[1]:'#F4F6FB',handle:find(HANDLE,U.kulp)[1],dims:true,vector:true,size:[900,820]})}
var PP=[['yok','Baskısız'],['1','1 renk'],['3','2–3 renk'],['cmyk','CMYK / fotoğraf']];
function pname(){return find(PP,U.print)[1]}
/* ---- Ürün önizleme motoru ----
   Gerçek fotoğraf gelince: beyaz poşetin şeffaf zeminli PNG fotoğrafı PHOTOS'a eklenir,
   örn. PHOTOS.atlet='urunler/atlet-beyaz.png'. Renk, fotoğrafın üzerine "multiply" ile
   ve fotoğrafın kendi şekli maske olarak kullanılarak boyanır; kırışıklık ve gölgeler korunur. */
U.ink='Lacivert'; U.logoImg=null; U.logoSrc=null; U.tab='pv';
function uLayer(){if(U.logoImg)return [{c:U.logoImg,k:'logo'}];if(U.print!=='yok')return [{c:placeholderLogo(find(INKS,U.ink)[1]),k:'logo'}];return null}
var VEC={atlet:1,elgecme:1,kulplu:1,ruloatlet:1};
function drawBag(){if(HT){drawHali();return}
  var bg=find(BODY,U.color)[1];
  if(MID&&VEC[MID]){var cvv=$('#ucv');cvv.hidden=false;cvv.classList.add('vecv');$('#nophoto').hidden=true;drawTaslak(cvv,{tip:TIP,w:U.w,g:U.g,h:U.h,ust:PR.ust,body:bg,handle:find(HANDLE,U.kulp)[1],takviye:U.tak,dims:false,size:[900,900],print:function(ar,CW,CH){var ly=uLayer();if(!ly)return null;var c=document.createElement('canvas');c.width=CW;c.height=CH;var xx=c.getContext('2d'),im=ly[0].c,aw=ar.x1-ar.x0,ah=ar.y1-ar.y0,sc=Math.min(aw*.7/im.width,ah*.4/im.height);xx.drawImage(im,(ar.x0+ar.x1)/2-im.width*sc/2,ar.y0+ah*.32-im.height*sc/2,im.width*sc,im.height*sc);return {c:c}}})}
  else if(KURU){var kc=$('#ucv');kc.hidden=false;kc.classList.add('vecv');$('#nophoto').hidden=true;drawKuru(kc,kOpt(false))}
  else if(MID){drawMock($('#ucv'),MID,bg,find(HANDLE,U.kulp)[1],uLayer())}else{$('#ucv').hidden=true;var np=$('#nophoto');np.hidden=false;if(!np._b){np._b=1;np.innerHTML=(IC[PR.icon]?icon(PR.icon,140,'#2B3787'):'')+'<b>Ürün görseli yakında</b><span>Bu ürünün çizimi eklenecek. Şimdiden teklif alabilirsiniz.</span>'}}
  $('#vlabel').textContent='Önizleme · '+U.color+(U.logoImg?' · Logonuz':U.print!=='yok'?' · '+U.ink+' baskı':'');
  $('#cname').textContent=U.color; $('#inkname').textContent=U.print==='yok'&&!U.logoImg?'Bir renge tıklayın ya da logonuzu yükleyin':U.ink;
  if(!U._b){U._b=1;$('#dots').innerHTML=BODY.map(function(c){return '<button type="button" data-pc="'+c[0]+'" aria-label="Poşet '+c[0]+'" title="'+c[0]+'" style="background:'+c[1]+'"></button>'}).join('');
    $('#inks').innerHTML=INKS.map(function(c){return '<button type="button" data-ink="'+c[0]+'" aria-label="Baskı '+c[0]+'" title="'+c[0]+'" style="background:'+c[1]+'"></button>'}).join('')}
  Array.prototype.forEach.call(document.querySelectorAll('#dots [data-pc]'),function(b){var on=b.getAttribute('data-pc')===U.color;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  Array.prototype.forEach.call(document.querySelectorAll('#inks [data-ink]'),function(b){var on=b.getAttribute('data-ink')===U.ink;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  $('#logoclr').hidden=!U.logoImg;
  if(MID==='kulplu'){$('#ukulpw').hidden=false;var uk=$('#ukulp');if(!uk._b){uk._b=1;uk.innerHTML=HANDLE.map(function(c){return '<button type="button" data-uk="'+c[0]+'" aria-label="Kulp '+c[0]+'" title="'+c[0]+'" style="background:'+c[1]+'"></button>'}).join('')}
    Array.prototype.forEach.call(uk.querySelectorAll('[data-uk]'),function(b){var on=b.getAttribute('data-uk')===U.kulp;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$('#kname').textContent=U.kulp}
  var tip;if(MID==='kulplu')tip=CLASH[U.color+'|'+U.kulp]?U.color+' poşet ile '+U.kulp.toLocaleLowerCase('tr')+' kulp yan yana yorucu durabilir. '+PAIRTXT[U.color]:PAIRTXT[U.color];
  else if((U.print!=='yok'||U.logoImg)&&!U.logoImg&&cr(bg,find(INKS,U.ink)[1])<2.2){var bi=INKS.slice().sort(function(a,b){return cr(bg,b[1])-cr(bg,a[1])})[0];tip=U.color+' poşet üzerinde '+U.ink.toLocaleLowerCase('tr')+' baskı zor okunur; '+bi[0].toLocaleLowerCase('tr')+' baskı daha net olur.'}
  else tip=hexL(bg)<.25?U.color+' poşette beyaz ya da açık renkli baskı en iyi okunur.':U.color+' poşette koyu renkli baskı uzaktan net okunur.';
  $('#utip').innerHTML='<span aria-hidden="true">💡</span>'+esc(tip);
  if(!MID){$('#ucolors').hidden=true;var tc=$('.tasarla-cta');if(tc)tc.hidden=!KURU;Array.prototype.forEach.call(document.querySelectorAll('[data-gt="renk"],.vtools,#vlabel,.gal .pnote'),function(x){x.hidden=true})}
  drawOlcu();drawSize();
  if(U.tab==='renk')drawGrid();
}
function drawGrid(){var g=$('#rgrid');if(!g._b){g._b=1;g.innerHTML=BODY.map(function(c){return '<button type="button" data-rg="'+c[0]+'"><canvas></canvas><span>'+c[0]+'</span></button>'}).join('')}
  Array.prototype.forEach.call(g.querySelectorAll('[data-rg]'),function(b){var c=find(BODY,b.getAttribute('data-rg'));drawTaslak(b.querySelector('canvas'),{tip:TIP,w:U.w,g:U.g,h:U.h,ust:PR.ust,body:c[1],handle:find(HANDLE,U.kulp)[1],takviye:U.tak,dims:false,size:[300,300]});b.classList.toggle('on',b.getAttribute('data-rg')===U.color)})}
function drawCar(){var c=$('#ucar');if(c._b)return;c._b=1;var w=(PR.works||[]).map(function(x){return '<figure class="cslide sitem"><img src="'+R+'assets/isler/'+x[0]+'" alt="'+esc(x[1]+' için üretilen '+PNAME)+'" draggable="false"></figure>'});
  w.push('<figure class="cslide sitem soon">'+(IC[PR.icon]?icon(PR.icon,96,'#9AA3C4'):'')+'<figcaption><b>Yeni iş örnekleri</b> · yakında eklenecek</figcaption></figure>');
  c.innerHTML='<div class="strack">'+w.join('')+'</div><button type="button" class="carbtn sprev2" aria-label="Önceki">‹</button><button type="button" class="carbtn snext" aria-label="Sonraki">›</button>';slider(c)}
function setTab(t){if(t==='pv'&&!HT&&document.querySelector('[data-gt="olcu"]'))t='olcu';U.tab=t;if(t==='is')drawCar();Array.prototype.forEach.call(document.querySelectorAll('[data-gt]'),function(b){var on=b.getAttribute('data-gt')===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  Array.prototype.forEach.call(document.querySelectorAll('[data-gp]'),function(p){p.hidden=p.getAttribute('data-gp')!==t});if(t==='renk')drawGrid();if(t==='is'){var c=$('#ucar');c._upd&&c._upd()}}
function readLogo(file){
  if(!file||!/^image\//.test(file.type))return;
  var fr=new FileReader(); fr.onload=function(){prepLogo(fr.result,function(im,info){U.logoImg=im;U.logoSrc=fr.result;U.file=file.name;if(HT)U.print='ozel';else if(U.print==='yok')U.print='1';setTab('pv');drawBag();drawForm()})}; fr.readAsDataURL(file);
}
$('#logoin').addEventListener('change',function(){readLogo(this.files&&this.files[0])});
$('#logoclr').addEventListener('click',function(){U.logoImg=null;U.logoSrc=null;U.file='';$('#logoin').value='';drawBag();drawForm()});
$('#utasarla').addEventListener('click',function(){try{if(U.logoSrc)sessionStorage.setItem('eprLogo',U.logoSrc);else sessionStorage.removeItem('eprLogo')}catch(e){}});
function drawTable(){if(HT||!$('#sztable'))return;var G=grps();
  $('#sztable').innerHTML=SZ.map(function(r,i){if(G.length>1&&(r[4]||'std')!==U.grp)return '';var si=-1;STD.forEach(function(q,j){if(q[3]===i)si=j});if(si<0)STD.forEach(function(q,j){if(si<0&&q[0]===r[1])si=j});var on=si>=0&&U.std===si;return '<tr class="'+(on?'on':'')+'"><td style="font-weight:600">'+esc(r[0])+'</td><td style="font-weight:600">'+esc(r[1])+'</td><td class="muted">'+esc(r[2])+'</td><td style="text-align:right">'+(si>=0?'<button type="button" data-std="'+si+'" data-fromtable="1" style="border-color:'+(on?'#24803A':'#DDE1EA')+'">'+(on?'Seçildi ✓':'Bu ölçüyü seç')+'</button>':'')+'</td></tr>'}).join('');
}
function drawTak(){var w=$('#utak');if(!w)return;w.hidden=TIP!=='elgecme';if(w.hidden)return;$('#takname').textContent=U.tak?'Var':'Yok';Array.prototype.forEach.call(w.querySelectorAll('[data-tak]'),function(b){var on=(b.getAttribute('data-tak')==='1')===!!U.tak;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
function asLink(){var u=ASIST+'?urun='+PR.id+'&tasarla=1'+(U.tak?'&tak=1':'')+(U.icerik?'&icerik='+U.icerik:'');
  if(HT)return u+'&olcu='+(U.std>=0?'s'+U.std:'')+(U.std<0?'&en='+U.w:'')+'&pr='+(U.print==='ozel'?'logo':U.print)+'&mat='+U.mat;
  if(KURU&&U.form==='makine')return u+'&olcu=makine&en='+U.w+'&renk='+encodeURIComponent(U.color)+'&pr=logo';
  return u+'&en='+U.w+'&koruk='+U.g+'&boy='+U.h+'&renk='+encodeURIComponent(U.color)+'&kulp='+encodeURIComponent(U.kulp)+'&pr=logo'+(KURU?'&aski='+U.aski:'')}
function updAs(){var l=asLink();Array.prototype.forEach.call(document.querySelectorAll('a[data-as],.hdr .hquote'),function(a){a.href=l})}
function drawSum(){setTimeout(updAs,0);drawTak();if(!$('#psum'))return;if(HT){$('#psum').innerHTML=[['Ürün',PNAME],['Genişlik',uLabel()],['Malzeme',find(MATS,U.mat)[1]],['Baskı',pname()],['Satış','Net kg, bobin darası düşülür']].map(function(r){return '<li style="display:flex;justify-content:space-between;margin-bottom:8px"><span style="color:#CDD0EC">'+r[0]+'</span><b style="font-weight:600;text-align:right;margin-left:12px">'+esc(r[1])+'</b></li>'}).join('');return}
  $('#psum').innerHTML=[['Ürün',PNAME],['Ölçü',uLabel()]].concat(MID?[['Poşet rengi',U.color]].concat(MID==='kulplu'?[['Kulp rengi',U.kulp]]:[]):[]).concat([['Baskı',pname()]]).map(function(r){return '<li style="display:flex;justify-content:space-between;margin-bottom:8px"><span style="color:#CDD0EC">'+r[0]+'</span><b style="font-weight:600">'+esc(r[1])+'</b></li>'}).join('');
}
function drawForm(){if(!$('#fbody')){drawSum();return}
  var s=U.fs,h='';
  $('#fsteps').innerHTML=['Renk ve baskı','İletişim'].map(function(l,i){return '<li class="'+(i<s?'done':i===s?'cur':'')+'"><span></span>'+(i+1)+'. '+l+'</li>'}).join('');
  if(s<2)h='<p class="fsize">Ölçü: <b>'+esc(uLabel())+'</b> <a href="#usize" data-goto-size>Değiştir ↑</a></p>';
  if(s===0){h+='<p style="font-weight:600;font-size:14px;margin:0 0 10px">Baskı</p><div class="popts">'+PP.map(function(p){return '<button type="button" data-pp="'+p[0]+'" class="'+(U.print===p[0]?'on':'')+'">'+p[1]+'</button>'}).join('')+(HT?'</div><p style="font-weight:600;font-size:14px;margin:22px 0 10px">Malzeme</p><div class="popts">'+MATS.map(function(m){return '<button type="button" data-hm="'+m[0]+'" class="'+(U.mat===m[0]?'on':'')+'" aria-pressed="'+(U.mat===m[0])+'">'+m[1]+'</button>'}).join('')+'</div>':'</div><p style="font-weight:600;font-size:14px;margin:22px 0 10px">Zemin rengi</p>'+'<div class="pcolors">'+BODY.map(function(c){var on=U.color===c[0];return '<button type="button" data-pc="'+c[0]+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'" aria-label="'+c[0]+'" title="'+c[0]+'" style="background:'+c[1]+'"></button>'}).join('')+'</div>');
    if(U.print!=='yok'&&false)h+='<label class="drop"><b>'+(U.file?'Yüklendi: '+esc(U.file):'Logonuzu veya tasarımınızı buraya bırakın')+'</b><span class="muted" style="font-size:13px">PDF, AI, PNG veya JPG</span><input type="file" data-file="u"></label>';}
  if(s===1){var e=U.tried;h+='<div class="f2"><label class="fld">Ad soyad<em class="req">Zorunlu</em><input data-uin="name" value="'+esc(U.name)+'" class="'+(e&&!U.name.trim()?'err':'')+'"></label><label class="fld">Telefon<em class="req">Zorunlu</em><input type="tel" data-uin="phone" placeholder="05xx xxx xx xx" value="'+esc(U.phone)+'" class="'+(e&&U.phone.trim().length<7?'err':'')+'"></label><label class="fld">Firma<em>İsteğe bağlı</em><input></label><label class="fld">Şehir<em>İsteğe bağlı</em><input></label><label class="fld">Miktar<em>Tahmini yeterli</em><input type="number" placeholder="ör. 5000"></label><div><span style="font-size:14px;font-weight:600;display:block">Birim</span><div class="seg"><button type="button" data-unit="adet" class="'+(U.unit==='adet'?'on':'')+'">Adet</button><button type="button" data-unit="kg" class="'+(U.unit==='kg'?'on':'')+'">Kg</button></div></div><label class="fld full">Eklemek istedikleriniz<em>İsteğe bağlı</em><textarea rows="3"></textarea></label></div>'+(e&&(!U.name.trim()||U.phone.trim().length<7)?'<p class="errmsg" role="alert">Size dönebilmemiz için ad soyad ve telefon gerekli.</p>':'');}
  if(s===2)h='<div class="ok"><h3 style="font-size:24px;margin-bottom:8px">Teşekkürler, talebiniz alındı.</h3><p class="muted" style="margin:0">'+esc(PNAME)+' · '+uLabel()+' · '+U.color+' · '+pname()+'. En kısa sürede size dönüyoruz.</p></div>';
  if(s<2)h+='<div class="qnav"><button type="button" class="btn ghost" data-unav="back" style="visibility:'+(s===0?'hidden':'visible')+'">← Geri</button><button type="button" class="btn" data-unav="next">'+(s===1?'Teklif iste':'Devam et →')+'</button></div>';
  $('#fbody').innerHTML=h; drawSum();
}
var pu=$('#pg-urun');
pu.addEventListener('click',function(e){
  var t=e.target.closest?e.target.closest('button'):null; if(!t)return;
  if(t.hasAttribute('data-gt')){setTab(t.getAttribute('data-gt'));return}
  if(t.hasAttribute('data-rg')){U.color=t.getAttribute('data-rg');setTab('pv');drawBag();drawForm();return}
  if(t.hasAttribute('data-pc')||(t.hasAttribute('data-color')&&pu.contains(t))){U.color=t.getAttribute('data-pc')||t.getAttribute('data-color');drawBag();if(t.closest('#fbody'))drawForm();else drawSum();return}
  if(t.hasAttribute('data-ink')){U.ink=t.getAttribute('data-ink');if(HT)U.print='ozel';else if(U.print==='yok'&&!U.logoImg)U.print='1';drawBag();if(t.closest('#fbody'))drawForm();else drawSum();return}
  if(t.hasAttribute('data-tak')){U.tak=t.getAttribute('data-tak')==='1';drawBag();drawForm();return}
  if(t.hasAttribute('data-grp')){U.grp=t.getAttribute('data-grp');for(var gi=0;gi<STD.length;gi++)if((STD[gi][2]||'std')===U.grp){setStd(gi);break}drawBag();drawTable();drawForm();return}
  if(t.hasAttribute('data-std')){var si=+t.getAttribute('data-std');if(si>=0)setStd(si);else U.std=-1;setTab(HT?'pv':'olcu');drawBag();drawTable();drawForm();if(t.hasAttribute('data-fromtable')){var us=$('#usize');if(us)us.scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})}return}
  if(t.hasAttribute('data-uk')){U.kulp=t.getAttribute('data-uk');drawBag();drawSum();return}
  if(t.hasAttribute('data-cs')){var tr=$('#ucar .strack');tr.scrollBy({left:(+t.getAttribute('data-cs'))*tr.clientWidth,behavior:'smooth'});return}
  if(t.hasAttribute('data-pp')){U.print=t.getAttribute('data-pp');drawBag();drawForm();return}
  if(t.hasAttribute('data-unit')){U.unit=t.getAttribute('data-unit');drawForm();return}
  var n=t.getAttribute('data-unav');
  if(n==='back'){U.fs=Math.max(0,U.fs-1);drawForm()}
  if(n==='next'){if(U.fs===1){if(!U.name.trim()||U.phone.trim().length<7){U.tried=true;drawForm();return}U.fs=2}else U.fs++;drawForm()}
});
pu.addEventListener('input',function(e){
  var t=e.target;
  if(t.hasAttribute('data-ud')){U[t.getAttribute('data-ud')]=Math.max(0,Math.round(+t.value||0));U.std=-1;if(HT){drawSize();drawForm()}else{if(U.tab!=='olcu')setTab('olcu');if(dimsOk(U,PR.koruk))drawBag();else drawSize()}drawTable();drawSum();var fz=$('.fsize b');if(fz)fz.textContent=uLabel()}
  if(t.hasAttribute('data-uin'))U[t.getAttribute('data-uin')]=t.value;
});
pu.addEventListener('change',function(e){var t=e.target;if(t.getAttribute('data-file')==='u'){var f=t.files&&t.files[0];U.file=f?f.name:'';if(f&&/^image\//.test(f.type))readLogo(f);else drawForm()}});
var pr=location.search;function qv(k){var m=pr.match(new RegExp('[?&]'+k+'=([^&#]+)'));return m?decodeURIComponent(m[1]):null}
if(qv('renk')&&find(BODY,qv('renk')))U.color=qv('renk');if(!MID&&U.tab!=='is'){}if(qv('baski')&&find(INKS,qv('baski'))){U.ink=qv('baski');U.print=HT?'ozel':'1'}

/* ---- Halı poşeti: baskı türü, rulo önizlemesi, ölçü seçici ---- */
if(HT){U.mat='seffaf';PP=[['yok','Baskısız'],['std','Standart baskılı'],['ozel','Özel baskılı']];if(STD.length)setStd(4)}
/* asistandan gelen seçimler */
(function(){var o=qv('olcu');if(o&&/^s\d+$/.test(o)&&STD[+o.slice(1)])setStd(+o.slice(1));else if(qv('en')&&qv('boy')&&!HT){U.std=-1;U.w=+qv('en')||U.w;U.h=+qv('boy')||U.h;U.g=PR.koruk?(+qv('koruk')||0):0}
  if(qv('grp')&&!o){for(var gi=0;gi<STD.length;gi++)if(STD[gi][2]===qv('grp')){setStd(gi);break}}
  if(qv('icerik'))U.icerik=qv('icerik');if(qv('tak')==='1')U.tak=true;if(HT&&qv('mat')&&find(MATS,qv('mat')))U.mat=qv('mat');if(HT&&qv('pr')){var pm={yok:'yok',std:'std',logo:'ozel'}[qv('pr')];if(pm)U.print=pm}})();
function drawRoll(cv){
  var W=720,H=720;cv.width=W;cv.height=H;var x=cv.getContext('2d');x.clearRect(0,0,W,H);
  var L=190,Rr=530,T=130,B=600,rx=(Rr-L)/2,ry=30,cx=(L+Rr)/2;
  x.save();x.fillStyle='rgba(25,27,69,.14)';x.beginPath();x.ellipse(cx,B+14,rx+30,22,0,0,Math.PI*2);x.fill();x.restore();
  function body(){x.beginPath();x.moveTo(L,T);x.lineTo(L,B);x.ellipse(cx,B,rx,ry,0,Math.PI,0,true);x.lineTo(Rr,T);x.ellipse(cx,T,rx,ry,0,0,Math.PI,false);x.closePath()}
  var bz=U.mat==='buzlu',g=x.createLinearGradient(L,0,Rr,0);if(bz){g.addColorStop(0,'#D9DDE3');g.addColorStop(.3,'#EBEEF1');g.addColorStop(.55,'#EEF0F3');g.addColorStop(1,'#D6DAE0')}else{g.addColorStop(0,'#E4EBF3');g.addColorStop(.18,'#FAFCFE');g.addColorStop(.42,'#FFFFFF');g.addColorStop(.6,'#F4F8FC');g.addColorStop(.75,'#FDFEFF');g.addColorStop(1,'#DEE6EF')}
  body();x.fillStyle=g;x.fill();
  x.save();body();x.clip();
  
  x.globalAlpha=bz?.5:.35;x.strokeStyle=bz?'#E1E7EF':'#E6ECF3';x.lineWidth=2;for(var i=0;i<9;i++){var yy=T+40+i*52;x.beginPath();x.ellipse(cx,yy,rx,ry*.35,0,0,Math.PI,false);x.stroke()}x.globalAlpha=1;
  if(!bz){var hl=x.createLinearGradient(L,0,Rr,0);hl.addColorStop(.24,'rgba(255,255,255,0)');hl.addColorStop(.3,'rgba(255,255,255,.95)');hl.addColorStop(.36,'rgba(255,255,255,0)');hl.addColorStop(.7,'rgba(255,255,255,0)');hl.addColorStop(.74,'rgba(255,255,255,.8)');hl.addColorStop(.78,'rgba(255,255,255,0)');x.fillStyle=hl;x.fillRect(L,T,Rr-L,B-T)}
  var ly=uLayer();if(ly){var im=ly[0].c,iw=im.width,ih=im.height,mw=230,sc=Math.min(mw/iw,150/ih),dw=iw*sc,dh=ih*sc;
    x.globalAlpha=.92;x.drawImage(im,cx-dw/2,330-dh/2,dw,dh);x.globalAlpha=1}
  var e=x.createLinearGradient(L,0,Rr,0);e.addColorStop(0,'rgba(205,213,224,.75)');e.addColorStop(.16,'rgba(255,255,255,0)');e.addColorStop(.84,'rgba(255,255,255,0)');e.addColorStop(1,'rgba(205,213,224,.75)');x.fillStyle=e;x.fillRect(L,T-ry,Rr-L,B-T+2*ry);
  x.restore();
  x.beginPath();x.ellipse(cx,T,rx,ry,0,0,Math.PI*2);var tg=x.createLinearGradient(L,0,Rr,0);tg.addColorStop(0,'#E9EEF5');tg.addColorStop(.5,'#FAFBFD');tg.addColorStop(1,'#E3E9F1');x.fillStyle=tg;x.fill();x.strokeStyle='#C9D2DE';x.lineWidth=1.5;x.stroke();
  x.beginPath();x.ellipse(cx,T,46,8,0,0,Math.PI*2);x.fillStyle='#B07D45';x.fill();x.beginPath();x.ellipse(cx,T,32,5.5,0,0,Math.PI*2);x.fillStyle='#5E3F1E';x.fill();
  x.save();x.globalAlpha=.55;x.beginPath();x.moveTo(L+4,T+8);x.bezierCurveTo(L-26,T+150,L-6,T+260,L+30,T+330);x.lineTo(L+70,T+300);x.bezierCurveTo(L+40,T+220,L+30,T+120,L+40,T+20);x.closePath();x.fillStyle='#F7F9FC';x.fill();x.strokeStyle='#D3DAE4';x.stroke();x.restore();
  body();x.strokeStyle='#C9D2DE';x.lineWidth=1.5;x.stroke();
}
function drawHaliSize(){
  var c=$('#szchips');if(!c)return;
  c.innerHTML=STD.map(function(r,i){var on=U.std===i;return '<button type="button" data-std="'+i+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+esc(r[0])+'</button>'}).join('')+'<button type="button" data-std="-1" class="'+(U.std<0?'on':'')+'" aria-pressed="'+(U.std<0)+'">Ara ölçü</button>';
  var d=$('#udims');d.hidden=U.std>=0;
  if(U.std<0&&!d._open){d._open=1;d.innerHTML='<label class="fld" style="max-width:220px">Genişlik (cm)<input type="number" inputmode="numeric" min="10" max="200" data-ud="w" value="'+U.w+'"></label><p class="muted" style="font-size:13px;margin:6px 0 0">Standart dışı genişlikler de üretilebilir.</p>'}
  if(U.std>=0)d._open=0;
  $('#usizelab').textContent=uLabel();drawHaliSec();
}
function drawHaliSec(){
  var g=$('#hgrid'),hr=$('#hres');if(!g)return;
  g.innerHTML=HT.map(function(r,i){var on=U.std===i;return '<button type="button" class="hcell'+(on?' on':'')+'" data-hu="'+i+'" aria-pressed="'+on+'"><b>'+r[0]+' cm</b><span>'+esc(r[2])+'</span><small>1 kg ≈ '+r[1]+' m</small></button>'}).join('');
  var r=U.std>=0?HT[U.std]:null;
  hr.innerHTML='<div><span class="muted">Seçiminiz</span><b>'+(r?r[0]+' cm · '+esc(r[2]):U.w+' cm (ara ölçü)')+'</b></div><a class="btn" data-as href="'+asLink()+'">Bu ölçüyle tasarla ve teklif al</a>';
}
function drawHali(){
  var t=find(PP,U.print)?U.print:'yok';U.print=t;
  Array.prototype.forEach.call(document.querySelectorAll('[data-hm]'),function(b){var on=b.getAttribute('data-hm')===U.mat;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});var hmt=$('#hmtype');if(hmt)hmt.textContent=find(MATS,U.mat)[1];
  Array.prototype.forEach.call(document.querySelectorAll('[data-hp]'),function(b){var on=b.getAttribute('data-hp')===t;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  $('#hptype').textContent=pname();
  var cv=$('#ucv'),pv=document.querySelector('[data-gp="pv"]'),ph=$('#hphoto');
  if(!ph){ph=document.createElement('img');ph.id='hphoto';ph.className='hphoto';ph.width=800;ph.height=800;pv.insertBefore(ph,cv)}
  $('#nophoto').hidden=true;var vw=$('#viewer');if(vw)vw.classList.toggle('vphoto',t!=='ozel');
  if(t==='ozel'){ph.hidden=true;cv.hidden=false;drawRoll(cv)}
  else{cv.hidden=true;ph.hidden=false;var f=t==='std'?'hali-standart.webp':'hali-baskisiz.webp';if(ph.getAttribute('data-f')!==f){ph.setAttribute('data-f',f);ph.src=R+'assets/urun/'+f;ph.alt=(t==='std'?'Standart baskılı':'Baskısız')+' halı poşeti rulosu'}}
  $('#vlabel').textContent='Rulo · '+find(MATS,U.mat)[1].split(' · ')[0]+' · '+pname()+(t==='ozel'?(U.logoImg?' · Logonuz':' · '+U.ink+' baskı'):'');
  Array.prototype.forEach.call(document.querySelectorAll('[data-gt="olcu"],[data-gt="renk"]'),function(x){x.hidden=true});
  var vt=document.querySelector('.vtools');if(vt)vt.hidden=t!=='ozel';
  var tc=document.querySelector('.tasarla-cta');if(tc)tc.hidden=t!=='ozel';
  var uc=$('#ucolors');uc.hidden=t!=='ozel';
  if(!uc._h){uc._h=1;Array.prototype.forEach.call(uc.children,function(el){if(el.id!=='inks'&&el.id!=='utip'&&!(el.tagName==='P'&&el.querySelector('#inkname')))el.hidden=true});
    $('#inks').innerHTML=INKS.map(function(c){return '<button type="button" data-ink="'+c[0]+'" aria-label="Baskı '+c[0]+'" title="'+c[0]+'" style="background:'+c[1]+'"></button>'}).join('')}
  Array.prototype.forEach.call(document.querySelectorAll('#inks [data-ink]'),function(b){var on=b.getAttribute('data-ink')===U.ink;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  $('#inkname').textContent=U.logoImg?'Logonuzun renkleri':U.ink;$('#logoclr').hidden=!U.logoImg;
  $('#utip').innerHTML='<span aria-hidden="true">💡</span>Logonuzu yükleyin, rulo üzerinde nasıl duracağını görün. Baskı yerleşimi sipariş aşamasında birlikte netleşir.';
  drawHaliSize();
}
if(HT)pu.addEventListener('click',function(e){var t=e.target.closest?e.target.closest('[data-hp],[data-hm],[data-hu],tr[data-ht],button[data-ht]'):null;if(!t)return;
  if(t.hasAttribute('data-hm')){U.mat=t.getAttribute('data-hm');drawBag();drawForm();return}
  if(t.hasAttribute('data-hp')){U.print=t.getAttribute('data-hp');drawBag();drawForm();return}
  var i=+(t.getAttribute('data-hu')||t.getAttribute('data-ht'));if(i>=0){setStd(i);drawBag();drawForm()}});
drawBag();drawTable();drawForm();
/* ---- Kuru temizleme ürün sayfası: satış şekli, malzeme, askı deliği ---- */
if(KURU)(function(){
  var us=$('#usize');if(!us)return;var P=new URLSearchParams(location.search);if(P.get('olcu')==='makine'){U.form='makine';U.std=-1;U.w=60}if(P.get('aski')==='omuz')U.aski='omuz';
  var box=document.createElement('div');box.id='kctl';box.className='kctl';us.parentNode.insertBefore(box,us);
  function seg(k,arr,cur){return '<div class="szgrp" role="group">'+arr.map(function(a){var on=a[0]===cur;return '<button type="button" data-'+k+'="'+a[0]+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+a[1]+'</button>'}).join('')+'</div>'}
  function ctl(){var F=[['cek','Çek-kopar (perforeli)'],['makine','Makine rulosu']],M=KMAT.map(function(m){return [m[0],m[0]]}),S=[['duz','Düz'],['omuz','Omuzluklu']];
    box.innerHTML='<p class="ulab">Satış şekli: <b>'+(U.form==='makine'?'Makine rulosu':'Çek-kopar rulo')+'</b></p>'+seg('kf',F,U.form)+
      '<p class="kfnote">'+(U.form==='makine'?'Perforesiz sonsuz rulo; poşet kesim makinesinde istediğiniz boyda kesilir.':'Perforeli rulo; poşetler rulodan tek tek koparılır.')+'</p>'+
      '<p class="ulab">Malzeme: <b>'+esc(U.color)+'</b></p>'+seg('km',M,U.color)+
      (U.form==='cek'?'<p class="ulab">Askı deliği: <b>'+(U.aski==='omuz'?'Omuzluklu':'Düz')+'</b></p>'+seg('ka',S,U.aski):'')}
  window.kuruMak=function(){var c=$('#szchips'),st=U.w===60;c.className='szchips szgrid';var g=$('#szgrp');if(g)g.hidden=true;
    c.innerHTML='<button type="button" data-kmw="60" class="'+(st?'on':'')+'" aria-pressed="'+st+'"><span><b>60 cm</b><small>Standart genişlik</small></span></button><button type="button" data-kmw="-1" class="'+(!st?'on':'')+'" aria-pressed="'+(!st)+'"><span><b>Özel genişlik</b><small>Genişliği yazın</small></span></button>';
    var d=$('#udims');d.hidden=st;d._open=0;if(!st)d.innerHTML='<label class="fld" style="max-width:220px">Genişlik (cm)<input type="number" inputmode="numeric" min="20" max="200" data-kmwi value="'+U.w+'"></label><p class="muted uhint">Makine rulosunda boy, makinede kestiğiniz uzunluktur.</p>';
    $('#usizelab').textContent=kNum(U.w)+' cm makine rulosu'};
  function all(){ctl();drawSize();drawBag();drawOlcu();drawForm()}
  box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-kf')){var f=b.getAttribute('data-kf');if(f===U.form)return;U.form=f;if(f==='makine'){U._std=U.std;U.std=-1;U.w=60}else{var si=U._std>=0?U._std:0;setStd(si)}setTab('olcu');all();return}
    if(b.hasAttribute('data-km')){U.color=b.getAttribute('data-km');all();return}
    if(b.hasAttribute('data-ka')){U.aski=b.getAttribute('data-ka');setTab('olcu');all();return}});
  us.addEventListener('click',function(e){var b=e.target.closest('[data-kmw]');if(!b)return;e.stopPropagation();var v=+b.getAttribute('data-kmw');U.w=v>0?60:(U.w===60?80:U.w);if(v<0&&U.w===60)U.w=80;all()},true);
  us.addEventListener('input',function(e){if(!e.target.hasAttribute('data-kmwi'))return;e.stopPropagation();U.w=Math.max(0,Math.round(+e.target.value||0));$('#usizelab').textContent=kNum(U.w)+' cm makine rulosu';if(U.w>=20&&U.w<=200){drawBag();drawOlcu();updAs()}},true);
  ctl();if(U.form==='makine')all();
})();
/* Açılışta seçili ölçü poşet üzerinde görünsün: ölçü görseli sekmesiyle başla */
if(!HT&&!PR.kargo&&document.querySelector('[data-gt="olcu"]')&&dimsOk(U,PR.koruk))setTab('olcu');
/* ---- Kargo poşeti ürün sayfası: tasarım yok; baskısız → sitemiz, baskılı/yüksek adet → teklif ---- */
if(PR.kargo&&$('#kargo'))(function(){
  var K=PR.kargo,P=new URLSearchParams(location.search),S={t:K.types[0][0],w:0,h:0,oz:false},MT=K.types.length>1;KF=K.flap!==false;
  if(P.get('tur')&&kType(K,P.get('tur'))[0]===P.get('tur'))S.t=P.get('tur');
  var pw=parseFloat(P.get('en')),ph=parseFloat(P.get('boy'));if(pw&&ph){S.w=pw;S.h=ph}
  function fix(){var L=kSizes(K,S.t);if(S.oz)return;if(!L.some(function(r){return r[0]===S.w&&r[1]===S.h})){var r=L[Math.min(1,L.length-1)];if(K.custom&&pw&&ph&&!(r[0]===pw&&r[1]===ph)){S.oz=true;return}S.w=r[0];S.h=r[1]}}
  fix();
  function ok(){return S.w>=5&&S.w<=80&&S.h>=5&&S.h<=100}
  function tUrl(){return R+'poset-asistani/?urun='+PR.id+'&kargo='+S.t+'&en='+S.w+'&boy='+S.h}
  function draw(){
    var ty=kType(K,S.t),L=kSizes(K,S.t),mn=kMin(K,S.w,S.h),lk=S.oz?'':kLink(K,S.t,S.w,S.h);
    var h='<div class="usize">'+(MT?'<p class="ulab">Çeşit: <b>'+esc(ty[1])+'</b></p><div class="szgrp" role="group" aria-label="Çeşit">'+K.types.map(function(t){var on=S.t===t[0];return '<button type="button" data-kt="'+t[0]+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+esc(t[1])+'</button>'}).join('')+'</div>':'')+
      '<p class="ulab">Ölçü: <b>'+(S.oz?(ok()?kLab(S.w,S.h)+' (özel)':'Özel ölçü'):kLab(S.w,S.h))+'</b></p><div class="szchips szgrid" role="group" aria-label="Ölçü seçimi">'+
      L.map(function(r){var on=!S.oz&&S.w===r[0]&&S.h===r[1];return '<button type="button" data-kw="'+r[0]+'" data-kh="'+r[1]+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'"><span><b>'+kLab(r[0],r[1])+'</b><small>'+(K.print?'Baskılı en az '+kFmt(r[2])+' adet':'Stokta, hemen satın alın')+'</small></span></button>'}).join('')+
      (K.custom?'<button type="button" data-koz class="'+(S.oz?'on':'')+'" aria-pressed="'+S.oz+'"><span><b>Özel ölçü</b><small>Yalnızca baskılı, teklifle</small></span></button>':'')+'</div>'+
      (S.oz?'<div class="udims"><div class="f3 two"><label class="fld">En (cm)<input type="number" inputmode="decimal" min="10" max="80" data-kd="w" value="'+S.w+'"></label><label class="fld">Boy (cm)<input type="number" inputmode="decimal" min="10" max="100" data-kd="h" value="'+S.h+'"></label></div><p class="muted uhint" id="khint">'+(ok()?'Boy, 5 cm yapışkan kısım hariç ölçülür.':'En 10–80 cm, boy 10–100 cm arasında olmalı.')+'</p></div>':'')+'</div>'+
      '<div class="kyol'+(lk?'':' one')+'">'+
      (lk?'<div class="kopt kbuy"><b>'+(K.print?'Baskısız · hemen satın alın':'Hemen satın alın')+'</b><p>Bu ölçüyü '+(K.print?'baskısız olarak ':'')+'sitemizden hemen satın alabilirsiniz.</p><a class="btn" href="'+lk+'" target="_blank" rel="noopener">Sitemizden hemen satın al ↗</a></div>':'')+
      '<div class="kopt"><b>'+(K.print?'Baskılı veya yüksek adet':'Yüksek adet')+'</b><p id="kmin">'+(!K.print?'Yüksek adetler için teklif isteyin; satış ekibimiz size dönsün.':S.oz?'Özel ölçü yalnızca baskılı üretilir. Bu ölçüde en az <b>'+kFmt(mn)+' adet</b> üretim yapılır; daha az adette stok ölçülerimizi baskısız alabilirsiniz.':'Bu ölçüde baskılı üretim en az <b>'+kFmt(mn)+' adet</b> ile yapılır. Daha az adette bu ölçüyü yalnızca baskısız alabilirsiniz.')+'</p><a class="btn'+(lk?' ghost':'')+'" data-kteklif href="'+tUrl()+'"'+(ok()?'':' aria-disabled="true"')+'>Teklif al →</a></div></div>';
    $('#kargo').innerHTML=h;pic();links()}
  function pic(){$('#klabel').textContent=(MT?kType(K,S.t)[1]:PNAME)+' · '+(ok()?kLab(S.w,S.h):'Özel ölçü');if(ok())drawKargo($('#kcv'),{t:S.t,kind:K.kind,w:S.w,h:S.h,size:900})}
  function links(){var u=tUrl();Array.prototype.forEach.call(document.querySelectorAll('a[data-as],.hdr .hquote,[data-kteklif]'),function(a){a.setAttribute('href',u)})}
  $('#kargo').addEventListener('click',function(e){var b=e.target.closest('button,[data-kteklif]');if(!b)return;
    if(b.hasAttribute('data-kteklif')){if(!ok()){e.preventDefault()}return}
    if(b.hasAttribute('data-kt')){S.t=b.getAttribute('data-kt');if(!S.oz){var L=kSizes(K,S.t);if(!L.some(function(r){return r[0]===S.w&&r[1]===S.h})){S.w=L[0][0];S.h=L[0][1]}}draw();return}
    if(b.hasAttribute('data-kw')){S.oz=false;S.w=+b.getAttribute('data-kw');S.h=+b.getAttribute('data-kh');draw();return}
    if(b.hasAttribute('data-koz')){S.oz=true;draw();return}});
  $('#kargo').addEventListener('input',function(e){var t=e.target;if(!t.hasAttribute('data-kd'))return;S[t.getAttribute('data-kd')]=Math.round((parseFloat(String(t.value).replace(',','.'))||0)*10)/10;
    var hn=$('#khint');if(hn)hn.textContent=ok()?'Boy, 5 cm yapışkan kısım hariç ölçülür.':'En 10–80 cm, boy 10–100 cm arasında olmalı.';
    $('#kmin').innerHTML='Özel ölçü yalnızca baskılı üretilir. Bu ölçüde en az <b>'+kFmt(kMin(K,S.w,S.h))+' adet</b> üretim yapılır; daha az adette stok ölçülerimizi baskısız alabilirsiniz.';
    var lb=document.querySelector('#kargo .usize .ulab:nth-of-type(2) b');if(lb)lb.textContent=ok()?kLab(S.w,S.h)+' (özel)':'Özel ölçü';
    var tb=$('[data-kteklif]');if(ok())tb.removeAttribute('aria-disabled');else tb.setAttribute('aria-disabled','true');pic();links()});
  draw();
})();

/* ---- Kuru temizleme: çizimli ölçü rehberi ---- */
if($('#kgfig')){
  /* [boy, kullanım (Excel), giysi tipi, giysi boyu cm] — tüm ölçülerde aynı ölçek: uzun poşet gerçekten uzun görünür */
  var KG=[[90,'Tişört, gömlek, takım elbise','gomlek',74],[120,'Mont, diz üstü kaban','mont',100],[150,'Palto, pardesü, trençkot, ferace','palto',130],[180,'Abiye, gelinlik','abiye',162]];
  var kgSel=0;
  function P(a){return a.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' L')}
  function kgSvg(k){var H=k[0],L=k[3],s=2.35,W=60*s,x0=96,y0=46,cx=x0+W/2,drop=9*s,bot=y0+H*s,VH=y0+180*s+70;
    /* askı: kanca poşetin tepesindeki delikten çıkar; kollar poşetin omuz eğimine paralel */
    var ay=y0+7,ax=W*.43,ady=drop*.92,sy=ay+ady,lx=cx-ax,rx=cx+ax;
    var g,t=k[2],gb=ay+L*s,ny=ay+3,nw=5.5*s;
    if(t==='abiye'){var wy=ay+34*s,ww=9*s,hw=W*.47;
      g='M'+P([[cx-nw,ny],[lx+8*s,sy+1],[cx-ww,wy],[cx-hw,gb],[cx+hw,gb],[cx+ww,wy],[rx-8*s,sy+1],[cx+nw,ny]])+' Q'+cx+' '+(ny+9*s)+' '+(cx-nw)+' '+ny+' Z'}
    else{var sl=t==='gomlek'?58:t==='mont'?62:64,hx=t==='gomlek'?ax-2*s:t==='mont'?ax:ax+3*s,cuff=7.5*s,arm=sy+16*s;
      var Lp=[[cx-nw,ny],[lx,sy],[lx-4*s,sy+sl*s],[lx-4*s+cuff,sy+sl*s+1],[lx+cuff*.9,arm],[cx-hx+2*s,gb],[cx+hx-2*s,gb],[rx-cuff*.9,arm],[rx+4*s-cuff,sy+sl*s+1],[rx+4*s,sy+sl*s],[rx,sy],[cx+nw,ny]];
      g='M'+P(Lp)+' Q'+cx+' '+(ny+7*s)+' '+(cx-nw)+' '+ny+' Z'}
    var det='';
    if(t==='gomlek'){det='<path d="M'+(cx-nw)+' '+ny+'l'+(nw*.7)+' '+(6*s)+' l'+(nw*.3)+' '+(-3*s)+' l'+(nw*.3)+' '+(3*s)+' l'+(nw*.7)+' '+(-6*s)+'" fill="#F7F8FB" stroke="#9AA3B8" stroke-width="1.3" stroke-linejoin="round"/><path d="M'+cx+' '+(ny+4*s)+'V'+gb+'" stroke="#B8BFCF" stroke-width="1.1"/>';for(var i=1;i<6;i++)det+='<circle cx="'+(cx+2)+'" cy="'+(ny+4*s+i*(gb-ny-4*s)/6)+'" r="1.8" fill="#9AA3B8"/>'}
    else if(t!=='abiye'){det='<path d="M'+(cx-nw)+' '+ny+'L'+(cx-1)+' '+(ny+22*s)+'M'+(cx+nw)+' '+ny+'L'+(cx+1)+' '+(ny+22*s)+'" stroke="#9AA3B8" stroke-width="1.3" fill="none"/><path d="M'+cx+' '+(ny+22*s)+'V'+gb+'" stroke="#B8BFCF" stroke-width="1.1"/>';for(var j=1;j<=4;j++)det+='<circle cx="'+(cx+5)+'" cy="'+(ny+22*s+j*(gb-ny-22*s)/5.5)+'" r="2.2" fill="#9AA3B8"/>';
      if(t==='palto')det+='<path d="M'+(cx-ax+4*s)+' '+(ay+48*s)+'H'+(cx+ax-4*s)+'" stroke="#9AA3B8" stroke-width="3" stroke-linecap="round"/>'}
    else det='<path d="M'+(cx-9*s)+' '+(ay+34*s)+'H'+(cx+9*s)+'" stroke="#B8BFCF" stroke-width="1.4"/>';
    var gcol=t==='abiye'?'#F6F1F4':'#EEF0F6';
    return '<svg viewBox="0 0 330 '+VH.toFixed(0)+'" role="img" aria-label="'+k[1]+' için 60 × '+H+' cm omuzluklu poşet">'
     /* giysi */
     +'<path d="'+g+'" fill="'+gcol+'" stroke="#9AA3B8" stroke-width="1.6" stroke-linejoin="round"/>'+det
     /* askı kolları */
     +'<path d="M'+lx+' '+(sy+2)+'L'+cx+' '+ay+'L'+rx+' '+(sy+2)+'" fill="none" stroke="#9C6B3A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
     /* poşet (omuzluklu): tepede askı deliği */
     +'<path d="M'+P([[x0,y0+drop],[cx,y0],[x0+W,y0+drop],[x0+W,bot],[x0,bot]])+'Z" fill="rgba(170,205,235,.25)" stroke="#2B3787" stroke-width="2" stroke-dasharray="7 6" stroke-linejoin="round"/>'
     /* kanca */
     +'<path d="M'+cx+' '+(ay+1)+'V'+(y0-10)+'c0-15 17-15 17-3c0 6-5 9-9 10" fill="none" stroke="#6B7186" stroke-width="2.6" stroke-linecap="round"/>'
     /* ölçüler */
     +'<g stroke="#2B3787" stroke-width="1.6" fill="#2B3787"><path d="M'+(x0-26)+' '+y0+'V'+bot+'"/><path d="M'+(x0-31)+' '+(y0+8)+'l5-8 5 8zM'+(x0-31)+' '+(bot-8)+'l5 8 5-8z" stroke="none"/>'
     +'<path d="M'+x0+' '+(bot+22)+'H'+(x0+W)+'"/><path d="M'+(x0+8)+' '+(bot+17)+'l-8 5 8 5zM'+(x0+W-8)+' '+(bot+17)+'l8 5-8 5z" stroke="none"/></g>'
     +'<text x="'+(x0-38)+'" y="'+((y0+bot)/2)+'" text-anchor="middle" transform="rotate(-90 '+(x0-38)+' '+((y0+bot)/2)+')" class="kgt">Boy '+H+' cm</text>'
     +'<text x="'+cx+'" y="'+(bot+46)+'" text-anchor="middle" class="kgt">En 60 cm</text></svg>'}
  function kgDraw(){var k=KG[kgSel];$('#kgfig').innerHTML=kgSvg(k);
    $('#kgbtn').className='szchips';$('#kgbtn').innerHTML=KG.map(function(r,i){var on=i===kgSel;return '<button type="button" data-kg="'+i+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">60 × '+r[0]+' cm</button>'}).join('');
    $('#kgcap').innerHTML='<b>60 × '+k[0]+' cm</b> · '+k[1]}
  $('#kgbtn').addEventListener('click',function(e){var b=e.target.closest('[data-kg]');if(!b)return;kgSel=+b.getAttribute('data-kg');kgDraw();
    var lab='60 × '+KG[kgSel][0]+' cm';if(typeof STD!=='undefined')for(var i=0;i<STD.length;i++)if(STD[i][0]===lab&&typeof setStd==='function'){setStd(i);drawBag();drawTable();drawForm();break}});
  kgDraw();
}
}
/* ---- Ana sayfa: sıvı geçişle baskısız → baskılı poşet (deneme) ----
   İki doku tarayıcıda çizilir (drawAtletPhoto). WebGL ile imleci izleyen bir maske (ping-pong),
   gürültüyle bozularak sıvı gibi yayılır ve söner; maskenin olduğu yerde baskılı poşet görünür. */
(function(){var cv=document.getElementById('rvlcv');if(!cv)return;
  var BG='#E9EDF5',TS=900,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tex(printed){var c=document.createElement('canvas');var r=drawAtletPhoto(c,{tip:'atlet',w:30,g:10,h:60,body:printed?'#24803A':'#FFFFFF',dims:false,big:true,size:[TS,TS],
      print:printed?function(ar,CW,CH){var p=document.createElement('canvas');p.width=CW;p.height=CH;var x=p.getContext('2d'),cx=(ar.x0+ar.x1)/2,aw=ar.x1-ar.x0,ah=ar.y1-ar.y0;
        x.fillStyle='#FFFFFF';x.textAlign='center';x.textBaseline='middle';
        x.font='800 '+Math.round(aw*.16)+'px "Plus Jakarta Sans",Inter,Arial,sans-serif';x.fillText('MARKANIZ',cx,ar.y0+ah*.34);
        x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=Math.max(2,aw*.008);x.beginPath();x.moveTo(cx-aw*.22,ar.y0+ah*.47);x.lineTo(cx+aw*.22,ar.y0+ah*.47);x.stroke();
        x.font='600 '+Math.round(aw*.062)+'px Inter,Arial,sans-serif';x.fillText('Logonuz · Adresiniz',cx,ar.y0+ah*.57);x.fillText('0 212 000 00 00',cx,ar.y0+ah*.66);return {c:p}}:null});tex.g=r;
    var o=document.createElement('canvas');o.width=o.height=TS;var q=o.getContext('2d'),g=q.createRadialGradient(TS/2,TS*.45,TS*.1,TS/2,TS/2,TS*.75);g.addColorStop(0,'#F4F6FB');g.addColorStop(1,BG);q.fillStyle=g;q.fillRect(0,0,TS,TS);q.drawImage(c,0,0);return o}
  function still(){var c2=tex(true),x=cv.getContext('2d');cv.width=cv.height=TS;x.drawImage(c2,0,0);cv.parentNode.classList.add('still')}
  function start(){var A0=tex(false),B0=tex(true);if(reduce){still();return}
    var gl=cv.getContext('webgl',{premultipliedAlpha:false,antialias:false});if(!gl){still();return}
    var VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
    var NOISE='float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}';
    var FS_SIM='precision highp float;varying vec2 v;uniform sampler2D m;uniform vec2 a,b,px;uniform float r,t,on;'+NOISE+
      'float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float k=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);return length(pa-ba*k);}'+
      'void main(){vec2 o=(vec2(fbm(v*5.+t*.3),fbm(v*5.+7.3-t*.3))-.5)*.012;vec2 u=v+o;'+
      'float c=texture2D(m,u).r*.6+(texture2D(m,u+vec2(px.x,0.)).r+texture2D(m,u-vec2(px.x,0.)).r+texture2D(m,u+vec2(0.,px.y)).r+texture2D(m,u-vec2(0.,px.y)).r)*.1;'+
      'c=c*.993-.0022;float d=seg(v,a,b);c=max(c,on*smoothstep(r,r*.25,d));gl_FragColor=vec4(clamp(c,0.,1.),0.,0.,1.);}';
    var FS_OUT='precision highp float;varying vec2 v;uniform sampler2D m,ta,tb;uniform float t;'+NOISE+
      'void main(){float k=texture2D(m,v).r;float nn=fbm(v*6.+t*.2);float s=smoothstep(.30,.40,k+(nn-.5)*.3);float e=s*(1.-s)*4.;'+
      'vec2 d=(vec2(fbm(v*9.+t*.5),fbm(v*9.-t*.5))-.5)*e*.05;vec2 u=vec2(v.x,1.-v.y)+d;'+
      'vec3 A=texture2D(ta,u).rgb,B=texture2D(tb,u).rgb;vec3 c=mix(A,B,s);c+=e*clamp(length(B-A)*3.,0.,1.)*vec3(.03,.10,.05);gl_FragColor=vec4(c,1.);}';
    function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(s);return s}
    function prog(fs){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);return p}
    function mkTex(src,w,h){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      if(src)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);return t}
    try{var PS=prog(FS_SIM),PO=prog(FS_OUT)}catch(err){still();return}
    var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    var TA=mkTex(A0),TB=mkTex(B0),MS=256,M=[0,1].map(function(){var t=mkTex(null,MS,MS),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);return {t:t,f:f}}),cur=0;
    function U(p,n){return gl.getUniformLocation(p,n)}
    var mouse=null,last=null,lastMove=0,vis=true,t0=performance.now(),raf=0;
    function size(){var r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1),w=Math.max(1,Math.round(r.width*d));if(cv.width!==w){cv.width=cv.height=w}}
    function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height]}
    cv.addEventListener('pointermove',function(e){mouse=pos(e);lastMove=performance.now();cv.parentNode.classList.add('used')});
    cv.addEventListener('pointerdown',function(e){mouse=pos(e);last=mouse;lastMove=performance.now();cv.parentNode.classList.add('used')});
    cv.addEventListener('pointerleave',function(){mouse=null;last=null});
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(frame)}).observe(cv);
    function frame(now){raf=0;if(!vis)return;size();var t=(now-t0)/1000,on=1,p=mouse;
      /* kullanıcı oynamıyorsa kendiliğinden gezinen bir fırça */
      if(!p||now-lastMove>2500){if(now-lastMove>2500){mouse=null}var k=t*.55;p=[.5+.28*Math.sin(k*1.3),.5+.32*Math.sin(k*.9+1.1)]}
      var a=last||p;last=p;
      gl.useProgram(PS);gl.bindFramebuffer(gl.FRAMEBUFFER,M[1-cur].f);gl.viewport(0,0,MS,MS);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,M[cur].t);
      gl.uniform1i(U(PS,'m'),0);gl.uniform2f(U(PS,'a'),a[0],a[1]);gl.uniform2f(U(PS,'b'),p[0],p[1]);gl.uniform2f(U(PS,'px'),1/MS,1/MS);gl.uniform1f(U(PS,'r'),.12);gl.uniform1f(U(PS,'t'),t);gl.uniform1f(U(PS,'on'),on);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);cur=1-cur;
      gl.useProgram(PO);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,M[cur].t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,TA);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,TB);
      gl.uniform1i(U(PO,'m'),0);gl.uniform1i(U(PO,'ta'),1);gl.uniform1i(U(PO,'tb'),2);gl.uniform1f(U(PO,'t'),t);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      raf=requestAnimationFrame(frame)}
    raf=requestAnimationFrame(frame)}
  try{if(matchMedia('(hover: none)').matches){var hn=cv.parentNode.querySelector('.rvl-hint');if(hn)hn.textContent='Parmağınızla poşetin üzerinde gezinin'}}catch(e){}
  function wait(){if(ATP.ready){if(document.fonts&&document.fonts.ready)document.fonts.ready.then(start);else start()}else setTimeout(wait,120)}wait();
})();
/* ---- Form doldurmak istemeyenler: WhatsApp mesajı seçimlerle hazır gelir ---- */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-wa]');if(!a)return;var parts=[],nm='',sz='',cl='';
  try{if(document.getElementById('pg-urun')){var h=document.querySelector('.pinfo h1');nm=h?h.textContent.trim():'';var sl=document.getElementById('usizelab');sz=sl?sl.textContent.trim():'';var cn=document.getElementById('cname');cl=cn&&cn.offsetParent?cn.textContent.trim():'';var kg=document.getElementById('kargo');if(kg&&kg.offsetParent){var kt=kg.querySelector('[data-kt].on'),kb=kg.querySelector('[data-kw].on b');sz=kb?kb.textContent.trim():'';if(kt)nm+=' ('+kt.textContent.trim()+')';cl=''}}
    else if(typeof A!=='undefined'&&A.prod&&A.prod!=='oneri'){nm=recommend();sz=A.size?sizeLabel():'';cl=A.noprint||A.kargo?'':(A.color||'')}}catch(err){}
  var msg='Merhaba, '+(nm?nm+' için ':'')+'teklif almak istiyorum.'+(sz&&sz!=='—'?' Ölçü: '+sz+'.':'')+(cl?' Renk: '+cl+'.':'');
  a.href='https://wa.me/905357183598?text='+encodeURIComponent(msg)});
/* ---- Ana sayfa: hareketli terazi (kg – adet). Değerler products.json kpk / halitab ile aynı (Eprati ölçümü) ---- */
(function(){var cv=document.getElementById('kgscale');if(!cv)return;var x=cv.getContext('2d'),W=cv.width,H=cv.height;
  var IT=[['Kuru temizleme poşeti','60 × 90 cm','50','adet','#FFFFFF'],['Kuru temizleme poşeti','60 × 180 cm','25','adet','#F4F6FA'],['Halı poşeti','40 cm rulo','90','metre','#EAF3EC']];
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,CYC=4.2;
  function eo(t){t=Math.max(0,Math.min(1,t));return 1-Math.pow(1-t,3)}
  function bounce(t){if(t<0)return 0;if(t>1)return 0;return Math.sin(t*Math.PI*2.2)*Math.exp(-t*4)}
  function rr(X,Y,w,h,r){x.beginPath();rrect(x,X,Y,w,h,r)}
  function stack(cx,by,col,n,isRoll){if(isRoll){var R=46,L=150;var g=x.createLinearGradient(0,by-R*2,0,by);g.addColorStop(0,'#FFFFFF');g.addColorStop(.5,col);g.addColorStop(1,'#C9D2DE');x.fillStyle=g;rr(cx-L/2,by-R*2,L,R*2,R);x.fill();
      x.strokeStyle='rgba(43,55,135,.25)';x.lineWidth=2;x.stroke();x.fillStyle='#DDE3EC';x.beginPath();x.ellipse(cx+L/2-R*.2,by-R,R*.35,R*.95,0,0,Math.PI*2);x.fill();x.fillStyle='#9AA6B8';x.beginPath();x.ellipse(cx+L/2-R*.2,by-R,R*.12,R*.3,0,0,Math.PI*2);x.fill();return}
    for(var i=0;i<n;i++){var y=by-(i+1)*9,w=190-(i%2)*6;x.fillStyle=i%2?col:'#FFFFFF';x.strokeStyle='rgba(43,55,135,.22)';x.lineWidth=1.5;rr(cx-w/2+(i%3-1)*3,y,w,10,4);x.fill();x.stroke()}
    x.fillStyle='rgba(43,55,135,.55)';x.font='700 15px Inter,Arial,sans-serif';x.textAlign='center';x.fillText('EPRATİ',cx,by-n*9-8)}
  function draw(t){x.clearRect(0,0,W,H);var k=Math.floor(t/CYC)%IT.length,lt=t%CYC,it=IT[k],cx=W*.5;
    /* düşüş (0–.55 sn), oturma sekmesi, sayaç (.55–1.4), kalkış (3.6–4.2) */
    var drop=eo(lt/.55),out=Math.max(0,(lt-3.6)/.6),dip=lt>=.55?bounce((lt-.55)/.9)*7:0,plateY=268+dip+(out>0?0:0);
    /* gölge ve gövde */
    x.fillStyle='rgba(25,27,69,.10)';x.beginPath();x.ellipse(cx,402,210,14,0,0,Math.PI*2);x.fill();
    var g=x.createLinearGradient(0,290,0,395);g.addColorStop(0,'#FFFFFF');g.addColorStop(1,'#E3E8F1');x.fillStyle=g;rr(cx-200,290,400,106,26);x.fill();x.strokeStyle='#D5DCE8';x.lineWidth=2;x.stroke();
    /* ekran */
    x.fillStyle='#191B45';rr(cx-110,312,220,62,14);x.fill();
    var val=lt<.55?0:Math.min(1,eo((lt-.55)/.85));if(out>0)val=1-eo(out);
    x.fillStyle='#7CF0A0';x.font='700 38px "Plus Jakarta Sans",Inter,Arial,sans-serif';x.textAlign='right';x.textBaseline='middle';x.fillText(val.toFixed(2).replace('.',','),cx+48,344);
    x.font='700 20px Inter,Arial,sans-serif';x.textAlign='left';x.fillText('kg',cx+58,346);
    /* kefe */
    x.fillStyle='#2B3787';rr(cx-14,plateY+6,28,22,4);x.fill();
    var pg=x.createLinearGradient(0,plateY-10,0,plateY+8);pg.addColorStop(0,'#F7F9FC');pg.addColorStop(1,'#C7CFDC');x.fillStyle=pg;rr(cx-170,plateY-8,340,16,8);x.fill();x.strokeStyle='#B9C3D3';x.lineWidth=1.5;x.stroke();
    /* poşet destesi */
    var sy=plateY-8,ty=sy-(1-drop)*260-out*30;x.globalAlpha=Math.min(1,drop*1.4)*(1-out);
    stack(cx,ty,it[4],it[3]==='metre'?0:(it[2]==='50'?9:6),it[3]==='metre');x.globalAlpha=1;
    /* sonuç etiketi */
    var lab=Math.max(0,Math.min(1,(lt-1.25)/.35))*(1-out);if(lab>0){x.globalAlpha=lab;var bx=cx-115,by=78-(1-lab)*10;
      x.fillStyle='#FFFFFF';x.shadowColor='rgba(25,27,69,.15)';x.shadowBlur=18;x.shadowOffsetY=6;rr(bx-10,by-48,230,104,18);x.fill();x.shadowColor='transparent';
      x.fillStyle='#2E7D3A';x.font='800 34px "Plus Jakarta Sans",Inter,Arial,sans-serif';x.textAlign='left';x.textBaseline='alphabetic';x.fillText('≈ '+it[2]+' '+it[3],bx+8,by-4);
      x.fillStyle='#191B45';x.font='600 15px Inter,Arial,sans-serif';x.fillText(it[0],bx+8,by+22);x.fillStyle='#5B6179';x.font='500 14px Inter,Arial,sans-serif';x.fillText(it[1]+' · 1 kg',bx+8,by+42);x.globalAlpha=1}
    cv.setAttribute('aria-label','Terazi: 1 kg '+it[0].toLowerCase()+' ('+it[1]+') yaklaşık '+it[2]+' '+it[3])}
  if(calm||!('requestAnimationFrame' in window)){draw(2.5);return}
  var on=false,t0=0,raf=0;function tick(ts){if(!on)return;if(!t0)t0=ts;draw((ts-t0)/1000);raf=requestAnimationFrame(tick)}
  function start(){if(on)return;on=true;t0=0;raf=requestAnimationFrame(tick)}function stop(){on=false;cancelAnimationFrame(raf)}
  draw(2.5);if('IntersectionObserver' in window)new IntersectionObserver(function(es){es[0].isIntersecting&&!document.hidden?start():stop()},{threshold:.3}).observe(cv);else start();
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop()});
})();
/* Ürün fotoğrafları: sağ tık / sürükleyerek kaydırmayı zorlaştır (tam koruma değildir; asıl koruma filigran) */
document.addEventListener('contextmenu',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&t.closest('.work,.rwork,.cslide,.mqt'))e.preventDefault()});
/* ---- Ana sayfa SSS arama: tüm sitedeki SSS'lerde anında arama (assets/sss.json, build.py üretir) ---- */
(function(){var inp=document.getElementById('fqin');if(!inp)return;var out=document.getElementById('fqres'),IX=null,loading=false;
  function nz(s){return (s||'').replace(/<[^>]+>/g,' ').replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase().replace(/ı/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9× ]+/g,' ').replace(/\s+/g,' ').trim()}
  var STOP=' kac ne kadar hangi ve ile mi mu mı mü bir bu su o ne nedir nasil icin de da ki var yok olur oluyor mudur midir musunuz misiniz yapiyor yapar musunuz ben biz siz '.split(' ');
  var SYN=[['poset','torba','canta'],['teslim','termin','sure','gun','zaman','kargo'],['baski','logo','yazi','tasarim','basmak','basiliyor'],['fiyat','ucret','teklif','kac para','tl'],['en az','minimum','min','asgari','adet'],['gida','yiyecek','gidaya'],['olcu','ebat','boyut','boy','en'],['renk','renkli','pantone','cmyk'],['kg','kilo','kilogram'],['ozel','farkli','istedigim'],['geri','donusum','cevre'],['numune','ornek']];
  function expand(t){var r=[t];SYN.forEach(function(g){if(g.some(function(w){return w===t||(t.length>3&&w.indexOf(t)===0)||(w.length>2&&t.indexOf(w)===0)}))g.forEach(function(w){if(r.indexOf(w)<0)r.push(w)})});return r}
  function load(cb){if(IX)return cb();if(loading)return;loading=true;fetch(R+'assets/sss.json').then(function(r){return r.json()}).then(function(d){IX=d.map(function(e){e.nq=' '+nz(e.q)+' ';e.na=' '+nz(e.a)+' ';e.nt=nz(e.t);return e});cb()}).catch(function(){loading=false})}
  function search(q){var n=nz(q),toks=n.split(' ').filter(function(t){return t.length>1&&STOP.indexOf(t)<0});if(!toks.length)return [];
    return IX.map(function(e){var sc=0,hit=0;toks.forEach(function(t){var best=0;expand(t).forEach(function(w){var k=w.length>3?w.slice(0,Math.max(4,w.length-2)):w;
        if(e.nq.indexOf(' '+k)>=0)best=Math.max(best,w===t?4:3);else if(e.nt.indexOf(k)>=0)best=Math.max(best,2);else if(e.na.indexOf(' '+k)>=0)best=Math.max(best,w===t?1.5:1)});if(best)hit++;sc+=best});
      if(e.t==='Genel'||e.u==='sss/')sc+=.3;return {e:e,s:sc*(hit/toks.length)}}).filter(function(r){return r.s>=2}).sort(function(a,b){return b.s-a.s}).slice(0,6)}
  function wa(q){return 'https://wa.me/905357183598?text='+encodeURIComponent('Merhaba, sitenizde cevabını bulamadığım bir sorum var: '+q)}
  function render(){var q=inp.value.trim();if(q.length<2){out.innerHTML='';return}
    var n=nz(q),price=/(fiyat|ucret|kac para|kac tl|\btl\b|pahali|ucuz)/.test(n),res=search(q),h='';if(price)res=res.filter(function(x){return /fiyat|teklif|ucret/.test(x.e.nq)});
    if(price)h+='<div class="fqnote"><b>Fiyatlar</b><p>Fiyatlarımız ölçü, kalınlık, baskı ve adede göre değişir; bu yüzden sitede fiyat göstermiyoruz. Poşetinizi seçip teklif isteyin, satış ekibimiz size özel fiyat iletsin.</p><a class="btn" href="'+R+'poset-asistani/">Teklif al →</a></div>';
    if(/(\bkg\b|kilo|gram)/.test(n))h+='<div class="fqnote"><b>Kilogram – adet hesabı</b><p>Poşetin 1 kilogramından kaç adet çıktığını ya da ihtiyacınız olan adet için kaç kilo gerektiğini hesaplama aracımızla bulabilirsiniz.</p><a class="btn" href="'+R+'kg-adet-hesaplama/">Hesaplama aracını açın →</a></div>';
    if(res.length)h+=res.map(function(r,i){var e=r.e;return '<details class="fqi"'+(i===0&&!price?' open':'')+'><summary><span class="fqt">'+e.t+'</span>'+e.q+'</summary><div>'+e.a+(e.u!=='sss/'?'<a href="'+R+e.u+'">'+e.t+' sayfasına git →</a>':'')+'</div></details>'}).join('');
    else if(!price)h+='<div class="fqnote"><b>Bu sorunun cevabı sitede yok.</b><p>Sorunuzu bize iletin, satış ekibimiz kısa sürede yanıtlasın.</p><div class="nofrm-b"><a class="btn green" target="_blank" rel="noopener" href="'+wa(q)+'">WhatsApp\'tan sorun</a><a class="btn ghost" href="'+R+'poset-asistani/">Teklif formuna geçin</a></div></div>';
    if(res.length)h+='<p class="fqmore">Aradığınızı bulamadınız mı? <a target="_blank" rel="noopener" href="'+wa(q)+'">Sorunuzu WhatsApp\'tan iletin</a></p>';
    out.innerHTML=h;logq(q,res.length)}
  /* Arama terimi havuzu: GA4 önerilen 'search' olayı. Analitik (çerez onayıyla) kurulunca toplanır; yoksa hiçbir şey göndermez. */
  var lt=0,last='';function logq(q,c){clearTimeout(lt);lt=setTimeout(function(){if(q.length<3||q===last)return;last=q;window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'search',search_term:q,sonuc_sayisi:c,kaynak:'ana-sayfa-sss'})},1500)}
  var tm=0;inp.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){load(render)},120)});
  inp.addEventListener('focus',function(){load(function(){})},{once:true});
  document.getElementById('fqchips').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;inp.value=b.textContent;load(render);inp.focus()});
})();
/* ---- İlk ziyaret rehberi (ana sayfa): adım adım ipuçları, "Bir daha gösterme". Menü > "Site rehberi" (?rehber=1) ile yeniden açılır. ---- */
(function(){if(!document.getElementById('pg-home'))return;var K='eprTur',force=/[?&]rehber=1/.test(location.search);
  if(!force){try{if(localStorage.getItem(K)||sessionStorage.getItem(K))return}catch(e){}}
  var STEPS=[
    {s:['.hero .sbox'],t:'Poşetinizi arayın',d:'Aradığınız poşeti yazın: market poşeti, ekmek poşeti, kilitli torba… Sonuçlar siz yazarken çıkar.'},
    {s:['.hero .asist'],t:'Poşet Asistanı',d:'Ne iş yaptığınızı seçin; ölçü, adet ve baskıyı birlikte netleştirip teklifinizi 1–2 dakikada hazırlayalım. Üyelik gerekmez.'},
    {s:['.hdr .hquote','.mbar .pri'],t:'Teklif Al',d:'Hangi sayfada olursanız olun, buradan teklif isteyebilirsiniz. Fiyatı ölçü ve adedinize göre size özel hazırlarız.'},
    {s:['.hdr .hprod'],t:'Tüm ürünler',d:'Atlet, kulplu, kargo, kuru temizleme, halı poşeti ve diğer tüm ürünlerimiz burada.'},
    {s:['.top .ico[href*="wa.me"]','.mbar .wa'],t:'Form doldurmak istemiyor musunuz?',d:'WhatsApp\'tan bir fotoğraf ya da kısa bir mesaj gönderin, satış ekibimiz size dönsün.'},
    {s:['#xbtn'],t:'Menü',d:'Kg – adet hesaplama, referanslar, sertifikalar, sıkça sorulan sorular ve iletişim bilgileri menüde. Bu rehberi de menüden yeniden açabilirsiniz.'}];
  function vis(sel){for(var i=0;i<sel.length;i++){var e=document.querySelector(sel[i]);if(e){var r=e.getBoundingClientRect();if(r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden')return e}}return null}
  var list,i=0,root,spot,card,tgt,keep=true;
  function build(){list=STEPS.map(function(x){return {el:vis(x.s),t:x.t,d:x.d}}).filter(function(x){return x.el});if(!list.length)return false;
    root=document.createElement('div');root.className='tur';
    root.innerHTML='<div class="tur-sp"></div><div class="tur-c" role="dialog" aria-modal="false" aria-labelledby="turt" tabindex="-1"><button type="button" class="tur-x" aria-label="Rehberi kapat">×</button><span class="tur-n"></span><b id="turt"></b><p></p><div class="tur-f"><label class="tur-k"><input type="checkbox" checked> Bir daha gösterme</label><div class="tur-b"><button type="button" class="tur-p" aria-label="Önceki ipucu">‹</button><button type="button" class="tur-nx btn">İleri</button></div></div></div>';
    document.body.appendChild(root);spot=root.querySelector('.tur-sp');card=root.querySelector('.tur-c');
    root.addEventListener('click',function(e){if(e.target.closest('.tur-x'))end();else if(e.target.closest('.tur-p'))go(i-1);else if(e.target.closest('.tur-nx'))i<list.length-1?go(i+1):end();else if(e.target===root||e.target===spot)end()});
    root.querySelector('.tur-k input').addEventListener('change',function(){keep=this.checked});
    document.addEventListener('keydown',key);window.addEventListener('resize',place);window.addEventListener('scroll',place,{passive:true});return true}
  function key(e){if(!root)return;if(e.key==='Escape')end();else if(e.key==='ArrowRight'&&i<list.length-1)go(i+1);else if(e.key==='ArrowLeft'&&i>0)go(i-1)}
  function place(){if(!tgt)return;var r=tgt.getBoundingClientRect(),p=8,W=innerWidth,H=innerHeight;
    spot.style.cssText='left:'+(r.left-p)+'px;top:'+(r.top-p)+'px;width:'+(r.width+2*p)+'px;height:'+(r.height+2*p)+'px';
    var cw=Math.min(360,W-24),ch=card.offsetHeight,below=r.bottom+p+14+ch<H-8||r.top-p-14-ch<8,top=below?r.bottom+p+14:r.top-p-14-ch;
    top=Math.max(8,Math.min(H-ch-8,top));var left=Math.max(12,Math.min(W-cw-12,r.left+r.width/2-cw/2));
    card.style.width=cw+'px';card.style.left=left+'px';card.style.top=top+'px';
    card.style.setProperty('--ax',Math.max(18,Math.min(cw-18,r.left+r.width/2-left))+'px');card.classList.toggle('up',!below)}
  function go(n){i=n;var s=list[i];tgt=s.el;card.querySelector('#turt').textContent=s.t;card.querySelector('p').textContent=s.d;
    card.querySelector('.tur-n').textContent=(i+1)+' / '+list.length;card.querySelector('.tur-p').disabled=i===0;card.querySelector('.tur-nx').textContent=i===list.length-1?'Tamam':'İleri';
    var r=tgt.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-180)tgt.scrollIntoView({block:'center'});
    place();requestAnimationFrame(place);try{card.focus({preventScroll:true})}catch(e){}}
  function end(){try{keep?localStorage.setItem(K,'1'):sessionStorage.setItem(K,'1')}catch(e){}
    document.removeEventListener('keydown',key);window.removeEventListener('resize',place);window.removeEventListener('scroll',place);
    root.classList.remove('in');setTimeout(function(){root&&root.remove();root=null},250);
    if(force)try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}}
  function start(){if(document.documentElement.style.visibility==='hidden'||document.querySelector('.xmenu:not([hidden])'))return setTimeout(start,600);
    if(!force&&(window.pageYOffset>120||location.hash))return;
    if(force)window.scrollTo(0,0);if(!build())return;go(0);requestAnimationFrame(function(){root.classList.add('in')})}
  setTimeout(start,force?300:1400);
})();
})();
