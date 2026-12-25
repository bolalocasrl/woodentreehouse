// Suoni brevi creati dal browser, senza file. suona("nome") non fa nulla se l'audio è spento o non disponibile.
const SUONI = { acceso:true, ctx:null };
const NOTE = { // [tipo, frequenza, frequenza finale, durata, volume, ritardo]
  tasto:[["square",320,260,.04,.03,0]], preso:[["square",660,660,.07,.05,0],["square",990,990,.1,.05,.07]], errore:[["sawtooth",170,95,.2,.06,0]],
  martello:[["rumore",1400,0,.05,.16,0],["triangle",210,90,.09,.18,0]], legno:[["triangle",260,140,.08,.16,0]], sega:[["rumore",2600,0,.11,.07,0],["rumore",1900,0,.11,.07,.13],["rumore",2600,0,.11,.07,.26]],
  scava:[["rumore",700,0,.12,.13,0]], goccia:[["sine",900,1500,.07,.08,0]], salto:[["square",240,520,.12,.04,0]], lancio:[["triangle",300,760,.16,.08,0]], bip:[["square",1250,1250,.03,.02,0]],
  nota0:[["triangle",330,330,.28,.13,0]], nota1:[["triangle",440,440,.28,.13,0]], nota2:[["triangle",554,554,.28,.13,0]], nota3:[["triangle",659,659,.28,.13,0]],
  vinto:[["square",523,523,.1,.05,0],["square",659,659,.1,.05,.1],["square",784,784,.1,.05,.2],["square",1047,1047,.24,.05,.3]], perso:[["triangle",330,330,.16,.11,0],["triangle",277,277,.16,.11,.17],["triangle",208,196,.34,.11,.34]],
  cresce:[["triangle",262,262,.16,.11,0],["triangle",330,330,.16,.11,.15],["triangle",392,392,.16,.11,.3],["triangle",523,523,.16,.11,.45],["triangle",659,659,.5,.11,.6],["triangle",392,392,.5,.08,.6]] };
function suona(nome){
  const c = SUONI.ctx; if (!SUONI.acceso || !c || c.state !== "running" || !NOTE[nome]) return;
  try { for (const [tipo,f,f2,d,v,r] of NOTE[nome]) { const t0 = c.currentTime + r, vol = c.createGain(); vol.gain.setValueAtTime(v, t0); vol.gain.exponentialRampToValueAtTime(.0001, t0 + d); vol.connect(c.destination); let s;
    if (tipo === "rumore") { const n = Math.ceil(c.sampleRate*d), b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0); for (let i=0;i<n;i++) x[i] = Math.random()*2-1; s = c.createBufferSource(); s.buffer = b; const q = c.createBiquadFilter(); q.type = "bandpass"; q.frequency.value = f; s.connect(q); q.connect(vol); }
    else { s = c.createOscillator(); s.type = tipo; s.frequency.setValueAtTime(f, t0); s.frequency.exponentialRampToValueAtTime(f2, t0 + d); s.connect(vol); }
    s.start(t0); s.stop(t0 + d + .02); } } catch {}
}
// I telefoni permettono l'audio solo dopo un tocco
function svegliaAudio(){ if (!SUONI.acceso) return; try { SUONI.ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (SUONI.ctx.state !== "running") SUONI.ctx.resume(); } catch {} }
