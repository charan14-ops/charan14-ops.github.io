'use strict';
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const icons={
 linkedin:'<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 10v7M11 10v7M11 13c0-4.5 6-4.5 6 0v4"/><circle cx="7" cy="7" r=".55"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M3 6l9 7 9-7"/>',
 file:'<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M8 12h8M8 16h6"/>',
 menu:'<path d="M2 5h20M2 12h20M2 19h20"/>',
 pause:'<path d="M7 4v16M17 4v16" stroke-width="3"/>',
 play:'<path d="M6 4v16l13-8Z" fill="currentColor"/>',
 close:'<path d="M5 5l14 14M5 19L19 5"/>',
 star:'<path d="M12 2v20M2 12h20M5 5l14 14M5 19L19 5"/>',
 layers:'<path d="M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4a1 1 0 00-1-1H4a1 1 0 00-1 1v11a1 1 0 001 1h1"/>',
 github:'<path d="M9 22v-3c-4 1-4-2-6-2m12 5v-4c0-1 0-2-1-2 4-.4 7-2 7-7 0-2-.6-3-2-4 .5-1 .5-2 0-3 0 0-2-.4-4 1a14 14 0 00-6 0C7 1.6 5 2 5 2c-.5 1-.5 2 0 3-1.4 1-2 2-2 4 0 5 3 6.6 7 7-1 0-1 1-1 2v1"/>',
 code:'<path d="M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',
 zoom:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="M10.5 7v7M7 10.5h7M16 16l5 5"/>'
};
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true" class="icon">${icons[n]}</svg>`;
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const link=(url,name)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`;
const panel=$('#panel'),viewer=$('#viewer'),navbar=$('nav'),menu=$('.menu');
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function motion(){
 document.documentElement.classList.toggle('paused',paused);
 const name=paused?'Play motion':'Pause motion';
 $('#motion').innerHTML=icon(paused?'play':'pause')+'<span>'+name+'</span>';
 $('#motion').setAttribute('aria-label',name);
}
motion();$('#motion').onclick=()=>{paused=!paused;motion()};
$('#skipBoot').onclick=()=>document.documentElement.classList.remove('boot');
function toggleMenu(open){
 navbar.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));
 menu.innerHTML=icon(open?'close':'menu');menu.setAttribute('aria-label',open?'Hide navigation':'Show navigation');
}
menu.onclick=()=>toggleMenu(!navbar.classList.contains('open'));
document.addEventListener('click',e=>{if(navbar.classList.contains('open')&&!e.composedPath().includes(menu))toggleMenu(false)});
$$('.tap').forEach((el,i)=>{
 const hit=document.createElement('span');
 hit.className='hit';hit.setAttribute('aria-hidden','true');
 const act=()=>el.firstElementChild.click();
 hit.onclick=act;$$('.areas path')[i].onclick=act;el.append(hit);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navbar.classList.contains('open')){toggleMenu(false);menu.focus()}});
const navs=$$('nav a');
function navState(){
 const active=$$('main>section').filter(el=>el.getBoundingClientRect().top<innerHeight*.34).at(-1);
 navs.forEach(a=>{const on=a.hash==='#'+active?.id;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
addEventListener('scroll',navState,{passive:true});navState();
const projects={
 core:{name:'Out-of-order RISC-V core',type:'Digital design · Verilog',headline:'Instructions that don’t wait in line',blurb:'A CPU backend that lets independent instructions run while an earlier instruction waits for data.',sections:[
 ['Dynamic scheduling','I used register renaming to remove false dependencies. Reservation stations hold instructions until their operands arrive on the common data bus.'],
 ['Getting the order right','An instruction can finish early, but its result must wait for older instructions to commit. I used a reorder buffer to enforce that rule, alongside branch prediction, speculative execution and precise exception handling.'],
 ['Verification','I wrote Verilog testbenches and inspected simulation waveforms to check the backend. In the timing example below, tag 1 finishes before tag 0. The reorder buffer waits for tag 0 before committing.']]},
 amp:{name:'Two-stage CMOS op-amp',type:'Analog design · Cadence Virtuoso',headline:'From schematic to GDS-ready layout',blurb:'A differential input stage, a second gain stage and a Miller capacitor, taken through post-layout simulation.',sections:[
 ['Schematic and bias','I sized and biased a differential pair with a current-mirror load in Cadence Virtuoso. A second stage provides additional voltage gain, with a Miller capacitor for frequency compensation.'],
 ['Layout and verification','I used common-centroid placement for matched devices, added dummies and well ties, and implemented a metal–insulator–metal capacitor. I ran design rule and layout-versus-schematic checks, extracted parasitics and simulated the extracted circuit in ADE.']]},
 bottle:{name:'Smart water bottle',type:'Embedded sensing · 2025',headline:'A bottle that checks your water',blurb:'A portable prototype that measures dissolved solids and turbidity and includes a UV-C treatment stage.',sections:[
 ['Inside the base','The housing separates the electronics from the water. A total dissolved solids (TDS) sensor and a turbidity sensor sit in a waterproof compartment in the lower part of the bottle.'],
 ['Prototype testing','The display shows the sensor readings on the bottle. The prototype is still in testing, with water quality readings and treatment performance yet to be validated.']]},
 robot:{name:'Obstacle-avoiding Bluetooth robot',type:'Robotics · 2024',headline:'Drives itself, or takes your orders',blurb:'A mobile robot that steers around obstacles and hands control to a phone over Bluetooth.',sections:[
 ['Autonomous navigation','I built this robot for the Sensing Instruments and Practice course. Ultrasonic sensors measure the distance to objects ahead so the robot can change direction when its path is blocked.'],
 ['Manual override','A mobile app sends commands over Bluetooth. Switching to manual control lets the operator take over steering from the obstacle-avoidance logic.']]}
};
const portfolioName='S SAICHARAN';
const projectByline=`<span class="project-owner">${portfolioName}</span>`;
$('#foil').innerHTML=electrode()+projectByline;
$('#cards').innerHTML=Object.entries(projects).map(([key,p])=>`<article class="project"><div class="scene">${art[key]()}${projectByline}</div><div class="project-copy"><div class="eyebrow">${p.type}</div><h3>${p.name}</h3><p>${p.blurb}</p><div class="project-links"><button class="view" data-project="${key}" aria-label="Explore ${p.name}">${icon('plus')}View project</button><button data-project="${key}" data-jump=".gallery" class="secondary">${{core:'Waveforms & code',amp:'Layout & SPICE',bottle:'Photos & CAD',robot:'Photos & code'}[key]}</button></div></div></article>`).join('');
const points=[
 ['2024','Robot','Obstacle avoidance','Sensing Instruments and Practice','I paired ultrasonic ranging with Bluetooth commands so the robot could navigate on its own or follow instructions from a phone.','robot'],
 ['2025','Water bottle','Smart water bottle','Embedded prototype','I worked on integrating TDS and turbidity sensing into a portable bottle with a waterproof electronics compartment and a UV-C stage.','bottle'],
 ['May – Jul 2025','SkillDzire','VLSI Design Intern','SkillDzire · Remote','I designed and simulated a UART transmitter and finite-state controllers for a washing machine, traffic lights and room temperature. I also developed an APB interface, verified an ALU with SystemVerilog testbenches and applied RTL power optimisation.'],
 ['2026','LIG sensors','Graphene electrodes','B.Tech project · IIITDM Kancheepuram','I fabricated flexible graphene electrodes and tested whether UV/ozone worked better before or after laser writing. Treating the finished electrodes gave the largest mean electroactive surface area.','lig']
];
$('#timeline').innerHTML=points.map(([date,title],i)=>`<button class="edge" data-edge="${i}" aria-controls="moment"><svg viewBox="0 0 240 60" aria-hidden="true"><path d="M0 50H28V10H166V50H240" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="28" cy="10" r="6" fill="currentColor" stroke="#090a0b" stroke-width="2"/></svg><span>${date}</span><strong>${title}</strong></button>`).join('');
function timeline(i){
 const [date,title,role,where,body,key]=points[i];
 $$('.edge').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 $('#moment').innerHTML=`<div><h3>${role}</h3><div class="meta">${where}</div></div><div><p>${body}</p>${key?`<button data-project="${key}">View project</button>`:''}</div>`
}
timeline(2);
$('#skills-list').innerHTML=[['RTL & verification','Verilog,SystemVerilog,UVM,FSM,UART,FIFO,DFT'],['Circuits & tools','Cadence Virtuoso,Xilinx Vivado,LTspice,NI Multisim,MATLAB,Python,AutoCAD'],['Embedded & PCB','ESP32,MSP430,Arduino,Embedded C,Safety-oriented PCB design']].map(([t,items])=>`<div class="skill-row"><h3>${t}</h3><ul>${items.split(',').map(i=>`<li>${i}</li>`).join('')}</ul></div>`).join('');
function openPanel(type,title,content){
 $('#panelType').textContent=type;
 $('.panel-body').innerHTML=`<h2 id="panelTitle">${title}</h2>${content}`;
 panel.showModal();panel.scrollTop=0;
}
function showAbout(){
 openPanel('About','Sai Charan',`<p class="lead">I’m an electronics and communication engineer from IIITDM Kancheepuram with a specialisation in VLSI.</p><p>I write RTL in Verilog and lay out CMOS circuits in Cadence Virtuoso. On the lab bench, I build embedded prototypes and test sensors. My B.Tech project brought these interests together in a flexible electrode small enough to fit on a strip of film.</p><div class="actions"><a class="btn primary" href="#projects" data-dismiss>${icon('grid')}View projects</a><a href="Sai-Charan-Resume.pdf" class="btn" download>${icon('file')}Resume</a></div>`);
}
const ref='assets/references/';
const repo='https://github.com/saicharan-sangeetha/portfolio-references';
const directories={core:'RISC-V',amp:'CMOS-op-amp',robot:'Bluetooth-robot'};
const folders={pr:'RISC-V/Reorder-buffer',ma:'RISC-V/Pipeline',car:'Bluetooth-robot',ota:'CMOS-op-amp/SKY130',cad:'CMOS-op-amp/Cadence-Virtuoso'};
const copyURL=(src,file)=>repo+'/blob/main/'+folders[src]+'/'+(file==='robot.ino'?'Arduino-Multifunctional-Car/Arduino-Multifunctional-Car.ino':file);
const projectFiles=key=>`<div class="repo-row">${icon('github')}${link(repo+'/tree/main/'+directories[key],'My GitHub files')}<span>Private copy</span></div>`;
function credit(src){
 const [name,title,url,license]=sources[src];
 return `<span class="byline">${link(url,name)} · ${link(ref+license,'MIT license')}</span>`;
}
function fileLinks(src,file,url){
 const copy=copyURL(src,file);
 return `<a class="my-file" href="${copy}" title="Open ${portfolioName}’s GitHub copy" target="_blank" rel="noopener noreferrer">${icon('github')}${portfolioName}</a>${link(url,'Original')}`;
}
function gallery(key,caption){
 const external=!!files[key];
 return `<section class="gallery gallery-${key}">${external?projectFiles(key):`<h3>${caption}</h3>`}
 <div class="pictures ${key}">${pics[key].map(([img,title,src],i)=>`<figure><button data-pic="${key}:${i}" aria-label="Enlarge ${title}" title="${title}"><img src="${src?ref:'assets/'}${img}" alt="${title}"><span>${icon('zoom')}</span></button><figcaption>${projectByline}</figcaption></figure>`).join('')}</div>
 ${external?`<h4>Source code</h4><div class="filelist">${files[key].map(([file,src,url],i)=>`<div><button data-code="${key}:${i}">${icon('code')}${file}</button>${fileLinks(src,file,url)}</div>`).join('')}</div>`:''}</section>`;
}
function jumpTo(s){
 const dest=$(s,panel);
 dest.tabIndex=-1;dest.focus({preventScroll:true});
 panel.scrollTop=dest.getBoundingClientRect().top-panel.getBoundingClientRect().top+panel.scrollTop-$('.bar',panel).offsetHeight-12;
}
function showProject(key){
 if(key==='lig')return showLig();
 const p=projects[key];
 openPanel(p.type,p.name,`<p class="lead">${p.headline}</p><button class="jump" data-jump=".gallery">${key==='bottle'?'View my prototype photos and CAD':'View files and source code'}</button><div class="scene">${art[key]()}${projectByline}${key==='robot'?`<div class="drive"><div class="switch"><button aria-pressed="true" data-mode="auto">Auto</button><button aria-pressed="false" data-mode="manual">Manual</button></div><label hidden>Route position <input type="range" min="6" max="90" value="48" id="drive"></label></div>`:''}</div>${p.sections.map(([t,b])=>`<h4>${t}</h4><p>${b}</p>`).join('')}${gallery(key,'Prototype and housing')}`);
}
function showViewer(type,id){
 const [key,i]=id.split(':'),code=type==='code';
 const [file,source,url,body]=code?files[key][i]:[];
 const [img,title,src,href]=code?[]:pics[key][i];
 $('#figureTitle').textContent=code?file:title;
 $('.view-body').innerHTML=code
  ? `<div class="source-credit">${fileLinks(source,file,url)}</div><pre tabindex="0"><code></code></pre>`
  : `${src?`<div class="source-credit">${link(copyURL(src,img),'My GitHub copy')}${link(href,'Original')}</div>`:''}<img alt="${title}" src="${src?ref:'assets/'}${img}">${projectByline}`;
 if(code)$('#viewer code').textContent=body;
 viewer.showModal();viewer.scrollTop=0;
}
function sourceFiles(key){
 const images=Object.values(pics).flat().filter(([,title,src])=>src===key).map(([,title,src,url])=>link(url,title));
 const snippets=Object.values(files).flat().filter(([,src])=>src===key).map(([file,src,url])=>link(url,file));
 return `<span class="source-files">${images.concat(snippets).join(' · ')}</span>`;
}
function showCredits(){
 openPanel('Attribution','Sources & credits',`<p class="lead">Project descriptions are based on my portfolio notes and my May 2026 B.Tech report, ${link("LIG-Full-Report.pdf","UV Ozone Irradiation of LIG Sensors")}.</p><p>The LIG fabrication images, lab setup, voltammetry plots, bottle photograph and CAD model come from my project materials. The chip artwork is AI-generated. The animated diagrams illustrate operating principles.</p><h3>Original projects</h3><p>The following MIT-licensed designs supply external reference images, waveforms and code. The name beneath each image identifies my portfolio. The original authors, licenses and files are listed here. The code links under my name open ${link(repo,"my private GitHub collection")}.</p><div class="source-list">${Object.entries(sources).map(([k,[author,name,url]])=>`<div>${link(url,name)}${credit(k)}${sourceFiles(k)}</div>`).join('')}</div><h4>Typefaces</h4><p>${['Sora','Manrope','IBM Plex Mono'].map((name,i)=>link('assets/fonts/'+['sora','manrope','mono'][i]+'-license.txt',name)).join(' · ')}<br>SIL Open Font License</p>`)
}
function showLig(){
 openPanel('B.Tech project · May 2026','Graphene, written with a laser.',`
 <p class="lead">UV/ozone treatment of laser-induced graphene sensors</p>
 <div class="meta">IIITDM Kancheepuram · Guided by Prof. Dr. S. Kalpana</div>
 <div class="actions shortcuts"><a href="LIG-Full-Report.pdf" target="_blank" rel="noopener" class="btn primary">${icon('file')}Read full report</a><a class="jump" href="LIG-Full-Report.pdf" download>Download PDF · 48 pages</a></div>
 <div class="result-intro"><strong>+78%</strong><p>Mean electroactive surface area after UV/ozone treatment of the finished graphene, compared with untreated electrodes.</p></div>
 <div class="actions shortcuts"><button class="jump" data-jump=".treatment">Treatment results</button><button class="jump" data-jump=".gallery-lig">Lab photos</button><button class="jump" data-jump=".chartbox">Baseline CV curves</button></div>
 <h3>How much graphene can the liquid reach?</h3>
 <p>A CO₂ laser can turn a thin sheet of polyimide directly into porous, conductive graphene. The challenge is getting the electrolyte into those pores. Water beads on untreated laser-induced graphene (LIG), limiting how much of the surface the liquid reaches.</p>
 <h3>Three electrodes on one strip</h3>
 <p>I drew the working, counter and pseudo-reference electrodes in AutoCAD. I adjusted the gaps between them, refined the leads to reduce resistance and made better use of the available film.</p>
 <ol class="steps"><li>Clean and mount the film</li><li>Load the CAD pattern</li><li>Laser and cut the strips</li></ol>
 <p>I patterned several sensors on each sheet. A chip took under five minutes to engrave, with no visible peeling at the chosen settings.</p>
 ${gallery('lig','From CAD to the test bench')}
 <div class="treatment">
 <h3>When should the UV/ozone step happen?</h3>
 <p>I compared three groups of five electrodes. I left one group untreated, exposed the polyimide in the second group before laser writing and treated the graphene in the third group after writing. I measured sheet resistance with a four-point probe and used cyclic voltammetry to estimate electroactive surface area.</p>
 <div class="compare">
  <div class="compare-heading"><h4>Mean electroactive surface area</h4><span>Relative to untreated</span></div>
  <div class="result-head"><span>UV/ozone timing</span><span>Mean area</span><span>Resistance</span></div>
  ${[['Untreated',100,'23.59'],['Before laser writing',164,'24.01'],['After laser writing',178,'24.20']].map(([stage,percent,r])=>`<div class="result-row"><span>${stage}</span><span><span class="rail"><span style="width:${percent/1.8}%"></span></span>${percent}%</span><span>${r} Ω/□</span></div>`).join('')}
  <p class="hint">Five electrodes per group. The area values use the untreated mean as 100%. Sheet resistance varied by less than 3% across the three groups.</p>
 </div>
 <p class="hint">Source · ${link('LIG-Full-Report.pdf#page=33','Tables 5.1 and 5.3, May 2026')}. I use relative area because the report’s cm² and mm² values do not convert consistently.</p>
 </div>
 ${gallery('uv','After treatment')}
 <p class="hint">The red curve shows treatment after laser writing, blue shows treatment before writing and grey shows the untreated sample. The red curve shows the largest current response in this comparison.</p>
 <h3>Baseline tests at five scan rates</h3>
 <p>I ran cyclic voltammetry on two bare samples using a 5 mM ferri/ferrocyanide probe in 0.1 M KCl. As I swept the voltage faster, the oxidation and reduction peaks grew.</p>
 <div class="chartbox">
 <div class="chart-head"><h4>Cyclic voltammetry</h4><div class="switch" role="group" aria-label="Sample"><button data-sample="S1" aria-pressed="true">S1</button><button data-sample="S2" aria-pressed="false">S2</button></div></div>
 <div class="meta" style="margin-top:18px">Relative current (%)</div><div id="chart"></div>
 <div class="rate"><label for="rate">Scan rate</label><output id="value" for="rate">200 mV/s</output></div>
 <input type="range" min="0" max="4" value="0" step="1" id="rate">
 <div class="rate-marks">${[200,300,400,500,800].map((s,j)=>`<button aria-label="${s} millivolts per second" data-rate="${j}">${s}</button>`).join('')}</div>
 <p class="hint">Orange shows the selected scan rate. These approximate curves come from Figure 4.2 in the full report. Each sample uses its own largest absolute current as 100%. The vertical scale is relative because the reported currents conflict with the original axis labels.</p>
 </div>
 <h4>S1 baseline at 200 mV/s</h4>
 <div class="stats"><div><strong>373.5 mV</strong>Peak separation</div><div><strong>205.25 µA</strong>Anodic peak current</div></div>
 <p class="hint">Reported in Table 4.1 of my May 2026 project report. These values apply only to S1 at 200 mV/s.</p>
 <h3>What I’d test next</h3><p>The post-treatment results varied between electrodes. I’d control the distance to the lamp, measure the water contact angle and repeat the tests over several weeks to check how long the change lasts.</p>
 <div class="actions"><a class="btn" download href="LIG-Full-Report.pdf">${icon('file')}Download full report</a></div>`);
 let sample='S1';const rates=[200,300,400,500,800];
 const range=$('#rate');
 function paint(){
  const k=+range.value;
  $('#value').textContent=rates[k]+' mV/s';range.setAttribute('aria-valuetext',rates[k]+' millivolts per second');
  const lines=CV[sample].map((d,i)=>path(d,i===k?'#ff8a40':'#868b92',i===k?3.2:1.6,i===k?'pathLength="100" class="draw"':'opacity=".48"'));
  const active=lines.splice(k,1)[0];
  $('#chart').innerHTML=diagram(`${sample}, relative current versus voltage at ${rates[k]} millivolts per second`,`<g transform="translate(42,6) scale(.98,1)">
  ${[-100,-50,0,50,100].map(y=>path('M30 '+(150-1.32*y)+'H510',y?'#2f3031':'#58595a',1)+label(21,155-1.32*y,y+'%','#bebfc0',15,'end')).join('')}
  ${[-.8,-.4,0,.4,.8].map(x=>path('M'+(270+300*x)+' 18V282','#2f3031',1)+label(270+300*x,306,x,'#bebfc0',15)).join('')}
  ${lines.join('')+active}${label(270,335,'Voltage (V)','#f0eeee',16)}
  </g>`,350);
  $$('.rate-marks button').forEach((b,j)=>b.setAttribute('aria-pressed',String(k===j)));
 }
 range.oninput=paint;$$('[data-rate]').forEach(b=>b.onclick=()=>{range.value=b.dataset.rate;paint()});
 $$('[data-sample]').forEach(b=>b.onclick=()=>{sample=b.dataset.sample;$$('[data-sample]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));paint()});
 paint();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,[data-dismiss]');if(!b)return;
 const d=b.dataset;
 if('close'in d||'dismiss'in d)b.closest('dialog').close();
 if('about'in d)showAbout();
 if('credits'in d)showCredits();
 if(d.mode){
  const auto=d.mode==='auto',car=$('#panel .botmobile'),control=$('#drive');
  $$('#panel [data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  control.parentElement.hidden=auto;
  if(auto){car.removeAttribute('style')}
  else{
   control.value=Math.round(parseFloat(getComputedStyle(car).offsetDistance))||48;
   car.style.animation='none';control.oninput=()=>car.style.offsetDistance=control.value+'%';control.oninput();
  }
 }
 if(d.project){
  showProject(d.project);
  if(d.jump)jumpTo(d.jump);
 }else if(d.jump)jumpTo(d.jump);
 if(d.edge)timeline(+d.edge);
 if(d.pic)showViewer('pic',d.pic);
 if(d.code)showViewer('code',d.code);
});
for(const box of [panel,viewer]){
 box.addEventListener('click',e=>{if(e.target!==box)return;const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()});
}
$('#copy').onclick=async()=>{
 const mail=$('.email a').textContent;
 try{await navigator.clipboard.writeText(mail);$('#status').textContent='Email copied'}
 catch{const r=document.createRange();r.selectNodeContents($('.email a'));const s=getSelection();s.removeAllRanges();s.addRange(r);$('#status').textContent=document.execCommand('copy')?'Email copied':'Email selected'}
 setTimeout(()=>$('#status').textContent='',2500);
};


