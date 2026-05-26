const subjects=[
{name:"Mathematics",progress:78,color:"#3b82f6",hours:12.5,next:"Calculus II"},
{name:"Physics",progress:65,color:"#22c55e",hours:10,next:"Quantum Mechanics"},
{name:"Programming",progress:92,color:"#a855f7",hours:15,next:"Data Structures"},
{name:"English",progress:55,color:"#f59e0b",hours:5,next:"Essay Writing"},
{name:"Chemistry",progress:40,color:"#ef4444",hours:3,next:"Organic Chem"},
{name:"History",progress:85,color:"#06b6d4",hours:6,next:"World War II"}
];
const sg=document.getElementById("subjectGrid");
sg.innerHTML=subjects.map(s=>`<div class="item-card"><div style="display:flex;justify-content:space-between;align-items:center"><strong>${s.name}</strong><span class="tag" style="background:${s.color}22;color:${s.color}">${s.hours}h</span></div><p style="color:var(--muted);font-size:.8rem;margin:8px 0">Next: ${s.next}</p><div class="progress-bar"><div class="progress-fill" style="width:${s.progress}%;background:${s.color}"></div></div><span style="font-size:.75rem;color:var(--muted);margin-top:4px;display:block">${s.progress}% complete</span></div>`).join("");
let timer=1500,interval=null;const display=document.getElementById("timer");
document.getElementById("startTimer").onclick=()=>{if(interval){clearInterval(interval);interval=null;document.getElementById("startTimer").textContent="Start";return}document.getElementById("startTimer").textContent="Pause";interval=setInterval(()=>{timer--;if(timer<=0){clearInterval(interval);interval=null;timer=1500;display.textContent="25:00";return}const m=Math.floor(timer/60),s=timer%60;display.textContent=`${m}:${s<10?"0":""}${s}`},1000)};
document.getElementById("resetTimer").onclick=()=>{clearInterval(interval);interval=null;timer=1500;display.textContent="25:00";document.getElementById("startTimer").textContent="Start"};
const sc=document.getElementById("studyChart"),sctx=sc.getContext("2d");sc.width=400;sc.height=180;
const hrs=[6.5,5,8,4.5,7,3,5.5];const bw2=(sc.width-50)/7;
hrs.forEach((h,i)=>{const barH=h/10*150;sctx.fillStyle="#3b82f6";sctx.fillRect(25+i*bw2+10,170-barH,bw2-20,barH);sctx.fillStyle="#64748b";sctx.font="11px sans-serif";sctx.textAlign="center";sctx.fillText(["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i],25+i*bw2+bw2/2,180)});
