// Le 12 prove. Ogni prova riceve a = { vinci(qualita 1-3, frase, dati), perdi(frase), d }
// d: aiuto degli imprevisti (>1 più facile). Restituisce tick, draw, giu, muovi, su, tasti, info.
const caso = (a,b) => a+Math.random()*(b-a), intero = (a,b) => Math.floor(caso(a,b+1)), stringi = (v,a,b) => Math.max(a,Math.min(b,v));
const mischia = (l) => { l=[...l]; for(let i=l.length-1;i>0;i--){ const j=intero(0,i); [l[i],l[j]]=[l[j],l[i]]; } return l; };
const PROVE = {
  bolla(a){
    const X=[28,66,108,150]; let h; do h=X.map(()=>intero(-5,5)); while(Math.max(...h)-Math.min(...h)<6);
    let s=0; const pend=()=>{ const mx=88, mh=(h[0]+h[1]+h[2]+h[3])/4; let n=0,q=0; X.forEach((x,i)=>{ n+=(x-mx)*(h[i]*2-mh*2); q+=(x-mx)**2; }); return n/q; };
    return { info:()=>`Appoggio scelto: ${s<3?"albero "+(s+1):"palo"}`,
      tasti:[{t:"Alza",giu(){ h[s]=stringi(h[s]+1,-7,7); suona("legno"); }},{t:"Abbassa",giu(){ h[s]=stringi(h[s]-1,-7,7); suona("legno"); }},{t:"Fissa la base",ok:1,giu(){ const sc=Math.max(...h)-Math.min(...h);
        if(sc===0) a.vinci(3,"Perfettamente in bolla. La Casetta ringrazia.",{pende:0});
        else if(sc<=Math.round(2*a.d)) a.vinci(1,"Regge, ma pende un po'. Te la porterai dietro fino al 2019.",{pende:stringi(-(pend()||(h[3]-h[0])/60)*1.1,-.06,.06)||.035});
        else a.perdi("La base balla: gli appoggi hanno altezze troppo diverse."); }}],
      giu(x){ s=X.reduce((m,v,i)=>Math.abs(v-x)<Math.abs(X[m]-x)?i:m,0); },
      draw(g,t){ cielo(g,0,t); const p=pend(), m=h.reduce((q,v)=>q+v,0)/4*2;
        X.forEach((x,i)=>{ const y=104-h[i]*2; if(i<3){ albero(g,x-4,y,TERRA,8); R(g,C.tronco2,x-2,46,4,y-46); R(g,C.tronco,x-2,46,2,y-46); chioma(g,x,50-i*3,13,t+i);} else R(g,C.legno2,x-3,y,6,TERRA-y); R(g,i===s?C.giallo:C.legno3,x-9,y-3,18,4); if(i===s) for(let k=0;k<4;k++) R(g,C.giallo,x-3+k,TERRA+8+3-k,7-k*2,1); });
        const alto=Math.max(...X.map((x,i)=>h[i]*2-p*(x-88)-m)); linea(g,C.legno,12,100-m+p*76-alto,168,100-m-p*80-alto,5);
        X.forEach((x,i)=>{ const d=Math.round(alto-(h[i]*2-p*(x-88)-m)); if(d>1) R(g,C.rosso,x+11,104-h[i]*2-3-d,3,d); });
        R(g,C.nero,48,10,84,18); R(g,C.giallo,50,12,80,14); R(g,"#c9e36a",54,14,72,10); R(g,C.nero,80,14,1,10); R(g,C.nero,99,14,1,10); disco(g,"#f8ffd8",stringi(90+p*150,59,121),19,4); } };
  },
  teleferica(a){
    let x=20, v=1, giri=0, giu=null, posati=[], persi=0, ang=0; const mom=()=>posati.reduce((s,p)=>s+(p-118),0), LIM=66*a.d;
    return { info:()=>`Carichi posati ${posati.length} di 5. Persi ${persi} di 2`, tasti:[{t:"Sgancia",ok:1,giu(){ if(!giu) giu={x,y:44+x*.2,vy:0}; }}], giu(){ this.tasti[0].giu(); },
      tick(dt){ x+=v*(48+posati.length*7)/a.d*dt; if(x>170){v=-1;} if(x<12){v=1;} ang+=(stringi(mom()/420,-.3,.3)-ang)*dt*5;
        if(giu){ giu.vy+=230*dt; giu.y+=giu.vy*dt; giu.x+=v*14*dt; const top=126+(giu.x-118)*Math.sin(ang); if(giu.x>70&&giu.x<166&&giu.y>top-8){ posati.push(giu.x); giu=null; suona("legno"); if(Math.abs(mom())>LIM*1.6) return a.perdi("Troppo peso da una parte: la piattaforma si è inclinata."); if(posati.length===5) return Math.abs(mom())<=LIM?a.vinci(Math.abs(mom())<22?3:2,"Peso ben distribuito: la piattaforma è solida."):a.perdi("Tutto su, ma pende. Bilancia i due lati."); } else if(giu.y>TERRA){ giu=null; suona("errore"); if(++persi>2) a.perdi("Troppi carichi finiti nell'erba."); } } },
      draw(g,t){ cielo(g,0,t); albero(g,8,30,TERRA,7); chioma(g,12,28,16,t); linea(g,C.panna,12,38,176,71); R(g,C.nero,x-3,38+x*.2-3,7,4); if(!giu){ linea(g,C.panna,x,40+x*.2,x,46+x*.2); assi(g,x-7,46+x*.2,14,8,4); }
        if(giu) assi(g,giu.x-7,giu.y,14,8,4);
        R(g,C.legno2,115,128,6,TERRA-128); albero(g,136,70,TERRA,6); chioma(g,140,66,15,t+2); g.save(); g.translate(118,128); g.rotate(ang); R(g,C.legno,-50,0,100,5); R(g,C.legno3,-50,0,100,1); R(g,C.giallo,-1,0,2,5); const pila={}; posati.forEach(p=>{ const k=Math.round((p-118)/14); pila[k]=(pila[k]||0)+1; assi(g,p-118-7,-8*pila[k],14,8,4); }); g.restore(); persona(g,30,182,"Giova",t); persona(g,158,184,"Vince",t); } };
  },
  tetto(a){
    let ang=4, tieni=false, fase=0, l=[], y=0, v=1, pioggia=0; const Z=[17,32];
    const passo=()=>{ y=0; v=(40+l.length*12)/a.d; };
    return { info:()=>fase===0?"Pendenza: "+Math.round(ang)+" gradi":fase===1?`Lastra ${Math.min(3,l.length+1)} di 3`:"Piove...", 
      tasti:[{t:"Alza / Ferma",ok:1,giu(){ if(fase===0) tieni=true; else if(fase===1){ const sov=y; l.push(sov); suona("legno"); if(sov<4||sov>15*Math.max(1,a.d)) return a.perdi(sov<4?"C'è una fessura tra le lastre: entra l'acqua.":"Troppo sovrapposta: le lastre non bastano a coprire il tetto."); if(l.length===3){ fase=2; } else passo(); } },
        su(){ if(fase===0&&tieni){ tieni=false; if(ang<Z[0]) return; if(ang>Z[1]+4*a.d) return a.perdi("Troppo ripido per queste lastre: scivolano giù."); fase=1; passo(); } }}],
      giu(){ this.tasti[0].giu(); }, su(){ this.tasti[0].su(); },
      tick(dt){ if(fase===0&&tieni) ang+=dt*17/a.d; if(ang>52) return a.perdi("Il tetto è diventato una parete."); if(fase===1){ y+=v*dt; if(y>26){ y=26; v=-Math.abs(v);} if(y<0){ y=0; v=Math.abs(v);} } if(fase===2){ pioggia+=dt; if(pioggia>2.6) a.vinci(l.every(s=>s>=6&&s<=12)?3:2,"L'acqua scivola via. Dentro si resta asciutti."); } },
      draw(g,t){ cielo(g,fase===2?.45:0,t); assi(g,38,104,104,54,7); R(g,C.scuro,60,120,20,38); R(g,"#ffcf6a",104,118,20,16);
        g.save(); g.translate(34,104); g.rotate(-ang*Math.PI/180); R(g,C.legno2,0,-4,124,4);
        const LL=44; let pos=0; const disegna=(p,i,c)=>{ for(let k=0;k<LL;k+=4) R(g,(k/4)%2?C.grigio:c,p+k,-7-i*2,4,3); };
        if(fase>0){ const tutte=[...l]; if(fase===1) tutte.push(y); tutte.forEach((s,i)=>{ if(i===0){ pos=-s+6; disegna(pos,0,"#b9bdb9"); } else { pos=pos+LL-s; disegna(pos,i,fase===1&&i===tutte.length-1?C.giallo:"#b9bdb9"); } }); }
        g.restore();
        if(fase===0){ g.save(); g.translate(34,104); for(let d=0;d<=50;d+=2){ const r=-d*Math.PI/180; R(g,d>=Z[0]&&d<=Z[1]?"#7ed06a":C.panna,Math.cos(r)*136,Math.sin(r)*136,3,3); } g.restore(); }
        else if(fase===1){ R(g,C.nero,38,14,104,12); R(g,C.rosso,40,16,100,8); R(g,"#7ed06a",40+100*4/26,16,100*(Math.min(26,15*Math.max(1,a.d))-4)/26,8); R(g,C.panna,38+100*y/26,12,4,16); }
        else for(let i=0;i<50;i++) R(g,C.acqua,(i*37+t*30)%W,(i*53+t*190)%TERRA,1,5); } };
  },
  stencil(a){
    const K=9,ox=14,oy=62,cel={},col=[]; let tot=0,fatti=0,p=null,ultimo=0; const cc=["#f2f0e9","#e2dfd4"];
    [..."WTH"].forEach((ch,l)=>FONT5[ch].forEach((r,j)=>[...r].forEach((b,i)=>{ if(b==="1") for(let q=0;q<9;q++){ cel[(l*18+i*3+q%3)+"_"+(j*3+Math.floor(q/3))]=0; tot++; } })));
    return { info:()=>`Coperto ${Math.min(100,Math.round(fatti/tot*100))}%. Colature ${col.length} di ${Math.round(4*a.d)}`, tasti:[{t:"Ho finito",ok:1,giu(){ fatti/tot>=.9?a.vinci(col.length===0?3:col.length<3?2:1,"Da oggi la Casetta ha un nome."):a.perdi("Mancano dei pezzi: copri almeno il 90% delle lettere."); }}],
      giu(x,y){ p=[x,y]; }, muovi(x,y){ if(p) p=[x,y]; }, su(){ p=null; },
      tick(dt){ if(!p) return; const [px,py]=p; ultimo+=dt; for(const k in cel){ const [i,j]=k.split("_").map(Number), dx=ox+i*3+1.5-px, dy=oy+j*3+1.5-py; if(dx*dx+dy*dy<110){ const prima=cel[k]; cel[k]+=dt*6; if(prima<.7&&cel[k]>=.7) fatti++; if(prima<5.5*a.d&&cel[k]>=5.5*a.d&&!col.some(c=>Math.abs(c[0]-px)<9)){ col.push([ox+i*3,oy+j*3,0]); if(col.length>Math.round(4*a.d)) return a.perdi("Troppo colore nello stesso punto: cola tutto."); } } } col.forEach(c=>c[2]=Math.min(26,c[2]+dt*22)); if(fatti===tot) a.vinci(col.length===0?3:2,"Da oggi la Casetta ha un nome."); },
      draw(g,t){ assi(g,0,0,W,H,15); R(g,"#d9c79a",6,46,168,78); R(g,"#c2ae7d",6,122,168,2); for(const k in cel){ const [i,j]=k.split("_").map(Number); R(g,cel[k]>=.7?cc[(i+j)%2]:mescola(C.legno2,"#f2f0e9",Math.min(1,cel[k])),ox+i*3,oy+j*3,3,3); }
        col.forEach(c=>R(g,C.panna,c[0],c[1],2,c[2])); if(p){ const [x,y]=p; for(let i=0;i<14;i++) R(g,C.panna,x+caso(-9,9),y+caso(-9,9),1,1); R(g,C.rosso,x+8,y+6,8,16); R(g,C.panna,x+9,y+2,5,4); } else if(fatti<tot*.1) persona(g,90,176,"Pulce",t,1.6); } };
  },
  controventi(a){
    const diag=new Set(); let sc=0,esito=0; const X=[39,73,107,141],Y=[150,110,70];
    return { info:()=>`Diagonali usate ${diag.size} di 2`, tasti:[{t:"Scuoti la torre",ok:1,giu(){ if(!sc) sc=.01; }}],
      giu(x,y){ if(sc) return; const c=Math.floor((x-39)/34),r=y>110?0:1; if(c<0||c>2||y>152||y<68) return; const k=r*3+c; suona("legno"); if(diag.has(k)) diag.delete(k); else if(diag.size<2) diag.add(k); },
      tick(dt){ if(!sc) return; sc+=dt; if(sc>2.2&&!esito){ esito=1; const ok=r=>[...diag].some(k=>Math.floor(k/3)===r); if(ok(0)&&ok(1)) a.vinci(3,"Non si muove: un triangolo per ogni piano."); else a.perdi(!ok(0)&&!ok(1)?"Senza diagonali i quadrati si schiacciano.":ok(0)?"Il piano di sopra non ha diagonali, e si è piegato.":"Il piano di sotto non ha diagonali, e si è piegato."); } },
      draw(g,t){ cielo(g,.15,t); albero(g,6,20,TERRA,9); albero(g,164,12,TERRA,9); chioma(g,12,20,20,t); chioma(g,168,14,20,t+1);
        const ok=r=>[...diag].some(k=>Math.floor(k/3)===r), on=sc?Math.sin(sc*16)*Math.min(1,sc):0, cr=sc>1.4?Math.min(1,(sc-1.4)*2):0, s1=ok(0)?on*.6:on*7+cr*20, s2=s1+(ok(1)?on*.6:on*7+cr*20), S=[0,s1,s2];
        for(let r=0;r<2;r++) for(let c=0;c<3;c++) if(diag.has(r*3+c)) linea(g,C.giallo,X[c]+S[r],Y[r],X[c+1]+S[r+1],Y[r+1],4);
        for(let r=0;r<2;r++) X.forEach(x=>linea(g,C.legno,x+S[r],Y[r],x+S[r+1],Y[r+1],4)); [1,2].forEach(r=>linea(g,C.legno3,X[0]-4+S[r],Y[r],X[3]+4+S[r],Y[r],5)); R(g,C.legno2,33,150,114,5);
        if(!sc) for(let r=0;r<2;r++) for(let c=0;c<3;c++) if(!diag.has(r*3+c)){ R(g,"#ffffff",X[c]+15,Y[r]-23,5,1); R(g,"#ffffff",X[c]+17,Y[r]-25,1,5); } persona(g,86+s2,68,"Nicj",t); } };
  },
  telaio(a){
    const P=["La base","Le ruote","I pali","Il tetto","Il bancone","Il logo"]; let n=0,tempo=26*a.d,err=0,tasti=[];
    const scelte=()=>{ const altri=mischia(P.filter((_,i)=>i>n)).slice(0,2); tasti.splice(0,3,...mischia([P[n],...altri]).map(t=>({t,giu(){ suona(t===P[n]?"martello":"errore"); if(t===P[n]){ n++; if(n===6) return a.vinci(err===0?3:err<3?2:1,"Pronta per il carnevale."); scelte(); } else { err++; tempo-=4; avviso=1.4; } }}))); };
    let avviso=0; scelte();
    return { get tasti(){ return tasti; }, info:()=>avviso>0?"Non sta su: manca qualcosa sotto. Meno 4 secondi":`Al carnevale mancano ${Math.max(0,Math.ceil(tempo))} secondi`,
      tick(dt){ avviso-=dt; tempo-=dt; if(tempo<=0) a.perdi("Il carnevale è iniziato e la Casetta è ancora a metà."); },
      draw(g,t){ R(g,"#b86a4a",0,0,W,120); for(let y=0;y<120;y+=6) for(let x=(y/6)%2*6;x<W;x+=12) R(g,"#a55b3e",x,y,1,6),R(g,"#a55b3e",x,y,12,1); R(g,"#5a5d5c",0,120,W,70); R(g,"#6d706f",0,120,W,3); R(g,C.scuro,112,40,56,80); R(g,"#3a2c22",116,44,48,76);
        g.save(); g.translate(30,168); g.scale(2,2); alcolica(g,2,0,1,n); g.restore(); persona(g,134,150,"Berga",t,1.6); persona(g,160,154,"Vale",t,1.6); for(let i=0;i<26;i++) R(g,[C.giallo,C.rosso,C.teal,C.viola][i%4],(i*31+t*9)%W,(i*23+t*22)%H,2,2); } };
  },
  camion(a){
    let th=.05,w=0,d=0,forza=0,curva=0,prox=0; const LUN=18; let mira=0;
    return { info:()=>`Strada fatta ${Math.min(100,Math.round(d/LUN*100))}%`, tasti:[{t:"Spingi a sinistra",giu:()=>forza=-1,su:()=>forza=0},{t:"Spingi a destra",giu:()=>forza=1,su:()=>forza=0}],
      giu(x){ forza=x<90?-1:1; }, su(){ forza=0; },
      tick(dt){ d+=dt; if(d>prox){ prox=d+caso(1.6,2.8); mira=caso(-1,1); } curva+=(mira-curva)*dt*1.5; w+=(th*2.1+curva*.75/a.d+forza*2.6)*dt; w*=1-dt*.7; th+=w*dt; if(Math.abs(th)>.62) return a.perdi("Ribaltata in curva. Meglio colpi più piccoli."); if(d>=LUN) a.vinci(Math.abs(th)<.15?3:2,"Arrivata in piazza tutta intera."); },
      draw(g,t){ cielo(g,.1,t); R(g,"#55585a",0,TERRA-4,W,40); for(let i=-1;i<6;i++) R(g,C.panna,i*40-(t*70)%40,TERRA+16,20,2); for(let i=0;i<4;i++){ const x=((i*60-t*26)%240+240)%240-30; albero(g,x,104,TERRA-4,4); chioma(g,x+2,100,11,0); }
        g.save(); g.translate(76,138); g.rotate(th); g.scale(1.6,1.6); alcolica(g,-18,1,2,6); g.restore();
        R(g,"#3a5f9a",36,138,84,9); R(g,"#3a5f9a",120,118,34,29); R(g,"#cfe6ea",136,122,14,11); R(g,"#2c4a79",36,146,118,3); [52,68,138].forEach(x=>{ disco(g,C.nero,x,152,7); disco(g,C.grigio,x,152,3); });
        R(g,C.nero,58,8,64,12); R(g,C.panna,60,10,60,8); R(g,"#7ed06a",80,10,20,8); R(g,C.rosso,stringi(89+th*46,60,117),8,3,12); } };
  },
  cantiere(a){
    let fase=0,x=20,v=1,asse=0,err=0,posate=new Set(),tempo=24*a.d,trav=[],chiodi=new Set(),botta=0,scossa=0; const nuova=()=>{ const s=intero(0,10); trav=[26+s,72+intero(-8,8),112+intero(-6,10),148-intero(0,8)]; chiodi=new Set(); }; nuova();
    const cella=(x,y)=>{ const r=Math.floor((150-y)/26),c=Math.floor((x-30)/30); return r>=0&&r<4&&c>=0&&c<4?r*4+c:-1; };
    return { info:()=>fase===0?`Asse ${asse+1} di 3. Colpi a vuoto ${err} di 5`:`Tegole ${posate.size} di 16. Piove tra ${Math.max(0,Math.ceil(tempo))} secondi`,
      get tasti(){ return fase===0?[this.k]:[]; }, k:{t:"Batti il chiodo",ok:1,giu(){ botta=.15; const i=trav.findIndex((q,j)=>Math.abs(q-x)<5.5*a.d&&!chiodi.has(j)); suona(i<0?"errore":"martello"); if(i<0){ if(++err>5) return a.perdi("Troppi chiodi nel vuoto: l'asse non tiene."); return; } chiodi.add(i); if(chiodi.size===4){ asse++; if(asse===3) fase=1; else nuova(); } }},
      giu(px,py){ if(fase===0) return this.k.giu(); const k=cella(px,py); if(k<0||posate.has(k)) return; if(k>=4&&!posate.has(k-4)){ scossa=.3; tempo-=2; suona("errore"); return; } posate.add(k); suona("legno"); if(posate.size===16) a.vinci(err===0?3:err<4?2:1,"Casetta nuova da capo. Ora è anche dritta."); },
      tick(dt){ botta-=dt; scossa-=dt; if(fase===0){ x+=v*(58+asse*16)/a.d*dt; if(x>166) v=-1; if(x<14) v=1; } else { tempo-=dt; if(tempo<=0) a.perdi("È arrivata la pioggia e il tetto è ancora aperto."); } },
      draw(g,t){ cielo(g,0,t); if(fase===0){ trav.forEach(q=>{ R(g,C.legno2,q-4,90,8,74); R(g,C.legno,q-4,90,2,74); }); for(let i=0;i<asse;i++) assi(g,6,144-i*18,168,15,42); const y=144-asse*18; R(g,C.legno3,6,y,168,15); R(g,C.legno,6,y+13,168,2); chiodi.forEach(j=>R(g,C.nero,trav[j]-1,y+5,3,3)); const b=botta>0?10:0; R(g,C.legno2,x+2,y-32+b,3,24); R(g,C.nero,x-5,y-34+b,12,8); R(g,C.giallo,x,y-20+b,1,18-b); }
        else { const sx=scossa>0?Math.sin(t*60)*2:0; R(g,C.legno2,26+sx,42,128,112); for(let r=0;r<4;r++) for(let c=0;c<4;c++){ const X=30+c*30+sx,Y=150-(r+1)*26; if(posate.has(r*4+c)){ R(g,C.tegola,X,Y-3,29,28); R(g,C.tegola2,X,Y+22,29,3); R(g,"#ea8a5a",X+4,Y-2,4,24); R(g,C.tegola2,X+14,Y-3,2,25); } else { R(g,C.legno,X+1,Y+2,28,2); R(g,C.legno,X+1,Y+14,28,2); } } R(g,C.giallo,20,124,4,26); } } };
  },
  stufa(a){
    let x=26,trova=true,fase=0,temp=48,tenuto=0,drag=false,sporta=0; const M=30/Math.max(1,a.d*.9);
    const dist=()=>Math.min(x-15-12,168-x-15), trave=()=>Math.abs(x-104);
    return { info:()=>fase===0?(dist()<M?"Troppo vicina alla parete":trave()<16?"La canna fumaria tocca la trave":"Qui c'è spazio da tutti i lati"):`Fuoco vivo da ${Math.floor(tenuto)} secondi su 12`,
      get tasti(){ return [fase===0?{t:"Fissa la stufa",ok:1,giu(){ if(dist()<M) return a.perdi("Troppo vicina al legno: la parete si scalda e può prendere fuoco."); if(trave()<16) return a.perdi("La canna fumaria passa attaccata alla trave: pericoloso."); fase=1; }}:{t:"Aggiungi legna",ok:1,giu(){ temp+=15; sporta=.25; suona("legno"); }}]; },
      giu(px){ if(fase===0){ drag=true; x=stringi(px,27,153); } }, muovi(px){ if(drag&&fase===0) x=stringi(px,27,153); }, su(){ drag=false; },
      tick(dt){ sporta-=dt; if(fase){ temp-=dt*(9+tenuto*.5)/a.d; if(temp>38&&temp<76) tenuto+=dt; if(temp<=8) return a.perdi("Il fuoco si è spento."); if(temp>=100) return a.perdi("Troppa legna insieme: scotta tutto."); if(tenuto>=12) a.vinci(3,"Caldo giusto. Ora ci si sta anche a gennaio."); } },
      draw(g,t){ R(g,"#4a3224",0,0,W,H); assi(g,0,0,12,160,4); assi(g,168,0,12,160,4); assi(g,12,30,156,130,13,"#6e4b34","#5a3c29"); R(g,C.legno2,0,22,W,9); R(g,C.legno3,97,14,14,24); R(g,C.legno2,109,14,2,24); assi(g,0,160,W,30,20); R(g,"#24405a",30,56,30,26); R(g,C.legno3,28,54,34,2); R(g,C.legno3,44,54,2,28);
        R(g,"#77746c",x-22,156,44,5); R(g,C.nero,x-3,0,7,126); R(g,"#2f2f33",x-3,0,2,126); R(g,"#1d1d20",x-15,124,30,32); R(g,"#38383d",x-15,124,30,3); R(g,C.nero,x-12,156,4,3); R(g,C.nero,x+8,156,4,3); R(g,"#0a0a0b",x-10,132,20,16);
        if(fase){ const k=temp/100; for(let i=0;i<9;i++){ const h=3+k*11*Math.abs(Math.sin(t*7+i*1.7)); R(g,i%3?"#ff8a2a":"#ffe066",x-9+i*2,148-h,2,h);} g.globalAlpha=k*.22; disco(g,"#ffb050",x,140,44); g.globalAlpha=1; R(g,C.nero,150,44,12,84); R(g,"#4a7fb0",152,46,8,80); R(g,"#7ed06a",152,126-61,8,31); R(g,C.rosso,152,46,8,19); R(g,C.panna,148,126-stringi(temp,0,100)*.8,16,3); }
        else { const ok=dist()>=M; [[12,x-15],[x+15,168]].forEach(([p,q])=>{ const c=(q-p)>=M?"#7ed06a":C.rosso; linea(g,c,p,142,q,142,2); }); if(trave()<16) R(g,C.rosso,95,12,18,2); } persona(g,30,186,"Pulce",t); } };
  },
  tubi(a){
    const N=5,S=30,ox=15,oy=22,cel=[]; for(let i=0;i<25;i++) cel.push({c:Math.random()<.5?[0,1]:[0,2],r:intero(0,3),v:false});
    let r=intero(0,1); const ini=r, set=(rr,cc,x)=>cel[rr*N+cc]={c:x,r:0,v:true}; let fin;   // direzioni 0 su 1 destra 2 giù 3 sinistra
    for(let c=0;c<N;c++){ const q=stringi(r+intero(-2,2),0,N-1), d=q>r?2:0; if(q===r) set(r,c,[3,1]); else { set(r,c,[3,d]); for(let k=r+(q>r?1:-1);k!==q;k+=q>r?1:-1) set(k,c,[0,2]); set(q,c,[(d+2)%4,1]); r=q; } } fin=r;
    cel.forEach(z=>{ if(z.v) z.r=intero(1,3); }); let bag=new Set(),fine=0,mosse=0;
    const ap=z=>z.c.map(d=>(d+z.r)%4), flusso=()=>{ bag=new Set(); let R0=ini,C0=0,da=3; for(let k=0;k<30;k++){ if(R0<0||C0<0||R0>4||C0>4) return R0===fin&&C0===5; const o=ap(cel[R0*N+C0]); if(!o.includes(da)) return false; bag.add(R0*N+C0); const u=o.find(d=>d!==da); if(u===0)R0--; if(u===2)R0++; if(u===1)C0++; if(u===3)C0--; da=(u+2)%4; } return false; }; if(flusso()){ cel[ini*N].r++; flusso(); }
    return { info:()=>fine?"Acqua aperta!":`Pezzi bagnati ${bag.size}. Giri fatti ${mosse}`, tasti:[],
      giu(x,y){ if(fine) return; const c=Math.floor((x-ox)/S),q=Math.floor((y-oy)/S); if(c<0||q<0||c>4||q>4) return; cel[q*N+c].r=(cel[q*N+c].r+1)%4; mosse++; suona("tasto"); if(flusso()){ fine=.01; suona("goccia"); } },
      tick(dt){ if(fine){ fine+=dt; if(fine>1.3) a.vinci(mosse<22*a.d?3:2,"Nessuna perdita: l'acqua arriva alla Casetta."); } },
      draw(g,t){ R(g,"#5b4030",0,0,W,H); R(g,C.prato,0,0,W,12); for(let i=0;i<70;i++) R(g,i%3?"#4d3527":"#7a5a44",(i*41)%W,14+(i*29)%172,3,2); R(g,C.grigio,0,oy+ini*S+11,ox,8); R(g,C.acqua,0,oy+ini*S+13,ox,4); R(g,fine?C.acqua:C.grigio,ox+150,oy+fin*S+11,20,8); R(g,C.legno,170,oy+fin*S+2,10,26);
        cel.forEach((z,i)=>{ const x=ox+i%N*S,y=oy+Math.floor(i/N)*S,b=bag.has(i),c=b?C.acqua:"#a9aca8"; R(g,"#432e22",x+1,y+1,S-2,S-2); ap(z).forEach(d=>{ const q=[[11,0,8,16],[14,11,16,8],[11,14,8,16],[0,11,16,8]][d]; R(g,C.nero,x+q[0]-(d%2?0:1),y+q[1]-(d%2?1:0),q[2]+(d%2?0:2),q[3]+(d%2?2:0)); }); ap(z).forEach(d=>{ const q=[[11,0,8,16],[14,11,16,8],[11,14,8,16],[0,11,16,8]][d]; R(g,c,x+q[0],y+q[1],q[2],q[3]); }); R(g,b?"#9fdcf6":"#d3d6d1",x+13,y+13,3,3); }); persona(g,24,188,"Zambo",t); } };
  },
  colori(a){
    const cs=[C.viola,C.giallo,C.teal,C.rosso], seq=[]; let i=0,mostra=0,acc=-1,luce=0,fase="mostra",sbagli=0; const ROUND=a.d>1?5:6, avanti=()=>{ seq.push(intero(0,3)); i=0; mostra=-.6; fase="mostra"; }; seq.push(intero(0,3),intero(0,3)); avanti();
    const Q=[[12,60],[92,60],[12,112],[92,112]];
    return { info:()=>fase==="mostra"?"Guarda Jack":`Tocca a te: ${i} di ${seq.length}`, tasti:[],
      giu(x,y){ if(fase!=="tocca") return; const k=Q.findIndex(q=>x>=q[0]&&x<q[0]+76&&y>=q[1]&&y<q[1]+48); if(k<0) return; acc=k; luce=.22; suona(k===seq[i]?"nota"+k:"errore"); if(k!==seq[i]){ if(++sbagli>2) return a.perdi("Jack scuote la testa. Si ricomincia dalla prima mano."); i=0; mostra=-.8; fase="mostra"; return; } if(++i===seq.length){ if(seq.length>=ROUND) return a.vinci(sbagli===0?3:2,"Jack approva. I banconi non sono mai stati così belli."); avanti(); } },
      tick(dt){ luce-=dt; if(luce<=0) acc=-1; if(fase==="mostra"){ const prima=Math.floor(mostra/.55); mostra+=dt; const ora=Math.floor(mostra/.55); if(ora!==prima&&ora>=0&&ora<seq.length){ acc=seq[ora]; luce=.38; suona("nota"+acc); } if(ora>=seq.length){ fase="tocca"; } } },
      draw(g,t){ assi(g,0,0,W,H,18); R(g,C.legno2,6,54,168,112); Q.forEach(([x,y],k)=>{ const on=acc===k; R(g,on?mescola(cs[k],"#ffffff",.55):mescola(cs[k],C.scuro,.18),x,y,76,48); g.save(); g.beginPath(); g.rect(x,y,76,48); g.clip(); for(let q=0;q<4;q++){ disco(g,on?"#ffffff":cs[k],x+12+q*19,y+26+Math.sin(q*2+k)*7,8); disco(g,mescola(cs[k],C.scuro,on?0:.35),x+12+q*19,y+27+Math.sin(q*2+k)*7,4);} g.restore(); }); persona(g,90,46,"Jack",t,1.8); for(let i2=0;i2<9;i2++) R(g,C.foglia3,8+i2*20,46,9,7); } };
  },
  permessi(a){
    const X=[45,90,135]; let c=1,x=90,presi=0,vite=3,cose=[],prox=.4,dist=0,arco=0,urto=0;
    const sp=k=>{ c=stringi(c+k,0,2); };
    return { info:()=>arco?"Ecco l'arco!":`Permessi ${presi} di 5. Urti ${3-vite} di 3`, tasti:[{t:"Sinistra",giu:()=>sp(-1)},{t:"Destra",giu:()=>sp(1)}], giu(px){ sp(px<x?-1:1); },
      tick(dt){ urto-=dt; x+=(X[c]-x)*Math.min(1,dt*12); if(arco){ arco+=dt; if(arco>1.8) a.vinci(vite,"Permessi in regola: la Casetta Alcolica è di nuovo in piazza."); return; } dist+=dt; prox-=dt; if(prox<=0){ prox=caso(.62,.95)*Math.min(1.2,a.d); const p=intero(0,2); cose.push({c:p,y:-12,k:"b"}); if(Math.random()<.6){ const q=(p+intero(1,2))%3; cose.push({c:q,y:-12,k:"p"}); } }
        const v=(66+dist*1.8)/a.d; for(const o of cose){ o.y+=v*dt; if(!o.f&&o.y>132&&o.y<166&&Math.abs(X[o.c]-x)<20){ o.f=1; suona(o.k==="p"?"preso":"errore"); if(o.k==="p"){ if(++presi===5){ arco=.01; cose=[]; return; } } else { urto=.4; if(--vite<=0) return a.perdi("Troppe transenne: il furgone si ferma."); } } } cose=cose.filter(o=>o.y<200&&!o.f); },
      draw(g,t){ R(g,"#b9a98c",0,0,W,H); for(let y=-1;y<13;y++) for(let q=0;q<9;q++) R(g,"#a89878",18+q*18+(y%2)*8,(y*16+(arco?0:t*60))%208-8,12,1); R(g,"#c67a55",0,0,18,H); R(g,"#c67a55",162,0,18,H); for(let y=0;y<5;y++) [4,167].forEach(q=>{ const yy=(y*44+(arco?0:t*60))%220-20; R(g,"#f0d9a0",q,yy,9,16); R(g,"#6e8a6a",q-2,yy,2,16); R(g,"#6e8a6a",q+9,yy,2,16); });
        if(arco){ const y=Math.min(60,arco*60)-20; R(g,"#a85f40",18,y-40,144,34); R(g,"#a85f40",18,y,34,70); R(g,"#a85f40",128,y,34,70); disco(g,"#d8c9a6",90,y+30,38); R(g,"#b9a98c",52,y+30,76,40); disco(g,"#b9a98c",90,y+31,33); }
        cose.forEach(o=>{ const q=X[o.c]; if(o.k==="p"){ R(g,C.nero,q-9,o.y-1,18,22); R(g,C.panna,q-8,o.y,16,20); for(let i=0;i<4;i++) R(g,C.grigio,q-6,o.y+3+i*3,12-i%2*4,1); disco(g,C.rosso,q+4,o.y+16,3); } else { R(g,C.nero,q-16,o.y+2,32,10); for(let i=0;i<5;i++) R(g,i%2?C.panna:C.rosso,q-15+i*6,o.y+3,6,8); R(g,C.nero,q-13,o.y+12,2,6); R(g,C.nero,q+11,o.y+12,2,6); } });
        const sh=urto>0?Math.sin(t*70)*2:0, yy=arco>1?172-(arco-1)*90:172; alcolica(g,x-19+sh,yy,3); for(let i=0;i<20;i++) R(g,[C.giallo,C.rosso,C.teal,C.viola][i%4],(i*37+t*12)%W,(i*29+t*50)%H,2,2); } };
  },
};
