// Disegno: tutto in pixel, tela 180x190
const W = 180, H = 190, TERRA = 158;
const C = { notte:"#10241b", bosco:"#1b3b2b", foglia:"#3f7a4a", foglia2:"#2f6140", foglia3:"#5b9a58", giallo:"#f5c542", panna:"#f2f0e9",
  legno:"#a8784e", legno2:"#7d5638", legno3:"#c99a68", scuro:"#241a14", tronco:"#c8bfae", tronco2:"#9b9080", rosso:"#c8452f", tegola:"#d9693f", tegola2:"#b04c2b",
  cielo:"#a9d3d6", cielo2:"#d3e6d6", prato:"#5d8f4e", prato2:"#487540", acqua:"#58b4e0", viola:"#8c62b8", teal:"#2f9a8f", grigio:"#8b8f8c", nero:"#121212" };
const R = (g,c,x,y,w,h) => { g.fillStyle = c; g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h)); };
const linea = (g,c,x0,y0,x1,y1,s=1) => { const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1); g.fillStyle=c; for(let i=0;i<=n;i++) g.fillRect(Math.round(x0+(x1-x0)*i/n-(s-1)/2),Math.round(y0+(y1-y0)*i/n-(s-1)/2),s,s); };
const FONT5 = { W:["10001","10001","10101","11011","10001"], T:["11111","00100","00100","00100","00100"], H:["10001","10001","11111","10001","10001"] };
function scritta(g,s,x,y,c,k=1){ for(const ch of s){ FONT5[ch].forEach((r,j)=>[...r].forEach((b,i)=>b==="1"&&R(g,c,x+i*k,y+j*k,k,k))); x+=6*k; } }
function chioma(g,x,y,r,t=0){
  const p=[[0,0,1],[-.75,.25,.7],[.75,.2,.72],[-.35,-.5,.7],[.4,-.45,.65]];
  for(const [dx,dy,k] of p) disco(g,C.foglia2,x+dx*r,y+dy*r+2,r*k);
  for(const [dx,dy,k] of p) disco(g,C.foglia,x+dx*r-1,y+dy*r-1,r*k*.88);
  for(let i=0;i<9;i++){ const a=i*2.4; R(g,C.foglia3,x+Math.cos(a)*r*.75-2+Math.sin(t+i)*.5,y+Math.sin(a)*r*.55-3,3,2); }
}
function disco(g,c,x,y,r){ g.fillStyle=c; for(let j=-Math.floor(r);j<=r;j++){ const w=Math.sqrt(r*r-j*j); g.fillRect(Math.round(x-w),Math.round(y+j),Math.round(w*2),1); } }
function albero(g,x,y0,y1,s=5){ R(g,C.tronco2,x,y0,s,y1-y0); R(g,C.tronco,x,y0,s-2,y1-y0); for(let y=y0+5;y<y1;y+=11) R(g,C.legno2,x+(y%3),y,2,1); R(g,C.tronco2,x-2,y1-3,s+4,3); }
function assi(g,x,y,w,h,passo=5,c=C.legno,c2=C.legno2){ R(g,c,x,y,w,h); for(let i=0;i<w;i+=passo){ R(g,c2,x+i,y,1,h); if((i/passo)%3===1) R(g,C.legno3,x+i+1,y,passo-1,h); } }
function mescola(a,b,u){ const p=(h,i)=>parseInt(h.slice(1+i*2,3+i*2),16); return "#"+[0,1,2].map(i=>Math.round(p(a,i)+(p(b,i)-p(a,i))*u).toString(16).padStart(2,"0")).join(""); }
// n: 0 giorno, 1 notte
function cielo(g,n,t){
  const giorno=["#8fc3cc","#a9d3d6","#c2dfd6","#dcead6"], sera=["#1a2b3f","#28405a","#4a5570","#8a6a5a"];
  giorno.forEach((c,i)=>R(g,mescola(c,sera[i],n),0,i*42,W,43));
  if(n>.55) for(let i=0;i<22;i++) if((Math.floor(t*1.5)+i)%7) R(g,"#f7f0cf",(i*47)%W,(i*29)%80,1,1);
  disco(g,n>.6?"#f4ecd0":"#ffe48a",150,22+(n>.6?0:n*60),n>.6?6:8);
  g.fillStyle=mescola("#7fae86","#1d3a35",n); for(let x=0;x<W;x++){ const h=16+Math.sin(x/19)*6+Math.sin(x/7)*2; g.fillRect(x,TERRA-h,1,h); }
  R(g,mescola(C.prato,"#24452f",n),0,TERRA,W,H-TERRA); 
  for(let i=0;i<60;i++) R(g,mescola(C.prato2,"#1a3525",n),(i*37)%W,TERRA+3+(i*13)%(H-TERRA-3),2,1);
}
const ASPETTO = { Vince:["#2b1c14","#24452f"], Pulce:["#6b4a2e","#c8452f"], Marte:["#1c1613","#3a5f9a"], Gallo:["#b5542e","#d9a23a"], Vale:["#3a261b","#d987a4"], Nicj:["#20160f","#e07a2e"],
  Giova:["#7a5636","#2f7a5c"], Bico:["#c79a55","#5aa0b8"], Dang:["#261a12","#8c62b8"], Berga:["#4a3323","#e0c23a"], Zambo:["#8a5a34","#5a6b4a"] };
function persona(g,x,y,nome,t,k=1){          // omini generici: cambiano solo capelli e maglia
  const [cap,mag]=ASPETTO[nome]||["#3a261b","#8b8f8c"], b=Math.floor(t*3+x)%2, P=(c,a,d,w,h)=>R(g,c,x+a*k,y+(d+(d<-4?b*.5:0))*k,w*k,h*k);
  P(C.scuro,-3,-4,2,4);P(C.scuro,1,-4,2,4);P(mag,-4,-11,8,7);P("#e6b792",-5,-10,1,5);P("#e6b792",4,-10,1,5);
  P("#e6b792",-3,-18,6,7);P(cap,-4,-20,8,3);P(cap,-4,-18,1,3);P(C.nero,-1,-15,1,1);P(C.nero,2,-15,1,1);P("#a8574a",0,-13,2,1);
}
function alcolica(g,x,y,liv,parti=6){         // liv 1 bianca, 2 legno, 3 dipinta. parti: quanti pezzi montati
  const c=liv===1?"#ece7da":liv===2?C.legno:C.teal, c2=liv===1?"#cfc7b4":liv===2?C.legno2:"#1f6f68";
  if(parti>0) R(g,C.legno2,x,y-6,38,3);
  if(parti>1) for(const a of [4,30]){ disco(g,C.nero,x+a+2,y-2,3); R(g,C.grigio,x+a+1,y-3,2,2); }
  if(parti>2) for(const a of [0,36]) R(g,C.legno3,x+a,y-36,2,30);
  if(parti>3){ for(let i=0;i<9;i++) R(g,i%2?C.legno:C.legno3,x-4+i*2.4,y-36-i,46-i*4.8,1); R(g,C.legno2,x-4,y-36,46,2); }
  if(parti>4){ R(g,c,x+1,y-21,36,15); R(g,c2,x-1,y-22,40,2); for(let i=0;i<36;i+=6) R(g,c2,x+1+i,y-20,1,14); }
  if(parti>5){ if(liv===3){ for(let i=0;i<3;i++){ R(g,C.viola,x+7+i*10,y-18+i%2,3,12-i%2); R(g,C.viola,x+9+i*10,y-18+i%2,3,2);} } else { R(g,C.bosco,x+9,y-18,20,9); scritta(g,"WTH",x+11,y-16,C.panna); } }
}
// La Casetta: fatte = insieme delle tappe finite, pende = inclinazione lasciata nel 2012
function casetta(g,fatte,pende,t,n){
  const f=id=>fatte.has(id);
  albero(g,62,40,TERRA,7); albero(g,118,34,TERRA,7); albero(g,90,30,TERRA,5);
  if(f("vetta")){ R(g,C.legno2,78,40,34,3); R(g,C.legno3,78,40,34,1); for(const x of [78,94,110]) R(g,C.legno,x,31,2,9); R(g,C.legno,78,31,34,1); linea(g,C.legno2,80,54,92,43,2); linea(g,C.legno2,110,54,96,43,2); }
  g.save();
  const p=f("cantiere")?0:pende; g.translate(92,108); g.rotate(p); g.translate(-92,-108);
  if(f("base")){
    R(g,C.legno2,142,110,4,TERRA-110);
    R(g,C.legno2,50,106,98,5); R(g,C.legno3,50,106,98,1);
    assi(g,66,80,46,26); R(g,C.scuro,72,86,12,20); R(g,C.legno2,72,86,12,1);
    R(g,C.scuro,94,86,12,9); if(n>.5||f("stufa")) R(g,"#ffcf6a",95,87,10,7); R(g,C.legno2,99,86,1,9);
    if(!f("tetto")) { R(g,C.rosso,62,76,54,4); R(g,"#9c3322",62,79,54,1); }
  }
  if(f("piano")){ R(g,C.legno,112,104,38,3); for(const x of [114,130,146]) R(g,C.legno2,x,92,2,13); R(g,C.legno3,112,92,37,2); }
  if(f("tetto")&&!f("cantiere")) for(let i=0;i<10;i++) R(g,i%3?C.grigio:"#a8aca8",60+i*1.5,79-i,58-i*3,1);
  if(f("cantiere")) for(let i=0;i<6;i++){ R(g,i%2?C.tegola:C.tegola2,58+i*2.5,79-i*3,62-i*5,3); for(let x=58+i*2.5;x<120-i*2.5;x+=5) R(g,C.tegola2,x+(i%2)*2,79-i*3,1,3); }
  if(f("nome")) scritta(g,"WTH",87,98,C.panna);
  if(f("tetto")) for(let i=0;i<15;i++){ const x=60+i*6, y=83+Math.sin(i*1.1)*2; if(x<150) R(g,(Math.floor(t*2)+i)%3?C.giallo:"#fff3c0",x,x>112?y+6:y,1,2); }
  if(f("stufa")){ R(g,C.nero,107,56,3,14); R(g,C.nero,106,55,5,2); for(let i=0;i<4;i++){ const a=(t*7+i*7)%28; R(g,"#d9d9d2",108+Math.sin(a/4+i)*2,54-a,3-a/14,2);} }
  g.restore();
  if(f("base")&&!f("acqua")) for(let y=112;y<TERRA;y+=6) R(g,C.legno3,74,y,8,1), R(g,C.legno2,73,y-4,1,8), R(g,C.legno2,82,y-4,1,8);
  if(f("acqua")){ for(let i=0;i<8;i++) R(g,i%2?C.legno:C.legno3,30+i*3.2,TERRA-4-i*6,14,3); R(g,C.legno2,30,TERRA-14,1,12); linea(g,C.legno2,30,TERRA-14,54,96); R(g,C.acqua,152,TERRA+4,28,2); R(g,C.acqua,152,130,2,TERRA-126); }
  if(f("colori")){ const cs=[C.viola,C.giallo,C.teal,C.rosso,"#e88a3a",C.acqua]; assi(g,64,132,74,TERRA-132,6); cs.forEach((c,i)=>{ disco(g,c,71+i*12,145,6); R(g,C.panna,69+i*12,143+i%2,3,1); }); R(g,C.legno3,62,130,78,3); for(let i=0;i<7;i++) R(g,C.foglia3,66+i*11,126,5,4); }
  chioma(g,60,36,17,t); chioma(g,122,30,18,t+1); if(!f("vetta")) chioma(g,92,24,17,t+2);
  if(f("piano")) { linea(g,C.panna,122,66,179,92); const u=(Math.sin(t*.6)+1)/2; R(g,C.legno2,126+u*46,69+u*21,4,4); }
  if(f("tetto")) for(let i=0;i<9;i++) R(g,C.foglia,63+(i*5)%9,96+i*6,4,3);
}
function giardino(g,st,t){
  const n=Math.min(1,st.fatte.size/12); cielo(g,n,t); casetta(g,st.fatte,st.pende,t,n);
  const liv=st.fatte.has("alcolica3")?3:st.fatte.has("alcolica2")?2:st.fatte.has("alcolica1")?1:0;
  if(liv) alcolica(g,4,184,liv);
  if(!st.fatte.size){ R(g,C.legno,72,150,36,4); R(g,C.legno3,70,146,36,4); R(g,C.legno,75,142,32,4); }
  ["Giova","Vince","Pulce"].forEach((p,i)=>persona(g,(liv?58:24)+i*14,180+i%2*3,p,t)); ["Vale","Dang"].forEach((p,i)=>persona(g,150+i*13,182-i*2,p,t+i));
}
