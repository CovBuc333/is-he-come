// Chris' #Shrewd Plan: an evidence wall tracking the targets Chris set in the group chat on 1 Jan 2027.
// Numbers and verdicts come from the same data as the rest of the dashboard, so they update by themselves.
(()=>{
const HIM='Chris Harrison',BOSS='Rich Walker';
// Fill this in when the league cup is decided in the final gameweeks: true if Chris wins it, false if not
const CUP_WON=null;
const IMG={cut30:[894,240],jan:[894,243],feb:[894,240],fumble:[880,191],track:[452,191],half:[797,235],ball:[894,424],mar:[799,234],may:[566,191],dbl:[715,334],risk:[894,242]};

const css=`
.wall{--ink:#23211e;--red:#c41e1e;position:relative;margin:10px -16px 0;padding:22px 12px 40px;overflow:hidden;color:var(--ink);font:17px/1.35 'Patrick Hand','Comic Sans MS',cursive;
 background:radial-gradient(75% 420px at 50% 120px,rgba(255,225,150,.5),transparent),radial-gradient(120% 60% at 50% 50%,transparent 55%,rgba(30,12,0,.5)),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.55' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .25 0 0 0 0 .13 0 0 0 0 .04 0 0 0 1.6 -.72'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E"),#a9773f}
.wall *{box-sizing:border-box}
.wall>svg.str{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;overflow:visible}
.wall h3,.wall p{margin:0}
.wall .mk{font-family:'Permanent Marker','Patrick Hand',cursive}
.wall .ty{font-family:'Special Elite','Courier New',monospace}
.ran{display:flex;flex-wrap:wrap;justify-content:center;gap:3px 2px;margin:4px 0 20px;position:relative;z-index:5}
.ran i{font-style:normal;display:inline-block;padding:3px 7px 2px;font-size:31px;line-height:1.1;box-shadow:1px 2px 3px rgba(0,0,0,.45)}
.ran u{flex-basis:100%;height:2px}
.ex{position:relative;padding:20px 14px 16px;margin:0 0 34px;width:92%;box-shadow:2px 5px 12px rgba(20,8,0,.5)}
.ex.rt{margin-left:auto}
.card{background:repeating-linear-gradient(transparent 0 25px,rgba(70,120,190,.22) 25px 26px),#f8f4e6}
.legal{background:repeating-linear-gradient(transparent 0 25px,rgba(70,120,190,.25) 25px 26px),#fbec94}
.news{background:#e9e2cf;clip-path:polygon(0 1%,9% 0,22% .8%,38% 0,57% .9%,74% 0,90% .8%,100% 0,99% 18%,100% 39%,99.2% 61%,100% 82%,99% 100%,83% 99.2%,64% 100%,47% 99%,28% 100%,11% 99.1%,0 100%,.9% 77%,0 52%,1% 27%)}
.graph{background:linear-gradient(rgba(60,140,110,.25) 1px,transparent 1px) 0 0/14px 14px,linear-gradient(90deg,rgba(60,140,110,.25) 1px,transparent 1px) 0 0/14px 14px,#f4f8ee;width:100%;padding:20px 8px 10px}
.pin{position:absolute;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff9a8d,#d32020 45%,#7c0b0b);box-shadow:2px 4px 3px rgba(0,0,0,.45);z-index:5}
.pin.t{top:4px;left:calc(50% - 8px)}.pin.b{bottom:-7px;left:calc(50% - 8px)}
.pin.bl{background:radial-gradient(circle at 35% 30%,#a9d2ff,#2264c4 45%,#0d2f66)}.pin.ye{background:radial-gradient(circle at 35% 30%,#fff3a8,#e6b21b 45%,#7d5c00)}
.ex .no{font-size:13px;color:#5c564b;display:block}
.ex h3{font-size:21px;line-height:1.15;margin:2px 0 10px}
.shot{display:block;position:relative;margin:4px auto 12px;padding:5px;background:#fff;box-shadow:1px 3px 7px rgba(0,0,0,.4);max-width:100%;width:fit-content}
.shot img{display:block;max-width:100%;height:auto}
.shot::before{content:'';position:absolute;top:-9px;left:calc(50% - 34px);width:68px;height:19px;background:rgba(238,222,160,.82);transform:rotate(-3deg);box-shadow:0 1px 2px rgba(0,0,0,.2);z-index:1}
.chk{display:flex;gap:10px;align-items:flex-start}
.chk svg{flex:none;width:40px;height:40px}
.chk b{font-weight:400;color:var(--red)}
.stamp{display:inline-block;margin:10px 0 0;padding:5px 11px 2px;border:3px solid;border-radius:5px;font-size:19px;letter-spacing:.06em;transform:rotate(-5deg);mix-blend-mode:multiply;color:#5d5a55}
.stamp.go{color:#b45a00}.stamp.ok{color:#16753a}.stamp.no2{color:#c41e1e}
.pair{display:flex;justify-content:space-between;margin:0 4px 34px;position:relative}
.pol{position:relative;width:40%;max-width:170px;background:#fbfaf5;padding:20px 9px 9px;text-align:center;font-size:17px;line-height:1.15;box-shadow:2px 5px 12px rgba(20,8,0,.5)}
.pol svg{display:block;width:100%;height:auto;margin-bottom:6px}.pol small{display:block;font-size:14px;color:#5c564b}
.tag{position:absolute;left:50%;top:60px;transform:translateX(-50%) rotate(-4deg);background:#e3c48d;padding:7px 9px 5px;text-align:center;z-index:6;box-shadow:1px 3px 6px rgba(0,0,0,.45);font-size:13px;line-height:1.1;min-width:68px}
.tag b{display:block;font-size:27px;font-weight:400;color:var(--red)}
.notes{display:flex;gap:7px;margin:0 0 34px;position:relative}
.st{flex:1;min-width:0;position:relative;padding:20px 6px 9px;text-align:center;font-size:15px;line-height:1.2;box-shadow:2px 5px 8px rgba(20,8,0,.42)}
.st b{display:block;font-weight:400;font-size:19px;line-height:1.15;margin-bottom:3px}.st em{font-style:normal;display:block;color:var(--red)}
.news{padding:28px 16px 30px}.news .pin.b{bottom:5px;left:30%}.news .pin.t{top:7px;left:64%}
.rs{display:inline-flex;flex-direction:column;align-items:center;gap:1px;margin:8px 0 3px;padding:5px 7px 3px;border:3px solid;border-radius:6px;color:#0f6b33;transform:rotate(-8deg);font-size:13px;line-height:1.1;text-transform:uppercase;mix-blend-mode:multiply;opacity:.9;
 -webkit-mask:radial-gradient(circle at 22% 78%,rgba(0,0,0,.45) 0 5%,#000 13%);mask:radial-gradient(circle at 22% 78%,rgba(0,0,0,.45) 0 5%,#000 13%)}
.rs svg{width:34px;height:29px}.rs i{display:block;font-style:normal;font-size:16px}.rs.bad{color:#b81616}.st:nth-child(2) .rs{transform:rotate(6deg)}
.news .hd{font-size:13px;text-align:center;border-bottom:3px double #3a352c;padding:6px 0 3px;margin-bottom:9px}
.news h3{font:700 25px/1.08 'Playfair Display',Georgia,serif;margin-bottom:8px}
.news p{font:15.5px/1.45 Georgia,serif;margin-bottom:9px}
.news mark,.ex mark{background:linear-gradient(100deg,transparent 1%,rgba(255,226,40,.8) 3% 97%,transparent 99%);color:inherit}
.scr{display:block;color:var(--red);font-size:20px;line-height:1.2;transform:rotate(-2deg);margin:6px 0 2px}
.chalk{position:relative;z-index:5;text-align:center;color:#fff6df;font-size:22px;line-height:1.2;text-shadow:0 2px 3px #4b2500;margin:0 0 22px}
.wall .foot{position:relative;z-index:5;background:#f8f4e6;padding:8px 12px;font-size:15px;box-shadow:1px 3px 6px rgba(0,0,0,.4)}
.sum{width:100%;padding-bottom:20px}.sum h3{text-align:center;font-size:25px}
.wall .sum button{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:5px 0;background:none;color:inherit;border:0;border-bottom:1px dashed rgba(35,33,30,.35);border-radius:0;box-shadow:none;font:inherit;text-align:left;cursor:pointer}
.sum button:focus-visible{outline:3px solid #2264c4}
.sum button svg{flex:none;width:30px;height:30px}.sum button span{flex:1;min-width:0;font-size:18px;line-height:1.15}.sum small{display:block;font-size:14px;color:#5c564b}
.sum em{font-style:normal;font-size:12px;color:#5d5a55;white-space:nowrap}.sum em.go{color:#a04f00}.sum em.ok{color:#16753a}.sum em.no2{color:#c41e1e}
.wall .sum .tot{text-align:center;font-size:20px;margin-top:12px;color:var(--red)}
.ex{scroll-margin-top:16px}
@media(min-width:600px){.wall{padding:28px 24px 48px;border-radius:14px;margin-inline:0}.ex{width:66%}.ex.graph,.ex.sum{width:100%;padding-inline:20px}.ran i{font-size:42px}.news{width:78%}.notes{width:88%;margin-inline:auto}.pair{margin-inline:40px}}
`;

// Cut-out ransom note lettering
const FONTS=["'Permanent Marker'","Georgia","'Special Elite'","Impact,sans-serif","'Playfair Display',serif","Arial Black,sans-serif"];
const PAP=[['#f6f1e0','#1c1c1c'],['#c41e1e','#fff'],['#191919','#ffe26a'],['#f4d64e','#191919'],['#dfe6ea','#163a7a'],['#fff','#b81616'],['#2c5d4a','#f6f1e0']];
const ransom=s=>[...s].map((c,i)=>c==='|'?'<u></u>':c===' '?'<span style="width:12px"></span>':`<i style="font-family:${FONTS[(i*5+2)%6]};background:${PAP[(i*3+1)%7][0]};color:${PAP[(i*3+1)%7][1]};transform:rotate(${[-7,4,-3,8,-5,2,6][i%7]}deg) translateY(${[0,3,-2,2,-3][i%5]}px)">${c}</i>`).join('');
const shot=(k,alt,r=0,w=100)=>`<span class="shot" style="transform:rotate(${r}deg);width:${w}%"><img src="plan/${k}.png" width="${IMG[k][0]}" height="${IMG[k][1]}" alt="${alt}"></span>`;
const box=s=>`<svg viewBox="0 0 40 40" role="img" aria-label="${{ok:'Achieved',no:'Missed'}[s]||'Not achieved yet'}" fill="none" stroke-linecap="round"><path d="M6 9L33 7L35 33L7 35Z" stroke="#23211e" stroke-width="2.6"/><path d="M5 11L34 8" stroke="#23211e" stroke-width="1.2"/>${s==='ok'?'<path d="M10 20L18 30L37 3" stroke="#16753a" stroke-width="5"/>':s==='no'?'<path d="M9 9L33 33M33 8L8 34" stroke="#c41e1e" stroke-width="4.5"/>':''}</svg>`;
const SUM=[['GW17 to GW19','3 Week Plan: cut Rich’s lead by 30'],['End of January','Within 50 of Rich'],['End of February','“There or there abouts”'],['March and April','Take the lead and extend it'],['May','On the beach'],['End of season','Win the double']];
const STAMP={ok:['ok','ACHIEVED'],no:['no2','MISSED'],go:['go','IN PROGRESS'],wait:['','NOT DUE YET']};
const face=(hat)=>`<svg viewBox="0 0 100 92" aria-hidden="true"><rect width="100" height="92" fill="#c9c2ae"/><path d="M12 92Q16 62 50 62Q84 62 88 92Z" fill="#3b3a38"/><ellipse cx="50" cy="45" rx="18" ry="22" fill="#55524c"/><text x="50" y="57" text-anchor="middle" font-size="30" fill="#c9c2ae" font-family="'Permanent Marker',cursive">?</text>${hat==='foil'?'<path d="M29 33L50 4L71 33Q50 41 29 33Z" fill="#dfe4e8" stroke="#7d868c"/><path d="M50 4L44 35M50 4L60 35M38 21L62 25M34 28L55 16" stroke="#98a2a8" fill="none"/>':'<path d="M30 30L27 8L40 19L50 4L60 19L73 8L70 30Z" fill="#e6b422" stroke="#8a6500"/><circle cx="50" cy="47" r="37" fill="none" stroke="#c41e1e" stroke-width="3"/><path d="M14 52Q18 85 55 84" fill="none" stroke="#c41e1e" stroke-width="2"/>'}</svg>`;

function board(){
 const c=names.indexOf(HIM),r=names.indexOf(BOSS);if(c<0||r<0)return '<p class="chalk">Waiting for the league data.</p>';
 const T=(i,g)=>tot[i][g-1],gap=g=>T(r,g)-T(c,g),top=g=>Math.max(...names.map((_,i)=>i===c?-1:T(i,g)))-T(c,g);
 const S=(i,g)=>g<=G?T(i,g)-T(i,g-1):null,pl=(n,w='point')=>`${n} ${w}${n===1?'':'s'}`;
 if(G<16)return '<p class="chalk">The plan starts after GW16.</p>';
 const now=gap(G),base=gap(16),cut=base-gap(Math.min(G,19));
 // Each verdict is settled by the gameweek that ends the period he named
 const st=(from,due,ok)=>G>=due?(ok()?'ok':'no'):G>=from?'go':'wait';
 const s1=st(17,19,()=>cut>=30),s2=st(20,23,()=>gap(23)<=50),s3=st(24,27,()=>top(27)<=20);
 const firstLead=()=>{for(let g=28;g<=33;g++)if(top(g)<0)return g;return 0};
 const s4=st(28,33,()=>{const f=firstLead();return f&&f<33&&top(33)<top(f)}),s5=st(34,37,()=>top(37)<=-50);
 const lw=G>=38?top(38)<0:null,s6=lw===false||CUP_WON===false?'no':lw&&CUP_WON?'ok':G>=34?'go':'wait';
 const all=[s1,s2,s3,s4,s5,s6],done=all.filter(s=>s==='ok').length,miss=all.filter(s=>s==='no').length;
 const ex=(n,title,key,alt,s,txt,cls,rot,w)=>`<section class="ex ${cls}" id="ex${n}" style="transform:rotate(${rot}deg)"><span class="pin t ${n%3===1?'bl':''}" data-s></span><span class="no ty">Exhibit ${'ABCDEF'[n]}</span><h3 class="mk">${title}</h3>${shot(key,alt,-rot*1.6,w)}<div class="chk">${box(s)}<div>${txt}</div></div><span class="stamp ty ${STAMP[s][0]}">${STAMP[s][1]}</span><span class="pin b" data-s></span></section>`;
 const L=names.indexOf('Lee Denny'),lee=L<0?0:T(L,G)-T(c,G);
 const t1=G>=19?`Cut Rich’s lead by 30 in GW17, 18 and 19. It went from ${base} to ${gap(19)}, so he cut <b>${cut}</b>.`:`Cut Rich’s lead by 30 in GW17, 18 and 19. It was ${base}, it's <b>${now}</b> now. ${cut} done, ${Math.max(0,30-cut)} to find in GW19.`;
 const t2=G>=23?`The gap to Rich after GW23 was <b>${gap(23)}</b>.`:`Gap must be 50 or less after GW23. It's ${now}, so <b>${now>50?now-50+' to go':'he is inside it for now'}</b>.`;
 const t3=G>=27?`He was <b>${top(27)>0?pl(top(27))+' off the top':'top'}</b> after GW27.`:`Ruling: within 20 points of the top after GW27.`;
 const t4=G>=33?`After GW33 he was <b>${top(33)>0?pl(top(33))+' behind':pl(-top(33))+' clear'}</b>.`:`Top of the league, with a growing lead, by GW33. From ${nth(ranks[G-1][c]+1)} in a league of ${N}.`;
 const t5=G>=37?`Going into GW38 he was <b>${top(37)>0?pl(top(37))+' behind':pl(-top(37))+' clear'}</b>.`:`Ruling: 50 or more clear going into GW38. ${now>0?`He is currently ${now} behind. Pack a coat.`:'Sun cream on standby.'}`;
 const t6=`League: <b>${lw===null?'open':lw?'WON':'lost'}</b><br>Cup in the final weeks: <b>${CUP_WON===null?'open':CUP_WON?'WON':'lost'}</b>`;
 // Graph: his gap to Rich against the line the plan needs
 const W=360,H=250,x=g=>34+(g-10)*(W-48)/23,y=v=>44+v*(H-76)/115;
 const act=[];for(let g=10;g<=Math.min(G,33);g++)act.push([x(g),y(gap(g))]);
 const goal=[[16,base],[19,base-30],[23,50],[27,20],[33,-12]],e=act[act.length-1];
 const graph=`<svg viewBox="0 0 ${W} ${H}" style="display:block;width:100%" role="img" aria-label="Chris' gap to Rich by gameweek against the plan" font-family="'Patrick Hand',cursive" font-size="13"><line x1="30" x2="${W-6}" y1="${y(0)}" y2="${y(0)}" stroke="#23211e" stroke-width="2"/><text x="34" y="${y(0)-6}" font-size="15">RICH IS UP HERE</text>${[25,50,75,100].map(v=>`<text x="27" y="${y(v)+4}" text-anchor="end">−${v}</text>`).join('')}${[10,13,16,19,23,27,33].map(g=>`<text x="${x(g)}" y="${H-8}" text-anchor="middle">${g}</text>`).join('')}<polyline points="${goal.map(([g,v])=>x(g)+','+y(v)).join(' ')}" fill="none" stroke="#c41e1e" stroke-width="2.4" stroke-dasharray="7 5"/><path d="M${x(33)-11} ${y(-12)+1}L${x(33)} ${y(-12)}L${x(33)-6} ${y(-12)+11}" stroke="#c41e1e" stroke-width="2.4" fill="none"/>${goal.slice(1,4).map(([g,v],i)=>`<ellipse cx="${x(g)}" cy="${y(v)}" rx="10" ry="9" fill="none" stroke="#c41e1e" stroke-width="2"/><text x="${x(g)+13}" y="${y(v)+15}" fill="#c41e1e" font-size="15">${['−'+(base-30),'−50','−20'][i]}</text>`).join('')}<polyline points="${act.map(p=>p.join()).join(' ')}" fill="none" stroke="#1d3f94" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${e[0]}" cy="${e[1]}" r="5" fill="#1d3f94"/><text x="${x(10)+12}" y="${y(gap(10))+1}" fill="#1d3f94" font-size="15">−${gap(10)}!</text><text x="${x(16)-6}" y="${y(base)+17}" fill="#1d3f94" font-size="15" text-anchor="end">what happened??</text></svg><div style="display:flex;gap:16px;justify-content:center;font-size:15px"><span style="color:#1d3f94">━ actual gap</span><span style="color:#c41e1e">╍ the plan</span></div>`;
 // Commentary
 const w17=S(c,17)-S(r,17),w18=S(c,18)-S(r,18),pace=((base-now)/(G-16)).toFixed(1),beat=d=>d>0?`beat Rich by ${d}`:d<0?`lost to Rich by ${-d}`:'drew with Rich';
 // Rubber stamp: a tick if he beat Rich that week, a cross if he didn't
 const mark=d=>`<span class="rs ty ${d>0?'':'bad'}" role="img" aria-label="${beat(d)}"><svg viewBox="0 0 40 34" aria-hidden="true"><path d="${d>0?'M5 18L15 29L36 4':'M7 5L33 30M33 4L8 31'}" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${d>0?'Beat Rich':d<0?'Lost':'Drew'}${d?`<i>by ${Math.abs(d)}</i>`:''}</span></span>`;
 const note=(h,g,col,rot)=>`<div class="st" style="background:${col};transform:rotate(${rot}deg)"><span class="pin t ye" data-s></span><b class="mk">GW${g}</b>${h}${S(c,g)===null?'<em>still playing</em>':`<em>${S(c,g)} v ${S(r,g)}</em>${mark(S(c,g)-S(r,g))}`}${g===19?'<span class="pin b" data-s></span>':''}</div>`;
 const p1=G<19?`<h3>${cut>=20?'Rattled? Leader’s cushion shrinks':cut>0?'Small dent in leader’s cushion':'Leader’s cushion untouched'}</h3><p>He ${w17>0===w18>0?'':'had a mixed start. He '}${beat(w17)} in GW17${G>=18?`, then ${w17>0&&w18>0?'by '+w18:beat(w18)} in GW18${cost[c][17]?`, even after a ${cost[c][17]}-point hit`:''}`:''}. <mark>That's ${cut} of the 30 he wanted.</mark></p><p>“Well on track”, says a man ${now} points behind. ${G>=18?'That’s two chips burned, and it':'It'} now all rests on a Free Hit: he must beat Rich by ${Math.max(0,30-cut)} or more in GW19.</p>`
  :cut>=30?`<h3>He actually did it</h3><p>Phase one is complete. <mark>He asked for 30 and took ${cut}</mark>, leaving the gap at ${gap(19)}. It only took three chips. He will be unbearable.</p>`:cut>0?`<h3>Close, but no cigar</h3><p>Phase one fell short. <mark>He asked for 30 and got ${cut}</mark>, leaving the gap at ${gap(19)}. Three chips, and he still missed a target he set himself.</p>`:`<h3>Three chips, no progress</h3><p>Phase one failed. <mark>He spent three chips and the gap went from ${base} to ${gap(19)}.</mark> Some would call that a donation.</p>`;
 const need=now-50,wk=23-G;
 const p3=G<23?`<h3>Next stop: January</h3><p>${need>0?`He needs to take another ${pl(need)} off Rich in ${pl(wk,'gameweek')}, about ${(need/wk).toFixed(1)} a week. ${pace>0?`Since GW16 he has averaged ${pace}, with chips helping.`:'Since GW16 he has not closed the gap at all, and that was with chips.'}`:`He is already inside 50. Now he has to stay there until GW23.`}</p><p>The catch: <mark>everyone gets a new set of chips from GW20</mark>, so Rich stops being an open goal. “Half a season to go” is what you say when the first half went badly.</p>`
  :`<h3>Where it stands now</h3><p>The gap to Rich is ${now>0?pl(now):'gone: he is '+pl(-now)+' ahead'} after GW${G}. Targets met so far: ${done}. Missed: ${miss}.</p>`;
 const verdict=now<=0?'He was right. Nobody will hear the end of it.':miss>=2?'All string, no plan.':s1==='no'?'Not shrewd. Just loud.':s1==='ok'?'Annoyingly shrewd. So far.':'Big talk for '+nth(ranks[G-1][c]+1)+' out of '+N+'.';
 return `<svg class="str" aria-hidden="true"></svg>
<div class="ran" role="heading" aria-level="2" aria-label="Chris' #Shrewd Plan">${ransom("CHRIS'|#SHREWD|PLAN")}</div>
<div class="pair"><div class="pol" style="transform:rotate(-4deg)"><span class="pin t" data-p="0"></span>${face('foil')}Chris<small>self-styled mastermind</small><span class="pin b" data-p="2" style="bottom:-6px"></span></div><div class="tag ty">the gap<b class="mk">${Math.abs(now)}</b>after GW${G}</div><div class="pol" style="transform:rotate(3deg)"><span class="pin t" data-p="1"></span>${face('crown')}Rich<small>the target</small></div></div>
<section class="ex legal sum" style="transform:rotate(.5deg)"><span class="pin t ye" data-s></span><h3 class="mk">The master plan</h3>${SUM.map(([w,t],i)=>`<button type="button" data-ex="${i}">${box(all[i])}<span>${t}<small>${w}</small></span><em class="ty ${STAMP[all[i]][0]}">${STAMP[all[i]][1]}</em></button>`).join('')}<p class="tot mk">${done} of 6 done${miss?`, ${miss} missed`:''}</p><span class="pin b" data-s></span></section>
${ex(0,'Phase one: the 3 Week Plan','cut30','Chris: My target was to cut Rich’s lead by 30 points across the 3 weeks',s1,t1,'card',-1.2)}
<div class="notes">${note('Wildcard',17,'#ffe96b',-3)}${note('Bench Boost',18,'#ffb3c8',2)}${note('Free Hit',19,'#a8e6b0',-2)}</div>
<section class="ex news rt" style="transform:rotate(1deg)"><span class="pin t bl" data-s></span><span class="pin b" data-s></span><div class="hd ty">THE SHREWD TIMES · the approach</div><h3>Strike while he’s empty</h3><p>Rich had used all four of his first-half chips by GW16. Chris still had three. He has played one in every week of phase one, when <mark>Rich has nothing left to answer with.</mark></p><p>Credit where it’s due, that bit is shrewd. It may also be the only bit.</p>${shot('risk','Chris: There’s some big risks in my team - that I can promise you',-1.5)}${shot('fumble','Rich: Can’t wait to see this free hit fumble',1.2)}${shot('ball','Chris, replying to Rich saying many players will be rested: This comment shows how little you know about ball',-1)}</section>
<section class="ex news" style="transform:rotate(-1deg)"><span class="pin t" data-s></span><span class="pin b ye" data-s></span><div class="hd ty">THE SHREWD TIMES · progress</div>${p1}${shot('track','Chris: Well on track',-2,60)}</section>
<section class="ex graph" style="transform:rotate(.6deg)"><span class="pin t ye" data-s></span><h3 class="mk" style="text-align:center">It’s all connected</h3>${graph}<span class="pin b bl" data-s></span></section>
<section class="ex legal rt" style="transform:rotate(1.6deg)"><span class="pin t bl" data-s></span><span class="pin b" data-s></span><h3 class="mk">What he’s not telling you</h3><p>He was only <mark>${gap(10)} behind after GW10</mark>. By GW15 it was ${gap(15)}. Then Rich scored ${S(r,16)} in GW16 and it hit ${base}.</p><p style="margin-top:8px">So hitting 30 on the nose gets him back to ${base-30}. <mark>That’s ${base-30-gap(15)} worse than GW15.</mark> A masterplan to nearly undo his own mess.</p>${lee>0?`<p style="margin-top:8px">And nothing in the plan about Lee, who is ${lee} ahead of him.</p>`:''}<span class="scr mk">COINCIDENCE??</span></section>
${ex(1,'Within 50 by the end of January','jan','Chris: The end of Jan plan is to be within 50 of you',s2,t2,'card',1.2)}
<section class="ex news rt" style="transform:rotate(-.8deg)"><span class="pin t ye" data-s></span><span class="pin b" data-s></span><div class="hd ty">THE SHREWD TIMES · the outlook</div>${p3}${shot('half','Chris: Half a season to go. We’re locking in.',1.5,88)}</section>
${ex(2,'“There or there abouts” by the end of February','feb','Chris: End of Feb I want to be there or there abouts',s3,t3,'legal',-1)}
${ex(3,'March and April: take the lead','mar','Chris: March/April take the lead and extend',s4,t4,'card rt',1.4,89)}
${ex(4,'May: the beach','may','Chris: May - on the beach',s5,t5,'legal',-1.5,62)}
${ex(5,'Win the double','dbl','Chris, replying to his own message about May: Look at winning the double',s6,t6,'card rt',1,80)}
<p class="chalk mk">Verdict: ${verdict}</p>
<p class="foot">Gaps are to Rich unless it says otherwise. Updates with the dashboard, and only counts finished gameweeks.</p>`}

// Red string from pin to pin, measured from where the pins really are
function strings(){
 const w=document.querySelector('.wall'),s=w&&w.querySelector('svg.str');if(!s||!w.offsetWidth)return;
 const o=w.getBoundingClientRect(),at=e=>{const b=e.getBoundingClientRect();return[b.left-o.left+b.width/2,b.top-o.top+b.height/2]};
 const line=(a,b,sag=10)=>{const[p,q]=[at(a),at(b)],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2+sag,d=`M${p}Q${mx} ${my} ${q}`;return`<path d="${d}" transform="translate(2 4)" stroke="rgba(0,0,0,.28)" stroke-width="2.6"/><path d="${d}" stroke="#d11a1a" stroke-width="2.4"/><path d="${d}" stroke="#ff7a6e" stroke-width=".8" stroke-dasharray="3 4"/>`};
 const P=[...w.querySelectorAll('[data-p]')].sort((a,b)=>a.dataset.p-b.dataset.p),N=[...w.querySelectorAll('[data-s]')];let h='';
 if(P.length===3){h+=line(P[0],P[1],26);h+=line(P[2],N[0],8)}
 // Join each pin to the next one that is not on the same piece of paper, so strings cross the gaps and not the writing
 for(let i=0;i+1<N.length;i++)if(N[i].parentNode!==N[i+1].parentNode)h+=line(N[i],N[i+1],7);
 s.innerHTML=`<g fill="none" stroke-linecap="round">${h}</g>`}

const nth=n=>n+(['','st','nd','rd'][n]||'th');
let ready=false;
window.shrewdPlan=()=>{
 const v=document.getElementById('v4');
 if(!ready){ready=true;
  const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Permanent+Marker&family=Playfair+Display:wght@700&family=Special+Elite&display=swap';document.head.append(l);
  const s=document.createElement('style');s.textContent=css;document.head.append(s);
  v.innerHTML='<div class="wall"></div>';new ResizeObserver(strings).observe(v.firstChild)}
 v.onclick=e=>{const b=e.target.closest('[data-ex]');if(b)document.getElementById('ex'+b.dataset.ex).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
 v.firstChild.innerHTML=board();strings()};
})();
