import"./modulepreload-polyfill-B5Qt9EMX.js";const eo={fd:{label:"BANK FD",rate:.003,vol:0,min:0},mf:{label:"MUTUAL FUND",rate:.0055,vol:0,min:0},bond:{label:"BONDS",rate:.0038,vol:0,min:0},equity:{label:"STOCKS",rate:.0075,vol:.025,min:0},reit:{label:"REIT",rate:.005,vol:.004,min:0},fno:{label:"F&O",rate:0,vol:0,min:0},aif:{label:"AIF",rate:.01,vol:.01,min:100}},Vp=s=>s<=1?["fd","mf"]:s===2?["fd","mf","bond","equity"]:s===3?["fd","mf","bond","equity","reit","fno"]:["fd","mf","bond","equity","reit","fno","aif"],Wp=.3,af={magnet:7,shield:12,sip:8},Xl={coin:{good:!0,title:"Coins",line:"Your money. Grab as many as you can.",move:"Swipe ← → to grab"},gate:{good:!0,title:"INVEST gate",line:"Bank your coins here. Banked money grows and The Melt can’t touch it.",move:"Run through it"},sale:{good:!1,title:"SALE stall",line:"Impulse buys. They grab your idle coins.",move:"Swerve to another lane"},fee:{good:!1,title:"FEE bar",line:"Fees quietly nibble your money.",move:"Swipe ↑ to jump it"},scooter:{good:!1,title:"Traffic",line:"Crash and you drop coins, and The Melt catches up.",move:"Swerve, or swipe ↑ to jump bikes and cars"},booster:{good:!0,title:"Boosters",line:"🧲 pulls in coins · 🛡️ FD Shield blocks one hit · 🔁 SIP banks for you.",move:"Grab them!"}},jp=13,xi=2.4,Si=["taxi","car","auto","rider","rider","car","taxi","bus"],of=new Set(["taxi","car","rider","bike"]),Yi=440,Co=s=>Math.round(220*Math.pow(1+.3*(s-1),1.3)/10)*10,mo=5,qp=.045,Yl=.62,Kl=1.5,Xp=1.5,cf=130;function Kh(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Yp(s=new Date){const e=new Date(s.getTime()+198e5);return e.getUTCFullYear()*1e4+(e.getUTCMonth()+1)*100+e.getUTCDate()}function lf(s,e=!1){const t={time:0,speed:16,distance:0,lane:0,laneX:0,laneV:0,jumpT:0,pocket:0,banked:0,gap:.62,coins:0,melted:0,hits:0,banks:0,over:!1,outcome:null,level:1,levelSaved:0,streak:0,ents:[],nextRowAt:14,nextGateAt:52,nextId:1,events:[],rng:Kh(s),rng2:Kh(s^1540483477),holdings:{},invested:{},lost:{fee:0,sale:0,scooter:0,fno:0},hurtT:0,leap:!1,boost:{magnet:0,shield:0,sip:0},autoBankT:0,boostMeter:.35,burstT:0,walkthrough:!1,spot:null,spotsSeen:[],timeScale:1};for(t.walkthrough=e;t.nextRowAt<cf;)uf(t);return t}function Ri(s,e){if(s.over)return;if(e==="jump"){s.jumpT<=0&&(s.jumpT=Yl,s.events.push({kind:"jump"}));return}const t=Math.max(-1,Math.min(1,s.lane+(e==="left"?-1:1)));t!==s.lane&&(s.lane=t,s.events.push({kind:"lane"}))}function hf(s){if(s.jumpT<=0)return s.leap=!1,0;const e=s.leap?Kl:Yl,t=1-s.jumpT/e;return(s.leap?4.2:Xp)*(1-Math.abs(2*t-1)**3)}const mn=(s,e,t,n,i={})=>{const r=Math.floor(s.rng()*8),a=e==="gate"?(()=>{const o=Vp(s.level);return o[r%o.length]})():void 0;s.ents.push({id:s.nextId++,kind:e,lane:t,z:n,done:!1,variant:r,...a?{asset:a}:{},...i})},jo=s=>Object.values(s.holdings).reduce((e,t)=>e+(t??0),0);function uf(s){const e=s.nextRowAt-s.distance,t=s.rng,n=Math.floor(t()*3)-1,i=df(s),r=Math.ceil(s.nextRowAt/Yi)*Yi;if(r-s.nextRowAt<34){s.ents.some(l=>l.kind==="chasm"&&Math.abs(l.z+s.distance-r)<1)||mn(s,"chasm",0,r-s.distance),s.nextRowAt=r+18;return}if(r-s.nextRowAt<70&&r-s.nextRowAt>=34&&!s.ents.some(l=>l.kind==="gate"&&Math.abs(l.z+s.distance-(r-40))<3)){mn(s,"gate",n,r-40-s.distance);for(let l=1;l<=4;l++)mn(s,"coin",n,r-40-s.distance-l*2.6)}if(Math.abs(s.nextRowAt-(r-40))<10){s.nextRowAt=r-40+10;return}if(s.nextRowAt>=s.nextGateAt){mn(s,"gate",n,e);for(let l=1;l<=3;l++)mn(s,"coin",n,e-l*2.6);s.nextGateAt+=62+t()*26,s.nextRowAt+=16;return}const a=s.level===1?s.nextRowAt:1/0;if(a<110){const l=4+Math.floor(t()*3);for(let h=0;h<l;h++)mn(s,"coin",n,e+h*2.4);s.nextRowAt+=l*2.4+7;return}if(t()<.5-i*.1){const l=4+Math.floor(t()*3),h=t()<.3&&s.nextRowAt+l*2.4+14<s.nextGateAt;for(let u=0;u<l;u++)mn(s,"coin",n,e+u*2.4);h?mn(s,"fee",n,e+l*2.4+2):a>150&&s.nextRowAt+l*2.4+14<s.nextGateAt&&t()<.22&&mn(s,["magnet","shield","sip"][Math.floor(t()*3)],n,e+l*2.4+2.4),s.nextRowAt+=l*2.4+(h?8:6);return}if(s.nextGateAt-s.nextRowAt<14){for(let l=0;l<3;l++)mn(s,"coin",n,e+l*2.4);s.nextRowAt=s.nextGateAt;return}const o=a<190?["fee"]:a<270?["fee","sale"]:["sale","fee","scooter","scooter"],c=o[Math.floor(t()*o.length)];if(mn(s,c,n,e,c==="scooter"?{speed:5+t()*3}:{}),a>300&&t()<.35+i*.35){const h=[-1,0,1].filter(f=>f!==n)[Math.floor(t()*2)],u=o[Math.floor(t()*o.length)];mn(s,u,h,e+(t()<.5?0:5),u==="scooter"?{speed:5+t()*3}:{});const d=[-1,0,1].find(f=>f!==n&&f!==h);mn(s,"coin",d,e),mn(s,"coin",d,e+2.4)}s.nextRowAt+=12+t()*6-i*4}function qo(s,e){if(s.boost.shield>0){s.boost.shield=0,s.hurtT=.2,s.events.push({kind:"blocked"});return}const t=e==="sale"?.35:e==="scooter"?.3:.2,n=Math.max(s.pocket*t,e==="fee"?3:4),i=Math.min(n,s.pocket);s.pocket-=i,s.lost[e]+=i,s.gap-=e==="fee"?.1:.17,s.hits++,s.streak=0,s.hurtT=.5,s.events.push({kind:e,amount:Math.round(i)})}function go(s,e){if(s.over)return;const t=Math.min(e,.05);$p(s);const n=s.spot?0:1;s.timeScale+=(n-s.timeScale)*Math.min(1,t*7),Math.abs(n-s.timeScale)<.02&&(s.timeScale=n);const i=t*s.timeScale;if(i<=0)return;s.time+=i;const r=df(s);s.burstT=Math.max(0,s.burstT-i),s.speed=16+16*r+(s.burstT>0?12:0),s.burstT>0&&(s.gap+=.05*i);const a=s.speed*i;s.distance+=a,s.jumpT=Math.max(0,s.jumpT-i),s.hurtT=Math.max(0,s.hurtT-i);{const h=Math.min(i,.03333333333333333);s.laneV+=(30*30*(s.lane-s.laneX)-2*30*s.laneV)*h,s.laneX+=s.laneV*h,Math.abs(s.lane-s.laneX)<.002&&Math.abs(s.laneV)<.05&&(s.laneX=s.lane,s.laneV=0)}const o=s.pocket*qp*i;s.pocket-=o,s.melted+=o;for(const l of Object.keys(s.holdings)){const h=eo[l],u=s.holdings[l]??0;if(!u)continue;const d=h.vol?(s.rng2()*2-1)*h.vol*Math.sqrt(i)*3:0;s.holdings[l]=Math.max(0,u*(1+h.rate*i+d))}if(s.banked=jo(s),s.boost.magnet=Math.max(0,s.boost.magnet-i),s.boost.sip=Math.max(0,s.boost.sip-i),s.boost.shield=Math.max(0,s.boost.shield-i),s.boost.sip>0&&(s.autoBankT+=i,s.autoBankT>=1&&s.pocket>=1)){s.autoBankT=0;const l=s.pocket;s.holdings.mf=(s.holdings.mf??0)+l,s.invested.mf=(s.invested.mf??0)+l,s.banked=jo(s),s.levelSaved+=l,s.pocket=0,s.gap+=.015,s.events.push({kind:"autoBank",amount:Math.round(l)})}s.gap-=(.018+.03*r+Math.min(s.pocket,150)*12e-5)*i;const c=hf(s)>.55;for(const l of s.ents){if(l.done){l.z-=a;continue}if(l.z-=a-(l.speed??0)*i,l.speed&&l.z>8){const u=(d,f,g)=>s.ents.some(b=>b!==l&&!b.done&&b.lane===d&&b.kind!=="coin"&&b.z>l.z+f&&b.z<l.z+g);if(u(l.lane,0,9)){const d=[l.lane-1,l.lane+1].filter(f=>f>=-1&&f<=1&&!u(f,-6,12));if(d.length)l.lane=d[0];else{const f=s.ents.find(g=>g!==l&&!g.done&&g.lane===l.lane&&g.kind!=="coin"&&g.z>l.z&&g.z<l.z+9);l.z=Math.min(l.z,f.z-7)}}}if(l.z>.7||l.z<-.7)continue;if(l.kind==="chasm"){l.done=!0;const u=Co(s.level);if(s.levelSaved>=u)s.levelSaved=0,s.jumpT=Kl,s.leap=!0,s.level++,s.gap=Math.min(1,s.gap+.25),s.events.push({kind:"leap",amount:u}),s.events.push({kind:"levelUp",amount:s.level});else{s.over=!0,s.outcome="fell",s.events.push({kind:"fell",amount:u});return}continue}const h=l.kind==="coin"&&s.boost.magnet>0?2.5:.45;if(!(Math.abs(l.lane-s.laneX)>h))switch(l.kind){case"coin":l.done=!0,s.streak++;const u=s.streak>=24?3:s.streak>=10?2:1;(s.streak===10||s.streak===24)&&s.events.push({kind:"combo",amount:u}),s.pocket+=mo*u,s.coins++,s.gap+=.0015,s.events.push({kind:"coin",amount:mo});break;case"gate":{l.done=!0;const d=l.asset??"fd";let f=s.pocket;if(d==="aif"&&f<eo.aif.min){s.events.push({kind:"aifMin",amount:eo.aif.min,asset:d});break}if(d==="fno"&&f>0){const g=s.rng2()<Wp,b=g?f*2:f*.35;s.events.push({kind:"fno",amount:Math.round(b-f),win:g,asset:d}),g||(s.lost.fno+=f-b),s.invested.fno=(s.invested.fno??0)+f,f=b}d!=="fno"&&(s.invested[d]=(s.invested[d]??0)+f),s.holdings[d]=(s.holdings[d]??0)+f,s.banked=jo(s),s.levelSaved+=f,s.pocket=0,s.banks++,s.boostMeter=Math.min(1,s.boostMeter+.12+Math.min(f,80)*.004),s.gap+=f>0?.05+Math.min(f,120)*.0011:.01,s.events.push({kind:"bank",amount:Math.round(f),asset:d});break}case"magnet":case"shield":case"sip":l.done=!0,s.boost[l.kind]=af[l.kind],s.gap+=.02,s.events.push({kind:"booster",booster:l.kind});break;case"fee":if(c)break;l.done=!0,qo(s,"fee");break;case"scooter":if(c&&of.has(Si[l.variant%Si.length]))break;l.done=!0,qo(s,"scooter");break;case"sale":l.done=!0,qo(s,l.kind);break}}for(s.gap=Math.min(1,s.gap),s.ents=s.ents.filter(l=>l.z>-12);s.nextRowAt-s.distance<cf;)uf(s);s.gap<=0&&(s.gap=0,s.over=!0,s.outcome="caught",s.events.push({kind:"caught"}))}const Xs=s=>Math.round(s.banked+s.distance/4);function Kp(s){const e=s.coins*mo;return e<=0?0:Math.round((s.banked/e-1)*100)}function Vc(s){if(s.over)return;const e=s.ents.filter(r=>!r.done&&r.z>0&&r.z<22),t=[-1,0,1],n=r=>{let a=r===s.lane?.5:0;for(const o of e){if(o.lane!==r)continue;const c=1/(1+o.z*.15);o.kind==="coin"?a+=1*c:o.kind==="gate"?a+=(s.pocket>0?6:1)*c:o.kind==="fee"?a-=.5*c:a-=12*c}return a},i=t.reduce((r,a)=>n(a)>n(r)?a:r,s.lane);i<s.lane&&Math.abs(s.laneX-s.lane)<.2?Ri(s,"left"):i>s.lane&&Math.abs(s.laneX-s.lane)<.2&&Ri(s,"right"),e.some(r=>(r.kind==="fee"||r.kind==="scooter"&&of.has(Si[r.variant%Si.length]))&&r.lane===s.lane&&r.z<4.5&&r.z>1.5)&&Ri(s,"jump")}const $h={coin:"coin",gate:"gate",sale:"sale",fee:"fee",scooter:"scooter",magnet:"booster",shield:"booster",sip:"booster"};function $p(s){if(!s.walkthrough||s.spot)return;let e=null;for(const n of s.ents){if(n.done||n.z>jp||n.z<4)continue;const i=$h[n.kind];!i||s.spotsSeen.includes(i)||(!e||n.z<e.z)&&(e=n)}if(!e)return;const t=$h[e.kind];s.spotsSeen.push(t),s.spot={id:e.id,spot:t},s.events.push({kind:"spot"})}function Jp(s){s.spot=null}function Qp(s){s.spot=null,s.walkthrough=!1}const Zp=2.2;function em(s){return s.over||s.boostMeter<1||s.burstT>0?!1:(s.boostMeter=0,s.burstT=Zp,s.events.push({kind:"burst"}),!0)}function df(s){const e=s.distance%Yi/Yi;return Math.min(1,(s.level-1)*.16+e*.12)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $l="170",tm=0,Jh=1,nm=2,ff=1,pf=2,yi=3,Ii=0,en=1,Ut=2,Ci=0,er=1,Pi=2,Qh=3,Zh=4,im=5,us=100,sm=101,rm=102,am=103,om=104,cm=200,lm=201,hm=202,um=203,Wc=204,jc=205,dm=206,fm=207,pm=208,mm=209,gm=210,bm=211,vm=212,_m=213,xm=214,qc=0,bo=1,Xc=2,sr=3,Yc=4,Kc=5,$c=6,Jc=7,Jl=0,ym=1,Mm=2,Ji=0,mf=1,gf=2,bf=3,Ql=4,wm=5,vf=6,_f=7,eu="attached",Sm="detached",xf=300,rr=301,ar=302,Qc=303,Zc=304,Po=306,Ln=1e3,Ti=1001,vo=1002,un=1003,yf=1004,Xr=1005,Sn=1006,to=1007,Ai=1008,Di=1009,Mf=1010,wf=1011,sa=1012,Zl=1013,ms=1014,Jn=1015,ai=1016,eh=1017,th=1018,or=1020,Sf=35902,Tf=1021,Af=1022,Nn=1023,Ef=1024,Rf=1025,tr=1026,cr=1027,nh=1028,ih=1029,Cf=1030,sh=1031,rh=1033,no=33776,io=33777,so=33778,ro=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,al=37496,ol=37808,cl=37809,ll=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,bl=37818,vl=37819,_l=37820,xl=37821,ao=36492,yl=36494,Ml=36495,Pf=36283,wl=36284,Sl=36285,Tl=36286,Tm=2200,Am=2201,Em=2202,ra=2300,aa=2301,Xo=2302,Ys=2400,Ks=2401,_o=2402,ah=2500,Rm=2501,Cm=0,Lf=1,Al=2,Pm=3200,Lm=3201,oh=0,Im=1,Xi="",At="srgb",fn="srgb-linear",Lo="linear",pt="srgb",ws=7680,tu=519,Dm=512,Nm=513,km=514,If=515,Um=516,Fm=517,Om=518,Bm=519,El=35044,zm=35048,nu="300 es",Ei=2e3,xo=2001;class xs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let iu=1234567;const Qr=Math.PI/180,lr=180/Math.PI;function Qn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[s&255]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Gt(s,e,t){return Math.max(e,Math.min(t,s))}function ch(s,e){return(s%e+e)%e}function Hm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Gm(s,e,t){return s!==e?(t-s)/(e-s):0}function Zr(s,e,t){return(1-t)*s+t*e}function Vm(s,e,t,n){return Zr(s,e,1-Math.exp(-t*n))}function Wm(s,e=1){return e-Math.abs(ch(s,e*2)-e)}function jm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function qm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Xm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ym(s,e){return s+Math.random()*(e-s)}function Km(s){return s*(.5-Math.random())}function $m(s){s!==void 0&&(iu=s);let e=iu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jm(s){return s*Qr}function Qm(s){return s*lr}function Zm(s){return(s&s-1)===0&&s!==0}function e0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function t0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function n0(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Xn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const hr={DEG2RAD:Qr,RAD2DEG:lr,generateUUID:Qn,clamp:Gt,euclideanModulo:ch,mapLinear:Hm,inverseLerp:Gm,lerp:Zr,damp:Vm,pingpong:Wm,smoothstep:jm,smootherstep:qm,randInt:Xm,randFloat:Ym,randFloatSpread:Km,seededRandom:$m,degToRad:Jm,radToDeg:Qm,isPowerOfTwo:Zm,ceilPowerOfTwo:e0,floorPowerOfTwo:t0,setQuaternionFromProperEuler:n0,normalize:mt,denormalize:Xn};class te{constructor(e=0,t=0){te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,n,i,r,a,o,c,l){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],b=i[0],m=i[3],p=i[6],_=i[1],x=i[4],v=i[7],T=i[2],E=i[5],y=i[8];return r[0]=a*b+o*_+c*T,r[3]=a*m+o*x+c*E,r[6]=a*p+o*v+c*y,r[1]=l*b+h*_+u*T,r[4]=l*m+h*x+u*E,r[7]=l*p+h*v+u*y,r[2]=d*b+f*_+g*T,r[5]=d*m+f*x+g*E,r[8]=d*p+f*v+g*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=u*b,e[1]=(i*l-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=d*b,e[4]=(h*t-i*c)*b,e[5]=(i*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Yo.makeScale(e,t)),this}rotate(e){return this.premultiply(Yo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yo=new We;function Df(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function oa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function i0(){const s=oa("canvas");return s.style.display="block",s}const su={};function Yr(s){s in su||(su[s]=!0,console.warn(s))}function s0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function r0(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function a0(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const $e={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?Lo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const ru=[.64,.33,.3,.6,.15,.06],au=[.2126,.7152,.0722],ou=[.3127,.329],cu=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$e.define({[fn]:{primaries:ru,whitePoint:ou,transfer:Lo,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:au,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:ru,whitePoint:ou,transfer:pt,toXYZ:cu,fromXYZ:lu,luminanceCoefficients:au,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});let Ss;class o0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ss===void 0&&(Ss=oa("canvas")),Ss.width=e.width,Ss.height=e.height;const n=Ss.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ss}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=oa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let c0=0;class Nf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ko(i[a].image)):r.push(Ko(i[a]))}else r=Ko(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ko(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?o0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let l0=0;class Ot extends xs{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=Ti,i=Ti,r=Sn,a=Ai,o=Nn,c=Di,l=Ot.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Qn(),this.name="",this.source=new Nf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=xf;Ot.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,n=0,i=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,v=(f+1)/2,T=(p+1)/2,E=(h+d)/4,y=(u+b)/4,R=(g+m)/4;return x>v&&x>T?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=E/n,r=y/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=R/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=y/r,i=R/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-b)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class h0 extends xs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ot(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Nf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends h0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class kf extends Ot{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class u0 extends Ot{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Un{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==d||l!==f||h!==g){let m=1-o;const p=c*d+l*f+h*g+u*b,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),E=Math.atan2(T,p*_);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}const v=o*_;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+b*v,m===1-o){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(e=0,t=0,n=0){S.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $o.copy(this).projectOnVector(e),this.sub($o)}reflect(e){return this.sub($o.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $o=new S,hu=new Un;class Pt{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),_a.subVectors(this.max,Cr),Ts.subVectors(e.a,Cr),As.subVectors(e.b,Cr),Es.subVectors(e.c,Cr),Fi.subVectors(As,Ts),Oi.subVectors(Es,As),is.subVectors(Ts,Es);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-is.z,is.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,is.z,0,-is.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-is.y,is.x,0];return!Jo(t,Ts,As,Es,_a)||(t=[1,0,0,0,1,0,0,0,1],!Jo(t,Ts,As,Es,_a))?!1:(xa.crossVectors(Fi,Oi),t=[xa.x,xa.y,xa.z],Jo(t,Ts,As,Es,_a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pi=[new S,new S,new S,new S,new S,new S,new S,new S],Gn=new S,va=new Pt,Ts=new S,As=new S,Es=new S,Fi=new S,Oi=new S,is=new S,Cr=new S,_a=new S,xa=new S,ss=new S;function Jo(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ss.fromArray(s,r);const o=i.x*Math.abs(ss.x)+i.y*Math.abs(ss.y)+i.z*Math.abs(ss.z),c=e.dot(ss),l=t.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const d0=new Pt,Pr=new S,Qo=new S;class li{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):d0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);const t=Pr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Pr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Qo)),this.expandByPoint(Pr.copy(e.center).sub(Qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mi=new S,Zo=new S,ya=new S,Bi=new S,ec=new S,Ma=new S,tc=new S;class Io{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zo.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(Zo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ya),o=Bi.dot(this.direction),c=-Bi.dot(ya),l=Bi.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Zo).addScaledVector(ya,d),f}intersectSphere(e,t){mi.subVectors(e.center,this.origin);const n=mi.dot(this.direction),i=mi.dot(mi)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,i,r){ec.subVectors(t,e),Ma.subVectors(n,e),tc.crossVectors(ec,Ma);let a=this.direction.dot(tc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,e);const c=o*this.direction.dot(Ma.crossVectors(Bi,Ma));if(c<0)return null;const l=o*this.direction.dot(ec.cross(Bi));if(l<0||c+l>a)return null;const h=-o*Bi.dot(tc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(e,t,n,i,r,a,o,c,l,h,u,d,f,g,b,m){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,b,m)}set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),a=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d+b*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-b*u}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f0,e,p0)}lookAt(e,t,n){const i=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),zi.crossVectors(n,yn),zi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),zi.crossVectors(n,yn)),zi.normalize(),wa.crossVectors(yn,zi),i[0]=zi.x,i[4]=wa.x,i[8]=yn.x,i[1]=zi.y,i[5]=wa.y,i[9]=yn.y,i[2]=zi.z,i[6]=wa.z,i[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],b=n[6],m=n[10],p=n[14],_=n[3],x=n[7],v=n[11],T=n[15],E=i[0],y=i[4],R=i[8],w=i[12],M=i[1],L=i[5],H=i[9],z=i[13],W=i[2],Q=i[6],q=i[10],ie=i[14],X=i[3],de=i[7],_e=i[11],Pe=i[15];return r[0]=a*E+o*M+c*W+l*X,r[4]=a*y+o*L+c*Q+l*de,r[8]=a*R+o*H+c*q+l*_e,r[12]=a*w+o*z+c*ie+l*Pe,r[1]=h*E+u*M+d*W+f*X,r[5]=h*y+u*L+d*Q+f*de,r[9]=h*R+u*H+d*q+f*_e,r[13]=h*w+u*z+d*ie+f*Pe,r[2]=g*E+b*M+m*W+p*X,r[6]=g*y+b*L+m*Q+p*de,r[10]=g*R+b*H+m*q+p*_e,r[14]=g*w+b*z+m*ie+p*Pe,r[3]=_*E+x*M+v*W+T*X,r[7]=_*y+x*L+v*Q+T*de,r[11]=_*R+x*H+v*q+T*_e,r[15]=_*w+x*z+v*ie+T*Pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+b*(+t*c*f-t*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],b=e[13],m=e[14],p=e[15],_=u*m*l-b*d*l+b*c*f-o*m*f-u*c*p+o*d*p,x=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,v=h*b*l-g*u*l+g*o*f-a*b*f-h*o*p+a*u*p,T=g*u*c-h*b*c-g*o*d+a*b*d+h*o*m-a*u*m,E=t*_+n*x+i*v+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/E;return e[0]=_*y,e[1]=(b*d*r-u*m*r-b*i*f+n*m*f+u*i*p-n*d*p)*y,e[2]=(o*m*r-b*c*r+b*i*l-n*m*l-o*i*p+n*c*p)*y,e[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*y,e[4]=x*y,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*y,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*p-t*c*p)*y,e[7]=(a*d*r-h*c*r+h*i*l-t*d*l-a*i*f+t*c*f)*y,e[8]=v*y,e[9]=(g*u*r-h*b*r-g*n*f+t*b*f+h*n*p-t*u*p)*y,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*p+t*o*p)*y,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*y,e[12]=T*y,e[13]=(h*b*i-g*u*i+g*n*d-t*b*d-h*n*m+t*u*m)*y,e[14]=(g*o*i-a*b*i-g*n*c+t*b*c+a*n*m-t*o*m)*y,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*y,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,b=a*h,m=a*u,p=o*u,_=c*l,x=c*h,v=c*u,T=n.x,E=n.y,y=n.z;return i[0]=(1-(b+p))*T,i[1]=(f+v)*T,i[2]=(g-x)*T,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+p))*E,i[6]=(m+_)*E,i[7]=0,i[8]=(g+x)*y,i[9]=(m-_)*y,i[10]=(1-(d+b))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Rs.set(i[0],i[1],i[2]).length();const a=Rs.set(i[4],i[5],i[6]).length(),o=Rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Vn.copy(this);const l=1/r,h=1/a,u=1/o;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,t.setFromRotationMatrix(Vn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Ei){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(o===Ei)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===xo)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Ei){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*l,f=(n+i)*h;let g,b;if(o===Ei)g=(a+r)*u,b=-2*u;else if(o===xo)g=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Rs=new S,Vn=new Ie,f0=new S(0,0,0),p0=new S(1,1,1),zi=new S,wa=new S,yn=new S,uu=new Ie,du=new Un;class On{constructor(e=0,t=0,n=0,i=On.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class Uf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let m0=0;const fu=new S,Cs=new Un,gi=new Ie,Sa=new S,Lr=new S,g0=new S,b0=new Un,pu=new S(1,0,0),mu=new S(0,1,0),gu=new S(0,0,1),bu={type:"added"},v0={type:"removed"},Ps={type:"childadded",child:null},nc={type:"childremoved",child:null};class Et extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new S,t=new On,n=new Un,i=new S(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ie},normalMatrix:{value:new We}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(pu,e)}rotateY(e){return this.rotateOnAxis(mu,e)}rotateZ(e){return this.rotateOnAxis(gu,e)}translateOnAxis(e,t){return fu.copy(e).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pu,e)}translateY(e){return this.translateOnAxis(mu,e)}translateZ(e){return this.translateOnAxis(gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Lr,Sa,this.up):gi.lookAt(Sa,Lr,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix(gi),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v0),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,g0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,b0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Et.DEFAULT_UP=new S(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new S,bi=new S,ic=new S,vi=new S,Ls=new S,Is=new S,vu=new S,sc=new S,rc=new S,ac=new S,oc=new st,cc=new st,lc=new st;class In{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Wn.subVectors(e,t),i.cross(Wn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Wn.subVectors(i,t),bi.subVectors(n,t),ic.subVectors(e,t);const a=Wn.dot(Wn),o=Wn.dot(bi),c=Wn.dot(ic),l=bi.dot(bi),h=bi.dot(ic),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vi.x),c.addScaledVector(a,vi.y),c.addScaledVector(o,vi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return oc.setScalar(0),cc.setScalar(0),lc.setScalar(0),oc.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,n),lc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(oc,r.x),a.addScaledVector(cc,r.y),a.addScaledVector(lc,r.z),a}static isFrontFacing(e,t,n,i){return Wn.subVectors(n,t),bi.subVectors(e,t),Wn.cross(bi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Wn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return In.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Ls.subVectors(i,n),Is.subVectors(r,n),sc.subVectors(e,n);const c=Ls.dot(sc),l=Is.dot(sc);if(c<=0&&l<=0)return t.copy(n);rc.subVectors(e,i);const h=Ls.dot(rc),u=Is.dot(rc);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ls,a);ac.subVectors(e,r);const f=Ls.dot(ac),g=Is.dot(ac);if(g>=0&&f<=g)return t.copy(r);const b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Is,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return vu.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(vu,o);const p=1/(m+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(Ls,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function hc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=ch(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=hc(a,r,e+1/3),this.g=hc(a,r,e),this.b=hc(a,r,e-1/3)}return $e.toWorkingColorSpace(this,i),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){const n=Ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return $e.fromWorkingColorSpace(sn.copy(this),e),Math.round(Gt(sn.r*255,0,255))*65536+Math.round(Gt(sn.g*255,0,255))*256+Math.round(Gt(sn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(sn.copy(this),t);const n=sn.r,i=sn.g,r=sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=At){$e.fromWorkingColorSpace(sn.copy(this),e);const t=sn.r,n=sn.g,i=sn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Ta);const n=Zr(Hi.h,Ta.h,t),i=Zr(Hi.s,Ta.s,t),r=Zr(Hi.l,Ta.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new le;le.NAMES=Ff;let _0=0;class Fn extends xs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Qn(),this.name="",this.blending=er,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=jc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wc&&(n.blendSrc=this.blendSrc),this.blendDst!==jc&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ct extends Fn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zt=new S,Aa=new te;class Nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=El,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==El&&(e.usage=this.usage),e}}class Of extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bf extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qe extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let x0=0;const En=new Ie,uc=new Et,Ds=new S,Mn=new Pt,Ir=new Pt,qt=new S;class bt extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?Bf:Of)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return uc.lookAt(e),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(e){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(Mn.min,Ir.min),Mn.expandByPoint(qt),qt.addVectors(Mn.max,Ir.max),Mn.expandByPoint(qt)):(Mn.expandByPoint(Ir.min),Mn.expandByPoint(Ir.max))}Mn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)qt.fromBufferAttribute(o,l),c&&(Ds.fromBufferAttribute(e,l),qt.add(Ds)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new S,c[R]=new S;const l=new S,h=new S,u=new S,d=new te,f=new te,g=new te,b=new S,m=new S;function p(R,w,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[R].add(b),o[w].add(b),o[M].add(b),c[R].add(m),c[w].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,w=_.length;R<w;++R){const M=_[R],L=M.start,H=M.count;for(let z=L,W=L+H;z<W;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const x=new S,v=new S,T=new S,E=new S;function y(R){T.fromBufferAttribute(i,R),E.copy(T);const w=o[R];x.copy(w),x.sub(T.multiplyScalar(T.dot(w))).normalize(),v.crossVectors(E,w);const L=v.dot(c[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,L)}for(let R=0,w=_.length;R<w;++R){const M=_[R],L=M.start,H=M.count;for(let z=L,W=L+H;z<W;z+=3)y(e.getX(z+0)),y(e.getX(z+1)),y(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new S,r=new S,a=new S,o=new S,c=new S,l=new S,h=new S,u=new S;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Nt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bt,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _u=new Ie,rs=new Io,Ea=new li,xu=new S,Ra=new S,Ca=new S,Pa=new S,dc=new S,La=new S,yu=new S,Ia=new S;class I extends Et{constructor(e=new bt,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){La.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(dc.fromBufferAttribute(u,e),a?La.addScaledVector(dc,h):La.addScaledVector(dc.sub(t),h))}t.add(La)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(Ea.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Ea,xu)===null||rs.origin.distanceToSquared(xu)>(e.far-e.near)**2))&&(_u.copy(r).invert(),rs.copy(e.ray).applyMatrix4(_u),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){const m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,T=x;v<T;v+=3){const E=o.getX(v),y=o.getX(v+1),R=o.getX(v+2);i=Da(this,p,e,n,l,h,u,E,y,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){const _=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);i=Da(this,a,e,n,l,h,u,_,x,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){const m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,T=x;v<T;v+=3){const E=v,y=v+1,R=v+2;i=Da(this,p,e,n,l,h,u,E,y,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){const _=m,x=m+1,v=m+2;i=Da(this,a,e,n,l,h,u,_,x,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function y0(s,e,t,n,i,r,a,o){let c;if(e.side===en?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Ii,o),c===null)return null;Ia.copy(o),Ia.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Ia);return l<t.near||l>t.far?null:{distance:l,point:Ia.clone(),object:s}}function Da(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Ra),s.getVertexPosition(c,Ca),s.getVertexPosition(l,Pa);const h=y0(s,e,t,n,Ra,Ca,Pa,yu);if(h){const u=new S;In.getBarycoord(yu,Ra,Ca,Pa,u),i&&(h.uv=In.getInterpolatedAttribute(i,o,c,l,u,new te)),r&&(h.uv1=In.getInterpolatedAttribute(r,o,c,l,u,new te)),a&&(h.normal=In.getInterpolatedAttribute(a,o,c,l,u,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new S,materialIndex:0};In.getNormal(Ra,Ca,Pa,d.normal),h.face=d,h.barycoord=u}return h}class ze extends bt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(b,m,p,_,x,v,T,E,y,R,w){const M=v/y,L=T/R,H=v/2,z=T/2,W=E/2,Q=y+1,q=R+1;let ie=0,X=0;const de=new S;for(let _e=0;_e<q;_e++){const Pe=_e*L-z;for(let Xe=0;Xe<Q;Xe++){const gt=Xe*M-H;de[b]=gt*_,de[m]=Pe*x,de[p]=W,l.push(de.x,de.y,de.z),de[b]=0,de[m]=0,de[p]=E>0?1:-1,h.push(de.x,de.y,de.z),u.push(Xe/y),u.push(1-_e/R),ie+=1}}for(let _e=0;_e<R;_e++)for(let Pe=0;Pe<y;Pe++){const Xe=d+Pe+Q*_e,gt=d+Pe+Q*(_e+1),K=d+(Pe+1)+Q*(_e+1),re=d+(Pe+1)+Q*_e;c.push(Xe,gt,re),c.push(gt,K,re),X+=6}o.addGroup(f,X,w),f+=X,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ze(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ur(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function on(s){const e={};for(let t=0;t<s.length;t++){const n=ur(s[t]);for(const i in n)e[i]=n[i]}return e}function M0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function zf(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const dr={clone:ur,merge:on};var w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ft extends Fn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=S0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=M0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Hf extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new S,Mu=new te,wu=new te;class rn extends Hf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Mu,wu),t.subVectors(wu,Mu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ns=-90,ks=1;class T0 extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new rn(Ns,ks,e,t);i.layers=this.layers,this.add(i);const r=new rn(Ns,ks,e,t);r.layers=this.layers,this.add(r);const a=new rn(Ns,ks,e,t);a.layers=this.layers,this.add(a);const o=new rn(Ns,ks,e,t);o.layers=this.layers,this.add(o);const c=new rn(Ns,ks,e,t);c.layers=this.layers,this.add(c);const l=new rn(Ns,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Gf extends Ot{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:rr,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class A0 extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Gf(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ze(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ci});r.uniforms.tEquirect.value=t;const a=new I(i,r),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Sn),new T0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const fc=new S,E0=new S,R0=new We;class ji{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=fc.subVectors(n,t).cross(E0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(fc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||R0.getNormalMatrix(e),i=this.coplanarPoint(fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const as=new li,Na=new S;class lh{constructor(e=new ji,t=new ji,n=new ji,i=new ji,r=new ji,a=new ji){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ei){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],b=i[10],m=i[11],p=i[12],_=i[13],x=i[14],v=i[15];if(n[0].setComponents(c-r,d-l,m-f,v-p).normalize(),n[1].setComponents(c+r,d+l,m+f,v+p).normalize(),n[2].setComponents(c+a,d+h,m+g,v+_).normalize(),n[3].setComponents(c-a,d-h,m-g,v-_).normalize(),n[4].setComponents(c-o,d-u,m-b,v-x).normalize(),t===Ei)n[5].setComponents(c+o,d+u,m+b,v+x).normalize();else if(t===xo)n[5].setComponents(o,u,b,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Na.x=i.normal.x>0?e.max.x:e.min.x,Na.y=i.normal.y>0?e.max.y:e.min.y,Na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Vf(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function C0(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],b=u[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const b=u[f];s.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}class Rt extends bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],b=[],m=[];for(let p=0;p<h;p++){const _=p*d-a;for(let x=0;x<l;x++){const v=x*u-r;g.push(v,-_,0),b.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const x=_+l*p,v=_+l*(p+1),T=_+1+l*(p+1),E=_+1+l*p;f.push(x,v,E),f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(b,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.width,e.height,e.widthSegments,e.heightSegments)}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,F0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,V0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,W0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Z0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Mg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Bg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ib=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ob=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ub=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,db=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_b=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ib=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ub=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ob=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Wb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Yb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$b=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ev=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,av=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ov=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:P0,alphahash_pars_fragment:L0,alphamap_fragment:I0,alphamap_pars_fragment:D0,alphatest_fragment:N0,alphatest_pars_fragment:k0,aomap_fragment:U0,aomap_pars_fragment:F0,batching_pars_vertex:O0,batching_vertex:B0,begin_vertex:z0,beginnormal_vertex:H0,bsdfs:G0,iridescence_fragment:V0,bumpmap_pars_fragment:W0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:Y0,color_fragment:K0,color_pars_fragment:$0,color_pars_vertex:J0,color_vertex:Q0,common:Z0,cube_uv_reflection_fragment:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:ag,colorspace_pars_fragment:og,envmap_fragment:cg,envmap_common_pars_fragment:lg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Mg,envmap_vertex:dg,fog_vertex:fg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:vg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:xg,lights_pars_begin:yg,lights_toon_fragment:wg,lights_toon_pars_fragment:Sg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Eg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Pg,lights_fragment_end:Lg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:kg,map_fragment:Ug,map_pars_fragment:Fg,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Gg,morphcolor_vertex:Vg,morphnormal_vertex:Wg,morphtarget_pars_vertex:jg,morphtarget_vertex:qg,normal_fragment_begin:Xg,normal_fragment_maps:Yg,normal_pars_fragment:Kg,normal_pars_vertex:$g,normal_vertex:Jg,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:eb,clearcoat_pars_fragment:tb,iridescence_pars_fragment:nb,opaque_fragment:ib,packing:sb,premultiplied_alpha_fragment:rb,project_vertex:ab,dithering_fragment:ob,dithering_pars_fragment:cb,roughnessmap_fragment:lb,roughnessmap_pars_fragment:hb,shadowmap_pars_fragment:ub,shadowmap_pars_vertex:db,shadowmap_vertex:fb,shadowmask_pars_fragment:pb,skinbase_vertex:mb,skinning_pars_vertex:gb,skinning_vertex:bb,skinnormal_vertex:vb,specularmap_fragment:_b,specularmap_pars_fragment:xb,tonemapping_fragment:yb,tonemapping_pars_fragment:Mb,transmission_fragment:wb,transmission_pars_fragment:Sb,uv_pars_fragment:Tb,uv_pars_vertex:Ab,uv_vertex:Eb,worldpos_vertex:Rb,background_vert:Cb,background_frag:Pb,backgroundCube_vert:Lb,backgroundCube_frag:Ib,cube_vert:Db,cube_frag:Nb,depth_vert:kb,depth_frag:Ub,distanceRGBA_vert:Fb,distanceRGBA_frag:Ob,equirect_vert:Bb,equirect_frag:zb,linedashed_vert:Hb,linedashed_frag:Gb,meshbasic_vert:Vb,meshbasic_frag:Wb,meshlambert_vert:jb,meshlambert_frag:qb,meshmatcap_vert:Xb,meshmatcap_frag:Yb,meshnormal_vert:Kb,meshnormal_frag:$b,meshphong_vert:Jb,meshphong_frag:Qb,meshphysical_vert:Zb,meshphysical_frag:ev,meshtoon_vert:tv,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:av,sprite_vert:ov,sprite_frag:cv},he={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},si={basic:{uniforms:on([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:on([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new le(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:on([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:on([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:on([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new le(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:on([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:on([he.points,he.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:on([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:on([he.common,he.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:on([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:on([he.sprite,he.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:on([he.common,he.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:on([he.lights,he.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};si.physical={uniforms:on([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const ka={r:0,b:0,g:0},os=new On,lv=new Ie;function hv(s,e,t,n,i,r,a){const o=new le(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function b(_){let x=!1;const v=g(_);v===null?p(o,c):v&&v.isColor&&(p(v,1),x=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){const v=g(x);v&&(v.isCubeTexture||v.mapping===Po)?(h===void 0&&(h=new I(new ze(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:ur(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),os.copy(x.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(os)),h.material.toneMapped=$e.getTransfer(v.colorSpace)!==pt,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new I(new Rt(2,2),new Ft({name:"BackgroundMaterial",uniforms:ur(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=$e.getTransfer(v.colorSpace)!==pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(ka,zf(s)),n.buffers.color.setClear(ka.r,ka.g,ka.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:b,addToRenderList:m}}function uv(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(M,L,H,z,W){let Q=!1;const q=u(z,H,L);r!==q&&(r=q,l(r.object)),Q=f(M,z,H,W),Q&&g(M,z,H,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,v(M,L,H,z),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,L,H){const z=H.wireframe===!0;let W=n[M.id];W===void 0&&(W={},n[M.id]=W);let Q=W[L.id];Q===void 0&&(Q={},W[L.id]=Q);let q=Q[z];return q===void 0&&(q=d(c()),Q[z]=q),q}function d(M){const L=[],H=[],z=[];for(let W=0;W<t;W++)L[W]=0,H[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,L,H,z){const W=r.attributes,Q=L.attributes;let q=0;const ie=H.getAttributes();for(const X in ie)if(ie[X].location>=0){const _e=W[X];let Pe=Q[X];if(Pe===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Pe=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Pe=M.instanceColor)),_e===void 0||_e.attribute!==Pe||Pe&&_e.data!==Pe.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function g(M,L,H,z){const W={},Q=L.attributes;let q=0;const ie=H.getAttributes();for(const X in ie)if(ie[X].location>=0){let _e=Q[X];_e===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor));const Pe={};Pe.attribute=_e,_e&&_e.data&&(Pe.data=_e.data),W[X]=Pe,q++}r.attributes=W,r.attributesNum=q,r.index=z}function b(){const M=r.newAttributes;for(let L=0,H=M.length;L<H;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const H=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;H[M]=1,z[M]===0&&(s.enableVertexAttribArray(M),z[M]=1),W[M]!==L&&(s.vertexAttribDivisor(M,L),W[M]=L)}function _(){const M=r.newAttributes,L=r.enabledAttributes;for(let H=0,z=L.length;H<z;H++)L[H]!==M[H]&&(s.disableVertexAttribArray(H),L[H]=0)}function x(M,L,H,z,W,Q,q){q===!0?s.vertexAttribIPointer(M,L,H,W,Q):s.vertexAttribPointer(M,L,H,z,W,Q)}function v(M,L,H,z){b();const W=z.attributes,Q=H.getAttributes(),q=L.defaultAttributeValues;for(const ie in Q){const X=Q[ie];if(X.location>=0){let de=W[ie];if(de===void 0&&(ie==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),ie==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),de!==void 0){const _e=de.normalized,Pe=de.itemSize,Xe=e.get(de);if(Xe===void 0)continue;const gt=Xe.buffer,K=Xe.type,re=Xe.bytesPerElement,Ee=K===s.INT||K===s.UNSIGNED_INT||de.gpuType===Zl;if(de.isInterleavedBufferAttribute){const fe=de.data,Ue=fe.stride,He=de.offset;if(fe.isInstancedInterleavedBuffer){for(let Ye=0;Ye<X.locationSize;Ye++)p(X.location+Ye,fe.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ye=0;Ye<X.locationSize;Ye++)m(X.location+Ye);s.bindBuffer(s.ARRAY_BUFFER,gt);for(let Ye=0;Ye<X.locationSize;Ye++)x(X.location+Ye,Pe/X.locationSize,K,_e,Ue*re,(He+Pe/X.locationSize*Ye)*re,Ee)}else{if(de.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)p(X.location+fe,de.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let fe=0;fe<X.locationSize;fe++)m(X.location+fe);s.bindBuffer(s.ARRAY_BUFFER,gt);for(let fe=0;fe<X.locationSize;fe++)x(X.location+fe,Pe/X.locationSize,K,_e,Pe*re,Pe/X.locationSize*fe*re,Ee)}}else if(q!==void 0){const _e=q[ie];if(_e!==void 0)switch(_e.length){case 2:s.vertexAttrib2fv(X.location,_e);break;case 3:s.vertexAttrib3fv(X.location,_e);break;case 4:s.vertexAttrib4fv(X.location,_e);break;default:s.vertexAttrib1fv(X.location,_e)}}}}_()}function T(){R();for(const M in n){const L=n[M];for(const H in L){const z=L[H];for(const W in z)h(z[W].object),delete z[W];delete L[H]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const H in L){const z=L[H];for(const W in z)h(z[W].object),delete z[W];delete L[H]}delete n[M.id]}function y(M){for(const L in n){const H=n[L];if(H[M.id]===void 0)continue;const z=H[M.id];for(const W in z)h(z[W].object),delete z[W];delete H[M.id]}}function R(){w(),a=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function dv(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*d[b];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function fv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==Nn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){const R=y===ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Di&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Jn&&!R)}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function pv(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new ji,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const _=r?0:n,x=_*4;let v=p.clippingState||null;c.value=v,v=h(g,d,x,f);for(let T=0;T!==x;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const b=u!==null?u.length:0;let m=null;if(b!==0){if(m=c.value,g!==!0||m===null){const p=f+b*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==b;++x,v+=4)a.copy(u[x]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function mv(s){let e=new WeakMap;function t(a,o){return o===Qc?a.mapping=rr:o===Zc&&(a.mapping=ar),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Qc||o===Zc)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new A0(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Do extends Hf{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const $s=4,Su=[.125,.215,.35,.446,.526,.582],ds=20,pc=new Do,Tu=new le;let mc=null,gc=0,bc=0,vc=!1;const hs=(1+Math.sqrt(5))/2,Us=1/hs,Au=[new S(-hs,Us,0),new S(hs,Us,0),new S(-Us,0,hs),new S(Us,0,hs),new S(0,hs,-Us),new S(0,hs,Us),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)];class Rl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mc,gc,bc),this._renderer.xr.enabled=vc,e.scissorTest=!1,Ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:ai,format:Nn,colorSpace:fn,depthBuffer:!1},i=Eu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gv(r)),this._blurMaterial=bv(r,e,t)}return i}_compileMaterial(e){const t=new I(this._lodPlanes[0],e);this._renderer.compile(t,pc)}_sceneToCubeUV(e,t,n,i){const o=new rn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Tu),h.toneMapping=Ji,h.autoClear=!1;const f=new ct({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new I(new ze,f);let b=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,b=!0):(f.color.copy(Tu),b=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):_===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const x=this._cubeSize;Ua(i,_*x,p>2?x:0,x,x),h.setRenderTarget(i),b&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===rr||e.mapping===ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ru());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new I(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Ua(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,pc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Au[(i-r-1)%Au.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new I(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ds-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):ds;m>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ds}`);const p=[];let _=0;for(let y=0;y<ds;++y){const R=y/b,w=Math.exp(-R*R/2);p.push(w),y===0?_+=w:y<m&&(_+=2*w)}for(let y=0;y<p.length;y++)p[y]=p[y]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const v=this._sizeLods[i],T=3*v*(i>x-$s?i-x+$s:0),E=4*(this._cubeSize-v);Ua(t,T,E,3*v,2*v),c.setRenderTarget(t),c.render(u,pc)}}function gv(s){const e=[],t=[],n=[];let i=s;const r=s-$s+1+Su.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>s-$s?c=Su[a-s+$s-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,b=3,m=2,p=1,_=new Float32Array(b*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let E=0;E<f;E++){const y=E%3*2/3-1,R=E>2?0:-1,w=[y,R,0,y+2/3,R,0,y+2/3,R+1,0,y,R,0,y+2/3,R+1,0,y,R+1,0];_.set(w,b*g*E),x.set(d,m*g*E);const M=[E,E,E,E,E,E];v.set(M,p*g*E)}const T=new bt;T.setAttribute("position",new Nt(_,b)),T.setAttribute("uv",new Nt(x,m)),T.setAttribute("faceIndex",new Nt(v,p)),e.push(T),i>$s&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Eu(s,e,t){const n=new kn(s,e,t);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ua(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function bv(s,e,t){const n=new Float32Array(ds),i=new S(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ru(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Cu(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function hh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function vv(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Qc||c===Zc,h=c===rr||c===ar;if(l||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Rl(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Rl(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _v(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Yr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function xv(s,e,t,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const b=d.morphAttributes[g];for(let m=0,p=b.length;m<p;m++)e.remove(b[m])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)e.update(d[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const b=f[g];for(let m=0,p=b.length;m<p;m++)e.update(b[m],s.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let b=0;if(f!==null){const _=f.array;b=f.version;for(let x=0,v=_.length;x<v;x+=3){const T=_[x+0],E=_[x+1],y=_[x+2];d.push(T,E,E,y,y,T)}}else if(g!==void 0){const _=g.array;b=g.version;for(let x=0,v=_.length/3-1;x<v;x+=3){const T=x+0,E=x+1,y=x+2;d.push(T,E,E,y,y,T)}}else return;const m=new(Df(d)?Bf:Of)(d,1);m.version=b;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function yv(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,b){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,b,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*b[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Mv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function wv(s,e,t){const n=new WeakMap,i=new st;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let w=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),b===!0&&(x=3);let v=o.attributes.position.count*x,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const E=new Float32Array(v*T*4*u),y=new kf(E,v,T,u);y.type=Jn,y.needsUpdate=!0;const R=x*4;for(let M=0;M<u;M++){const L=m[M],H=p[M],z=_[M],W=v*T*4*M;for(let Q=0;Q<L.count;Q++){const q=Q*R;f===!0&&(i.fromBufferAttribute(L,Q),E[W+q+0]=i.x,E[W+q+1]=i.y,E[W+q+2]=i.z,E[W+q+3]=0),g===!0&&(i.fromBufferAttribute(H,Q),E[W+q+4]=i.x,E[W+q+5]=i.y,E[W+q+6]=i.z,E[W+q+7]=0),b===!0&&(i.fromBufferAttribute(z,Q),E[W+q+8]=i.x,E[W+q+9]=i.y,E[W+q+10]=i.z,E[W+q+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:y,size:new te(v,T)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Sv(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}class Wf extends Ot{constructor(e,t,n,i,r,a,o,c,l,h=tr){if(h!==tr&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===tr&&(n=ms),n===void 0&&h===cr&&(n=or),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const jf=new Ot,Pu=new Wf(1,1),qf=new kf,Xf=new u0,Yf=new Gf,Lu=[],Iu=[],Du=new Float32Array(16),Nu=new Float32Array(9),ku=new Float32Array(4);function xr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Lu[i];if(r===void 0&&(r=new Float32Array(i),Lu[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Vt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function No(s,e){let t=Iu[e];t===void 0&&(t=new Int32Array(e),Iu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Tv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Av(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2fv(this.addr,e),Wt(t,e)}}function Ev(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;s.uniform3fv(this.addr,e),Wt(t,e)}}function Rv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4fv(this.addr,e),Wt(t,e)}}function Cv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;ku.set(n),s.uniformMatrix2fv(this.addr,!1,ku),Wt(t,n)}}function Pv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Nu.set(n),s.uniformMatrix3fv(this.addr,!1,Nu),Wt(t,n)}}function Lv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Du.set(n),s.uniformMatrix4fv(this.addr,!1,Du),Wt(t,n)}}function Iv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Dv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2iv(this.addr,e),Wt(t,e)}}function Nv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3iv(this.addr,e),Wt(t,e)}}function kv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4iv(this.addr,e),Wt(t,e)}}function Uv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Fv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2uiv(this.addr,e),Wt(t,e)}}function Ov(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3uiv(this.addr,e),Wt(t,e)}}function Bv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4uiv(this.addr,e),Wt(t,e)}}function zv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Pu.compareFunction=If,r=Pu):r=jf,t.setTexture2D(e||r,i)}function Hv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Xf,i)}function Gv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Yf,i)}function Vv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||qf,i)}function Wv(s){switch(s){case 5126:return Tv;case 35664:return Av;case 35665:return Ev;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Iv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return kv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Vv}}function jv(s,e){s.uniform1fv(this.addr,e)}function qv(s,e){const t=xr(e,this.size,2);s.uniform2fv(this.addr,t)}function Xv(s,e){const t=xr(e,this.size,3);s.uniform3fv(this.addr,t)}function Yv(s,e){const t=xr(e,this.size,4);s.uniform4fv(this.addr,t)}function Kv(s,e){const t=xr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $v(s,e){const t=xr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Jv(s,e){const t=xr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Qv(s,e){s.uniform1iv(this.addr,e)}function Zv(s,e){s.uniform2iv(this.addr,e)}function e_(s,e){s.uniform3iv(this.addr,e)}function t_(s,e){s.uniform4iv(this.addr,e)}function n_(s,e){s.uniform1uiv(this.addr,e)}function i_(s,e){s.uniform2uiv(this.addr,e)}function s_(s,e){s.uniform3uiv(this.addr,e)}function r_(s,e){s.uniform4uiv(this.addr,e)}function a_(s,e,t){const n=this.cache,i=e.length,r=No(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||jf,r[a])}function o_(s,e,t){const n=this.cache,i=e.length,r=No(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Xf,r[a])}function c_(s,e,t){const n=this.cache,i=e.length,r=No(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Yf,r[a])}function l_(s,e,t){const n=this.cache,i=e.length,r=No(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||qf,r[a])}function h_(s){switch(s){case 5126:return jv;case 35664:return qv;case 35665:return Xv;case 35666:return Yv;case 35674:return Kv;case 35675:return $v;case 35676:return Jv;case 5124:case 35670:return Qv;case 35667:case 35671:return Zv;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}class u_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wv(t.type)}}class d_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h_(t.type)}}class f_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const _c=/(\w+)(\])?(\[|\.)?/g;function Uu(s,e){s.seq.push(e),s.map[e.id]=e}function p_(s,e,t){const n=s.name,i=n.length;for(_c.lastIndex=0;;){const r=_c.exec(n),a=_c.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Uu(t,l===void 0?new u_(o,s,e):new d_(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new f_(o),Uu(t,u)),t=u}}}class oo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);p_(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Fu(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const m_=37297;let g_=0;function b_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ou=new We;function v_(s){$e._getMatrix(Ou,$e.workingColorSpace,s);const e=`mat3( ${Ou.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(s)){case Lo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Bu(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+b_(s.getShaderSource(e),a)}else return i}function __(s,e){const t=v_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x_(s,e){let t;switch(e){case mf:t="Linear";break;case gf:t="Reinhard";break;case bf:t="Cineon";break;case Ql:t="ACESFilmic";break;case vf:t="AgX";break;case _f:t="Neutral";break;case wm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fa=new S;function y_(){$e.getLuminanceCoefficients(Fa);const s=Fa.x.toFixed(4),e=Fa.y.toFixed(4),t=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function w_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function S_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Kr(s){return s!==""}function zu(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(s){return s.replace(T_,E_)}const A_=new Map;function E_(s,e){let t=qe[e];if(t===void 0){const n=A_.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cl(t)}const R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(s){return s.replace(R_,C_)}function C_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vu(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function P_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ff?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===pf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function L_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case rr:case ar:e="ENVMAP_TYPE_CUBE";break;case Po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ar:e="ENVMAP_MODE_REFRACTION";break}return e}function D_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Jl:e="ENVMAP_BLENDING_MULTIPLY";break;case ym:e="ENVMAP_BLENDING_MIX";break;case Mm:e="ENVMAP_BLENDING_ADD";break}return e}function N_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function k_(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=P_(t),l=L_(t),h=I_(t),u=D_(t),d=N_(t),f=M_(t),g=w_(r),b=i.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Kr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Kr).join(`
`),p.length>0&&(p+=`
`)):(m=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),p=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?qe.tonemapping_pars_fragment:"",t.toneMapping!==Ji?x_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,__("linearToOutputTexel",t.outputColorSpace),y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),a=Cl(a),a=zu(a,t),a=Hu(a,t),o=Cl(o),o=zu(o,t),o=Hu(o,t),a=Gu(a),o=Gu(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=_+m+a,v=_+p+o,T=Fu(i,i.VERTEX_SHADER,x),E=Fu(i,i.FRAGMENT_SHADER,v);i.attachShader(b,T),i.attachShader(b,E),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function y(L){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(b).trim(),z=i.getShaderInfoLog(T).trim(),W=i.getShaderInfoLog(E).trim();let Q=!0,q=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,T,E);else{const ie=Bu(i,T,"vertex"),X=Bu(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+ie+`
`+X)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||W==="")&&(q=!1);q&&(L.diagnostics={runnable:Q,programLog:H,vertexShader:{log:z,prefix:m},fragmentShader:{log:W,prefix:p}})}i.deleteShader(T),i.deleteShader(E),R=new oo(i,b),w=S_(i,b)}let R;this.getUniforms=function(){return R===void 0&&y(this),R};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(b,m_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=E,this}let U_=0;class F_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new O_(e),t.set(e,n)),n}}class O_{constructor(e){this.id=U_++,this.code=e,this.usedTimes=0}}function B_(s,e,t,n,i,r,a){const o=new Uf,c=new F_,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,L,H,z){const W=H.fog,Q=z.geometry,q=w.isMeshStandardMaterial?H.environment:null,ie=(w.isMeshStandardMaterial?t:e).get(w.envMap||q),X=ie&&ie.mapping===Po?ie.image.height:null,de=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const _e=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Pe=_e!==void 0?_e.length:0;let Xe=0;Q.morphAttributes.position!==void 0&&(Xe=1),Q.morphAttributes.normal!==void 0&&(Xe=2),Q.morphAttributes.color!==void 0&&(Xe=3);let gt,K,re,Ee;if(de){const ft=si[de];gt=ft.vertexShader,K=ft.fragmentShader}else gt=w.vertexShader,K=w.fragmentShader,c.update(w),re=c.getVertexShaderID(w),Ee=c.getFragmentShaderID(w);const fe=s.getRenderTarget(),Ue=s.state.buffers.depth.getReversed(),He=z.isInstancedMesh===!0,Ye=z.isBatchedMesh===!0,Lt=!!w.map,nt=!!w.matcap,kt=!!ie,U=!!w.aoMap,Tn=!!w.lightMap,Ze=!!w.bumpMap,et=!!w.normalMap,De=!!w.displacementMap,Mt=!!w.emissiveMap,Le=!!w.metalnessMap,P=!!w.roughnessMap,A=w.anisotropy>0,B=w.clearcoat>0,$=w.dispersion>0,ee=w.iridescence>0,Y=w.sheen>0,Re=w.transmission>0,pe=A&&!!w.anisotropyMap,xe=B&&!!w.clearcoatMap,it=B&&!!w.clearcoatNormalMap,ne=B&&!!w.clearcoatRoughnessMap,ye=ee&&!!w.iridescenceMap,ke=ee&&!!w.iridescenceThicknessMap,Oe=Y&&!!w.sheenColorMap,Me=Y&&!!w.sheenRoughnessMap,tt=!!w.specularMap,je=!!w.specularColorMap,vt=!!w.specularIntensityMap,D=Re&&!!w.transmissionMap,ue=Re&&!!w.thicknessMap,j=!!w.gradientMap,J=!!w.alphaMap,be=w.alphaTest>0,me=!!w.alphaHash,Ge=!!w.extensions;let Dt=Ji;w.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Dt=s.toneMapping);const tn={shaderID:de,shaderType:w.type,shaderName:w.name,vertexShader:gt,fragmentShader:K,defines:w.defines,customVertexShaderID:re,customFragmentShaderID:Ee,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ye,batchingColor:Ye&&z._colorsTexture!==null,instancing:He,instancingColor:He&&z.instanceColor!==null,instancingMorph:He&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:fe===null?s.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:fn,alphaToCoverage:!!w.alphaToCoverage,map:Lt,matcap:nt,envMap:kt,envMapMode:kt&&ie.mapping,envMapCubeUVHeight:X,aoMap:U,lightMap:Tn,bumpMap:Ze,normalMap:et,displacementMap:d&&De,emissiveMap:Mt,normalMapObjectSpace:et&&w.normalMapType===Im,normalMapTangentSpace:et&&w.normalMapType===oh,metalnessMap:Le,roughnessMap:P,anisotropy:A,anisotropyMap:pe,clearcoat:B,clearcoatMap:xe,clearcoatNormalMap:it,clearcoatRoughnessMap:ne,dispersion:$,iridescence:ee,iridescenceMap:ye,iridescenceThicknessMap:ke,sheen:Y,sheenColorMap:Oe,sheenRoughnessMap:Me,specularMap:tt,specularColorMap:je,specularIntensityMap:vt,transmission:Re,transmissionMap:D,thicknessMap:ue,gradientMap:j,opaque:w.transparent===!1&&w.blending===er&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:be,alphaHash:me,combine:w.combine,mapUv:Lt&&b(w.map.channel),aoMapUv:U&&b(w.aoMap.channel),lightMapUv:Tn&&b(w.lightMap.channel),bumpMapUv:Ze&&b(w.bumpMap.channel),normalMapUv:et&&b(w.normalMap.channel),displacementMapUv:De&&b(w.displacementMap.channel),emissiveMapUv:Mt&&b(w.emissiveMap.channel),metalnessMapUv:Le&&b(w.metalnessMap.channel),roughnessMapUv:P&&b(w.roughnessMap.channel),anisotropyMapUv:pe&&b(w.anisotropyMap.channel),clearcoatMapUv:xe&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:it&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:Me&&b(w.sheenRoughnessMap.channel),specularMapUv:tt&&b(w.specularMap.channel),specularColorMapUv:je&&b(w.specularColorMap.channel),specularIntensityMapUv:vt&&b(w.specularIntensityMap.channel),transmissionMapUv:D&&b(w.transmissionMap.channel),thicknessMapUv:ue&&b(w.thicknessMap.channel),alphaMapUv:J&&b(w.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(et||A),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Q.attributes.uv&&(Lt||J),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ue,skinning:z.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Lt&&w.map.isVideoTexture===!0&&$e.getTransfer(w.map.colorSpace)===pt,decodeVideoTextureEmissive:Mt&&w.emissiveMap.isVideoTexture===!0&&$e.getTransfer(w.emissiveMap.colorSpace)===pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ut,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ge&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&w.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return tn.vertexUv1s=l.has(1),tn.vertexUv2s=l.has(2),tn.vertexUv3s=l.has(3),l.clear(),tn}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(_(M,w),x(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){const M=g[w.type];let L;if(M){const H=si[M];L=dr.clone(H.uniforms)}else L=w.uniforms;return L}function T(w,M){let L;for(let H=0,z=h.length;H<z;H++){const W=h[H];if(W.cacheKey===M){L=W,++L.usedTimes;break}}return L===void 0&&(L=new k_(s,M,w,r),h.push(L)),L}function E(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function y(w){c.remove(w)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:y,programs:h,dispose:R}}function z_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function H_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Wu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ju(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,b,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=b,p.group=m),e++,p}function o(u,d,f,g,b,m){const p=a(u,d,f,g,b,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,b,m){const p=a(u,d,f,g,b,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||H_),n.length>1&&n.sort(d||Wu),i.length>1&&i.sort(d||Wu)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function G_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new ju,s.set(n,[a])):i>=r.length?(a=new ju,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function V_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new le};break;case"SpotLight":t={position:new S,direction:new S,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new le,groundColor:new le};break;case"RectAreaLight":t={color:new le,position:new S,halfWidth:new S,halfHeight:new S};break}return s[e.id]=t,t}}}function W_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let j_=0;function q_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function X_(s){const e=new V_,t=W_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new S);const i=new S,r=new Ie,a=new Ie;function o(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,b=0,m=0,p=0,_=0,x=0,v=0,T=0,E=0,y=0;l.sort(q_);for(let w=0,M=l.length;w<M;w++){const L=l[w],H=L.color,z=L.intensity,W=L.distance,Q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=H.r*z,u+=H.g*z,d+=H.b*z;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],z);y++}else if(L.isDirectionalLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ie=L.shadow,X=t.get(L);X.shadowIntensity=ie.intensity,X.shadowBias=ie.bias,X.shadowNormalBias=ie.normalBias,X.shadowRadius=ie.radius,X.shadowMapSize=ie.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=Q,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=q,f++}else if(L.isSpotLight){const q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(H).multiplyScalar(z),q.distance=W,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[b]=q;const ie=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,ie.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[b]=ie.matrix,L.castShadow){const X=t.get(L);X.shadowIntensity=ie.intensity,X.shadowBias=ie.bias,X.shadowNormalBias=ie.normalBias,X.shadowRadius=ie.radius,X.shadowMapSize=ie.mapSize,n.spotShadow[b]=X,n.spotShadowMap[b]=Q,v++}b++}else if(L.isRectAreaLight){const q=e.get(L);q.color.copy(H).multiplyScalar(z),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=q,m++}else if(L.isPointLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const ie=L.shadow,X=t.get(L);X.shadowIntensity=ie.intensity,X.shadowBias=ie.bias,X.shadowNormalBias=ie.normalBias,X.shadowRadius=ie.radius,X.shadowMapSize=ie.mapSize,X.shadowCameraNear=ie.camera.near,X.shadowCameraFar=ie.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=q,g++}else if(L.isHemisphereLight){const q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(z),q.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=q,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==y)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=y,R.directionalLength=f,R.pointLength=g,R.spotLength=b,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=y,n.version=j_++)}function c(l,h){let u=0,d=0,f=0,g=0,b=0;const m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const x=l[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const v=n.hemi[b];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function qu(s){const e=new X_(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Y_(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new qu(s),e.set(i,[o])):r>=a.length?(o=new qu(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class K_ extends Fn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $_ extends Fn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Z_(s,e,t){let n=new lh;const i=new te,r=new te,a=new st,o=new K_({depthPacking:Lm}),c=new $_,l={},h=t.maxTextureSize,u={[Ii]:en,[en]:Ii,[Ut]:Ut},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:J_,fragmentShader:Q_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new bt;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new I(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ff;let p=this.type;this.render=function(E,y,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const w=s.getRenderTarget(),M=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Ci),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=p!==yi&&this.type===yi,W=p===yi&&this.type!==yi;for(let Q=0,q=E.length;Q<q;Q++){const ie=E[Q],X=ie.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const de=X.getFrameExtents();if(i.multiply(de),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/de.x),i.x=r.x*de.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/de.y),i.y=r.y*de.y,X.mapSize.y=r.y)),X.map===null||z===!0||W===!0){const Pe=this.type!==yi?{minFilter:un,magFilter:un}:{};X.map!==null&&X.map.dispose(),X.map=new kn(i.x,i.y,Pe),X.map.texture.name=ie.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const _e=X.getViewportCount();for(let Pe=0;Pe<_e;Pe++){const Xe=X.getViewport(Pe);a.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),H.viewport(a),X.updateMatrices(ie,Pe),n=X.getFrustum(),v(y,R,X.camera,ie,this.type)}X.isPointLightShadow!==!0&&this.type===yi&&_(X,R),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,M,L)};function _(E,y){const R=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new kn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(y,null,R,d,b,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(y,null,R,f,b,null)}function x(E,y,R,w){let M=null;const L=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?c:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const H=M.uuid,z=y.uuid;let W=l[H];W===void 0&&(W={},l[H]=W);let Q=W[z];Q===void 0&&(Q=M.clone(),W[z]=Q,y.addEventListener("dispose",T)),M=Q}if(M.visible=y.visible,M.wireframe=y.wireframe,w===yi?M.side=y.shadowSide!==null?y.shadowSide:y.side:M.side=y.shadowSide!==null?y.shadowSide:u[y.side],M.alphaMap=y.alphaMap,M.alphaTest=y.alphaTest,M.map=y.map,M.clipShadows=y.clipShadows,M.clippingPlanes=y.clippingPlanes,M.clipIntersection=y.clipIntersection,M.displacementMap=y.displacementMap,M.displacementScale=y.displacementScale,M.displacementBias=y.displacementBias,M.wireframeLinewidth=y.wireframeLinewidth,M.linewidth=y.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=s.properties.get(M);H.light=R}return M}function v(E,y,R,w,M){if(E.visible===!1)return;if(E.layers.test(y.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===yi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const z=e.update(E),W=E.material;if(Array.isArray(W)){const Q=z.groups;for(let q=0,ie=Q.length;q<ie;q++){const X=Q[q],de=W[X.materialIndex];if(de&&de.visible){const _e=x(E,de,w,M);E.onBeforeShadow(s,E,y,R,z,_e,X),s.renderBufferDirect(R,null,z,_e,E,X),E.onAfterShadow(s,E,y,R,z,_e,X)}}}else if(W.visible){const Q=x(E,W,w,M);E.onBeforeShadow(s,E,y,R,z,Q,null),s.renderBufferDirect(R,null,z,Q,E,null),E.onAfterShadow(s,E,y,R,z,Q,null)}}const H=E.children;for(let z=0,W=H.length;z<W;z++)v(H[z],y,R,w,M)}function T(E){E.target.removeEventListener("dispose",T);for(const R in l){const w=l[R],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const ex={[qc]:bo,[Xc]:$c,[Yc]:Jc,[sr]:Kc,[bo]:qc,[$c]:Xc,[Jc]:Yc,[Kc]:sr};function tx(s,e){function t(){let D=!1;const ue=new st;let j=null;const J=new st(0,0,0,0);return{setMask:function(be){j!==be&&!D&&(s.colorMask(be,be,be,be),j=be)},setLocked:function(be){D=be},setClear:function(be,me,Ge,Dt,tn){tn===!0&&(be*=Dt,me*=Dt,Ge*=Dt),ue.set(be,me,Ge,Dt),J.equals(ue)===!1&&(s.clearColor(be,me,Ge,Dt),J.copy(ue))},reset:function(){D=!1,j=null,J.set(-1,0,0,0)}}}function n(){let D=!1,ue=!1,j=null,J=null,be=null;return{setReversed:function(me){if(ue!==me){const Ge=e.get("EXT_clip_control");ue?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const Dt=be;be=null,this.setClear(Dt)}ue=me},getReversed:function(){return ue},setTest:function(me){me?fe(s.DEPTH_TEST):Ue(s.DEPTH_TEST)},setMask:function(me){j!==me&&!D&&(s.depthMask(me),j=me)},setFunc:function(me){if(ue&&(me=ex[me]),J!==me){switch(me){case qc:s.depthFunc(s.NEVER);break;case bo:s.depthFunc(s.ALWAYS);break;case Xc:s.depthFunc(s.LESS);break;case sr:s.depthFunc(s.LEQUAL);break;case Yc:s.depthFunc(s.EQUAL);break;case Kc:s.depthFunc(s.GEQUAL);break;case $c:s.depthFunc(s.GREATER);break;case Jc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=me}},setLocked:function(me){D=me},setClear:function(me){be!==me&&(ue&&(me=1-me),s.clearDepth(me),be=me)},reset:function(){D=!1,j=null,J=null,be=null,ue=!1}}}function i(){let D=!1,ue=null,j=null,J=null,be=null,me=null,Ge=null,Dt=null,tn=null;return{setTest:function(ft){D||(ft?fe(s.STENCIL_TEST):Ue(s.STENCIL_TEST))},setMask:function(ft){ue!==ft&&!D&&(s.stencilMask(ft),ue=ft)},setFunc:function(ft,zn,di){(j!==ft||J!==zn||be!==di)&&(s.stencilFunc(ft,zn,di),j=ft,J=zn,be=di)},setOp:function(ft,zn,di){(me!==ft||Ge!==zn||Dt!==di)&&(s.stencilOp(ft,zn,di),me=ft,Ge=zn,Dt=di)},setLocked:function(ft){D=ft},setClear:function(ft){tn!==ft&&(s.clearStencil(ft),tn=ft)},reset:function(){D=!1,ue=null,j=null,J=null,be=null,me=null,Ge=null,Dt=null,tn=null}}}const r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,_=null,x=null,v=null,T=null,E=null,y=new le(0,0,0),R=0,w=!1,M=null,L=null,H=null,z=null,W=null;const Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ie=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=ie>=1):X.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=ie>=2);let de=null,_e={};const Pe=s.getParameter(s.SCISSOR_BOX),Xe=s.getParameter(s.VIEWPORT),gt=new st().fromArray(Pe),K=new st().fromArray(Xe);function re(D,ue,j,J){const be=new Uint8Array(4),me=s.createTexture();s.bindTexture(D,me),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<j;Ge++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(ue+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return me}const Ee={};Ee[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(s.DEPTH_TEST),a.setFunc(sr),Ze(!1),et(Jh),fe(s.CULL_FACE),U(Ci);function fe(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ue(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function He(D,ue){return u[D]!==ue?(s.bindFramebuffer(D,ue),u[D]=ue,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ue),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ye(D,ue){let j=f,J=!1;if(D){j=d.get(ue),j===void 0&&(j=[],d.set(ue,j));const be=D.textures;if(j.length!==be.length||j[0]!==s.COLOR_ATTACHMENT0){for(let me=0,Ge=be.length;me<Ge;me++)j[me]=s.COLOR_ATTACHMENT0+me;j.length=be.length,J=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,J=!0);J&&s.drawBuffers(j)}function Lt(D){return g!==D?(s.useProgram(D),g=D,!0):!1}const nt={[us]:s.FUNC_ADD,[sm]:s.FUNC_SUBTRACT,[rm]:s.FUNC_REVERSE_SUBTRACT};nt[am]=s.MIN,nt[om]=s.MAX;const kt={[cm]:s.ZERO,[lm]:s.ONE,[hm]:s.SRC_COLOR,[Wc]:s.SRC_ALPHA,[gm]:s.SRC_ALPHA_SATURATE,[pm]:s.DST_COLOR,[dm]:s.DST_ALPHA,[um]:s.ONE_MINUS_SRC_COLOR,[jc]:s.ONE_MINUS_SRC_ALPHA,[mm]:s.ONE_MINUS_DST_COLOR,[fm]:s.ONE_MINUS_DST_ALPHA,[bm]:s.CONSTANT_COLOR,[vm]:s.ONE_MINUS_CONSTANT_COLOR,[_m]:s.CONSTANT_ALPHA,[xm]:s.ONE_MINUS_CONSTANT_ALPHA};function U(D,ue,j,J,be,me,Ge,Dt,tn,ft){if(D===Ci){b===!0&&(Ue(s.BLEND),b=!1);return}if(b===!1&&(fe(s.BLEND),b=!0),D!==im){if(D!==m||ft!==w){if((p!==us||v!==us)&&(s.blendEquation(s.FUNC_ADD),p=us,v=us),ft)switch(D){case er:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pi:s.blendFunc(s.ONE,s.ONE);break;case Qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case er:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,x=null,T=null,E=null,y.set(0,0,0),R=0,m=D,w=ft}return}be=be||ue,me=me||j,Ge=Ge||J,(ue!==p||be!==v)&&(s.blendEquationSeparate(nt[ue],nt[be]),p=ue,v=be),(j!==_||J!==x||me!==T||Ge!==E)&&(s.blendFuncSeparate(kt[j],kt[J],kt[me],kt[Ge]),_=j,x=J,T=me,E=Ge),(Dt.equals(y)===!1||tn!==R)&&(s.blendColor(Dt.r,Dt.g,Dt.b,tn),y.copy(Dt),R=tn),m=D,w=!1}function Tn(D,ue){D.side===Ut?Ue(s.CULL_FACE):fe(s.CULL_FACE);let j=D.side===en;ue&&(j=!j),Ze(j),D.blending===er&&D.transparent===!1?U(Ci):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const J=D.stencilWrite;o.setTest(J),J&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Mt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?fe(s.SAMPLE_ALPHA_TO_COVERAGE):Ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(D){M!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),M=D)}function et(D){D!==tm?(fe(s.CULL_FACE),D!==L&&(D===Jh?s.cullFace(s.BACK):D===nm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ue(s.CULL_FACE),L=D}function De(D){D!==H&&(q&&s.lineWidth(D),H=D)}function Mt(D,ue,j){D?(fe(s.POLYGON_OFFSET_FILL),(z!==ue||W!==j)&&(s.polygonOffset(ue,j),z=ue,W=j)):Ue(s.POLYGON_OFFSET_FILL)}function Le(D){D?fe(s.SCISSOR_TEST):Ue(s.SCISSOR_TEST)}function P(D){D===void 0&&(D=s.TEXTURE0+Q-1),de!==D&&(s.activeTexture(D),de=D)}function A(D,ue,j){j===void 0&&(de===null?j=s.TEXTURE0+Q-1:j=de);let J=_e[j];J===void 0&&(J={type:void 0,texture:void 0},_e[j]=J),(J.type!==D||J.texture!==ue)&&(de!==j&&(s.activeTexture(j),de=j),s.bindTexture(D,ue||Ee[D]),J.type=D,J.texture=ue)}function B(){const D=_e[de];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ke(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(D){gt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),gt.copy(D))}function Me(D){K.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),K.copy(D))}function tt(D,ue){let j=l.get(ue);j===void 0&&(j=new WeakMap,l.set(ue,j));let J=j.get(D);J===void 0&&(J=s.getUniformBlockIndex(ue,D.name),j.set(D,J))}function je(D,ue){const J=l.get(ue).get(D);c.get(ue)!==J&&(s.uniformBlockBinding(ue,J,D.__bindingPointIndex),c.set(ue,J))}function vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},de=null,_e={},u={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,_=null,x=null,v=null,T=null,E=null,y=new le(0,0,0),R=0,w=!1,M=null,L=null,H=null,z=null,W=null,gt.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ue,bindFramebuffer:He,drawBuffers:Ye,useProgram:Lt,setBlending:U,setMaterial:Tn,setFlipSided:Ze,setCullFace:et,setLineWidth:De,setPolygonOffset:Mt,setScissorTest:Le,activeTexture:P,bindTexture:A,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:ee,texImage2D:ye,texImage3D:ke,updateUBOMapping:tt,uniformBlockBinding:je,texStorage2D:it,texStorage3D:ne,texSubImage2D:Y,texSubImage3D:Re,compressedTexSubImage2D:pe,compressedTexSubImage3D:xe,scissor:Oe,viewport:Me,reset:vt}}function Xu(s,e,t,n){const i=nx(n);switch(t){case Tf:return s*e;case Ef:return s*e;case Rf:return s*e*2;case nh:return s*e/i.components*i.byteLength;case ih:return s*e/i.components*i.byteLength;case Cf:return s*e*2/i.components*i.byteLength;case sh:return s*e*2/i.components*i.byteLength;case Af:return s*e*3/i.components*i.byteLength;case Nn:return s*e*4/i.components*i.byteLength;case rh:return s*e*4/i.components*i.byteLength;case no:case io:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(s,16)*Math.max(e,8)/4;case el:case nl:return Math.max(s,8)*Math.max(e,8)/2;case sl:case rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case _l:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ao:case yl:case Ml:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pf:case wl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Sl:case Tl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nx(s){switch(s){case Di:case Mf:return{byteLength:1,components:1};case sa:case wf:case ai:return{byteLength:2,components:1};case eh:case th:return{byteLength:2,components:4};case ms:case Zl:case Jn:return{byteLength:4,components:1};case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ix(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new te,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,A){return f?new OffscreenCanvas(P,A):oa("canvas")}function b(P,A,B){let $=1;const ee=Le(P);if((ee.width>B||ee.height>B)&&($=B/Math.max(ee.width,ee.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Y=Math.floor($*ee.width),Re=Math.floor($*ee.height);u===void 0&&(u=g(Y,Re));const pe=A?g(Y,Re):u;return pe.width=Y,pe.height=Re,pe.getContext("2d").drawImage(P,0,0,Y,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+Re+")."),pe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(P,A,B,$,ee=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=A;if(A===s.RED&&(B===s.FLOAT&&(Y=s.R32F),B===s.HALF_FLOAT&&(Y=s.R16F),B===s.UNSIGNED_BYTE&&(Y=s.R8)),A===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.R8UI),B===s.UNSIGNED_SHORT&&(Y=s.R16UI),B===s.UNSIGNED_INT&&(Y=s.R32UI),B===s.BYTE&&(Y=s.R8I),B===s.SHORT&&(Y=s.R16I),B===s.INT&&(Y=s.R32I)),A===s.RG&&(B===s.FLOAT&&(Y=s.RG32F),B===s.HALF_FLOAT&&(Y=s.RG16F),B===s.UNSIGNED_BYTE&&(Y=s.RG8)),A===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RG8UI),B===s.UNSIGNED_SHORT&&(Y=s.RG16UI),B===s.UNSIGNED_INT&&(Y=s.RG32UI),B===s.BYTE&&(Y=s.RG8I),B===s.SHORT&&(Y=s.RG16I),B===s.INT&&(Y=s.RG32I)),A===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),B===s.UNSIGNED_INT&&(Y=s.RGB32UI),B===s.BYTE&&(Y=s.RGB8I),B===s.SHORT&&(Y=s.RGB16I),B===s.INT&&(Y=s.RGB32I)),A===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),B===s.UNSIGNED_INT&&(Y=s.RGBA32UI),B===s.BYTE&&(Y=s.RGBA8I),B===s.SHORT&&(Y=s.RGBA16I),B===s.INT&&(Y=s.RGBA32I)),A===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),A===s.RGBA){const Re=ee?Lo:$e.getTransfer($);B===s.FLOAT&&(Y=s.RGBA32F),B===s.HALF_FLOAT&&(Y=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Y=Re===pt?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(P,A){let B;return P?A===null||A===ms||A===or?B=s.DEPTH24_STENCIL8:A===Jn?B=s.DEPTH32F_STENCIL8:A===sa&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ms||A===or?B=s.DEPTH_COMPONENT24:A===Jn?B=s.DEPTH_COMPONENT32F:A===sa&&(B=s.DEPTH_COMPONENT16),B}function T(P,A){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==un&&P.minFilter!==Sn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function E(P){const A=P.target;A.removeEventListener("dispose",E),R(A),A.isVideoTexture&&h.delete(A)}function y(P){const A=P.target;A.removeEventListener("dispose",y),M(A)}function R(P){const A=n.get(P);if(A.__webglInit===void 0)return;const B=P.source,$=d.get(B);if($){const ee=$[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(P),Object.keys($).length===0&&d.delete(B)}n.remove(P)}function w(P){const A=n.get(P);s.deleteTexture(A.__webglTexture);const B=P.source,$=d.get(B);delete $[A.__cacheKey],a.memory.textures--}function M(P){const A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let ee=0;ee<A.__webglFramebuffer[$].length;ee++)s.deleteFramebuffer(A.__webglFramebuffer[$][ee]);else s.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)s.deleteFramebuffer(A.__webglFramebuffer[$]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const B=P.textures;for(let $=0,ee=B.length;$<ee;$++){const Y=n.get(B[$]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(B[$])}n.remove(P)}let L=0;function H(){L=0}function z(){const P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function W(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function Q(P,A){const B=n.get(P);if(P.isVideoTexture&&De(P),P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,P,A);return}}t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+A)}function q(P,A){const B=n.get(P);if(P.version>0&&B.__version!==P.version){K(B,P,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+A)}function ie(P,A){const B=n.get(P);if(P.version>0&&B.__version!==P.version){K(B,P,A);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+A)}function X(P,A){const B=n.get(P);if(P.version>0&&B.__version!==P.version){re(B,P,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+A)}const de={[Ln]:s.REPEAT,[Ti]:s.CLAMP_TO_EDGE,[vo]:s.MIRRORED_REPEAT},_e={[un]:s.NEAREST,[yf]:s.NEAREST_MIPMAP_NEAREST,[Xr]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[to]:s.LINEAR_MIPMAP_NEAREST,[Ai]:s.LINEAR_MIPMAP_LINEAR},Pe={[Dm]:s.NEVER,[Bm]:s.ALWAYS,[Nm]:s.LESS,[If]:s.LEQUAL,[km]:s.EQUAL,[Om]:s.GEQUAL,[Um]:s.GREATER,[Fm]:s.NOTEQUAL};function Xe(P,A){if(A.type===Jn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Sn||A.magFilter===to||A.magFilter===Xr||A.magFilter===Ai||A.minFilter===Sn||A.minFilter===to||A.minFilter===Xr||A.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,de[A.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,de[A.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,de[A.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,_e[A.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,_e[A.minFilter]),A.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Pe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===un||A.minFilter!==Xr&&A.minFilter!==Ai||A.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function gt(P,A){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",E));const $=A.source;let ee=d.get($);ee===void 0&&(ee={},d.set($,ee));const Y=W(A);if(Y!==P.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[Y].usedTimes++;const Re=ee[P.__cacheKey];Re!==void 0&&(ee[P.__cacheKey].usedTimes--,Re.usedTimes===0&&w(A)),P.__cacheKey=Y,P.__webglTexture=ee[Y].texture}return B}function K(P,A,B){let $=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&($=s.TEXTURE_3D);const ee=gt(P,A),Y=A.source;t.bindTexture($,P.__webglTexture,s.TEXTURE0+B);const Re=n.get(Y);if(Y.version!==Re.__version||ee===!0){t.activeTexture(s.TEXTURE0+B);const pe=$e.getPrimaries($e.workingColorSpace),xe=A.colorSpace===Xi?null:$e.getPrimaries(A.colorSpace),it=A.colorSpace===Xi||pe===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ne=b(A.image,!1,i.maxTextureSize);ne=Mt(A,ne);const ye=r.convert(A.format,A.colorSpace),ke=r.convert(A.type);let Oe=x(A.internalFormat,ye,ke,A.colorSpace,A.isVideoTexture);Xe($,A);let Me;const tt=A.mipmaps,je=A.isVideoTexture!==!0,vt=Re.__version===void 0||ee===!0,D=Y.dataReady,ue=T(A,ne);if(A.isDepthTexture)Oe=v(A.format===cr,A.type),vt&&(je?t.texStorage2D(s.TEXTURE_2D,1,Oe,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Oe,ne.width,ne.height,0,ye,ke,null));else if(A.isDataTexture)if(tt.length>0){je&&vt&&t.texStorage2D(s.TEXTURE_2D,ue,Oe,tt[0].width,tt[0].height);for(let j=0,J=tt.length;j<J;j++)Me=tt[j],je?D&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Me.width,Me.height,ye,ke,Me.data):t.texImage2D(s.TEXTURE_2D,j,Oe,Me.width,Me.height,0,ye,ke,Me.data);A.generateMipmaps=!1}else je?(vt&&t.texStorage2D(s.TEXTURE_2D,ue,Oe,ne.width,ne.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne.width,ne.height,ye,ke,ne.data)):t.texImage2D(s.TEXTURE_2D,0,Oe,ne.width,ne.height,0,ye,ke,ne.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){je&&vt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,Oe,tt[0].width,tt[0].height,ne.depth);for(let j=0,J=tt.length;j<J;j++)if(Me=tt[j],A.format!==Nn)if(ye!==null)if(je){if(D)if(A.layerUpdates.size>0){const be=Xu(Me.width,Me.height,A.format,A.type);for(const me of A.layerUpdates){const Ge=Me.data.subarray(me*be/Me.data.BYTES_PER_ELEMENT,(me+1)*be/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,me,Me.width,Me.height,1,ye,Ge)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Me.width,Me.height,ne.depth,ye,Me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Oe,Me.width,Me.height,ne.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Me.width,Me.height,ne.depth,ye,ke,Me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,Oe,Me.width,Me.height,ne.depth,0,ye,ke,Me.data)}else{je&&vt&&t.texStorage2D(s.TEXTURE_2D,ue,Oe,tt[0].width,tt[0].height);for(let j=0,J=tt.length;j<J;j++)Me=tt[j],A.format!==Nn?ye!==null?je?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(s.TEXTURE_2D,j,Oe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?D&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Me.width,Me.height,ye,ke,Me.data):t.texImage2D(s.TEXTURE_2D,j,Oe,Me.width,Me.height,0,ye,ke,Me.data)}else if(A.isDataArrayTexture)if(je){if(vt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,Oe,ne.width,ne.height,ne.depth),D)if(A.layerUpdates.size>0){const j=Xu(ne.width,ne.height,A.format,A.type);for(const J of A.layerUpdates){const be=ne.data.subarray(J*j/ne.data.BYTES_PER_ELEMENT,(J+1)*j/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,ye,ke,be)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ye,ke,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,ne.width,ne.height,ne.depth,0,ye,ke,ne.data);else if(A.isData3DTexture)je?(vt&&t.texStorage3D(s.TEXTURE_3D,ue,Oe,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ye,ke,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,ne.width,ne.height,ne.depth,0,ye,ke,ne.data);else if(A.isFramebufferTexture){if(vt)if(je)t.texStorage2D(s.TEXTURE_2D,ue,Oe,ne.width,ne.height);else{let j=ne.width,J=ne.height;for(let be=0;be<ue;be++)t.texImage2D(s.TEXTURE_2D,be,Oe,j,J,0,ye,ke,null),j>>=1,J>>=1}}else if(tt.length>0){if(je&&vt){const j=Le(tt[0]);t.texStorage2D(s.TEXTURE_2D,ue,Oe,j.width,j.height)}for(let j=0,J=tt.length;j<J;j++)Me=tt[j],je?D&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ye,ke,Me):t.texImage2D(s.TEXTURE_2D,j,Oe,ye,ke,Me);A.generateMipmaps=!1}else if(je){if(vt){const j=Le(ne);t.texStorage2D(s.TEXTURE_2D,ue,Oe,j.width,j.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,ke,ne)}else t.texImage2D(s.TEXTURE_2D,0,Oe,ye,ke,ne);m(A)&&p($),Re.__version=Y.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function re(P,A,B){if(A.image.length!==6)return;const $=gt(P,A),ee=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+B);const Y=n.get(ee);if(ee.version!==Y.__version||$===!0){t.activeTexture(s.TEXTURE0+B);const Re=$e.getPrimaries($e.workingColorSpace),pe=A.colorSpace===Xi?null:$e.getPrimaries(A.colorSpace),xe=A.colorSpace===Xi||Re===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const it=A.isCompressedTexture||A.image[0].isCompressedTexture,ne=A.image[0]&&A.image[0].isDataTexture,ye=[];for(let J=0;J<6;J++)!it&&!ne?ye[J]=b(A.image[J],!0,i.maxCubemapSize):ye[J]=ne?A.image[J].image:A.image[J],ye[J]=Mt(A,ye[J]);const ke=ye[0],Oe=r.convert(A.format,A.colorSpace),Me=r.convert(A.type),tt=x(A.internalFormat,Oe,Me,A.colorSpace),je=A.isVideoTexture!==!0,vt=Y.__version===void 0||$===!0,D=ee.dataReady;let ue=T(A,ke);Xe(s.TEXTURE_CUBE_MAP,A);let j;if(it){je&&vt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,tt,ke.width,ke.height);for(let J=0;J<6;J++){j=ye[J].mipmaps;for(let be=0;be<j.length;be++){const me=j[be];A.format!==Nn?Oe!==null?je?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,me.width,me.height,Oe,me.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,tt,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,me.width,me.height,Oe,Me,me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,tt,me.width,me.height,0,Oe,Me,me.data)}}}else{if(j=A.mipmaps,je&&vt){j.length>0&&ue++;const J=Le(ye[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,tt,J.width,J.height)}for(let J=0;J<6;J++)if(ne){je?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ye[J].width,ye[J].height,Oe,Me,ye[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,tt,ye[J].width,ye[J].height,0,Oe,Me,ye[J].data);for(let be=0;be<j.length;be++){const Ge=j[be].image[J].image;je?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,Ge.width,Ge.height,Oe,Me,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,tt,Ge.width,Ge.height,0,Oe,Me,Ge.data)}}else{je?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Oe,Me,ye[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,tt,Oe,Me,ye[J]);for(let be=0;be<j.length;be++){const me=j[be];je?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,Oe,Me,me.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,tt,Oe,Me,me.image[J])}}}m(A)&&p(s.TEXTURE_CUBE_MAP),Y.__version=ee.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Ee(P,A,B,$,ee,Y){const Re=r.convert(B.format,B.colorSpace),pe=r.convert(B.type),xe=x(B.internalFormat,Re,pe,B.colorSpace),it=n.get(A),ne=n.get(B);if(ne.__renderTarget=A,!it.__hasExternalTextures){const ye=Math.max(1,A.width>>Y),ke=Math.max(1,A.height>>Y);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,xe,ye,ke,A.depth,0,Re,pe,null):t.texImage2D(ee,Y,xe,ye,ke,0,Re,pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),et(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,ee,ne.__webglTexture,0,Ze(A)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,ee,ne.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(P,A,B){if(s.bindRenderbuffer(s.RENDERBUFFER,P),A.depthBuffer){const $=A.depthTexture,ee=$&&$.isDepthTexture?$.type:null,Y=v(A.stencilBuffer,ee),Re=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=Ze(A);et(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe,Y,A.width,A.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,Y,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Y,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,P)}else{const $=A.textures;for(let ee=0;ee<$.length;ee++){const Y=$[ee],Re=r.convert(Y.format,Y.colorSpace),pe=r.convert(Y.type),xe=x(Y.internalFormat,Re,pe,Y.colorSpace),it=Ze(A);B&&et(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,xe,A.width,A.height):et(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,xe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,xe,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(A.depthTexture);$.__renderTarget=A,(!$.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Q(A.depthTexture,0);const ee=$.__webglTexture,Y=Ze(A);if(A.depthTexture.format===tr)et(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(A.depthTexture.format===cr)et(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function He(P){const A=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),$){const ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,$.removeEventListener("dispose",ee)};$.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=$}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ue(A.__webglFramebuffer,P)}else if(B){A.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[$]),A.__webglDepthbuffer[$]===void 0)A.__webglDepthbuffer[$]=s.createRenderbuffer(),fe(A.__webglDepthbuffer[$],P,!1);else{const ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=A.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),fe(A.__webglDepthbuffer,P,!1);else{const $=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(P,A,B){const $=n.get(P);A!==void 0&&Ee($.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&He(P)}function Lt(P){const A=P.texture,B=n.get(P),$=n.get(A);P.addEventListener("dispose",y);const ee=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Re=ee.length>1;if(Re||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=A.version,a.memory.textures++),Y){B.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(A.mipmaps&&A.mipmaps.length>0){B.__webglFramebuffer[pe]=[];for(let xe=0;xe<A.mipmaps.length;xe++)B.__webglFramebuffer[pe][xe]=s.createFramebuffer()}else B.__webglFramebuffer[pe]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){B.__webglFramebuffer=[];for(let pe=0;pe<A.mipmaps.length;pe++)B.__webglFramebuffer[pe]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Re)for(let pe=0,xe=ee.length;pe<xe;pe++){const it=n.get(ee[pe]);it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&et(P)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){const xe=ee[pe];B.__webglColorRenderbuffer[pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[pe]);const it=r.convert(xe.format,xe.colorSpace),ne=r.convert(xe.type),ye=x(xe.internalFormat,it,ne,xe.colorSpace,P.isXRRenderTarget===!0),ke=Ze(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,ye,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,B.__webglColorRenderbuffer[pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),fe(B.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Xe(s.TEXTURE_CUBE_MAP,A);for(let pe=0;pe<6;pe++)if(A.mipmaps&&A.mipmaps.length>0)for(let xe=0;xe<A.mipmaps.length;xe++)Ee(B.__webglFramebuffer[pe][xe],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe);else Ee(B.__webglFramebuffer[pe],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let pe=0,xe=ee.length;pe<xe;pe++){const it=ee[pe],ne=n.get(it);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture),Xe(s.TEXTURE_2D,it),Ee(B.__webglFramebuffer,P,it,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,0),m(it)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let pe=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,$.__webglTexture),Xe(pe,A),A.mipmaps&&A.mipmaps.length>0)for(let xe=0;xe<A.mipmaps.length;xe++)Ee(B.__webglFramebuffer[xe],P,A,s.COLOR_ATTACHMENT0,pe,xe);else Ee(B.__webglFramebuffer,P,A,s.COLOR_ATTACHMENT0,pe,0);m(A)&&p(pe),t.unbindTexture()}P.depthBuffer&&He(P)}function nt(P){const A=P.textures;for(let B=0,$=A.length;B<$;B++){const ee=A[B];if(m(ee)){const Y=_(P),Re=n.get(ee).__webglTexture;t.bindTexture(Y,Re),p(Y),t.unbindTexture()}}}const kt=[],U=[];function Tn(P){if(P.samples>0){if(et(P)===!1){const A=P.textures,B=P.width,$=P.height;let ee=s.COLOR_BUFFER_BIT;const Y=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(P),pe=A.length>1;if(pe)for(let xe=0;xe<A.length;xe++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let xe=0;xe<A.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);const it=n.get(A[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,it,0)}s.blitFramebuffer(0,0,B,$,0,0,B,$,ee,s.NEAREST),c===!0&&(kt.length=0,U.length=0,kt.push(s.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(kt.push(Y),U.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,kt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pe)for(let xe=0;xe<A.length;xe++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);const it=n.get(A[xe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,it,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const A=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ze(P){return Math.min(i.maxSamples,P.samples)}function et(P){const A=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function De(P){const A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Mt(P,A){const B=P.colorSpace,$=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==fn&&B!==Xi&&($e.getTransfer(B)===pt?($!==Nn||ee!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),A}function Le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=Q,this.setTexture2DArray=q,this.setTexture3D=ie,this.setTextureCube=X,this.rebindTextures=Ye,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Tn,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=et}function sx(s,e){function t(n,i=Xi){let r;const a=$e.getTransfer(i);if(n===Di)return s.UNSIGNED_BYTE;if(n===eh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===th)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Sf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Mf)return s.BYTE;if(n===wf)return s.SHORT;if(n===sa)return s.UNSIGNED_SHORT;if(n===Zl)return s.INT;if(n===ms)return s.UNSIGNED_INT;if(n===Jn)return s.FLOAT;if(n===ai)return s.HALF_FLOAT;if(n===Tf)return s.ALPHA;if(n===Af)return s.RGB;if(n===Nn)return s.RGBA;if(n===Ef)return s.LUMINANCE;if(n===Rf)return s.LUMINANCE_ALPHA;if(n===tr)return s.DEPTH_COMPONENT;if(n===cr)return s.DEPTH_STENCIL;if(n===nh)return s.RED;if(n===ih)return s.RED_INTEGER;if(n===Cf)return s.RG;if(n===sh)return s.RG_INTEGER;if(n===rh)return s.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ol||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===bl||n===vl||n===_l||n===xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===yl||n===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ao)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pf||n===wl||n===Sl||n===Tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class rx extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ve extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ax={type:"move"};class xc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class lx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ot,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ft({vertexShader:ox,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new Rt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hx extends xs{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const b=new lx,m=t.getContextAttributes();let p=null,_=null;const x=[],v=[],T=new te;let E=null;const y=new rn;y.viewport=new st;const R=new rn;R.viewport=new st;const w=[y,R],M=new rx;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=x[K];return re===void 0&&(re=new xc,x[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=x[K];return re===void 0&&(re=new xc,x[K]=re),re.getGripSpace()},this.getHand=function(K){let re=x[K];return re===void 0&&(re=new xc,x[K]=re),re.getHandSpace()};function z(K){const re=v.indexOf(K.inputSource);if(re===-1)return;const Ee=x[re];Ee!==void 0&&(Ee.update(K.inputSource,K.frame,l||a),Ee.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",Q);for(let K=0;K<x.length;K++){const re=v[K];re!==null&&(v[K]=null,x[K].disconnect(re))}L=null,H=null,b.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,_=null,gt.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",W),i.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){const re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new kn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,Ee=null,fe=null;m.depth&&(fe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?cr:tr,Ee=m.stencil?or:ms);const Ue={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ue),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new kn(d.textureWidth,d.textureHeight,{format:Nn,type:Di,depthTexture:new Wf(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),gt.setContext(i),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Q(K){for(let re=0;re<K.removed.length;re++){const Ee=K.removed[re],fe=v.indexOf(Ee);fe>=0&&(v[fe]=null,x[fe].disconnect(Ee))}for(let re=0;re<K.added.length;re++){const Ee=K.added[re];let fe=v.indexOf(Ee);if(fe===-1){for(let He=0;He<x.length;He++)if(He>=v.length){v.push(Ee),fe=He;break}else if(v[He]===null){v[He]=Ee,fe=He;break}if(fe===-1)break}const Ue=x[fe];Ue&&Ue.connect(Ee)}}const q=new S,ie=new S;function X(K,re,Ee){q.setFromMatrixPosition(re.matrixWorld),ie.setFromMatrixPosition(Ee.matrixWorld);const fe=q.distanceTo(ie),Ue=re.projectionMatrix.elements,He=Ee.projectionMatrix.elements,Ye=Ue[14]/(Ue[10]-1),Lt=Ue[14]/(Ue[10]+1),nt=(Ue[9]+1)/Ue[5],kt=(Ue[9]-1)/Ue[5],U=(Ue[8]-1)/Ue[0],Tn=(He[8]+1)/He[0],Ze=Ye*U,et=Ye*Tn,De=fe/(-U+Tn),Mt=De*-U;if(re.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Mt),K.translateZ(De),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ue[10]===-1)K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Le=Ye+De,P=Lt+De,A=Ze-Mt,B=et+(fe-Mt),$=nt*Lt/P*Le,ee=kt*Lt/P*Le;K.projectionMatrix.makePerspective(A,B,$,ee,Le,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function de(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let re=K.near,Ee=K.far;b.texture!==null&&(b.depthNear>0&&(re=b.depthNear),b.depthFar>0&&(Ee=b.depthFar)),M.near=R.near=y.near=re,M.far=R.far=y.far=Ee,(L!==M.near||H!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,H=M.far),y.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,M.layers.mask=y.layers.mask|R.layers.mask;const fe=K.parent,Ue=M.cameras;de(M,fe);for(let He=0;He<Ue.length;He++)de(Ue[He],fe);Ue.length===2?X(M,y,R):M.projectionMatrix.copy(y.projectionMatrix),_e(K,M,fe)};function _e(K,re,Ee){Ee===null?K.matrix.copy(re.matrixWorld):(K.matrix.copy(Ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(re.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=lr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(M)};let Pe=null;function Xe(K,re){if(h=re.getViewerPose(l||a),g=re,h!==null){const Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let fe=!1;Ee.length!==M.cameras.length&&(M.cameras.length=0,fe=!0);for(let He=0;He<Ee.length;He++){const Ye=Ee[He];let Lt=null;if(f!==null)Lt=f.getViewport(Ye);else{const kt=u.getViewSubImage(d,Ye);Lt=kt.viewport,He===0&&(e.setRenderTargetTextures(_,kt.colorTexture,d.ignoreDepthValues?void 0:kt.depthStencilTexture),e.setRenderTarget(_))}let nt=w[He];nt===void 0&&(nt=new rn,nt.layers.enable(He),nt.viewport=new st,w[He]=nt),nt.matrix.fromArray(Ye.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ye.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),He===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),fe===!0&&M.cameras.push(nt)}const Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){const He=u.getDepthInformation(Ee[0]);He&&He.isValid&&He.texture&&b.init(e,He,i.renderState)}}for(let Ee=0;Ee<x.length;Ee++){const fe=v[Ee],Ue=x[Ee];fe!==null&&Ue!==void 0&&Ue.update(fe,re,l||a)}Pe&&Pe(K,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}const gt=new Vf;gt.setAnimationLoop(Xe),this.setAnimationLoop=function(K){Pe=K},this.dispose=function(){}}}const cs=new On,ux=new Ie;function dx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zf(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),x=_.envMap,v=_.envMapRotation;x&&(m.envMap.value=x,cs.copy(v),cs.x*=-1,cs.y*=-1,cs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(cs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fx(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){const v=x.program;n.uniformBlockBinding(_,v)}function l(_,x){let v=i[_.id];v===void 0&&(g(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",m));const T=x.program;n.updateUBOMapping(_,T);const E=e.render.frame;r[_.id]!==E&&(d(_),r[_.id]=E)}function h(_){const x=u();_.__bindingPointIndex=x;const v=s.createBuffer(),T=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const x=i[_.id],v=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let E=0,y=v.length;E<y;E++){const R=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,M=R.length;w<M;w++){const L=R[w];if(f(L,E,w,T)===!0){const H=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let Q=0;Q<z.length;Q++){const q=z[Q],ie=b(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,H+W,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,W),W+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,x,v,T){const E=_.value,y=x+"_"+v;if(T[y]===void 0)return typeof E=="number"||typeof E=="boolean"?T[y]=E:T[y]=E.clone(),!0;{const R=T[y];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return T[y]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(_){const x=_.uniforms;let v=0;const T=16;for(let y=0,R=x.length;y<R;y++){const w=Array.isArray(x[y])?x[y]:[x[y]];for(let M=0,L=w.length;M<L;M++){const H=w[M],z=Array.isArray(H.value)?H.value:[H.value];for(let W=0,Q=z.length;W<Q;W++){const q=z[W],ie=b(q),X=v%T,de=X%ie.boundary,_e=X+de;v+=de,_e!==0&&T-_e<ie.storage&&(v+=T-_e),H.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=ie.storage}}}const E=v%T;return E>0&&(v+=T-E),_.__size=v,_.__cache={},this}function b(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){const x=_.target;x.removeEventListener("dispose",m);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class px{constructor(e={}){const{canvas:t=i0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),b=new Int32Array(4);let m=null,p=null;const _=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=Ji,this.toneMappingExposure=1;const v=this;let T=!1,E=0,y=0,R=null,w=-1,M=null;const L=new st,H=new st;let z=null;const W=new le(0);let Q=0,q=t.width,ie=t.height,X=1,de=null,_e=null;const Pe=new st(0,0,q,ie),Xe=new st(0,0,q,ie);let gt=!1;const K=new lh;let re=!1,Ee=!1;const fe=new Ie,Ue=new Ie,He=new S,Ye=new st,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function kt(){return R===null?X:1}let U=n;function Tn(C,N){return t.getContext(C,N)}try{const C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$l}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",me,!1),U===null){const N="webgl2";if(U=Tn(N,C),U===null)throw Tn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ze,et,De,Mt,Le,P,A,B,$,ee,Y,Re,pe,xe,it,ne,ye,ke,Oe,Me,tt,je,vt,D;function ue(){Ze=new _v(U),Ze.init(),je=new sx(U,Ze),et=new fv(U,Ze,e,je),De=new tx(U,Ze),et.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),Mt=new Mv(U),Le=new z_,P=new ix(U,Ze,De,Le,et,je,Mt),A=new mv(v),B=new vv(v),$=new C0(U),vt=new uv(U,$),ee=new xv(U,$,Mt,vt),Y=new Sv(U,ee,$,Mt),Oe=new wv(U,et,P),ne=new pv(Le),Re=new B_(v,A,B,Ze,et,vt,ne),pe=new dx(v,Le),xe=new G_,it=new Y_(Ze),ke=new hv(v,A,B,De,Y,f,c),ye=new Z_(v,Y,et),D=new fx(U,Mt,et,De),Me=new dv(U,Ze,Mt),tt=new yv(U,Ze,Mt),Mt.programs=Re.programs,v.capabilities=et,v.extensions=Ze,v.properties=Le,v.renderLists=xe,v.shadowMap=ye,v.state=De,v.info=Mt}ue();const j=new hx(v,U);this.xr=j,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=Ze.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ze.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(C){C!==void 0&&(X=C,this.setSize(q,ie,!1))},this.getSize=function(C){return C.set(q,ie)},this.setSize=function(C,N,G=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,ie=N,t.width=Math.floor(C*X),t.height=Math.floor(N*X),G===!0&&(t.style.width=C+"px",t.style.height=N+"px"),this.setViewport(0,0,C,N)},this.getDrawingBufferSize=function(C){return C.set(q*X,ie*X).floor()},this.setDrawingBufferSize=function(C,N,G){q=C,ie=N,X=G,t.width=Math.floor(C*G),t.height=Math.floor(N*G),this.setViewport(0,0,C,N)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(Pe)},this.setViewport=function(C,N,G,V){C.isVector4?Pe.set(C.x,C.y,C.z,C.w):Pe.set(C,N,G,V),De.viewport(L.copy(Pe).multiplyScalar(X).round())},this.getScissor=function(C){return C.copy(Xe)},this.setScissor=function(C,N,G,V){C.isVector4?Xe.set(C.x,C.y,C.z,C.w):Xe.set(C,N,G,V),De.scissor(H.copy(Xe).multiplyScalar(X).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(C){De.setScissorTest(gt=C)},this.setOpaqueSort=function(C){de=C},this.setTransparentSort=function(C){_e=C},this.getClearColor=function(C){return C.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(C=!0,N=!0,G=!0){let V=0;if(C){let k=!1;if(R!==null){const se=R.texture.format;k=se===rh||se===sh||se===ih}if(k){const se=R.texture.type,ge=se===Di||se===ms||se===sa||se===or||se===eh||se===th,we=ke.getClearColor(),Se=ke.getClearAlpha(),Be=we.r,Ve=we.g,Te=we.b;ge?(g[0]=Be,g[1]=Ve,g[2]=Te,g[3]=Se,U.clearBufferuiv(U.COLOR,0,g)):(b[0]=Be,b[1]=Ve,b[2]=Te,b[3]=Se,U.clearBufferiv(U.COLOR,0,b))}else V|=U.COLOR_BUFFER_BIT}N&&(V|=U.DEPTH_BUFFER_BIT),G&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",me,!1),xe.dispose(),it.dispose(),Le.dispose(),A.dispose(),B.dispose(),Y.dispose(),vt.dispose(),D.dispose(),Re.dispose(),j.dispose(),j.removeEventListener("sessionstart",Hh),j.removeEventListener("sessionend",Gh),ns.stop()};function J(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const C=Mt.autoReset,N=ye.enabled,G=ye.autoUpdate,V=ye.needsUpdate,k=ye.type;ue(),Mt.autoReset=C,ye.enabled=N,ye.autoUpdate=G,ye.needsUpdate=V,ye.type=k}function me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ge(C){const N=C.target;N.removeEventListener("dispose",Ge),Dt(N)}function Dt(C){tn(C),Le.remove(C)}function tn(C){const N=Le.get(C).programs;N!==void 0&&(N.forEach(function(G){Re.releaseProgram(G)}),C.isShaderMaterial&&Re.releaseShaderCache(C))}this.renderBufferDirect=function(C,N,G,V,k,se){N===null&&(N=Lt);const ge=k.isMesh&&k.matrixWorld.determinant()<0,we=zp(C,N,G,V,k);De.setMaterial(V,ge);let Se=G.index,Be=1;if(V.wireframe===!0){if(Se=ee.getWireframeAttribute(G),Se===void 0)return;Be=2}const Ve=G.drawRange,Te=G.attributes.position;let rt=Ve.start*Be,_t=(Ve.start+Ve.count)*Be;se!==null&&(rt=Math.max(rt,se.start*Be),_t=Math.min(_t,(se.start+se.count)*Be)),Se!==null?(rt=Math.max(rt,0),_t=Math.min(_t,Se.count)):Te!=null&&(rt=Math.max(rt,0),_t=Math.min(_t,Te.count));const wt=_t-rt;if(wt<0||wt===1/0)return;vt.setup(k,V,we,G,Se);let pn,ht=Me;if(Se!==null&&(pn=$.get(Se),ht=tt,ht.setIndex(pn)),k.isMesh)V.wireframe===!0?(De.setLineWidth(V.wireframeLinewidth*kt()),ht.setMode(U.LINES)):ht.setMode(U.TRIANGLES);else if(k.isLine){let Ce=V.linewidth;Ce===void 0&&(Ce=1),De.setLineWidth(Ce*kt()),k.isLineSegments?ht.setMode(U.LINES):k.isLineLoop?ht.setMode(U.LINE_LOOP):ht.setMode(U.LINE_STRIP)}else k.isPoints?ht.setMode(U.POINTS):k.isSprite&&ht.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ht.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))ht.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ce=k._multiDrawStarts,fi=k._multiDrawCounts,ut=k._multiDrawCount,Hn=Se?$.get(Se).bytesPerElement:1,Ms=Le.get(V).currentProgram.getUniforms();for(let xn=0;xn<ut;xn++)Ms.setValue(U,"_gl_DrawID",xn),ht.render(Ce[xn]/Hn,fi[xn])}else if(k.isInstancedMesh)ht.renderInstances(rt,wt,k.count);else if(G.isInstancedBufferGeometry){const Ce=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,fi=Math.min(G.instanceCount,Ce);ht.renderInstances(rt,wt,fi)}else ht.render(rt,wt)};function ft(C,N,G){C.transparent===!0&&C.side===Ut&&C.forceSinglePass===!1?(C.side=en,C.needsUpdate=!0,ba(C,N,G),C.side=Ii,C.needsUpdate=!0,ba(C,N,G),C.side=Ut):ba(C,N,G)}this.compile=function(C,N,G=null){G===null&&(G=C),p=it.get(G),p.init(N),x.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),C!==G&&C.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const V=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const se=k.material;if(se)if(Array.isArray(se))for(let ge=0;ge<se.length;ge++){const we=se[ge];ft(we,G,k),V.add(we)}else ft(se,G,k),V.add(se)}),x.pop(),p=null,V},this.compileAsync=function(C,N,G=null){const V=this.compile(C,N,G);return new Promise(k=>{function se(){if(V.forEach(function(ge){Le.get(ge).currentProgram.isReady()&&V.delete(ge)}),V.size===0){k(C);return}setTimeout(se,10)}Ze.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let zn=null;function di(C){zn&&zn(C)}function Hh(){ns.stop()}function Gh(){ns.start()}const ns=new Vf;ns.setAnimationLoop(di),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(C){zn=C,j.setAnimationLoop(C),C===null?ns.stop():ns.start()},j.addEventListener("sessionstart",Hh),j.addEventListener("sessionend",Gh),this.render=function(C,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(N),N=j.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,N,R),p=it.get(C,x.length),p.init(N),x.push(p),Ue.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(Ue),Ee=this.localClippingEnabled,re=ne.init(this.clippingPlanes,Ee),m=xe.get(C,_.length),m.init(),_.push(m),j.enabled===!0&&j.isPresenting===!0){const se=v.xr.getDepthSensingMesh();se!==null&&Wo(se,N,-1/0,v.sortObjects)}Wo(C,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(de,_e),nt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,nt&&ke.addToRenderList(m,C),this.info.render.frame++,re===!0&&ne.beginShadows();const G=p.state.shadowsArray;ye.render(G,C,N),re===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,k=m.transmissive;if(p.setupLights(),N.isArrayCamera){const se=N.cameras;if(k.length>0)for(let ge=0,we=se.length;ge<we;ge++){const Se=se[ge];Wh(V,k,C,Se)}nt&&ke.render(C);for(let ge=0,we=se.length;ge<we;ge++){const Se=se[ge];Vh(m,C,Se,Se.viewport)}}else k.length>0&&Wh(V,k,C,N),nt&&ke.render(C),Vh(m,C,N);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,N),vt.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],re===!0&&ne.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Wo(C,N,G,V){if(C.visible===!1)return;if(C.layers.test(N.layers)){if(C.isGroup)G=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(N);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){V&&Ye.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ue);const ge=Y.update(C),we=C.material;we.visible&&m.push(C,ge,we,G,Ye.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){const ge=Y.update(C),we=C.material;if(V&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ye.copy(C.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ye.copy(ge.boundingSphere.center)),Ye.applyMatrix4(C.matrixWorld).applyMatrix4(Ue)),Array.isArray(we)){const Se=ge.groups;for(let Be=0,Ve=Se.length;Be<Ve;Be++){const Te=Se[Be],rt=we[Te.materialIndex];rt&&rt.visible&&m.push(C,ge,rt,G,Ye.z,Te)}}else we.visible&&m.push(C,ge,we,G,Ye.z,null)}}const se=C.children;for(let ge=0,we=se.length;ge<we;ge++)Wo(se[ge],N,G,V)}function Vh(C,N,G,V){const k=C.opaque,se=C.transmissive,ge=C.transparent;p.setupLightsView(G),re===!0&&ne.setGlobalState(v.clippingPlanes,G),V&&De.viewport(L.copy(V)),k.length>0&&ga(k,N,G),se.length>0&&ga(se,N,G),ge.length>0&&ga(ge,N,G),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Wh(C,N,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new kn(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?ai:Di,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const se=p.state.transmissionRenderTarget[V.id],ge=V.viewport||L;se.setSize(ge.z,ge.w);const we=v.getRenderTarget();v.setRenderTarget(se),v.getClearColor(W),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),nt&&ke.render(G);const Se=v.toneMapping;v.toneMapping=Ji;const Be=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),re===!0&&ne.setGlobalState(v.clippingPlanes,V),ga(C,G,V),P.updateMultisampleRenderTarget(se),P.updateRenderTargetMipmap(se),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Te=0,rt=N.length;Te<rt;Te++){const _t=N[Te],wt=_t.object,pn=_t.geometry,ht=_t.material,Ce=_t.group;if(ht.side===Ut&&wt.layers.test(V.layers)){const fi=ht.side;ht.side=en,ht.needsUpdate=!0,jh(wt,G,V,pn,ht,Ce),ht.side=fi,ht.needsUpdate=!0,Ve=!0}}Ve===!0&&(P.updateMultisampleRenderTarget(se),P.updateRenderTargetMipmap(se))}v.setRenderTarget(we),v.setClearColor(W,Q),Be!==void 0&&(V.viewport=Be),v.toneMapping=Se}function ga(C,N,G){const V=N.isScene===!0?N.overrideMaterial:null;for(let k=0,se=C.length;k<se;k++){const ge=C[k],we=ge.object,Se=ge.geometry,Be=V===null?ge.material:V,Ve=ge.group;we.layers.test(G.layers)&&jh(we,N,G,Se,Be,Ve)}}function jh(C,N,G,V,k,se){C.onBeforeRender(v,N,G,V,k,se),C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(v,N,G,V,C,se),k.transparent===!0&&k.side===Ut&&k.forceSinglePass===!1?(k.side=en,k.needsUpdate=!0,v.renderBufferDirect(G,N,V,k,C,se),k.side=Ii,k.needsUpdate=!0,v.renderBufferDirect(G,N,V,k,C,se),k.side=Ut):v.renderBufferDirect(G,N,V,k,C,se),C.onAfterRender(v,N,G,V,k,se)}function ba(C,N,G){N.isScene!==!0&&(N=Lt);const V=Le.get(C),k=p.state.lights,se=p.state.shadowsArray,ge=k.state.version,we=Re.getParameters(C,k.state,se,N,G),Se=Re.getProgramCacheKey(we);let Be=V.programs;V.environment=C.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(C.isMeshStandardMaterial?B:A).get(C.envMap||V.environment),V.envMapRotation=V.environment!==null&&C.envMap===null?N.environmentRotation:C.envMapRotation,Be===void 0&&(C.addEventListener("dispose",Ge),Be=new Map,V.programs=Be);let Ve=Be.get(Se);if(Ve!==void 0){if(V.currentProgram===Ve&&V.lightsStateVersion===ge)return Xh(C,we),Ve}else we.uniforms=Re.getUniforms(C),C.onBeforeCompile(we,v),Ve=Re.acquireProgram(we,Se),Be.set(Se,Ve),V.uniforms=we.uniforms;const Te=V.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Te.clippingPlanes=ne.uniform),Xh(C,we),V.needsLights=Gp(C),V.lightsStateVersion=ge,V.needsLights&&(Te.ambientLightColor.value=k.state.ambient,Te.lightProbe.value=k.state.probe,Te.directionalLights.value=k.state.directional,Te.directionalLightShadows.value=k.state.directionalShadow,Te.spotLights.value=k.state.spot,Te.spotLightShadows.value=k.state.spotShadow,Te.rectAreaLights.value=k.state.rectArea,Te.ltc_1.value=k.state.rectAreaLTC1,Te.ltc_2.value=k.state.rectAreaLTC2,Te.pointLights.value=k.state.point,Te.pointLightShadows.value=k.state.pointShadow,Te.hemisphereLights.value=k.state.hemi,Te.directionalShadowMap.value=k.state.directionalShadowMap,Te.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Te.spotShadowMap.value=k.state.spotShadowMap,Te.spotLightMatrix.value=k.state.spotLightMatrix,Te.spotLightMap.value=k.state.spotLightMap,Te.pointShadowMap.value=k.state.pointShadowMap,Te.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=Ve,V.uniformsList=null,Ve}function qh(C){if(C.uniformsList===null){const N=C.currentProgram.getUniforms();C.uniformsList=oo.seqWithValue(N.seq,C.uniforms)}return C.uniformsList}function Xh(C,N){const G=Le.get(C);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function zp(C,N,G,V,k){N.isScene!==!0&&(N=Lt),P.resetTextureUnits();const se=N.fog,ge=V.isMeshStandardMaterial?N.environment:null,we=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fn,Se=(V.isMeshStandardMaterial?B:A).get(V.envMap||ge),Be=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ve=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!G.morphAttributes.position,rt=!!G.morphAttributes.normal,_t=!!G.morphAttributes.color;let wt=Ji;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(wt=v.toneMapping);const pn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ht=pn!==void 0?pn.length:0,Ce=Le.get(V),fi=p.state.lights;if(re===!0&&(Ee===!0||C!==M)){const An=C===M&&V.id===w;ne.setState(V,C,An)}let ut=!1;V.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==fi.state.version||Ce.outputColorSpace!==we||k.isBatchedMesh&&Ce.batching===!1||!k.isBatchedMesh&&Ce.batching===!0||k.isBatchedMesh&&Ce.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ce.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ce.instancing===!1||!k.isInstancedMesh&&Ce.instancing===!0||k.isSkinnedMesh&&Ce.skinning===!1||!k.isSkinnedMesh&&Ce.skinning===!0||k.isInstancedMesh&&Ce.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ce.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ce.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ce.instancingMorph===!1&&k.morphTexture!==null||Ce.envMap!==Se||V.fog===!0&&Ce.fog!==se||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ne.numPlanes||Ce.numIntersection!==ne.numIntersection)||Ce.vertexAlphas!==Be||Ce.vertexTangents!==Ve||Ce.morphTargets!==Te||Ce.morphNormals!==rt||Ce.morphColors!==_t||Ce.toneMapping!==wt||Ce.morphTargetsCount!==ht)&&(ut=!0):(ut=!0,Ce.__version=V.version);let Hn=Ce.currentProgram;ut===!0&&(Hn=ba(V,N,k));let Ms=!1,xn=!1,Er=!1;const St=Hn.getUniforms(),ni=Ce.uniforms;if(De.useProgram(Hn.program)&&(Ms=!0,xn=!0,Er=!0),V.id!==w&&(w=V.id,xn=!0),Ms||M!==C){De.buffers.depth.getReversed()?(fe.copy(C.projectionMatrix),r0(fe),a0(fe),St.setValue(U,"projectionMatrix",fe)):St.setValue(U,"projectionMatrix",C.projectionMatrix),St.setValue(U,"viewMatrix",C.matrixWorldInverse);const ki=St.map.cameraPosition;ki!==void 0&&ki.setValue(U,He.setFromMatrixPosition(C.matrixWorld)),et.logarithmicDepthBuffer&&St.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,xn=!0,Er=!0)}if(k.isSkinnedMesh){St.setOptional(U,k,"bindMatrix"),St.setOptional(U,k,"bindMatrixInverse");const An=k.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),St.setValue(U,"boneTexture",An.boneTexture,P))}k.isBatchedMesh&&(St.setOptional(U,k,"batchingTexture"),St.setValue(U,"batchingTexture",k._matricesTexture,P),St.setOptional(U,k,"batchingIdTexture"),St.setValue(U,"batchingIdTexture",k._indirectTexture,P),St.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&St.setValue(U,"batchingColorTexture",k._colorsTexture,P));const Rr=G.morphAttributes;if((Rr.position!==void 0||Rr.normal!==void 0||Rr.color!==void 0)&&Oe.update(k,G,Hn),(xn||Ce.receiveShadow!==k.receiveShadow)&&(Ce.receiveShadow=k.receiveShadow,St.setValue(U,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ni.envMap.value=Se,ni.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(ni.envMapIntensity.value=N.environmentIntensity),xn&&(St.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ce.needsLights&&Hp(ni,Er),se&&V.fog===!0&&pe.refreshFogUniforms(ni,se),pe.refreshMaterialUniforms(ni,V,X,ie,p.state.transmissionRenderTarget[C.id]),oo.upload(U,qh(Ce),ni,P)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(oo.upload(U,qh(Ce),ni,P),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(U,"center",k.center),St.setValue(U,"modelViewMatrix",k.modelViewMatrix),St.setValue(U,"normalMatrix",k.normalMatrix),St.setValue(U,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const An=V.uniformsGroups;for(let ki=0,Ui=An.length;ki<Ui;ki++){const Yh=An[ki];D.update(Yh,Hn),D.bind(Yh,Hn)}}return Hn}function Hp(C,N){C.ambientLightColor.needsUpdate=N,C.lightProbe.needsUpdate=N,C.directionalLights.needsUpdate=N,C.directionalLightShadows.needsUpdate=N,C.pointLights.needsUpdate=N,C.pointLightShadows.needsUpdate=N,C.spotLights.needsUpdate=N,C.spotLightShadows.needsUpdate=N,C.rectAreaLights.needsUpdate=N,C.hemisphereLights.needsUpdate=N}function Gp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,N,G){Le.get(C.texture).__webglTexture=N,Le.get(C.depthTexture).__webglTexture=G;const V=Le.get(C);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,N){const G=Le.get(C);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(C,N=0,G=0){R=C,E=N,y=G;let V=!0,k=null,se=!1,ge=!1;if(C){const Se=Le.get(C);if(Se.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(U.FRAMEBUFFER,null),V=!1;else if(Se.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Se.__hasExternalTextures)P.rebindTextures(C,Le.get(C.texture).__webglTexture,Le.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Te=C.depthTexture;if(Se.__boundDepthTexture!==Te){if(Te!==null&&Le.has(Te)&&(C.width!==Te.image.width||C.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ge=!0);const Ve=Le.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?k=Ve[N][G]:k=Ve[N],se=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?k=Le.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?k=Ve[G]:k=Ve,L.copy(C.viewport),H.copy(C.scissor),z=C.scissorTest}else L.copy(Pe).multiplyScalar(X).floor(),H.copy(Xe).multiplyScalar(X).floor(),z=gt;if(De.bindFramebuffer(U.FRAMEBUFFER,k)&&V&&De.drawBuffers(C,k),De.viewport(L),De.scissor(H),De.setScissorTest(z),se){const Se=Le.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,G)}else if(ge){const Se=Le.get(C.texture),Be=N||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.__webglTexture,G||0,Be)}w=-1},this.readRenderTargetPixels=function(C,N,G,V,k,se,ge){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ge!==void 0&&(we=we[ge]),we){De.bindFramebuffer(U.FRAMEBUFFER,we);try{const Se=C.texture,Be=Se.format,Ve=Se.type;if(!et.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=C.width-V&&G>=0&&G<=C.height-k&&U.readPixels(N,G,V,k,je.convert(Be),je.convert(Ve),se)}finally{const Se=R!==null?Le.get(R).__webglFramebuffer:null;De.bindFramebuffer(U.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(C,N,G,V,k,se,ge){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ge!==void 0&&(we=we[ge]),we){const Se=C.texture,Be=Se.format,Ve=Se.type;if(!et.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=C.width-V&&G>=0&&G<=C.height-k){De.bindFramebuffer(U.FRAMEBUFFER,we);const Te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Te),U.bufferData(U.PIXEL_PACK_BUFFER,se.byteLength,U.STREAM_READ),U.readPixels(N,G,V,k,je.convert(Be),je.convert(Ve),0);const rt=R!==null?Le.get(R).__webglFramebuffer:null;De.bindFramebuffer(U.FRAMEBUFFER,rt);const _t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await s0(U,_t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,se),U.deleteBuffer(Te),U.deleteSync(_t),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,N=null,G=0){C.isTexture!==!0&&(Yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,C=arguments[1]);const V=Math.pow(2,-G),k=Math.floor(C.image.width*V),se=Math.floor(C.image.height*V),ge=N!==null?N.x:0,we=N!==null?N.y:0;P.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,ge,we,k,se),De.unbindTexture()},this.copyTextureToTexture=function(C,N,G=null,V=null,k=0){C.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1],N=arguments[2],k=arguments[3]||0,G=null);let se,ge,we,Se,Be,Ve,Te,rt,_t;const wt=C.isCompressedTexture?C.mipmaps[k]:C.image;G!==null?(se=G.max.x-G.min.x,ge=G.max.y-G.min.y,we=G.isBox3?G.max.z-G.min.z:1,Se=G.min.x,Be=G.min.y,Ve=G.isBox3?G.min.z:0):(se=wt.width,ge=wt.height,we=wt.depth||1,Se=0,Be=0,Ve=0),V!==null?(Te=V.x,rt=V.y,_t=V.z):(Te=0,rt=0,_t=0);const pn=je.convert(N.format),ht=je.convert(N.type);let Ce;N.isData3DTexture?(P.setTexture3D(N,0),Ce=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(P.setTexture2DArray(N,0),Ce=U.TEXTURE_2D_ARRAY):(P.setTexture2D(N,0),Ce=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);const fi=U.getParameter(U.UNPACK_ROW_LENGTH),ut=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Hn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ms=U.getParameter(U.UNPACK_SKIP_ROWS),xn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,wt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Se),U.pixelStorei(U.UNPACK_SKIP_ROWS,Be),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve);const Er=C.isDataArrayTexture||C.isData3DTexture,St=N.isDataArrayTexture||N.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ni=Le.get(C),Rr=Le.get(N),An=Le.get(ni.__renderTarget),ki=Le.get(Rr.__renderTarget);De.bindFramebuffer(U.READ_FRAMEBUFFER,An.__webglFramebuffer),De.bindFramebuffer(U.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Ui=0;Ui<we;Ui++)Er&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(C).__webglTexture,k,Ve+Ui),C.isDepthTexture?(St&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(N).__webglTexture,k,_t+Ui),U.blitFramebuffer(Se,Be,se,ge,Te,rt,se,ge,U.DEPTH_BUFFER_BIT,U.NEAREST)):St?U.copyTexSubImage3D(Ce,k,Te,rt,_t+Ui,Se,Be,se,ge):U.copyTexSubImage2D(Ce,k,Te,rt,_t+Ui,Se,Be,se,ge);De.bindFramebuffer(U.READ_FRAMEBUFFER,null),De.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else St?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Ce,k,Te,rt,_t,se,ge,we,pn,ht,wt.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Ce,k,Te,rt,_t,se,ge,we,pn,wt.data):U.texSubImage3D(Ce,k,Te,rt,_t,se,ge,we,pn,ht,wt):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,k,Te,rt,se,ge,pn,ht,wt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,k,Te,rt,wt.width,wt.height,pn,wt.data):U.texSubImage2D(U.TEXTURE_2D,k,Te,rt,se,ge,pn,ht,wt);U.pixelStorei(U.UNPACK_ROW_LENGTH,fi),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ut),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Hn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ms),U.pixelStorei(U.UNPACK_SKIP_IMAGES,xn),k===0&&N.generateMipmaps&&U.generateMipmap(Ce),De.unbindTexture()},this.copyTextureToTexture3D=function(C,N,G=null,V=null,k=0){return C.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,C=arguments[2],N=arguments[3],k=arguments[4]||0),Yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,N,G,V,k)},this.initRenderTarget=function(C){Le.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),De.unbindTexture()},this.resetState=function(){E=0,y=0,R=null,De.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}class uh{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new le(e),this.near=t,this.far=n}clone(){return new uh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Kf extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $f{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=El,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new S;class ca{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ca(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ki extends Fn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Fs;const Dr=new S,Os=new S,Bs=new S,zs=new te,Nr=new te,Jf=new Ie,Oa=new S,kr=new S,Ba=new S,Yu=new te,yc=new te,Ku=new te;class Js extends Et{constructor(e=new Ki){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $f(t,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new ca(n,3,0,!1)),Fs.setAttribute("uv",new ca(n,2,3,!1))}this.geometry=Fs,this.material=e,this.center=new te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Jf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;za(Oa.set(-.5,-.5,0),Bs,a,Os,i,r),za(kr.set(.5,-.5,0),Bs,a,Os,i,r),za(Ba.set(.5,.5,0),Bs,a,Os,i,r),Yu.set(0,0),yc.set(1,0),Ku.set(1,1);let o=e.ray.intersectTriangle(Oa,kr,Ba,!1,Dr);if(o===null&&(za(kr.set(-.5,.5,0),Bs,a,Os,i,r),yc.set(0,1),o=e.ray.intersectTriangle(Oa,Ba,kr,!1,Dr),o===null))return;const c=e.ray.origin.distanceTo(Dr);c<e.near||c>e.far||t.push({distance:c,point:Dr.clone(),uv:In.getInterpolation(Dr,Oa,kr,Ba,Yu,yc,Ku,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function za(s,e,t,n,i,r){zs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Nr.x=r*zs.x-i*zs.y,Nr.y=i*zs.x+r*zs.y):Nr.copy(zs),s.copy(e),s.x+=Nr.x,s.y+=Nr.y,s.applyMatrix4(Jf)}const $u=new S,Ju=new st,Qu=new st,mx=new S,Zu=new Ie,Ha=new S,Mc=new li,ed=new Ie,wc=new Io;class gx extends I{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eu,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ha),this.boundingBox.expandByPoint(Ha)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ha),this.boundingSphere.expandByPoint(Ha)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mc.copy(this.boundingSphere),Mc.applyMatrix4(i),e.ray.intersectsSphere(Mc)!==!1&&(ed.copy(i).invert(),wc.copy(e.ray).applyMatrix4(ed),!(this.boundingBox!==null&&wc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Ju.fromBufferAttribute(i.attributes.skinIndex,e),Qu.fromBufferAttribute(i.attributes.skinWeight,e),$u.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Qu.getComponent(r);if(a!==0){const o=Ju.getComponent(r);Zu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(mx.copy($u).applyMatrix4(Zu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Qf extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Zf extends Ot{constructor(e=null,t=1,n=1,i,r,a,o,c,l=un,h=un,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const td=new Ie,bx=new Ie;class dh{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ie;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:bx;td.multiplyMatrices(o,t[r]),td.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new dh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Zf(t,e,e,Nn,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Qf),this.bones.push(a),this.boneInverses.push(new Ie().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class gs extends Nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hs=new Ie,nd=new Ie,Ga=[],id=new Pt,vx=new Ie,Ur=new I,Fr=new li;class co extends I{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),id.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(id)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Fr.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Hs),nd.multiplyMatrices(n,Hs),Ur.matrixWorld=nd,Ur.raycast(e,Ga);for(let a=0,o=Ga.length;a<o;a++){const c=Ga[a];c.instanceId=r,c.object=this,t.push(c)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zf(new Float32Array(i*this.count),i,this.count,nh,Jn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class fh extends Fn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yo=new S,Mo=new S,sd=new Ie,Or=new Io,Va=new li,Sc=new S,rd=new S;class ko extends Et{constructor(e=new bt,t=new fh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)yo.fromBufferAttribute(t,i-1),Mo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=yo.distanceTo(Mo);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(i),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;sd.copy(i).invert(),Or.copy(e.ray).applyMatrix4(sd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){const p=h.getX(b),_=h.getX(b+1),x=Wa(this,e,Or,c,p,_);x&&t.push(x)}if(this.isLineLoop){const b=h.getX(g-1),m=h.getX(f),p=Wa(this,e,Or,c,b,m);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){const p=Wa(this,e,Or,c,b,b+1);p&&t.push(p)}if(this.isLineLoop){const b=Wa(this,e,Or,c,g-1,f);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wa(s,e,t,n,i,r){const a=s.geometry.attributes.position;if(yo.fromBufferAttribute(a,i),Mo.fromBufferAttribute(a,r),t.distanceSqToSegment(yo,Mo,Sc,rd)>n)return;Sc.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Sc);if(!(c<e.near||c>e.far))return{distance:c,point:rd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const ad=new S,od=new S;class _x extends ko{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ad.fromBufferAttribute(t,i),od.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ad.distanceTo(od);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xx extends ko{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class la extends Fn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cd=new Ie,Pl=new Io,ja=new li,qa=new S;class wo extends Et{constructor(e=new bt,t=new la){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(i),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;cd.copy(i).invert(),Pl.copy(e.ray).applyMatrix4(cd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,b=f;g<b;g++){const m=l.getX(g);qa.fromBufferAttribute(u,m),ld(qa,m,c,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,b=f;g<b;g++)qa.fromBufferAttribute(u,g),ld(qa,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ld(s,e,t,n,i,r,a){const o=Pl.distanceSqToPoint(s);if(o<t){const c=new S;Pl.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ph extends Ot{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new te:new S);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new S,i=[],r=[],a=[],o=new S,c=new Ie;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new S)}r[0]=new S,a[0]=new S;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Gt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Gt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class mh extends hi{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new te){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class yx extends mh{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function gh(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const Xa=new S,Tc=new gh,Ac=new gh,Ec=new gh;class Mx extends hi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new S){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Xa.subVectors(i[0],i[1]).add(i[0]),l=Xa);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Xa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Tc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,b,m),Ac.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,b,m),Ec.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ac.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ec.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Tc.calc(c),Ac.calc(c),Ec.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new S().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function hd(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function wx(s,e){const t=1-s;return t*t*e}function Sx(s,e){return 2*(1-s)*s*e}function Tx(s,e){return s*s*e}function ea(s,e,t,n){return wx(s,e)+Sx(s,t)+Tx(s,n)}function Ax(s,e){const t=1-s;return t*t*t*e}function Ex(s,e){const t=1-s;return 3*t*t*s*e}function Rx(s,e){return 3*(1-s)*s*s*e}function Cx(s,e){return s*s*s*e}function ta(s,e,t,n,i){return Ax(s,e)+Ex(s,t)+Rx(s,n)+Cx(s,i)}class ep extends hi{constructor(e=new te,t=new te,n=new te,i=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new te){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(e,i.x,r.x,a.x,o.x),ta(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Px extends hi{constructor(e=new S,t=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new S){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(e,i.x,r.x,a.x,o.x),ta(e,i.y,r.y,a.y,o.y),ta(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tp extends hi{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lx extends hi{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class np extends hi{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,i.x,r.x,a.x),ea(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ip extends hi{constructor(e=new S,t=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new S){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,i.x,r.x,a.x),ea(e,i.y,r.y,a.y),ea(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sp extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(hd(o,c.x,l.x,h.x,u.x),hd(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new te().fromArray(i))}return this}}var ud=Object.freeze({__proto__:null,ArcCurve:yx,CatmullRomCurve3:Mx,CubicBezierCurve:ep,CubicBezierCurve3:Px,EllipseCurve:mh,LineCurve:tp,LineCurve3:Lx,QuadraticBezierCurve:np,QuadraticBezierCurve3:ip,SplineCurve:sp});class Ix extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ud[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new ud[i.type]().fromJSON(i))}return this}}class Dx extends Ix{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new tp(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new np(this.currentPoint.clone(),new te(e,t),new te(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new ep(this.currentPoint.clone(),new te(e,t),new te(n,i),new te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new sp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){const l=new mh(e,t,n,i,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class bh extends bt{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Gt(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,u=new S,d=new te,f=new S,g=new S,b=new S;let m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(g)}for(let _=0;_<=t;_++){const x=n+_*h*i,v=Math.sin(x),T=Math.cos(x);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*v,u.y=e[E].y,u.z=e[E].x*T,a.push(u.x,u.y,u.z),d.x=_/t,d.y=E/(e.length-1),o.push(d.x,d.y);const y=c[3*E+0]*v,R=c[3*E+1],w=c[3*E+0]*T;l.push(y,R,w)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){const v=x+_*e.length,T=v,E=v+e.length,y=v+e.length+1,R=v+1;r.push(T,E,R),r.push(y,R,E)}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(o,2)),this.setAttribute("normal",new Qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bh(e.points,e.segments,e.phiStart,e.phiLength)}}class ha extends bh{constructor(e=1,t=1,n=4,i=8){const r=new Dx;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new ha(e.radius,e.length,e.capSegments,e.radialSegments)}}class bs extends bt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new S,h=new te;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ct extends bt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const b=[],m=n/2;let p=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function _(){const v=new S,T=new S;let E=0;const y=(t-e)/n;for(let R=0;R<=r;R++){const w=[],M=R/r,L=M*(t-e)+e;for(let H=0;H<=i;H++){const z=H/i,W=z*c+o,Q=Math.sin(W),q=Math.cos(W);T.x=L*Q,T.y=-M*n+m,T.z=L*q,u.push(T.x,T.y,T.z),v.set(Q,y,q).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-M),w.push(g++)}b.push(w)}for(let R=0;R<i;R++)for(let w=0;w<r;w++){const M=b[w][R],L=b[w+1][R],H=b[w+1][R+1],z=b[w][R+1];(e>0||w!==0)&&(h.push(M,L,z),E+=3),(t>0||w!==r-1)&&(h.push(L,H,z),E+=3)}l.addGroup(p,E,0),p+=E}function x(v){const T=g,E=new te,y=new S;let R=0;const w=v===!0?e:t,M=v===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const L=g;for(let H=0;H<=i;H++){const W=H/i*c+o,Q=Math.cos(W),q=Math.sin(W);y.x=w*q,y.y=m*M,y.z=w*Q,u.push(y.x,y.y,y.z),d.push(0,M,0),E.x=Q*.5+.5,E.y=q*.5*M+.5,f.push(E.x,E.y),g++}for(let H=0;H<i;H++){const z=T+H,W=L+H;v===!0?h.push(W,W+1,z):h.push(W+1,W,z),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vn extends Ct{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new vn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vh extends bt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const x=new S,v=new S,T=new S;for(let E=0;E<t.length;E+=3)f(t[E+0],x),f(t[E+1],v),f(t[E+2],T),c(x,v,T,_)}function c(_,x,v,T){const E=T+1,y=[];for(let R=0;R<=E;R++){y[R]=[];const w=_.clone().lerp(v,R/E),M=x.clone().lerp(v,R/E),L=E-R;for(let H=0;H<=L;H++)H===0&&R===E?y[R][H]=w:y[R][H]=w.clone().lerp(M,H/L)}for(let R=0;R<E;R++)for(let w=0;w<2*(E-R)-1;w++){const M=Math.floor(w/2);w%2===0?(d(y[R][M+1]),d(y[R+1][M]),d(y[R][M])):(d(y[R][M+1]),d(y[R+1][M+1]),d(y[R+1][M]))}}function l(_){const x=new S;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(_),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const _=new S;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const v=m(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;a.push(v,1-T)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const x=a[_+0],v=a[_+2],T=a[_+4],E=Math.max(x,v,T),y=Math.min(x,v,T);E>.9&&y<.1&&(x<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,x){const v=_*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function g(){const _=new S,x=new S,v=new S,T=new S,E=new te,y=new te,R=new te;for(let w=0,M=0;w<r.length;w+=9,M+=6){_.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),E.set(a[M+0],a[M+1]),y.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),T.copy(_).add(x).add(v).divideScalar(3);const L=m(T);b(E,M+0,_,L),b(y,M+2,x,L),b(R,M+4,v,L)}}function b(_,x,v,T){T<0&&_.x===1&&(a[x]=_.x-1),v.x===0&&v.z===0&&(a[x]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vh(e.vertices,e.indices,e.radius,e.details)}}class Qi extends vh{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Qi(e.radius,e.detail)}}class _h extends bt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=e;const d=(t-e)/i,f=new S,g=new te;for(let b=0;b<=i;b++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let b=0;b<i;b++){const m=b*(n+1);for(let p=0;p<n;p++){const _=p+m,x=_,v=_+n+1,T=_+n+2,E=_+1;o.push(x,v,E),o.push(v,T,E)}}this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _h(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Jt extends bt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new S,d=new S,f=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){const _=[],x=p/n;let v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const E=T/t;u.x=-e*Math.cos(i+E*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(i+E*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(E+v,1-x),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const x=h[p][_+1],v=h[p][_],T=h[p+1][_],E=h[p+1][_+1];(p!==0||a>0)&&f.push(x,v,E),(p!==n-1||c<Math.PI)&&f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(b,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bn extends bt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new S,u=new S,d=new S;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const b=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(b),u.y=(e+t*Math.cos(m))*Math.sin(b),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const b=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,_=(i+1)*f+g;a.push(b,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Nx extends Ft{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Ae extends Fn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ti extends Ae{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class rp extends Fn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function Ya(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function kx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ux(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function dd(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function ap(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class da{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Fx extends da{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ys,endingEnd:Ys}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ks:r=e,o=2*t-n;break;case _o:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ks:a=e,c=2*n-t;break;case _o:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),b=g*g,m=b*g,p=-d*m+2*d*b-d*g,_=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*b+.5*g,v=f*m-f*b;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+_*a[l+T]+x*a[c+T]+v*a[u+T];return r}}class op extends da{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}}class Ox extends da{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ui{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ox(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ra:t=this.InterpolantFactoryMethodDiscrete;break;case aa:t=this.InterpolantFactoryMethodLinear;break;case Xo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&kx(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{const u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const b=t[u+g];if(b!==t[d+g]||b!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=aa;class yr extends ui{constructor(e,t,n){super(e,t,n)}}yr.prototype.ValueTypeName="bool";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=ra;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;class cp extends ui{}cp.prototype.ValueTypeName="color";class fr extends ui{}fr.prototype.ValueTypeName="number";class Bx extends da{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let h=l+o;l!==h;l+=4)Un.slerpFlat(r,0,a,l-o,a,l,c);return r}}class pr extends ui{InterpolantFactoryMethodLinear(e){return new Bx(this.times,this.values,this.getValueSize(),e)}}pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;class Mr extends ui{constructor(e,t,n){super(e,t,n)}}Mr.prototype.ValueTypeName="string";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=ra;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;class mr extends ui{}mr.prototype.ValueTypeName="vector";class Ll{constructor(e="",t=-1,n=[],i=ah){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Qn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Hx(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ui.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=Ux(c);c=dd(c,1,h),l=dd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new fr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,b){if(f.length!==0){const m=[],p=[];ap(f,m,p,g),m.length!==0&&b.push(new u(d,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)f[d[g].morphTargets[b]]=-1;for(const b in f){const m=[],p=[];for(let _=0;_!==d[g].morphTargets.length;++_){const x=d[g];m.push(x.time),p.push(x.morphTarget===b?1:0)}i.push(new fr(".morphTargetInfluence["+b+"]",m,p))}c=f.length*a}else{const f=".bones["+t[u].name+"]";n(mr,f+".position",d,"pos",i),n(pr,f+".quaternion",d,"rot",i),n(mr,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function zx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fr;case"vector":case"vector2":case"vector3":case"vector4":return mr;case"color":return cp;case"quaternion":return pr;case"bool":case"boolean":return yr;case"string":return Mr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Hx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=zx(s.type);if(s.times===void 0){const t=[],n=[];ap(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const $i={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Gx{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const xh=new Gx;class wr{constructor(e){this.manager=e!==void 0?e:xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}wr.DEFAULT_MATERIAL_NAME="__DEFAULT";const _i={};class Vx extends Error{constructor(e,t){super(e),this.response=t}}class lp extends wr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=$i.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(_i[e]!==void 0){_i[e].push({onLoad:t,onProgress:n,onError:i});return}_i[e]=[],_i[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=_i[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let b=0;const m=new ReadableStream({start(p){_();function _(){u.read().then(({done:x,value:v})=>{if(x)p.close();else{b+=v.byteLength;const T=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:f});for(let E=0,y=h.length;E<y;E++){const R=h[E];R.onProgress&&R.onProgress(T)}p.enqueue(v),_()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Vx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{$i.add(e,l);const h=_i[e];delete _i[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=_i[e];if(h===void 0)throw this.manager.itemError(e),l;delete _i[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Wx extends wr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=$i.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=oa("img");function c(){h(),$i.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class fa extends wr{constructor(e){super(e)}load(e,t,n,i){const r=new Ot,a=new Wx(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Uo extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class jx extends Uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Rc=new Ie,fd=new S,pd=new S;class yh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lh,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class qx extends yh{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=lr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Xx extends Uo{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new qx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const md=new Ie,Br=new S,Cc=new S;class Yx extends yh{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Br.setFromMatrixPosition(e.matrixWorld),n.position.copy(Br),Cc.copy(n.position),Cc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cc),n.updateMatrixWorld(),i.makeTranslation(-Br.x,-Br.y,-Br.z),md.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(md)}}class Mh extends Uo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Kx extends yh{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Il extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Kx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class na{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class hp extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class $x extends wr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=$i.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return $i.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),$i.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});$i.add(e,c),r.manager.itemStart(e)}}class Jx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=gd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function gd(){return performance.now()}class Qx{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Un.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const a=this._workIndex*r;Un.multiplyQuaternionsFlat(e,a,e,t,e,n),Un.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){const a=1-i;for(let o=0;o!==r;++o){const c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*i}}}const wh="\\[\\]\\.:\\/",Zx=new RegExp("["+wh+"]","g"),Sh="[^"+wh+"]",e1="[^"+wh.replace("\\.","")+"]",t1=/((?:WC+[\/:])*)/.source.replace("WC",Sh),n1=/(WCOD+)?/.source.replace("WCOD",e1),i1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),s1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),r1=new RegExp("^"+t1+n1+i1+s1+"$"),a1=["material","materials","bones","map"];class o1{constructor(e,t,n){const i=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class dt{constructor(e,t,n){this.path=t,this.parsedPath=n||dt.parseTrackName(t),this.node=dt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new dt.Composite(e,t,n):new dt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zx,"")}static parseTrackName(e){const t=r1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);a1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=dt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}dt.Composite=o1;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class c1{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Ys,endingEnd:Ys};for(let l=0;l!==a;++l){const h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Am,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Rm:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case ah:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const a=n===Em;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Tm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Ks,i.endingEnd=Ks):(e?i.endingStart=this.zeroSlopeAtStart?Ks:Ys:i.endingStart=_o,t?i.endingEnd=this.zeroSlopeAtEnd?Ks:Ys:i.endingEnd=_o)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}}const l1=new Float32Array(1);class h1 extends xs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){const d=i[u],f=d.name;let g=h[f];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const b=t&&t._propertyBindings[u].binding.parsedPath;g=new Qx(dt.create(n,f,b),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new op(new Float32Array(2),new Float32Array(2),1,l1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let a=typeof e=="string"?Ll.findByName(i,e):e;const o=a!==null?a.uuid:e,c=this._actionsByClip[o];let l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=ah),c!==void 0){const u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;const h=new c1(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?Ll.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,a);const o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){const l=a[o];this._deactivateAction(l);const h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$l);const Fo="AIzaSyAFKN1P3t2L1288Isp_L_wiV9_7J2xyi9A",u1="finlit-finquest",Oo=`https://firestore.googleapis.com/v1/projects/${u1}/databases/(default)/documents`;async function d1(s,e){return(await fetch(`${Oo}/btmDays/${s}/scores?key=${Fo}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:{name:{stringValue:e.name},score:{integerValue:String(e.score)},coins:{integerValue:String(e.coins)}}})})).ok}function f1(s){return s.replace(/[^\p{L}\p{N} ._-]/gu,"").trim().slice(0,16)}async function p1(s,e){return(await fetch(`${Oo}/waitlist?key=${Fo}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:{contact:{stringValue:s},source:{stringValue:e}}})})).ok}function m1(s){const e=s.trim();if(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e))return e.toLowerCase().slice(0,120);const t=e.replace(/[^\d+]/g,"");return/^\+?\d{10,13}$/.test(t)?t:""}async function g1(s,e,t){return(await fetch(`${Oo}/reflections?key=${Fo}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:{answer:{stringValue:s},level:{integerValue:String(e)},outcome:{stringValue:t}}})})).ok}const b1=Date.UTC(2026,11,20);let Gs=null;async function v1(s){const e=[];let t="";do{const n=await fetch(`${Oo}/btmDays/${s}/scores?key=${Fo}&pageSize=300&mask.fieldPaths=name&mask.fieldPaths=score&mask.fieldPaths=coins${t?`&pageToken=${t}`:""}`);if(!n.ok)throw new Error(`leaderboard ${n.status}`);const i=await n.json();for(const r of i.documents??[])e.push({name:r.fields.name?.stringValue??"?",score:Number(r.fields.score?.integerValue??0),coins:Number(r.fields.coins?.integerValue??0),day:s});t=i.nextPageToken??""}while(t&&e.length<3e3);return e}function Bo(s,e=!1){if(!e&&Gs&&Gs.seed===s&&Date.now()-Gs.at<6e4)return Gs.p;const t=(async()=>{const n=[],i=Date.UTC(Math.floor(s/1e4),Math.floor(s/100)%100-1,s%100);for(let l=b1;l<=i;l+=864e5){const h=new Date(l);n.push(h.getUTCFullYear()*1e4+(h.getUTCMonth()+1)*100+h.getUTCDate())}n.includes(s)||n.push(s);const a=(await Promise.all(n.map(l=>v1(l).catch(()=>[])))).flat(),o=(l,h)=>h.score-l.score,c=a.filter(l=>l.day===s).sort(o);return{today:c,allTime:[...a].sort(o),total:a.length,todayCount:c.length,players:new Set(a.map(l=>l.name.trim().toLowerCase())).size}})();return Gs={at:Date.now(),seed:s,p:t},t.catch(()=>Gs=null),t}const up=s=>s.todayCount<3&&s.total>s.todayCount;function Th(s){return s.total?`🔥 ${s.players.toLocaleString("en-IN")} ${s.players===1?"saver":"savers"} on the board${s.todayCount?` · ${s.todayCount} today`:""}`:""}const bd="G-R4ZYZ6YJF0";function _1(){if(window.gtag)return;window.dataLayer=window.dataLayer||[],window.gtag=function(){window.dataLayer.push(arguments)},window.gtag("js",new Date),window.gtag("config",bd,{allow_google_signals:!1,allow_ad_personalization_signals:!1});const s=document.createElement("script");s.async=!0,s.src=`https://www.googletagmanager.com/gtag/js?id=${bd}`,document.head.appendChild(s)}function oi(s,e={}){window.gtag?.("event",s,e)}function dp(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new bt;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=vd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);const g=vd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function vd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Nt(a,t,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const b=h.getComponent(d,g);o.setComponent(d+u,g,b)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function fp(s,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let a=0;const o=Object.keys(s.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let _=0,x=o.length;_<x;_++){const v=o[_],T=s.attributes[v];c[v]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);const E=s.morphAttributes[v];E&&(l[v]||(l[v]=[]),E.forEach((y,R)=>{const w=new y.array.constructor(y.count*y.itemSize);l[v][R]=new y.constructor(w,y.itemSize,y.normalized)}))}const f=e*.5,g=Math.log10(1/e),b=Math.pow(10,g),m=f*b;for(let _=0;_<r;_++){const x=n?n.getX(_):_;let v="";for(let T=0,E=o.length;T<E;T++){const y=o[T],R=s.getAttribute(y),w=R.itemSize;for(let M=0;M<w;M++)v+=`${~~(R[u[M]](x)*b+m)},`}if(v in t)h.push(t[v]);else{for(let T=0,E=o.length;T<E;T++){const y=o[T],R=s.getAttribute(y),w=s.morphAttributes[y],M=R.itemSize,L=c[y],H=l[y];for(let z=0;z<M;z++){const W=u[z],Q=d[z];if(L[Q](a,R[W](x)),w)for(let q=0,ie=w.length;q<ie;q++)H[q][Q](a,w[q][W](x))}}t[v]=a,h.push(a),a++}}const p=s.clone();for(const _ in s.attributes){const x=c[_];if(p.setAttribute(_,new x.constructor(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)),_ in l)for(let v=0;v<l[_].length;v++){const T=l[_][v];p.morphAttributes[_][v]=new T.constructor(T.array.slice(0,a*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(h),p}function _d(s,e){if(e===Cm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Al||e===Lf){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Al)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Ah extends wr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new S1(t)}),this.register(function(t){return new T1(t)}),this.register(function(t){return new N1(t)}),this.register(function(t){return new k1(t)}),this.register(function(t){return new U1(t)}),this.register(function(t){return new E1(t)}),this.register(function(t){return new R1(t)}),this.register(function(t){return new C1(t)}),this.register(function(t){return new P1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new L1(t)}),this.register(function(t){return new A1(t)}),this.register(function(t){return new D1(t)}),this.register(function(t){return new I1(t)}),this.register(function(t){return new y1(t)}),this.register(function(t){return new F1(t)}),this.register(function(t){return new O1(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=na.extractUrlBase(e);a=na.resolveURL(l,this.path)}else a=na.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new lp(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pp){try{a[Ke.KHR_BINARY_GLTF]=new B1(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Q1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ke.KHR_MATERIALS_UNLIT:a[u]=new M1;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[u]=new z1(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[u]=new H1;break;case Ke.KHR_MESH_QUANTIZATION:a[u]=new G1;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function x1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class y1{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new le(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],fn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Il(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Mh(h),l.distance=u;break;case"spot":l=new Xx(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,wi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class M1{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return ct}extendParams(e,t,n){const i=[];e.color=new le(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(i)}}class w1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class S1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new te(o,o)}return Promise.all(r)}}class T1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class A1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class E1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new le(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],fn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,At)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class R1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class C1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new le().setRGB(o[0],o[1],o[2],fn),Promise.all(r)}}class P1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class L1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new le().setRGB(o[0],o[1],o[2],fn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,At)),Promise.all(r)}}class I1{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class D1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class N1{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class k1{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class U1{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class F1{constructor(e){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class O1{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Pn.TRIANGLES&&l.mode!==Pn.TRIANGLE_STRIP&&l.mode!==Pn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const g of u){const b=new Ie,m=new S,p=new Un,_=new S(1,1,1),x=new co(g.geometry,g.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),x.setMatrixAt(v,b.compose(m,p,_));for(const v in c)if(v==="_COLOR_0"){const T=c[v];x.instanceColor=new gs(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);Et.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const pp="glTF",zr=12,xd={JSON:1313821514,BIN:5130562};class B1{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,zr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-zr,r=new DataView(e,zr);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===xd.JSON){const l=new Uint8Array(e,zr+a,o);this.content=n.decode(l)}else if(c===xd.BIN){const l=zr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class z1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const u=Dl[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Dl[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=ir[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const b=f.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}u(f)},o,l,fn,d)})})}}class H1{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class G1{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class mp extends da{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,b=g-l,m=-2*f+3*d,p=f-d,_=1-m,x=p-d+u;for(let v=0;v!==o;v++){const T=a[b+v+o],E=a[b+v+c]*h,y=a[g+v+o],R=a[g+v]*h;r[v]=_*T+x*E+m*y+p*R}return r}}const V1=new Un;class W1 extends mp{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return V1.fromArray(r).normalize().toArray(r),r}}const Pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ir={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yd={9728:un,9729:Sn,9984:yf,9985:to,9986:Xr,9987:Ai},Md={33071:Ti,33648:vo,10497:Ln},Pc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},j1={CUBICSPLINE:void 0,LINEAR:aa,STEP:ra},Lc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function q1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ae({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),s.DefaultMaterial}function ls(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function wi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function X1(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Y1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function K1(s){let e;const t=s.extensions&&s.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ic(t.attributes):e=s.indices+":"+Ic(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ic(s.targets[n]);return e}function Ic(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Nl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const J1=new Ie;class Q1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new x1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new fa(this.options.manager):this.textureLoader=new $x(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ls(r,o,i),wi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(na.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Pc[i.type],o=ir[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Nt(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Pc[i.type],l=ir[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let b,m;if(f&&f!==u){const p=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=t.cache.get(_);x||(b=new l(o,p*f,i.count*f/h),x=new $f(b,f/h),t.cache.add(_,x)),m=new ca(x,c,d%f/h,g)}else o===null?b=new l(i.count*c):b=new l(o,d,i.count*c),m=new Nt(b,c,g);if(i.sparse!==void 0){const p=Pc.SCALAR,_=ir[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,T=new _(a[1],x,i.sparse.count*p),E=new l(a[2],v,i.sparse.count*c);o!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,R=T.length;y<R;y++){const w=T[y];if(m.setX(w,E[y*c]),c>=2&&m.setY(w,E[y*c+1]),c>=3&&m.setZ(w,E[y*c+2]),c>=4&&m.setW(w,E[y*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=yd[d.magFilter]||Sn,h.minFilter=yd[d.minFilter]||Ai,h.wrapS=Md[d.wrapS]||Ln,h.wrapT=Md[d.wrapT]||Ln,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==un&&h.minFilter!==Sn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){const m=new Ot(b);m.needsUpdate=!0,d(m)}),t.load(na.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),wi(u,a),u.userData.mimeType=a.mimeType||$1(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new la,Fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new fh,Fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ae}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[Ke.KHR_MATERIALS_UNLIT]){const u=i[Ke.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new le(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],fn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,At)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ut);const h=r.alphaMode||Lc.OPAQUE;if(h===Lc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Lc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ct&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new te(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==ct&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ct){const u=r.emissiveFactor;o.emissive=new le().setRGB(u[0],u[1],u[2],fn)}return r.emissiveTexture!==void 0&&a!==ct&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,At)),Promise.all(l).then(function(){const u=new a(o);return r.name&&(u.name=r.name),wi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ls(i,u,r),u})}createUniqueName(e){const t=dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return wd(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=K1(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=wd(new bt,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?q1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const b=h[f],m=a[f];let p;const _=l[f];if(m.mode===Pn.TRIANGLES||m.mode===Pn.TRIANGLE_STRIP||m.mode===Pn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new gx(b,_):new I(b,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Pn.TRIANGLE_STRIP?p.geometry=_d(p.geometry,Lf):m.mode===Pn.TRIANGLE_FAN&&(p.geometry=_d(p.geometry,Al));else if(m.mode===Pn.LINES)p=new _x(b,_);else if(m.mode===Pn.LINE_STRIP)p=new ko(b,_);else if(m.mode===Pn.LINE_LOOP)p=new xx(b,_);else if(m.mode===Pn.POINTS)p=new wo(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Y1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),wi(p,r),m.extensions&&ls(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ls(i,u[0],r),u[0];const d=new ve;r.extensions&&ls(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new rn(hr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Do(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),wi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const u=a[l];if(u){o.push(u);const d=new Ie;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new dh(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],b=f.target,m=b.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],b=u[3],m=u[4],p=[];for(let _=0,x=d.length;_<x;_++){const v=d[_],T=f[_],E=g[_],y=b[_],R=m[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const w=n._createAnimationTracks(v,T,E,y,R);if(w)for(let M=0;M<w.length;M++)p.push(w[M])}return new Ll(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,J1)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Qf:l.length>1?h=new ve:l.length===1?h=l[0]:h=new Et,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),wi(h,r),r.extensions&&ls(n,h,r),r.matrix!==void 0){const u=new Ie;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new ve;n.name&&(r.name=i.createUniqueName(n.name)),wi(r,n),n.extensions&&ls(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Fn||d instanceof Ot)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,c=[];Vi[r.path]===Vi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Vi[r.path]){case Vi.weights:l=fr;break;case Vi.rotation:l=pr;break;case Vi.position:case Vi.scale:l=mr;break;default:switch(n.itemSize){case 1:l=fr;break;case 2:case 3:default:l=mr;break}break}const h=i.interpolation!==void 0?j1[i.interpolation]:aa,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+Vi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Nl(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof pr?W1:mp;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Z1(s,e,t){const n=e.attributes,i=new Pt;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new S(c[0],c[1],c[2]),new S(l[0],l[1],l[2])),o.normalized){const h=Nl(ir[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new S,c=new S;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const b=Nl(ir[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new li;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function wd(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=Dl[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return $e.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),wi(s,e),Z1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?X1(s,e.targets,t):s})}var gp=function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),x=0;x<p.length;++x){var v=p.charCodeAt(x);_[x]=v>96?v-97:v>64?v-39:v+4}for(var T=0,x=0;x<p.length;++x)_[T++]=_[x]<60?n[_[x]]:(_[x]-60)*64+_[++x];return _.buffer.slice(0,T)}function c(p,_,x,v,T,E){var y=r.exports.sbrk,R=x+3&-4,w=y(R*v),M=y(T.length),L=new Uint8Array(r.exports.memory.buffer);L.set(T,M);var H=p(w,x,v,M,T.length);if(H==0&&E&&E(w,R,v),_.set(L.subarray(w,w+x*v)),y(w-y(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(x){var v=x.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function g(p){for(var _="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),x=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(x),T=0;T<p;++T)u[T]=f(v);URL.revokeObjectURL(v)}function b(p,_,x,v,T){for(var E=u[0],y=1;y<u.length;++y)u[y].pending<E.pending&&(E=u[y]);return new Promise(function(R,w){var M=new Uint8Array(x),L=d++;E.pending+=p,E.requests[L]={resolve:R,reject:w},E.object.postMessage({id:L,count:p,size:_,source:M,mode:v,filter:T},[M.buffer])})}function m(p){a.then(function(){var _=p.data;try{var x=new Uint8Array(_.count*_.size);c(r.exports[_.mode],x,_.count,_.size,_.source,r.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(v){self.postMessage({id:_.id,count:_.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,_,x,v,T){c(r.exports.meshopt_decodeVertexBuffer,p,_,x,v,r.exports[l[T]])},decodeIndexBuffer:function(p,_,x,v){c(r.exports.meshopt_decodeIndexBuffer,p,_,x,v)},decodeIndexSequence:function(p,_,x,v){c(r.exports.meshopt_decodeIndexSequence,p,_,x,v)},decodeGltfBuffer:function(p,_,x,v,T,E){c(r.exports[h[T]],p,_,x,v,r.exports[l[E]])},decodeGltfBufferAsync:function(p,_,x,v,T){return u.length>0?b(p,_,x,h[v],l[T]):a.then(function(){var E=new Uint8Array(p*_);return c(r.exports[h[v]],E,p,_,x,r.exports[l[T]]),E})}}}();const kl={taxi:1.65,car:1.6,auto:2.3,bus:3.6,bike:1.3,rider:2,dog:.95,lamp:5.6,signal:4.6,planter:1.3,planters:1,chai_cart:2.7,kiosk:3.4,bus_stop:3.2,tree_flower:6.5,tree_palm:8.5,tree_street:7.5,tree_compact:5.8,bank:13,casino:14,flyover_break:0,gate_bank:4.32,fee_casino:1.19,overpass:0,ropeway:0,gondola:3.8,xmas_tree:3.6,snowman:1.7,gifts:1,xmas_tree_big:6.5,rider_xmas:2.25,gate_fd:4.32,gate_mf:4.32,gate_bond:4.32,gate_equity:4.32,gate_reit:4.32,gate_fno:4.32,gate_aif:4.32},ey=new Set(["flyover_break","overpass","ropeway"]),zo=new Map;async function ty(s=!0){const e=new Ah().setMeshoptDecoder(gp),t=i=>s||i.startsWith("gate_")||["xmas_tree","xmas_tree_big","snowman","gifts"].includes(i),n=await fetch("models/manifest.json?v=my99elic").then(i=>i.json()).catch(()=>({}));await Promise.all(Object.keys(kl).filter(t).map(i=>new Promise(r=>e.load(`models/${i}.glb?v=my99elic`,a=>{const o=new Pt().setFromObject(a.scene),c=o.getSize(new S);if(!ey.has(i)){const h=kl[i]/c.y;a.scene.scale.setScalar(h);const u=o.getCenter(new S);a.scene.position.set(-u.x*h,-o.min.y*h,-u.z*h)}const l=new ve;l.add(a.scene),l.traverse(h=>{const u=h;if(u.isMesh){u.castShadow=!0,u.receiveShadow=!0;const d=u.material;if(d.name==="clay_palette"){const g=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),b={name:"clay_palette",map:d.map,vertexColors:!!u.geometry.getAttribute("color"),roughness:.62,envMapIntensity:.9};u.material=g?new Ae(b):new ti({...b,sheen:.8,sheenRoughness:.55,sheenColor:new le(16773602)});return}const f=u.material;f.name==="clay"&&f.map&&(f.emissive=new le(16777215),f.emissiveMap=f.map,f.emissiveIntensity=.35)}}),zo.set(i,{scene:l,yaw:n[i]?.yaw??0,fwd:n[i]?.fwd}),r()},void 0,()=>r()))))}const Vs=s=>zo.has(s);function cn(s,e=0){const t=zo.get(s);if(!t)return null;const n=new ve,i=t.scene.clone(!0);return i.rotation.y=t.yaw+e,n.add(i),n}function ny(s){const e=zo.get(s);if(!e)return null;const t=new ve,n=e.scene.clone(!0);return n.rotation.y=e.fwd??e.yaw+Math.PI,t.add(n),t}const iy={forest:["dead_tree_trunk","dead_tree_trunk_02","tree_stump_01","tree_stump_02","fern_02","rock_moss_set_01","rock_moss_set_02","root_cluster_01","shrub_03","shrub_04"],desert:["namaqualand_cliff_01","namaqualand_cliff_02","namaqualand_boulder_02","namaqualand_boulder_04","namaqualand_boulders_01","quiver_tree_01","quiver_tree_02","dead_quiver_trunk","wild_rooibos_bush","dry_branches_medium_01","moon_rock_02","moon_rock_04","wooden_crate_01"]},sy={forest:["tree_a","tree_b","tree_c","pine_a","pine_b","fir_a","fir_b"],desert:[]};let hn=null;function ry(s){for(const e of Object.keys(s.attributes)){const t=s.getAttribute(e);if(t.array instanceof Float32Array&&!t.normalized)continue;const n=new Float32Array(t.count*t.itemSize);for(let i=0;i<t.count;i++)for(let r=0;r<t.itemSize;r++)n[i*t.itemSize+r]=t.getComponent(i,r);s.setAttribute(e,new Nt(n,t.itemSize))}return s}function ay(s){s.updateMatrixWorld(!0);const e=s.children.length===1&&s.children[0].children.length>1&&!s.children[0].isMesh?s.children[0].children:s.children,t=[];for(const n of e){const i=[];if(n.traverse(l=>l.isMesh&&i.push(l)),!i.length)continue;const r=new Map;for(const l of i){const h=l.geometry.clone();for(const d of Object.keys(h.attributes))["position","normal","uv"].includes(d)||h.deleteAttribute(d);ry(h).applyMatrix4(l.matrixWorld);const u=l.material;r.set(u,[...r.get(u)??[],h])}const a=new Pt;for(const l of r.values())for(const h of l)h.computeBoundingBox(),a.union(h.boundingBox);const o=a.getCenter(new S),c=[];for(const[l,h]of r){for(const f of h)f.translate(-o.x,-a.min.y,-o.z);const u=h.length>1?dp(h):h[0],d=l;(d.alphaTest>0||d.transparent)&&(d.transparent=!1,d.alphaTest=Math.max(d.alphaTest,.45),d.side=Ut),d.envMapIntensity=.8;for(const f of u?[u]:h)c.push({geo:f,mat:l})}t.push({parts:c,size:a.getSize(new S)})}return t}async function oy(s){const e=`nature/${s}/`,t="?v=my99elic",n=new Ah().setMeshoptDecoder(gp),i=new fa,r=(o,c)=>i.loadAsync(e+o+t).then(l=>(c&&(l.colorSpace=At),l.wrapS=l.wrapT=Ln,l.anisotropy=8,l)),a={models:{},imps:{},ground:{}};return await Promise.all([...iy[s].map(o=>n.loadAsync(e+o+".glb"+t).then(c=>void(a.models[o]=ay(c.scene))).catch(()=>void(a.models[o]=[]))),...sy[s].map(o=>r("imp_"+o+".webp",!0).then(c=>{c.wrapS=c.wrapT=Ti;const l=c.image;a.imps[o]={tex:c,aspect:l.width/l.height}})),...["trail","soil"].map(async o=>{const[c,l]=await Promise.all([r(`${o}_diff.webp`,!0),r(`${o}_nor.webp`,!1)]);a.ground[o]={map:c,normal:l}})]),hn=a,a}const Sd=230,Ka=(s,e)=>s+Math.random()*(e-s),cy=new Ie().makeScale(0,0,0);class ly{group=new ve;insts=[];species=[];m=new Ie;q=new Un;e=new On;p=new S;sc=new S;constructor(e,t,n=1){for(const i of t){const r=Math.max(1,Math.round(i.count*n)),a=[];for(const c of i.models??[])for(const l of e.models[c]??[])a.push(this.meshSpecies(l,i));for(const c of i.imps??[])e.imps[c]&&a.push(this.impSpecies(e.imps[c],i));if(!a.length)continue;const o=Array.from({length:r},(c,l)=>a[l%a.length]);for(const c of a)c.cap=o.filter(l=>l===c).length;for(const c of a)c.meshes.forEach((l,h)=>{const u=new co(l.geometry,l.material,Math.max(1,c.cap));u.frustumCulled=!1,u.userData.noShadow=!i.shadow,u.castShadow=!!i.shadow,u.receiveShadow=!c.imp,u.instanceMatrix.setUsage(zm),u.userData.reflect=c.imp,c.meshes[h]=u,this.group.add(u)});o.forEach(c=>{const l=i.bands[Math.random()*i.bands.length|0],h={x:0,z:Ka(-Sd+14,14),y:0,s:1,yaw:0,flip:1,band:l,layer:i,sp:c,slot:c.used++,base:0};this.place(h,!1),this.insts.push(h)}),this.species.push(...a)}}meshSpecies(e,t){return{meshes:e.parts.map(i=>{const r=t.tint?i.mat.clone():i.mat;return t.tint&&r.color.multiplyScalar(t.tint),new co(i.geo,r,1)}),imp:!1,height:t.byLength?Math.max(e.size.x,e.size.z):e.size.y,cap:0,used:0}}impSpecies(e,t){const n=new Rt(e.aspect,1);n.translate(0,.5,0);const i=new ct({map:e.tex,alphaTest:.42,side:Ut,color:new le(t.tint??1,t.tint??1,t.tint??1)});return{meshes:[new co(n,i,1)],imp:!0,height:1,cap:0,used:0}}place(e,t){const n=e.layer;e.band=n.bands[Math.random()*n.bands.length|0],e.x=e.band.side*Ka(e.band.x0,e.band.x1),t&&(e.z-=Sd);const i=Ka(n.h[0],n.h[1]);e.s=i/e.sp.height,e.y=-(n.sink??0)*i,e.yaw=Ka(0,Math.PI*2),e.flip=Math.random()<.5?-1:1}setDensity(e){for(const t of this.species)for(const n of t.meshes)n.count=Math.max(1,Math.round(t.cap*e))}update(e,t,n){for(const i of this.insts){i.z+=e,i.z>14&&this.place(i,!0);let r=!1;for(const o of n)if(i.z>o.z0&&i.z<o.z1&&(o.side===0||Math.sign(i.x)===o.side)&&Math.abs(i.x)<o.reach){r=!0;break}if(r){for(const o of i.sp.meshes)o.setMatrixAt(i.slot,cy);continue}const a=i.sp.imp?Math.atan2(t.x-i.x,t.z-i.z):i.yaw;this.q.setFromEuler(this.e.set(0,a,0)),this.p.set(i.x,i.y,i.z),this.sc.set(i.s*(i.sp.imp?i.flip:1),i.s,i.s),this.m.compose(this.p,this.q,this.sc);for(const o of i.sp.meshes)o.setMatrixAt(i.slot,this.m)}for(const i of this.species)for(const r of i.meshes)r.instanceMatrix.needsUpdate=!0}}function hy(s,e,t){const n=e/2;if(s==="forest"){const r=t.x0+t.w+1,a=(l,h)=>({side:-1,x0:n+l,x1:n+h}),o={side:1,x0:r,x1:r+30},c={side:1,x0:n+.7,x1:t.x0-.6};return[{imps:["tree_a","tree_b","tree_c"],count:64,bands:[a(4,14),a(10,26),a(20,46),o,o],h:[10,17]},{imps:["pine_a","pine_b","fir_a","fir_b"],count:70,bands:[a(2.5,10),a(8,24),a(18,40),o,o],h:[6,12]},{models:["fern_02"],count:70,bands:[a(.6,6),a(.6,6),c],h:[.6,1.1],sink:.05},{models:["shrub_03","shrub_04"],count:34,bands:[a(1.5,9),o],h:[.9,1.8],sink:.05},{models:["rock_moss_set_01","rock_moss_set_02"],count:46,bands:[a(.6,10),c,o],h:[.35,1.3],shadow:!0,sink:.12},{models:["dead_tree_trunk","dead_tree_trunk_02"],count:12,bands:[a(1.5,12)],h:[5,9],byLength:!0,shadow:!0,sink:.01},{models:["tree_stump_01","tree_stump_02"],count:12,bands:[a(1.2,10)],h:[.6,1.1],shadow:!0,sink:.08},{models:["root_cluster_01"],count:8,bands:[a(2,12)],h:[.8,1.5],sink:.15}]}const i=(r,a)=>[{side:-1,x0:n+r,x1:n+a},{side:1,x0:n+r,x1:n+a}];return[{models:["namaqualand_cliff_01","namaqualand_cliff_02"],count:10,bands:i(38,75),h:[20,34],byLength:!0,sink:.04},{models:["namaqualand_boulder_02","namaqualand_boulder_04","namaqualand_boulders_01"],count:30,bands:[...i(3,14),...i(10,30)],h:[1.2,4.5],shadow:!0,sink:.12},{models:["quiver_tree_01","quiver_tree_02"],count:11,bands:i(4,26),h:[4,7.5],shadow:!0},{models:["dead_quiver_trunk"],count:8,bands:i(3,20),h:[2.5,4.5],shadow:!0},{models:["wild_rooibos_bush"],count:30,bands:i(.8,16),h:[.5,1.2],sink:.05,tint:2.2},{models:["dry_branches_medium_01"],count:16,bands:i(.6,8),h:[.25,.5],sink:.1,tint:1.6},{models:["moon_rock_02","moon_rock_04"],count:34,bands:i(.6,10),h:[.2,.7],shadow:!0,sink:.2},{models:["wooden_crate_01"],count:8,bands:i(1.2,5),h:[.6,.9],shadow:!0}]}function Yn(s,e,t,n=!1){const i=hn?.models[s];if(!i?.length)return null;const r=i[Math.abs(e)%i.length],a=new ve;for(const o of r.parts)a.add(new I(o.geo,o.mat));return a.scale.setScalar(t/(n?Math.max(r.size.x,r.size.z):r.size.y)),a}function uy(s,e){const t=new Pt().setFromObject(s),n=t.getCenter(new S),i=t.getSize(new S);s.position.sub(n);const r=new ve;r.add(s),e||(r.rotation.y=Math.PI/2);const a=new ve,o=new ve;return o.add(r),o.position.y=i.y/2,a.add(o),{holder:a,spin:o,r:i.y/2}}function dy(s,e){if(!hn)return null;const t=(n,i,r=!0)=>{if(!n)return null;const{holder:a,spin:o}=uy(n,r),c=Math.random()*6;return{obj:a,anim:l=>void(o.rotation.x=-(l+c)*i)}};if(s==="forest"){if(e==="taxi"||e==="rider"){const n=Yn(Math.random()<.5?"dead_tree_trunk":"dead_tree_trunk_02",0,2.6,!0);if(!n)return null;const i=new Pt().setFromObject(n).getSize(new S);return t(n,3.2,i.x>=i.z)}return e==="car"?t(Yn("rock_moss_set_01",Math.random()*6|0,.85),2.2):t(Yn("rock_moss_set_02",Math.random()*7|0,e==="bus"?3.1:2.3),e==="bus"?.8:1.3)}return e==="taxi"||e==="rider"?null:e==="car"?t(Yn(Math.random()<.5?"moon_rock_02":"moon_rock_04",0,.85),2.4):t(Yn(e==="bus"?"namaqualand_boulder_02":"namaqualand_boulder_04",0,e==="bus"?3.1:2.3),e==="bus"?.7:1.1)}function Dc(s,e){if(!hn)return null;const t=new ve,n=e/2+3.2;let i=0;for(const a of[-1,1]){const o=s==="forest"?["rock_moss_set_02","rock_moss_set_01"]:["namaqualand_boulder_04","namaqualand_boulder_02"],c=Yn(o[0],Math.random()*7|0,s==="forest"?4.2:4.6),l=Yn(o[1],Math.random()*6|0,s==="forest"?2.6:3.2);if(!c||!l)return null;c.position.set(a*n,-.3,0),c.rotation.y=Math.random()*6;const h=new Pt().setFromObject(c).max.y;l.position.set(a*(n-.4),h-.6,.2),l.rotation.y=Math.random()*6,t.add(c,l),i=Math.max(i,new Pt().setFromObject(l).max.y)}const r=Yn(s==="forest"?"dead_tree_trunk_02":"dead_quiver_trunk",0,n*2+5,s==="forest");if(r){const a=new Pt().setFromObject(r).getSize(new S);s==="desert"?r.rotation.z=Math.PI/2:a.z>a.x&&(r.rotation.y=Math.PI/2);const o=new Pt().setFromObject(r),c=o.getCenter(new S);r.position.set(-c.x,i-.5-o.min.y,-c.z),r.rotation.y+=.08,t.add(r)}return{obj:t,len:6,side:3}}function Td(s,e){if(!hn)return null;const t=new ve;if(s==="forest"){const i=Yn("dead_tree_trunk_02",0,e+.6,!0);if(!i)return null;const r=new Pt().setFromObject(i).getSize(new S);r.x>=r.z?i.rotation.z=Math.PI/2:i.rotation.x=Math.PI/2;const a=new Pt().setFromObject(i),o=a.getCenter(new S);i.position.set(-o.x,-a.min.y-.3,-o.z),t.add(i);const c=Yn("rock_moss_set_01",2,1.1);return c&&t.add(c),t}let n=-.2;for(let i=0;i<3;i++){const r=Yn(i%2?"namaqualand_boulder_02":"namaqualand_boulder_04",0,e/3+.4);if(!r)return null;r.position.y=n,r.rotation.y=i*2.1,r.scale.multiplyScalar(1-i*.12),t.add(r),n=new Pt().setFromObject(t).max.y-.35}return t}const fy=[0,1,4,5,7,8,11],Ad=73.42,py=[0,null,2,3,4,null,3,2,4,5,4,3,2,null,1,0,0,null,2,3,4,null,6,7,6,4,5,4,3,2,1,null],my=[0,null,null,0,null,null,0,null,3,null,null,3,null,4,null,2],gy="D..tD.t.D..tD.tt";class by{ctx=null;master;bus;duck;verb;verbSend;echo;echoSend;noise;sfxBus;buffers={};loading=!1;drone=null;step=0;nextAt=0;timer=0;intensity=0;playing=!1;ensure(){if(this.ctx)return;const e=navigator.audioSession;if(e)try{e.type="playback"}catch{}const t=window.AudioContext??window.webkitAudioContext,n=this.ctx=new t,i=n.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=3.5,i.attack.value=.004,i.release.value=.18,this.master=n.createGain(),this.master.gain.value=0,this.master.connect(i).connect(n.destination),this.sfxBus=n.createGain(),this.sfxBus.gain.value=.9,this.sfxBus.connect(i),this.bus=n.createGain(),this.duck=n.createGain(),this.bus.connect(this.duck).connect(this.master),this.verb=n.createConvolver();const r=Math.floor(n.sampleRate*1.8),a=n.createBuffer(2,r,n.sampleRate);for(let d=0;d<2;d++){const f=a.getChannelData(d);for(let g=0;g<r;g++)f[g]=(Math.random()*2-1)*Math.pow(1-g/r,3.2)}this.verb.buffer=a;const o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=5200,this.verbSend=n.createGain(),this.verbSend.gain.value=.32,this.verbSend.connect(this.verb).connect(o).connect(this.duck),this.echo=n.createDelay(1.5);const c=n.createGain();c.gain.value=.32;const l=n.createStereoPanner();l.pan.value=.45,this.echoSend=n.createGain(),this.echoSend.gain.value=.28,this.echoSend.connect(this.echo),this.echo.connect(c).connect(this.echo),this.echo.connect(l).connect(this.bus);const h=n.sampleRate;this.noise=n.createBuffer(1,h,n.sampleRate);const u=this.noise.getChannelData(0);for(let d=0;d<h;d++)u[d]=Math.random()*2-1}start(){this.ensure();const e=this.ctx;e.resume(),!this.playing&&(this.playing=!0,this.step=0,this.nextAt=e.currentTime+.08,this.master.gain.cancelScheduledValues(e.currentTime),this.master.gain.setTargetAtTime(.6,e.currentTime,.25),this.drone=this.startDrone(),this.timer=window.setInterval(()=>this.schedule(),25))}stop(){if(!this.ctx||!this.playing)return;this.playing=!1,clearInterval(this.timer),this.master.gain.setTargetAtTime(0,this.ctx.currentTime,.12);const e=this.drone;this.drone=null,window.setTimeout(()=>e?.stop(),800)}unlock(e){if(this.ensure(),this.ctx.resume(),!this.loading){this.loading=!0;for(const t of e)fetch(`${t}.mp3`).then(n=>n.arrayBuffer()).then(n=>this.ctx.decodeAudioData(n)).then(n=>this.buffers[t]=n).catch(()=>{})}}sfx(e,t=1){const n=this.buffers[e];if(!this.ctx||!n)return!1;this.ctx.state!=="running"&&this.ctx.resume();const i=this.ctx.createBufferSource();i.buffer=n;const r=this.ctx.createGain();return r.gain.value=t,i.connect(r).connect(this.sfxBus),i.start(),!0}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}whoosh(e){if(!this.ctx||!this.playing)return;const t=this.ctx,n=t.currentTime,i=.42,r=t.createBufferSource();r.buffer=this.noise;const a=t.createBiquadFilter();a.type="bandpass",a.Q.value=1.2,a.frequency.setValueAtTime(500,n),a.frequency.exponentialRampToValueAtTime(2600,n+i*.45),a.frequency.exponentialRampToValueAtTime(700,n+i);const o=t.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.4,n+i*.45),o.gain.exponentialRampToValueAtTime(1e-4,n+i);const c=t.createStereoPanner();c.pan.value=e,r.connect(a).connect(o).connect(c).connect(this.master),r.start(n),r.stop(n+i+.05)}rumble(e=1){if(!this.ctx||!this.playing)return;const t=this.ctx,n=t.currentTime,i=2.8,r=t.createBufferSource();r.buffer=this.noise,r.loop=!0;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(90,n),a.frequency.linearRampToValueAtTime(220,n+.5),a.frequency.exponentialRampToValueAtTime(60,n+i);const o=t.createGain(),c=.25+.55*Math.max(0,Math.min(1,e));o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(c,n+.35),o.gain.exponentialRampToValueAtTime(1e-4,n+i),r.connect(a).connect(o).connect(this.master),r.start(n),r.stop(n+i+.05)}sting(){if(!this.ctx||!this.playing)return;const e=this.ctx,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noise;const i=e.createBiquadFilter();i.type="bandpass",i.Q.value=1.4,i.frequency.setValueAtTime(500,t),i.frequency.exponentialRampToValueAtTime(7e3,t+.4);const r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.3,t+.3),r.gain.exponentialRampToValueAtTime(1e-4,t+.55),n.connect(i).connect(r),r.connect(this.master),r.connect(this.verbSend),n.start(t),n.stop(t+.6);for(const[a,o]of[[0,4],[.07,6],[.14,7]])this.pluck(t+a,this.freq(o,3),.35,.1)}schedule(){const e=this.ctx,n=60/(128+this.intensity*22)/4;for(;this.nextAt<e.currentTime+.12;)this.play(this.step,this.nextAt,n),this.nextAt+=n,this.step=(this.step+1)%128}play(e,t,n){const i=e%16,r=Math.floor(e/16),a=this.intensity,o=r%8===7;i%4===0&&!(o&&i===12)&&(this.kick(t),this.pump(t,n*3.2)),(i===4||i===12)&&this.clap(t),i%2===1?this.hat(t,.05+a*.03,i%4===3):a>.3&&this.hat(t,.025,!1);const c=gy[i];r>0&&c==="D"&&this.dagga(t),r>0&&c==="t"&&this.tilli(t,.16+a*.06);const l=my[i];l!==null&&this.bass(t,this.freq(l,1),n*(i===15?1.5:2.6));const h=py[e%32];h!==null&&(r>=4||a>.35)&&this.pluck(t,this.freq(h,3),n*2.2,.11,!0),a>.6&&i%2===0&&this.pluck(t,this.freq(i/2%7,4),n*1.2,.04),o&&i===0&&this.riser(t,n*16),o&&i>=8&&i%2===0&&this.tom(t,170+(i-8)*22)}freq(e,t){const n=(e%7+7)%7,i=t+Math.floor(e/7);return Ad*Math.pow(2,(fy[n]+(i-1)*12)/12)}env(e,t,n,i,r=.004){const a=this.ctx.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(t,e+r),a.gain.exponentialRampToValueAtTime(1e-4,e+n),a.connect(i),a}pump(e,t){const n=this.duck.gain;n.cancelScheduledValues(e),n.setValueAtTime(.38,e),n.linearRampToValueAtTime(1,e+Math.min(t,.3))}startDrone(){const e=this.ctx,t=e.createGain();t.gain.setValueAtTime(1e-4,e.currentTime),t.gain.exponentialRampToValueAtTime(.07,e.currentTime+2.5);const n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=1400;const i=e.createOscillator();i.frequency.value=.09;const r=e.createGain();r.gain.value=500,i.connect(r).connect(n.frequency),t.connect(n),n.connect(this.bus),n.connect(this.verbSend);const a=[i];for(const[o,c,l]of[[1.5,4,"sawtooth"],[2,-5,"sawtooth"],[2,6,"triangle"],[1,0,"triangle"]]){const h=e.createOscillator();h.type=l,h.frequency.value=Ad*2*o,h.detune.value=c,h.connect(t),a.push(h)}for(const o of a)o.start();return{stop:()=>{const o=e.currentTime;t.gain.setTargetAtTime(1e-4,o,.2);for(const c of a)c.stop(o+1)}}}kick(e){const t=this.ctx,n=t.createOscillator();n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(45,e+.11),n.connect(this.env(e,1,.32,this.master)),n.start(e),n.stop(e+.34);const i=t.createBufferSource();i.buffer=this.noise;const r=t.createBiquadFilter();r.type="highpass",r.frequency.value=3e3,i.connect(r).connect(this.env(e,.12,.012,this.master)),i.start(e),i.stop(e+.02)}clap(e){const t=this.ctx;for(const n of[0,.011,.022]){const i=t.createBufferSource();i.buffer=this.noise;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1500,r.Q.value=.9;const a=this.env(e+n,n===.022?.34:.2,n===.022?.18:.02,this.master);a.connect(this.verbSend),i.connect(r).connect(a),i.start(e+n),i.stop(e+n+.2)}}hat(e,t,n){const i=this.ctx,r=i.createBufferSource();r.buffer=this.noise;const a=i.createBiquadFilter();a.type="highpass",a.frequency.value=8e3;const o=i.createStereoPanner();o.pan.value=n?-.25:.2,r.connect(a).connect(o).connect(this.env(e,t,n?.14:.03,this.master)),r.start(e),r.stop(e+.16)}dagga(e){const n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(120,e),n.frequency.exponentialRampToValueAtTime(70,e+.09);const i=this.env(e,.42,.22,this.bus);n.connect(i),n.start(e),n.stop(e+.25)}tilli(e,t){const n=this.ctx,i=n.createBufferSource();i.buffer=this.noise;const r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=2400,r.Q.value=3;const a=n.createOscillator();a.frequency.setValueAtTime(620,e),a.frequency.exponentialRampToValueAtTime(420,e+.05);const o=this.env(e,t,.07,this.bus);o.connect(this.verbSend),i.connect(r).connect(o),a.connect(this.env(e,t*.6,.06,this.bus)),i.start(e),i.stop(e+.08),a.start(e),a.stop(e+.08)}tom(e,t){const i=this.ctx.createOscillator();i.frequency.setValueAtTime(t*1.6,e),i.frequency.exponentialRampToValueAtTime(t,e+.06);const r=this.env(e,.3,.2,this.bus);r.connect(this.verbSend),i.connect(r),i.start(e),i.stop(e+.22)}bass(e,t,n){const i=this.ctx,r=i.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(t*.97,e),r.frequency.exponentialRampToValueAtTime(t,e+.04);const a=i.createOscillator();a.type="sine",a.frequency.value=t/2;const o=i.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(380+this.intensity*1100,e),o.frequency.exponentialRampToValueAtTime(160,e+n),o.Q.value=5;const c=this.env(e,.26,n,this.bus,.01);r.connect(o).connect(c),a.connect(this.env(e,.32,n,this.bus,.01)),r.start(e),a.start(e),r.stop(e+n+.02),a.stop(e+n+.02)}pluck(e,t,n,i=.1,r=!1){const a=this.ctx,o=a.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(t*.982,e),o.frequency.exponentialRampToValueAtTime(t,e+.06);const c=a.createOscillator();c.type="square",c.frequency.value=t*2.004;const l=a.createGain();l.gain.value=.22;const h=a.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(t*4,e),h.frequency.exponentialRampToValueAtTime(t*2,e+n),h.Q.value=2.2;const u=this.env(e,i,n,this.bus);u.connect(this.verbSend),r&&u.connect(this.echoSend),c.connect(l).connect(h),o.connect(h).connect(u),this.echo.delayTime.setValueAtTime(60/(128+this.intensity*22)*.75,e),o.start(e),c.start(e),o.stop(e+n+.05),c.stop(e+n+.05)}riser(e,t){const n=this.ctx,i=n.createBufferSource();i.buffer=this.noise,i.loop=!0;const r=n.createBiquadFilter();r.type="bandpass",r.Q.value=1.8,r.frequency.setValueAtTime(300,e),r.frequency.exponentialRampToValueAtTime(6e3,e+t);const a=n.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.09,e+t*.95),a.gain.exponentialRampToValueAtTime(1e-4,e+t+.05),i.connect(r).connect(a),a.connect(this.master),a.connect(this.verbSend),i.start(e),i.stop(e+t+.1)}}const Hr=new S;function Rn(s,e,t,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;Hr.copy(e),Hr[n]=0,Hr.normalize();const l=.5*a/(a+o),h=1-Hr.angleTo(s)/c;return Math.sign(Hr[t])===1?h*l:o/(a+o)+l+l*(1-h)}class ln extends ze{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new S,c=new S,l=new S(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new S,b=.5/i;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),c.copy(o),c.x-=Math.sign(c.x)*b,c.y-=Math.sign(c.y)*b,c.z-=Math.sign(c.z)*b,c.normalize(),h[m+0]=l.x*Math.sign(o.x)+c.x*r,h[m+1]=l.y*Math.sign(o.y)+c.y*r,h[m+2]=l.z*Math.sign(o.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=Rn(g,c,"z","y",r,n),d[p+1]=1-Rn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),d[p+0]=1-Rn(g,c,"z","y",r,n),d[p+1]=1-Rn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),d[p+0]=1-Rn(g,c,"x","z",r,e),d[p+1]=Rn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-Rn(g,c,"x","z",r,e),d[p+1]=1-Rn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-Rn(g,c,"x","y",r,e),d[p+1]=1-Rn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),d[p+0]=Rn(g,c,"x","y",r,e),d[p+1]=1-Rn(g,c,"y","x",r,t);break}}}const So=[{name:"POCKET MONEY BAZAAR",emoji:"🪙",color:"#f6c94c",landmarks:["bank","etf","cafe","casino","crypto","busStop"]},{name:"FIRST JOB CITY",emoji:"💼",color:"#5fb8c2",landmarks:["mall","loans","atm","busStop","cafe","lottery"]},{name:"INVESTING DISTRICT",emoji:"📈",color:"#22b573",landmarks:["exchange","gold","bank","etf","sipTower","casino","crypto"]}],Nc={bank:{to:"etf",good:!0},casino:{to:"crypto",good:!1},mall:{to:"loans",good:!1}},Wi=440;function vy(s,e,t){const n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"));const i=new ph(n);return i.colorSpace=At,i.anisotropy=4,i}function Kt(s,e,t,n,i,r={}){const o=Math.round(1024*i/n),c=vy(1024,o,h=>{h.fillStyle=e;const u=o*.18;h.beginPath(),h.roundRect(4,4,1016,o-8,u),h.fill(),h.lineWidth=o*.05,h.strokeStyle="rgba(255,255,255,0.55)",h.stroke(),h.fillStyle=t,h.textAlign="center",h.textBaseline="middle",r.glow&&(h.shadowColor=r.glow,h.shadowBlur=o*.18);const d=Math.min(o*(r.sub?.5:.66),1024*1.6/Math.max(s.length,4));h.font=`400 ${d}px ${r.font??'Bungee, "Baloo 2", sans-serif'}`,h.fillText(s,1024/2,r.sub?o*.4:o/2+d*.04),r.sub&&(h.shadowBlur=0,h.font=`700 ${o*.2}px Inter, sans-serif`,h.fillText(r.sub,1024/2,o*.78))}),l=r.glow?new ct({map:c,transparent:!0}):new Ae({map:c,roughness:.6,transparent:!0});return new I(new Rt(n,i),l)}const Xt=(s,e={})=>new Ae({color:s,roughness:.92,metalness:0,...e}),gn=(s,e,t,n,i=.25)=>new I(new ln(s,e,t,3,Math.min(i,s/2.2,e/2.2,t/2.2)),n),_y={bank:{url:"props/redbank.webp",aspect:973/856,height:17},casino:{url:"props/casino.webp",aspect:912/755,height:14},exchange:{url:"props/exchange.webp",aspect:1024/921,height:28},mall:{url:"props/mall.webp",aspect:1009/740,height:17},auto:{url:"props/auto.webp",aspect:801/697,height:2.6},bus:{url:"props/bus.webp",aspect:1305/760,height:3.8},bike2:{url:"props/bike2.webp",aspect:990/798,height:1.4},busStop:{url:"props/bus_stop.webp",aspect:1101/738,height:3.2},car:{url:"props/car.webp",aspect:987/668,height:1.7},rider:{url:"props/rider.webp",aspect:792/930,height:2.1},treeFlower:{url:"props/tree_flower.webp",aspect:999/894,height:6.5},planters:{url:"props/planters.webp",aspect:1474/532,height:1.1},kiosk:{url:"props/kiosk.webp",aspect:969/886,height:3.4},treePalm:{url:"props/tree_palm.webp",aspect:840/936,height:8.5},planter:{url:"props/planter.webp",aspect:948/798,height:1.4},postbox:{url:"props/postbox_set.webp",aspect:1893/459,height:1.5},lamp:{url:"props/lamp.webp",aspect:630/898,height:5.6},treeStreet:{url:"props/tree_street.webp",aspect:1038/942,height:7.5},taxi:{url:"props/taxi.webp",aspect:1161/692,height:1.8},signal:{url:"props/signal.webp",aspect:252/954,height:4.6},chaiCart:{url:"props/chai_cart.webp",aspect:1095/842,height:2.7},treeCompact:{url:"props/tree_compact.webp",aspect:852/904,height:5.8},dog:{url:"props/dog.webp",aspect:699/662,height:1}},xy=["treeFlower","treePalm","treeStreet","treeCompact","lamp","signal"],Ed=new Map;function ps(s,e){const t=_y[s];let n=Ed.get(t.url);n||(n=new fa().load(`${t.url}?v=my99elic`),n.colorSpace=At,n.anisotropy=4,Ed.set(t.url,n));const i=t.height*t.aspect,r=new Rt(i,t.height,1,8);r.translate(0,t.height/2,0);const a=new I(r,new ct({map:n,transparent:!0,alphaTest:.35,side:Ut}));return a.rotation.y=e<0?.55:-.55,a.userData.noShadow=!0,xy.includes(s)&&(a.userData.billboard=!0),a}function Rd(s,e){const t=new ve,n=-e,i=h=>n*(h/2+.03),r=n*Math.PI/2,a=(h,u,d,f)=>(h.position.set(u,d,f),t.add(h),h),o=h=>(h.rotation.y=r,h);let c,l=12;switch(s){case"casino":{a(cn("casino",e<0?.5:-.5)??ps("casino",e),-n*3,0,0);const h=o(Kt("CASINO","#1a0b33","#ff6ad5",7,1.8,{glow:"#ff2bd6",sub:"WIN BIG!* (*you won’t)"}));a(h,n*4,15.2,0),c=u=>h.visible=Math.floor(u*4)%5!==0,l=18;break}case"lottery":{a(gn(2.6,2.6,3,Xt(14826556)),0,1.3,0),a(gn(3.2,.3,3.6,Xt(16173388)),0,2.75,0),a(o(Kt("LOTTERY","#f6c94c","#b8152c",3.2,1.1,{sub:"₹1 CRORE TODAY!!"})),i(2.6)*1.15,3.6,0),l=5;break}case"mall":{a(ps("mall",e),-n*3,0,0),a(o(Kt("MEGA SALE MALL","#e23c3c","#ffffff",9,1.5,{glow:"#ffffff",sub:"BUY NOW, PAY LATER"})),n*4,18,0),l=22;break}case"bank":{a(cn("bank",e<0?.5:-.5)??ps("bank",e),-n*3,0,0),a(o(Kt("BANK","#154b53","#fff4dc",6,1.5,{sub:"SAFE · INSURED · INTEREST"})),n*4,18.2,0),l=20;break}case"atm":{a(gn(2.2,3,2.4,Xt(3108822)),0,1.5,0),a(o(Kt("ATM","#ffffff","#2f6fd6",2,.8)),i(2.2)*1.05,2.5,0),l=4;break}case"loans":{a(gn(6,6,8,Xt(7035727)),0,6/2,0),a(o(Kt("EASY LOANS 0%*","#ffe600","#b8152c",6.5,1.8,{sub:"*T&C: you pay 3x"})),i(6)*1.03,4.4,0),a(o(Kt("🦈","rgba(0,0,0,0)","#fff",1.8,1.8)),i(6)*1.04,1.8,2.2),l=8;break}case"exchange":{a(ps("exchange",e),-n*3,0,0),a(o(Kt("STOCK EXCHANGE","#0f2740","#ffffff",9,1.6,{sub:"OWN A SLICE OF REAL COMPANIES"})),n*4,6,0),l=18;break}case"etf":{a(gn(8,7,12,Xt(2274675)),0,7/2,0),a(gn(8+1.4,.35,12,Xt(16777215)),n*.6,3.2,0),a(o(Kt("INDEX FUND MART","#ffffff","#148a55",7.5,1.6,{sub:"THE WHOLE MARKET IN ONE BASKET 🧺"})),i(8)*1.03,5.4,0),l=12;break}case"gold":{a(gn(7,6,9,Xt(8003389)),0,6/2,0),a(o(Kt("GOLD & JEWELLERS","#f6c94c","#7a1f3d",7,1.4,{glow:"#fff3b0"})),i(7)*1.03,4.6,0);for(let f=0;f<3;f++)a(gn(1.2,.5,.7,Xt(16762941,{metalness:.3,roughness:.3,emissive:7031296}),.08),i(7)*1.15,.35+f*.5,-1+f*.3);l=9;break}case"sipTower":{a(gn(9,30,10,Xt(15984336)),0,30/2,0);for(let f=0;f<6;f++)a(o(new I(new Rt(1.1,3+f*f*.7),new ct({color:[2274675,3003583,2274675,1357990,2274675,1483594][f]}))),i(9)*1.02,2+(3+f*f*.7)/2,-3.5+f*1.4);a(o(Kt("SIP TOWER","#14b8a6","#ffffff",7,1.6,{sub:"A LITTLE EVERY MONTH"})),i(9)*1.02,24,0),l=10;break}case"crypto":{const h=new I(new Ct(.25,.3,9,10),Xt(4475477));a(h,0,4.5,0);const u=o(Kt("CRYPTO 100X 🚀","#111827","#22d3ee",9,3.2,{glow:"#22d3ee",sub:"GUARANTEED*  *not guaranteed"}));a(u,n*.4,9.8,0),c=d=>u.visible=Math.floor(d*3)%4!==0,l=6;break}case"busStop":{a(gn(1.2,2.6,5,Xt(3108822,{transparent:!0,opacity:.85})),e*.3,1.3,0),a(gn(2.2,.15,5.6,Xt(16173388)),0,2.7,0),l=16;break}case"cafe":{a(gn(7,5,10,Xt(16237983)),0,5/2,0),a(o(Kt("DARSHINI CAFÉ","#0f5f4a","#fff4dc",7,1.3,{sub:"FILTER COFFEE ₹20"})),i(7)*1.03,4,0);for(let f=0;f<3;f++){const g=-3+f*3;a(new I(new Ct(.55,.55,.08,14),Xt(10185279)),n*(7/2+1.6),1,g),a(new I(new Ct(.07,.07,1,6),Xt(2829107)),n*(7/2+1.6),.5,g);for(const b of[-.8,.8])a(gn(.5,.5,.5,Xt(2040616),.08),n*(7/2+1.6),.3,g+b);a(new I(new Ct(.1,.08,.2,8),Xt(16777215)),n*(7/2+1.6),1.13,g)}l=10;break}}return{group:t,length:l,animate:c}}function Cd(s,e,t=s+1){const n=So[s],i=new ve;for(const a of[-1,1]){const o=gn(.7,8,.7,Xt(1395539),.15);o.position.set(a*(e+1)/2,4,0),i.add(o)}const r=Kt(`${n.emoji} ${n.name}`,"#154b53",n.color,e+1.6,1.9,{sub:`LEVEL ${t} · YOUR FINANCIAL JOURNEY`});return r.position.y=7.6,i.add(r),i}const yy=[{id:"city",label:"City",emoji:"🏙️"},{id:"forest",label:"Forest",emoji:"🌲"},{id:"desert",label:"Desert",emoji:"🏜️"}];function My(){const s=t=>t==="city"||t==="forest"||t==="desert",e=typeof location<"u"?new URLSearchParams(location.search).get("world"):null;if(s(e))return e;try{const t=localStorage.getItem("btm-world");if(s(t))return t}catch{}return"city"}const at=My();function wy(s){try{localStorage.setItem("btm-world",s),sessionStorage.setItem("btm-skip-story","1")}catch{}const e=new URL(location.href);e.searchParams.delete("world"),location.href=e.toString()}const Sy={city:{skyTop:"#5b3f8c",skyMid:"#f08a7e",skyLow:"#ffd39a",fog:16168079,fogNear:55,fogFar:190,hemiSky:16773342,hemiGround:9071218,hemi:1.6,sun:16761994,sunI:2.6,fill:16767426,ground:11125884,deep:[.56,.47,.62],warm:[1.06,1,.9],cool:[.95,.9,1.07],haze:0,exposure:1.08,cloud:"rgba(255,236,222,0.95)"},forest:{skyTop:"#2f6f86",skyMid:"#9fd1b8",skyLow:"#ffe1a0",fog:10274729,fogNear:30,fogFar:150,hemiSky:15333340,hemiGround:4086330,hemi:1.45,sun:16765066,sunI:2.9,fill:14086352,ground:6262602,deep:[.33,.5,.46],warm:[1.05,1.02,.88],cool:[.9,1,1.02],haze:0,exposure:1.04,cloud:"rgba(240,250,235,0.9)"},desert:{skyTop:"#2c5e9e",skyMid:"#c9d9e0",skyLow:"#ffd9a6",fog:15518616,fogNear:45,fogFar:210,hemiSky:16774108,hemiGround:11827786,hemi:1.55,sun:16763274,sunI:3.1,fill:16769216,ground:14857338,deep:[.62,.38,.26],warm:[1.07,1,.88],cool:[.97,.93,1.02],haze:.6,exposure:1.06,cloud:"rgba(255,244,228,0.75)"}},It=Sy[at],Ul={city:null,forest:[{name:"SEEDLING TRAIL",emoji:"🌱",color:"#a7f3d0"},{name:"TALLWOOD GROVE",emoji:"🌲",color:"#f6c94c"},{name:"CANOPY HEIGHTS",emoji:"🍃",color:"#9fe0ff"}],desert:[{name:"DRY DUNES",emoji:"🏜️",color:"#f6c94c"},{name:"MIRAGE FLATS",emoji:"🌵",color:"#ffb48a"},{name:"WORM SEA",emoji:"🪱",color:"#ffd9a6"}]},bp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Sr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ty=new Do(-1,1,1,-1,0,1);class Ay extends bt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}}const Ey=new Ay;class Eh{constructor(e){this._mesh=new I(Ey,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ty)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class lo extends Sr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dr.clone(e.uniforms),this.material=new Ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Eh(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Pd extends Sr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Ry extends Sr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Cy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new te);this._width=n.width,this._height=n.height,t=new kn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ai}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lo(bp),this.copyPass.material.blending=Ci,this.clock=new Jx}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Pd!==void 0&&(a instanceof Pd?n=!0:a instanceof Ry&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Py={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ly extends Sr{constructor(){super();const e=Py;this.uniforms=dr.clone(e.uniforms),this.material=new Nx({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Eh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ql?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_f&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Iy extends Sr{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new le}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const Dy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class gr extends Sr{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new te(e.x,e.y):new te(256,256),this.clearColor=new le(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new kn(r,a,{type:ai}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new kn(r,a,{type:ai});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new kn(r,a,{type:ai});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Dy;this.highPassUniforms=dr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ft({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new te(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=bp;this.copyUniforms=dr.clone(h.uniforms),this.blendMaterial=new Ft({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Pi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new le,this.oldClearAlpha=1,this.basic=new ct,this.fsQuad=new Eh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new te(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=gr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=gr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Ft({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new te(.5,.5)},direction:{value:new te(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}gr.BlurDirectionX=new te(1,0);gr.BlurDirectionY=new te(0,1);const Ny=new URLSearchParams(location.search).has("kip3d");class ky{root=new ve;ready=!1;body=new ve;mixer;acts=new Map;mats=[];hitT=0;constructor(e){this.root.add(this.body),new Ah().load("models/kip3d.glb?v=my99elic",t=>{const n=t.scene,i=new Pt().setFromObject(n),r=e/(i.max.y-i.min.y);n.scale.setScalar(r),n.position.y=-i.min.y*r,n.rotation.y=Math.PI,n.traverse(a=>{const o=a;if(!o.isMesh)return;o.castShadow=!0,o.frustumCulled=!1;const c=o.material;c.roughness=.75,c.metalness=0,c.userData.curved=!0,this.mats.push(c)}),this.body.add(n),this.mixer=new h1(n);for(const a of t.animations){for(const c of a.tracks)if(c.name.endsWith("Hips.position")){const l=c.values;for(let h=0;h<l.length;h+=3)l[h]=l[0],l[h+2]=l[2]}const o=this.mixer.clipAction(a);o.enabled=!0,o.setEffectiveWeight(0),o.play(),this.acts.set(a.name,o)}this.ready=!0})}w={run:1,runFast:0,jump:0,hit:0,idle:0,cheer:0};update(e,t){if(!this.mixer)return;t.hit&&(this.hitT=.55),this.hitT=Math.max(0,this.hitT-e);const n=hr.smoothstep(t.speed,24,34),i={run:0,runFast:0,jump:0,hit:0,idle:0,cheer:0};t.idle?i.idle=1:t.air>=0?i.jump=1:this.hitT>0?i.hit=1:(i.run=1-n,i.runFast=n);const r=1-Math.exp(-e*14);for(const[l,h]of this.acts)this.w[l]+=(i[l]-this.w[l])*r,h.setEffectiveWeight(this.w[l]);const a=t.speed/16;this.acts.get("run")?.setEffectiveTimeScale(1.25*Math.pow(a,.6)),this.acts.get("runFast")?.setEffectiveTimeScale(1*Math.pow(a/2,.6));const o=this.acts.get("hit");o&&(o.time=(.55-this.hitT)*1.6,o.setEffectiveTimeScale(0));const c=this.acts.get("jump");c&&(c.setEffectiveTimeScale(0),t.air>=0&&(c.time=c.getClip().duration*(.3+t.air*.42))),this.mixer.update(e);for(const l of this.mats)l.emissive.setHex(t.flash?6689041:0)}pose(e,t,n){this.body.rotation.z=e*.5,this.body.scale.set(t,n,t)}}function Bt(s){s.updateMatrixWorld(!0);const e=new Ie().copy(s.matrixWorld).invert(),t=new Map;s.traverse(r=>{const a=r;if(!a.isMesh||a.userData.keep||Array.isArray(a.material)||a.isSkinnedMesh||a.isInstancedMesh||!a.visible||a.geometry.morphAttributes&&Object.keys(a.geometry.morphAttributes).length)return;const o=Object.keys(a.geometry.attributes).filter(h=>["position","normal","uv","color"].includes(h)).sort().join(","),c=`${a.material.uuid}|${o}`,l=t.get(c)??{mat:a.material,meshes:[]};l.meshes.push(a),t.set(c,l)});const n=new Ie;for(const{mat:r,meshes:a}of t.values()){if(a.length<2)continue;const o=a.map(h=>{const u=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();for(const d of Object.keys(u.attributes))["position","normal","uv","color"].includes(d)||u.deleteAttribute(d);return u.clearGroups(),u.applyMatrix4(n.multiplyMatrices(e,h.matrixWorld)),u}),c=dp(o,!1);for(const h of o)h.dispose();if(!c)continue;const l=new I(c,r);l.castShadow=a.some(h=>h.castShadow),l.receiveShadow=!0,l.renderOrder=a[0].renderOrder;for(const h of a)h.removeFromParent();s.add(l)}const i=[];s.traverse(r=>{r!==s&&r.type==="Group"&&r.children.length===0&&i.push(r)});for(const r of i)r.removeFromParent();return s}class Uy extends Kf{constructor(){super();const e=new ze;e.deleteAttribute("uv");const t=new Ae({side:en}),n=new Ae,i=new Mh(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new I(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new I(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new I(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new I(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new I(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new I(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new I(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new I(e,Ws(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new I(e,Ws(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new I(e,Ws(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const b=new I(e,Ws(43));b.position.set(-.462,8.89,14.52),b.scale.set(4.38,5.441,.088),this.add(b);const m=new I(e,Ws(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new I(e,Ws(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ws(s){const e=new ct;return e.color.setScalar(s),e}class Ho extends I{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new rn;const n=this,i=t.color!==void 0?new le(t.color):new le(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||Ho.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new ji,u=new S,d=new S,f=new S,g=new Ie,b=new S(0,0,-1),m=new st,p=new S,_=new S,x=new st,v=new Ie,T=this.camera,E=new kn(r,a,{samples:l,type:ai}),y=new Ft({name:c.name!==void 0?c.name:"unspecified",uniforms:dr.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});y.uniforms.tDiffuse.value=E.texture,y.uniforms.color.value=i,y.uniforms.textureMatrix.value=v,this.material=y,this.onBeforeRender=function(R,w,M){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0)return;p.reflect(u).negate(),p.add(d),g.extractRotation(M.matrixWorld),b.set(0,0,-1),b.applyMatrix4(g),b.add(f),_.subVectors(d,b),_.reflect(u).negate(),_.add(d),T.position.copy(p),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(u),T.lookAt(_),T.far=M.far,T.updateMatrixWorld(),T.projectionMatrix.copy(M.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(T.projectionMatrix),v.multiply(T.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const L=T.projectionMatrix;x.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],x.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],x.z=-1,x.w=(1+L.elements[10])/L.elements[14],m.multiplyScalar(2/m.dot(x)),L.elements[2]=m.x,L.elements[6]=m.y,L.elements[10]=m.z+1-o,L.elements[14]=m.w,n.visible=!1;const H=R.getRenderTarget(),z=R.xr.enabled,W=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(E),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(w,T),R.xr.enabled=z,R.shadowMap.autoUpdate=W,R.setRenderTarget(H);const Q=M.viewport;Q!==void 0&&R.state.viewport(Q),n.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}}Ho.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const O=(s,e)=>s+Math.random()*(e-s),Ne=s=>s[Math.random()*s.length|0],yt=Math.PI*2,Ld=new Map;function F(s,e=.85,t){const n=`${s}|${e}|${t?.emissive??""}|${t?.intensity??""}`;let i=Ld.get(n);return i||(i=new Ae({color:s,roughness:e}),i.name="clay_palette",t&&(i.emissive.setHex(t.emissive),i.emissiveIntensity=t.intensity??1),Ld.set(n,i)),i}const Fy={};function vp(s){const e=Fy[s]??=[];if(e.length<4){const t=e.length*1.7+.3,n=fp(new Qi(1,s).deleteAttribute("normal").deleteAttribute("uv")),i=n.attributes.position;for(let r=0;r<i.count;r++){const a=i.getX(r),o=i.getY(r),c=i.getZ(r),l=1+.09*Math.sin(a*4.1+t)*Math.cos(c*3.3-t)+.06*Math.sin(o*5.7+t*2);i.setXYZ(r,a*l,o*l,c*l)}return n.computeVertexNormals(),e.push(n),n}return Ne(e)}function ae(s,e,t=2,n=1){const i=new I(vp(t),e);return i.scale.set(s,s*n,s),i.rotation.y=O(0,yt),i}function xt(s,e,t,n,i=.12){return new I(new ln(s,e,t,2,Math.min(i,s/2.2,e/2.2,t/2.2)),n)}function Qt(s,e,t,n,i=10){return new I(new Ct(s,e,t,i),n)}function lt(s,e,t,n,i,r=8){const a=new S().subVectors(e,s),o=new I(new Ct(n,t,a.length(),r),i);return o.position.copy(s).addScaledVector(a,.5),o.quaternion.setFromUnitVectors(new S(0,1,0),a.normalize()),o}function ci(s,e){const t=new Ct(s*.62,s,e,14,8),n=t.attributes.position;for(let i=0;i<n.count;i++){const r=n.getX(i),a=n.getY(i),o=n.getZ(i),c=Math.atan2(o,r)+a*.05,l=1+.07*Math.sin(c*7)+.04*Math.sin(c*13+a);n.setXYZ(i,r*l,a,o*l)}return t.computeVertexNormals(),t}function Go(s,e,t,n,i,r=""){const o=Math.round(1024*i/n),c=document.createElement("canvas");c.width=1024,c.height=o;const l=c.getContext("2d");l.fillStyle=e,l.beginPath(),l.roundRect(4,4,1016,o-8,o*.2),l.fill(),l.strokeStyle="rgba(0,0,0,0.18)",l.lineWidth=3;for(let d=o*.33;d<o;d+=o*.33)l.beginPath(),l.moveTo(12,d),l.lineTo(1012,d),l.stroke();l.fillStyle=t,l.textAlign="center",l.textBaseline="middle",l.font=`800 ${Math.round(o*(r?.42:.56))}px "Baloo 2", sans-serif`,l.fillText(s,1024/2,o*(r?.4:.52),984),r&&(l.font=`400 ${Math.round(o*.17)}px Bungee, sans-serif`,l.fillText(r,1024/2,o*.78,984));const h=new ph(c);h.colorSpace=At,h.anisotropy=4;const u=new I(new Rt(n,i),new Ae({map:h,roughness:.8}));return u.userData.keep=!0,u}const Rh=[7031346,6045744,8017464,5192236],vs=[3107642,4030271,5215046,2776645,4164178],Oy=[14256683,12867374,14725690],br=[6262586,7775818,5144378],vr=[15251065,14460266,15778954,14921072],Zn=[13003581,14256722,12081715,14721130],Ch=15721160;function By(s,e,t){if(s==="forest"){e.fillStyle="#8a6a4a",e.fillRect(0,0,512,512);for(let a=0;a<7e3;a++)e.fillStyle=Math.random()<.5?"rgba(60,40,25,0.14)":"rgba(190,160,120,0.12)",e.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*3,1+Math.random()*3);for(let a=0;a<160;a++)e.fillStyle=Ne(["#c98b3a","#a35a2a","#6f8f3a","#d8a64a","#7a4a2a"]),e.save(),e.translate(Math.random()*512,Math.random()*512),e.rotate(Math.random()*yt),e.beginPath(),e.ellipse(0,0,5+Math.random()*4,2.5+Math.random()*2,0,0,yt),e.fill(),e.restore();const r=512/t;e.fillStyle="rgba(70,45,25,0.12)";for(let a=-1;a<=1;a++)e.fillRect(512/2+a*r-26,0,52,512);e.fillStyle="rgba(235,225,200,0.85)";for(const a of[512/2-r/2,512/2+r/2])for(let o=0;o<512;o+=128)for(let c=0;c<6;c++)e.beginPath(),e.ellipse(a+(Math.random()-.5)*6,o+24+c*12,5,4,0,0,yt),e.fill();return}e.fillStyle="#e3b77f",e.fillRect(0,0,512,512);for(let r=0;r<512;r+=8){e.strokeStyle=r%16?"rgba(255,236,200,0.35)":"rgba(170,110,60,0.16)",e.lineWidth=3,e.beginPath();for(let a=0;a<=512;a+=16)e.lineTo(a,r+Math.sin(a*.04+r*.3)*3);e.stroke()}for(let r=0;r<5e3;r++)e.fillStyle=Math.random()<.5?"rgba(160,100,55,0.12)":"rgba(255,240,210,0.14)",e.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2,1+Math.random()*2);const i=512/t;e.fillStyle="rgba(120,70,40,0.55)";for(const r of[512/2-i/2,512/2+i/2])for(let a=0;a<512;a+=128)for(let o=0;o<6;o++)e.beginPath(),e.ellipse(r+(Math.random()-.5)*6,a+24+o*12,4.5,3.5,Math.random(),0,yt),e.fill()}function zy(s,e){if(s==="forest"){e.fillStyle="#5f7f3e",e.fillRect(0,0,128,128);for(let n=0;n<60;n++)e.fillStyle=Ne(["rgba(40,70,30,0.35)","rgba(140,170,80,0.3)","rgba(110,80,50,0.3)"]),e.beginPath(),e.arc(Math.random()*128,Math.random()*128,2+Math.random()*7,0,yt),e.fill();return}e.fillStyle="#d6a466",e.fillRect(0,0,128,128),e.strokeStyle="rgba(130,80,40,0.45)",e.lineWidth=1.5;for(let n=0;n<14;n++){let i=Math.random()*128,r=Math.random()*128;e.beginPath(),e.moveTo(i,r);for(let a=0;a<4;a++)i+=(Math.random()-.5)*40,r+=(Math.random()-.5)*40,e.lineTo(i,r);e.stroke()}}function Hy(s,e){if(e.fillStyle=s==="forest"?"#8f9a86":"#c98a55",e.fillRect(0,0,64,128),e.fillStyle=s==="forest"?"#6f7d64":"#a9693c",e.fillRect(0,60,64,6),e.fillRect(0,124,64,4),s==="forest"){e.fillStyle="rgba(95,143,58,0.7)";for(let t=0;t<10;t++)e.beginPath(),e.arc(Math.random()*64,Math.random()*128,3+Math.random()*6,0,yt),e.fill()}}function Gy(s,e){if(s==="forest"){for(const[r,a,o]of[["rgba(70,110,120,0.45)",120,70],["rgba(40,80,70,0.6)",170,50]]){e.fillStyle=r,e.beginPath(),e.moveTo(0,256);for(let c=0;c<=2048;c+=8){const l=a-Math.sin(c*.004)*o*.5-Math.sin(c*.011+1)*o*.3,h=c/8%3===0?-O(6,22):0;e.lineTo(c,l+h)}e.lineTo(2048,256),e.fill()}return}e.fillStyle="rgba(190,120,90,0.45)";let i=0;for(;i<2048;){const r=O(80,220),a=O(40,110);Math.random()<.35&&e.fillRect(i,256-a,r,a),i+=r+O(60,260)}e.fillStyle="rgba(220,150,100,0.5)",e.beginPath(),e.moveTo(0,256);for(let r=0;r<=2048;r+=8)e.lineTo(r,200-Math.sin(r*.006)*26-Math.sin(r*.017+2)*12);e.lineTo(2048,256),e.fill()}function Id(s,e,t=!1){const n=new ve,i=t?O(14,22):O(16,25),r=t?O(.8,1.3):O(1,1.7),a=F(Ne(Rh),.95),o=new I(ci(r,i),a);o.position.y=i/2,n.add(o);for(let h=0;h<5;h++){const u=h/5*yt+O(-.3,.3),d=ae(r*.85,a,2);d.scale.set(r*1.5,r*.9,r*.55),d.rotation.set(0,-u,0),d.position.set(Math.cos(u)*r*.95,.35,Math.sin(u)*r*.95),n.add(d)}const c=Math.random()<.12,l=()=>F(c&&Math.random()<.7?Ne(Oy):Ne(vs),.9);for(let h=0;h<(t?5:7);h++){const u=ae(O(3,5.2),l(),t?1:2,.78);u.position.set(O(-3,3),i+O(-2.5,1.2),O(-3,3)),n.add(u)}for(let h=0;h<2;h++){const u=O(0,yt),d=i*O(.55,.78),f=O(4,6.5),g=new S(Math.cos(u)*f,d+O(1,2.5),Math.sin(u)*f);n.add(lt(new S(0,d,0),g,r*.35,r*.18,a));const b=ae(O(2.2,3.2),l(),t?1:2,.75);b.position.copy(g).add(new S(0,.8,0)),n.add(b)}if(!t&&Math.random()<.55){const h=O(8.5,11),u=O(7,11),d=new S(-s*u*.5,h+1.2,O(-1,1)),f=new S(-s*u,h+.4,O(-1.5,1.5));n.add(lt(new S(0,h-1.5,0),d,r*.42,r*.28,a)),n.add(lt(d,f,r*.28,r*.14,a));for(const b of[.5,.8,1]){const m=ae(O(1.8,2.8),l(),2,.6);m.position.lerpVectors(new S(0,h,0),f,b).add(new S(0,.9,0)),n.add(m)}const g=F(4880954,.9);for(let b=0;b<4;b++){const m=new S().lerpVectors(d,f,O(0,1)),p=O(2,4.5);n.add(lt(m,m.clone().add(new S(O(-.2,.2),-p,0)),.06,.04,g,5));const _=ae(.22,F(Ne([7319114,15972040]),.9),1);_.position.copy(m).y-=p,n.add(_)}}for(let h=0;h<3;h++){const u=ae(O(.5,.9),F(Ne(br),.95),1,.5);u.position.set(O(-r,r)*1.6,.1,O(-r,r)*1.6),n.add(u)}return n.position.x=t?s*(e/2+27.5+r+O(0,8)):s*(e/2+5+r+O(.5,6)),n.userData.side=s,Bt(n)}function Dd(s,e,t){const n=new ve;if(t){for(let a=0;a<9;a++){const o=O(.9,1.8),c=Qt(.015,.045,o,F(Ne([7311162,9083466,5929524]),.9),5);if(c.position.set(O(-.5,.5),o/2,O(-1,1)),c.rotation.z=O(-.15,.15),n.add(c),Math.random()<.4){const l=Qt(.06,.06,.28,F(7031346,.9),6);l.position.set(c.position.x,o,c.position.z),n.add(l)}}const r=ae(O(.5,.9),F(Ne([9411206,8358518]),.9),2,.55);return r.position.set(O(-.3,.3),0,O(-1,1)),n.add(r),n.position.set(s*(e/2+4.6),.25,0),Bt(n)}const i=Ne(["fern","fern","mushrooms","stump","rock","lantern"]);if(i==="fern"){const r=F(Ne([4164165,5216842,5940818]),.9);for(let a=0;a<9;a++){const o=a/9*yt,c=ae(.5,r,1);c.scale.set(.18,.08,.95),c.position.set(Math.cos(o)*.55,.35,Math.sin(o)*.55),c.rotation.set(.5*Math.sin(o),-o+Math.PI/2,.5*Math.cos(o)),n.add(c)}}else if(i==="mushrooms")for(let r=0;r<5;r++){const a=O(.2,.55),o=O(.16,.34),c=Qt(o*.35,o*.45,a,F(16050904,.8),8),l=O(-.6,.6),h=O(-.6,.6);c.position.set(l,a/2,h),n.add(c);const u=new I(new Jt(o,14,8,0,yt,0,Math.PI/2),F(Ne([14238778,15231546,13213786]),.6));u.position.set(l,a,h),n.add(u);for(let d=0;d<3;d++){const f=ae(o*.18,F(16774364,.7),1,.5),g=O(0,yt);f.position.set(l+Math.cos(g)*o*.55,a+o*.75,h+Math.sin(g)*o*.55),n.add(f)}}else if(i==="stump"){const r=O(.45,.75),a=new I(ci(r,.9),F(Ne(Rh),.95));a.position.y=.45,n.add(a);const o=Qt(r*.6,r*.6,.04,F(14202250,.8),14);o.position.y=.91,n.add(o);const c=ae(.3,F(Ne(br),.95),1,.5);c.position.set(r*.4,.9,0),n.add(c)}else if(i==="rock"){const r=ae(O(.6,1.1),F(Ne([9411206,10130568,8358518]),.9),2,.6);n.add(r);const a=ae(.45,F(Ne(br),.95),1,.4);a.position.y=.5,n.add(a)}else{const r=Qt(.07,.09,2.4,F(6045744,.9),7);r.position.y=1.2,n.add(r);const a=xt(.6,.08,.08,F(6045744,.9));a.position.set(-s*.25,2.35,0),n.add(a);const o=ae(.18,F(16766346,.4,{emissive:16757322,intensity:1.6}),2,1.25);o.position.set(-s*.5,2.1,0),n.add(o)}return n.position.set(s*(e/2+O(1.3,3.4)),.25,0),Bt(n)}function kc(s,e){const t=new ve;if(Math.random()<.6){const n=F(11565642,.85),i=F(15852232,.85),r=F(3811872,.7),a=ae(.55,n,2);a.scale.set(.42,.45,.8),a.position.y=1.05,t.add(a);const c=Math.random()<.5?new S(0,.55,-1.05):new S(0,1.75,-.75);t.add(lt(new S(0,1.2,-.5),c,.14,.11,n));const l=ae(.2,n,2);l.scale.set(.17,.18,.28),l.position.copy(c).add(new S(0,.05,-.15)),t.add(l);const h=ae(.05,r,1);h.position.copy(l.position).add(new S(0,0,-.26)),t.add(h);for(const d of[-1,1]){const f=ae(.12,n,1);if(f.scale.set(.05,.13,.08),f.position.copy(l.position).add(new S(d*.15,.17,.05)),t.add(f),Math.random()<.5){const g=l.position.clone().add(new S(d*.07,.15,.05)),b=g.clone().add(new S(d*.2,.42,.05));t.add(lt(g,b,.03,.02,i,5)),t.add(lt(b.clone().lerp(g,.4),b.clone().add(new S(d*.1,.05,-.12)),.02,.015,i,5))}}for(const[d,f]of[[-.18,-.5],[.18,-.5],[-.18,.5],[.18,.5]])t.add(lt(new S(d,.9,f),new S(d,0,f),.06,.04,n,6));const u=ae(.1,i,1);u.position.set(0,1.2,.8),t.add(u);for(let d=0;d<4;d++){const f=ae(.07,i,1,.4);f.position.set(O(-.25,.25),1.42,O(-.4,.5)),t.add(f)}t.rotation.y=s<0?O(.3,1.2):O(-1.2,-.3)}else{const n=F(Ne([13218970,10127994,15261908]),.9),i=ae(.3,n,2);i.scale.set(.24,.24,.32),i.position.y=.25,t.add(i);const r=ae(.15,n,2);r.position.set(0,.45,-.22),t.add(r);for(const o of[-1,1]){const c=ae(.1,n,1);c.scale.set(.04,.2,.06),c.position.set(o*.06,.68,-.18),c.rotation.z=o*.2,t.add(c)}const a=ae(.07,F(16777215,.9),1);a.position.set(0,.3,.3),t.add(a),t.rotation.y=O(-1,1)}return t.position.set(s*(e/2+O(2.4,3.8)),.25,0),Bt(t)}function Vy(s){const e=new ve,t=F(Ne(Rh),.95),n=new S(-13.399999999999999,7.4,0),i=new S(0,9.4,O(-1,1)),r=new S(s/2+6,8.2,0);e.add(lt(n,i,.7,.45,t)),e.add(lt(i,r,.45,.22,t));for(let o=0;o<6;o++){const c=o<3?new S().lerpVectors(n,i,(o+1)/3):new S().lerpVectors(i,r,(o-2)/3),l=ae(O(1.6,2.6),F(Ne(vs),.9),2,.6);l.position.copy(c).add(new S(0,.9,0)),e.add(l)}const a=F(4880954,.9);for(let o=0;o<7;o++){const c=new S().lerpVectors(n,r,O(.15,.95));c.y=8.6;const l=O(1.4,3.4);e.add(lt(c,c.clone().add(new S(0,-l,0)),.05,.035,a,5));const h=ae(.2,F(Ne([15972040,16769162,16777215]),.8),1);h.position.copy(c).y-=l,e.add(h)}return Bt(e)}function Nd(s){const e=new ve,t=s/2+6.5,n=F(6045744,.95);for(const o of[-1,1]){const c=new I(ci(1.3,16),n);c.position.set(o*t,8,0),e.add(c);const l=Qt(2.2,2.2,.3,F(9068608,.9),16);l.position.set(o*t,7.6,0),e.add(l);for(let h=0;h<4;h++){const u=ae(O(3,4.5),F(Ne(vs),.9),2,.75);u.position.set(o*t+O(-2,2),17+O(-1,1.5),O(-2,2)),e.add(u)}}const i=F(11041354,.9),r=F(13218698,.9),a=22;for(let o=0;o<=a;o++){const c=-t+2+(t-2)*2*o/a,l=1.1*(1-(c/(t-2))**2),h=xt(.34,.08,1.6,i,.03);h.position.set(c,7.75-l,0),e.add(h)}for(const o of[-.8,.8])for(let c=0;c<a;c++){const l=-t+2+(t-2)*2*c/a,h=-t+2+(t-2)*2*(c+1)/a,u=8.75-1.1*(1-(l/(t-2))**2),d=8.75-1.1*(1-(h/(t-2))**2);e.add(lt(new S(l,u,o),new S(h,d,o),.04,.04,r,4))}return{obj:Bt(e),len:6,side:3}}function kd(s){const e=new ve,t=s/2+5,n=F(9411206,.9);for(const r of[-1,1]){const a=ae(3.2,n,2,1.6);a.position.set(r*t,2.6,0),e.add(a);const o=ae(1.4,F(Ne(br),.95),1,.5);o.position.set(r*t,7.4,0),e.add(o)}const i=new I(ci(1.25,t*2+6),F(7031346,.95));i.rotation.z=Math.PI/2,i.rotation.y=.12,i.position.y=8.6,e.add(i);for(let r=0;r<6;r++){const a=ae(O(.5,.9),F(Ne(br),.95),1,.5);if(a.position.set(O(-t,t),9.7,O(-.6,.6)),e.add(a),r%2){const o=new I(new Jt(.4,10,6,0,yt,0,Math.PI/2),F(15254666,.7));o.scale.y=.35,o.position.set(O(-t,t),8,1.2),e.add(o)}}return{obj:Bt(e),len:6,side:3}}function Ud(s,e){const t=new ve,n=e/2+2.4,i=new Ct(n,n,8.05,30,1,!0);i.rotateX(Math.PI/2);const r=new I(i,F(7031346,.95)),a=new I(i,new Ae({color:12159578,roughness:.95,side:en}));a.userData.keep=!0;for(const c of[r,a])c.position.y=n*.55;t.add(r,a);const o=F(10482384,.5,{emissive:4184232,intensity:1.3});for(const c of[-1,1])for(const l of[-2.5,.5,3]){const h=ae(.22,o,1,.7);h.position.set(c*(n-.4),O(.7,2.2),l+O(-.5,.5)),t.add(h)}for(let c=0;c<3;c++){const l=ae(O(.8,1.4),F(Ne(br),.95),1,.5);l.position.set(O(-n*.6,n*.6),n*1.5,O(-3,3)),t.add(l)}if(s){const c=s==="in"?4:-4,l=new I(new Bn(n,.55,10,36),F(13146986,.9));if(l.position.set(0,n*.55,c),t.add(l),s==="in"){const h=Go("🌲 HOLLOW LOG","#5c4030","#ffe08a",6,1.2);h.position.set(0,n*1.45,c+.7),t.add(h)}}return Bt(t)}function Wy(s){const e=new ve,t=F(7031346,.95);for(const[i,r]of[[0,9],[-11,-20]]){const a=new I(ci(s/2+.6,Math.abs(r-i)),t);a.rotation.x=Math.PI/2,a.position.set(0,-4.999999999999999*1.13,(i+r)/2),e.add(a);for(let o=0;o<7;o++){const c=new I(new vn(O(.3,.7),O(1,2.4),5),F(13146986,.9)),l=O(0,Math.PI);c.position.set(Math.cos(l)*(s/2),-Math.sin(l)*O(.5,3),i+(i===0?-.6:.6)),c.rotation.x=i===0?-Math.PI/2:Math.PI/2,e.add(c)}}for(const i of[-1,1]){const r=new I(ci(2.2,46),t);r.position.set(i*(s/2+5),-8,-5.5),e.add(r);for(let a=0;a<3;a++){const o=ae(O(4,6),F(Ne(vs),.9),2,.7);o.position.set(i*(s/2+5+O(-2,2)),14+O(0,3),-5.5+O(-3,3)),e.add(o)}}for(let i=0;i<14;i++){const r=ae(O(3,5),F(Ne(vs),.9),1,.7);r.position.set(O(-17,17),-20+O(-2,1),O(-13,2)),e.add(r)}const n=new I(new Rt(6,40),new ct({color:9429224}));return n.rotation.x=-Math.PI/2,n.rotation.z=.5,n.position.set(2,-23,-5),n.userData.keep=!0,n.userData.noShadow=!0,e.add(n),Bt(e)}function jy(s,e){const t=Math.random(),n=new ve;if(t<.5){const i=O(7,14);for(let a=0;a<3;a++){const o=ae(i*O(.6,1),F(Ne(vr),.95),2,O(.28,.42));o.position.set(s*O(0,i*.6),0,O(-4,4)),n.add(o)}const r=ae(i*.5,F(15978392,.95),2,.55);r.position.set(s*i*.3,i*.2,0),n.add(r),n.position.x=s*(e/2+7+i*.7+O(0,6))}else if(t<.75){let i=0,r=O(6,10);const a=O(5,9);for(let o=0;o<O(3,6);o++){const c=O(1.8,3.6),l=xt(r,c,a,F(Zn[o%Zn.length],.95),.6);l.position.set(O(-.4,.4),i+c/2,O(-.4,.4)),n.add(l),i+=c*.96,r*=O(.86,.98)}for(let o=0;o<5;o++){const c=ae(O(.6,1.4),F(Ne(Zn),.95),1,.6);c.position.set(O(-r*.7,r*.7),.2,O(-a*.7,a*.7)),n.add(c)}n.position.x=s*(e/2+9+r/2+O(0,10))}else if(t<.87){const i=F(Ch,.8);for(let a=0;a<6;a++){const o=new I(new Bn(O(3,4.2)*(1-a*.06),.28,8,20,Math.PI),i);o.rotation.y=Math.PI/2,o.position.set(0,0,-6+a*2.2),n.add(o)}for(let a=0;a<9;a++){const o=ae(.55,i,1);o.position.set(0,3.9-a*.05,-7+a*1.6),n.add(o)}const r=ae(5,F(Ne(vr),.95),2,.25);r.position.set(1,-.3,0),n.add(r),n.rotation.y=O(-.3,.3),n.position.x=s*(e/2+10+O(0,8))}else{const i=[F(11039807,.9),F(9067058,.9),F(12749391,.9)];for(let o=0;o<7;o++){const c=O(.8,1.3),l=xt(c,c,c,Ne(i),.08);l.position.set(O(-2,2),c/2+(o>4?1:0),O(-2,2)),l.rotation.y=O(-.4,.4),n.add(l)}for(let o=0;o<3;o++){const c=Qt(.42,.42,1.1,F(Ne([5926778,9067058]),.8),12);c.position.set(O(-2.5,2.5),.55,O(-2.5,2.5)),n.add(c)}const r=xt(6,.1,5,F(Ne([13193018,3112842,15257760]),.9),.04);r.position.set(0,3.2,0),r.rotation.z=s*.12,n.add(r);for(const[o,c]of[[-2.8,-2.3],[2.8,-2.3],[-2.8,2.3],[2.8,2.3]]){const l=Qt(.07,.07,3.2,F(6045744,.9),6);l.position.set(o,1.6,c),n.add(l)}const a=ae(.22,F(16766346,.4,{emissive:16752704,intensity:1.8}),2,1.2);a.position.set(0,2.7,0),n.add(a),n.position.x=s*(e/2+8+O(0,5))}return n.userData.side=s,Bt(n)}function Fd(s,e){const t=new ve,n=Ne(["rocks","shrub","cactus","cactus","skull","crate","flag"]);if(n==="rocks")for(let i=0;i<4;i++){const r=ae(O(.25,.7),F(Ne(Zn),.95),2,.6);r.position.set(O(-.8,.8),0,O(-.8,.8)),t.add(r)}else if(n==="shrub"){const i=F(Ne([10127962,9075274,11049578]),.95);for(let r=0;r<5;r++){const a=ae(O(.25,.45),i,1,.8);a.position.set(O(-.4,.4),.3,O(-.4,.4)),t.add(a)}}else if(n==="cactus"){const i=F(Ne([6261322,7314002,5208642]),.75),r=O(1.6,2.8),a=new I(new ha(.28,r,6,12),i);a.position.y=r/2+.2,t.add(a);for(const o of[-1,1]){if(Math.random()<.3)continue;const c=O(r*.35,r*.65);t.add(lt(new S(0,c,0),new S(o*.6,c,0),.17,.17,i,10));const l=new I(new ha(.17,.7,4,10),i);l.position.set(o*.6,c+.4,0),t.add(l)}if(Math.random()<.5){const o=ae(.14,F(Ne([16027569,16765286]),.7),1);o.position.y=r+.5,t.add(o)}}else if(n==="skull"){const i=F(Ch,.8),r=ae(.45,i,2,.8);r.scale.set(.45,.36,.6),r.position.y=.3,t.add(r);for(const a of[-1,1]){const o=ae(.1,F(3811872,.9),1);o.position.set(a*.16,.4,-.45),t.add(o),t.add(lt(new S(a*.3,.45,-.1),new S(a*.9,.9,-.3),.08,.03,i,6))}}else if(n==="crate"){const i=xt(1.1,1.1,1.1,F(11039807,.9),.08);i.position.y=.35,i.rotation.set(.2,O(0,1),.15),t.add(i);const r=ae(.9,F(Ne(vr),.95),1,.35);t.add(r)}else{const i=Qt(.05,.06,3,F(6045744,.9),6);i.position.y=1.5,t.add(i);const r=xt(.9,.5,.04,F(Ne([13193018,3112842,16173388]),.9),.02);r.position.set(-s*.48,2.7,0),t.add(r)}return t.position.set(s*(e/2+O(1.4,3.6)),.25,0),Bt(t)}function Uc(s,e){const t=new ve,n=Ne(["fox","fox","scorpion","beetle","lizard"]);if(n==="fox"){const i=F(15253642,.85),r=F(16773596,.85),a=F(3811872,.7),o=ae(.4,i,2);o.scale.set(.24,.24,.42),o.position.y=.45,t.add(o);const c=ae(.2,i,2);c.position.set(0,.72,-.4),t.add(c);const l=ae(.1,r,1);l.scale.set(.08,.07,.14),l.position.set(0,.66,-.6),t.add(l);const h=ae(.04,a,1);h.position.set(0,.68,-.73),t.add(h);for(const d of[-1,1]){const f=new I(new vn(.14,.5,8),i);f.position.set(d*.15,1.05,-.36),f.rotation.z=-d*.35,t.add(f)}for(const[d,f]of[[-.1,-.25],[.1,-.25],[-.1,.25],[.1,.25]])t.add(lt(new S(d,.4,f),new S(d,0,f),.045,.035,i,6));const u=ae(.2,i,1);u.scale.set(.12,.12,.32),u.position.set(0,.5,.6),u.rotation.x=-.5,t.add(u),t.rotation.y=O(-1.2,1.2)}else if(n==="scorpion"){const i=F(8014378,.5);for(let o=0;o<4;o++){const c=ae(.22-o*.02,i,1,.55);c.position.set(0,.18,-.15+o*.22),t.add(c)}let r=new S(0,.2,.55);for(let o=0;o<5;o++){const c=o/5*Math.PI*.9,l=new S(0,.2+Math.sin(c)*.7,.55+Math.sin(c*.5)*.3-(o>3?.2:0));t.add(lt(r,l,.07,.06,i,6)),r=l}const a=new I(new vn(.06,.25,6),F(3811872,.4));a.position.copy(r).add(new S(0,-.1,-.12)),a.rotation.x=Math.PI*.8,t.add(a);for(const o of[-1,1]){t.add(lt(new S(o*.15,.2,-.2),new S(o*.35,.2,-.55),.05,.04,i,6));const c=ae(.12,i,1,.6);c.scale.set(.1,.07,.16),c.position.set(o*.38,.2,-.65),t.add(c);for(let l=0;l<3;l++)t.add(lt(new S(o*.15,.18,-.05+l*.22),new S(o*.42,0,.05+l*.22),.025,.02,i,5))}t.rotation.y=O(0,yt)}else if(n==="beetle"){const i=new I(new Jt(.45,18,12,0,yt,0,Math.PI/2),F(2051930,.3));i.scale.set(.8,.7,1),i.position.y=.15,t.add(i);const r=ae(.16,F(1714734,.4),1);r.position.set(0,.2,-.45),t.add(r);for(const a of[-1,1])for(let o=0;o<3;o++)t.add(lt(new S(a*.25,.15,-.2+o*.2),new S(a*.55,0,-.25+o*.25),.03,.02,F(1714734,.5),5));t.rotation.y=O(0,yt)}else{const i=F(13213786,.7),r=ae(.3,i,2);r.scale.set(.15,.1,.4),r.position.y=.12,t.add(r);const a=ae(.12,i,1);a.scale.set(.1,.07,.14),a.position.set(0,.16,-.48),t.add(a),t.add(lt(new S(0,.1,.35),new S(.15,.05,1),.06,.015,i,6));for(const[o,c]of[[-1,-.2],[1,-.2],[-1,.2],[1,.2]])t.add(lt(new S(o*.1,.1,c),new S(o*.25,0,c-.05),.03,.02,i,5));t.rotation.y=O(0,yt)}return t.position.set(s*(e/2+O(1.6,3.6)),.25,0),Bt(t)}function qy(s){const e=new ve,t=s+8,n=F(6045744,.9);for(const a of[-1,1]){const o=Qt(.09,.11,7.4,n,7);o.position.set(a*t/2,3.7,0),e.add(o)}const i=[13193018,3112842,16173388,15257760,9067162],r=14;for(let a=0;a<r;a++){const o=-t/2+(a+.5)*(t/r),c=.9*(1-(2*o/t)**2),l=xt(.5,.75,.03,F(i[a%i.length],.9),.02);l.position.set(o,6.8-c,0),l.rotation.z=O(-.15,.15),e.add(l)}return Bt(e)}function Od(s){const e=new ve,t=s/2+4.5;for(const r of[-1,1]){let a=0;for(let o=0;o<4;o++){const c=O(2,3),l=xt(O(4,5.5),c,O(4,5.5),F(Zn[o%Zn.length],.95),.6);l.position.set(r*t+O(-.4,.4),a+c/2,O(-.3,.3)),e.add(l),a+=c*.95}}const n=new I(new Bn(t,1.6,10,30,Math.PI),F(14256722,.95));n.scale.set(1,.45,1.4),n.position.y=9,e.add(n);const i=ae(2.4,F(13003581,.95),2,.5);return i.position.set(0,9+t*.45,0),e.add(i),{obj:Bt(e),len:6,side:3}}function Bd(s){const e=new ve,t=F(Ch,.8),n=s/2+3.5;for(let i=0;i<5;i++){const r=new I(new Bn(n,.45,10,28,Math.PI),t);r.scale.y=1.15,r.position.set(0,0,-4+i*2),r.rotation.z=O(-.05,.05),e.add(r)}for(let i=0;i<7;i++){const r=ae(.8,t,1);r.position.set(0,n*1.15+.3,-5+i*1.6),e.add(r)}for(const i of[-1,1]){const r=ae(3,F(Ne(vr),.95),2,.35);r.position.set(i*n,0,0),e.add(r)}return{obj:Bt(e),len:6,side:3}}function zd(s,e){const t=new ve,n=e/2+1.3;for(const c of[-1,1]){let l=0;for(let u=0;u<3;u++){const f=xt(2.4,2.2,8.05,F(Zn[(u+(c>0?1:0))%Zn.length],.95),.5);f.position.set(c*(n+1.1+O(-.15,.15)),l+2.2/2,0),t.add(f),l+=2.2}const h=ae(9,F(Ne(vr),.95),2,.6);h.scale.z=4.2,h.position.set(c*(n+9),1,0),t.add(h)}const i=xt(n*2+5,1.6,8.05,F(13003581,.95),.6);i.position.y=7.2,t.add(i);const r=ae(n+4,F(Ne(vr),.95),2,.35);r.scale.z=4.2,r.position.y=8,t.add(r);const a=new I(new Ct(.6,1.6,6.6,12,1,!0),new ct({color:16767392,transparent:!0,opacity:.16,depthWrite:!1,blending:Pi,side:Ut}));a.position.set(O(-1.5,1.5),3.6,O(-2,2)),a.rotation.z=.25,a.userData.keep=!0,a.userData.noShadow=!0,t.add(a);const o=ae(.2,F(16766346,.4,{emissive:16752704,intensity:1.6}),1,1.2);if(o.position.set(-5.6,2.6,0),t.add(o),s){const c=s==="in"?4:-4,l=xt(n*2+6,2,1.6,F(12081715,.95),.6);if(l.position.set(0,7.6,c),t.add(l),s==="in"){const h=Go("🏜️ SANDSTONE CAVE","#8a3f22","#ffe08a",7,1.2);h.position.set(0,7.6,c+.85),t.add(h)}}return Bt(t)}function Xy(s){const e=new ve;for(const[l,h]of[[0,-1],[-11,1]])for(let u=0;u<7;u++){const f=xt(34,3.2,2,F(Zn[u%Zn.length],.95),.5);f.position.set(O(-.3,.3),-3.2/2-u*3.2,l-h*1+h*O(0,.5)*(u%2)),e.add(f)}for(let l=0;l<10;l++){const h=ae(O(1.5,3),F(Ne(Zn),.95),1,.7);h.position.set(O(-16,16),-22,O(-10,-1)),e.add(h)}const t=ae(16,F(14262368,.95),2,.15);t.position.set(0,-23,-5.5),e.add(t),Bt(e);const n=new ve;n.position.set(0,-19,-5.5);const i=new I(new Bn(4.6,1.3,12,36),F(13208154,.8));i.rotation.x=Math.PI/2,n.add(i);const r=new I(new bs(4.2,32),new ct({color:2756362}));r.rotation.x=-Math.PI/2,r.position.y=-.4,r.userData.noShadow=!0,n.add(r);const a=F(16773590,.5);for(let l=0;l<2;l++)for(let h=0;h<18;h++){const u=h/18*yt+l*.17,d=new I(new vn(.28,1.3-l*.3,6),a),f=4-l*1.1;d.position.set(Math.cos(u)*f,.3,Math.sin(u)*f),d.rotation.set(0,0,0),d.lookAt(0,-1,0),d.rotateX(Math.PI/2),n.add(d)}const o=new I(new bs(2.2,24),new ct({color:16742970,transparent:!0,opacity:.7,blending:Pi,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=-.3,o.userData.noShadow=!0,n.add(o),e.add(n),{obj:e,animate:l=>{n.rotation.y=l*.35,n.position.y=-19+Math.sin(l*1.3)*.4,o.material.opacity=.55+Math.sin(l*3)*.25}}}function Yy(s,e){const t=new ve,n=s==="forest"?{taxi:"boar",car:"log",rider:"boar",auto:"stag",bus:"wagon"}[e]??"log":{taxi:"tumbleweed",car:"tortoise",rider:"tumbleweed",auto:"beetle",bus:"caravan"}[e]??"tumbleweed";if(n==="log"){const l=new ve;l.name="roll";const h=new I(ci(.45,2.3),F(8017464,.95));h.rotation.z=Math.PI/2,l.add(h);for(const u of[-1,1]){const d=Qt(.36,.36,.02,F(14202250,.8),14);d.rotation.z=Math.PI/2,d.position.x=u*1.16,l.add(d)}return l.position.y=.45,t.add(l),{obj:t,anim:u=>l.rotation.x=-u*5}}if(n==="boar"){const l=F(5914414,.9),h=ae(.5,l,2);h.scale.set(.42,.45,.75),h.position.y=.7,t.add(h);const u=ae(.3,l,2);u.scale.set(.26,.28,.36),u.position.set(0,.68,-.75),t.add(u);const d=Qt(.11,.13,.15,F(13208186,.8),10);d.rotation.x=Math.PI/2,d.position.set(0,.6,-1.1),t.add(d);for(const b of[-1,1]){const m=new I(new vn(.035,.22,6),F(16774364,.5));m.position.set(b*.12,.58,-1.05),m.rotation.x=-.6,t.add(m)}const f=ae(.3,F(3811872,.9),1);f.scale.set(.12,.2,.6),f.position.set(0,1.08,-.1),t.add(f);const g=[];for(const[b,m]of[[-.2,-.4],[.2,-.4],[-.2,.4],[.2,.4]]){const p=lt(new S(b,.5,m),new S(b,0,m),.07,.05,l,6);g.push(p),t.add(p)}return{obj:t,anim:b=>{t.position.y=Math.abs(Math.sin(b*9))*.08,g.forEach((m,p)=>m.rotation.x=Math.sin(b*12+p*1.6)*.35)}}}if(n==="stag"){const l=F(10119744,.85),h=F(15852232,.85),u=ae(.7,l,2);u.scale.set(.5,.55,.95),u.position.y=1.35,t.add(u),t.add(lt(new S(0,1.6,-.7),new S(0,2.3,-1),.18,.14,l));const d=ae(.25,l,2);d.scale.set(.2,.22,.34),d.position.set(0,2.4,-1.2),t.add(d);for(const b of[-1,1]){const m=new S(b*.1,2.6,-1.1),p=m.clone().add(new S(b*.45,.9,.15));t.add(lt(m,p,.05,.03,h,5));for(const _ of[.4,.7]){const x=m.clone().lerp(p,_);t.add(lt(x,x.clone().add(new S(b*.05,.35,-.2)),.03,.02,h,5))}}const f=[];for(const[b,m]of[[-.22,-.6],[.22,-.6],[-.22,.6],[.22,.6]]){const p=lt(new S(b,1.1,m),new S(b,0,m),.08,.05,l,6);f.push(p),t.add(p)}const g=ae(.12,h,1);return g.position.set(0,1.55,.95),t.add(g),{obj:t,anim:b=>{t.position.y=Math.abs(Math.sin(b*7))*.12,f.forEach((m,p)=>m.rotation.x=Math.sin(b*7+p*1.6)*.3)}}}if(n==="wagon"){const l=F(9067058,.9),h=xt(1.8,.5,4.2,l,.1);h.position.y=1,t.add(h);const u=new Ct(1,1,3.6,18,1,!0,-Math.PI/2,Math.PI);u.rotateX(-Math.PI/2);const d=new I(u,new Ae({color:15852232,roughness:.9,side:Ut}));d.position.set(0,1.25,0),d.userData.keep=!0,t.add(d);const f=[];for(const[m,p]of[[-.95,-1.4],[.95,-1.4],[-.95,1.4],[.95,1.4]]){const _=new I(new Bn(.5,.08,6,16),F(6045744,.9));_.rotation.y=Math.PI/2,_.position.set(m,.55,p),f.push(_),t.add(_)}const g=ae(.6,F(15260872,.85),2);g.scale.set(.5,.55,.9),g.position.set(0,1.1,-3.1),t.add(g);const b=ae(.3,F(15260872,.85),2);b.position.set(0,1.25,-4.05),t.add(b);for(const m of[-1,1])t.add(lt(new S(m*.15,1.45,-4.05),new S(m*.45,1.7,-4),.05,.02,F(16774364,.6),5));for(const[m,p]of[[-.25,-2.6],[.25,-2.6],[-.25,-3.6],[.25,-3.6]])t.add(lt(new S(m,.8,p),new S(m,0,p),.08,.06,F(15260872,.85),6));return{obj:t,anim:m=>f.forEach(p=>p.rotation.x=-m*3)}}if(n==="tumbleweed"){const l=new ve;l.name="roll";const h=ae(.5,F(9071168,.95),1);l.add(h);const u=new I(new Qi(.7,1),new ct({color:7031338,wireframe:!0}));u.userData.keep=!0,l.add(u);const d=u.clone();return d.rotation.set(.5,.7,.2),d.scale.setScalar(.85),l.add(d),t.add(l),{obj:t,anim:f=>{l.rotation.x=-f*6,l.position.y=.7+Math.abs(Math.sin(f*4))*.45}}}if(n==="tortoise"){const l=new I(new Jt(.75,18,10,0,yt,0,Math.PI/2),F(9075274,.7));l.scale.set(1,.75,1.2),l.position.y=.2,t.add(l);for(let d=0;d<6;d++){const f=ae(.22,F(7298874,.7),1,.35),g=d/6*yt;f.position.set(Math.cos(g)*.4,.62,Math.sin(g)*.5),t.add(f)}const h=F(12099696,.8),u=ae(.2,h,2);u.position.set(0,.35,-1),t.add(u);for(const[d,f]of[[-.5,-.6],[.5,-.6],[-.5,.6],[.5,.6]]){const g=ae(.16,h,1);g.position.set(d,.12,f),t.add(g)}return{obj:t,anim:d=>t.rotation.z=Math.sin(d*5)*.04}}if(n==="beetle"){const l=F(2051930,.28),h=new I(new Jt(1.2,24,14,0,yt,0,Math.PI/2),l);h.scale.set(.95,1.5,1.35),h.position.y=.5,t.add(h);const u=xt(.05,.05,3.1,F(995126,.4));u.position.y=2.28,t.add(u);const d=ae(.5,F(1389114,.4),2);d.position.set(0,.8,-1.7),t.add(d),t.add(lt(new S(0,1.1,-1.9),new S(0,2,-2.5),.15,.05,F(1389114,.4),8));const f=[];for(const g of[-1,1])for(let b=0;b<3;b++){const m=lt(new S(g*.9,.7,-.8+b*.8),new S(g*1.5,0,-.9+b*.9),.08,.05,F(1389114,.4),6);f.push(m),t.add(m)}return{obj:t,anim:g=>f.forEach((b,m)=>b.rotation.x=Math.sin(g*10+m)*.18)}}const i=F(11039807,.9),r=xt(2,.6,5.2,i,.1);r.position.y=1.1,t.add(r);const a=F(Ne([13193018,3112842,15257760]),.9),o=xt(2.3,.12,5.4,a,.05);o.position.y=3,t.add(o);for(const[l,h]of[[-.95,-2.4],[.95,-2.4],[-.95,2.4],[.95,2.4]]){const u=Qt(.06,.06,1.7,F(6045744,.9),6);u.position.set(l,2.15,h),t.add(u)}for(let l=0;l<4;l++){const h=xt(.8,.8,.8,Ne([F(9067058,.9),F(12749391,.9)]),.06);h.position.set(O(-.4,.4),1.8,-1.8+l*1.2),t.add(h)}const c=[];for(const[l,h]of[[-1.1,-1.7],[1.1,-1.7],[-1.1,1.7],[1.1,1.7]]){const u=new I(new Bn(.6,.1,6,16),F(6045744,.9));u.rotation.y=Math.PI/2,u.position.set(l,.65,h),c.push(u),t.add(u)}return{obj:t,anim:l=>c.forEach(h=>h.rotation.x=-l*3)}}function Hd(s,e,t,n,i){const r=new ve;for(const o of[-1,1]){const c=o*(e+1.4)/2,l=i?.();if(l)l.position.x=c,r.add(l);else if(s==="forest"){const h=new I(ci(.55,9),F(6045744,.95));h.position.set(c,4.5,0),r.add(h);const u=ae(1.6,F(Ne(vs),.9),2,.8);u.position.set(c,9.4,0),r.add(u);const d=ae(.22,F(16766346,.4,{emissive:16757322,intensity:1.6}),2,1.2);d.position.set(c-o*.6,6.3,.3),r.add(d)}else{const h=xt(1.2,8.4,1.2,F(14256722,.95),.3);h.position.set(c,4.2,0),r.add(h);const u=new I(new vn(.9,1.4,4),F(13003581,.95));u.position.set(c,9.1,0),u.rotation.y=Math.PI/4,r.add(u)}}i||Bt(r);const a=Go(`${t.emoji} ${t.name}`,s==="forest"?"#5c4030":"#8a3f22",t.color,e+1.6,1.9,`LEVEL ${n} · YOUR FINANCIAL JOURNEY`);return a.position.y=7.4,r.add(a),r}const Gd=["bank","etf","casino","crypto","mall","loans"],Ky={forest:{bank:["🏦 ACORN BANK","SAFE SAVINGS"],etf:["📈 INDEX GROVE","A BIT OF EVERY TREE"],casino:["🎰 LUCKY TOADSTOOL","WIN BIG!* (*YOU WON’T)"],crypto:["🪙 MOON COIN","TO THE MOON?!"],mall:["🛍️ 70% OFF","BUY NOW, PAY LATER"],loans:["💳 EASY LOANS","0% NOW · 36% LATER"]},desert:{bank:["🏦 OASIS BANK","SAFE SAVINGS"],etf:["📈 INDEX OASIS","A BIT OF EVERY PALM"],casino:["🎰 MIRAGE CASINO","WIN BIG!* (*YOU WON’T)"],crypto:["🪙 DUNE COIN","TO THE MOON?!"],mall:["🛍️ 70% OFF","BUY NOW, PAY LATER"],loans:["💳 EASY LOANS","0% NOW · 36% LATER"]}};function Vd(s,e,t){const n=new ve,i=s==="forest",r=(v,T,E,y)=>(v.position.set(T,E,y),n.add(v),v),a=F(i?8017464:14721130,.9),o=F(i?4030271:13003581,.9),c=F(i?5192236:9060130,.9),l=F(16766346,.4,{emissive:16757322,intensity:1.4});let h,u=12;const d=(v,T,E)=>{if(r(xt(v,T,E,a,.3),0,T/2,0),i){const y=r(new I(new vn(Math.max(v,E)*.78,T*.7,4),o),0,T+T*.35,0);y.rotation.y=Math.PI/4}else r(new I(new Jt(Math.min(v,E)*.42,18,10,0,yt,0,Math.PI/2),o),0,T,0);r(xt(1.3,2.2,.2,c,.1),0,1.1,E/2+.05);for(const y of[-1,1])r(xt(.8,.8,.12,l,.08),y*v*.3,T*.62,E/2+.06)},f=(v,T,E)=>{if(i)r(Qt(.18,.26,E,F(6045744,.95),8),v,E/2,T),r(ae(E*.32,F(Ne(vs),.9),2,.9),v,E+E*.15,T);else{n.add(lt(new S(v,0,T),new S(v+.3,E,T),.22,.14,F(9067062,.95)));for(let y=0;y<6;y++){const R=y/6*yt;r(new I(new vn(.28,E*.5,5),F(5215046,.85)),v+.3+Math.cos(R)*E*.18,E-.1,T+Math.sin(R)*E*.18).rotation.set(Math.sin(R)*1.2,0,-Math.cos(R)*1.2)}}};switch(e){case"bank":i?(r(new I(ci(2.6,5.4),F(7031346,.95)),0,2.7,0),r(ae(3.4,o,2,.55),0,6,0),r(xt(1.3,2.2,.3,c,.1),0,1.1,2.45),r(new I(new bs(.55,20),l),0,3.6,2.42)):d(6,4.4,5),u=10;break;case"etf":if(!i){const v=r(Qt(3.2,3.4,.25,F(4171704,.2),24),0,.1,0);v.scale.z=.8}[2.6,3.4,4.2,5,5.8].forEach((v,T)=>f(-3+T*1.5,T%2*1.2-.6,i?v:v+.8));for(let v=0;v<5;v++)r(new I(new Ct(.3,.3,.08,14),F(16173388,.35,{emissive:12092939,intensity:.6})),-3+v*1.5,.5+v*.1,1.6).rotation.x=Math.PI/2;u=10;break;case"casino":{const v=F(i?10173910:9133302,.5,{emissive:7153881,intensity:.7});if(i){r(Qt(.9,1.3,4.5,F(15984335,.8),14),0,2.25,0),r(ae(3.4,v,2,.5),0,5,0);for(let T=0;T<7;T++){const E=T/7*yt;r(ae(.35,F(16773590,.6),1,.6),Math.cos(E)*2.4,5.6,Math.sin(E)*2.4)}}else r(new I(new vn(3.6,5.2,8),v),0,2.6,0),r(new I(new vn(3.7,1,8,1,!0),F(16739029,.6)),0,.5,0).material.side=Ut,r(xt(1.4,2,.2,F(2756362,.9)),0,1,3);u=12;break}case"crypto":{r(i?new I(ci(.9,1.6),F(7031346,.95)):xt(1.1,3.4,1.1,F(14256722,.95),.2),0,i?.8:1.7,0);const v=new I(new Ct(.9,.9,.18,24),F(16764730,.3,{emissive:16753434,intensity:1.2}));v.rotation.x=Math.PI/2;const T=new ve;T.add(v),T.userData.keep=!0,v.userData.keep=!0,r(T,0,i?3:4.6,0);const E=T.position.y;h=y=>{T.rotation.y=y*3,T.position.y=E+Math.sin(y*2)*.25},u=5;break}case"mall":case"loans":{const v=e==="mall"?6:4.2;d(v,3.6,4);const T=r(xt(v+.6,.18,1.6,F(e==="mall"?14826556:9133302,.7),.06),0,3,2.6);T.rotation.x=.25,u=e==="mall"?11:7;break}}Bt(n);const[g,b]=Ky[s][e],m=e==="casino"||e==="crypto"||e==="mall"||e==="loans",p=e==="crypto"?3.6:5.2,_=Go(g,m?"#3b1460":i?"#2f5a2e":"#7a3a1c",m?"#ffd1f5":"#fff3c4",p,1.5,b),x=new ve;x.add(_);for(const v of[-1,1]){const T=Qt(.1,.12,3.6,c,6);T.position.set(v*(p/2-.3),-1.6,-.08),x.add(T)}if(x.position.set(-t*(e==="crypto"?.4:2.2),e==="crypto"?3:3.6,e==="crypto"?1.4:3.6),x.rotation.y=-t*.45,x.userData.keep=!0,n.add(x),e==="casino"){const v=h;h=T=>{v?.(T),_.visible=Math.floor(T*4)%5!==0}}return{group:n,length:u,animate:h}}class fs{group=new ve;segs=[];head=new ve;jaws=[];mound;puffs=[];puffMat;wait=6;u=-1;a=new S;b=new S;h=24;dur=7;burst=[!1,!1];onBreach;static N=30;static GAP=.027;narrow=!1;constructor(e){const t=F(10115638,.65),n=F(7289892,.65),i=new Jt(1,20,14);for(let l=0;l<fs.N;l++){const h=new I(i,l%2?n:t),u=4.8-l/fs.N*2.3;h.scale.set(u,u,u*.9),this.segs.push(h),this.group.add(h)}const r=F(9062956,.55),a=new I(new Bn(3,.7,10,28),r);this.head.add(a);const o=new I(new bs(2.6,28),new ct({color:2756362,side:Ut}));o.position.z=.2,this.head.add(o);const c=F(16773590,.5);for(let l=0;l<20;l++){const h=l/20*yt,u=new I(new vn(.2,.9,6),c);u.position.set(Math.cos(h)*2.3,Math.sin(h)*2.3,-.1),u.rotation.z=h+Math.PI/2,u.rotateX(-.5),this.head.add(u)}for(let l=0;l<4;l++){const h=new ve;h.rotation.z=l/4*yt+Math.PI/4;const u=new I(new Jt(3.1,16,10,-Math.PI/4,Math.PI/2,0,Math.PI/2),r);u.material.side=Ut,u.rotation.x=-Math.PI/2;const d=new ve;d.position.y=2.6,u.position.y=-2.6,d.add(u),h.add(d),this.jaws.push(d),this.head.add(h)}this.head.scale.setScalar(1.5),this.group.add(this.head),this.mound=new I(vp(2),F(14921072,.95)),this.mound.scale.set(6,2,9),this.mound.visible=!1,this.group.add(this.mound),this.puffMat=new Ki({map:e,color:15320206,transparent:!0,depthWrite:!1,opacity:.8}),this.group.visible=!1}at(e,t){return t.lerpVectors(this.a,this.b,e),t.y+=this.h*Math.sin(Math.PI*e),t}puff(e,t){for(let n=0;n<t;n++){const i=new Js(this.puffMat.clone());i.position.set(e.x+O(-4,4),O(0,3),e.z+O(-4,4)),i.scale.setScalar(O(8,14)),i.userData.noShadow=!0,this.group.add(i),this.puffs.push({s:i,v:O(2,5),life:0,max:O(2.2,3.6)})}}v=new S;w=new S;update(e,t){for(const r of this.puffs)r.life+=e,r.s.position.y+=r.v*e,r.s.position.z+=t,r.s.scale.multiplyScalar(1+e*.35),r.s.material.opacity=.75*(1-r.life/r.max);for(const r of this.puffs.filter(a=>a.life>=a.max))this.group.remove(r.s),r.s.material.dispose();if(this.puffs=this.puffs.filter(r=>r.life<r.max),this.a.z+=t,this.b.z+=t,this.u<0&&this.wait>0){this.wait-=e,this.wait<=0&&this.start(),this.group.visible=this.puffs.length>0;return}if(this.group.visible=!0,this.u<0){this.u+=e/1.6,this.mound.visible=!0,this.mound.position.lerpVectors(this.v.copy(this.a).add(this.w.set(0,0,26)),this.a,Math.min(1,this.u+1)),this.mound.position.y=.2;for(const r of this.segs)r.visible=!1;this.head.visible=!1;return}this.mound.visible=!1,this.u+=e/this.dur;const n=1+fs.N*fs.GAP+.08;if(this.u>n){this.u=-1,this.wait=this.quick?1:O(9,15),this.group.visible=this.puffs.length>0;for(const r of this.segs)r.visible=!1;this.head.visible=!1;return}for(let r=0;r<this.segs.length;r++){const a=this.u-(r+1)*fs.GAP,o=this.segs[r];this.at(a,o.position),o.visible=o.position.y>-4,this.at(a+.01,this.v),o.lookAt(this.v)}this.at(this.u,this.head.position),this.at(this.u+.01,this.v),this.head.lookAt(this.v),this.head.visible=this.head.position.y>-4;const i=hr.smoothstep(this.u,.02,.2)*(1-hr.smoothstep(this.u,.55,.8));for(const r of this.jaws)r.rotation.x=-i*.9;!this.burst[0]&&this.u>.01&&(this.burst[0]=!0,this.puff(this.a,12),this.onBreach?.(Math.hypot(this.a.x,this.a.z))),!this.burst[1]&&this.u>.98&&(this.burst[1]=!0,this.puff(this.b,10))}testSoon(){this.wait=.5,this.quick=!0}quick=!1;start(){const e=Math.random()<.5?-1:1,t=-(this.narrow?O(165,180):O(150,165)),n=this.narrow?O(18,22):O(24,30);this.a.set(-e*n,-9,t),this.b.set(e*n,-9,t-O(10,20)),this.h=this.narrow?O(30,34):O(23,26),this.dur=O(4.2,4.8),this.u=-1,this.burst=[!1,!1],this.u=-.999}}const $y=It.skyTop,_p=It.skyMid,xp=It.skyLow,Ph=It.fog,ot=at==="city",Tt=at==="forest",$t=at==="desert",Gr=!$t&&(()=>{const s=typeof location<"u"?new URLSearchParams(location.search).get("xmas"):null;if(s!==null)return s!=="0";const e=new Date;return e.getMonth()===11&&e.getDate()>=15||e.getMonth()===0&&e.getDate()<=6})(),yp=typeof navigator<"u"&&/Android/i.test(navigator.userAgent),Fc=typeof navigator<"u"&&yp&&((navigator.hardwareConcurrency??8)<=4||(navigator.deviceMemory??8)<=4),Ht=typeof navigator<"u"&&/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),Wd=new S(-.32,.1,-1).normalize(),ce=xi*3+1.6,Zi=ce/2+5,es=20,$a=20,Jy=new URLSearchParams(location.search).get("vehicle"),jd=new URLSearchParams(location.search).has("tunnel"),jn=10,Ja=22,Fe=(s,e)=>s+Math.random()*(e-s),wn=s=>s[Math.floor(Math.random()*s.length)];function bn(s,e,t){const n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"));const i=new ph(n);return i.colorSpace=At,i.anisotropy=4,i}function Vr(s,e,t,n=512,i=128,r="Baloo 2"){return bn(n,i,a=>{a.fillStyle=e,a.fillRect(0,0,n,i),a.strokeStyle="rgba(255,255,255,0.6)",a.lineWidth=8,a.strokeRect(6,6,n-12,i-12),a.fillStyle=t,a.font=`800 ${Math.round(i*.62)}px "${r}", Inter, sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillText(s,n/2,i/2+i*.04)})}class qd{constructor(e,t,n,i,r,a,o){this.cols=t,this.rows=n,this.count=i,this.fps=r,this.tex=new fa().load(e),this.tex.colorSpace=At,this.tex.repeat.set(1/t,1/n);const c=new Ki({map:this.tex,transparent:!0,depthWrite:!1});this.sprite=new Js(c),this.sprite.center.set(.5,0),this.sprite.scale.set(a*o,a,1),this.set(0)}sprite;tex;frame=-1;set(e){const t=e%this.count;if(t===this.frame)return;this.frame=t;const n=t%this.cols,i=Math.floor(t/this.cols);this.tex.offset.set(n/this.cols,1-(i+1)/this.rows)}tick(e){this.set(Math.floor(e*this.fps))}}const Kn={value:new te(0,55e-5)},ys={value:new S(0,0,70)},Tr="{ float zz = min(max(-mvPosition.z, 0.0), 220.0); mvPosition.x += uBend.x * zz * zz; mvPosition.y -= uBend.y * zz * zz; float k = 6.2831 / uHill.z; float hz = (zz - 7.4) * smoothstep(7.4, 20.0, zz); mvPosition.y += uHill.x * (sin((hz + uHill.y) * k) - sin(uHill.y * k)); gl_Position = projectionMatrix * mvPosition; }";function Qy(s){if(s.userData.curved)return;s.userData.curved=!0;const e=s.name==="clay_palette";s.onBeforeCompile=t=>{t.uniforms.uBend=Kn,t.uniforms.uHill=ys,t.vertexShader=`uniform vec2 uBend; uniform vec3 uHill;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+Tr),e&&Zy(t)},s.needsUpdate=!0}const Fl={value:1};function Zy(s){s.uniforms.uClayFx=Fl,s.vertexShader=`varying vec3 vClay;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vClay = position;`),s.fragmentShader=`varying vec3 vClay; uniform float uClayFx;
    float clayHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float clayNoise(vec3 x) {
      vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(clayHash(i), clayHash(i + vec3(1,0,0)), f.x), mix(clayHash(i + vec3(0,1,0)), clayHash(i + vec3(1,1,0)), f.x), f.y),
                 mix(mix(clayHash(i + vec3(0,0,1)), clayHash(i + vec3(1,0,1)), f.x), mix(clayHash(i + vec3(0,1,1)), clayHash(i + vec3(1,1,1)), f.x), f.y), f.z);
    }
    float clayH;
    `+s.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        clayH = clayNoise(vClay * 9.0) * 0.6 + clayNoise(vClay * 31.0) * 0.4;
        {
          vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
          float dhx = dFdx(clayH), dhy = dFdy(clayH);
          vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
          float det = dot(dpx, r1);
          vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
          normal = normalize(abs(det) * normal - grad * 0.014 * uClayFx);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = clamp(roughnessFactor + (clayH - 0.5) * 0.4 * uClayFx, 0.35, 1.0);`).replace("#include <opaque_fragment>",`{
          vec3 V = normalize(vViewPosition);
          float ndv = clamp(dot(normal, V), 0.0, 1.0);
          float rim = pow(1.0 - ndv, 3.0);
          vec3 sss = vec3(0.0);
          #if NUM_DIR_LIGHTS > 0
            vec3 L = directionalLights[0].direction;
            float back = clamp(dot(-normal, L) * 0.5 + 0.5, 0.0, 1.0);
            sss = diffuseColor.rgb * vec3(1.0, 0.62, 0.45) * pow(back, 2.5) * (0.4 + rim) * 0.32;
          #endif
          outgoingLight += (sss + diffuseColor.rgb * vec3(1.0, 0.86, 0.72) * rim * 0.3) * uClayFx;
        }
        #include <opaque_fragment>`)}function Wr(s){s.traverse(e=>{const t=e;if(t.material){for(const n of Array.isArray(t.material)?t.material:[t.material])!(n instanceof Ft)&&!(n instanceof Ki)&&!(n instanceof la)&&Qy(n);e.isMesh&&!e.userData.noShadow&&(e.castShadow=!0,e.receiveShadow=!0)}})}const eM={uniforms:{tDiffuse:{value:null},uAmount:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uAmount; varying vec2 vUv;
    void main(){
      vec2 c = vec2(0.5, 0.55);
      vec2 d = vUv - c;
      float edge = smoothstep(0.12, 0.6, length(d));
      vec4 col = vec4(0.0);
      for (int i = 0; i < 8; i++) col += texture2D(tDiffuse, c + d * (1.0 - uAmount * edge * float(i) / 8.0));
      gl_FragColor = col / 8.0;
    }`},tM={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRich:{value:1},uWarm:{value:new S(...It.warm)},uCool:{value:new S(...It.cool)},uHaze:{value:It.haze}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uRich; uniform vec3 uWarm; uniform vec3 uCool; uniform float uHaze; varying vec2 vUv;
    float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 uv = vUv;
      // Desert: heat shimmer in a band just above the horizon.
      if (uHaze > 0.0) {
        float band = smoothstep(0.42, 0.56, vUv.y) * (1.0 - smoothstep(0.56, 0.72, vUv.y));
        uv.x += sin(vUv.y * 260.0 + uTime * 7.0) * 0.0016 * band * uHaze;
        uv.y += sin(vUv.x * 90.0 + uTime * 5.0) * 0.0008 * band * uHaze;
      }
      vec4 c = texture2D(tDiffuse, uv);
      float l = dot(c.rgb, vec3(0.2126,0.7152,0.0722));
      // Vibrance: lift dull colours more than already-saturated ones (keeps the clay pastels, avoids neon).
      float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
      float sat = mx - mn;
      c.rgb = mix(vec3(l), c.rgb, 1.0 + 0.32 * uRich * (1.0 - sat));
      // Golden-hour split tone: warm highlights, soft plum shadows (the Melt's palette).
      c.rgb *= mix(uCool, uWarm, smoothstep(0.15, 0.75, l));
      // Gentle filmic S-curve, with lifted blacks so it stays soft and toy-like.
      c.rgb = clamp(c.rgb, 0.0, 1.0);
      c.rgb = mix(c.rgb, c.rgb * c.rgb * (3.0 - 2.0 * c.rgb), 0.4 * uRich);
      c.rgb = c.rgb * 0.985 + 0.01;
      // Warm glow from the sun side of the frame (top), then vignette.
      c.rgb += vec3(0.025, 0.012, 0.0) * smoothstep(0.45, 1.0, vUv.y) * uRich;
      vec2 d = (vUv - 0.5) * vec2(1.0, 1.15);
      c.rgb *= 1.0 - smoothstep(0.18, 0.75, dot(d, d) * 1.6) * 0.32;
      // Fine grain (also dithers away gradient banding in the sky).
      // Printed-poster grain, strongest in the mid-tones (like a risograph print).
      c.rgb += (rnd(vUv * 900.0 + uTime) - 0.5) * (0.018 + 0.03 * l * (1.0 - l) * 4.0 * 0.5);
      gl_FragColor = c;
    }`};function Oc(s,e,t={}){const n=new bt,i=[],r=[],a=new le(t.base??7315023),o=new le(t.tip??13952668);for(let b=0;b<5;b++){const m=b/5*Math.PI+Math.random()*.4,p=.06+Math.random()*.03,_=.2+Math.random()*.14,x=(Math.random()-.5)*.18,v=(Math.random()-.5)*.18,T=(Math.random()-.5)*.18,E=Math.cos(m)*p,y=Math.sin(m)*p;i.push(v-E,0,T-y,v+E,0,T+y,v+x,_,T+x*.5),r.push(a.r,a.g,a.b,a.r,a.g,a.b,o.r,o.g,o.b)}n.setAttribute("position",new Qe(i,3)),n.setAttribute("color",new Qe(r,3)),n.setAttribute("normal",new Qe(i.map((b,m)=>m%3===1?1:0),3));const c=new hp().copy(n);c.instanceCount=s;const l=new Float32Array(s*4),h=new Float32Array(s*3),u=[new le(15964779),new le(16173388),new le(16027569),new le(16774364)];for(let b=0;b<s;b++){const m=b%2?1:-1,p=Math.pow(Math.random(),2.4)*(t.depth??8),_=t.inner?t.inner[m<0?0:1]:5.15;l.set([m*(ce/2+_+p),Math.random()*e,.6+Math.random()*.4,Math.random()*6.28],b*4);const x=Math.random()<(t.bloomRate??.06)?u[Math.random()*4|0]:null,v=.85+Math.random()*.3;h.set(x?[x.r*1.6,x.g*1.6,x.b*1.6]:[v,v*(.95+Math.random()*.1),v*.9],b*3)}c.setAttribute("aOff",new gs(l,4)),c.setAttribute("aTint",new gs(h,3));const d={uScroll:{value:0},uTime:{value:0},uLen:{value:e}},f=new rp({vertexColors:!0,side:Ut});f.userData.curved=!0,f.onBeforeCompile=b=>{Object.assign(b.uniforms,d,{uBend:Kn,uHill:ys}),b.vertexShader=`uniform vec2 uBend; uniform vec3 uHill; uniform float uScroll; uniform float uTime; uniform float uLen; attribute vec4 aOff; attribute vec3 aTint; varying vec3 vTint;
`+b.vertexShader.replace("#include <begin_vertex>",`
        vec3 transformed = position;
        float cr = cos(aOff.w), sr = sin(aOff.w);
        transformed.xz = mat2(cr, -sr, sr, cr) * transformed.xz;
        transformed *= aOff.z;
        float zz0 = mod(aOff.y + uScroll, uLen) - (uLen - 16.0);
        float hh = transformed.y * transformed.y;
        float gust = sin(uTime * 1.7 + zz0 * 0.21 + aOff.x * 0.3) * 0.6 + sin(uTime * 3.1 + aOff.y) * 0.25;
        transformed.x += gust * 0.35 * hh;
        transformed.z += cos(uTime * 1.3 + aOff.y * 0.5) * 0.12 * hh;
        transformed += vec3(aOff.x, 0.0, zz0);
        vTint = aTint;`).replace("#include <project_vertex>",`#include <project_vertex>
`+Tr),b.fragmentShader=`varying vec3 vTint;
`+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= vTint;`)};const g=new I(c,f);return g.frustumCulled=!1,g.receiveShadow=!1,g.userData.noShadow=!0,{mesh:g,uniforms:d}}function Bc(s,e,t={}){const n=fp(new Qi(.55,3).deleteAttribute("normal").deleteAttribute("uv")),i=n.attributes.position,r=[];for(let g=0;g<i.count;g++){const b=i.getX(g),m=i.getY(g),p=i.getZ(g),_=1+.08*Math.sin(b*9+p*7)+.06*Math.sin(m*11);i.setXYZ(g,b*_,(m*.78+.36)*_,p*_);const v=.62+.38*((m+.55)/1.1);r.push(v,v,v)}n.computeVertexNormals(),n.setAttribute("color",new Qe(r,3));const a=new hp().copy(n);a.instanceCount=s;const o=new Float32Array(s*4),c=new Float32Array(s*3),l=(t.greens??[6266440,7777618,9419866,5214026]).map(g=>new le(g)),h=(t.blooms??[16027569,15964779,16173388]).map(g=>new le(g));for(let g=0;g<s;g++){const b=g%2?1:-1,m=Math.pow(Math.random(),1.6)*(t.depth??7),p=t.inner?t.inner[b<0?0:1]+.55:5.7;o.set([b*(ce/2+p+m),Math.random()*e,.55+Math.random()*.95,Math.random()*6.28],g*4);const _=Math.random()<(t.bloomRate??.12)?h[Math.random()*h.length|0]:l[Math.random()*l.length|0];c.set([_.r,_.g,_.b],g*3)}a.setAttribute("aOff",new gs(o,4)),a.setAttribute("aTint",new gs(c,3));const u={uScroll:{value:0},uTime:{value:0},uLen:{value:e}},d=new rp({vertexColors:!0});d.userData.curved=!0,d.onBeforeCompile=g=>{Object.assign(g.uniforms,u,{uBend:Kn,uHill:ys}),g.vertexShader=`uniform vec2 uBend; uniform vec3 uHill; uniform float uScroll; uniform float uTime; uniform float uLen; attribute vec4 aOff; attribute vec3 aTint; varying vec3 vTint;
`+g.vertexShader.replace("#include <beginnormal_vertex>",`
        vec3 objectNormal = normal;
        { float cr = cos(aOff.w), sr = sin(aOff.w); objectNormal.xz = mat2(cr, -sr, sr, cr) * objectNormal.xz; }`).replace("#include <begin_vertex>",`
        vec3 transformed = position;
        float cr = cos(aOff.w), sr = sin(aOff.w);
        transformed.xz = mat2(cr, -sr, sr, cr) * transformed.xz;
        transformed *= aOff.z;
        float zz0 = mod(aOff.y + uScroll, uLen) - (uLen - 16.0);
        transformed.x += sin(uTime * 1.2 + aOff.y) * 0.03 * max(transformed.y, 0.0);
        transformed += vec3(aOff.x, 0.0, zz0);
        vTint = aTint;`).replace("#include <project_vertex>",`#include <project_vertex>
`+Tr),g.fragmentShader=`varying vec3 vTint;
`+g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= vTint;`)};const f=new I(a,d);return f.frustumCulled=!1,f.userData.noShadow=!0,{mesh:f,uniforms:u}}const Xd=new Ft({uniforms:{uBend:Kn,uHill:ys,uFog:{value:new le(Ph)},uDeep:{value:new S(...It.deep)}},vertexShader:"uniform vec2 uBend; uniform vec3 uHill; varying float vDist; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); vDist = -mvPosition.z; "+Tr+" }",fragmentShader:"uniform vec3 uFog; uniform vec3 uDeep; varying float vDist; void main(){ float f = smoothstep(30.0, 120.0, vDist); gl_FragColor = vec4(mix(uDeep, uFog, f), 1.0); gl_FragDepth = 1.0; }",depthFunc:bo,depthWrite:!0}),nM={uniforms:{tDiffuse:{value:null},uSun:{value:new te(.5,.8)},uAmt:{value:0},uAspect:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uAmt; uniform float uAspect; varying vec2 vUv;
    void main(){
      vec4 base = texture2D(tDiffuse, vUv);
      if (uAmt <= 0.001) { gl_FragColor = base; return; }
      vec2 dir = (uSun - vUv) / 12.0 * 0.85;
      vec2 p = vUv; float acc = 0.0, w = 1.0;
      for (int i = 0; i < 12; i++) {
        p += dir;
        vec3 c = texture2D(tDiffuse, clamp(p, 0.0, 1.0)).rgb;
        acc += smoothstep(0.9, 1.0, dot(c, vec3(0.33))) * w;
        w *= 0.89;
      }
      acc /= 6.0;
      vec2 dd = (vUv - uSun) * vec2(uAspect, 1.0);
      float glow = exp(-dot(dd, dd) * 7.0);
      base.rgb += vec3(1.0, 0.72, 0.42) * (acc * 0.1 + glow * 0.035) * uAmt * (1.0 - smoothstep(0.55, 0.95, dot(base.rgb, vec3(0.33))));
      gl_FragColor = base;
    }`},Yd=`uniform mat4 textureMatrix; uniform vec2 uBend; uniform vec3 uHill;
varying vec4 vUv; varying vec3 vW; varying float vDist;
void main(){
  vUv = textureMatrix * vec4(position, 1.0);
  vW = (modelMatrix * vec4(position, 1.0)).xyz;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vDist = -mvPosition.z;
  ${Tr}
}`,Kd=`uniform sampler2D tDiffuse; uniform vec3 color; uniform float uTime; uniform float uScroll; uniform vec3 uFog; uniform vec2 uFogR; uniform vec3 uSkyA; uniform vec3 uSkyB;
varying vec4 vUv; varying vec3 vW; varying float vDist;
void main(){
  vec2 p = vec2(vW.x, vW.z - uScroll);
  float t = uTime;
  vec2 rip = vec2(sin(p.y * 0.8 + t * 1.7) + 0.6 * sin(p.x * 1.9 - t * 1.2 + p.y * 0.4), cos(p.x * 1.2 + t * 1.4) + 0.6 * sin(p.y * 2.1 - t * 0.9));
  vec3 refl;
  #ifdef REFLECT
    vec4 uv = vUv;
    uv.xy += rip * 0.007 * uv.w;
    refl = texture2DProj(tDiffuse, uv).rgb;
  #else
    // Painted mirror: the far bank's trees (dark greens with trunk streaks) on the far half,
    // the sky on the near half, more trees the further you look (grazing angle).
    float h = clamp(0.55 + rip.x * 0.05, 0.0, 1.0);
    vec3 sky = mix(uSkyB, uSkyA, h);
    float trunks = smoothstep(0.6, 1.0, sin(vW.z * 0.55 + rip.x * 0.4) * 0.5 + 0.5);
    vec3 trees = mix(vec3(0.06, 0.17, 0.1), vec3(0.11, 0.07, 0.05), trunks * 0.6);
    float far = smoothstep(${(Zi+es*.2).toFixed(1)}, ${(Zi+es*.75).toFixed(1)}, vW.x + rip.y * 0.8 + smoothstep(25.0, 110.0, vDist) * 8.0);
    refl = mix(sky, trees, far);
  #endif
  float off = vW.x - ${Zi.toFixed(2)};
  // Water darkens and tints what it mirrors; grazing angles (far away) mirror more.
  refl *= vec3(0.72, 0.9, 0.92);
  vec3 deep = vec3(0.025, 0.12, 0.13), shallow = vec3(0.09, 0.27, 0.23);
  float fres = 0.32 + 0.4 * smoothstep(4.0, 70.0, vDist);
  vec3 col = mix(mix(shallow, deep, smoothstep(0.0, 6.0, off)), refl, fres);
  float glint = pow(max(0.0, sin(p.x * 2.3 + rip.y * 2.0 + t) * sin(p.y * 1.7 - t * 1.3 + rip.x)), 18.0);
  col += glint * vec3(1.0, 0.9, 0.7) * 0.75;
  col += vec3(0.55) * (1.0 - smoothstep(0.0, 0.55 + 0.25 * rip.x, off)) * 0.4;
  gl_FragColor = vec4(mix(col, uFog, smoothstep(uFogR.x * 1.4, uFogR.y * 1.25, vDist) * 0.9), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function iM(){const s={uTime:{value:0},uScroll:{value:0},uFog:{value:new le(Ph)},uFogR:{value:new te(It.fogNear,It.fogFar)},uSkyA:{value:new le(_p)},uSkyB:{value:new le(xp)},uBend:Kn,uHill:ys},e=()=>new Rt(es+3,300,1,100),t=r=>{r.rotation.x=-Math.PI/2,r.position.set(Zi+(es+3)/2,-.06,-130),r.renderOrder=-2,r.userData.noShadow=!0,r.frustumCulled=!1},n=new I(e(),new Ft({uniforms:{...s,tDiffuse:{value:null},textureMatrix:{value:new Ie},color:{value:new le}},vertexShader:Yd,fragmentShader:Kd}));t(n);const i=new Ho(e(),{textureWidth:Ht?512:1024,textureHeight:Ht?288:576,clipBias:.003,multisample:0,shader:{name:"RiverShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:Yd,fragmentShader:`#define REFLECT
`+Kd}});return Object.assign(i.material.uniforms,s),t(i),n.visible=!1,{real:i,fake:n,uniforms:s}}function sM(s,e){const t=new Float32Array(s*3),n=new Float32Array(s);for(let c=0;c<s;c++)t.set([Fe(-16.4,Zi+es-3),Fe(.4,3.4),Math.random()*e],c*3),n[c]=Math.random();const i=new bt;i.setAttribute("position",new Nt(t,3)),i.setAttribute("aPhase",new Nt(n,1));const r={uTime:{value:0},uScroll:{value:0},uLen:{value:e},uPR:{value:1},uBend:Kn,uHill:ys},a=new Ft({uniforms:r,transparent:!0,depthWrite:!1,blending:Pi,vertexShader:`uniform float uTime; uniform float uScroll; uniform float uLen; uniform float uPR; uniform vec2 uBend; uniform vec3 uHill; attribute float aPhase; varying float vBlink;
      void main(){
        vec3 p = position;
        p.z = mod(p.z + uScroll, uLen) - (uLen - 12.0);
        p.x += sin(uTime * 0.6 + aPhase * 6.0) * 0.7;
        p.y += sin(uTime * 0.9 + aPhase * 4.0) * 0.35;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        vBlink = 0.25 + 0.75 * pow(0.5 + 0.5 * sin(uTime * 2.2 + aPhase * 30.0), 3.0);
        gl_PointSize = 0.2 * uPR * 620.0 / max(1.0, -mvPosition.z);
        ${Tr}
      }`,fragmentShader:"varying float vBlink; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vec3(0.85, 1.0, 0.5) * (0.6 + a), a * vBlink); }"}),o=new wo(i,a);return o.frustumCulled=!1,o.userData.noShadow=!0,{points:o,uniforms:r}}class rM{clayFx=Fl;water;nature;roadTile=10;sideTile=4;flies;worm;onWorm;fnoGlow;renderer;scene=new Kf;camera=new rn(62,1,.1,400);kip;melt;meltLight=new Mh(11104511,0,14,1.6);kipShadow;kip3d;kip3dHurt=!1;roadTex;sideTex;props=[];overhead=[];ents=new Map;pools={};sparks=[];sparkMat;shake=0;intro=1;kipFront;kipBackW=1;whip=0;composer;bloom;grade;rays;sunV=new S;speedPass;petals;snow=null;clouds=[];placed=[];plan=[];travelled=0;kerbTex;grass;bushes;startLine;train;halo=new I(new _h(1,1.35,40),new ct({color:2278750,transparent:!0,opacity:.9,depthWrite:!1}));mats={coin:new Ae({color:16765503,metalness:.15,roughness:.35,emissive:11565056,emissiveIntensity:.55}),coinEdge:new Ae({color:15247360,metalness:.1,roughness:.4,emissive:9067008,emissiveIntensity:.5}),gate:new Ae({color:2274675,roughness:.5}),gateGlow:new ct({color:6156968,transparent:!0,opacity:.28,side:Ut,depthWrite:!1,blending:Pi}),wood:new Ae({color:10185279,roughness:.8}),red:new Ae({color:14826556,roughness:.6}),white:new Ae({color:16777215,roughness:.6}),dark:new Ae({color:2829107,roughness:.7}),tank:new Ae({color:2040616,roughness:.6}),leaf:new Ae({color:4168525,roughness:.9,flatShading:!0}),trunk:new Ae({color:8016435,roughness:.9}),lamp:new Ae({color:4475477,roughness:.5}),bulb:new ct({color:16773560}),skin:new Ae({color:10119754,roughness:.8}),pink:new Ae({color:16027569,roughness:.85,flatShading:!0}),pink2:new Ae({color:15231648,roughness:.85,flatShading:!0}),autoGreen:new Ae({color:2067039,roughness:.4,metalness:.1}),autoYellow:new Ae({color:16763950,roughness:.45}),glass:new Ae({color:10474472,roughness:.1,transparent:!0,opacity:.5}),cow:new Ae({color:15722202,roughness:.9}),concrete:new Ae({color:14208964,roughness:.9}),rail:new Ae({color:3882826,roughness:.6,metalness:.3}),wire:new fh({color:2827827}),shutter:new Ae({color:9410467,roughness:.5,metalness:.4})};signs={invest:Vr("INVEST ↑","#148a55","#ffffff"),sale:Vr("SALE 70% OFF!","#e23c3c","#fff36b"),fee:Vr("FEE ₹","#ffffff","#e23c3c",256,96)};bars=bn(256,32,e=>{for(let t=0;t<8;t++)e.fillStyle=t%2?"#ffffff":"#e23c3c",e.beginPath(),e.moveTo(t*32,0),e.lineTo(t*32+32,0),e.lineTo(t*32+16,32),e.lineTo(t*32-16,32),e.fill()});constructor(e){this.renderer=new px({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=At,this.renderer.toneMapping=Ql,this.renderer.toneMappingExposure=It.exposure,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pf;const t=this.scene,n=new Ft({side:en,depthWrite:!1,fog:!1,uniforms:{top:{value:new le($y)},mid:{value:new le(_p)},low:{value:new le(xp)},sun:{value:Wd}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        uniform vec3 top; uniform vec3 mid; uniform vec3 low; uniform vec3 sun; varying vec3 vDir;
        void main(){
          float h = clamp(vDir.y, -0.1, 1.0);
          vec3 c = mix(low, mid, smoothstep(0.0, 0.18, h));
          c = mix(c, top, smoothstep(0.18, 0.6, h));
          float s = max(dot(normalize(vDir), sun), 0.0);
          c += vec3(1.0, 0.85, 0.55) * (pow(s, 900.0) * 3.0 + pow(s, 30.0) * 0.45 + pow(s, 4.0) * 0.12);
          gl_FragColor = vec4(c, 1.0);
        }`}),i=new I(new Jt(320,32,16),n);i.renderOrder=-3,t.add(i),t.fog=new uh(Ph,It.fogNear,It.fogFar),t.add(new jx(It.hemiSky,It.hemiGround,It.hemi));const r=new Rl(this.renderer);t.environment=r.fromScene(new Uy,.04).texture,t.environmentIntensity=.22,r.dispose();const a=new Il(It.fill,.35);a.position.set(6,8,18),t.add(a);const o=new Il(It.sun,It.sunI);o.position.set(-14,16,-22),o.target.position.set(0,0,-6),o.castShadow=!0,o.shadow.mapSize.set(Ht?1024:2048,Ht?1024:2048),Object.assign(o.shadow.camera,{left:-22,right:22,top:30,bottom:-30,near:1,far:90}),o.shadow.bias=-6e-4,o.shadow.normalBias=.03,o.shadow.radius=3,t.add(o,o.target),t.add(this.meltLight),this.roadTex=bn(512,512,y=>{if(!ot)return By(at,y,ce/xi);y.fillStyle="#6b6f78",y.fillRect(0,0,512,512);for(let M=0;M<9e3;M++){const L=Math.random();y.fillStyle=L<.5?"rgba(40,42,50,0.10)":"rgba(170,172,180,0.10)",y.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2,1+Math.random()*2)}const R=512/(ce/xi);y.fillStyle="rgba(40,40,48,0.07)";for(let M=-1;M<=1;M++)for(const L of[-.22,.22])y.fillRect(256+M*R+L*R-9,0,18,512);y.fillStyle="rgba(255,255,255,0.92)";const w=512/(ce/xi);for(const M of[256-w/2,256+w/2])for(let L=0;L<512;L+=128)y.fillRect(M-5,L+20,10,70)}),this.roadTex.wrapT=Ln,this.roadTex.repeat.set(1,30);const c=new I(new Rt(ce,300,1,150),new Ae({map:this.roadTex,roughness:.95}));c.rotation.x=-Math.PI/2,c.position.z=-130,c.receiveShadow=!0,c.renderOrder=-2,t.add(c),this.sideTex=bn(128,128,y=>{if(!ot)return zy(at,y);y.fillStyle="#c9b3a0",y.fillRect(0,0,128,128),y.strokeStyle="#bea793",y.lineWidth=2;for(let R=0;R<=128;R+=64)y.beginPath(),y.moveTo(0,R),y.lineTo(128,R),y.stroke(),y.beginPath(),y.moveTo(R,0),y.lineTo(R,128),y.stroke()}),this.sideTex.wrapS=this.sideTex.wrapT=Ln,this.sideTex.repeat.set(2,75);const l=[];for(const y of[-1,1]){const R=new I(new ze(5,.25,300,1,1,150),new Ae({map:this.sideTex,roughness:.9}));R.position.set(y*(ce/2+2.5),.12,-130),R.receiveShadow=!0,R.renderOrder=-2,t.add(R);const w=new I(new Rt(60,300,1,100),new Ae({color:It.ground,roughness:.95}));w.rotation.x=-Math.PI/2,w.position.set(Tt&&y>0?Zi+es+30:y*(ce/2+34),.01,-130),w.renderOrder=-2,t.add(w),l.push(R,w)}this.kerbTex=bn(64,128,y=>{if(!ot)return Hy(at,y);y.fillStyle="#f2c230",y.fillRect(0,0,64,128),y.fillStyle="#1f2328",y.fillRect(0,0,64,64)}),this.kerbTex.wrapT=Ln,this.kerbTex.repeat.set(1,120);for(const y of[-1,1]){const R=new I(new ze(.35,.32,300,1,1,150),new Ae({map:this.kerbTex,roughness:.7}));R.position.set(y*(ce/2+.1),.16,-130),R.receiveShadow=!0,R.renderOrder=-2,R.visible=ot||!hn,t.add(R)}!ot&&hn&&this.realGround(c,l);const h=Math.min(this.renderer.capabilities.getMaxAnisotropy(),Ht?4:8);for(const y of[this.roadTex,this.sideTex,this.kerbTex])y.anisotropy=h;const u=Zi-ce/2+es+.6;this.grass=Tt?Oc(Ht?2800:7e3,230,{inner:[5.15,u],depth:9,base:4157242,tip:10471290,bloomRate:.03}):$t?Oc(Ht?600:1400,230,{depth:7,base:10521178,tip:15390368,bloomRate:0}):Oc(Ht?2800:7e3,230),this.grass.mesh.renderOrder=-2,t.add(this.grass.mesh),this.bushes=Tt?Bc(Ht?220:420,230,{inner:[5.15,u],depth:10,greens:[3107642,4030271,5214026,2776645],blooms:[15972040,16769162,13213951],bloomRate:.06}):$t?Bc(Ht?50:90,230,{depth:8,greens:[10127962,9075274,11049578,8030810],blooms:[16027569],bloomRate:.04}):Bc(Ht?150:280,230),Tt&&(this.water=iM(),t.add(this.water.real,this.water.fake)),this.bushes.mesh.renderOrder=-2,this.bushes.mesh.visible=ot||!hn,t.add(this.bushes.mesh);const d=bn(256,64,y=>{for(let R=0;R<2;R++)for(let w=0;w<8;w++)y.fillStyle=(w+R)%2?"#1f2328":"#f4f1ea",y.fillRect(w*32,R*32,32,32)});if(this.startLine=new I(new Rt(ce,1.6),new Ae({map:d,roughness:.8})),this.startLine.rotation.x=-Math.PI/2,this.startLine.position.set(0,.02,-3),t.add(this.startLine),ot){const y=new I(new ze(4.5,1.2,300,1,1,100),this.mats.concrete);y.position.set(ce/2+13,9,-130),t.add(y);const R=bn(512,64,M=>{M.fillStyle="#f4f1ea",M.fillRect(0,0,512,64),M.fillStyle="#7b3fa0",M.fillRect(0,44,512,8),M.fillStyle="#2b3446";for(let L=10;L<512;L+=42)M.fillRect(L,12,30,22)});R.wrapS=Ln,R.repeat.set(3,1),this.train=new I(new ze(3.2,2.6,60),[this.mats.white,this.mats.white,this.mats.white,this.mats.white,new Ae({map:R}),new Ae({map:R})]),this.train.rotation.y=0;const w=new Ae({map:R});this.train.material[0]=w,this.train.material[1]=w,this.train.position.set(ce/2+13,11.2,-220),t.add(this.train)}const f=bn(2048,256,y=>{if(!ot)return Gy(at,y);y.fillStyle="rgba(120,70,120,0.55)";let R=0;for(;R<2048;){const w=Fe(40,120),M=Fe(50,170);y.fillRect(R,256-M,w,M),Math.random()<.25&&(y.beginPath(),y.arc(R+w/2,256-M,w/2.4,Math.PI,0),y.fill()),R+=w+Fe(0,20)}}),g=new I(new Rt(420,52),new ct({map:f,transparent:!0,fog:!1,depthWrite:!1}));g.position.set(0,18,-230),t.add(g);const b=ot||!hn;for(let y=0;y<Ja;y++){if(b)for(const R of[-1,1]){const w=this.scenery(R);w.position.z=-y*jn-Fe(0,3),this.props.push(w),t.add(w)}if(Tt&&b){const R=Id(-1,ce);R.position.x-=Fe(7,14),R.position.z=-y*jn-Fe(4,7),this.props.push(R),t.add(R)}if(b&&y%(ot?3:2)===0)for(const R of[-1,1]){const w=this.kerbProp(R);w.position.z=-y*jn-jn/2,this.props.push(w),t.add(w)}if(ot&&y%2===0){const R=new I(new ze(1.4,8.4,1.4),this.mats.concrete);R.position.set(ce/2+13,4.2,-y*jn),this.props.push(R),t.add(R)}if(b&&y%6===2){const R=Math.random()<.5?-1:1,w=ot?this.parked(R):Tt?kc(R,ce):Uc(R,ce);w.position.z=-y*jn-3,this.props.push(w),t.add(w)}if(y%(Tt?5:8)===1&&(b||$t)){const R=ot?this.bunting():Tt?Vy(ce):qy(ce);R.position.z=-y*jn,this.overhead.push(R),t.add(R)}}!b&&hn&&(this.nature=new ly(hn,hy(at,ce,{x0:Zi,w:es}),Fc?.55:Ht?.8:1),Wr(this.nature.group),t.add(this.nature.group)),this.kip=new qd("kip_run_sheet.webp?v=my99elic",6,3,18,22,1.75,268/360),t.add(this.kip.sprite),this.kipBackW=this.kip.sprite.scale.x,this.kipH=this.kip.sprite.scale.y,Ny&&(this.kip3d=new ky(1.45),t.add(this.kip3d.root));const m=new fa().load("kip_front.webp");m.colorSpace=At,this.kipFront=new Js(new Ki({map:m,transparent:!0,depthWrite:!1})),this.kipFront.center.set(.5,0),this.kipFront.scale.set(1.75*(242/354),1.75,1),this.kipFront.visible=!1,t.add(this.kipFront),this.kipShadow=new I(new bs(.55,24),new ct({color:0,transparent:!0,opacity:.22,depthWrite:!1})),this.kipShadow.rotation.x=-Math.PI/2,this.kipShadow.position.y=.02,t.add(this.kipShadow),this.melt=new qd("melt_chase_sheet.webp?v=my99elic",6,4,24,12,2.6,1.595),this.melt.sprite.material.opacity=.95,t.add(this.melt.sprite);const p=bn(64,64,y=>{const R=y.createRadialGradient(32,32,0,32,32,32);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(.35,"rgba(255,255,255,0.7)"),R.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=R,y.fillRect(0,0,64,64)}),_=bn(32,32,y=>{if($t){const R=y.createLinearGradient(0,16,32,16);R.addColorStop(0,"rgba(255,236,200,0)"),R.addColorStop(.5,"rgba(255,236,200,0.85)"),R.addColorStop(1,"rgba(255,236,200,0)"),y.fillStyle=R,y.fillRect(0,14,32,4);return}y.fillStyle=Tt?"#d98a2b":"#ffb3cf",y.beginPath(),y.ellipse(16,16,12,7,.6,0,Math.PI*2),y.fill()}),x=Ht?140:260,v=new Float32Array(x*3);for(let y=0;y<x;y++)v.set([Fe(-16,16),$t?Fe(.2,2.5):Fe(.3,9),Fe(-70,8)],y*3);const T=new bt;if(T.setAttribute("position",new Nt(v,3)),this.petals=new wo(T,new la({map:_,size:$t?.7:.32,transparent:!0,depthWrite:!1,alphaTest:$t?0:.1,opacity:$t?.7:1})),Tt&&(this.flies=sM(Ht?110:220,140),t.add(this.flies.points)),$t&&(this.worm=new fs(p),this.worm.onBreach=y=>{y<110&&this.nudge(.12),this.onWorm?.(y)},t.add(this.worm.group),new URLSearchParams(location.search).has("worm")&&this.worm.testSoon()),t.add(this.petals),Gr){const y=Ht?1100:2200,R=new Float32Array(y*3);for(let M=0;M<y;M++)R.set([Fe(-18,18),Fe(0,12),Fe(-80,8)],M*3);const w=new bt;w.setAttribute("position",new Nt(R,3)),this.snow=new wo(w,new la({map:p,size:.3,color:16777215,transparent:!0,opacity:.95,depthWrite:!1})),this.snow.userData.noShadow=!0,t.add(this.snow),this.petals.visible=!1}const E=bn(256,128,y=>{y.fillStyle=It.cloud;for(const[R,w,M]of[[70,80,40],[120,64,52],[175,80,40],[100,92,34],[150,94,34]])y.beginPath(),y.arc(R,w,M,0,Math.PI*2),y.fill()});for(let y=0;y<6;y++){const R=new I(new Rt(60,30),new ct({map:E,transparent:!0,fog:!1,depthWrite:!1,opacity:.85}));R.position.set(Fe(-160,160),Fe(40,80),-250),t.add(R),this.clouds.push(R)}Wr(t);for(const y of[this.grass.mesh,this.bushes.mesh,this.petals,this.snow,this.flies?.points])y?.layers.set(1);if(this.camera.layers.enable(1),this.water){this.camera.layers.enable(2),this.water.real.camera.layers.set(2);for(const y of[i,g,...this.clouds,...l])y.layers.enable(2);this.nature?.group.children.forEach(y=>y.userData.reflect&&y.layers.enable(2))}this.halo.rotation.x=-Math.PI/2,this.halo.visible=!1,t.add(this.halo),this.sparkMat=new Ki({map:p,color:16769658,transparent:!0,blending:Pi,depthWrite:!1}),this.planJourney(),this.composer=new Cy(this.renderer),this.composer.addPass(new Iy(this.scene,this.camera)),this.bloom=new gr(new te(256,256),.3,.45,.9),this.composer.addPass(this.bloom),this.speedPass=new lo(eM),this.composer.addPass(this.speedPass),this.rays=new lo(nM),this.composer.addPass(this.rays),this.grade=new lo(tM),this.composer.addPass(this.grade),this.composer.addPass(new Ly),Ht&&this.applyQuality()}plannedLevels=0;planJourney(){for(const e of this.placed)this.scene.remove(e.obj);this.placed=[],this.plan=[],this.travelled=0,this.plannedLevels=0,this.planLevel(),this.planLevel()}planLevel(){const e=this.plannedLevels++,t=e%So.length,n=So[t],i=e*Wi,r=(v,T,E)=>this.plan.push({at:v,make:T,side:E});r(i+(e===0?30:22),()=>({obj:ot?Cd(t,ce,e+1):Hd(at,ce,Ul[at][t],e+1,hn?()=>Td(at,8.4):void 0),len:2,side:0}));const a=(v,T)=>T*(ce/2+4.2+(v==="crypto"||v==="lottery"||v==="atm"?-1.8:5)),o=ot?n.landmarks:n.landmarks.filter(v=>Gd.includes(v)),c=o.filter((v,T)=>!(T>0&&Nc[o[T-1]]?.to===v)).length;let l=i+(e===0?90:50),h=0,u=1,d=0;o.forEach((v,T)=>{const E=T>0?o[T-1]:null,y=E&&Nc[E]?.to===v,R=y?u:(d+e)%2?1:-1,w=y?h+$a:l;if(y||(l+=(Wi-110)/c,d++),r(w,()=>{const M=ot?Rd(v,R):Vd(at,v,R);return M.group.position.x=a(v,R),{obj:M.group,animate:M.animate,len:M.length,side:R}},R),y&&E){const M=Nc[E].good;r(w-$a/2,()=>{const L=this.pairLink(a(E,R),a(v,R),M);return L.obj.userData.cue=E,{obj:L.obj,animate:L.animate,len:1,side:0}})}h=w,u=R});const f=v=>this.plan.some(T=>Math.abs(T.at-v)<16)||t===0&&v>i+70&&v<i+250;for(let v=i+25;v<i+Wi-40;v+=70)t===1&&v>i+115&&v<i+275||f(v)||r(v+Fe(0,6),()=>{const T=Math.random()<.5?-1:1;if(!ot)return{obj:Math.random()<.55?Tt?kc(T,ce):Uc(T,ce):Tt?Dd(T,ce,!1):Fd(T,ce),len:3,side:T};const E=wn(Gr?["snowman","gifts","snowman","chai_cart","kiosk","bus_stop","dog"]:["chai_cart","kiosk","bus_stop","postbox","planters","dog","dog"]),y=T<0?.55:-.55,R=(E==="postbox"?null:cn(E,y))??new ve;return R.children.length||R.add(ps("postbox",T)),R.position.set(T*(ce/2+(E==="dog"?1.3:E==="bus_stop"?3.4:2.4)),.25,0),{obj:R,len:3,side:T}});if(ot&&t===0){const v=this.plan.filter(E=>E.at>=i&&E.at<i+Wi),T=(E,y)=>v.some(R=>R.side===y&&Math.abs(R.at-E)<14);for(let E=i+80;E<i+240;E+=7)for(const y of[-1,1])T(E,y)||r(E,()=>({obj:this.bazaarStall(y),len:6,side:y}))}if(Gr){for(let v=i+40,T=0;v<i+Wi-45;v+=110,T++){if(this.plan.some(y=>y.side!==void 0&&Math.abs(y.at-v)<14)||t===1&&v>i+115&&v<i+275)continue;const E=T%2?-1:1;r(v,()=>this.heroTree(E),E)}for(let v=i+55,T=0;v<i+Wi-50;v+=40,T++){if(f(v)||t===1&&v>i+115&&v<i+275)continue;const E=T%2?1:-1;r(v,()=>{const y=cn("xmas_tree")??new ve;return y.position.set(E*(ce/2+2.6),.25,0),{obj:y,len:3,side:E}})}}const g=v=>!this.plan.some(T=>T.side!==void 0&&Math.abs(T.at-v)<14)&&!(t===1&&v>i+120&&v<i+280)&&v>i+45,b=v=>{for(let T=v;T<i+Wi-60;T+=9)if(g(T))return T;return-1},m=b(i+(t===1?290:265));m>0&&ot&&Vs("overpass")?r(m,()=>({obj:cn("overpass"),len:6,side:3}),3):m>0&&!ot&&r(m,()=>Dc(at,ce)??(Tt?Nd(ce):Bd(ce)),3);const p=b(i+(t===1?80:150));p>0&&ot&&Vs("ropeway")?r(p,()=>this.ropeway(),3):p>0&&!ot&&r(p,()=>Dc(at,ce)??(Tt?kd(ce):Od(ce)),3);const _=t===1||e===0&&jd,x=e===0&&jd?i+60:i+140;if(_)for(let v=x,T=0;v<x+120;v+=8,T++){const E=T===0?"in":v+8>=x+120?"out":null;r(v,()=>({obj:ot?this.tunnelBay(E):Tt?Ud(E,ce):zd(E,ce),len:8,side:2}))}this.plan.sort((v,T)=>v.at-T.at)}ropeway(){const e=cn("ropeway"),t=[];for(const[c,l]of[[1,0],[1,60],[-1,25],[-1,85]]){const h=cn("gondola");h&&(e.add(h),t.push({o:h,lane:c,off:l}))}const n=9,i=10.8,r=3.8,a=c=>n-.4-(Math.abs(c)<i?.7*(1-(c/i)**2):-.4*((Math.abs(c)-i)/49.2)),o=c=>{for(const l of t){const h=((c*2.6*l.lane+l.off)%120+120)%120-60;l.o.position.set(h,a(h)-r,l.lane*-1.2),l.o.rotation.z=Math.sin(c*1.3+l.off)*.04}};return o(0),{obj:e,animate:o,len:6,side:3}}heroTree(e){const t=new ve,n=cn("xmas_tree_big");n&&t.add(n);const i=new Js(new Ki({map:this.sparkMat.map,color:16769162,transparent:!0,depthWrite:!1,blending:Pi}));return i.position.y=6.25,i.scale.setScalar(2.2),t.add(i),t.position.set(e*(ce/2+7.2),0,0),{obj:t,animate:a=>{const o=.75+Math.sin(a*5+e)*.25;i.material.opacity=o,i.scale.setScalar(2+o*.8)},len:6,side:e}}bazaarStall(e){const t=new ve,n=new I(new ln(2.4,.9,6,2,.12),this.mats.wood);n.position.set(0,.75,0),t.add(n);const i=bn(256,32,o=>{const c=wn([["#e23c3c","#fff4dc"],["#14b8a6","#fff4dc"],["#2f6fd6","#fff4dc"],["#f28c28","#fff4dc"]]);for(let l=0;l<8;l++)o.fillStyle=c[l%2],o.fillRect(l*32,0,32,32)}),r=new I(new ze(3.4,.12,6.4),new Ae({map:i,roughness:.8}));r.position.set(-e*.5,2.9,0),r.rotation.z=e*.18,t.add(r);for(const o of[-2.9,2.9]){const c=new I(new Ct(.05,.05,2.4,6),this.mats.dark);c.position.set(-e*1.1,1.9,o),t.add(c)}const a=[16734780,16758311,9159498,16748349,16769126,15753874,16777215];for(let o=0;o<6;o++){const c=new I(new Ct(.42,.32,.35,12),this.mats.trunk),l=-2.5+o;c.position.set(Fe(-.5,.5),1.38,l),t.add(c);const h=wn(a);for(let u=0;u<4;u++){const d=new I(new Qi(.16,1),this.colMat(h,.7));d.position.set(c.position.x+Fe(-.2,.2),1.62+Fe(0,.12),l+Fe(-.2,.2)),t.add(d)}}return t.position.x=e*(ce/2+2.2),Bt(t)}colCache=new Map;colMat(e,t){const n=`${e}|${t}`;let i=this.colCache.get(n);return i||this.colCache.set(n,i=new Ae({color:e,roughness:t})),i}pairLink(e,t,n){const i=new ve,r=new ip(new S(e,6,$a/2-2),new S((e+t)/2,12,0),new S(t,6,-$a/2+2)),a=new Ae({color:n?16766282:9133302,emissive:n?12092939:7153881,emissiveIntensity:.8,transparent:!0,opacity:n?1:.75}),o=[];for(let l=0;l<12;l++){const h=new I(n?new Ct(.35,.35,.1,16):new Jt(.45,12,8),a);n&&(h.rotation.x=Math.PI/2),h.userData.noShadow=!0,o.push(h),i.add(h)}const c=l=>o.forEach((h,u)=>{const d=(u/o.length+l*.25)%1;h.position.copy(r.getPoint(d)),n?h.rotation.z=l*4+u:h.scale.setScalar(.7+Math.sin(l*3+u)*.3)});return c(0),{obj:i,animate:c}}cues=[];focusK=0;focusObj=null;tunnelTiles;hillMats;tunnelBay(e){const t=new ve;this.tunnelTiles??=bn(256,256,l=>{l.fillStyle="#e8efe9",l.fillRect(0,0,256,256),l.strokeStyle="#b9c7bf",l.lineWidth=3;for(let h=0;h<=256;h+=32)l.beginPath(),l.moveTo(0,h),l.lineTo(256,h),l.stroke(),l.beginPath(),l.moveTo(h,0),l.lineTo(h,256),l.stroke();l.fillStyle="#14b8a6",l.fillRect(0,150,256,22),l.fillStyle="#f6c94c",l.fillRect(0,176,256,8)});const n=new Ae({map:this.tunnelTiles,roughness:.6}),i=ce/2+1.3;for(const l of[-1,1]){const h=new I(new ze(.6,6.2,8.05),n);h.position.set(l*i,3.1,0),t.add(h);const u=new I(new ln(1,.35,8.05,2,.1),this.mats.concrete);u.position.set(l*(i-.8),.18,0),t.add(u)}const r=new I(new ln(i*2+.6,.8,8.05,2,.2),this.mats.concrete);r.position.y=6.5,t.add(r);for(const l of[-2.4,0,2.4]){const h=new I(new ze(.35,.08,6.5),this.mats.bulb);h.position.set(l,6.06,0),h.userData.noShadow=!0,t.add(h)}this.hillMats??={earth:new Ae({color:9420643,roughness:1}),grass:new Ae({color:8175450,roughness:1}),stone:new Ae({color:3051418,roughness:.85})};const a=this.hillMats,o=26;for(const l of[-1,1]){const h=new I(new ze(o,7.4,8.05),a.earth);h.position.set(l*(i+.3+o/2),3.7,0),t.add(h)}const c=new I(new ln(i*2+o*2+.6,1.2,8.05,2,.4),a.grass);c.position.y=7.4,t.add(c);for(let l=0;l<4;l++){const h=new I(new Qi(Fe(1,1.8),1),this.mats.leaf);h.position.set((Math.random()<.5?-1:1)*Fe(i+2,i+o-2),8.2,Fe(-3,3)),h.scale.y=.75,t.add(h)}if(e){const l=e==="in"?4:-4,h=new I(new ln(i*2+3.6,2.4,1.4,3,.5),a.stone);h.position.set(0,7.3,l),t.add(h);for(const u of[-1,1]){const d=new I(new ln(1.6,7.6,1.4,3,.4),a.stone);d.position.set(u*(i+.9),3.8,l),t.add(d);const f=new I(new ze(o,9.5,.6),a.earth);f.position.set(u*(i+1.7+o/2),3.6,l+(e==="in"?2.4:-2.4)),f.rotation.x=e==="in"?-.55:.55,t.add(f);const g=new I(new ln(o,1.2,1.2,2,.3),a.stone);g.position.set(u*(i+1.7+o/2),.6,l+(e==="in"?4.4:-4.4)),t.add(g)}if(e==="in"){const u=Kt("🚇 CITY SUBWAY","#154b53","#f6c94c",7,1.2);u.position.set(0,7.3,l+.75),t.add(u)}}return t}faceCamera(){const e=this.camera.position.x,t=this.camera.position.z,n=i=>{for(const r of i.children)r.userData.billboard&&(r.rotation.y=Math.atan2(e-i.position.x,t-i.position.z))};for(const i of this.props)n(i);for(const i of this.placed)n(i.obj)}updateJourney(e,t){this.travelled+=e,this.plannedLevels*Wi-this.travelled<400&&this.planLevel();let n=1;for(;this.plan.length&&this.plan[0].at-this.travelled<175&&(n-- >0||this.plan[0].at-this.travelled<110);){const i=this.plan.shift(),r=i.make();if(Wr(r.obj),r.obj.position.z=-(i.at-this.travelled),this.scene.add(r.obj),this.placed.push({at:i.at,obj:r.obj,animate:r.animate,len:r.len,side:r.side}),r.len>=6)for(const a of this.props)a.userData.side!==void 0&&(r.side===2||a.userData.side===r.side)&&Math.abs(a.position.z-r.obj.position.z)<r.len/2+5&&(a.visible=!1)}for(const i of this.placed){i.obj.position.z+=e,i.animate?.(t);const r=i.obj.userData.cue;r&&i.obj.position.z>-38&&(i.obj.userData.cue=void 0,this.cues.push({kind:r,obj:i.obj}))}for(const i of this.placed){if(i.side===0)continue;const r=i.obj.position.z;if(r<-190||r>20)continue;const a=i.len/2+(i.side===2?4:3);for(const o of this.props)!o.visible||Math.abs(o.position.z-r)>a||!(i.side>=2||Math.sign(o.position.x)===i.side)||(o.userData.side===void 0||i.len>=6)&&(o.visible=!1);if(i.side===2){for(const o of this.overhead)o.visible&&Math.abs(o.position.z-r)<a&&(o.visible=!1);for(const o of this.placed)o.side!==2&&o.obj.visible&&Math.abs(o.obj.position.z-r)<a&&(o.obj.visible=!1)}}this.faceCamera();for(const i of this.placed.filter(r=>r.obj.position.z>30))this.scene.remove(i.obj);this.placed=this.placed.filter(i=>i.obj.position.z<=30)}quality=Fc?1:yp?2:Ht?3:4;ftAvg=16;qTimer=0;climbs=0;baseRatio=Math.min(window.devicePixelRatio,Ht?1.5:2);adapt(e){this.ftAvg+=(Math.min(e*1e3,100)-this.ftAvg)*.12,this.qTimer+=e,!(this.qTimer<(this.ftAvg>26?.5:1.2))&&(this.ftAvg>21&&this.quality>0?(this.quality--,this.qTimer=0,this.applyQuality()):this.ftAvg<13&&this.quality<4&&this.qTimer>8&&this.climbs<2&&(this.climbs++,this.quality++,this.qTimer=0,this.applyQuality()))}applyQuality(){const e=this.quality,t=e>=4?this.baseRatio:e===3?Math.min(this.baseRatio,1.25):1;this.renderer.setPixelRatio(t),this.composer.setPixelRatio(t),this.bloom.enabled=e>=3,this.rays.enabled=e>=4,this.speedPass.enabled=e>=2,this.renderer.shadowMap.autoUpdate=e>=2||e===1&&!Fc,this.grass.mesh.visible=e>=(Ht?3:2),this.bushes.mesh.visible=(ot||!hn)&&e>=(Ht?2:1),this.nature?.setDensity(e<=0?.6:e===1?.8:1),this.drawDist=e<=1?120:e===2?160:1/0;const n=this.scene.fog;n.near=Math.min(It.fogNear,this.drawDist*.35),n.far=Math.min(It.fogFar,this.drawDist+8),this.grade.uniforms.uRich.value=e>=1?1:.5;const i=this.petals.geometry.attributes.position.count;if(this.petals.geometry.setDrawRange(0,e>=2?i:Math.floor(i/3)),this.snow){const r=this.snow.geometry.attributes.position.count;this.snow.geometry.setDrawRange(0,e>=3?r:Math.floor(e===2?r/2:r/3))}if(Fl.value=e>=2?1:0,this.water&&(this.water.real.visible=e>=3,this.water.fake.visible=e<3),this.flies){const r=this.flies.points.geometry.attributes.position.count;this.flies.points.geometry.setDrawRange(0,e>=2?r:Math.floor(r/2))}this.renderer.shadowMap.needsUpdate=!0,this.resize(window.innerWidth,window.innerHeight)}async warmup(){const e=new ve;e.position.set(0,0,-25);const t=a=>a&&e.add(a),n=["casino","lottery","mall","bank","atm","loans","exchange","etf","gold","sipTower","crypto","busStop","cafe"];for(const a of ot?n:Gd)try{t(ot?Rd(a,1).group:Vd(at,a,1).group)}catch{}for(const a of Object.keys(kl))t(cn(a));for(const a of["coin","gate","sale","fee","scooter","magnet","shield","sip","chasm"])try{t(this.make(a,0,"WARM"))}catch{}if(t(ot?Cd(0,ce):Hd(at,ce,Ul[at][0],1,hn?()=>Td(at,8.4):void 0)),!ot){for(let a=0;a<Si.length;a++)t(this.make("scooter",a));t(Tt?Ud("in",ce):zd("in",ce)),t((Dc(at,ce)??(Tt?Nd(ce):Bd(ce))).obj),t((Tt?kd(ce):Od(ce)).obj),t(Tt?kc(1,ce):Uc(1,ce))}const i=this.water?[this.water.real.visible,this.water.fake.visible]:null;this.water&&(this.water.real.visible=this.water.fake.visible=!0),Wr(e),this.scene.add(e),e.traverse(a=>{const o=a.material;if(o)for(const c of Array.isArray(o)?o:[o])for(const l of Object.values(c))l instanceof Ot&&this.renderer.initTexture(l)});try{await this.renderer.compileAsync(this.scene,this.camera)}catch{}const r=[this.bloom.enabled,this.rays.enabled,this.speedPass.enabled];this.bloom.enabled=this.rays.enabled=this.speedPass.enabled=!0,this.composer.render(),[this.bloom.enabled,this.rays.enabled,this.speedPass.enabled]=r,this.water&&i&&([this.water.real.visible,this.water.fake.visible]=i),this.scene.remove(e)}resize(e,t){this.renderer.setSize(e,t,!1),this.composer?.setSize(e,t),this.composer?.setPixelRatio(this.renderer.getPixelRatio()),this.camera.aspect=e/t,this.flies&&(this.flies.uniforms.uPR.value=this.renderer.getPixelRatio()*(t/900)),this.camera.fov=e/t<.8?74:60,this.camera.updateProjectionMatrix()}coinMat;coinGeometry;coinGeo(){if(this.coinGeometry)return this.coinGeometry;const e=new Ct(.42,.42,.1,28).toNonIndexed(),t=e.getAttribute("normal"),n=new Float32Array(t.count*3);for(let i=0;i<t.count;i++){const r=Math.abs(t.getY(i))<.5;n.set(r?[.86,.66,.2]:[1,1,1],i*3)}return e.setAttribute("color",new Nt(n,3)),e.clearGroups(),this.coinGeometry=e}drawDist=1/0;kipH=1.75;km={stride:0,lean:0,leanV:0,sq:0,sqV:0,lag:0,lagV:0,knock:0,knockV:0,wasAir:!1,wasHurt:!1,prevX:0,airT:0};kipMotion(e,t,n,i){const r=this.km;i=Math.min(i,1/20);const a=(R,w,M,L,H)=>(w+=(L*(M-R)-H*w)*i,[R+w*i,w]),o=e.timeScale??1,c=n>.001,l=e.speed/16,h=22*Math.pow(l,.55);c||(r.stride+=i*h*o),this.kip.set(Math.floor(r.stride));const u=r.stride/18*Math.PI*2,d=Math.sin(u*2),f=.03*Math.min(1.6,l),g=c?0:Math.abs(d)*(.05+.03*Math.min(1,l-1))*o,b=c?0:Math.sin(u)*.035,m=c?0:Math.sin(u)*.035,p=(t-r.prevX)/Math.max(i,1e-4),_=(p-r.lag)/Math.max(i,1e-4);r.prevX=t,r.lag=p;const x=-p*.02-Math.max(-60,Math.min(60,_))*.0022-Kn.value.x*120;[r.lean,r.leanV]=a(r.lean,r.leanV,x,160,25.3);const v=.04*Math.min(1.5,l-1)+(e.burstT>0?.04:0);c&&!r.wasAir&&(r.sq=-.22,r.sqV=3.2,r.airT=0),c&&(r.airT+=i),!c&&r.wasAir&&(r.sq=-.26,r.sqV=-.6),r.wasAir=c;const T=e.hurtT>.15;T&&!r.wasHurt&&(r.leanV+=(Math.random()<.5?-1:1)*9,r.sqV-=2.4,r.knockV+=6),r.wasHurt=T,[r.knock,r.knockV]=a(r.knock,r.knockV,0,60,9),[r.sq,r.sqV]=a(r.sq,r.sqV,c?.06:0,150,13);const E=1+r.sq+(c?0:d*f*.5)-v*.5,y=1/Math.sqrt(Math.max(.5,E));return{x:b,y:g+Math.min(0,r.sq)*.35,z:r.knock*.4,roll:r.lean+m,sx:y*(1+v*.3),sy:E}}cullFar(){const e=-this.drawDist,t=(n,i)=>{n.userData.far!==i&&(n.userData.far=i,n.traverse(r=>i?r.layers.disable(0):r.layers.enable(0)))};for(const n of this.props)t(n,n.position.z<e);for(const n of this.overhead)t(n,n.position.z<e);for(const n of this.placed)t(n.obj,n.obj.position.z-n.len/2<e)}realGround(e,t){const n=hn.ground,i=(l,h,u,d)=>{const f=l.clone();return f.repeat.set(h/d,u/d),f};this.roadTile=3.5;const r=i(n.trail.map,ce,300,this.roadTile),a=i(n.trail.normal,ce,300,this.roadTile);a.offset=r.offset;const o=e.material;Object.assign(o,{map:r,normalMap:a,roughness:1,color:new le($t?15785156:13814720)}),o.normalScale.set(1.2,1.2),o.needsUpdate=!0,this.roadTex=r,this.sideTile=4;const c=new te;for(const l of t){const u=l.geometry.type==="BoxGeometry"?5:60,d=l.material,f=i(n.soil.map,u,300,this.sideTile),g=i(n.soil.normal,u,300,this.sideTile);f.offset=c,g.offset=c,Object.assign(d,{map:f,normalMap:g,roughness:1,color:new le($t?16777215:10464902)}),d.needsUpdate=!0}this.sideTex=new Ot,this.sideTex.offset=c}natureBlocks(){const e=[];for(const t of this.ents.values())t.userData.gap&&t.visible&&e.push({z0:t.position.z-14,z1:t.position.z+3,side:0,reach:1e3});for(const t of this.placed){const n=t.obj.position.z;n<-230||n>30||(t.side===2?e.push({z0:n-t.len/2-4,z1:n+t.len/2+4,side:0,reach:ce/2+14}):t.side!==0&&t.len>=4&&e.push({z0:n-t.len/2-3,z1:n+t.len/2+3,side:t.side,reach:ce/2+16}))}return e}scenery(e){return Tt?Id(e,ce,e>0):$t?jy(e,ce):this.building(e)}kerbProp(e){return Tt?Dd(e,ce,e>0):$t?Fd(e,ce):this.sideProp(e)}ambient(e,t,n){if(this.water){const i=this.water.uniforms;i.uTime.value=t%1e3,i.uScroll.value=(i.uScroll.value+e)%2e3}if(this.flies){const i=this.flies.uniforms;i.uTime.value=t%1e3,i.uScroll.value=(i.uScroll.value+e)%i.uLen.value}this.worm&&(this.worm.narrow=this.camera.aspect<.8,this.worm.update(n,e))}building(e){const t=new ve,n=Fe(6,9),i=Fe(5,13),r=7,a=wn(["#f4a6a6","#9ed9cf","#ffd98a","#b9a3e3","#f7c59f","#a8d5a2","#f2b5d4","#8ecae6"]),o=bn(256,256,b=>{b.fillStyle=a,b.fillRect(0,0,256,256),b.fillStyle="rgba(0,0,0,0.06)";for(let m=0;m<40;m++)b.fillRect(Math.random()*256,Math.random()*256,30,30);for(let m=16;m<256;m+=64)for(let p=20;p<256;p+=64){const _=Math.random()<.3;b.fillStyle=_?"#ffe6a3":"#3e4a63",b.fillRect(p,m,26,34),b.fillStyle="rgba(255,255,255,0.5)",b.fillRect(p-4,m+34,34,4)}});o.wrapS=o.wrapT=Ln,o.repeat.set(n/4,i/4);const c=new I(new ln(n,i,r,3,.45),new Ae({map:o,roughness:.95}));c.position.set(0,i/2,0),t.add(c);const l=-e*(n/2);for(let b=5;b<i-1;b+=3){if(Math.random()<.55){const m=Fe(1.6,3),p=Fe(-2,2),_=new I(new ze(.9,.12,m),this.mats.concrete);_.position.set(l-e*.45,b,p),t.add(_);const x=new I(new ze(.06,.7,m),this.mats.rail);if(x.position.set(l-e*.88,b+.4,p),t.add(x),Math.random()<.5){const v=new I(new ze(.04,.5,.5),this.colMat(wn([14826556,3108822,16762941,14239471]),1));v.position.set(l-e*.9,b+.55,p+Fe(-.5,.5)),t.add(v)}}if(Math.random()<.4){const m=new I(new ze(.5,.45,.8),this.mats.white);m.position.set(l-e*.25,b+1.3,Fe(-2.8,2.8)),t.add(m)}}const h=new I(new Rt(r*.75,2.3),this.mats.shutter);if(h.position.set(l-e*.01,1.2,0),h.rotation.y=-e*Math.PI/2,t.add(h),Math.random()<.45){const b=new I(new ze(1.2,.8,2.6),this.mats.wood);b.position.set(l-e*1.4,.65,Fe(-1.5,1.5)),t.add(b);const m=[16734780,16758311,9159498,16748349,16769126];for(let p=0;p<9;p++){const _=new I(new Jt(.17,8,6),this.colMat(wn(m),.6));_.position.set(b.position.x+Fe(-.4,.4),1.15,b.position.z+Fe(-1.1,1.1)),t.add(_)}}const u=wn([14826556,2071139,3108822,15895592,9133302]),d=new I(new ze(.12,.5,r*.86),this.colMat(u,.7));d.position.set(-e*(n/2+.75),2.75,0),d.rotation.z=e*.9,t.add(d);const f=wn(["CHAI","KIRANA","SWEETS","MOBILE","TAILOR","MEDICAL","PAAN","BOOKS","DOSA","JUICE"]),g=new I(new Rt(r*.7,.9),new Ae({map:Vr(f,wn(["#1e2a3a","#7a1f3d","#0f5f4a","#5a3d9a"]),"#ffe27a"),roughness:.6}));if(g.position.set(-e*(n/2+.02),3.6,0),g.rotation.y=-e*Math.PI/2,t.add(g),Math.random()<.7){const b=new I(new Ct(.8,.8,1.3,14),this.mats.tank);b.position.set(Fe(-n/4,n/4),i+.65,Fe(-1.5,1.5)),t.add(b)}return t.position.x=e*(ce/2+5+n/2),t.userData.side=e,Bt(t)}lamp(e){const t=new ve,n=new I(new Ct(.08,.1,5,8),this.mats.lamp);n.position.y=2.5,t.add(n);const i=new I(new ze(1.2,.08,.08),this.mats.lamp);i.position.set(-e*.6,5,0),t.add(i);const r=new I(new Jt(.18,10,8),this.mats.bulb);r.position.set(-e*1.15,4.85,0),t.add(r);for(const a of[0,.35,.7]){const o=[];for(let c=0;c<=12;c++){const l=c/12;o.push(new S(0,5.6-a-Math.sin(l*Math.PI)*.9,-l*jn*2))}t.add(new ko(new bt().setFromPoints(o),this.mats.wire))}return t.position.x=e*(ce/2+1.2),t}tree(e){const t=new ve,n=Math.random()<.6,i=new I(new Ct(.16,.28,3,7),this.mats.trunk);i.position.y=1.5,i.rotation.z=Fe(-.12,.12),t.add(i);const r=n?wn([this.mats.pink,this.mats.pink2]):this.mats.leaf;for(let a=0;a<5;a++){const o=new I(new Qi(Fe(.9,1.5),1),r);o.position.set(Fe(-1,1)-e*.6,Fe(3.1,4.3),Fe(-1,1)),o.scale.y=.8,t.add(o)}return t.position.x=e*(ce/2+1.7),t}sideProp(e){if(Math.random()<.18)return this.lamp(e);const n=wn(["tree_flower","tree_flower","tree_street","tree_compact","tree_palm","lamp","signal","planter"]),i=cn(n,e<0?.4:-.4)??new ve;return i.children.length||i.add(ps({tree_flower:"treeFlower",tree_street:"treeStreet",tree_compact:"treeCompact",tree_palm:"treePalm",lamp:"lamp",signal:"signal",planter:"planter"}[n],e)),i.position.set(e*(ce/2+(n.startsWith("tree")?2.6:1.4)),.25,0),i}parked(e){if(Math.random()<.55)return new ve;const n=this.cow();return n.rotation.y=e<0?.25:-.25,n.position.set(e*(ce/2+3.4),.25,0),n}auto(){const e=new ve,t=this.mats.autoGreen,n=this.mats.autoYellow,i=new I(new ln(1.3,.55,2,2,.18),t);i.position.y=.55,e.add(i);const r=new I(new ze(.9,.9,.5),t);r.position.set(0,.95,-1.05),e.add(r);const a=new I(new ln(1.4,.18,2,2,.08),n);a.position.y=2,e.add(a);const o=new I(new ze(1.36,1.15,.12),n);o.position.set(0,1.4,.95),e.add(o);for(const h of[-.62,.62]){const u=new I(new ze(.07,1.2,.07),this.mats.dark);u.position.set(h,1.4,-.75),e.add(u)}const c=new I(new ze(1.1,.6,.04),this.mats.glass);c.position.set(0,1.6,-.78),e.add(c);const l=new I(new Jt(.12,10,8),this.mats.bulb);l.position.set(0,1,-1.32),e.add(l);for(const[h,u]of[[0,-1],[-.6,.65],[.6,.65]]){const d=new I(new Ct(.28,.28,.18,14),this.mats.dark);d.rotation.z=Math.PI/2,d.position.set(h,.28,u),e.add(d)}return e}cow(){const e=new ve,t=new I(new ln(.8,.8,1.7,2,.3),this.mats.cow);t.position.y=1,e.add(t);const n=new I(new ze(.5,.5,.6),this.mats.cow);n.position.set(0,1.35,-1.05),e.add(n);for(const i of[-.15,.15]){const r=new I(new vn(.06,.3,6),this.mats.white);r.position.set(i,1.7,-1.05),e.add(r)}for(const[i,r]of[[-.28,-.6],[.28,-.6],[-.28,.6],[.28,.6]]){const a=new I(new ze(.16,.7,.16),this.mats.cow);a.position.set(i,.35,r),e.add(a)}return e}bunting(){const e=new ve,t=ce+9,n=18,i=[14826556,16762941,2274675,3108822,15895592,14239471],r=new bt().setFromPoints([new S(-.28,0,0),new S(.28,0,0),new S(0,-.5,0)]);for(let a=0;a<n;a++){const o=-t/2+(a+.5)*(t/n),c=1.1*(1-Math.pow(2*o/t,2)),l=new I(r,new ct({color:i[a%i.length],side:Ut}));l.position.set(o,7.2-c,0),e.add(l)}return e}make(e,t,n=""){const i=this.pools[e]??=[],r=e==="chasm"||e==="scooter"||e==="gate"?void 0:i.pop();if(r)return r.visible=!0,r;const a=new ve;switch(e){case"coin":{if(Gr&&t%4===0&&Vs("gifts")){const c=new ve;c.rotation.x=Math.PI/2,c.position.y=.85,c.name="spin";const l=cn("gifts");l.scale.setScalar(.62),l.rotation.x=-Math.PI/2,l.position.z=.3,c.add(l),a.add(c);break}const o=new I(this.coinGeo(),this.coinMat??=Object.assign(this.mats.coin.clone(),{vertexColors:!0}));o.userData.noShadow=!0,o.rotation.x=Math.PI/2,o.position.y=.85,o.name="spin",a.add(o);break}case"gate":{const o=xi*.95,c=(Vs("gate_"+n)?cn("gate_"+n):null)??cn("gate_bank");if(c){a.add(c);const u=n==="fno"?this.fnoGlow??=Object.assign(this.mats.gateGlow.clone(),{color:new le(16734830)}):this.mats.gateGlow,d=new I(new Rt(o-.1,3),u);d.position.set(0,1.62,-.3),d.name="glow",a.add(d);break}for(const u of[-1,1]){const d=new I(new ze(.3,3.4,.3),this.mats.gate);d.position.set(u*o/2,1.7,0),a.add(d)}const l=new I(new ze(o+.4,.9,.25),[this.mats.gate,this.mats.gate,this.mats.gate,this.mats.gate,new ct({map:this.signs.invest}),this.mats.gate]);l.position.y=3.6,a.add(l);const h=new I(new Rt(o-.1,3.2),this.mats.gateGlow);h.position.y=1.65,h.name="glow",a.add(h);break}case"sale":{const o=new I(new ln(1.9,1.1,1.3,2,.15),this.mats.wood);o.position.y=.95,a.add(o);const c=new I(new ze(2.2,.15,1.6),this.mats.red);c.position.y=2.6,a.add(c);for(const h of[-1,1]){const u=new I(new Ct(.05,.05,1.6,6),this.mats.dark);u.position.set(h*.95,1.8,.5),a.add(u)}const l=new I(new Rt(2.1,.55),new ct({map:this.signs.sale}));l.position.set(0,3,.8),a.add(l);for(let h=0;h<5;h++){const u=new I(new ze(.35,.3,.35),new Ae({color:wn([16739226,7067391,16765286,10980346])}));u.position.set(-.7+h*.35,1.65,Fe(-.3,.3)),a.add(u)}break}case"fee":{const o=ot?cn("fee_casino"):null;if(o){a.add(o);break}for(const h of[-1,1]){const u=new I(new ze(.18,1,.18),this.mats.dark);u.position.set(h*1.05,.5,0),a.add(u)}const c=new I(new ze(2.3,.28,.16),new Ae({map:this.bars}));c.position.y=.78,a.add(c);const l=new I(new Rt(.9,.34),new ct({map:this.signs.fee}));l.position.set(0,1.15,.09),a.add(l);break}case"chasm":{if(!ot){const h=new I(new Rt(34,11),Xd);if(h.rotation.x=-Math.PI/2,h.position.set(0,.02,-5.5),h.renderOrder=-1,h.userData.noShadow=!0,a.add(h),Tt)a.add(Wy(ce));else{const d=Xy();a.add(d.obj),a.userData.anim=f=>d.animate(f)}for(const d of[-1,1]){const f=new I(new ze(.5,7,.5),F(Tt?6045744:9060130,.9));f.position.set(d*(ce/2+.7),3.5,7),a.add(f)}const u=Kt("EMERGENCY FUND JUMP","#b8452c","#fff4dc",ce+1.2,2,{sub:`SAVE ₹${n} THIS STAGE TO CLEAR IT`});u.position.set(0,6.6,7),a.add(u),a.userData.gap=!0;break}if(Vs("flyover_break")){const h=new I(new Rt(34,11),Xd);h.rotation.x=-Math.PI/2,h.position.set(0,.02,-5.5),h.renderOrder=-1,h.userData.noShadow=!0,a.add(h);const u=cn("flyover_break");u&&a.add(u);for(const f of[-1,1]){const g=new I(new ze(.5,7,.5),this.mats.dark);g.position.set(f*(ce/2+.7),3.5,7),a.add(g)}const d=Kt("EMERGENCY FUND JUMP","#b8452c","#fff4dc",ce+1.2,2,{sub:`SAVE ₹${n} THIS STAGE TO CLEAR IT`});d.position.set(0,6.6,7),a.add(d),a.userData.gap=!0;break}const o=new I(new ze(ce,.5,6),new Ae({color:15909424,roughness:.8}));o.position.set(0,.25,4.2),o.rotation.x=-.12,a.add(o);const c=new I(new ze(ce+.4,.2,11),new ct({color:1708070}));c.position.set(0,.03,-5.5),c.userData.noShadow=!0,a.add(c);for(const h of[.2,-11]){const u=new I(new ze(ce+.6,.6,.6),new Ae({color:10129286,roughness:1,flatShading:!0}));u.position.set(0,.15,h),a.add(u)}for(const h of[-1,1]){const u=new I(new ze(.5,7,.5),this.mats.dark);u.position.set(h*(ce/2+.7),3.5,7),a.add(u)}const l=Kt("EMERGENCY FUND JUMP","#b8452c","#fff4dc",ce+1.2,2,{sub:`SAVE ₹${n} THIS STAGE TO CLEAR IT`});l.position.set(0,6.6,7),a.add(l);break}case"magnet":case"shield":case"sip":{const o={magnet:14826556,shield:3108822,sip:1357990}[e],c=new I(new Jt(.55,20,16),new Ae({color:o,emissive:o,emissiveIntensity:.9,transparent:!0,opacity:.85}));c.position.y=1.1,c.name="spin",c.userData.noShadow=!0,a.add(c);const l=new Js(new Ki({map:Vr({magnet:"🧲",shield:"🛡️",sip:"🔁"}[e],"rgba(0,0,0,0)","#ffffff",128,128,"Apple Color Emoji"),transparent:!0,depthWrite:!1}));l.scale.setScalar(.8),l.position.y=1.1,a.add(l);const h=new I(new Bn(.75,.06,8,32),new ct({color:16777215}));h.position.y=1.1,h.name="ring",a.add(h);break}case"scooter":{if(!ot){const b=Si[t%Si.length],m=dy(at,b)??Yy(at,b),p=new Pt().setFromObject(m.obj);m.obj.position.z=.6-p.max.z,a.add(m.obj),m.anim&&(a.userData.anim=m.anim);break}let o=Jy??Si[t%Si.length];Gr&&o==="rider"&&Vs("rider_xmas")&&(o="rider_xmas");const c=ny(o);if(c){const b=new Pt().setFromObject(c).getSize(new S).z;c.position.z=-b/2+.6,a.add(c);break}if(t%2===0){a.add(ps("auto",1));break}const l=[3108822,14826556,16119285,2274675][t%4],h=new Ae({color:l,roughness:.35,metalness:.2}),u=new I(new ln(.55,.55,1.5,2,.2),h);u.position.y=.6,a.add(u);const d=new I(new ze(.5,.9,.25),h);d.position.set(0,.95,-.7),a.add(d);for(const b of[-.65,.6]){const m=new I(new Bn(.26,.1,8,16),this.mats.dark);m.rotation.y=Math.PI/2,m.position.set(0,.3,b),a.add(m)}const f=new I(new ha(.26,.6,4,8),new Ae({color:wn([15909198,6000111,15167313,2792847])}));f.position.set(0,1.45,.15),a.add(f);const g=new I(new Jt(.24,12,10),new Ae({color:2238513,roughness:.3}));g.position.set(0,2,.12),a.add(g);break}}return a}burst(e,t=8){for(let n=0;n<t;n++){const i=new Js(this.sparkMat.clone());i.material.color.setHex(e),i.scale.setScalar(.32),i.position.copy(this.kip.sprite.position).add(new S(0,1,-.4)),this.scene.add(i),this.sparks.push({m:i,v:new S(Fe(-3,3),Fe(2,5),Fe(-2,1)),life:.5})}}hurt(){this.shake=.35}nudge(e){this.shake=Math.max(this.shake,e)}lastDt=1/60;update(e,t,n,i){this.lastDt=i,this.roadTex.offset.y+=t/this.roadTile,this.sideTex.offset.y+=t/this.sideTile,this.grass.uniforms.uScroll.value=(this.grass.uniforms.uScroll.value+t)%230,this.bushes.uniforms.uScroll.value=(this.bushes.uniforms.uScroll.value+t)%230;for(const m of this.props)m.position.z+=t,m.position.z>14&&(m.position.z-=Ja*jn,m.visible=!0);this.updateJourney(t,n),this.cullFar(),this.nature?.update(t,this.camera.position,this.natureBlocks());for(const m of this.ents.values()){if(!m.userData.gap||!m.visible)continue;const p=m.position.z-12.5,_=m.position.z+1.5;for(const x of this.props)x.position.z>p&&x.position.z<_&&(x.visible=!1);for(const x of this.placed)x.obj.position.z>p-x.len/2&&x.obj.position.z<_+x.len/2&&(x.obj.visible=!1)}for(const m of this.overhead)m.position.z+=t,m.position.z>14&&(m.position.z-=Ja*jn,m.visible=!0);this.speedPass.uniforms.uAmount.value=Math.min(.16,Math.max(0,(e.speed-18)/13)*.07+(e.burstT>0?.09:0));const r=Math.min(1,(e.level-1)/3);Kn.value.x=Math.sin(e.distance/95)*(.0028+r*.0016)+Math.sin(e.distance/37)*(9e-4+r*8e-4),Kn.value.y=45e-5,ys.value.set(1.3+r*1.1+Math.sin(e.distance/300)*.7,e.distance,110);const a=this.petals.geometry.attributes.position,o=Math.min(a.count,this.petals.geometry.drawRange.count);for(let m=0;m<o;m++){let p=a.getY(m)-($t?.15:Tt?.55:.9)*i,_=a.getZ(m)+t,x=a.getX(m)+($t?(7+m%5)*i:Math.sin(n*2+m)*(Tt?.02:.01));p<.1&&(p=$t?2.5:9),_>8&&(_-=78),x>18&&(x-=36),a.setXYZ(m,x,p,_)}if(a.needsUpdate=!0,this.snow){const m=this.snow.geometry.attributes.position,p=Math.min(m.count,this.snow.geometry.drawRange.count);for(let _=0;_<p;_++){let x=m.getY(_)-(1.1+_%7*.12)*i,v=m.getZ(_)+t;const T=m.getX(_)+Math.sin(n*.9+_*1.7)*.012+.004;x<0&&(x=12),v>8&&(v-=88),m.setXYZ(_,T>18?T-36:T,x,v)}m.needsUpdate=!0}for(const m of this.clouds)m.position.x=(m.position.x+i*1.5+180)%360-180;this.startLine.position.z+=t,this.startLine.visible=this.startLine.position.z<14,this.train&&(this.train.position.z+=t*.2+i*26,this.train.position.z>60&&(this.train.position.z=-260-Math.random()*120)),this.ambient(t,n,i);const c=new Set;for(const m of e.ents){if(m.done&&m.kind!=="gate"&&m.kind!=="chasm")continue;c.add(m.id);let p=this.ents.get(m.id);if(p||(p=this.make(m.kind,m.variant,m.kind==="chasm"?String(Co(e.level)):m.kind==="gate"?m.asset??"fd":""),p.userData.kind=m.kind,this.ents.set(m.id,p),Wr(p),this.scene.add(p)),m.kind==="scooter"){const _=m.lane*xi;p.position.set(p.userData.placed?p.position.x+(_-p.position.x)*Math.min(1,i*4):_,0,-m.z),p.userData.placed=!0,p.userData.half===void 0&&(p.userData.half=new Pt().setFromObject(p).getSize(new S).z/2);const x=m.done||Math.abs(m.lane-e.laneX)<.6;p.visible=x?m.z>-1.2:m.z+p.userData.half>-6.6}else p.position.set(m.lane*xi,0,-m.z);if(p.userData.anim?.(n,p),m.kind==="coin"){const _=p.getObjectByName("spin");_.rotation.z=n*4+m.id,_.position.y=.85+Math.sin(n*5+m.id)*.08}if(m.kind==="magnet"||m.kind==="shield"||m.kind==="sip"){const _=p.getObjectByName("ring");_.rotation.y=n*3,p.position.y=Math.sin(n*4+m.id)*.15}if(p.scale.setScalar(e.spot?.id===m.id?1+Math.sin(n*8)*.06:1),m.kind==="gate"){const _=p.getObjectByName("glow");_.material.opacity=m.done?.6:.22+Math.sin(n*6)*.08,_.visible=m.z>-.4}}for(const[m,p]of this.ents)c.has(m)||(p.visible=!1,this.scene.remove(p),(this.pools[p.userData.kind]??=[]).push(p),this.ents.delete(m));const l=e.laneX*xi,h=hf(e),u=this.kipMotion(e,l,h,i);if(this.kip.sprite.position.set(l+u.x,h+.05+u.y,u.z),this.kip.sprite.material.rotation=u.roll,this.kip.sprite.scale.set(this.kipBackW*u.sx,this.kipH*u.sy,1),this.kip.sprite.material.color.setHex(e.hurtT>0&&Math.floor(n*20)%2?16746632:16777215),this.kipShadow.position.x=l+u.x*.5,this.kipShadow.scale.set((1-h*.25)*u.sx,1-h*.25,1),this.kip3d){const m=e.leap?Kl:Yl,p=e.hurtT>.15;this.kip3d.root.position.set(l+u.x,h+u.y*.5,u.z),this.kip3d.pose(u.roll,u.sx,u.sy),this.kip3d.update(i,{speed:e.speed+(e.burstT>0?12:0),air:e.jumpT>0?1-e.jumpT/m:-1,hit:p&&!this.kip3dHurt,idle:this.intro<1,hurt:p,flash:e.hurtT>0&&Math.floor(n*20)%2===1}),this.kip3dHurt=p}const d=1-e.gap;this.melt.tick(n),this.melt.sprite.position.set(l*.55-1.3*Math.sign(l||1)+Math.sin(n*1.7)*.35,-1.9+d*1+Math.sin(n*3)*.08,4.6-d*1.2),this.meltLight.position.copy(this.melt.sprite.position).add(new S(0,1.5,0)),this.meltLight.intensity=1.5+d*7;for(const m of this.sparks)m.life-=i,m.v.y-=9*i,m.m.position.addScaledVector(m.v,i),m.m.material.opacity=Math.max(0,m.life/.5);for(const m of this.sparks.filter(p=>p.life<=0))this.scene.remove(m.m),m.m.material.dispose();this.sparks=this.sparks.filter(m=>m.life>0),this.shake=Math.max(0,this.shake-i);const f=this.shake*.5;if(this.intro<1){const m=this.intro,p=m*m*m*(m*(m*6-15)+10),_=Math.PI*(1-p),x=7.4-Math.sin(_)*1.5-p*.9;this.camera.position.set(l*(.55*p)+Math.sin(_)*x*.6,2.1+p*.65,Math.cos(_)*x);const v=new S(l*(.4*p),1.1+p*.1,-10*p+(1-p)*1.5);this.camera.lookAt(v);const T=Math.cos(_),E=1,y=hr.smoothstep(T,-.12,.12);this.whip=Math.exp(-((T/.32)**2)),this.speedPass.uniforms.uAmount.value=Math.max(this.speedPass.uniforms.uAmount.value,this.whip*.6),this.kipFront.visible=y<.999,this.kip.sprite.visible=y>.001,this.kipFront.material.opacity=1-y,this.kip.sprite.material.opacity=y,this.kipFront.position.copy(this.kip.sprite.position),this.kipFront.scale.set(1.75*(242/354)*E,1.75,1),this.kip.sprite.scale.x=this.kipBackW*E;const R=3.6+(4.6-3.6)*p,w=.1+(-1.9-.1)*p,M=3.6+(2.6-3.6)*p;this.melt.sprite.position.set(l+(2.1+Math.sin(n*1.5)*.3)*(1-p)-1.3*p,w,R),this.melt.sprite.scale.set(M*1.595,M,1)}else{this.kipFront.visible=!1,this.kip.sprite.visible=!0,this.kip.sprite.material.opacity=1,this.melt.sprite.scale.set(2.6*1.595,2.6,1),this.camera.position.set(l*.55+Fe(-f,f),2.75+Fe(-f,f),6.5);const m=new S(l*.4,1.2,-10);if(this.focusK>0&&this.focusObj){const p=this.focusK*this.focusK*(3-2*this.focusK),_=this.focusObj.position;this.camera.position.y+=p*2.5,this.camera.position.x+=p*Math.sign(_.x||1)*1.5,m.lerp(new S(_.x*.8,7,_.z),p*.85)}this.camera.lookAt(m),this.camera.rotation.z+=Kn.value.x*70+(e.lane-e.laneX)*.03,e.burstT>0&&(this.camera.position.y-=.5)}const g=(this.camera.aspect<.8?74:60)+(e.speed-16)*.5;Math.abs(this.camera.fov-g)>.05&&(this.camera.fov=g,this.camera.updateProjectionMatrix());const b=e.spot?e.ents.find(m=>m.id===e.spot.id):void 0;this.halo.visible=!!b,b&&e.spot&&(this.halo.position.set(b.lane*xi,.06,-b.z),this.halo.material.color.setHex(Xl[e.spot.spot].good?2278750:15680580),this.halo.scale.setScalar(1+Math.sin(n*7)*.12)),this.draw(n)}draw(e){this.adapt(this.lastDt),this.grade.uniforms.uTime.value=e%10,this.sunV.copy(Wd).multiplyScalar(300).add(this.camera.position).project(this.camera);const t=this.rays.uniforms;t.uSun.value.set(this.sunV.x*.5+.5,this.sunV.y*.5+.5),t.uAspect.value=this.camera.aspect;const n=Math.max(Math.abs(this.sunV.x),Math.abs(this.sunV.y));t.uAmt.value=(this.camera.aspect<.8?.55:1)*(this.sunV.z<1?1-hr.smoothstep(n,1.1,1.8):0),this.grass.uniforms.uTime.value=e%1e3,this.bushes.uniforms.uTime.value=e%1e3,this.kip3d?.ready&&(this.kip.sprite.visible=!1,this.kipFront.visible=!1),this.quality<=1?this.renderer.render(this.scene,this.camera):this.composer.render()}idle(e,t){const n=8*t;this.roadTex.offset.y+=n/this.roadTile,this.sideTex.offset.y+=n/this.sideTile,this.grass.uniforms.uScroll.value=(this.grass.uniforms.uScroll.value+n)%230,this.bushes.uniforms.uScroll.value=(this.bushes.uniforms.uScroll.value+n)%230;for(const i of[...this.props,...this.overhead])i.position.z+=n,i.position.z>14&&(i.position.z-=Ja*jn);this.nature?.update(n,this.camera.position,[]),this.ambient(n,e,t),this.kip.tick(e*.6),this.kip.sprite.position.set(0,.05,0),this.kip3d&&(this.kip3d.root.position.set(0,0,0),this.kip3d.pose(0,1,1),this.kip3d.update(t,{speed:16,air:-1,hit:!1,idle:!1,hurt:!1,flash:!1})),this.melt.tick(e),this.melt.sprite.position.set(Math.sin(e)*.8,-1.6,4.6),this.meltLight.intensity=6,this.camera.position.set(Math.sin(e*.2)*1.2,3.6,7.8),this.camera.lookAt(0,1.4,-10),Kn.value.x=Math.sin(e*.25)*7e-4,this.draw(e)}clear(){this.planJourney();for(const e of this.props)e.visible=!0;this.startLine.position.z=-3;for(const[,e]of this.ents)e.visible=!1,this.scene.remove(e),(this.pools[e.userData.kind]??=[]).push(e);this.ents.clear()}}const $d="https://x.com/mRoyisRoyal",aM="https://www.linkedin.com/in/milind-roy",oM=location.origin+location.pathname,Jd=["Cash left idle loses value every year. That is inflation, The Melt.","Investing early beats investing more later. Time does the heavy lifting.","A SIP (a little every month) builds the habit and smooths out market ups and downs.","Fees look tiny but compound too, against you. Always check them.",'"Hot tips" and "70% off" are designed to make you act fast. Slow down.',"Growth on growth is compounding: the longer it runs, the faster it snowballs."],Z=s=>document.getElementById(s),Lh=Z("game");xh.onProgress=(s,e,t)=>{const n=Math.round(e/Math.max(t,1)*100),i=document.getElementById("load-fill");i&&(i.style.width=`${n}%`);const r=document.getElementById("load-text");r&&(r.textContent=`${n<50?"Packing Kip's backpack…":n<90?"Waking up The Melt…":"Ready, set…"} ${n}%`)};const cM=new Promise(s=>{xh.onLoad=()=>s(),window.setTimeout(s,6e3)});_1();const Mp=ty(at==="city"),lM=at==="city"?Promise.resolve():oy(at).catch(()=>{});await Promise.all([Promise.race([Mp,new Promise(s=>window.setTimeout(s,2500))]),Promise.race([lM,new Promise(s=>window.setTimeout(s,15e3))])]);const Je=new rM(Lh);Je.onWorm=s=>{jt.rumble(1-s/140),oe&&!oe.over&&qn("worm","🪱 A sandworm! Like inflation, it moves unseen under the surface.")};window.__world=Je;await Je.warmup();Mp.then(()=>Je.warmup());const dn=new URLSearchParams(location.search),wp=Number(dn.get("seed"))||0,ia=Number(dn.get("score"))||0,Ol=(dn.get("from")??"").slice(0,20),ei=wp||Yp(),Ni=dn.has("demo"),Sp=`btm-best-${ei}`,To=()=>{try{return Number(localStorage.getItem(Sp))||0}catch{return 0}},hM=s=>{try{localStorage.setItem(Sp,String(s))}catch{}};let Zt=!1;try{Zt=localStorage.getItem("btm-sound")==="off"}catch{}const Tp={};for(const s of["coin","bank","hit","melt","celebrate","wrong","correct"])Tp[s]=new Audio(`${s}.mp3`);const jt=new by;window.__music=jt;Object.defineProperty(window,"__game",{get:()=>oe});const Yt=(s,e=1)=>{if(Zt||jt.sfx(s,e))return;const t=Tp[s].cloneNode();t.volume=e,t.play().catch(()=>{})};for(const s of["pointerdown","touchend","keydown"])window.addEventListener(s,()=>Zt?jt.resume():jt.unlock(["coin","bank","hit","melt","celebrate","wrong","correct"]),{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden||jt.resume()});const Qa=new Map;let Qd=0;function uM(s){for(const e of s.ents){if(e.kind!=="scooter"||e.done)continue;const t=Qa.get(e.id);if(Qa.set(e.id,e.z),t===void 0||!(t>.4&&e.z<=.4))continue;const n=Math.abs(e.lane-s.laneX);n>.55&&n<1.45&&(jt.whoosh(Math.sign(e.lane-s.laneX)*.7),Je.nudge(.12),performance.now()-Qd>2500&&(Qd=performance.now(),Cn("CLOSE CALL!","#2f6fd6")))}Qa.size>200&&Qa.clear()}const Ap=Z("music-toggle"),ho=Z("hud-mute"),Ep=()=>{Ap.textContent=Zt?"🔇 SOUND OFF":"🔊 SOUND ON",ho.textContent=Zt?"🔇":"🔊",ho.setAttribute("aria-label",Zt?"Sound off: tap to turn on":"Sound on: tap to mute"),ho.classList.toggle("off",Zt)};Ep();const Ih=()=>{Zt=!Zt;try{localStorage.setItem("btm-sound",Zt?"off":"on")}catch{}Ep(),Zt?jt.stop():oe&&!oe.over&&!_s&&jt.start()};Ap.addEventListener("click",Ih);ho.addEventListener("pointerdown",s=>{s.stopPropagation(),Ih()});const ua=Z("hud"),_n=Z("start"),Dh=Z("end"),Rp=()=>matchMedia("(pointer: coarse) and (max-width: 600px)").matches,Za=Z("toast"),ts=Z("hint");let Zd=0;const Cn=(s,e)=>{Za.textContent=s,Za.style.color=e,Za.classList.add("show"),clearTimeout(Zd),Zd=window.setTimeout(()=>Za.classList.remove("show"),750)};Z("best-line").textContent=To()?`Your best on this track: ₹${To()}`:"";if(wp&&ia){const s=Z("challenge-line");s.textContent=`⚔️ ${Ol||"A friend"} banked ₹${ia} on this track. Beat it!`,s.classList.remove("hidden")}let oe=null,ii=null,uo={level:1,outcome:"none"},Bl=0,$r=0,zl=!1;const Mi=Z("story"),dM=[[.4,"Kip’s town ran on coins. Every coin went a long way."],[4.2,"Then <b>THE MELT</b> came: inflation. It quietly ate the value of everyone’s money."],[9.6,"Casinos, “easy loans” and 70% sales lured people in."],[12.2,"One small tortoise decided to fight back."],[15.4,"Your mission: save enough to cross every broken bridge."]],Ao=()=>window.innerHeight>window.innerWidth;function fM(){const s=Z("story-video"),e=Ao()?"intro_m.mp4":"intro.mp4";s.src.endsWith(e)||(s.preload="auto",s.src=e,s.load())}new URLSearchParams(location.search).has("demo")||fM();function Nh(s,e=!1){const t=Z("story-video"),n=Z("story-cap"),i=dM,r=Ao()?"intro_m.mp4":"intro.mp4";t.src.endsWith(r)||(t.src=r),Mi.classList.remove("hidden"),_n.classList.add("hidden");let a=-1,o=!1;Mi.classList.remove("out"),t.classList.remove("in"),Mi.querySelector(".story-slides")?.remove(),t.style.display="";let c=0;window.setTimeout(()=>{!o&&t.currentTime<.2&&f()},5e3),t.volume=1;const l=()=>{o||(o=!0,clearTimeout(c),t.ontimeupdate=null,t.onended=null,n.classList.remove("on"),Mi.classList.add("out"),window.setTimeout(()=>{t.pause(),Mi.classList.add("hidden"),Mi.classList.remove("out"),s()},600))};t.onplaying=()=>t.classList.add("in"),t.ontimeupdate=()=>{t.duration&&(t.volume=Math.max(0,Math.min(1,(t.duration-t.currentTime)/.8)));let g=-1;for(let b=0;b<i.length;b++)t.currentTime>=i[b][0]&&(g=b);g!==a&&(a=g,n.classList.remove("on"),g>=0&&window.setTimeout(()=>{n.innerHTML=i[g][1],n.classList.add("on")},180))},t.onended=l,t.onerror=l,t.currentTime=0;const h=Z("story-sound"),u=()=>{if(!Zt){t.muted=!1,h.classList.add("hidden");for(const g of["pointerdown","keydown","touchstart"])window.removeEventListener(g,u,!0)}};h.onclick=g=>{g.stopPropagation(),u()},t.muted=Zt,h.classList.add("hidden");const d=()=>t.play().catch(()=>{if(t.muted=!0,!Zt){h.classList.remove("hidden");for(const g of["pointerdown","keydown","touchstart"])window.addEventListener(g,u,{capture:!0})}t.play().catch(f)});function f(){if(o)return;t.pause(),t.style.display="none",h.classList.add("hidden");const g=document.createElement("div");g.className="story-slides",Mi.insertBefore(g,Mi.firstChild);const b=Ao()?"m":"d",m=p=>{if(o)return;if(p>=i.length)return l();const _=document.createElement("img");_.src=`story/${b}${p+1}.jpg`,_.alt="",g.appendChild(_),requestAnimationFrame(()=>_.classList.add("on"));const x=g.querySelectorAll("img");x.length>2&&x[0].remove(),n.classList.remove("on"),window.setTimeout(()=>{n.innerHTML=i[p][1],n.classList.add("on")},250),c=window.setTimeout(()=>m(p+1),3600)};m(0)}if(t.readyState>=4)d();else{let g=!1;const b=()=>{g||(g=!0,d())};t.addEventListener("canplaythrough",b,{once:!0}),window.setTimeout(b,3e3)}Z("story-skip").onclick=g=>{g.stopPropagation(),l()}}Z("story-replay").addEventListener("click",()=>Nh(()=>_n.classList.remove("hidden")));let $n=0;const Cp=3.2,Qs=Z("countdown");let Hl="";function pM(){const s=$n>2.2?"3":$n>1.2?"2":$n>.25?"1":"GO!";s!==Hl&&(Hl=s,Qs.textContent=s,Qs.classList.remove("pop"),Qs.offsetWidth,Qs.classList.add("pop"),Yt(s==="GO!"?"bank":"coin",.6))}function mM(){let s=!0;try{s=localStorage.getItem("btm-story")==="done",localStorage.setItem("btm-story","done")}catch{}pa()}function pa(){ii=null,oi("run_start",{seed:ei}),Je.clear();let s=!0;oe&&oe.spotsSeen.length>=4&&Uh();try{s=localStorage.getItem("btm-walkthrough")!=="done"}catch{}oe=lf(ei,!!dn.has("walk")),Bl=0,$r=0;try{zl=localStorage.getItem("btm-walkthrough")==="done"}catch{zl=!1}_n.classList.add("hidden"),Dh.classList.add("hidden"),ua.classList.remove("hidden"),$n=Ni?0:Cp,Hl="",Qs.classList.toggle("hidden",$n<=0),Zt||jt.start()}const ef={fd:{name:"Bank FD",good:"Fixed interest and very safe. Bank deposits are insured up to ₹5 lakh per bank.",risk:"Grows slowly: after tax it barely beats inflation. Breaking it early costs a penalty."},mf:{name:"Mutual fund (SIP)",good:"A manager spreads your money over many companies. A monthly SIP builds the habit and averages out the ups and downs.",risk:"Its value moves with the market and it charges a yearly fee. Best held for years, not months."},bond:{name:"Bonds",good:"You lend to the government or a company and get fixed interest. Steadier than stocks.",risk:"A company can fail to pay you back, and bond prices drop when interest rates rise."},equity:{name:"Stocks",good:"You own a slice of a company. Over many years, shares have grown faster than almost anything else.",risk:"Prices swing a lot and one company can crash. Spread your money out and stay in for the long run."},reit:{name:"REIT",good:"Earn rent from offices and malls without buying a building. Pays out regular income.",risk:"Moves with the property market and interest rates. Fewer choices than stocks."},fno:{name:"F&O bets",good:"Futures and options let you bet big on price moves with little money down.",risk:"That leverage cuts both ways. SEBI found about 9 in 10 people who trade F&O lose money. It’s closer to gambling than investing."},aif:{name:"AIF",good:"Private funds (startups, private loans) that most people can’t get into. Can add variety to a big portfolio.",risk:"In real life the minimum is ₹1 crore, your money is locked for years, and it’s hard to sell."}},tf={melt:{name:"The Melt (inflation)",info:"Cash sitting idle buys less every year as prices rise (about 5–6% a year in India). Invest it so it grows faster than prices."},sale:{name:"Impulse buys",info:"SALE signs make you spend on things you never planned to buy. Try waiting 24 hours before you buy."},fee:{name:"Fees and charges",info:"Late fees, penalties and hidden charges add up. Pay on time and read the fine print."},scooter:{name:"Emergencies",info:"Life throws surprise bills at you: repairs, hospital visits. An emergency fund and insurance soften the hit."},fno:{name:"F&O losses",info:"Money lost on leveraged bets. Only risk what you could afford to lose completely."}},js=s=>"₹"+Math.round(s).toLocaleString("en-IN");function gM(s){const e=Z("money-report"),t=Object.keys(ef).map(c=>({k:c,v:s.holdings[c]??0,put:s.invested[c]??0})).filter(c=>c.v>=.5||c.put>=.5),n=t.reduce((c,l)=>c+l.v,0),i=Object.keys(tf).map(c=>({k:c,v:c==="melt"?s.melted:s.lost[c]})).filter(c=>c.v>=.5),r=i.reduce((c,l)=>c+l.v,0);if(!t.length&&!i.length){e.classList.add("hidden");return}e.classList.remove("hidden"),Z("mr-net").textContent=`Saved ${js(n+s.pocket)} · leaked ${js(r)}`;const a=Math.max(1,...t.map(c=>c.v));Z("mr-assets").innerHTML=t.length?t.sort((c,l)=>l.v-c.v).map(c=>{const l=ef[c.k],h=n>0?Math.round(c.v/n*100):0,u=c.put>0?Math.round((c.v-c.put)/c.put*100):0,d=h<1?"<1%":`${h}%`,f=c.put>0?`<small>${u>=0?"+":"−"}${Math.abs(u)}% · ${d} of savings</small>`:`<small>${d}</small>`;return`<details class="mr-row${c.k==="fno"||c.k==="equity"||c.k==="aif"?" risky":""}"><summary><span class="n">${l.name}</span><span class="v">${js(c.v)}${f}</span><span class="mr-bar"><i style="width:${Math.max(3,c.v/a*100)}%"></i></span></summary><p class="mr-info"><b>Why it’s good:</b> ${l.good}<br><b class="r">The risk:</b> ${l.risk}${c.put>0?`<br>You put in ${js(c.put)}; it’s worth ${js(c.v)} now.`:""}</p></details>`}).join(""):'<p class="mr-empty">You didn’t invest anything this run. Run through a green INVEST gate to put your coins to work.</p>';const o=Math.max(1,...i.map(c=>c.v));Z("mr-leaks").innerHTML=i.length?i.sort((c,l)=>l.v-c.v).map(c=>{const l=tf[c.k];return`<details class="mr-row leak"><summary><span class="n">${l.name}</span><span class="v">−${js(c.v)}</span><span class="mr-bar"><i style="width:${Math.max(3,c.v/o*100)}%"></i></span></summary><p class="mr-info">${l.info}</p></details>`}).join(""):'<p class="mr-empty">Nothing leaked. Spotless run!</p>'}function Gl(s){jt.stop(),ri=0,kh.classList.add("hidden"),ts.classList.add("hidden");const e=Xs(s);oi("run_end",{level:s.level,score:e,outcome:s.outcome??"none",world:at});const t=e>To(),n=Math.max(To(),e);Z("new-best").classList.toggle("hidden",!t||e<=0),MM(s),zh(e),hM(n);const i=s.outcome==="caught"||s.outcome==="fell",r=s.outcome==="fell";Yt(i?"melt":"celebrate",.8),Z("end-kicker").textContent=r?`FELL AT THE LEVEL ${s.level} JUMP`:i?`CAUGHT BY THE MELT · LEVEL ${s.level}`:"RUN COMPLETE",Z("end-title").textContent=r?"Not enough saved!":i?"The Melt got you!":"You outran The Melt!",Z("end-score").textContent=e.toLocaleString("en-IN");const a=Kp(s);Z("end-line").textContent=r?`You needed ₹${Co(s.level)} saved this stage but had ₹${Math.round(s.levelSaved)}. Impulse buys and fees ate the difference. An emergency fund is what gets you over life’s gaps.`:i?`You reached level ${s.level}. Bank coins sooner: idle cash is what The Melt feeds on.`:a>0?`Your banked coins grew ${a}% more than the coins you grabbed. That’s compounding beating inflation.`:`The Melt ate ₹${Math.round(s.melted)} of idle cash. Bank at the green INVEST gates to keep it growing.`,Z("end-level").textContent=`LEVEL ${s.level}`,gM(s),Z("end-tip").textContent=Jd[Math.floor(Math.random()*Jd.length)];let o=!0;try{o=localStorage.getItem("btm-reflected")==="1"}catch{}Z("reflect").classList.toggle("hidden",o),Z("end-tip-row").classList.toggle("hidden",!o),uo={level:s.level,outcome:s.outcome??"none"},ia&&(Z("end-kicker").textContent=e>ia?`YOU BEAT ${(Ol||"YOUR FRIEND").toUpperCase()}! 🏆`:`${(Ol||"YOUR FRIEND").toUpperCase()} STILL LEADS (₹${ia})`),Z("submit").classList.toggle("hidden",e<=0),Z("rank").classList.add("hidden"),ua.classList.add("hidden"),window.setTimeout(()=>Dh.classList.remove("hidden"),i?900:400)}let fo=new Set;try{fo=new Set(JSON.parse(localStorage.getItem("btm_nudges")??"[]"))}catch{}let zc=0;function qn(s,e){if(fo.has(s)||Ni)return;const t=performance.now();if(document.querySelector(".big-banner")||ri>0)return void window.setTimeout(()=>qn(s,e),700);if(t<zc)return void window.setTimeout(()=>qn(s,e),zc-t+150);fo.add(s);try{localStorage.setItem("btm_nudges",JSON.stringify([...fo]))}catch{}zc=t+2800,ts.textContent=e,ts.classList.remove("hidden"),window.setTimeout(()=>ts.classList.add("hidden"),2600)}const bM={fd:"🏦 Bank FD: very safe, grows slowly and steadily.",mf:"📊 Mutual Fund: many investments in one. Steady growth, better than an FD.",bond:"📜 Bonds: you lend to a company or the government. Safe, a bit more than an FD.",equity:"📈 Stocks: a share of a company. Grows most over time, but the value wobbles.",reit:"🏢 REIT: own a slice of buildings and earn their rent.",fno:"⚠️ F&O is a bet, not an investment: about 9 in 10 traders lose money.",aif:"💎 AIF: big-money funds with the best returns, only for large savers."};function Pp(s){for(const e of s.events.splice(0))switch(e.kind){case"coin":Yt("coin",.5),Je.burst(16766282,5),s.coins>=3&&qn("coin","🪙 Idle coins slowly melt. Bank them at a green INVEST gate!");break;case"bank":Yt("bank",.9),Je.burst(6156968,14),Cn(e.amount?`+₹${e.amount} → ${eo[e.asset??"fd"].label}`:"NOTHING TO BANK","#148a55"),e.amount&&e.asset&&qn("asset_"+e.asset,bM[e.asset]),e.amount&&Zs("gate"),navigator.vibrate?.(30);break;case"sale":Yt("hit",.8),Je.hurt(),Cn(`IMPULSE BUY −₹${e.amount}`,"#e23c3c"),Zs("sale"),navigator.vibrate?.(80);break;case"scooter":Yt("hit",.8),Je.hurt(),Cn(`CRASH! −₹${e.amount}`,"#e23c3c"),qn("crash",at==="forest"?"🐗 Bumps cost coins. Swerve, or swipe ↑ to hop over logs and boars.":at==="desert"?"🌵 Bumps cost coins. Swerve, or swipe ↑ to hop tumbleweeds and tortoises.":"🛵 Crashes cost coins. Swerve, or swipe ↑ to hop over bikes and cars."),navigator.vibrate?.(80);break;case"fee":Yt("wrong",.8),Je.hurt(),Cn(`FEE −₹${e.amount}`,"#e23c3c"),Zs("fee"),navigator.vibrate?.(50);break;case"fno":e.win?(Yt("celebrate",.6),Cn(`F&O BET WON +₹${e.amount}`,"#b8862a")):(Yt("wrong",.8),Je.hurt(),Cn(`F&O BET LOST −₹${Math.abs(e.amount??0)}`,"#e23c3c"),navigator.vibrate?.(60)),qn("fno_result",e.win?"🎲 Lucky this time. Most F&O bets lose: SEBI found ~9 in 10 traders lose money.":"🎲 That’s F&O: most bets lose. Safer gates grow your money for sure.");break;case"aifMin":Yt("wrong",.5),Cn(`AIF NEEDS ₹${e.amount}+ TO ENTER`,"#b8862a"),qn("aif_min","💎 AIFs only accept big investors. Save more before you aim for one.");break;case"combo":Yt("correct",.9),(e.amount===3||!Rp())&&Vl(`${e.amount}X`,e.amount===3?"COIN STREAK!":"COMBO!");break;case"leap":qn("leap","🌉 Your Jump Fund carried you over! Each level needs a bigger fund."),jt.sting(),Yt("celebrate",.7),Je.burst(4906624,24),Cn("JUMP CLEARED! 🏦","#148a55");break;case"levelUp":{const t=Ul[at]??So,n=t[(e.amount-1)%t.length];window.setTimeout(()=>Vl(`LEVEL ${e.amount}`,`${n.emoji} ${n.name}`),900);break}case"fell":Yt("melt",.9),Gl(s);break;case"booster":{Yt("correct",.8),Je.burst(10147839,12);const t=e.booster;qn("b_"+t,{magnet:"🧲 Magnet: pulls in coins from every lane for a few seconds.",shield:"🛡️ FD Shield: your savings are protected from the next hit.",sip:"🔁 SIP: banks your coins automatically, every second."}[t]),Cn({magnet:"🧲 COIN MAGNET!",shield:"🛡️ FD SHIELD!",sip:"🔁 SIP AUTO-BANK!"}[t],t==="magnet"?"#e23c3c":t==="shield"?"#2f6fd6":"#0f766e"),t==="sip"&&Zs("sip");break}case"blocked":Yt("bank",.7),Cn("🛡️ SHIELD SAVED YOU!","#2f6fd6"),qn("blocked","🛡️ Your FD Shield absorbed the hit. Savings protected!");break;case"autoBank":Yt("bank",.4),e.amount&&Cn(`SIP +₹${e.amount}`,"#0f766e");break;case"spot":xM(s),s.spotsSeen.length>=Object.keys(Xl).length&&Uh(),Yt("correct",.35);break;case"caught":case"finished":Gl(s);break}}let nf=0;function Vl(s,e){if(ri>0||!Vo.classList.contains("hidden")||!ts.classList.contains("hidden")){window.setTimeout(()=>Vl(s,e),600);return}ua.querySelectorAll(".big-banner").forEach(n=>n.remove());const t=document.createElement("div");t.className="big-banner",t.innerHTML=`${s}<small></small>`,t.querySelector("small").textContent=e,ua.appendChild(t),clearTimeout(nf),nf=window.setTimeout(()=>t.remove(),1500),window.setTimeout(()=>t.remove(),1600)}const Hc=[[.8,"Swipe ← → to move · ↑ to jump"]];function vM(s){oe?.walkthrough||oe?.spot||zl||$r<Hc.length&&s>=Hc[$r][0]&&(ts.textContent=Hc[$r][1],ts.classList.remove("hidden"),$r++,window.setTimeout(()=>ts.classList.add("hidden"),2600))}const sf={bank:{good:!0,title:"Bank → Investing",chain:["🪙 Pocket money","🏦 Bank account","📈 Index fund"],line:"Your bank account is the doorway: from it you invest, and invested money grows faster than The Melt."},casino:{good:!1,title:"Hot tip → Casino",chain:["📱 “100x hot tip!”","🎰 Gamble it","🫠 Money melts"],line:"Hot tips pull you into gambling. The house always wins."},mall:{good:!1,title:"SALE → Easy loan",chain:["🛍️ 70% OFF","💳 Buy on EMI","💸 Pay back 3x"],line:"Cheap today on credit means far more tomorrow."},gate:{good:!0,title:"Investing protects you",chain:["🪙 Idle coins","🟩 INVEST gate","📈 Grows, Melt-proof"],line:"Idle money melts. Banked money grows every second."},sale:{good:!1,title:"Impulse buy",chain:["🛍️ SALE stall","🪙 Coins spent","🫠 Melt closer"],line:"Things you didn’t plan to buy eat your savings."},fee:{good:!1,title:"Fees add up",chain:["🧾 Small fee","🔁 Every year","📉 Big bite"],line:"A 2% fee looks tiny but takes a big share over a lifetime."},sip:{good:!0,title:"SIP: invest on autopilot",chain:["🔁 Monthly SIP","🏦 Auto-banks","📈 Compounds"],line:"A little invested every month, without thinking, beats timing the market."}};if(dn.has("tips"))try{localStorage.removeItem("btm-walkthrough"),localStorage.removeItem("btm_lessons")}catch{}const Gc=new Set(JSON.parse(localStorage.getItem("btm_lessons")??"[]"));let ri=0;const Lp=2.4,kh=Z("lesson");function Zs(s,e=null){if(Gc.has(s)||ri>0||Jr||!sf[s])return;if(document.querySelector(".big-banner")){window.setTimeout(()=>Zs(s,e&&e.position.z<-8?e:null),400);return}Gc.add(s);try{localStorage.setItem("btm_lessons",JSON.stringify([...Gc]))}catch{}const t=sf[s];kh.className=`lesson ${t.good?"good":"bad"}`,Z("lesson-title").textContent=t.title,Z("lesson-line").textContent=t.line;const n=Z("lesson-chain");n.replaceChildren(),t.chain.forEach((i,r)=>{if(r){const o=document.createElement("i");o.textContent="→",o.style.animationDelay=`${r*.45-.1}s`,n.append(o)}const a=document.createElement("span");a.textContent=i,a.style.animationDelay=`${r*.45}s`,n.append(a)}),Je.focusObj=e,ri=Lp,Yt(t.good?"correct":"wrong",.6)}function _M(s){if(ri<=0)return 1;ri-=s;const e=1-ri/Lp,t=Math.min(1,e/.12,(1-e)/.18);return Je.focusK=Je.focusObj?Math.max(0,t):0,ri<=0?(kh.classList.add("hidden"),Je.focusK=0,Je.focusObj=null,1):1-.65*Math.max(0,t)}function Uh(){try{localStorage.setItem("btm-walkthrough","done")}catch{}}const Vo=Z("spot");let Wl=0;function xM(s){if(!s.spot)return;const e=Xl[s.spot.spot];Vo.className=`spot ${e.good?"good":"bad"}`,Z("spot-badge").textContent=e.good?"✓ GOOD":"✗ BAD",Z("spot-title").textContent=e.title,Z("spot-line").textContent=e.line,Z("spot-move").textContent=`👉 ${e.move}`,clearTimeout(Wl),Wl=window.setTimeout(()=>Ar(!0),Rp()?3e3:3600)}function Ar(s){clearTimeout(Wl),Vo.classList.add("hidden"),s&&oe&&Jp(oe)}Vo.addEventListener("pointerdown",s=>{s.stopPropagation(),Ar(!0)});Z("spot-skip").addEventListener("pointerdown",s=>{s.stopPropagation(),Ar(!1),oe&&Qp(oe),Uh()});function yM(s){for(const e of["magnet","shield","sip"]){const t=Z(`b-${e}`),n=s.boost[e];t.classList.toggle("hidden",n<=0),n>0&&(t.querySelector("i").style.width=`${n/af[e]*100}%`)}}let _s=!1;const Fh=Z("pause");function Oh(s){!oe||oe.over||(_s=s,Fh.classList.toggle("hidden",!s),s?jt.stop():Zt||jt.start(),Ro=performance.now())}Z("pause-btn").addEventListener("pointerdown",s=>{s.stopPropagation(),Oh(!0)});Z("resume").addEventListener("click",()=>Oh(!1));Z("restart").addEventListener("click",()=>{_s=!1,Fh.classList.add("hidden"),pa()});Z("menu").addEventListener("click",()=>{_s=!1,Fh.classList.add("hidden"),jt.stop(),oe=null,Je.clear(),ua.classList.add("hidden"),_n.classList.remove("hidden")});function jl(){oe&&em(oe)&&(jt.sting(),document.body.classList.add("bursting"),window.setTimeout(()=>document.body.classList.remove("bursting"),2200))}Z("boost-btn").addEventListener("pointerdown",s=>{s.stopPropagation(),jl()});window.addEventListener("keydown",s=>{if(!oe||oe.over){(s.key==="Enter"||s.key===" ")&&!_n.classList.contains("hidden")&&pa();return}if(s.key==="p"||s.key==="Escape"){Oh(!_s);return}if(s.key==="m"){Ih();return}if(!_s){if(oe.spot&&Ar(!0),s.key==="Shift"||s.key==="b"){jl();return}if(s.key==="ArrowLeft"||s.key==="a")Ri(oe,"left");else if(s.key==="ArrowRight"||s.key==="d")Ri(oe,"right");else if(s.key===" "&&oe.boostMeter>=1)jl();else if(s.key==="ArrowUp"||s.key==="w"||s.key===" ")Ri(oe,"jump");else return;s.preventDefault()}});let Dn=null;Lh.addEventListener("pointerdown",s=>{s.isPrimary&&(Dn={x:s.clientX,y:s.clientY,used:!1})});window.addEventListener("pointercancel",()=>Dn=null);window.addEventListener("contextmenu",s=>s.preventDefault());window.addEventListener("pointermove",s=>{if(!Dn||Dn.used||!oe||oe.over)return;const e=s.clientX-Dn.x,t=s.clientY-Dn.y;Math.max(Math.abs(e),Math.abs(t))<22||(Dn.used=!0,oe.spot&&Ar(!0),Math.abs(e)>Math.abs(t)?Ri(oe,e>0?"right":"left"):t<0&&Ri(oe,"jump"))});window.addEventListener("pointerup",s=>{s.isPrimary&&(Dn&&!Dn.used&&oe&&oe.spot?Ar(!0):Dn&&!Dn.used&&oe&&!oe.over&&s.target===Lh&&Ri(oe,s.clientX<innerWidth/2?"left":"right"),Dn=null)});Z("play").addEventListener("click",mM);const Eo=Z("board");let ma="";try{ma=localStorage.getItem("btm-name")??""}catch{}const Ip=s=>new Date(Date.UTC(Math.floor(s/1e4),Math.floor(s/100)%100-1,s%100)).toLocaleDateString("en-IN",{day:"numeric",month:"short",timeZone:"UTC"});let Dp=null,Np=null;const kp=(s,e)=>s.querySelectorAll(".lb-tabs button").forEach(t=>{t.classList.toggle("on",t.dataset.board===e),t.setAttribute("aria-selected",String(t.dataset.board===e))});async function Bh(s){Eo.classList.remove("hidden");const e=Z("board-list");e.innerHTML='<li class="muted">Loading…</li>';try{const t=await Bo(ei),n=Dp??(up(t)?"all":"today");kp(Eo,n),Z("board-proof").textContent=Th(t);const i=(n==="all"?t.allTime:t.today).slice(0,25);e.innerHTML=i.length?"":`<li class="muted">${n==="today"?"No scores yet today. Be the first!":"No scores yet. Be the first!"}</li>`,i.forEach((r,a)=>{const o=document.createElement("li");s&&r.name===s&&(o.className="me"),o.innerHTML=`<span class="pos">${a+1}</span><span></span><span>₹${r.score.toLocaleString("en-IN")}</span>`,o.children[1].textContent=r.name,n==="all"&&o.children[1].insertAdjacentHTML("beforeend",`<small>${Ip(r.day)}</small>`),e.appendChild(o)})}catch{e.innerHTML='<li class="muted">Couldn’t load the leaderboard. Check your connection.</li>'}}Eo.querySelectorAll(".lb-tabs button").forEach(s=>s.addEventListener("click",()=>{Dp=s.dataset.board,Bh(ma)}));Z("board-open").addEventListener("click",()=>Bh(ma));Z("board-close").addEventListener("click",()=>Eo.classList.add("hidden"));Z("name").value=ma;Z("submit").addEventListener("submit",async s=>{if(s.preventDefault(),!oe)return;const e=oe,t=f1(Z("name").value);if(!t)return;ma=t;try{localStorage.setItem("btm-name",t)}catch{}const n=Z("submit");n.classList.add("hidden");const i=await d1(ei,{name:t,score:Xs(e),coins:e.coins}).catch(()=>!1);i&&oi("leaderboard_post",{score:Xs(e)});const r=Z("rank");if(r.classList.remove("hidden"),!i){r.textContent="Couldn’t post your score. Try again later.",n.classList.remove("hidden");return}const a=await Bo(ei,!0).catch(()=>null),o=h=>h.findIndex(u=>u.name===t&&u.score===Xs(e)&&u.day===ei)+1,c=a?o(a.today):0,l=a?o(a.allTime):0;r.textContent=c?`You’re #${c} today${l?` and #${l} of all time`:""}! 🏆 Tap to see the board.`:"Posted! Tap to see the leaderboard.",zh(Xs(e),t),r.onclick=()=>Bh(t)});Z("again").addEventListener("click",pa);Z("reflect").addEventListener("submit",async s=>{s.preventDefault();const e=Z("reflect-a").value.trim().slice(0,200);if(e.length<2)return;const t=await g1(e,uo.level,uo.outcome).catch(()=>!1);try{localStorage.setItem("btm-reflected","1")}catch{}oi("reflection",{level:uo.level}),Z("reflect-note").textContent=t?"Thanks! Now go use it. 🐢":"Thanks! (Couldn’t send it right now.)",Z("reflect-a").disabled=!0});{const s=[`MADE BY ${`<a href="${$d}" target="_blank" rel="noopener">MILIND</a>`}`];s.push(`<a href="${$d}" target="_blank" rel="noopener">𝕏</a>`),s.push(`<a href="${aM}" target="_blank" rel="noopener">LINKEDIN</a>`),s.push('<a href="tel:+918777074677">+91 87770 74677</a>'),Z("credits").innerHTML=s.join(" · ")}Z("end-menu").addEventListener("click",()=>{Dh.classList.add("hidden"),oe=null,Je.clear(),_n.classList.remove("hidden")});Z("waitlist").addEventListener("submit",async s=>{s.preventDefault();const e=Z("wl-note"),t=m1(Z("wl-contact").value);if(!t){e.textContent="Please enter a valid email or 10-digit mobile number.";return}const n=await p1(t,"web_game").catch(()=>!1);n&&oi("waitlist_join",{kind:t.includes("@")?"email":"phone"}),e.textContent=n?"🎉 You’re on the list! We’ll tell you when Kip launches.":"Couldn’t save that. Please try again later.",n&&(Z("wl-contact").value="")});async function zh(s,e){const t=Z("live-board");let n;try{n=await Bo(ei,!!e)}catch{Z("lb-rows").innerHTML='<li class="gap">The global board opens soon. Your best is saved on this device.</li>';return}po={sc:s,postedAs:e};const i=Np??(up(n)?"all":"today");kp(t,i),t.classList.remove("hidden");const r=i==="all"?n.allTime:n.today,a=e?r:[...r,{name:"YOU",score:s,day:ei}].sort((f,g)=>g.score-f.score),o=e?a.findIndex(f=>f.name===e&&f.score===s):a.findIndex(f=>f.name==="YOU"&&f.score===s),c=Z("lb-rows");c.innerHTML="";const l=f=>{const g=document.createElement("li");f===o&&(g.className="you"),g.innerHTML=`<span>${f+1}</span><span></span><span>${a[f].score.toLocaleString("en-IN")}</span>`,g.children[1].textContent=f===o&&!e?"YOU · UNSAVED":a[f].name;const b=a[f].day;i==="all"&&b&&f!==o&&g.children[1].insertAdjacentHTML("beforeend",`<small>${Ip(b)}</small>`),c.appendChild(g)};for(let f=0;f<Math.min(3,a.length);f++)l(f);if(o>3){const f=document.createElement("li");f.className="gap",f.textContent="⋯",c.appendChild(f)}for(let f=Math.max(3,o-1);f<=Math.min(a.length-1,o+1);f++)l(f);const h=o>0?a[o-1]:null,u=i==="all"?" ALL TIME":" TODAY";Z("lb-proj").textContent=o<0?"":`${e?"RANK":"PROJECTED"} #${o+1}${u}${h?` · ${(h.score-s).toLocaleString("en-IN")} PTS BEHIND #${o}`:" · TOP OF THE BOARD! 👑"}`;const d=Th(n);d&&Z("lb-proj").insertAdjacentHTML("beforeend",`<small class="lb-proof-end">${d}</small>`)}let po=null;Z("live-board").querySelectorAll(".lb-tabs button").forEach(s=>s.addEventListener("click",()=>{Np=s.dataset.board,po&&zh(po.sc,po.postedAs)}));Ni||Bo(ei).then(s=>Z("poster-proof").textContent=Th(s)).catch(()=>{});function MM(s){const e=`${oM}?utm_source=web_game&utm_medium=social&utm_campaign=beat_the_melt`,t=`I reached level ${s.level} (${Xs(s).toLocaleString("en-IN")} pts) in Beat The Melt 🐢💸 How far can your savings take you?`,n=encodeURIComponent(e),i=encodeURIComponent(t);Z("sh-wa").onclick=()=>oi("share",{method:"whatsapp"}),Z("sh-x").onclick=()=>oi("share",{method:"x"}),Z("sh-wa").href=`https://wa.me/?text=${encodeURIComponent(`${t} ${e}`)}`,Z("sh-x").href=`https://x.com/intent/post?text=${i}&url=${n}`,Z("sh-copy").onclick=async()=>{try{await navigator.clipboard.writeText(`${t} ${e}`),oi("share",{method:"copy"}),Z("sh-copy").textContent="Copied ✓",window.setTimeout(()=>Z("sh-copy").textContent="Copy link",1600)}catch{}}}function Up(){Je.resize(innerWidth,innerHeight)}window.addEventListener("resize",Up);Up();let Ro=performance.now(),qi=0,ql=!1;document.addEventListener("visibilitychange",()=>{ql=document.hidden,ql?jt.stop():oe&&!oe.over&&!Zt&&jt.start(),Ro=performance.now()});let jr=1/60;const _r=new Map;function qs(s,e){_r.get(s)!==e&&(_r.set(s,e),Z(s).textContent=e)}function qr(s,e,t){const n=s+":"+e;_r.get(n)!==t&&(_r.set(n,t),Z(s).style[e]=t)}function Fp(s){requestAnimationFrame(Fp);const e=Math.min((s-Ro)/1e3,.05);Ro=s,jr+=(e-jr)*.1;let t=Math.abs(e-jr)<jr*.25?jr:e;if(!(ql||_s)&&Mi.classList.contains("hidden"))if(qi+=t,oe&&!oe.over&&$n>0){if($n>50)return void Je.update(oe,0,qi,t);$n-=t,pM(),$n<=0&&window.setTimeout(()=>Qs.classList.add("hidden"),450),Je.intro=Math.max(0,Math.min(1,1-($n-.3)/(Cp-.6))),Je.update(oe,0,qi,t)}else if(oe&&!oe.over){Je.intro=1;const n=oe.distance;Ni&&Vc(oe);const i=_M(t);if(t*=i,!oe.spot&&ri<=0){const d=Je.cues.shift();d&&d.obj.position.z<-8&&oe.distance>120&&Zs(d.kind,d.obj)}go(oe,t),uM(oe),Bl+=t,vM(Bl),Pp(oe),Je.update(oe,oe.distance-n,qi,t),qs("pocket",String(Math.round(oe.pocket))),qs("banked",String(Math.round(oe.banked))),Z("danger").classList.toggle("hidden",!(oe.gap<.3&&oe.pocket>mo)),yM(oe),qs("clock",`LEVEL ${oe.level}`);const r=Co(oe.level),a=Math.round(oe.levelSaved);qr("fund-fill","width",`${Math.min(100,a/r*100).toFixed(1)}%`),qs("fund-txt",`₹${a} / ₹${r}`),Z("fund").classList.toggle("ready",a>=r);const c=Yi-oe.distance%Yi,l=Z("jump-warn");l.classList.toggle("hidden",c>110),l.classList.toggle("ok",a>=r),qs("jump-warn",a>=r?`✓ JUMP FUND READY · ${Math.round(c)} m`:`⚠ JUMP IN ${Math.round(c)} m · BANK ₹${r-a} MORE!`);const h=Math.round(oe.speed*3.6);qs("speed",String(h));{const d=(188-Math.min(1,h/160)*188).toFixed(1);_r.get("arc")!==d&&(_r.set("arc",d),Z("speed-arc").setAttribute("stroke-dashoffset",d))}qr("boost-fill","width",`${(oe.burstT>0?oe.burstT/2.2*100:oe.boostMeter*100).toFixed(1)}%`),Z("boost-btn").classList.toggle("ready",oe.boostMeter>=1&&oe.burstT<=0);const u=oe.distance%Yi/Yi;qr("jm-fill","height",`${(u*100).toFixed(1)}%`),qr("jm-kip","bottom",`${(u*100).toFixed(1)}%`),qr("jm-melt","bottom",`${(Math.max(0,u-(oe.gap*.35+.02))*100).toFixed(1)}%`),jt.intensity=Math.min(1,(1-oe.gap)*.9+u*.35)}else if(oe)Je.update(oe,0,qi,t);else{(!ii||ii.over)&&(Je.clear(),ii=lf(ei+7));const n=ii.distance;Vc(ii),go(ii,t),ii.events.length=0,Je.intro=1,Je.update(ii,ii.distance-n,qi,t)}}requestAnimationFrame(Fp);Ni&&pa();if(dn.has("story")){Nh(()=>_n.classList.remove("hidden"));const s=Z("story-video");s.muted=!0,s.addEventListener("loadeddata",()=>{s.currentTime=Number(dn.get("story")),s.pause()},{once:!0})}const Jr=Number(dn.get("ff"))||0,rf=oe;if(Ni&&dn.has("cam")&&rf){const s=rf;$n=99,Je.intro=Number(dn.get("cam")),Je.update(s,0,1,1/60),requestAnimationFrame(()=>Je.update(s,0,1.05,1/60))}if(Ni&&Jr&&oe){const s=oe,e=s.distance;for(let t=0;t<Jr*60&&!s.over;t++)Vc(s),go(s,1/60),t<Jr*60-30?s.events.length=0:Pp(s);dn.has("end")&&!s.over&&(s.gap=-1,go(s,1/60)),s.over&&Gl(s),qi=Jr,Je.update(s,s.distance-e,qi,1/60),Z("pocket").textContent=String(Math.round(s.pocket)),Z("banked").textContent=String(Math.round(s.banked))}Promise.all([cM,document.fonts?.ready]).then(()=>window.setTimeout(()=>{Z("loading").classList.add("hidden");let s=!1;try{s=sessionStorage.getItem("btm-skip-story")==="1",sessionStorage.removeItem("btm-skip-story")}catch{}!_n.classList.contains("hidden")&&(Ni||dn.has("nostory")||s)&&Bp(),!Ni&&!dn.has("story")&&!dn.has("nostory")&&!s&&(_n.classList.add("hidden"),oi("story_play"),Nh(()=>_n.classList.remove("hidden"),!0))},350));const Op=new Image;Op.onload=()=>_n.classList.add("has-art");Op.src="poster.jpg";function Bp(){const s=Z("poster-video");if(s.dataset.on)return void s.play().catch(()=>{});s.dataset.on="1",s.src=Ao()?"trailer_bg_m.mp4":"trailer_bg.mp4",s.addEventListener("playing",()=>_n.classList.add("playing"),{once:!0}),s.play().catch(()=>{})}new MutationObserver(()=>{const s=Z("poster-video");_n.classList.contains("hidden")?s.pause():Bp()}).observe(_n,{attributes:!0,attributeFilter:["class"]});{const s=Z("world-pick");for(const e of yy){const t=document.createElement("button");t.type="button",t.setAttribute("role","radio"),t.setAttribute("aria-checked",String(e.id===at)),t.className=e.id===at?"on":"",t.innerHTML=`<span>${e.emoji}</span>${e.label}`,t.onclick=()=>{e.id!==at&&(oi("world_pick",{world:e.id}),wy(e.id))},s.appendChild(t)}}
