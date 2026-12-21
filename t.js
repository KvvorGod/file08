
const PRESAVE_URL="https://band.link/Lad31";
const H=[461122539, 261084205, 2090252840, 422440038];
const Q=["","WPQXI","",""];
const HINT=["view-source","shift = day","console","view-source > <head> > <meta>"];
const hash=s=>{let h=5381;for(const c of s)h=((h<<5)+h+c.charCodeAt(0))>>>0;return h};
let L=0;const q=document.getElementById("q"),hh=document.getElementById("h"),lv=document.getElementById("lv"),inp=document.getElementById("i");
function show(){lv.textContent="0"+(L+1)+" / 04";q.textContent=Q[L]||"????";hh.textContent=HINT[L];inp.value=""}

let AC=null,on=false,M=null,REV=null;
const sn=document.getElementById("snd");
function mk(){
 AC=new (window.AudioContext||window.webkitAudioContext)();
 M=AC.createGain();M.gain.value=0;
 const lim=AC.createDynamicsCompressor();M.connect(lim);lim.connect(AC.destination);
 const n=AC.sampleRate*3,ib=AC.createBuffer(2,n,AC.sampleRate);
 for(let c=0;c<2;c++){const d=ib.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.5)}
 REV=AC.createConvolver();REV.buffer=ib;const rg=AC.createGain();rg.gain.value=.6;REV.connect(rg);rg.connect(M);
 const dr=AC.createGain();dr.gain.value=.35;
 const lp=AC.createBiquadFilter();lp.type="lowpass";lp.frequency.value=260;
 const lf=AC.createOscillator();lf.frequency.value=.07;const lg=AC.createGain();lg.gain.value=120;lf.connect(lg);lg.connect(lp.frequency);lf.start();
 [[55,"sine"],[55.8,"sine"],[82.6,"triangle"],[110.9,"sawtooth"]].forEach(([f,t],k)=>{
  const o=AC.createOscillator();o.type=t;o.frequency.value=f;const g=AC.createGain();g.gain.value=k===3?.05:.5;o.connect(g);g.connect(lp);o.start()});
 lp.connect(dr);dr.connect(M);dr.connect(REV);
 const nb=AC.createBuffer(1,AC.sampleRate*4,AC.sampleRate),nd=nb.getChannelData(0);let b=0;
 for(let i=0;i<nd.length;i++){b=.97*b+.03*(Math.random()*2-1);nd[i]=b*6}
 const ns=AC.createBufferSource();ns.buffer=nb;ns.loop=true;
 const bp=AC.createBiquadFilter();bp.type="bandpass";bp.frequency.value=380;bp.Q.value=2;
 const wg=AC.createGain();wg.gain.value=.25;
 const wl=AC.createOscillator();wl.frequency.value=.11;const wlg=AC.createGain();wlg.gain.value=.18;wl.connect(wlg);wlg.connect(wg.gain);wl.start();
 ns.connect(bp);bp.connect(wg);wg.connect(M);wg.connect(REV);ns.start();
 ev();
}
function tone(f,t,dur,vol,type){
 const o=AC.createOscillator();o.type=type||"sine";o.frequency.value=f;const g=AC.createGain();
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.4);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.connect(g);g.connect(M);g.connect(REV);o.start(t);o.stop(t+dur+.1);return o}
function thump(){const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
 o.frequency.setValueAtTime(70,t);o.frequency.exponentialRampToValueAtTime(28,t+.6);
 g.gain.setValueAtTime(.9,t);g.gain.exponentialRampToValueAtTime(.0001,t+1.2);o.connect(g);g.connect(M);g.connect(REV);o.start(t);o.stop(t+1.3)}
function ev(){
 if(!AC)return;
 if(on){const t=AC.currentTime,r=Math.random();
  if(r<.3)thump();
  else if(r<.6){const f=700+Math.random()*900,o=tone(f,t,5,.05);const v=AC.createOscillator(),vg=AC.createGain();v.frequency.value=5;vg.gain.value=f*.012;v.connect(vg);vg.connect(o.frequency);v.start(t);v.stop(t+5)}
  else if(r<.85){tone(98,t,6,.12,"sawtooth");tone(98*1.414,t,6,.07,"sawtooth")}
  else{tone(1500+Math.random()*600,t,.25,.04);tone(1520+Math.random()*600,t+.09,.25,.03)}
 }
 setTimeout(ev,(5000+Math.random()*9000)/(1+lvl*.6))}
function setSnd(v){on=v;if(!AC&&v)mk();if(!AC)return;if(AC.state==="suspended")AC.resume();
 M.gain.cancelScheduledValues(AC.currentTime);M.gain.linearRampToValueAtTime(v?.55:0,AC.currentTime+(v?4:.5));
 // sn удалён — кнопки нет
// звук включается автоматически при первом взаимодействии, без кнопки
let first=true;
function autoSound(){
  if(!first) return;
  first=false;
  setSnd(true);
}
addEventListener("pointerdown",autoSound);
addEventListener("keydown",autoSound);
addEventListener("touchstart",autoSound);
addEventListener("focus",autoSound);
// попытка запустить сразу (сработает, если браузер разрешает автоплей)
autoSound();
const MSG=["ключ принят.\nоно заметило, что ты здесь.","ты не один на этой странице.\nне оборачивайся.","оно уже рядом.\nты слышишь его лучше, чем видишь.","последняя дверь открыта.\nоно ждало именно тебя."];
let busy=false,lvl=0;
const wEl=document.getElementById("w"),fx=document.getElementById("fx"),vg=document.getElementById("vg"),mm=document.getElementById("m"),gg=document.getElementById("g"),en=document.getElementById("end");
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function gsnd(big){if(!AC||!on)return;const t=AC.currentTime,d=big?1.6:1.1;
 const nb=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=(Math.random()*2-1)*(Math.random()<.5?1:.2);
 const s=AC.createBufferSource();s.buffer=nb;const bp=AC.createBiquadFilter();bp.type="bandpass";bp.Q.value=4;bp.frequency.setValueAtTime(3000,t);bp.frequency.exponentialRampToValueAtTime(150,t+d);
 const g=AC.createGain();g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(bp);bp.connect(g);g.connect(M);g.connect(REV);s.start(t);
 const o=AC.createOscillator();o.type="sawtooth";o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(30,t+d);const og=AC.createGain();og.gain.setValueAtTime(.25,t);og.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(og);og.connect(M);o.start(t);o.stop(t+d);thump()}
async function type(txt){mm.style.display="block";mm.textContent="";mm.style.opacity=1;for(const ch of txt){mm.textContent+=ch;await wait(ch==="\n"?500:55+Math.random()*60)}}
async function pass(){busy=true;inp.blur();
 wEl.classList.add("glitch");fx.classList.add("on");gsnd(false);
 await wait(1100);
 gg.style.opacity=0;await wait(300);wEl.classList.remove("glitch");fx.classList.remove("on");await wait(500);
 gg.style.display="none";
 lvl=L;vg.style.opacity=Math.min(.2+L*.22,.95);if(AC&&on)M.gain.linearRampToValueAtTime(.55+L*.1,AC.currentTime+3);
 await type(MSG[L-1].replace(/\\n/g,"\n"));await wait(2200);
 mm.style.opacity=0;await wait(1300);mm.style.display="none";
 if(L===4){en.style.display="block";en.style.opacity=0;wEl.classList.add("glitch");fx.classList.add("on");gsnd(true);await wait(300);en.style.opacity=1;await wait(1300);wEl.classList.remove("glitch");fx.classList.remove("on")}
 else{show();gg.style.display="block";gg.style.opacity=0;await wait(60);gg.style.opacity=1;inp.focus()}
 busy=false}
inp.addEventListener("keydown",e=>{if(e.key!=="Enter"||busy)return;
 if(hash(inp.value.trim().toLowerCase())===H[L]){L++;pass()}
 else{if(AC&&on)thump();gg.classList.add("shake");setTimeout(()=>gg.classList.remove("shake"),350);inp.value=""}});
setInterval(()=>{if(busy||L===4||lvl<1)return;wEl.classList.add("glitch");setTimeout(()=>wEl.classList.remove("glitch"),180+lvl*70)},Math.max(4000,14000-lvl*3000));
function hb(){if(AC&&on&&lvl>=1&&!document.hidden){const t=AC.currentTime;[0,.28].forEach(d=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=48;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.35+lvl*.07,t+d+.03);g.gain.exponentialRampToValueAtTime(.001,t+d+.3);o.connect(g);g.connect(M);o.start(t+d);o.stop(t+d+.4)})}setTimeout(hb,Math.max(650,1500-lvl*250))}
hb();
console.log("..-. . .-.. .-..");
show();
// PRE-SAVE: вместо перехода — "Shh... рано!" + бесконечный глитч
document.getElementById("ps").addEventListener("click", e => {
  e.preventDefault();
  mm.style.display = "block";
  mm.style.opacity = 1;
  mm.textContent = "Shh... рано!";
  wEl.classList.add("glitch");
  fx.classList.add("on");
  en.classList.add("glitch");
  
  // Через 2 секунды переходим по ссылке
  setTimeout(() => {
    window.location.href = "https://band.link/Lad31";
  }, 2000);
});