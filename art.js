// Inline diagrams are illustrative. The voltammetry traces are digitised separately.
let svgN=0;
const diagram=(name,body,h=275)=>`<svg role="img" aria-label="${name}" viewBox="0 0 580 ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const label=(x,y,str,color='#cdc6bd',size=15,align='middle')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-family="Plex,monospace" text-anchor="${align}">${str}</text>`;
const path=(d,c='#e78143',w=2,attr='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" ${attr}/>`;
function electrode(){
 const n=++svgN;
 const contact=`M-32 134V102H-29V-89L-14 -95 M-13 134V101H-9V-78 M24 134V104H21V-108A31 31 0 0 0-34-111`;
 const pattern=`M-36 135V-93L-22-99 M-5 135V-88 M27 135V-106A32 32 0 0 0-37-109`;
 return diagram('Illustration of the three-electrode layout on amber polyimide film',`
 <defs>
  <linearGradient id="film${n}" x2=".88" y2=".42"><stop stop-color="#9d3909"/><stop offset=".26" stop-color="#dd6417"/><stop offset=".58" stop-color="#ffa02a"/><stop offset=".89" stop-color="#b54206"/><stop offset="1" stop-color="#fc8420"/></linearGradient>
  <linearGradient id="ink${n}" x2=".5" y2="1"><stop stop-color="#171414"/><stop offset=".4" stop-color="#35251b"/><stop offset=".7" stop-color="#0f1011"/><stop offset="1" stop-color="#332719"/></linearGradient>
  <pattern id="etch${n}" patternUnits="userSpaceOnUse" width="4" height="4"><path d="M0 0V4" stroke="#190600" opacity=".24"/></pattern>
  <g id="strip${n}"><rect x="-60" y="-163" width="120" height="326" fill="url(#film${n})" stroke="#ffae5b" rx="3"/>
   <g stroke="url(#ink${n})" stroke-linecap="butt"><path d="${pattern}" stroke-width="15"/><circle cx="-5" cy="-103" r="13" fill="url(#ink${n})"/>
   <path d="M-36 100V151M-5 100V151M27 100V151" stroke-width="24"/></g>
   <rect x="-60" y="-163" width="120" height="326" fill="url(#etch${n})"/><path d="M-58 159V-161H57" stroke="#ffe0a4" opacity=".65"/></g>
 </defs>
 <g transform="translate(297 232) rotate(26) skewX(-8)">
   <use href="#strip${n}" transform="translate(-142 18)" opacity=".24"/><use href="#strip${n}" transform="translate(142 -18)" opacity=".36"/>
   <use href="#strip${n}"/><path d="${pattern}" stroke="#fff1ad" stroke-width="3.6" pathLength="100" stroke-dasharray="2 98" class="laser" style="filter:drop-shadow(0 0 7px #ff4000)"/>
 </g>
 <g stroke="#ffc295" stroke-width="1"><path d="M348 135L288 75H128M230 312L287 369H460"/><circle cx="348" cy="135" r="4" fill="#fff"/><circle cx="230" cy="312" r="4" fill="#fff"/></g>
 ${label(128,61,'Working electrode','#f7dfc7',15,'start')}${label(460,396,'Polyimide film','#f7dfc7',15,'end')}`,460);
}
function pipeline(){
 const n=++svgN;
 return diagram('Illustrative instruction schedule. A later instruction finishes first, then the reorder buffer releases results in order.',`
 <defs><linearGradient id="bus${n}"><stop stop-color="#4a413b"/><stop offset=".51" stop-color="#a36035"/><stop offset="1" stop-color="#504136"/></linearGradient></defs>
 ${['Issue','Execute','ROB','Commit'].map((s,i)=>label([69,227,377,507][i],49,s,'#bcbab6',16)).join('')}
 ${[0,1,2].map((r)=>`<g transform="translate(0 ${r*55})">
 <rect x="40" y="76" width="61" height="34" rx="5" stroke="#985e38" fill="#291c14"/>${label(70,99,['LD','ADD','XOR'][r],'#ffae74')}
 ${path('M101 93H479','url(#bus'+n+')',1.5)}
 <rect x="346" y="76" width="63" height="34" rx="4" stroke="#605a54" fill="#141414"/>${label(377,99,'#'+r,'#b5b0a9',15)}
 <rect x="480" y="76" width="55" height="34" rx="5" stroke="#725a49" fill="#171615"/>${path('M500 93l6 6 12-13','#ff904b',2)}
 <rect x="${[131,247,207][r]}" y="77" width="${[174,65,105][r]}" height="32" rx="4" fill="${r?'#432416':'#201e1c'}" stroke="${r?'#fc8641':'#695244'}"/>
 ${label([218,280,260][r],98,['waiting on data','ALU','ALU'][r],r?'#ffb47e':'#b2aba6',14)}
 <rect class="token tkn${r}" width="12" height="12" x="103" y="87" rx="3" fill="#ff9a4d" style="filter:drop-shadow(0 0 6px #fd6b0b)"/>
 </g>`).join('')}`)
}
function amplifier(){
 return diagram('Conceptual two-stage amplifier, Miller feedback capacitor and illustrative frequency response',`
 ${path('M112 76L112 200L218 138Z M270 91V185L357 138Z','#ed8b4a',2.3,'fill="#261b14"')}
 ${path('M56 110H112 M56 166H112 M218 138H270 M357 138H401 M244 138V47H299 M310 47H378V138 M299 31V63 M310 31V63','#d5c3aa',1.8)}
 ${label(128,117,'+','#ff9c50',23)}${label(128,172,'−','#ff9c50',23)}
 ${label(79,95,'Vin+') }${label(79,193,'Vin−')}${label(270,36,'Cc','#ff9f56')}
 ${label(153,144,'A₁','#ff9f56',20)}${label(303,144,'A₂','#ff9f56',20)}
 <circle cx="244" cy="138" r="4" fill="#ffa75d"/><circle cx="378" cy="138" r="4" fill="#ffa75d"/>
 ${path('M422 79V196H535 M422 137H535 M475 80V195','#514339',1.4)}
 ${path('M422 92H449Q466 92 474 107L496 141L531 183','#ff9343',3,'pathLength="100" class="sweep"')}
 ${label(478,224,'Gain / log f','#ada294',14)}
 ${label(148,234,'Input stage','#bdb4ac')}${label(301,234,'Gain stage','#bdb4ac')}`)
}
function bottle(){
 const n=++svgN;
 return diagram('Cutaway illustration showing the sensor compartment below the bottle and a UV-C treatment stage',`
 <defs><linearGradient id="water${n}" x2="1" y2="1"><stop stop-color="#5c9afb"/><stop offset=".5" stop-color="#192a52"/><stop offset="1" stop-color="#4976c9"/></linearGradient></defs>
 <rect x="241" y="31" width="98" height="215" rx="22" fill="#151e29" stroke="#849ab2" stroke-width="2"/>
 <rect x="248" y="45" width="84" height="144" rx="10" fill="url(#water${n})" class="water"/>
 <rect x="236" y="22" width="108" height="31" rx="8" fill="#2f3031" stroke="#9a9c9e"/>
 <rect x="237" y="189" width="106" height="61" rx="10" fill="#202022" stroke="#888"/>
 <rect x="261" y="204" width="58" height="27" fill="#0e1116" stroke="#526a87" rx="3"/>
 ${path('M273 218H279L283 211L290 225L296 216H306','#86bdff',1.8)}
 ${path('M256 61V176 M324 61V176','#839cff',3,'class="uv"')}
 ${path('M254 87H202L177 62H67 M311 184H377L405 156H535 M271 204H212L182 174H79','#d17b40',1.3)}
 ${label(127,47,'UV-C stage')}${label(471,141,'Turbidity')}${label(126,160,'TDS probe')}
 <g fill="#ff9554"><circle cx="254" cy="87" r="4"/><circle cx="311" cy="184" r="4"/><circle cx="271" cy="204" r="4"/></g>`)
}
function robot(){
 return diagram('Plan view of a robot navigating between obstacles using ultrasonic ranging',`
 <g stroke="#493e37" fill="#1d1c1b" stroke-width="2">
 <rect x="68" y="45" width="90" height="54" rx="6"/><rect x="230" y="163" width="91" height="72" rx="6"/><rect x="416" y="38" width="101" height="56" rx="6"/></g>
 ${path('M48 192H123Q153 192 179 166L231 114Q248 97 273 97H319Q339 97 362 120L401 159Q422 180 441 180H537','#be7c4b',2,'stroke-dasharray="6 8"')}
 <g class="botmobile">
 <g transform="translate(-39,-27)">
 <rect x="0" y="0" width="77" height="54" rx="8" fill="#433225" stroke="#fd9445" stroke-width="2"/>
 <g fill="#15171a" stroke="#aaa29d" stroke-width="1.5">${[0,1,2,3].map(i=>`<rect x="${i%2?45:4}" y="${i<2?-7:47}" width="26" height="14" rx="4"/>`).join('')}</g>
 <rect x="21" y="12" width="34" height="30" rx="2" fill="#191919" stroke="#ba8765"/>
 ${path('M27 17V38M32 17V38M47 17V38','#e69753',1)}
 <g fill="#ffac61"><circle cx="75" cy="16" r="5"/><circle cx="75" cy="38" r="5"/></g>
 <g stroke-width="2" stroke="#ff9a49" fill="none" class="radar">${[16,32,48].map(i=>`<path d="M${75+i} ${21-i*.6}q${i*.7} ${i*.6+6} 0 ${i*1.2+12}"/>`).join('')}</g>
 </g></g>`)
}
const art={core:pipeline,amp:amplifier,bottle,robot};

