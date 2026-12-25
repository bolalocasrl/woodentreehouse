// I giochi secondari: servono per procurarsi il materiale e per le missioni degli amici.
// Ogni gioco riceve a = { vinci(stelle, frase), perdi(frase), d (aiuto, >1 più facile), l (livello 1-4), v (variante) }
const CIFRE=["75557","26227","71747","71717","55711","74717","74757","71122","75757","75717"];
function numero(g,n,x,y,c,k=1){ for(const ch of String(n)){ [...CIFRE[+ch]].forEach((r,j)=>{ for(let i=0;i<3;i++) if(+r&(4>>i)) R(g,c,x+i*k,y+j*k,k,k); }); x+=4*k; } }
// icone 8x8: a legno, b ferro, c rosso, d giallo, e verde, f panna, g azzurro, h scuro
const TINTE={a:C.legno,b:"#a9aca8",c:C.rosso,d:C.giallo,e:C.foglia3,f:C.panna,g:C.acqua,h:"#3a2c22"};
const ICONE={
  martello:["bbbbbb..","bbbbbbb.","bbbbbb..","..aa....","..aa....","..aa....","..aa....","..aa...."], sega:["......cc","bbbbbccc","bbbbbc.c","bbbbbccc",".b.b.b..","........","........","........"],
  pennello:["......bb",".....bbb","....abb.","...aa...","..aa....",".cc.....","ccc.....","cc......"], metro:[".dddddd.","dddddddd","ddhhhhdd","ddhffhdd","ddhhhhdd","dddddddd",".ddddddf",".......f"],
  chiodo:[".bbbbbb.","...bb...","...bb...","...bb...","...bb...","...bb...","...bb...","....b..."], secchio:["..hhhh..",".h....h.","bbbbbbbb",".bbbbbb.",".bbbbbb.",".bbbbbb.","..bbbb..","..bbbb.."],
  casco:["........","..dddd..",".dddddd.",".ddffdd.","dddddddd","dddddddd","........","........"], chiave:["bb....bb","bb....bb","bbbbbbbb",".bbbbbb.","...bb...","...bb...","...bb...","...bb..."],
  guanto:[".c.c.c..",".c.c.c.c","cccccc.c","cccccccc",".ccccccc",".cccccc.","..ffff..","..ffff.."], lampadina:["..dddd..",".dddddd.",".ddffdd.",".dddddd.","..dddd..","..bbbb..","..bbbb..","...bb..."],
  panino:["........",".aaaaaa.","aaaaaaaa","eeeeeeee","cccccccc","aaaaaaaa",".aaaaaa.","........"], mela:["....h...","...he...",".cccccc.","cccccccc","cfcccccc","cccccccc",".cccccc.","..cc.cc."],
  torta:["...cc...","...cc...",".ffffff.",".ffffff.","aaaaaaaa","affffffa","aaaaaaaa","aaaaaaaa"], pizza:["aaaaaaaa",".dddddd.",".dcddcd.","..dddd..","..ddcd..","...dd...","...dd...","........"], acqua:["...gg...","...ff...","..gggg..","..gffg..","..gggg..","..gggg..","..gggg..","..gggg.."] };
function icona(g,n,x,y,k=2){ ICONE[n].forEach((r,j)=>[...r].forEach((c,i)=>c!=="."&&R(g,TINTE[c],x+i*k,y+j*k,k,k))); }
const quota=(v,buono,medio)=>v<=buono?3:v<=medio?2:1;

const LAVORI = {
  taglio(a){
    const N=6+a.l, off=a.l>=3?10:0, passo=a.l===1?10:a.l===2?5:1; let x=90,n=0,err=0,netti=0,pausa=0,ultimo="",bers=0; const nuovo=()=>{ let v; do v=Math.round(caso(30,180)/passo)*passo; while(Math.abs(v-bers)<20); bers=v; }; nuovo();
    const cm=()=>Math.round((x-10)/.8);
    return { info:()=>pausa>0?ultimo:`Serve un'asse da ${bers} cm. ${n} pronte su ${N}, sprecate ${err} di 3`, get bers(){ return bers; },
      tasti:[{t:"Un filo a sinistra",giu(){ x=stringi(x-.8,10,170); }},{t:"Un filo a destra",giu(){ x=stringi(x+.8,10,170); }},{t:"Taglia",ok:1,giu(){ if(pausa>0) return; const s=Math.abs(cm()-bers); pausa=1.3; suona(s<=Math.round(4*a.d)?"sega":"errore");
        if(s<=Math.round(4*a.d)){ n++; if(s<=1) netti++; ultimo=s<=1?"Taglio perfetto.":`Va bene: ${cm()} cm, si aggiusta.`; } else { err++; ultimo=`Era ${cm()} cm. Asse sprecata.`; } }}],
      giu(px){ if(pausa<=0) x=stringi(px,10,170); }, muovi(px){ if(pausa<=0&&this.premuto) x=stringi(px,10,170); },
      tick(dt){ if(pausa>0){ pausa-=dt; if(pausa<=0){ if(err>3) return a.perdi("Troppe assi sprecate. Misura due volte, taglia una."); if(n>=N) return a.vinci(err===0&&netti>=N/2?3:err<2?2:1,"Tutte della misura giusta."); nuovo(); } } },
      draw(g,t){ R(g,"#6e4b34",0,0,W,H); assi(g,0,0,W,40,14,"#5a3c29","#4a3022"); R(g,C.legno2,0,128,W,62); R(g,C.legno,0,128,W,4); const sep=pausa>0&&pausa<1?(1-pausa)*14:0;
        R(g,C.legno3,10,84,x-10,34); R(g,C.legno,10,112,x-10,6); R(g,C.legno3,x+sep,84+sep*.5,170-x,34); R(g,C.legno,x+sep,112+sep*.5,170-x,6);
        R(g,C.giallo,6,66,168,16); for(let c=0;c<=200;c+=10){ const X=10+c*.8, gr=(c+off)%50===0; R(g,C.nero,X,gr?74:78,1,gr?8:4); if(gr&&c+off>0&&c<196) numero(g,c+off,X-(c+off>=100?5:3),67,C.nero); }
        R(g,C.rosso,x,60,1,60); if(pausa>1){ const s=Math.sin(t*50)*10; g.save(); g.translate(x-14+s,88); icona(g,"sega",0,-8,4); g.restore(); } else icona(g,"sega",x-4,40,2);
        if(off){ R(g,C.rosso,4,64,5,20); } persona(g,24,186,"Giova",t,1.4); } };
  },
  strada(a){
    const furg=a.v==="furgone", V=66+a.l*7, cose=[]; let q=1.6; const FINE=32+a.l*4; while(q<FINE-2){ const o=Math.random()<.55; cose.push({t:q,k:o?"buca":"asse",su:!o&&Math.random()<.5}); q+=caso(1,1.75)*Math.min(1.2,a.d); }
    const tot=cose.filter(c=>c.k==="asse").length, serve=Math.max(3,Math.ceil(tot*.55)); let s=0,y=0,vy=0,presi=0,urti=0,scossa=0;
    return { info:()=>`Raccolte ${presi}, ne servono ${serve}. Cadute ${urti} di 3`, tasti:[{t:"Salta",ok:1,giu(){ if(y===0){ vy=158; suona("salto"); } }}], giu(){ this.tasti[0].giu(); },
      tick(dt){ s+=dt; scossa-=dt; if(vy||y){ y+=vy*dt; vy-=430*dt; if(y<=0){ y=0; vy=0; } } for(const c of cose){ if(c.f) continue; const X=46+(c.t-s)*V; if(c.k==="buca"){ if(X<56&&X>38&&y<5){ c.f=1; scossa=.5; suona("errore"); if(++urti>3) return a.perdi("Troppe buche: il carico è tutto per strada."); } } else if(X<58&&X>30&&(c.su?y>14:y<16)){ c.f=1; c.via=1; presi++; suona("preso"); } }
        if(s>=FINE) presi>=serve?a.vinci(urti===0&&presi>=tot*.8?3:urti<2?2:1,"Arrivati, e col carico quasi intero."):a.perdi("Ne hai lasciate troppe per strada."); },
      draw(g,t){ cielo(g,0,t); for(let i=0;i<5;i++){ const X=((i*52-s*24)%260+260)%260-30; albero(g,X,96,TERRA-6,4); chioma(g,X+2,92,12,0); } R(g,"#8d7a5c",0,TERRA-8,W,24); for(let i=0;i<8;i++) R(g,"#76654b",((i*27-s*V)%216+216)%216-18,TERRA+4+i%3*3,9,2);
        for(const c of cose){ if(c.via) continue; const X=46+(c.t-s)*V; if(X<-20||X>200) continue; if(c.k==="buca"){ R(g,"#4a3a28",X-8,TERRA-7,17,5); R(g,C.acqua,X-6,TERRA-6,13,2); } else assi(g,X-7,c.su?112:TERRA-15,14,6,4); }
        const Y=TERRA-8-y+(scossa>0?Math.sin(t*60)*2:0); if(furg){ R(g,"#d8d4c6",30,Y-28,26,22); R(g,"#4f7fae",56,Y-20,12,14); R(g,"#cfe6ea",58,Y-18,7,6); for(const X of [38,60]) disco(g,C.nero,X,Y-3,5); for(let i=0;i<Math.min(6,presi);i++) R(g,C.legno3,32,Y-31-i*2,22,1); }
        else { for(const X of [36,56]){ disco(g,C.nero,X,Y-5,6); disco(g,C.grigio,X,Y-5,4); disco(g,C.nero,X,Y-5,1); } linea(g,C.rosso,36,Y-5,46,Y-14,2); linea(g,C.rosso,46,Y-14,56,Y-5,2); linea(g,C.rosso,54,Y-17,56,Y-5,2); persona(g,45,Y-9,"Bico",t); for(let i=0;i<Math.min(7,presi);i++) R(g,C.legno3,30,Y-31-i*2,28,1); }
        R(g,C.nero,20,8,140,5); R(g,C.giallo,21,9,138*Math.min(1,s/FINE),3); } };
  },
  cerca(a){
    const N=6+a.l*2, pz=[]; while(pz.length<N){ const p=[caso(14,166),caso(46,176)]; if(pz.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>19)) pz.push(p); } let m=[90,110],tempo=(58+a.l*9)*a.d,sopra=0,bip=0,trovati=[]; const T0=tempo;
    const vic=()=>pz.reduce((b,p)=>{ const d=Math.hypot(p[0]-m[0],p[1]-m[1]); return d<b.d?{d,p}:b; },{d:999});
    return { info:()=>{ const d=vic().d; return `Trovati ${trovati.length} di ${N}. ${d<10?"Ci sei, resta fermo":d<26?"Fuochissimo":d<45?"Fuoco":d<70?"Acqua":"Ghiaccio"}. ${Math.ceil(tempo)} secondi`; }, tasti:[],
      giu(x,y){ m=[stringi(x,8,172),stringi(y,40,182)]; }, muovi(x,y){ if(this.premuto) m=[stringi(x,8,172),stringi(y,40,182)]; },
      tick(dt){ tempo-=dt; const v=vic(); bip-=dt; if(this.premuto&&v.d<70&&bip<=0){ bip=.1+v.d*.009; suona("bip"); } if(v.d<10){ sopra+=dt; if(sopra>.5){ trovati.push(v.p); suona("preso"); pz.splice(pz.indexOf(v.p),1); sopra=0; if(!pz.length) return a.vinci(tempo>T0*.4?3:tempo>T0*.15?2:1,"Trovati tutti. Nessuno ci camminerà sopra scalzo."); } } else sopra=0; if(tempo<=0) a.perdi("Si è fatto buio e ne mancano ancora."); },
      draw(g,t){ cielo(g,.35,t); R(g,C.prato2,0,36,W,H-36); for(let i=0;i<150;i++) R(g,i%3?C.prato:"#3d6637",(i*37)%W,38+(i*53)%150,1,3+i%3); trovati.forEach(p=>icona(g,"chiodo",p[0]-4,p[1]-4,1)); const d=vic().d, k=stringi(1-d/75,0,1), r=6+((t*(1+k*5))%1)*16; g.globalAlpha=.25+k*.6; for(let i=0;i<24;i++) R(g,k>.65?C.rosso:C.giallo,m[0]+Math.cos(i*.262)*r,m[1]+Math.sin(i*.262)*r,2,2); g.globalAlpha=1;
        R(g,C.rosso,m[0]-7,m[1]-8,5,10); R(g,C.rosso,m[0]+2,m[1]-8,5,10); R(g,C.rosso,m[0]-7,m[1]-10,14,5); R(g,C.panna,m[0]-7,m[1]+1,5,3); R(g,C.panna,m[0]+2,m[1]+1,5,3); R(g,C.nero,20,8,140,8); R(g,k>.65?C.rosso:C.giallo,21,9,138*k,6); } };
  },
  lancio(a){
    const N=4+a.l; let car=0,tieni=false,verso=1,o=null,fatti=0,err=0,b=0,fase=0,vento=0,msg=0; const nuovo=()=>{ b=caso(84,154); vento=a.l>=3?intero(-2,2)*7:0; }; nuovo(); const bx=()=>b+(a.l>=2?Math.sin(fase*1.1)*(5+a.l*2):0), LAR=10*Math.min(1.5,a.d)+1;
    return { info:()=>`Centri ${fatti} di ${N}. Fuori ${err} di 5${vento?". Vento verso "+(vento>0?"destra":"sinistra"):""}`, vola:()=>o, mira:()=>({bx:bx(),vento}),
      tasti:[{t:"Tieni premuto, poi lascia",ok:1,giu(){ if(!o){ tieni=true; car=0; verso=1; } },su(){ if(tieni){ tieni=false; o={x:26,y:134,vx:40+car*78,vy:-150}; suona("lancio"); } }}], giu(){ this.tasti[0].giu(); }, su(){ this.tasti[0].su(); },
      tick(dt){ if(!o) fase+=dt; msg-=dt; if(tieni){ car+=verso*dt*.8; if(car>1){ car=1; verso=-1; } if(car<0){ car=0; verso=1; } } if(o){ o.x+=(o.vx+vento)*dt; o.y+=o.vy*dt; o.vy+=240*dt; if(o.vy>0&&o.y>=134){ const ok=Math.abs(o.x-bx())<LAR; o=null; suona(ok?"preso":"errore"); if(ok){ fatti++; msg=.6; if(fatti>=N) return a.vinci(quota(err,1,3),"Tutto nel secchio."); nuovo(); } else if(++err>5) return a.perdi("Più roba nell'erba che nel secchio."); } } },
      draw(g,t){ cielo(g,.1,t); albero(g,160,30,TERRA,7); chioma(g,164,28,20,t); persona(g,18,TERRA,"Nicj",t,1.2); const X=bx(); icona(g,"secchio",X-10,TERRA-24,2.5); if(msg>0) for(let i=0;i<8;i++) R(g,C.giallo,X+Math.cos(i*.8)*(20-msg*20),TERRA-26+Math.sin(i*.8)*(20-msg*20),2,2);
        if(o) icona(g,a.v||"chiodo",o.x-4,o.y-4,1); R(g,C.nero,8,86,9,46); const h=42*car; R(g,car>.8?C.rosso:C.giallo,10,130-h,5,h); if(vento){ linea(g,C.legno2,90,70,90,40,2); for(let i=0;i<Math.abs(vento);i+=2) R(g,C.rosso,90+Math.sign(vento)*i-(vento<0?2:0),40+Math.sin(t*8+i*.4)*1.5,3,8); } } };
  },
  incastri(a){
    const [NC,NR]=[[5,4],[5,5],[6,5],[6,5]][a.l-1], S=17, OX=Math.round(90-NC*S/2), OY=6, PAL=[C.legno3,C.rosso,C.teal,C.giallo,C.viola,C.acqua,C.foglia3,"#e88a3a","#d987a4","#b9bdb9"]; let pezzi;
    const norma=c=>{ const x=Math.min(...c.map(p=>p[0])),y=Math.min(...c.map(p=>p[1])); return c.map(p=>[p[0]-x,p[1]-y]); }, gira=c=>norma(c.map(([x,y])=>[-y,x]));
    for(let prova=0;prova<400;prova++){ const m=Array(NC*NR).fill(-1); pezzi=[]; let ok=true; while(m.includes(-1)&&ok){ const via=m.indexOf(-1), c=[via], q=intero(3,5); m[via]=pezzi.length; while(c.length<q){ const v=mischia(c.flatMap(i=>[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>{ const x=i%NC+dx,y=Math.floor(i/NC)+dy; return x>=0&&y>=0&&x<NC&&y<NR&&m[y*NC+x]<0?y*NC+x:-1; }).filter(k=>k>=0)))[0]; if(v==null) break; m[v]=pezzi.length; c.push(v); } if(c.length<3) ok=false; pezzi.push(c.map(i=>[i%NC,Math.floor(i/NC)])); } if(ok&&pezzi.length<=8) break; }
    pezzi=mischia(pezzi).map((c,i)=>{ const o=[Math.min(...c.map(p=>p[0])),Math.min(...c.map(p=>p[1]))]; let f=norma(c),r=intero(0,3); const casa=f; while(r--) f=gira(f); return { f,casa,o,c:PAL[i],pos:null }; });
    let sel=0,drag=null,tempo=0,aiuti=0; const dim=f=>[Math.max(...f.map(p=>p[0]))+1,Math.max(...f.map(p=>p[1]))+1];
    const occ=salvo=>{ const m={}; pezzi.forEach((p,i)=>{ if(p.pos&&i!==salvo) p.f.forEach(([x,y])=>m[(x+p.pos[0])+","+(y+p.pos[1])]=i); }); return m; };
    const dove=()=>{ const p=pezzi[sel],[w,h]=dim(p.f); return [Math.round((drag[0]-OX)/S-w/2),Math.round((drag[1]-OY)/S-h/2)]; };
    const sta=(i,[x,y])=>{ const m=occ(i); return pezzi[i].f.every(([u,v])=>u+x>=0&&v+y>=0&&u+x<NC&&v+y<NR&&!((u+x)+","+(v+y) in m)); };
    const fine=()=>{ if(pezzi.every(p=>p.pos)) a.vinci(aiuti?1:tempo<70*a.d?3:2,"Ci sta tutto, senza un buco."); };
    return { pezzi, info:()=>`Pezzi sistemati ${pezzi.filter(p=>p.pos).length} di ${pezzi.length}`, get tasti(){ const b=[this.g1]; if(tempo>60/a.d) b.push(this.g2); return b; }, g1:{t:"Gira il pezzo",ok:1,giu(){ const p=pezzi[sel]; p.pos=null; p.f=gira(p.f); suona("tasto"); }},
      g2:{t:"Mettine uno tu",giu(){ const i=pezzi.findIndex(p=>!(p.pos&&p.ok)); const p=pezzi[i]; if(!p) return; aiuti++; p.pos=null; p.f=p.casa; const m=occ(i); p.f.forEach(([x,y])=>{ const k=m[(x+p.o[0])+","+(y+p.o[1])]; if(k!=null) pezzi[k].pos=null; }); p.pos=p.o; p.ok=true; fine(); }},
      giu(x,y){ if(y>112){ const k=(y>151?4:0)+Math.floor(x/45); if(pezzi[k]&&!pezzi[k].pos){ sel=k; drag=[x,y-14]; } return; } const k=occ(-1)[Math.floor((x-OX)/S)+","+Math.floor((y-OY)/S)]; if(k!=null){ if(pezzi[k].ok) return; sel=k; pezzi[k].pos=null; } if(!pezzi[sel].pos) drag=[x,y]; },
      muovi(x,y){ if(drag) drag=[x,y-14]; }, su(){ if(!drag) return; const p=dove(); if(sta(sel,p)){ pezzi[sel].pos=p; suona("legno"); } drag=null; fine(); }, tick(dt){ tempo+=dt; },
      draw(g){ R(g,"#4d5a55",0,0,W,112); R(g,"#2f3a36",0,112,W,78); R(g,C.nero,OX-3,OY-3,NC*S+6,NR*S+6); for(let y=0;y<NR;y++) for(let x=0;x<NC;x++) R(g,(x+y)%2?"#6b6f6a":"#757a74",OX+x*S,OY+y*S,S,S);
        const pz=(p,x,y,s,al)=>{ g.globalAlpha=al; p.f.forEach(([u,v])=>{ R(g,mescola(p.c,"#000000",.3),x+u*s,y+v*s,s,s); R(g,p.c,x+u*s,y+v*s,s-1,s-1); if(s>8) R(g,mescola(p.c,"#ffffff",.3),x+u*s+2,y+v*s+2,s-6,2); }); g.globalAlpha=1; };
        pezzi.forEach((p,i)=>{ if(p.pos) return pz(p,OX+p.pos[0]*S,OY+p.pos[1]*S,S,1); const X=i%4*45,Y=114+(i>3?38:0),[w,h]=dim(p.f); if(i===sel) R(g,C.giallo,X+1,Y,43,36),R(g,"#2f3a36",X+3,Y+2,39,32); pz(p,X+22-w*3.5,Y+18-h*3.5,7,drag&&i===sel?.25:1); });
        if(drag){ const p=dove(); if(sta(sel,p)) pz(pezzi[sel],OX+p[0]*S,OY+p[1]*S,S,.55); const [w,h]=dim(pezzi[sel].f); pz(pezzi[sel],drag[0]-w*S/2,drag[1]-h*S/2,S,.8); } } };
  },
  memoria(a){
    const NP=[6,8,8,10][a.l-1], righe=Math.ceil(NP*2/4), LH=Math.floor(176/righe), nomi=mischia(["martello","sega","pennello","metro","chiodo","secchio","casco","chiave","guanto","lampadina"]).slice(0,NP), carte=mischia([...nomi,...nomi]).map(n=>({n,v:false})); let su=[],giri=0,vista=1.6*a.d,att=0;
    return { carte, info:()=>vista>0?"Guarda bene dove sono":`Coppie ${carte.filter(c=>c.v).length/2} di ${NP}. Tentativi ${giri}`, tasti:[],
      giu(x,y){ if(vista>0||att>0) return; const k=Math.floor((y-7)/LH)*4+Math.floor((x-2)/44), c=carte[k]; if(!c||c.v||su.includes(k)) return; su.push(k); suona(su.length<2?"tasto":carte[su[0]].n===carte[su[1]].n?"preso":"legno"); if(su.length===2){ giri++; if(carte[su[0]].n===carte[su[1]].n){ su.forEach(i=>carte[i].v=true); su=[]; if(carte.every(c=>c.v)) a.vinci(quota(giri,NP*1.7*a.d,NP*2.6*a.d),"Ogni attrezzo ha ritrovato il suo posto."); } else att=.8; } },
      tick(dt){ if(vista>0) vista-=dt; if(att>0){ att-=dt; if(att<=0) su=[]; } },
      draw(g){ assi(g,0,0,W,H,20,"#6e4b34","#5a3c29"); carte.forEach((c,i)=>{ const x=2+i%4*44,y=7+Math.floor(i/4)*LH,on=vista>0||c.v||su.includes(i); R(g,C.nero,x+1,y+1,42,LH-2); R(g,on?(c.v?"#4b7a55":C.panna):C.bosco,x+2,y+2,40,LH-4); if(on) icona(g,c.n,x+22-(LH>36?12:8),y+LH/2-(LH>36?12:8),LH>36?3:2); else scritta(g,"WTH",x+14,y+LH/2-2,C.foglia3); }); } };
  },
  panini(a){
    const COSE=a.v==="attrezzi"?["martello","metro","chiave","casco","pennello"]:["panino","mela","torta","pizza","acqua"], GIRI=3, gente=()=>mischia(PERSONE.slice(0,11)).slice(0,Math.min(6,2+giro+(a.l>2?1:0))); let giro=1,l,ord,fase,cnt,err=0,cur=0,coda,ok=0; const nuovo=()=>{ l=gente(); ord=l.map(()=>COSE[intero(0,4)]); if(new Set(ord).size<2) ord[0]=COSE[(COSE.indexOf(ord[1])+1)%5]; fase=0; cnt=(1.2+l.length*1.25)*a.d; coda=mischia(l.map((_,i)=>i)); cur=0; }; nuovo();
    const X=i=>{ const n=l.length, r=n>3?3:n; return n>3?(i<3?30+i*60:(n-3===1?90:n-3===2?60+(i-3)*60:30+(i-3)*60)):180/(n+1)*(i+1); }, Y=i=>l.length>3&&i<3?62:l.length>3?128:100;
    return { giusto:()=>COSE.indexOf(ord[coda[cur]]), info:()=>fase===0?`Giro ${giro} di ${GIRI}. Ricordati chi vuole cosa: ${Math.ceil(cnt)}`:`Cosa vuole ${l[coda[cur]]}? Errori ${err} di 3`, tasti:[],
      giu(x,y){ if(fase===0||y<140) return; const k=Math.floor(x/36); suona(COSE[k]===ord[coda[cur]]?"preso":"errore"); if(COSE[k]===ord[coda[cur]]){ ok=.4; cur++; if(cur>=l.length){ if(giro===GIRI) return a.vinci(quota(err,0,1),"Tutti serviti. Il cantiere riparte."); giro++; nuovo(); } } else if(++err>3) a.perdi("Ordini tutti scambiati: si litiga."); },
      tick(dt){ ok-=dt; if(fase===0){ cnt-=dt; if(cnt<=0) fase=1; } },
      draw(g,t){ cielo(g,0,t); R(g,C.prato2,0,H-52,W,52); l.forEach((n,i)=>{ const x=X(i),y=Y(i),mio=fase&&coda[cur]===i,dato=fase&&coda.indexOf(i)<cur; if(mio) R(g,C.giallo,x-13,y+1,26,3); persona(g,x,y,n,t,1.3); if(fase===0||dato){ R(g,C.nero,x-11,y-47,22,20); R(g,C.panna,x-10,y-46,20,18); icona(g,ord[i],x-8,y-45,2); } else if(mio){ R(g,C.panna,x-6,y-42,12,12); R(g,C.nero,x-1,y-40,2,5); R(g,C.nero,x-1,y-33,2,2); } });
        R(g,C.legno2,0,146,W,44); R(g,C.legno,0,146,W,4); COSE.forEach((c,i)=>{ R(g,fase?C.panna:"#a89a80",i*36+3,153,30,32); icona(g,c,i*36+6,157,3); }); } };
  },
  scava(a){
    const N=a.l>2?8:7, S=Math.floor(168/N), RAD=[7,9,11,13][a.l-1], O=Math.round(90-N*S/2), OY=16, ap=new Set(), seg=new Set(), rot=new Set(); let rad=null,segna=false,err=0;
    const vic=i=>{ const l=[]; for(let y=-1;y<2;y++) for(let x=-1;x<2;x++){ const X=i%N+x,Y=Math.floor(i/N)+y; if((x||y)&&X>=0&&Y>=0&&X<N&&Y<N) l.push(Y*N+X); } return l; }, quante=i=>vic(i).filter(k=>rad.has(k)).length;
    const apri=i=>{ const c=[i]; while(c.length){ const k=c.pop(); if(ap.has(k)||rad.has(k)) continue; ap.add(k); seg.delete(k); if(!quante(k)) c.push(...vic(k)); } };
    return { get rad(){ return rad; }, ap, info:()=>`Restano ${N*N-RAD-ap.size} zolle. Radici colpite ${err} di 3${segna?". Stai segnando":""}`, get tasti(){ return [this.b]; }, get b(){ return {t:segna?"Torna a scavare":"Segna una radice",giu(){ segna=!segna; }}; },
      giu(x,y){ const c=Math.floor((x-O)/S),r=Math.floor((y-OY)/S); if(c<0||r<0||c>=N||r>=N) return; const i=r*N+c; if(ap.has(i)||rot.has(i)) return; if(!rad){ const vie=new Set([i,...vic(i)]); rad=new Set(mischia([...Array(N*N).keys()].filter(k=>!vie.has(k))).slice(0,RAD)); } if(segna){ seg.has(i)?seg.delete(i):seg.add(i); return; } if(seg.has(i)) return; suona(rad.has(i)?"errore":"scava");
        if(rad.has(i)){ rot.add(i); if(++err>3) return a.perdi("Troppe radici tagliate: l'albero ci serve vivo."); return; } apri(i); if(ap.size===N*N-RAD) a.vinci(quota(err,0,1),"Scavo pulito, e l'albero ringrazia."); },
      draw(g){ R(g,"#4b3527",0,0,W,H); R(g,C.prato,0,0,W,12); const TC=["","#9fdcf6","#8fd07a",C.giallo,"#f0a04a","#ea6a4a","#ea6a4a","#ea6a4a","#ea6a4a"]; for(let i=0;i<N*N;i++){ const x=O+i%N*S,y=OY+Math.floor(i/N)*S; if(ap.has(i)){ R(g,"#33231a",x+1,y+1,S-2,S-2); const q=quante(i); if(q) numero(g,q,x+S/2-4,y+S/2-7,TC[q],3); } else { R(g,(i+Math.floor(i/N)*(N%2?0:1))%2?"#7a5a40":"#846247",x+1,y+1,S-2,S-2); R(g,C.prato,x+1,y+1,S-2,3); if(rot.has(i)){ linea(g,C.legno3,x+4,y+S-5,x+S-5,y+7,3); linea(g,C.legno3,x+7,y+8,x+S-7,y+S-6,2); } if(seg.has(i)){ R(g,C.nero,x+S/2-1,y+7,2,S-12); R(g,C.rosso,x+S/2+1,y+7,6,5); } } } } };
  },
  gocce(a){
    const FINE=32+a.l*5, BUCHI=mischia([34,54,74,94,114,134,154]).slice(0,3+a.l), MAX=Math.round((6+a.l)*a.d), CAP=8; let s=0,x=90,mira=90,g1=[],prox=.6,perse=0,pieno=0,svuota=0; 
    return { gocce:()=>g1, pieno:()=>pieno, info:()=>pieno>=CAP?"Secchio pieno: svuotalo dalla finestra a sinistra":`Resisti ${Math.max(0,Math.ceil(FINE-s))} secondi. Perse ${perse} di ${MAX}`, tasti:[], giu(px){ mira=stringi(px,10,166); }, muovi(px){ if(this.premuto) mira=stringi(px,10,166); },
      tick(dt){ s+=dt; svuota-=dt; x+=stringi(mira-x,-260*dt,260*dt); if(x<20&&pieno){ pieno=0; svuota=.5; suona("scava"); } prox-=dt; if(prox<=0){ prox=caso(.65,1.05)*(1.12-a.l*.08)*Math.min(1.3,a.d); g1.push({x:BUCHI[intero(0,BUCHI.length-1)],y:34}); }
        for(const q of g1){ q.y+=(64+a.l*8)*dt; if(!q.f&&q.y>146&&q.y<158&&Math.abs(q.x-x)<12&&pieno<CAP){ q.f=1; pieno++; suona("goccia"); } else if(q.y>166&&!q.f){ q.f=1; suona("errore"); if(++perse>MAX) return a.perdi("Il pavimento è allagato. Ricominciamo dall'asciutto."); } } g1=g1.filter(q=>!q.f); if(s>=FINE) a.vinci(quota(perse,1,MAX/2),"Ha smesso di piovere, e dentro è quasi asciutto."); },
      draw(g,t){ R(g,"#4a3224",0,0,W,H); assi(g,0,34,W,130,13,"#6e4b34","#5a3c29"); R(g,C.legno2,0,24,W,10); BUCHI.forEach(b=>{ R(g,C.nero,b-3,30,6,4); }); R(g,"#24405a",0,96,16,44); for(let i=0;i<6;i++) R(g,C.acqua,(i*5+t*20)%16,96+(i*13+t*90)%42,1,4); R(g,C.legno3,16,92,3,52); R(g,C.legno3,0,140,19,4); assi(g,0,166,W,24,20); if(Math.sin(t*.9)>.985) R(g,"#ffffff",0,96,16,44);
        g1.forEach(q=>{ R(g,C.acqua,q.x-1,q.y,3,5); R(g,"#bfe8fa",q.x-1,q.y,1,2); }); icona(g,"secchio",x-12,146,3); const h=Math.min(12,pieno*1.5); R(g,C.acqua,x-8,166-h,16,h); if(svuota>0) for(let i=0;i<6;i++) R(g,C.acqua,4+i*2,112+i*4+(1-svuota)*20,2,4); persona(g,166,188,"Dang",t,1.2); } };
  },
  lucine(a){
    const n=6+a.l; let casa=[]; while(casa.length<n){ const p=[caso(20,160),caso(26,166)]; if(casa.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>30-a.l)) casa.push(p); }
    const taglia=(p,q,r,s)=>{ const o=(a1,b1,c1)=>Math.sign((b1[0]-a1[0])*(c1[1]-a1[1])-(b1[1]-a1[1])*(c1[0]-a1[0])); return o(p,q,r)!==o(p,q,s)&&o(r,s,p)!==o(r,s,q); };
    const tutti=[]; for(let i=0;i<n;i++) for(let j=i+1;j<n;j++) tutti.push([i,j]); tutti.sort((u,v)=>Math.hypot(casa[u[0]][0]-casa[u[1]][0],casa[u[0]][1]-casa[u[1]][1])-Math.hypot(casa[v[0]][0]-casa[v[1]][0],casa[v[0]][1]-casa[v[1]][1])); const fili=[], grado=Array(n).fill(0); for(const [i,j] of tutti){ if(fili.length>=n+2+a.l||grado[i]>3||grado[j]>3) continue; if(fili.every(([u,v])=>[u,v].includes(i)||[u,v].includes(j)||!taglia(casa[i],casa[j],casa[u],casa[v]))){ fili.push([i,j]); grado[i]++; grado[j]++; } }
    let pos,tempo=0,pre=-1,aiuti=0,fine=0; const storti=()=>{ const s=new Set(); fili.forEach((f,i)=>fili.forEach((h,j)=>{ if(j>i&&!f.some(k=>h.includes(k))&&taglia(pos[f[0]],pos[f[1]],pos[h[0]],pos[h[1]])){ s.add(i); s.add(j); } })); return s; };
    let gg=0; do { const o=mischia([...Array(n).keys()]); pos=o.map(k=>[90+Math.cos(k/n*6.283)*68,96+Math.sin(k/n*6.283)*66]); } while(storti().size<4&&gg++<60);
    let bad=storti(); const fissi=new Set(), controlla=()=>{ bad=storti(); suona(bad.size?"tasto":"preso"); if(!bad.size&&!fine) fine=.01; };
    return { casa, info:()=>bad.size?`Fili incrociati: ${bad.size}. Trascina le lampadine`:"Sbrogliate!", get tasti(){ return tempo>50/a.d&&!fine?[this.g2]:[]; }, g2:{t:"Sistemane una tu",giu(){ const i=pos.findIndex((_,k)=>!fissi.has(k)); if(i<0) return; aiuti++; fissi.add(i); pos[i]=[...casa[i]]; controlla(); }},
      giu(x,y){ let b=20; pre=-1; pos.forEach((p,i)=>{ const d=Math.hypot(p[0]-x,p[1]-y); if(d<b){ b=d; pre=i; } }); }, muovi(x,y){ if(pre>=0&&!fine){ pos[pre]=[stringi(x,8,172),stringi(y,14,180)]; bad=storti(); } }, su(){ if(pre>=0){ pre=-1; controlla(); } },
      tick(dt){ tempo+=dt; if(fine){ fine+=dt; if(fine>1.2) a.vinci(aiuti?1:tempo<50*a.d?3:2,"Un filo solo, e si accendono tutte."); } },
      draw(g,t){ cielo(g,.9,t); R(g,"#1a2b3f",0,TERRA,W,H-TERRA); fili.forEach(([i,j],k)=>linea(g,bad.has(k)?"#d0553f":C.foglia3,pos[i][0],pos[i][1],pos[j][0],pos[j][1],2)); pos.forEach((p,i)=>{ if(fine){ g.globalAlpha=.3; disco(g,C.giallo,p[0],p[1],13+Math.sin(t*6+i)*2); g.globalAlpha=1; } disco(g,C.nero,p[0],p[1],pre===i?9:7); disco(g,fine||pre===i?"#fff3c0":C.giallo,p[0],p[1],pre===i?7:5); R(g,"#ffffff",p[0]-2,p[1]-3,2,2); }); } };
  },
  animale(a){
    const gatto=a.v==="gatto", N=12+a.l*3, P=[[34,86],[90,78],[146,86],[34,146],[90,152],[146,146]], VITA=(1.3-a.l*.07)*Math.min(1.6,a.d); let presi=0,err=0,su=[],prox=.7,lampo=0;
    return { su:()=>su, posti:P, info:()=>`${gatto?"Il gatto":"Il cane"}: toccato ${presi} di ${N}. Errori ${err} di 8`, tasti:[],
      giu(x,y){ const o=su.find(o=>Math.abs(P[o.p][0]-x)<24&&Math.abs(P[o.p][1]-12-y)<26&&!o.f); if(!o) return; o.f=1; suona(o.k?"preso":"errore"); if(o.k){ presi++; lampo=.3; if(presi>=N) a.vinci(quota(err,1,3),gatto?"Preso. Fa le fusa, come se niente fosse.":"Preso. Il guanto è un po' bagnato, ma intero."); } else if(++err>8) a.perdi("Troppo baccano: è scappato in fondo al viale."); },
      tick(dt){ lampo-=dt; prox-=dt; su.forEach(o=>{ o.t+=dt; if(o.t>VITA&&!o.f){ o.f=1; if(o.k&&++err>8) return a.perdi("È scappato in fondo al viale. Si riprova."); } }); su=su.filter(o=>o.t<VITA&&!o.f); if(prox<=0){ prox=caso(.65,1)*(1.1-a.l*.07)*Math.min(1.2,a.d); const lib=[0,1,2,3,4,5].filter(p=>!su.some(o=>o.p===p)); if(lib.length){ const k=Math.random()<.68; su.push({p:lib[intero(0,lib.length-1)],k,t:0,chi:PERSONE[intero(0,10)]}); } } },
      draw(g,t){ cielo(g,0,t); R(g,C.prato,0,60,W,H); P.forEach(([x,y],i)=>{ const o=su.find(o=>o.p===i); if(o){ const e=Math.min(1,o.t*7,(VITA-o.t)*7), Y=y-e*20; if(!o.k) persona(g,x,y+6-e*8,o.chi,t,1.4); else { const c=gatto?"#d98a3a":"#8a5a34", c2=gatto?"#b86a24":"#5f3d22"; if(gatto){ R(g,c,x-9,Y-6,4,6); R(g,c,x+5,Y-6,4,6); } else { R(g,c2,x-13,Y,5,12); R(g,c2,x+8,Y,5,12); } R(g,c,x-9,Y-2,18,16); R(g,C.nero,x-5,Y+3,2,3); R(g,C.nero,x+3,Y+3,2,3); R(g,gatto?"#d987a4":C.nero,x-2,Y+7,4,3); if(!gatto) R(g,C.rosso,x-7,Y+11,14,5); else for(const q of [-13,8]){ R(g,C.panna,x+q,Y+7,5,1); R(g,C.panna,x+q,Y+10,5,1); } } } chioma(g,x,y+8,15,t+i); R(g,C.prato,x-24,y+22,48,8); }); if(lampo>0){ g.globalAlpha=lampo; R(g,C.giallo,0,0,W,H); g.globalAlpha=1; } } };
  },
  miscela(a){
    const B={r:[214,62,48],g:[250,214,58],b:[44,104,196],w:[250,248,240]}, K=["r","g","b","w"], mix=l=>[0,1,2].map(i=>Math.exp(l.reduce((s,k)=>s+Math.log(B[k][i]),0)/l.length)), dist=(p,q)=>Math.hypot(...p.map((v,i)=>v-q[i])), css=c=>"#"+c.map(v=>Math.round(v).toString(16).padStart(2,"0")).join(""), N=3+(a.l>1?1:0);
    let n=0,ric,bers,vaso=[],butti=0,ok=0,vecchi=[]; const nuovo=()=>{ do { ric=Array.from({length:intero(2,Math.min(5,2+a.l))},()=>K[intero(0,3)]); bers=mix(ric); } while(new Set(ric).size<2||vecchi.some(v=>dist(v,bers)<40)||K.some(k=>dist(B[k],bers)<45)); vecchi.push(bers); vaso=[]; }; nuovo(); const sim=()=>vaso.length?Math.max(0,Math.round(100-dist(mix(vaso),bers)*.55)):0, TOL=17*Math.min(1.5,a.d);
    return { ricetta:()=>ric, info:()=>ok>0?"È proprio quello!":`Colore ${n+1} di ${N}. Somiglia al ${sim()}%. Gocce ${vaso.length} di 8`, tasti:[{t:"Svuota il barattolo",giu(){ if(vaso.length&&ok<=0){ vaso=[]; butti++; } }}],
      giu(x,y){ if(ok>0||y<130) return; const k=K[Math.floor(x/45)]; if(!k) return; if(vaso.length>=8) return; vaso.push(k); suona("goccia"); if(new Set(vaso).size>1&&dist(mix(vaso),bers)<TOL){ ok=1; suona("preso"); } else if(vaso.length>=8&&butti>=9+a.l*2) a.perdi("Finita la vernice. Meglio poche gocce alla volta."); },
      tick(dt){ if(ok>0){ ok-=dt; if(ok<=0){ if(++n>=N) return a.vinci(quota(butti,N,N*2),"Colori giusti, e barattoli quasi pieni."); nuovo(); } } },
      draw(g,t){ assi(g,0,0,W,H,16,"#6e4b34","#5a3c29"); R(g,C.nero,14,16,66,56); R(g,css(bers),16,18,62,52); R(g,C.panna,20,64,54,3); R(g,C.nero,100,24,66,72); R(g,"#a9aca8",102,26,62,68); R(g,"#4b4f4d",106,30,54,60); const h=Math.min(56,vaso.length*7+(vaso.length?6:0)); if(vaso.length) R(g,css(mix(vaso)),106,90-h,54,h); if(ok>0) for(let i=0;i<10;i++) R(g,C.giallo,133+Math.cos(i*.63)*(50-ok*20),60+Math.sin(i*.63)*(50-ok*20),3,3); vaso.forEach((k,i)=>R(g,css(B[k]),16+i*8,80,6,6));
        K.forEach((k,i)=>{ const x=i*45+4; R(g,C.nero,x,134,37,46); R(g,"#a9aca8",x+2,136,33,42); R(g,css(B[k]),x+2,140,33,26); R(g,mescola(css(B[k]),"#ffffff",.4),x+5,143,6,3); }); } };
  },
  indagine(a){
    const N=3, n=a.l>2?5:4; let giro=0,err=0,l,frasi,colp,msg=0,ult=""; const vera=(f,h)=>f.t==="si"?h===f.x:h!==f.x;
    const nuovo=()=>{ for(let k=0;k<2000;k++){ l=mischia(PERSONE.slice(0,11).filter(p=>p!=="Marte")).slice(0,n); frasi=l.map((_,i)=>{ const x=intero(0,n-1); return Math.random()<.4&&x!==i?{t:"si",x}:{t:"no",x}; }); const s=l.map((_,h)=>h).filter(h=>frasi.filter(f=>!vera(f,h)).length===1); if(s.length===1&&new Set(frasi.map(f=>f.t+f.x)).size===n){ colp=s[0]; return; } } }; nuovo();
    const dice=(f,i)=>f.x===i?(f.t==="si"?"Li ho io.":"Io non li ho."):(f.t==="si"?`Li ha ${l[f.x]}.`:`${l[f.x]} non li ha.`), scegli=i=>{ if(msg>0) return; suona(i===colp?"preso":"errore"); if(i===colp){ ult=`Giusto, li aveva ${l[i]}!`; giro++; } else { err++; ult=`No. Li aveva ${l[colp]}: a mentire era ${l[frasi.findIndex(f=>!vera(f,colp))]}.`; } msg=2.4; };
    return { colpevole:()=>colp, info:()=>msg>0?ult:`Caso ${giro+1} di ${N}. Una persona sola mente. Chi ha i moduli?\n`+l.map((p,i)=>`${p}: «${dice(frasi[i],i)}»`).join("\n"), get tasti(){ return l.map((p,i)=>({t:p,giu:()=>scegli(i)})); }, giu(x){ scegli(Math.min(n-1,Math.floor(x/(W/n)))); },
      tick(dt){ if(msg>0){ msg-=dt; if(msg<=0){ if(err>2) return a.perdi("Tre accuse sbagliate. Ora sono tutti offesi."); if(giro>=N) return a.vinci(quota(err,0,1),"Moduli ritrovati. Caso chiuso."); nuovo(); } } },
      draw(g,t){ R(g,"#4a3224",0,0,W,H); assi(g,0,0,W,140,13,"#6e4b34","#5a3c29"); R(g,"#3a281d",0,140,W,50); disco(g,"#8a6a3f",90,60,46); disco(g,"#c79a55",90,60,34); R(g,C.panna,80,44,20,28); for(let i=0;i<6;i++) R(g,C.grigio,83,48+i*4,14-i%2*4,1); l.forEach((p,i)=>{ const x=W/n*(i+.5); persona(g,x,166,p,t,1.7); if(msg>0&&i===colp){ R(g,C.panna,x-6,110,12,15); R(g,C.grigio,x-4,113,8,1); R(g,C.grigio,x-4,116,6,1); } }); } };
  },
};
