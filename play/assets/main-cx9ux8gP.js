import"./modulepreload-polyfill-B5Qt9EMX.js";const Wa={fd:{label:"BANK FD",rate:.003,vol:0,min:0},mf:{label:"MUTUAL FUND",rate:.0055,vol:0,min:0},bond:{label:"BONDS",rate:.0038,vol:0,min:0},equity:{label:"STOCKS",rate:.0075,vol:.025,min:0},reit:{label:"REIT",rate:.005,vol:.004,min:0},fno:{label:"F&O",rate:0,vol:0,min:0},aif:{label:"AIF",rate:.01,vol:.01,min:100}},Ep=s=>s<=1?["fd","mf"]:s===2?["fd","mf","bond","equity"]:s===3?["fd","mf","bond","equity","reit","fno"]:["fd","mf","bond","equity","reit","fno","aif"],Ap=.3,Vd={magnet:7,shield:12,sip:8},Dl={coin:{good:!0,title:"Coins",line:"Your money. Grab as many as you can.",move:"Swipe ← → to grab"},gate:{good:!0,title:"INVEST gate",line:"Bank your coins here. Banked money grows and The Melt can’t touch it.",move:"Run through it"},sale:{good:!1,title:"SALE stall",line:"Impulse buys. They grab your idle coins.",move:"Swerve to another lane"},fee:{good:!1,title:"FEE bar",line:"Fees quietly nibble your money.",move:"Swipe ↑ to jump it"},scooter:{good:!1,title:"Traffic",line:"Crash and you drop coins, and The Melt catches up.",move:"Swerve, or swipe ↑ to jump bikes and cars"},booster:{good:!0,title:"Boosters",line:"🧲 pulls in coins · 🛡️ FD Shield blocks one hit · 🔁 SIP banks for you.",move:"Grab them!"}},Rp=13,bi=2.4,yi=["taxi","car","auto","rider","rider","car","taxi","bus"],Wd=new Set(["taxi","car","rider","bike"]),Wi=440,bo=s=>Math.round(220*Math.pow(1+.3*(s-1),1.3)/10)*10,io=5,Cp=.045,jd=.62,Xd=1.5,Pp=1.5,qd=130;function Lh(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Lp(s=new Date){const e=new Date(s.getTime()+198e5);return e.getUTCFullYear()*1e4+(e.getUTCMonth()+1)*100+e.getUTCDate()}function Yd(s,e=!1){const t={time:0,speed:16,distance:0,lane:0,laneX:0,jumpT:0,pocket:0,banked:0,gap:.62,coins:0,melted:0,hits:0,banks:0,over:!1,outcome:null,level:1,levelSaved:0,streak:0,ents:[],nextRowAt:14,nextGateAt:52,nextId:1,events:[],rng:Lh(s),rng2:Lh(s^1540483477),holdings:{},invested:{},lost:{fee:0,sale:0,scooter:0,fno:0},hurtT:0,leap:!1,boost:{magnet:0,shield:0,sip:0},autoBankT:0,boostMeter:.35,burstT:0,walkthrough:!1,spot:null,spotsSeen:[],timeScale:1};for(t.walkthrough=e;t.nextRowAt<qd;)$d(t);return t}function wi(s,e){if(s.over)return;if(e==="jump"){s.jumpT<=0&&(s.jumpT=jd,s.events.push({kind:"jump"}));return}const t=Math.max(-1,Math.min(1,s.lane+(e==="left"?-1:1)));t!==s.lane&&(s.lane=t,s.events.push({kind:"lane"}))}function Kd(s){if(s.jumpT<=0)return s.leap=!1,0;const e=s.leap?Xd:jd,t=1-s.jumpT/e;return 4*(s.leap?4.2:Pp)*t*(1-t)}const dn=(s,e,t,n,i={})=>{const r=Math.floor(s.rng()*8),a=e==="gate"?(()=>{const o=Ep(s.level);return o[r%o.length]})():void 0;s.ents.push({id:s.nextId++,kind:e,lane:t,z:n,done:!1,variant:r,...a?{asset:a}:{},...i})},No=s=>Object.values(s.holdings).reduce((e,t)=>e+(t??0),0);function $d(s){const e=s.nextRowAt-s.distance,t=s.rng,n=Math.floor(t()*3)-1,i=Jd(s),r=Math.ceil(s.nextRowAt/Wi)*Wi;if(r-s.nextRowAt<34){s.ents.some(c=>c.kind==="chasm"&&Math.abs(c.z+s.distance-r)<1)||dn(s,"chasm",0,r-s.distance),s.nextRowAt=r+18;return}if(r-s.nextRowAt<70&&r-s.nextRowAt>=34&&!s.ents.some(c=>c.kind==="gate"&&Math.abs(c.z+s.distance-(r-40))<3)){dn(s,"gate",n,r-40-s.distance);for(let c=1;c<=4;c++)dn(s,"coin",n,r-40-s.distance-c*2.6)}if(Math.abs(s.nextRowAt-(r-40))<10){s.nextRowAt=r-40+10;return}if(s.nextRowAt>=s.nextGateAt){dn(s,"gate",n,e);for(let c=1;c<=3;c++)dn(s,"coin",n,e-c*2.6);s.nextGateAt+=62+t()*26,s.nextRowAt+=16;return}const a=s.level===1?s.nextRowAt:1/0;if(a<110){const c=4+Math.floor(t()*3);for(let h=0;h<c;h++)dn(s,"coin",n,e+h*2.4);s.nextRowAt+=c*2.4+7;return}if(t()<.5-i*.1){const c=4+Math.floor(t()*3),h=t()<.3&&s.nextRowAt+c*2.4+14<s.nextGateAt;for(let u=0;u<c;u++)dn(s,"coin",n,e+u*2.4);h?dn(s,"fee",n,e+c*2.4+2):a>150&&s.nextRowAt+c*2.4+14<s.nextGateAt&&t()<.22&&dn(s,["magnet","shield","sip"][Math.floor(t()*3)],n,e+c*2.4+2.4),s.nextRowAt+=c*2.4+(h?8:6);return}if(s.nextGateAt-s.nextRowAt<14){for(let c=0;c<3;c++)dn(s,"coin",n,e+c*2.4);s.nextRowAt=s.nextGateAt;return}const o=a<190?["fee"]:a<270?["fee","sale"]:["sale","fee","scooter","scooter"],l=o[Math.floor(t()*o.length)];if(dn(s,l,n,e,l==="scooter"?{speed:5+t()*3}:{}),a>300&&t()<.35+i*.35){const h=[-1,0,1].filter(f=>f!==n)[Math.floor(t()*2)],u=o[Math.floor(t()*o.length)];dn(s,u,h,e+(t()<.5?0:5),u==="scooter"?{speed:5+t()*3}:{});const d=[-1,0,1].find(f=>f!==n&&f!==h);dn(s,"coin",d,e),dn(s,"coin",d,e+2.4)}s.nextRowAt+=12+t()*6-i*4}function Uo(s,e){if(s.boost.shield>0){s.boost.shield=0,s.hurtT=.2,s.events.push({kind:"blocked"});return}const t=e==="sale"?.35:e==="scooter"?.3:.2,n=Math.max(s.pocket*t,e==="fee"?3:4),i=Math.min(n,s.pocket);s.pocket-=i,s.lost[e]+=i,s.gap-=e==="fee"?.1:.17,s.hits++,s.streak=0,s.hurtT=.5,s.events.push({kind:e,amount:Math.round(i)})}function so(s,e){if(s.over)return;const t=Math.min(e,.05);Dp(s);const n=s.spot?0:1;s.timeScale+=(n-s.timeScale)*Math.min(1,t*7),Math.abs(n-s.timeScale)<.02&&(s.timeScale=n);const i=t*s.timeScale;if(i<=0)return;s.time+=i;const r=Jd(s);s.burstT=Math.max(0,s.burstT-i),s.speed=16+16*r+(s.burstT>0?12:0),s.burstT>0&&(s.gap+=.05*i);const a=s.speed*i;s.distance+=a,s.jumpT=Math.max(0,s.jumpT-i),s.hurtT=Math.max(0,s.hurtT-i),s.laneX+=Math.sign(s.lane-s.laneX)*Math.min(Math.abs(s.lane-s.laneX),9*i);const o=s.pocket*Cp*i;s.pocket-=o,s.melted+=o;for(const c of Object.keys(s.holdings)){const h=Wa[c],u=s.holdings[c]??0;if(!u)continue;const d=h.vol?(s.rng2()*2-1)*h.vol*Math.sqrt(i)*3:0;s.holdings[c]=Math.max(0,u*(1+h.rate*i+d))}if(s.banked=No(s),s.boost.magnet=Math.max(0,s.boost.magnet-i),s.boost.sip=Math.max(0,s.boost.sip-i),s.boost.shield=Math.max(0,s.boost.shield-i),s.boost.sip>0&&(s.autoBankT+=i,s.autoBankT>=1&&s.pocket>=1)){s.autoBankT=0;const c=s.pocket;s.holdings.mf=(s.holdings.mf??0)+c,s.invested.mf=(s.invested.mf??0)+c,s.banked=No(s),s.levelSaved+=c,s.pocket=0,s.gap+=.015,s.events.push({kind:"autoBank",amount:Math.round(c)})}s.gap-=(.018+.03*r+Math.min(s.pocket,150)*12e-5)*i;const l=Kd(s)>.55;for(const c of s.ents){if(c.done){c.z-=a;continue}if(c.z-=a-(c.speed??0)*i,c.speed&&c.z>8){const u=(d,f,p)=>s.ents.some(b=>b!==c&&!b.done&&b.lane===d&&b.kind!=="coin"&&b.z>c.z+f&&b.z<c.z+p);if(u(c.lane,0,9)){const d=[c.lane-1,c.lane+1].filter(f=>f>=-1&&f<=1&&!u(f,-6,12));if(d.length)c.lane=d[0];else{const f=s.ents.find(p=>p!==c&&!p.done&&p.lane===c.lane&&p.kind!=="coin"&&p.z>c.z&&p.z<c.z+9);c.z=Math.min(c.z,f.z-7)}}}if(c.z>.7||c.z<-.7)continue;if(c.kind==="chasm"){c.done=!0;const u=bo(s.level);if(s.levelSaved>=u)s.levelSaved=0,s.jumpT=Xd,s.leap=!0,s.level++,s.gap=Math.min(1,s.gap+.25),s.events.push({kind:"leap",amount:u}),s.events.push({kind:"levelUp",amount:s.level});else{s.over=!0,s.outcome="fell",s.events.push({kind:"fell",amount:u});return}continue}const h=c.kind==="coin"&&s.boost.magnet>0?2.5:.45;if(!(Math.abs(c.lane-s.laneX)>h))switch(c.kind){case"coin":c.done=!0,s.streak++;const u=s.streak>=24?3:s.streak>=10?2:1;(s.streak===10||s.streak===24)&&s.events.push({kind:"combo",amount:u}),s.pocket+=io*u,s.coins++,s.gap+=.0015,s.events.push({kind:"coin",amount:io});break;case"gate":{c.done=!0;const d=c.asset??"fd";let f=s.pocket;if(d==="aif"&&f<Wa.aif.min){s.events.push({kind:"aifMin",amount:Wa.aif.min,asset:d});break}if(d==="fno"&&f>0){const p=s.rng2()<Ap,b=p?f*2:f*.35;s.events.push({kind:"fno",amount:Math.round(b-f),win:p,asset:d}),p||(s.lost.fno+=f-b),s.invested.fno=(s.invested.fno??0)+f,f=b}d!=="fno"&&(s.invested[d]=(s.invested[d]??0)+f),s.holdings[d]=(s.holdings[d]??0)+f,s.banked=No(s),s.levelSaved+=f,s.pocket=0,s.banks++,s.boostMeter=Math.min(1,s.boostMeter+.12+Math.min(f,80)*.004),s.gap+=f>0?.05+Math.min(f,120)*.0011:.01,s.events.push({kind:"bank",amount:Math.round(f),asset:d});break}case"magnet":case"shield":case"sip":c.done=!0,s.boost[c.kind]=Vd[c.kind],s.gap+=.02,s.events.push({kind:"booster",booster:c.kind});break;case"fee":if(l)break;c.done=!0,Uo(s,"fee");break;case"scooter":if(l&&Wd.has(yi[c.variant%yi.length]))break;c.done=!0,Uo(s,"scooter");break;case"sale":c.done=!0,Uo(s,c.kind);break}}for(s.gap=Math.min(1,s.gap),s.ents=s.ents.filter(c=>c.z>-12);s.nextRowAt-s.distance<qd;)$d(s);s.gap<=0&&(s.gap=0,s.over=!0,s.outcome="caught",s.events.push({kind:"caught"}))}const Vs=s=>Math.round(s.banked+s.distance/4);function Ip(s){const e=s.coins*io;return e<=0?0:Math.round((s.banked/e-1)*100)}function Pc(s){if(s.over)return;const e=s.ents.filter(r=>!r.done&&r.z>0&&r.z<22),t=[-1,0,1],n=r=>{let a=r===s.lane?.5:0;for(const o of e){if(o.lane!==r)continue;const l=1/(1+o.z*.15);o.kind==="coin"?a+=1*l:o.kind==="gate"?a+=(s.pocket>0?6:1)*l:o.kind==="fee"?a-=.5*l:a-=12*l}return a},i=t.reduce((r,a)=>n(a)>n(r)?a:r,s.lane);i<s.lane&&Math.abs(s.laneX-s.lane)<.2?wi(s,"left"):i>s.lane&&Math.abs(s.laneX-s.lane)<.2&&wi(s,"right"),e.some(r=>(r.kind==="fee"||r.kind==="scooter"&&Wd.has(yi[r.variant%yi.length]))&&r.lane===s.lane&&r.z<4.5&&r.z>1.5)&&wi(s,"jump")}const Ih={coin:"coin",gate:"gate",sale:"sale",fee:"fee",scooter:"scooter",magnet:"booster",shield:"booster",sip:"booster"};function Dp(s){if(!s.walkthrough||s.spot)return;let e=null;for(const n of s.ents){if(n.done||n.z>Rp||n.z<4)continue;const i=Ih[n.kind];!i||s.spotsSeen.includes(i)||(!e||n.z<e.z)&&(e=n)}if(!e)return;const t=Ih[e.kind];s.spotsSeen.push(t),s.spot={id:e.id,spot:t},s.events.push({kind:"spot"})}function Np(s){s.spot=null}function Up(s){s.spot=null,s.walkthrough=!1}const kp=2.2;function Fp(s){return s.over||s.boostMeter<1||s.burstT>0?!1:(s.boostMeter=0,s.burstT=kp,s.events.push({kind:"burst"}),!0)}function Jd(s){const e=s.distance%Wi/Wi;return Math.min(1,(s.level-1)*.16+e*.12)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nl="170",Op=0,Dh=1,Bp=2,Qd=1,Zd=2,vi=3,Ri=0,Qt=1,Ht=2,Ti=0,Ys=1,Ei=2,Nh=3,Uh=4,zp=5,os=100,Hp=101,Gp=102,Vp=103,Wp=104,jp=200,Xp=201,qp=202,Yp=203,Lc=204,Ic=205,Kp=206,$p=207,Jp=208,Qp=209,Zp=210,em=211,tm=212,nm=213,im=214,Dc=0,ro=1,Nc=2,Qs=3,Uc=4,kc=5,Fc=6,Oc=7,Ul=0,sm=1,rm=2,Yi=0,ef=1,tf=2,nf=3,kl=4,am=5,sf=6,rf=7,kh="attached",om="detached",af=300,Zs=301,er=302,Bc=303,zc=304,vo=306,Vn=1e3,ji=1001,ao=1002,cn=1003,of=1004,Fr=1005,Mn=1006,ja=1007,Mi=1008,Ci=1009,cf=1010,lf=1011,Yr=1012,Fl=1013,ds=1014,qn=1015,ii=1016,Ol=1017,Bl=1018,tr=1020,hf=35902,uf=1021,df=1022,In=1023,ff=1024,pf=1025,Ks=1026,nr=1027,zl=1028,Hl=1029,mf=1030,Gl=1031,Vl=1033,Xa=33776,qa=33777,Ya=33778,Ka=33779,Hc=35840,Gc=35841,Vc=35842,Wc=35843,jc=36196,Xc=37492,qc=37496,Yc=37808,Kc=37809,$c=37810,Jc=37811,Qc=37812,Zc=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,al=37820,ol=37821,$a=36492,cl=36494,ll=36495,gf=36283,hl=36284,ul=36285,dl=36286,Kr=2300,$r=2301,ko=2302,Fh=2400,Oh=2401,Bh=2402,cm=2500,lm=0,bf=1,fl=2,hm=3200,um=3201,Wl=0,dm=1,Vi="",At="srgb",hn="srgb-linear",_o="linear",ut="srgb",xs=7680,zh=519,fm=512,pm=513,mm=514,vf=515,gm=516,bm=517,vm=518,_m=519,pl=35044,Hh="300 es",Si=2e3,oo=2001;class dr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gh=1234567;const Gr=Math.PI/180,ir=180/Math.PI;function Yn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[s&255]+en[s>>8&255]+en[s>>16&255]+en[s>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function zt(s,e,t){return Math.max(e,Math.min(t,s))}function jl(s,e){return(s%e+e)%e}function xm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ym(s,e,t){return s!==e?(t-s)/(e-s):0}function Vr(s,e,t){return(1-t)*s+t*e}function Mm(s,e,t,n){return Vr(s,e,1-Math.exp(-t*n))}function Sm(s,e=1){return e-Math.abs(jl(s,e*2)-e)}function wm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Tm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Em(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Am(s,e){return s+Math.random()*(e-s)}function Rm(s){return s*(.5-Math.random())}function Cm(s){s!==void 0&&(Gh=s);let e=Gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pm(s){return s*Gr}function Lm(s){return s*ir}function Im(s){return(s&s-1)===0&&s!==0}function Dm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Nm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Um(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function dt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Jr={DEG2RAD:Gr,RAD2DEG:ir,generateUUID:Yn,clamp:zt,euclideanModulo:jl,mapLinear:xm,inverseLerp:ym,lerp:Vr,damp:Mm,pingpong:Sm,smoothstep:wm,smootherstep:Tm,randInt:Em,randFloat:Am,randFloatSpread:Rm,seededRandom:Cm,degToRad:Pm,radToDeg:Lm,isPowerOfTwo:Im,ceilPowerOfTwo:Dm,floorPowerOfTwo:Nm,setQuaternionFromProperEuler:Um,normalize:dt,denormalize:Wn};class te{constructor(e=0,t=0){te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,n,i,r,a,o,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],b=i[0],g=i[3],m=i[6],_=i[1],M=i[4],v=i[7],x=i[2],y=i[5],A=i[8];return r[0]=a*b+o*_+l*x,r[3]=a*g+o*M+l*y,r[6]=a*m+o*v+l*A,r[1]=c*b+h*_+u*x,r[4]=c*g+h*M+u*y,r[7]=c*m+h*v+u*A,r[2]=d*b+f*_+p*x,r[5]=d*g+f*M+p*y,r[8]=d*m+f*v+p*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/p;return e[0]=u*b,e[1]=(i*c-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=d*b,e[4]=(h*t-i*l)*b,e[5]=(i*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fo.makeScale(e,t)),this}rotate(e){return this.premultiply(Fo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fo=new We;function _f(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Qr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function km(){const s=Qr("canvas");return s.style.display="block",s}const Vh={};function Or(s){s in Vh||(Vh[s]=!0,console.warn(s))}function Fm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Om(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bm(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const $e={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ut&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ut&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?_o:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Wh=[.64,.33,.3,.6,.15,.06],jh=[.2126,.7152,.0722],Xh=[.3127,.329],qh=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$e.define({[hn]:{primaries:Wh,whitePoint:Xh,transfer:_o,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:jh,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:Wh,whitePoint:Xh,transfer:ut,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:jh,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});let ys;class zm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ys===void 0&&(ys=Qr("canvas")),ys.width=e.width,ys.height=e.height;const n=ys.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hm=0;class xf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Oo(i[a].image)):r.push(Oo(i[a]))}else r=Oo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Oo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gm=0;class Ft extends dr{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,n=ji,i=ji,r=Mn,a=Mi,o=In,l=Ci,c=Ft.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Yn(),this.name="",this.source=new xf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=af;Ft.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,n=0,i=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,v=(f+1)/2,x=(m+1)/2,y=(h+d)/4,A=(u+b)/4,C=(p+g)/4;return M>v&&M>x?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=y/n,r=A/n):v>x?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=y/i,r=C/i):x<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(x),n=A/r,i=C/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-b)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vm extends dr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ft(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new xf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends Vm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class yf extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wm extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ji{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=b;return}if(u!==b||l!==d||c!==f||h!==p){let g=1-o;const m=l*d+c*f+h*p+u*b,_=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const x=Math.sqrt(M),y=Math.atan2(x,m*_);g=Math.sin(g*y)/x,o=Math.sin(o*y)/x}const v=o*_;if(l=l*g+d*v,c=c*g+f*v,h=h*g+p*v,u=u*g+b*v,g===1-o){const x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(e=0,t=0,n=0){E.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bo=new E,Kh=new Ji;class Sn{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),la.subVectors(this.max,Mr),Ms.subVectors(e.a,Mr),Ss.subVectors(e.b,Mr),ws.subVectors(e.c,Mr),Di.subVectors(Ss,Ms),Ni.subVectors(ws,Ss),Zi.subVectors(Ms,ws);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-Zi.z,Zi.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,Zi.z,0,-Zi.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-Zi.y,Zi.x,0];return!zo(t,Ms,Ss,ws,la)||(t=[1,0,0,0,1,0,0,0,1],!zo(t,Ms,Ss,ws,la))?!1:(ha.crossVectors(Di,Ni),t=[ha.x,ha.y,ha.z],zo(t,Ms,Ss,ws,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ui=[new E,new E,new E,new E,new E,new E,new E,new E],On=new E,ca=new Sn,Ms=new E,Ss=new E,ws=new E,Di=new E,Ni=new E,Zi=new E,Mr=new E,la=new E,ha=new E,es=new E;function zo(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){es.fromArray(s,r);const o=i.x*Math.abs(es.x)+i.y*Math.abs(es.y)+i.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const jm=new Sn,Sr=new E,Ho=new E;class ai{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):jm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);const t=Sr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Sr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(Ho)),this.expandByPoint(Sr.copy(e.center).sub(Ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new E,Go=new E,ua=new E,Ui=new E,Vo=new E,da=new E,Wo=new E;class xo{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Go.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(Go);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ua),o=Ui.dot(this.direction),l=-Ui.dot(ua),c=Ui.lengthSq(),h=Math.abs(1-a*a);let u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Go).addScaledVector(ua,d),f}intersectSphere(e,t){di.subVectors(e.center,this.origin);const n=di.dot(this.direction),i=di.dot(di)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,i,r){Vo.subVectors(t,e),da.subVectors(n,e),Wo.crossVectors(Vo,da);let a=this.direction.dot(Wo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ui.subVectors(this.origin,e);const l=o*this.direction.dot(da.crossVectors(Ui,da));if(l<0)return null;const c=o*this.direction.dot(Vo.cross(Ui));if(c<0||l+c>a)return null;const h=-o*Ui.dot(Wo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,p,b,g){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,b,g)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,b,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-b*u}else if(e.order==="XZY"){const d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,qm)}lookAt(e,t,n){const i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),ki.crossVectors(n,_n),ki.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),ki.crossVectors(n,_n)),ki.normalize(),fa.crossVectors(_n,ki),i[0]=ki.x,i[4]=fa.x,i[8]=_n.x,i[1]=ki.y,i[5]=fa.y,i[9]=_n.y,i[2]=ki.z,i[6]=fa.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],b=n[6],g=n[10],m=n[14],_=n[3],M=n[7],v=n[11],x=n[15],y=i[0],A=i[4],C=i[8],w=i[12],S=i[1],L=i[5],H=i[9],z=i[13],W=i[2],Z=i[6],X=i[10],ie=i[14],q=i[3],ue=i[7],ve=i[11],Pe=i[15];return r[0]=a*y+o*S+l*W+c*q,r[4]=a*A+o*L+l*Z+c*ue,r[8]=a*C+o*H+l*X+c*ve,r[12]=a*w+o*z+l*ie+c*Pe,r[1]=h*y+u*S+d*W+f*q,r[5]=h*A+u*L+d*Z+f*ue,r[9]=h*C+u*H+d*X+f*ve,r[13]=h*w+u*z+d*ie+f*Pe,r[2]=p*y+b*S+g*W+m*q,r[6]=p*A+b*L+g*Z+m*ue,r[10]=p*C+b*H+g*X+m*ve,r[14]=p*w+b*z+g*ie+m*Pe,r[3]=_*y+M*S+v*W+x*q,r[7]=_*A+M*L+v*Z+x*ue,r[11]=_*C+M*H+v*X+x*ve,r[15]=_*w+M*z+v*ie+x*Pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],b=e[7],g=e[11],m=e[15];return p*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+b*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+g*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+m*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],b=e[13],g=e[14],m=e[15],_=u*g*c-b*d*c+b*l*f-o*g*f-u*l*m+o*d*m,M=p*d*c-h*g*c-p*l*f+a*g*f+h*l*m-a*d*m,v=h*b*c-p*u*c+p*o*f-a*b*f-h*o*m+a*u*m,x=p*u*l-h*b*l-p*o*d+a*b*d+h*o*g-a*u*g,y=t*_+n*M+i*v+r*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/y;return e[0]=_*A,e[1]=(b*d*r-u*g*r-b*i*f+n*g*f+u*i*m-n*d*m)*A,e[2]=(o*g*r-b*l*r+b*i*c-n*g*c-o*i*m+n*l*m)*A,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*A,e[4]=M*A,e[5]=(h*g*r-p*d*r+p*i*f-t*g*f-h*i*m+t*d*m)*A,e[6]=(p*l*r-a*g*r-p*i*c+t*g*c+a*i*m-t*l*m)*A,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*f+t*l*f)*A,e[8]=v*A,e[9]=(p*u*r-h*b*r-p*n*f+t*b*f+h*n*m-t*u*m)*A,e[10]=(a*b*r-p*o*r+p*n*c-t*b*c-a*n*m+t*o*m)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*A,e[12]=x*A,e[13]=(h*b*i-p*u*i+p*n*d-t*b*d-h*n*g+t*u*g)*A,e[14]=(p*o*i-a*b*i-p*n*l+t*b*l+a*n*g-t*o*g)*A,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,b=a*h,g=a*u,m=o*u,_=l*c,M=l*h,v=l*u,x=n.x,y=n.y,A=n.z;return i[0]=(1-(b+m))*x,i[1]=(f+v)*x,i[2]=(p-M)*x,i[3]=0,i[4]=(f-v)*y,i[5]=(1-(d+m))*y,i[6]=(g+_)*y,i[7]=0,i[8]=(p+M)*A,i[9]=(g-_)*A,i[10]=(1-(d+b))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ts.set(i[0],i[1],i[2]).length();const a=Ts.set(i[4],i[5],i[6]).length(),o=Ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Bn.copy(this);const c=1/r,h=1/a,u=1/o;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Si){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,p;if(o===Si)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===oo)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Si){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,f=(n+i)*h;let p,b;if(o===Si)p=(a+r)*u,b=-2*u;else if(o===oo)p=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=b,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ts=new E,Bn=new Ue,Xm=new E(0,0,0),qm=new E(1,1,1),ki=new E,fa=new E,_n=new E,$h=new Ue,Jh=new Ji;class Jn{constructor(e=0,t=0,n=0,i=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $h.makeRotationFromQuaternion(e),this.setFromRotationMatrix($h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class Mf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ym=0;const Qh=new E,Es=new Ji,fi=new Ue,pa=new E,wr=new E,Km=new E,$m=new Ji,Zh=new E(1,0,0),eu=new E(0,1,0),tu=new E(0,0,1),nu={type:"added"},Jm={type:"removed"},As={type:"childadded",child:null},jo={type:"childremoved",child:null};class Tt extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new E,t=new Jn,n=new Ji,i=new E(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new We}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Zh,e)}rotateY(e){return this.rotateOnAxis(eu,e)}rotateZ(e){return this.rotateOnAxis(tu,e)}translateOnAxis(e,t){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zh,e)}translateY(e){return this.translateOnAxis(eu,e)}translateZ(e){return this.translateOnAxis(tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(wr,pa,this.up):fi.lookAt(pa,wr,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),Es.setFromRotationMatrix(fi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nu),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm),jo.child=e,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nu),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,$m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Tt.DEFAULT_UP=new E(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new E,pi=new E,Xo=new E,mi=new E,Rs=new E,Cs=new E,iu=new E,qo=new E,Yo=new E,Ko=new E,$o=new st,Jo=new st,Qo=new st;class Pn{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),zn.subVectors(e,t),i.cross(zn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){zn.subVectors(i,t),pi.subVectors(n,t),Xo.subVectors(e,t);const a=zn.dot(zn),o=zn.dot(pi),l=zn.dot(Xo),c=pi.dot(pi),h=pi.dot(Xo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return $o.setScalar(0),Jo.setScalar(0),Qo.setScalar(0),$o.fromBufferAttribute(e,t),Jo.fromBufferAttribute(e,n),Qo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector($o,r.x),a.addScaledVector(Jo,r.y),a.addScaledVector(Qo,r.z),a}static isFrontFacing(e,t,n,i){return zn.subVectors(n,t),pi.subVectors(e,t),zn.cross(pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),zn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Pn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Rs.subVectors(i,n),Cs.subVectors(r,n),qo.subVectors(e,n);const l=Rs.dot(qo),c=Cs.dot(qo);if(l<=0&&c<=0)return t.copy(n);Yo.subVectors(e,i);const h=Rs.dot(Yo),u=Cs.dot(Yo);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Rs,a);Ko.subVectors(e,r);const f=Rs.dot(Ko),p=Cs.dot(Ko);if(p>=0&&f<=p)return t.copy(r);const b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Cs,o);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return iu.subVectors(r,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(iu,o);const m=1/(g+b+d);return a=b*m,o=d*m,t.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Zo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=jl(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Zo(a,r,e+1/3),this.g=Zo(a,r,e),this.b=Zo(a,r,e-1/3)}return $e.toWorkingColorSpace(this,i),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){const n=Sf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return $e.fromWorkingColorSpace(tn.copy(this),e),Math.round(zt(tn.r*255,0,255))*65536+Math.round(zt(tn.g*255,0,255))*256+Math.round(zt(tn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(tn.copy(this),t);const n=tn.r,i=tn.g,r=tn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=At){$e.fromWorkingColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,i=tn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(ma);const n=Vr(Fi.h,ma.h,t),i=Vr(Fi.s,ma.s,t),r=Vr(Fi.l,ma.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new le;le.NAMES=Sf;let Qm=0;class Nn extends dr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Yn(),this.name="",this.blending=Ys,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Ic,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ic&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class lt extends Nn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new E,ga=new te;class Ot{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}}class wf extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Tf extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qe extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Zm=0;const En=new Ue,ec=new Tt,Ps=new E,xn=new Sn,Tr=new Sn,jt=new E;class mt extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_f(e)?Tf:wf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return ec.lookAt(e),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(xn.min,Tr.min),xn.expandByPoint(jt),jt.addVectors(xn.max,Tr.max),xn.expandByPoint(jt)):(xn.expandByPoint(Tr.min),xn.expandByPoint(Tr.max))}xn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)jt.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(e,c),jt.add(Ps)),i=Math.max(i,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new E,l[C]=new E;const c=new E,h=new E,u=new E,d=new te,f=new te,p=new te,b=new E,g=new E;function m(C,w,S){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const L=1/(f.x*p.y-p.x*f.y);isFinite(L)&&(b.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(L),o[C].add(b),o[w].add(b),o[S].add(b),l[C].add(g),l[w].add(g),l[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,w=_.length;C<w;++C){const S=_[C],L=S.start,H=S.count;for(let z=L,W=L+H;z<W;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const M=new E,v=new E,x=new E,y=new E;function A(C){x.fromBufferAttribute(i,C),y.copy(x);const w=o[C];M.copy(w),M.sub(x.multiplyScalar(x.dot(w))).normalize(),v.crossVectors(y,w);const L=v.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,L)}for(let C=0,w=_.length;C<w;++C){const S=_[C],L=S.start,H=S.count;for(let z=L,W=L+H;z<W;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new E,r=new E,a=new E,o=new E,l=new E,c=new E,h=new E,u=new E;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ot(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const su=new Ue,ts=new xo,ba=new ai,ru=new E,va=new E,_a=new E,xa=new E,tc=new E,ya=new E,au=new E,Ma=new E;class I extends Tt{constructor(e=new mt,t=new lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(tc.fromBufferAttribute(u,e),a?ya.addScaledVector(tc,h):ya.addScaledVector(tc.sub(t),h))}t.add(ya)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(ba.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ba,ru)===null||ts.origin.distanceToSquared(ru)>(e.far-e.near)**2))&&(su.copy(r).invert(),ts.copy(e.ray).applyMatrix4(su),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){const g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,x=M;v<x;v+=3){const y=o.getX(v),A=o.getX(v+1),C=o.getX(v+2);i=Sa(this,m,e,n,c,h,u,y,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){const _=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);i=Sa(this,a,e,n,c,h,u,_,M,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){const g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,x=M;v<x;v+=3){const y=v,A=v+1,C=v+2;i=Sa(this,m,e,n,c,h,u,y,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){const _=g,M=g+1,v=g+2;i=Sa(this,a,e,n,c,h,u,_,M,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function e0(s,e,t,n,i,r,a,o){let l;if(e.side===Qt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Ri,o),l===null)return null;Ma.copy(o),Ma.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Ma);return c<t.near||c>t.far?null:{distance:c,point:Ma.clone(),object:s}}function Sa(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,va),s.getVertexPosition(l,_a),s.getVertexPosition(c,xa);const h=e0(s,e,t,n,va,_a,xa,au);if(h){const u=new E;Pn.getBarycoord(au,va,_a,xa,u),i&&(h.uv=Pn.getInterpolatedAttribute(i,o,l,c,u,new te)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,o,l,c,u,new te)),a&&(h.normal=Pn.getInterpolatedAttribute(a,o,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new E,materialIndex:0};Pn.getNormal(va,_a,xa,d.normal),h.face=d,h.barycoord=u}return h}class ze extends mt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function p(b,g,m,_,M,v,x,y,A,C,w){const S=v/A,L=x/C,H=v/2,z=x/2,W=y/2,Z=A+1,X=C+1;let ie=0,q=0;const ue=new E;for(let ve=0;ve<X;ve++){const Pe=ve*L-z;for(let qe=0;qe<Z;qe++){const pt=qe*S-H;ue[b]=pt*_,ue[g]=Pe*M,ue[m]=W,c.push(ue.x,ue.y,ue.z),ue[b]=0,ue[g]=0,ue[m]=y>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(qe/A),u.push(1-ve/C),ie+=1}}for(let ve=0;ve<C;ve++)for(let Pe=0;Pe<A;Pe++){const qe=d+Pe+Z*ve,pt=d+Pe+Z*(ve+1),K=d+(Pe+1)+Z*(ve+1),re=d+(Pe+1)+Z*ve;l.push(qe,pt,re),l.push(pt,K,re),q+=6}o.addGroup(f,q,w),f+=q,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ze(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function sr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function rn(s){const e={};for(let t=0;t<s.length;t++){const n=sr(s[t]);for(const i in n)e[i]=n[i]}return e}function t0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ef(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const rr={clone:sr,merge:rn};var n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nt extends Nn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=t0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Af extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new E,ou=new te,cu=new te;class nn extends Af{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,ou,cu),t.subVectors(cu,ou)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ls=-90,Is=1;class s0 extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new nn(Ls,Is,e,t);i.layers=this.layers,this.add(i);const r=new nn(Ls,Is,e,t);r.layers=this.layers,this.add(r);const a=new nn(Ls,Is,e,t);a.layers=this.layers,this.add(a);const o=new nn(Ls,Is,e,t);o.layers=this.layers,this.add(o);const l=new nn(Ls,Is,e,t);l.layers=this.layers,this.add(l);const c=new nn(Ls,Is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Rf extends Ft{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Zs,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class r0 extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Rf(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ze(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Ti});r.uniforms.tEquirect.value=t;const a=new I(i,r),o=t.minFilter;return t.minFilter===Mi&&(t.minFilter=Mn),new s0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const nc=new E,a0=new E,o0=new We;class Hi{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=nc.subVectors(n,t).cross(a0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(nc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||o0.getNormalMatrix(e),i=this.coplanarPoint(nc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new ai,wa=new E;class Xl{constructor(e=new Hi,t=new Hi,n=new Hi,i=new Hi,r=new Hi,a=new Hi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],b=i[10],g=i[11],m=i[12],_=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,g-f,v-m).normalize(),n[1].setComponents(l+r,d+c,g+f,v+m).normalize(),n[2].setComponents(l+a,d+h,g+p,v+_).normalize(),n[3].setComponents(l-a,d-h,g-p,v-_).normalize(),n[4].setComponents(l-o,d-u,g-b,v-M).normalize(),t===Si)n[5].setComponents(l+o,d+u,g+b,v+M).normalize();else if(t===oo)n[5].setComponents(o,u,b,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(wa.x=i.normal.x>0?e.max.x:e.min.x,wa.y=i.normal.y>0?e.max.y:e.min.y,wa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Cf(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function c0(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],b=u[f];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const b=u[f];s.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class Ct extends mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],b=[],g=[];for(let m=0;m<h;m++){const _=m*d-a;for(let M=0;M<c;M++){const v=M*u-r;p.push(v,-_,0),b.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){const M=_+c*m,v=_+c*(m+1),x=_+1+c*(m+1),y=_+1+c*m;f.push(M,v,y),f.push(v,x,y)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(b,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.width,e.height,e.widthSegments,e.heightSegments)}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,og=`struct PhysicalMaterial {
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
}`,cg=`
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nb=`#ifdef USE_TRANSMISSION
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
#endif`,ib=`#ifdef USE_TRANSMISSION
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lb=`uniform sampler2D t2D;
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
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ub=`#ifdef ENVMAP_TYPE_CUBE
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
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`#include <common>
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
}`,mb=`#if DEPTH_PACKING == 3200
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
}`,gb=`#define DISTANCE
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
}`,bb=`#define DISTANCE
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
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_b=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`uniform float scale;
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
}`,yb=`uniform vec3 diffuse;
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
}`,Mb=`#include <common>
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
}`,Sb=`uniform vec3 diffuse;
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
}`,wb=`#define LAMBERT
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
}`,Tb=`#define LAMBERT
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
}`,Eb=`#define MATCAP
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
}`,Ab=`#define MATCAP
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
}`,Rb=`#define NORMAL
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
}`,Cb=`#define NORMAL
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
}`,Pb=`#define PHONG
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
}`,Lb=`#define PHONG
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
}`,Ib=`#define STANDARD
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
}`,Db=`#define STANDARD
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
}`,Nb=`#define TOON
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
}`,Ub=`#define TOON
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
}`,kb=`uniform float size;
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
}`,Fb=`uniform vec3 diffuse;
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
}`,Ob=`#include <common>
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
}`,Bb=`uniform vec3 color;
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
}`,zb=`uniform float rotation;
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
}`,Hb=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:l0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:d0,alphatest_fragment:f0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:b0,batching_vertex:v0,begin_vertex:_0,beginnormal_vertex:x0,bsdfs:y0,iridescence_fragment:M0,bumpmap_pars_fragment:S0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:P0,color_vertex:L0,common:I0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:N0,displacementmap_pars_vertex:U0,displacementmap_vertex:k0,emissivemap_fragment:F0,emissivemap_pars_fragment:O0,colorspace_fragment:B0,colorspace_pars_fragment:z0,envmap_fragment:H0,envmap_common_pars_fragment:G0,envmap_pars_fragment:V0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:tg,envmap_vertex:j0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:K0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:J0,lights_lambert_fragment:Q0,lights_lambert_pars_fragment:Z0,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:ag,lights_physical_pars_fragment:og,lights_fragment_begin:cg,lights_fragment_maps:lg,lights_fragment_end:hg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:dg,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:bg,map_particle_pars_fragment:vg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:xg,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:Sg,morphtarget_pars_vertex:wg,morphtarget_vertex:Tg,normal_fragment_begin:Eg,normal_fragment_maps:Ag,normal_pars_fragment:Rg,normal_pars_vertex:Cg,normal_vertex:Pg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Ug,opaque_fragment:kg,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:Hg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:jg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:Kg,skinning_vertex:$g,skinnormal_vertex:Jg,specularmap_fragment:Qg,specularmap_pars_fragment:Zg,tonemapping_fragment:eb,tonemapping_pars_fragment:tb,transmission_fragment:nb,transmission_pars_fragment:ib,uv_pars_fragment:sb,uv_pars_vertex:rb,uv_vertex:ab,worldpos_vertex:ob,background_vert:cb,background_frag:lb,backgroundCube_vert:hb,backgroundCube_frag:ub,cube_vert:db,cube_frag:fb,depth_vert:pb,depth_frag:mb,distanceRGBA_vert:gb,distanceRGBA_frag:bb,equirect_vert:vb,equirect_frag:_b,linedashed_vert:xb,linedashed_frag:yb,meshbasic_vert:Mb,meshbasic_frag:Sb,meshlambert_vert:wb,meshlambert_frag:Tb,meshmatcap_vert:Eb,meshmatcap_frag:Ab,meshnormal_vert:Rb,meshnormal_frag:Cb,meshphong_vert:Pb,meshphong_frag:Lb,meshphysical_vert:Ib,meshphysical_frag:Db,meshtoon_vert:Nb,meshtoon_frag:Ub,points_vert:kb,points_frag:Fb,shadow_vert:Ob,shadow_frag:Bb,sprite_vert:zb,sprite_frag:Hb},ce={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},ti={basic:{uniforms:rn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:rn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new le(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:rn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:rn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:rn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new le(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:rn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:rn([ce.points,ce.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:rn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:rn([ce.common,ce.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:rn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:rn([ce.sprite,ce.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:rn([ce.common,ce.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:rn([ce.lights,ce.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};ti.physical={uniforms:rn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Ta={r:0,b:0,g:0},is=new Jn,Gb=new Ue;function Vb(s,e,t,n,i,r,a){const o=new le(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function b(_){let M=!1;const v=p(_);v===null?m(o,l):v&&v.isColor&&(m(v,1),M=!0);const x=s.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,M){const v=p(M);v&&(v.isCubeTexture||v.mapping===vo)?(h===void 0&&(h=new I(new ze(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:sr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),is.copy(M.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(is)),h.material.toneMapped=$e.getTransfer(v.colorSpace)!==ut,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new I(new Ct(2,2),new Nt({name:"BackgroundMaterial",uniforms:sr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=$e.getTransfer(v.colorSpace)!==ut,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,M){_.getRGB(Ta,Ef(s)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:b,addToRenderList:g}}function Wb(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(S,L,H,z,W){let Z=!1;const X=u(z,H,L);r!==X&&(r=X,c(r.object)),Z=f(S,z,H,W),Z&&p(S,z,H,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(S,L,H,z),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,L,H){const z=H.wireframe===!0;let W=n[S.id];W===void 0&&(W={},n[S.id]=W);let Z=W[L.id];Z===void 0&&(Z={},W[L.id]=Z);let X=Z[z];return X===void 0&&(X=d(l()),Z[z]=X),X}function d(S){const L=[],H=[],z=[];for(let W=0;W<t;W++)L[W]=0,H[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,L,H,z){const W=r.attributes,Z=L.attributes;let X=0;const ie=H.getAttributes();for(const q in ie)if(ie[q].location>=0){const ve=W[q];let Pe=Z[q];if(Pe===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Pe=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Pe=S.instanceColor)),ve===void 0||ve.attribute!==Pe||Pe&&ve.data!==Pe.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function p(S,L,H,z){const W={},Z=L.attributes;let X=0;const ie=H.getAttributes();for(const q in ie)if(ie[q].location>=0){let ve=Z[q];ve===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ve=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ve=S.instanceColor));const Pe={};Pe.attribute=ve,ve&&ve.data&&(Pe.data=ve.data),W[q]=Pe,X++}r.attributes=W,r.attributesNum=X,r.index=z}function b(){const S=r.newAttributes;for(let L=0,H=S.length;L<H;L++)S[L]=0}function g(S){m(S,0)}function m(S,L){const H=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;H[S]=1,z[S]===0&&(s.enableVertexAttribArray(S),z[S]=1),W[S]!==L&&(s.vertexAttribDivisor(S,L),W[S]=L)}function _(){const S=r.newAttributes,L=r.enabledAttributes;for(let H=0,z=L.length;H<z;H++)L[H]!==S[H]&&(s.disableVertexAttribArray(H),L[H]=0)}function M(S,L,H,z,W,Z,X){X===!0?s.vertexAttribIPointer(S,L,H,W,Z):s.vertexAttribPointer(S,L,H,z,W,Z)}function v(S,L,H,z){b();const W=z.attributes,Z=H.getAttributes(),X=L.defaultAttributeValues;for(const ie in Z){const q=Z[ie];if(q.location>=0){let ue=W[ie];if(ue===void 0&&(ie==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),ie==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),ue!==void 0){const ve=ue.normalized,Pe=ue.itemSize,qe=e.get(ue);if(qe===void 0)continue;const pt=qe.buffer,K=qe.type,re=qe.bytesPerElement,Ee=K===s.INT||K===s.UNSIGNED_INT||ue.gpuType===Fl;if(ue.isInterleavedBufferAttribute){const de=ue.data,ke=de.stride,He=ue.offset;if(de.isInstancedInterleavedBuffer){for(let Ye=0;Ye<q.locationSize;Ye++)m(q.location+Ye,de.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ye=0;Ye<q.locationSize;Ye++)g(q.location+Ye);s.bindBuffer(s.ARRAY_BUFFER,pt);for(let Ye=0;Ye<q.locationSize;Ye++)M(q.location+Ye,Pe/q.locationSize,K,ve,ke*re,(He+Pe/q.locationSize*Ye)*re,Ee)}else{if(ue.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)m(q.location+de,ue.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let de=0;de<q.locationSize;de++)g(q.location+de);s.bindBuffer(s.ARRAY_BUFFER,pt);for(let de=0;de<q.locationSize;de++)M(q.location+de,Pe/q.locationSize,K,ve,Pe*re,Pe/q.locationSize*de*re,Ee)}}else if(X!==void 0){const ve=X[ie];if(ve!==void 0)switch(ve.length){case 2:s.vertexAttrib2fv(q.location,ve);break;case 3:s.vertexAttrib3fv(q.location,ve);break;case 4:s.vertexAttrib4fv(q.location,ve);break;default:s.vertexAttrib1fv(q.location,ve)}}}}_()}function x(){C();for(const S in n){const L=n[S];for(const H in L){const z=L[H];for(const W in z)h(z[W].object),delete z[W];delete L[H]}delete n[S]}}function y(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const H in L){const z=L[H];for(const W in z)h(z[W].object),delete z[W];delete L[H]}delete n[S.id]}function A(S){for(const L in n){const H=n[L];if(H[S.id]===void 0)continue;const z=H[S.id];for(const W in z)h(z[W].object),delete z[W];delete H[S.id]}}function C(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:x,releaseStatesOfGeometry:y,releaseStatesOfProgram:A,initAttributes:b,enableAttribute:g,disableUnusedAttributes:_}}function jb(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let b=0;b<u;b++)p+=h[b]*d[b];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Xb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==In&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ci&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==qn&&!C)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=p>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:x,maxSamples:y}}function qb(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Hi,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{const _=r?0:n,M=_*4;let v=m.clippingState||null;l.value=v,v=h(p,d,M,f);for(let x=0;x!==M;++x)v[x]=t[x];m.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const b=u!==null?u.length:0;let g=null;if(b!==0){if(g=l.value,p!==!0||g===null){const m=f+b*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=f;M!==b;++M,v+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function Yb(s){let e=new WeakMap;function t(a,o){return o===Bc?a.mapping=Zs:o===zc&&(a.mapping=er),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Bc||o===zc)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new r0(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class yo extends Af{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ws=4,lu=[.125,.215,.35,.446,.526,.582],cs=20,ic=new yo,hu=new le;let sc=null,rc=0,ac=0,oc=!1;const as=(1+Math.sqrt(5))/2,Ds=1/as,uu=[new E(-as,Ds,0),new E(as,Ds,0),new E(-Ds,0,as),new E(Ds,0,as),new E(0,as,-Ds),new E(0,as,Ds),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class ml{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sc,rc,ac),this._renderer.xr.enabled=oc,e.scissorTest=!1,Ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:ii,format:In,colorSpace:hn,depthBuffer:!1},i=du(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=du(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kb(r)),this._blurMaterial=$b(r,e,t)}return i}_compileMaterial(e){const t=new I(this._lodPlanes[0],e);this._renderer.compile(t,ic)}_sceneToCubeUV(e,t,n,i){const o=new nn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(hu),h.toneMapping=Yi,h.autoClear=!1;const f=new lt({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),p=new I(new ze,f);let b=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,b=!0):(f.color.copy(hu),b=!0);for(let m=0;m<6;m++){const _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const M=this._cubeSize;Ea(i,_*M,m>2?M:0,M,M),h.setRenderTarget(i),b&&h.render(p,o),h.render(e,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Zs||e.mapping===er;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new I(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Ea(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ic)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=uu[(i-r-1)%uu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new I(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cs-1),b=r/p,g=isFinite(r)?1+Math.floor(h*b):cs;g>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${cs}`);const m=[];let _=0;for(let A=0;A<cs;++A){const C=A/b,w=Math.exp(-C*C/2);m.push(w),A===0?_+=w:A<g&&(_+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-n;const v=this._sizeLods[i],x=3*v*(i>M-Ws?i-M+Ws:0),y=4*(this._cubeSize-v);Ea(t,x,y,3*v,2*v),l.setRenderTarget(t),l.render(u,ic)}}function Kb(s){const e=[],t=[],n=[];let i=s;const r=s-Ws+1+lu.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Ws?l=lu[a-s+Ws-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,b=3,g=2,m=1,_=new Float32Array(b*p*f),M=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let y=0;y<f;y++){const A=y%3*2/3-1,C=y>2?0:-1,w=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(w,b*p*y),M.set(d,g*p*y);const S=[y,y,y,y,y,y];v.set(S,m*p*y)}const x=new mt;x.setAttribute("position",new Ot(_,b)),x.setAttribute("uv",new Ot(M,g)),x.setAttribute("faceIndex",new Ot(v,m)),e.push(x),i>Ws&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function du(s,e,t){const n=new Dn(s,e,t);return n.texture.mapping=vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ea(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function $b(s,e,t){const n=new Float32Array(cs),i=new E(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function fu(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function pu(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function Jb(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Bc||l===zc,h=l===Zs||l===er;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ml(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new ml(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Qb(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Zb(s,e,t,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);for(const p in d.morphAttributes){const b=d.morphAttributes[p];for(let g=0,m=b.length;g<m;g++)e.remove(b[g])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const p in f){const b=f[p];for(let g=0,m=b.length;g<m;g++)e.update(b[g],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,p=u.attributes.position;let b=0;if(f!==null){const _=f.array;b=f.version;for(let M=0,v=_.length;M<v;M+=3){const x=_[M+0],y=_[M+1],A=_[M+2];d.push(x,y,y,A,A,x)}}else if(p!==void 0){const _=p.array;b=p.version;for(let M=0,v=_.length/3-1;M<v;M+=3){const x=M+0,y=M+1,A=M+2;d.push(x,y,y,A,A,x)}}else return;const g=new(_f(d)?Tf:wf)(d,1);g.version=b;const m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function ev(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*a,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,b){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],b[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,b,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*b[_];t.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function nv(s,e,t){const n=new WeakMap,i=new st;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),p===!0&&(M=2),b===!0&&(M=3);let v=o.attributes.position.count*M,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const y=new Float32Array(v*x*4*u),A=new yf(y,v,x,u);A.type=qn,A.needsUpdate=!0;const C=M*4;for(let S=0;S<u;S++){const L=g[S],H=m[S],z=_[S],W=v*x*4*S;for(let Z=0;Z<L.count;Z++){const X=Z*C;f===!0&&(i.fromBufferAttribute(L,Z),y[W+X+0]=i.x,y[W+X+1]=i.y,y[W+X+2]=i.z,y[W+X+3]=0),p===!0&&(i.fromBufferAttribute(H,Z),y[W+X+4]=i.x,y[W+X+5]=i.y,y[W+X+6]=i.z,y[W+X+7]=0),b===!0&&(i.fromBufferAttribute(z,Z),y[W+X+8]=i.x,y[W+X+9]=i.y,y[W+X+10]=i.z,y[W+X+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new te(v,x)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function iv(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class Pf extends Ft{constructor(e,t,n,i,r,a,o,l,c,h=Ks){if(h!==Ks&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ks&&(n=ds),n===void 0&&h===nr&&(n=tr),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Lf=new Ft,mu=new Pf(1,1),If=new yf,Df=new Wm,Nf=new Rf,gu=[],bu=[],vu=new Float32Array(16),_u=new Float32Array(9),xu=new Float32Array(4);function fr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=gu[i];if(r===void 0&&(r=new Float32Array(i),gu[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Gt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Vt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Mo(s,e){let t=bu[e];t===void 0&&(t=new Int32Array(e),bu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function sv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function rv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2fv(this.addr,e),Vt(t,e)}}function av(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;s.uniform3fv(this.addr,e),Vt(t,e)}}function ov(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4fv(this.addr,e),Vt(t,e)}}function cv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;xu.set(n),s.uniformMatrix2fv(this.addr,!1,xu),Vt(t,n)}}function lv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;_u.set(n),s.uniformMatrix3fv(this.addr,!1,_u),Vt(t,n)}}function hv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;vu.set(n),s.uniformMatrix4fv(this.addr,!1,vu),Vt(t,n)}}function uv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function dv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2iv(this.addr,e),Vt(t,e)}}function fv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3iv(this.addr,e),Vt(t,e)}}function pv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4iv(this.addr,e),Vt(t,e)}}function mv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function gv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2uiv(this.addr,e),Vt(t,e)}}function bv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3uiv(this.addr,e),Vt(t,e)}}function vv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4uiv(this.addr,e),Vt(t,e)}}function _v(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(mu.compareFunction=vf,r=mu):r=Lf,t.setTexture2D(e||r,i)}function xv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Df,i)}function yv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Nf,i)}function Mv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||If,i)}function Sv(s){switch(s){case 5126:return sv;case 35664:return rv;case 35665:return av;case 35666:return ov;case 35674:return cv;case 35675:return lv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return bv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return Mv}}function wv(s,e){s.uniform1fv(this.addr,e)}function Tv(s,e){const t=fr(e,this.size,2);s.uniform2fv(this.addr,t)}function Ev(s,e){const t=fr(e,this.size,3);s.uniform3fv(this.addr,t)}function Av(s,e){const t=fr(e,this.size,4);s.uniform4fv(this.addr,t)}function Rv(s,e){const t=fr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Cv(s,e){const t=fr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Pv(s,e){const t=fr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Lv(s,e){s.uniform1iv(this.addr,e)}function Iv(s,e){s.uniform2iv(this.addr,e)}function Dv(s,e){s.uniform3iv(this.addr,e)}function Nv(s,e){s.uniform4iv(this.addr,e)}function Uv(s,e){s.uniform1uiv(this.addr,e)}function kv(s,e){s.uniform2uiv(this.addr,e)}function Fv(s,e){s.uniform3uiv(this.addr,e)}function Ov(s,e){s.uniform4uiv(this.addr,e)}function Bv(s,e,t){const n=this.cache,i=e.length,r=Mo(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Lf,r[a])}function zv(s,e,t){const n=this.cache,i=e.length,r=Mo(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Df,r[a])}function Hv(s,e,t){const n=this.cache,i=e.length,r=Mo(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Nf,r[a])}function Gv(s,e,t){const n=this.cache,i=e.length,r=Mo(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||If,r[a])}function Vv(s){switch(s){case 5126:return wv;case 35664:return Tv;case 35665:return Ev;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Iv;case 35668:case 35672:return Dv;case 35669:case 35673:return Nv;case 5125:return Uv;case 36294:return kv;case 36295:return Fv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}class Wv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sv(t.type)}}class jv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vv(t.type)}}class Xv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const cc=/(\w+)(\])?(\[|\.)?/g;function yu(s,e){s.seq.push(e),s.map[e.id]=e}function qv(s,e,t){const n=s.name,i=n.length;for(cc.lastIndex=0;;){const r=cc.exec(n),a=cc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){yu(t,c===void 0?new Wv(o,s,e):new jv(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Xv(o),yu(t,u)),t=u}}}class Ja{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);qv(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Mu(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Yv=37297;let Kv=0;function $v(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Su=new We;function Jv(s){$e._getMatrix(Su,$e.workingColorSpace,s);const e=`mat3( ${Su.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(s)){case _o:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function wu(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+$v(s.getShaderSource(e),a)}else return i}function Qv(s,e){const t=Jv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zv(s,e){let t;switch(e){case ef:t="Linear";break;case tf:t="Reinhard";break;case nf:t="Cineon";break;case kl:t="ACESFilmic";break;case sf:t="AgX";break;case rf:t="Neutral";break;case am:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Aa=new E;function e_(){$e.getLuminanceCoefficients(Aa);const s=Aa.x.toFixed(4),e=Aa.y.toFixed(4),t=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function n_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function i_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Br(s){return s!==""}function Tu(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Eu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(s){return s.replace(s_,a_)}const r_=new Map;function a_(s,e){let t=Xe[e];if(t===void 0){const n=r_.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gl(t)}const o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(s){return s.replace(o_,c_)}function c_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ru(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function l_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Zd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function h_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Zs:case er:e="ENVMAP_TYPE_CUBE";break;case vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function u_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case er:e="ENVMAP_MODE_REFRACTION";break}return e}function d_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ul:e="ENVMAP_BLENDING_MULTIPLY";break;case sm:e="ENVMAP_BLENDING_MIX";break;case rm:e="ENVMAP_BLENDING_ADD";break}return e}function f_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function p_(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=l_(t),c=h_(t),h=u_(t),u=d_(t),d=f_(t),f=t_(t),p=n_(r),b=i.createProgram();let g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Br).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Br).join(`
`),m.length>0&&(m+=`
`)):(g=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),m=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Yi?Zv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),e_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),a=gl(a),a=Tu(a,t),a=Eu(a,t),o=gl(o),o=Tu(o,t),o=Eu(o,t),a=Au(a),o=Au(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=_+g+a,v=_+m+o,x=Mu(i,i.VERTEX_SHADER,M),y=Mu(i,i.FRAGMENT_SHADER,v);i.attachShader(b,x),i.attachShader(b,y),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function A(L){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(b).trim(),z=i.getShaderInfoLog(x).trim(),W=i.getShaderInfoLog(y).trim();let Z=!0,X=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,x,y);else{const ie=wu(i,x,"vertex"),q=wu(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+ie+`
`+q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||W==="")&&(X=!1);X&&(L.diagnostics={runnable:Z,programLog:H,vertexShader:{log:z,prefix:g},fragmentShader:{log:W,prefix:m}})}i.deleteShader(x),i.deleteShader(y),C=new Ja(i,b),w=i_(i,b)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(b,Yv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=x,this.fragmentShader=y,this}let m_=0;class g_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new b_(e),t.set(e,n)),n}}class b_{constructor(e){this.id=m_++,this.code=e,this.usedTimes=0}}function v_(s,e,t,n,i,r,a){const o=new Mf,l=new g_,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,S,L,H,z){const W=H.fog,Z=z.geometry,X=w.isMeshStandardMaterial?H.environment:null,ie=(w.isMeshStandardMaterial?t:e).get(w.envMap||X),q=ie&&ie.mapping===vo?ie.image.height:null,ue=p[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const ve=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pe=ve!==void 0?ve.length:0;let qe=0;Z.morphAttributes.position!==void 0&&(qe=1),Z.morphAttributes.normal!==void 0&&(qe=2),Z.morphAttributes.color!==void 0&&(qe=3);let pt,K,re,Ee;if(ue){const ht=ti[ue];pt=ht.vertexShader,K=ht.fragmentShader}else pt=w.vertexShader,K=w.fragmentShader,l.update(w),re=l.getVertexShaderID(w),Ee=l.getFragmentShaderID(w);const de=s.getRenderTarget(),ke=s.state.buffers.depth.getReversed(),He=z.isInstancedMesh===!0,Ye=z.isBatchedMesh===!0,Rt=!!w.map,nt=!!w.matcap,It=!!ie,k=!!w.aoMap,wn=!!w.lightMap,Ze=!!w.bumpMap,et=!!w.normalMap,Ie=!!w.displacementMap,yt=!!w.emissiveMap,Le=!!w.metalnessMap,P=!!w.roughnessMap,T=w.anisotropy>0,B=w.clearcoat>0,J=w.dispersion>0,ee=w.iridescence>0,Y=w.sheen>0,Re=w.transmission>0,fe=T&&!!w.anisotropyMap,_e=B&&!!w.clearcoatMap,it=B&&!!w.clearcoatNormalMap,ne=B&&!!w.clearcoatRoughnessMap,xe=ee&&!!w.iridescenceMap,Ne=ee&&!!w.iridescenceThicknessMap,Oe=Y&&!!w.sheenColorMap,ye=Y&&!!w.sheenRoughnessMap,tt=!!w.specularMap,je=!!w.specularColorMap,gt=!!w.specularIntensityMap,D=Re&&!!w.transmissionMap,he=Re&&!!w.thicknessMap,j=!!w.gradientMap,Q=!!w.alphaMap,ge=w.alphaTest>0,pe=!!w.alphaHash,Ge=!!w.extensions;let Pt=Yi;w.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Pt=s.toneMapping);const Zt={shaderID:ue,shaderType:w.type,shaderName:w.name,vertexShader:pt,fragmentShader:K,defines:w.defines,customVertexShaderID:re,customFragmentShaderID:Ee,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ye,batchingColor:Ye&&z._colorsTexture!==null,instancing:He,instancingColor:He&&z.instanceColor!==null,instancingMorph:He&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:de===null?s.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:hn,alphaToCoverage:!!w.alphaToCoverage,map:Rt,matcap:nt,envMap:It,envMapMode:It&&ie.mapping,envMapCubeUVHeight:q,aoMap:k,lightMap:wn,bumpMap:Ze,normalMap:et,displacementMap:d&&Ie,emissiveMap:yt,normalMapObjectSpace:et&&w.normalMapType===dm,normalMapTangentSpace:et&&w.normalMapType===Wl,metalnessMap:Le,roughnessMap:P,anisotropy:T,anisotropyMap:fe,clearcoat:B,clearcoatMap:_e,clearcoatNormalMap:it,clearcoatRoughnessMap:ne,dispersion:J,iridescence:ee,iridescenceMap:xe,iridescenceThicknessMap:Ne,sheen:Y,sheenColorMap:Oe,sheenRoughnessMap:ye,specularMap:tt,specularColorMap:je,specularIntensityMap:gt,transmission:Re,transmissionMap:D,thicknessMap:he,gradientMap:j,opaque:w.transparent===!1&&w.blending===Ys&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:ge,alphaHash:pe,combine:w.combine,mapUv:Rt&&b(w.map.channel),aoMapUv:k&&b(w.aoMap.channel),lightMapUv:wn&&b(w.lightMap.channel),bumpMapUv:Ze&&b(w.bumpMap.channel),normalMapUv:et&&b(w.normalMap.channel),displacementMapUv:Ie&&b(w.displacementMap.channel),emissiveMapUv:yt&&b(w.emissiveMap.channel),metalnessMapUv:Le&&b(w.metalnessMap.channel),roughnessMapUv:P&&b(w.roughnessMap.channel),anisotropyMapUv:fe&&b(w.anisotropyMap.channel),clearcoatMapUv:_e&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:it&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:ye&&b(w.sheenRoughnessMap.channel),specularMapUv:tt&&b(w.specularMap.channel),specularColorMapUv:je&&b(w.specularColorMap.channel),specularIntensityMapUv:gt&&b(w.specularIntensityMap.channel),transmissionMapUv:D&&b(w.transmissionMap.channel),thicknessMapUv:he&&b(w.thicknessMap.channel),alphaMapUv:Q&&b(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(et||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(Rt||Q),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ke,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:qe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Pt,decodeVideoTexture:Rt&&w.map.isVideoTexture===!0&&$e.getTransfer(w.map.colorSpace)===ut,decodeVideoTextureEmissive:yt&&w.emissiveMap.isVideoTexture===!0&&$e.getTransfer(w.emissiveMap.colorSpace)===ut,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ht,flipSided:w.side===Qt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ge&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&w.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function m(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)S.push(L),S.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(_(S,w),M(S,w),S.push(s.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){const S=p[w.type];let L;if(S){const H=ti[S];L=rr.clone(H.uniforms)}else L=w.uniforms;return L}function x(w,S){let L;for(let H=0,z=h.length;H<z;H++){const W=h[H];if(W.cacheKey===S){L=W,++L.usedTimes;break}}return L===void 0&&(L=new p_(s,S,w,r),h.push(L)),L}function y(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:x,releaseProgram:y,releaseShaderCache:A,programs:h,dispose:C}}function __(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function x_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Cu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Pu(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,p,b,g){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:b,group:g},s[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=b,m.group=g),e++,m}function o(u,d,f,p,b,g){const m=a(u,d,f,p,b,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(u,d,f,p,b,g){const m=a(u,d,f,p,b,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||x_),n.length>1&&n.sort(d||Cu),i.length>1&&i.sort(d||Cu)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function y_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Pu,s.set(n,[a])):i>=r.length?(a=new Pu,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function M_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new le};break;case"SpotLight":t={position:new E,direction:new E,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new le,groundColor:new le};break;case"RectAreaLight":t={color:new le,position:new E,halfWidth:new E,halfHeight:new E};break}return s[e.id]=t,t}}}function S_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let w_=0;function T_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function E_(s){const e=new M_,t=S_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const i=new E,r=new Ue,a=new Ue;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,b=0,g=0,m=0,_=0,M=0,v=0,x=0,y=0,A=0;c.sort(T_);for(let w=0,S=c.length;w<S;w++){const L=c[w],H=L.color,z=L.intensity,W=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=H.r*z,u+=H.g*z,d+=H.b*z;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],z);A++}else if(L.isDirectionalLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ie=L.shadow,q=t.get(L);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=X,f++}else if(L.isSpotLight){const X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(H).multiplyScalar(z),X.distance=W,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[b]=X;const ie=L.shadow;if(L.map&&(n.spotLightMap[x]=L.map,x++,ie.updateMatrices(L),L.castShadow&&y++),n.spotLightMatrix[b]=ie.matrix,L.castShadow){const q=t.get(L);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,n.spotShadow[b]=q,n.spotShadowMap[b]=Z,v++}b++}else if(L.isRectAreaLight){const X=e.get(L);X.color.copy(H).multiplyScalar(z),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=X,g++}else if(L.isPointLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const ie=L.shadow,q=t.get(L);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,q.shadowCameraNear=ie.camera.near,q.shadowCameraFar=ie.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=Z,n.pointShadowMatrix[p]=L.shadow.matrix,M++}n.point[p]=X,p++}else if(L.isHemisphereLight){const X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(z),X.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[m]=X,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==b||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==x||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+x-y,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=A,C.directionalLength=f,C.pointLength=p,C.spotLength=b,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=x,C.numLightProbes=A,n.version=w_++)}function l(c,h){let u=0,d=0,f=0,p=0,b=0;const g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const M=c[m];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const v=n.hemi[b];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),b++}}}return{setup:o,setupView:l,state:n}}function Lu(s){const e=new E_(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function A_(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Lu(s),e.set(i,[o])):r>=a.length?(o=new Lu(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class R_ extends Nn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class C_ extends Nn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`;function I_(s,e,t){let n=new Xl;const i=new te,r=new te,a=new st,o=new R_({depthPacking:um}),l=new C_,c={},h=t.maxTextureSize,u={[Ri]:Qt,[Qt]:Ri,[Ht]:Ht},d=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:P_,fragmentShader:L_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new mt;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new I(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qd;let m=this.type;this.render=function(y,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const w=s.getRenderTarget(),S=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Ti),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=m!==vi&&this.type===vi,W=m===vi&&this.type!==vi;for(let Z=0,X=y.length;Z<X;Z++){const ie=y[Z],q=ie.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const ue=q.getFrameExtents();if(i.multiply(ue),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ue.x),i.x=r.x*ue.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ue.y),i.y=r.y*ue.y,q.mapSize.y=r.y)),q.map===null||z===!0||W===!0){const Pe=this.type!==vi?{minFilter:cn,magFilter:cn}:{};q.map!==null&&q.map.dispose(),q.map=new Dn(i.x,i.y,Pe),q.map.texture.name=ie.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();const ve=q.getViewportCount();for(let Pe=0;Pe<ve;Pe++){const qe=q.getViewport(Pe);a.set(r.x*qe.x,r.y*qe.y,r.x*qe.z,r.y*qe.w),H.viewport(a),q.updateMatrices(ie,Pe),n=q.getFrustum(),v(A,C,q.camera,ie,this.type)}q.isPointLightShadow!==!0&&this.type===vi&&_(q,C),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,S,L)};function _(y,A){const C=e.update(b);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Dn(i.x,i.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(A,null,C,d,b,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(A,null,C,f,b,null)}function M(y,A,C,w){let S=null;const L=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)S=L;else if(S=C.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const H=S.uuid,z=A.uuid;let W=c[H];W===void 0&&(W={},c[H]=W);let Z=W[z];Z===void 0&&(Z=S.clone(),W[z]=Z,A.addEventListener("dispose",x)),S=Z}if(S.visible=A.visible,S.wireframe=A.wireframe,w===vi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=s.properties.get(S);H.light=C}return S}function v(y,A,C,w,S){if(y.visible===!1)return;if(y.layers.test(A.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===vi)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);const z=e.update(y),W=y.material;if(Array.isArray(W)){const Z=z.groups;for(let X=0,ie=Z.length;X<ie;X++){const q=Z[X],ue=W[q.materialIndex];if(ue&&ue.visible){const ve=M(y,ue,w,S);y.onBeforeShadow(s,y,A,C,z,ve,q),s.renderBufferDirect(C,null,z,ve,y,q),y.onAfterShadow(s,y,A,C,z,ve,q)}}}else if(W.visible){const Z=M(y,W,w,S);y.onBeforeShadow(s,y,A,C,z,Z,null),s.renderBufferDirect(C,null,z,Z,y,null),y.onAfterShadow(s,y,A,C,z,Z,null)}}const H=y.children;for(let z=0,W=H.length;z<W;z++)v(H[z],A,C,w,S)}function x(y){y.target.removeEventListener("dispose",x);for(const C in c){const w=c[C],S=y.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const D_={[Dc]:ro,[Nc]:Fc,[Uc]:Oc,[Qs]:kc,[ro]:Dc,[Fc]:Nc,[Oc]:Uc,[kc]:Qs};function N_(s,e){function t(){let D=!1;const he=new st;let j=null;const Q=new st(0,0,0,0);return{setMask:function(ge){j!==ge&&!D&&(s.colorMask(ge,ge,ge,ge),j=ge)},setLocked:function(ge){D=ge},setClear:function(ge,pe,Ge,Pt,Zt){Zt===!0&&(ge*=Pt,pe*=Pt,Ge*=Pt),he.set(ge,pe,Ge,Pt),Q.equals(he)===!1&&(s.clearColor(ge,pe,Ge,Pt),Q.copy(he))},reset:function(){D=!1,j=null,Q.set(-1,0,0,0)}}}function n(){let D=!1,he=!1,j=null,Q=null,ge=null;return{setReversed:function(pe){if(he!==pe){const Ge=e.get("EXT_clip_control");he?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const Pt=ge;ge=null,this.setClear(Pt)}he=pe},getReversed:function(){return he},setTest:function(pe){pe?de(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(pe){j!==pe&&!D&&(s.depthMask(pe),j=pe)},setFunc:function(pe){if(he&&(pe=D_[pe]),Q!==pe){switch(pe){case Dc:s.depthFunc(s.NEVER);break;case ro:s.depthFunc(s.ALWAYS);break;case Nc:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case Uc:s.depthFunc(s.EQUAL);break;case kc:s.depthFunc(s.GEQUAL);break;case Fc:s.depthFunc(s.GREATER);break;case Oc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=pe}},setLocked:function(pe){D=pe},setClear:function(pe){ge!==pe&&(he&&(pe=1-pe),s.clearDepth(pe),ge=pe)},reset:function(){D=!1,j=null,Q=null,ge=null,he=!1}}}function i(){let D=!1,he=null,j=null,Q=null,ge=null,pe=null,Ge=null,Pt=null,Zt=null;return{setTest:function(ht){D||(ht?de(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(ht){he!==ht&&!D&&(s.stencilMask(ht),he=ht)},setFunc:function(ht,kn,li){(j!==ht||Q!==kn||ge!==li)&&(s.stencilFunc(ht,kn,li),j=ht,Q=kn,ge=li)},setOp:function(ht,kn,li){(pe!==ht||Ge!==kn||Pt!==li)&&(s.stencilOp(ht,kn,li),pe=ht,Ge=kn,Pt=li)},setLocked:function(ht){D=ht},setClear:function(ht){Zt!==ht&&(s.clearStencil(ht),Zt=ht)},reset:function(){D=!1,he=null,j=null,Q=null,ge=null,pe=null,Ge=null,Pt=null,Zt=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,b=!1,g=null,m=null,_=null,M=null,v=null,x=null,y=null,A=new le(0,0,0),C=0,w=!1,S=null,L=null,H=null,z=null,W=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ie=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=ie>=2);let ue=null,ve={};const Pe=s.getParameter(s.SCISSOR_BOX),qe=s.getParameter(s.VIEWPORT),pt=new st().fromArray(Pe),K=new st().fromArray(qe);function re(D,he,j,Q){const ge=new Uint8Array(4),pe=s.createTexture();s.bindTexture(D,pe),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<j;Ge++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(he,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(he+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return pe}const Ee={};Ee[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(s.DEPTH_TEST),a.setFunc(Qs),Ze(!1),et(Dh),de(s.CULL_FACE),k(Ti);function de(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function ke(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function He(D,he){return u[D]!==he?(s.bindFramebuffer(D,he),u[D]=he,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=he),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=he),!0):!1}function Ye(D,he){let j=f,Q=!1;if(D){j=d.get(he),j===void 0&&(j=[],d.set(he,j));const ge=D.textures;if(j.length!==ge.length||j[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,Ge=ge.length;pe<Ge;pe++)j[pe]=s.COLOR_ATTACHMENT0+pe;j.length=ge.length,Q=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,Q=!0);Q&&s.drawBuffers(j)}function Rt(D){return p!==D?(s.useProgram(D),p=D,!0):!1}const nt={[os]:s.FUNC_ADD,[Hp]:s.FUNC_SUBTRACT,[Gp]:s.FUNC_REVERSE_SUBTRACT};nt[Vp]=s.MIN,nt[Wp]=s.MAX;const It={[jp]:s.ZERO,[Xp]:s.ONE,[qp]:s.SRC_COLOR,[Lc]:s.SRC_ALPHA,[Zp]:s.SRC_ALPHA_SATURATE,[Jp]:s.DST_COLOR,[Kp]:s.DST_ALPHA,[Yp]:s.ONE_MINUS_SRC_COLOR,[Ic]:s.ONE_MINUS_SRC_ALPHA,[Qp]:s.ONE_MINUS_DST_COLOR,[$p]:s.ONE_MINUS_DST_ALPHA,[em]:s.CONSTANT_COLOR,[tm]:s.ONE_MINUS_CONSTANT_COLOR,[nm]:s.CONSTANT_ALPHA,[im]:s.ONE_MINUS_CONSTANT_ALPHA};function k(D,he,j,Q,ge,pe,Ge,Pt,Zt,ht){if(D===Ti){b===!0&&(ke(s.BLEND),b=!1);return}if(b===!1&&(de(s.BLEND),b=!0),D!==zp){if(D!==g||ht!==w){if((m!==os||v!==os)&&(s.blendEquation(s.FUNC_ADD),m=os,v=os),ht)switch(D){case Ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ei:s.blendFunc(s.ONE,s.ONE);break;case Nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ei:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,M=null,x=null,y=null,A.set(0,0,0),C=0,g=D,w=ht}return}ge=ge||he,pe=pe||j,Ge=Ge||Q,(he!==m||ge!==v)&&(s.blendEquationSeparate(nt[he],nt[ge]),m=he,v=ge),(j!==_||Q!==M||pe!==x||Ge!==y)&&(s.blendFuncSeparate(It[j],It[Q],It[pe],It[Ge]),_=j,M=Q,x=pe,y=Ge),(Pt.equals(A)===!1||Zt!==C)&&(s.blendColor(Pt.r,Pt.g,Pt.b,Zt),A.copy(Pt),C=Zt),g=D,w=!1}function wn(D,he){D.side===Ht?ke(s.CULL_FACE):de(s.CULL_FACE);let j=D.side===Qt;he&&(j=!j),Ze(j),D.blending===Ys&&D.transparent===!1?k(Ti):k(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const Q=D.stencilWrite;o.setTest(Q),Q&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),yt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(D){S!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),S=D)}function et(D){D!==Op?(de(s.CULL_FACE),D!==L&&(D===Dh?s.cullFace(s.BACK):D===Bp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),L=D}function Ie(D){D!==H&&(X&&s.lineWidth(D),H=D)}function yt(D,he,j){D?(de(s.POLYGON_OFFSET_FILL),(z!==he||W!==j)&&(s.polygonOffset(he,j),z=he,W=j)):ke(s.POLYGON_OFFSET_FILL)}function Le(D){D?de(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function P(D){D===void 0&&(D=s.TEXTURE0+Z-1),ue!==D&&(s.activeTexture(D),ue=D)}function T(D,he,j){j===void 0&&(ue===null?j=s.TEXTURE0+Z-1:j=ue);let Q=ve[j];Q===void 0&&(Q={type:void 0,texture:void 0},ve[j]=Q),(Q.type!==D||Q.texture!==he)&&(ue!==j&&(s.activeTexture(j),ue=j),s.bindTexture(D,he||Ee[D]),Q.type=D,Q.texture=he)}function B(){const D=ve[ue];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ne(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(D){pt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),pt.copy(D))}function ye(D){K.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),K.copy(D))}function tt(D,he){let j=c.get(he);j===void 0&&(j=new WeakMap,c.set(he,j));let Q=j.get(D);Q===void 0&&(Q=s.getUniformBlockIndex(he,D.name),j.set(D,Q))}function je(D,he){const Q=c.get(he).get(D);l.get(he)!==Q&&(s.uniformBlockBinding(he,Q,D.__bindingPointIndex),l.set(he,Q))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ue=null,ve={},u={},d=new WeakMap,f=[],p=null,b=!1,g=null,m=null,_=null,M=null,v=null,x=null,y=null,A=new le(0,0,0),C=0,w=!1,S=null,L=null,H=null,z=null,W=null,pt.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:ke,bindFramebuffer:He,drawBuffers:Ye,useProgram:Rt,setBlending:k,setMaterial:wn,setFlipSided:Ze,setCullFace:et,setLineWidth:Ie,setPolygonOffset:yt,setScissorTest:Le,activeTexture:P,bindTexture:T,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:xe,texImage3D:Ne,updateUBOMapping:tt,uniformBlockBinding:je,texStorage2D:it,texStorage3D:ne,texSubImage2D:Y,texSubImage3D:Re,compressedTexSubImage2D:fe,compressedTexSubImage3D:_e,scissor:Oe,viewport:ye,reset:gt}}function Iu(s,e,t,n){const i=U_(n);switch(t){case uf:return s*e;case ff:return s*e;case pf:return s*e*2;case zl:return s*e/i.components*i.byteLength;case Hl:return s*e/i.components*i.byteLength;case mf:return s*e*2/i.components*i.byteLength;case Gl:return s*e*2/i.components*i.byteLength;case df:return s*e*3/i.components*i.byteLength;case In:return s*e*4/i.components*i.byteLength;case Vl:return s*e*4/i.components*i.byteLength;case Xa:case qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ya:case Ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Wc:return Math.max(s,16)*Math.max(e,8)/4;case Hc:case Vc:return Math.max(s,8)*Math.max(e,8)/2;case jc:case Xc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case $a:case cl:case ll:return Math.ceil(s/4)*Math.ceil(e/4)*16;case gf:case hl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ul:case dl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function U_(s){switch(s){case Ci:case cf:return{byteLength:1,components:1};case Yr:case lf:case ii:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case ds:case Fl:case qn:return{byteLength:4,components:1};case hf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function k_(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return f?new OffscreenCanvas(P,T):Qr("canvas")}function b(P,T,B){let J=1;const ee=Le(P);if((ee.width>B||ee.height>B)&&(J=B/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Y=Math.floor(J*ee.width),Re=Math.floor(J*ee.height);u===void 0&&(u=p(Y,Re));const fe=T?p(Y,Re):u;return fe.width=Y,fe.height=Re,fe.getContext("2d").drawImage(P,0,0,Y,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+Re+")."),fe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(P,T,B,J,ee=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=T;if(T===s.RED&&(B===s.FLOAT&&(Y=s.R32F),B===s.HALF_FLOAT&&(Y=s.R16F),B===s.UNSIGNED_BYTE&&(Y=s.R8)),T===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.R8UI),B===s.UNSIGNED_SHORT&&(Y=s.R16UI),B===s.UNSIGNED_INT&&(Y=s.R32UI),B===s.BYTE&&(Y=s.R8I),B===s.SHORT&&(Y=s.R16I),B===s.INT&&(Y=s.R32I)),T===s.RG&&(B===s.FLOAT&&(Y=s.RG32F),B===s.HALF_FLOAT&&(Y=s.RG16F),B===s.UNSIGNED_BYTE&&(Y=s.RG8)),T===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RG8UI),B===s.UNSIGNED_SHORT&&(Y=s.RG16UI),B===s.UNSIGNED_INT&&(Y=s.RG32UI),B===s.BYTE&&(Y=s.RG8I),B===s.SHORT&&(Y=s.RG16I),B===s.INT&&(Y=s.RG32I)),T===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),B===s.UNSIGNED_INT&&(Y=s.RGB32UI),B===s.BYTE&&(Y=s.RGB8I),B===s.SHORT&&(Y=s.RGB16I),B===s.INT&&(Y=s.RGB32I)),T===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),B===s.UNSIGNED_INT&&(Y=s.RGBA32UI),B===s.BYTE&&(Y=s.RGBA8I),B===s.SHORT&&(Y=s.RGBA16I),B===s.INT&&(Y=s.RGBA32I)),T===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),T===s.RGBA){const Re=ee?_o:$e.getTransfer(J);B===s.FLOAT&&(Y=s.RGBA32F),B===s.HALF_FLOAT&&(Y=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Y=Re===ut?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(P,T){let B;return P?T===null||T===ds||T===tr?B=s.DEPTH24_STENCIL8:T===qn?B=s.DEPTH32F_STENCIL8:T===Yr&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ds||T===tr?B=s.DEPTH_COMPONENT24:T===qn?B=s.DEPTH_COMPONENT32F:T===Yr&&(B=s.DEPTH_COMPONENT16),B}function x(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function y(P){const T=P.target;T.removeEventListener("dispose",y),C(T),T.isVideoTexture&&h.delete(T)}function A(P){const T=P.target;T.removeEventListener("dispose",A),S(T)}function C(P){const T=n.get(P);if(T.__webglInit===void 0)return;const B=P.source,J=d.get(B);if(J){const ee=J[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(P),Object.keys(J).length===0&&d.delete(B)}n.remove(P)}function w(P){const T=n.get(P);s.deleteTexture(T.__webglTexture);const B=P.source,J=d.get(B);delete J[T.__cacheKey],a.memory.textures--}function S(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ee=0;ee<T.__webglFramebuffer[J].length;ee++)s.deleteFramebuffer(T.__webglFramebuffer[J][ee]);else s.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)s.deleteFramebuffer(T.__webglFramebuffer[J]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const B=P.textures;for(let J=0,ee=B.length;J<ee;J++){const Y=n.get(B[J]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(B[J])}n.remove(P)}let L=0;function H(){L=0}function z(){const P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function W(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Z(P,T){const B=n.get(P);if(P.isVideoTexture&&Ie(P),P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,P,T);return}}t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+T)}function X(P,T){const B=n.get(P);if(P.version>0&&B.__version!==P.version){K(B,P,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+T)}function ie(P,T){const B=n.get(P);if(P.version>0&&B.__version!==P.version){K(B,P,T);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+T)}function q(P,T){const B=n.get(P);if(P.version>0&&B.__version!==P.version){re(B,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+T)}const ue={[Vn]:s.REPEAT,[ji]:s.CLAMP_TO_EDGE,[ao]:s.MIRRORED_REPEAT},ve={[cn]:s.NEAREST,[of]:s.NEAREST_MIPMAP_NEAREST,[Fr]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[ja]:s.LINEAR_MIPMAP_NEAREST,[Mi]:s.LINEAR_MIPMAP_LINEAR},Pe={[fm]:s.NEVER,[_m]:s.ALWAYS,[pm]:s.LESS,[vf]:s.LEQUAL,[mm]:s.EQUAL,[vm]:s.GEQUAL,[gm]:s.GREATER,[bm]:s.NOTEQUAL};function qe(P,T){if(T.type===qn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===ja||T.magFilter===Fr||T.magFilter===Mi||T.minFilter===Mn||T.minFilter===ja||T.minFilter===Fr||T.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,ue[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ue[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ue[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ve[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ve[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==Fr&&T.minFilter!==Mi||T.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function pt(P,T){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",y));const J=T.source;let ee=d.get(J);ee===void 0&&(ee={},d.set(J,ee));const Y=W(T);if(Y!==P.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[Y].usedTimes++;const Re=ee[P.__cacheKey];Re!==void 0&&(ee[P.__cacheKey].usedTimes--,Re.usedTimes===0&&w(T)),P.__cacheKey=Y,P.__webglTexture=ee[Y].texture}return B}function K(P,T,B){let J=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=s.TEXTURE_3D);const ee=pt(P,T),Y=T.source;t.bindTexture(J,P.__webglTexture,s.TEXTURE0+B);const Re=n.get(Y);if(Y.version!==Re.__version||ee===!0){t.activeTexture(s.TEXTURE0+B);const fe=$e.getPrimaries($e.workingColorSpace),_e=T.colorSpace===Vi?null:$e.getPrimaries(T.colorSpace),it=T.colorSpace===Vi||fe===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ne=b(T.image,!1,i.maxTextureSize);ne=yt(T,ne);const xe=r.convert(T.format,T.colorSpace),Ne=r.convert(T.type);let Oe=M(T.internalFormat,xe,Ne,T.colorSpace,T.isVideoTexture);qe(J,T);let ye;const tt=T.mipmaps,je=T.isVideoTexture!==!0,gt=Re.__version===void 0||ee===!0,D=Y.dataReady,he=x(T,ne);if(T.isDepthTexture)Oe=v(T.format===nr,T.type),gt&&(je?t.texStorage2D(s.TEXTURE_2D,1,Oe,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Oe,ne.width,ne.height,0,xe,Ne,null));else if(T.isDataTexture)if(tt.length>0){je&&gt&&t.texStorage2D(s.TEXTURE_2D,he,Oe,tt[0].width,tt[0].height);for(let j=0,Q=tt.length;j<Q;j++)ye=tt[j],je?D&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ye.width,ye.height,xe,Ne,ye.data):t.texImage2D(s.TEXTURE_2D,j,Oe,ye.width,ye.height,0,xe,Ne,ye.data);T.generateMipmaps=!1}else je?(gt&&t.texStorage2D(s.TEXTURE_2D,he,Oe,ne.width,ne.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne.width,ne.height,xe,Ne,ne.data)):t.texImage2D(s.TEXTURE_2D,0,Oe,ne.width,ne.height,0,xe,Ne,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){je&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,he,Oe,tt[0].width,tt[0].height,ne.depth);for(let j=0,Q=tt.length;j<Q;j++)if(ye=tt[j],T.format!==In)if(xe!==null)if(je){if(D)if(T.layerUpdates.size>0){const ge=Iu(ye.width,ye.height,T.format,T.type);for(const pe of T.layerUpdates){const Ge=ye.data.subarray(pe*ge/ye.data.BYTES_PER_ELEMENT,(pe+1)*ge/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,pe,ye.width,ye.height,1,xe,Ge)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ye.width,ye.height,ne.depth,xe,ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Oe,ye.width,ye.height,ne.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ye.width,ye.height,ne.depth,xe,Ne,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,Oe,ye.width,ye.height,ne.depth,0,xe,Ne,ye.data)}else{je&&gt&&t.texStorage2D(s.TEXTURE_2D,he,Oe,tt[0].width,tt[0].height);for(let j=0,Q=tt.length;j<Q;j++)ye=tt[j],T.format!==In?xe!==null?je?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,ye.width,ye.height,xe,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,j,Oe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?D&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ye.width,ye.height,xe,Ne,ye.data):t.texImage2D(s.TEXTURE_2D,j,Oe,ye.width,ye.height,0,xe,Ne,ye.data)}else if(T.isDataArrayTexture)if(je){if(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,he,Oe,ne.width,ne.height,ne.depth),D)if(T.layerUpdates.size>0){const j=Iu(ne.width,ne.height,T.format,T.type);for(const Q of T.layerUpdates){const ge=ne.data.subarray(Q*j/ne.data.BYTES_PER_ELEMENT,(Q+1)*j/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,ne.width,ne.height,1,xe,Ne,ge)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,xe,Ne,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,ne.width,ne.height,ne.depth,0,xe,Ne,ne.data);else if(T.isData3DTexture)je?(gt&&t.texStorage3D(s.TEXTURE_3D,he,Oe,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,xe,Ne,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,ne.width,ne.height,ne.depth,0,xe,Ne,ne.data);else if(T.isFramebufferTexture){if(gt)if(je)t.texStorage2D(s.TEXTURE_2D,he,Oe,ne.width,ne.height);else{let j=ne.width,Q=ne.height;for(let ge=0;ge<he;ge++)t.texImage2D(s.TEXTURE_2D,ge,Oe,j,Q,0,xe,Ne,null),j>>=1,Q>>=1}}else if(tt.length>0){if(je&&gt){const j=Le(tt[0]);t.texStorage2D(s.TEXTURE_2D,he,Oe,j.width,j.height)}for(let j=0,Q=tt.length;j<Q;j++)ye=tt[j],je?D&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,xe,Ne,ye):t.texImage2D(s.TEXTURE_2D,j,Oe,xe,Ne,ye);T.generateMipmaps=!1}else if(je){if(gt){const j=Le(ne);t.texStorage2D(s.TEXTURE_2D,he,Oe,j.width,j.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe,Ne,ne)}else t.texImage2D(s.TEXTURE_2D,0,Oe,xe,Ne,ne);g(T)&&m(J),Re.__version=Y.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function re(P,T,B){if(T.image.length!==6)return;const J=pt(P,T),ee=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+B);const Y=n.get(ee);if(ee.version!==Y.__version||J===!0){t.activeTexture(s.TEXTURE0+B);const Re=$e.getPrimaries($e.workingColorSpace),fe=T.colorSpace===Vi?null:$e.getPrimaries(T.colorSpace),_e=T.colorSpace===Vi||Re===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const it=T.isCompressedTexture||T.image[0].isCompressedTexture,ne=T.image[0]&&T.image[0].isDataTexture,xe=[];for(let Q=0;Q<6;Q++)!it&&!ne?xe[Q]=b(T.image[Q],!0,i.maxCubemapSize):xe[Q]=ne?T.image[Q].image:T.image[Q],xe[Q]=yt(T,xe[Q]);const Ne=xe[0],Oe=r.convert(T.format,T.colorSpace),ye=r.convert(T.type),tt=M(T.internalFormat,Oe,ye,T.colorSpace),je=T.isVideoTexture!==!0,gt=Y.__version===void 0||J===!0,D=ee.dataReady;let he=x(T,Ne);qe(s.TEXTURE_CUBE_MAP,T);let j;if(it){je&&gt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,he,tt,Ne.width,Ne.height);for(let Q=0;Q<6;Q++){j=xe[Q].mipmaps;for(let ge=0;ge<j.length;ge++){const pe=j[ge];T.format!==In?Oe!==null?je?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,0,0,pe.width,pe.height,Oe,pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,tt,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,0,0,pe.width,pe.height,Oe,ye,pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,tt,pe.width,pe.height,0,Oe,ye,pe.data)}}}else{if(j=T.mipmaps,je&&gt){j.length>0&&he++;const Q=Le(xe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,he,tt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ne){je?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xe[Q].width,xe[Q].height,Oe,ye,xe[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,tt,xe[Q].width,xe[Q].height,0,Oe,ye,xe[Q].data);for(let ge=0;ge<j.length;ge++){const Ge=j[ge].image[Q].image;je?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,0,0,Ge.width,Ge.height,Oe,ye,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,tt,Ge.width,Ge.height,0,Oe,ye,Ge.data)}}else{je?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Oe,ye,xe[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,tt,Oe,ye,xe[Q]);for(let ge=0;ge<j.length;ge++){const pe=j[ge];je?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,0,0,Oe,ye,pe.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,tt,Oe,ye,pe.image[Q])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),Y.__version=ee.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ee(P,T,B,J,ee,Y){const Re=r.convert(B.format,B.colorSpace),fe=r.convert(B.type),_e=M(B.internalFormat,Re,fe,B.colorSpace),it=n.get(T),ne=n.get(B);if(ne.__renderTarget=T,!it.__hasExternalTextures){const xe=Math.max(1,T.width>>Y),Ne=Math.max(1,T.height>>Y);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,_e,xe,Ne,T.depth,0,Re,fe,null):t.texImage2D(ee,Y,_e,xe,Ne,0,Re,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),et(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,ee,ne.__webglTexture,0,Ze(T)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,ee,ne.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function de(P,T,B){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const J=T.depthTexture,ee=J&&J.isDepthTexture?J.type:null,Y=v(T.stencilBuffer,ee),Re=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=Ze(T);et(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,Y,T.width,T.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,Y,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Y,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,P)}else{const J=T.textures;for(let ee=0;ee<J.length;ee++){const Y=J[ee],Re=r.convert(Y.format,Y.colorSpace),fe=r.convert(Y.type),_e=M(Y.internalFormat,Re,fe,Y.colorSpace),it=Ze(T);B&&et(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,_e,T.width,T.height):et(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,_e,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,_e,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z(T.depthTexture,0);const ee=J.__webglTexture,Y=Ze(T);if(T.depthTexture.format===Ks)et(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(T.depthTexture.format===nr)et(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function He(P){const T=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=J}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ke(T.__webglFramebuffer,P)}else if(B){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=s.createRenderbuffer(),de(T.__webglDepthbuffer[J],P,!1);else{const ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),de(T.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(P,T,B){const J=n.get(P);T!==void 0&&Ee(J.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&He(P)}function Rt(P){const T=P.texture,B=n.get(P),J=n.get(T);P.addEventListener("dispose",A);const ee=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Re=ee.length>1;if(Re||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=T.version,a.memory.textures++),Y){B.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer[fe]=[];for(let _e=0;_e<T.mipmaps.length;_e++)B.__webglFramebuffer[fe][_e]=s.createFramebuffer()}else B.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)B.__webglFramebuffer[fe]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Re)for(let fe=0,_e=ee.length;fe<_e;fe++){const it=n.get(ee[fe]);it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&et(P)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let fe=0;fe<ee.length;fe++){const _e=ee[fe];B.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[fe]);const it=r.convert(_e.format,_e.colorSpace),ne=r.convert(_e.type),xe=M(_e.internalFormat,it,ne,_e.colorSpace,P.isXRRenderTarget===!0),Ne=Ze(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,xe,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,B.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),de(B.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),qe(s.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)Ee(B.__webglFramebuffer[fe][_e],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,_e);else Ee(B.__webglFramebuffer[fe],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(T)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let fe=0,_e=ee.length;fe<_e;fe++){const it=ee[fe],ne=n.get(it);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture),qe(s.TEXTURE_2D,it),Ee(B.__webglFramebuffer,P,it,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,0),g(it)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),qe(fe,T),T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)Ee(B.__webglFramebuffer[_e],P,T,s.COLOR_ATTACHMENT0,fe,_e);else Ee(B.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,fe,0);g(T)&&m(fe),t.unbindTexture()}P.depthBuffer&&He(P)}function nt(P){const T=P.textures;for(let B=0,J=T.length;B<J;B++){const ee=T[B];if(g(ee)){const Y=_(P),Re=n.get(ee).__webglTexture;t.bindTexture(Y,Re),m(Y),t.unbindTexture()}}}const It=[],k=[];function wn(P){if(P.samples>0){if(et(P)===!1){const T=P.textures,B=P.width,J=P.height;let ee=s.COLOR_BUFFER_BIT;const Y=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(P),fe=T.length>1;if(fe)for(let _e=0;_e<T.length;_e++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[_e]);const it=n.get(T[_e]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,it,0)}s.blitFramebuffer(0,0,B,J,0,0,B,J,ee,s.NEAREST),l===!0&&(It.length=0,k.length=0,It.push(s.COLOR_ATTACHMENT0+_e),P.depthBuffer&&P.resolveDepthBuffer===!1&&(It.push(Y),k.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,k)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let _e=0;_e<T.length;_e++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,Re.__webglColorRenderbuffer[_e]);const it=n.get(T[_e]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,it,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ze(P){return Math.min(i.maxSamples,P.samples)}function et(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ie(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function yt(P,T){const B=P.colorSpace,J=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==hn&&B!==Vi&&($e.getTransfer(B)===ut?(J!==In||ee!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),T}function Le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=ie,this.setTextureCube=q,this.rebindTextures=Ye,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=wn,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=et}function F_(s,e){function t(n,i=Vi){let r;const a=$e.getTransfer(i);if(n===Ci)return s.UNSIGNED_BYTE;if(n===Ol)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===hf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return s.BYTE;if(n===lf)return s.SHORT;if(n===Yr)return s.UNSIGNED_SHORT;if(n===Fl)return s.INT;if(n===ds)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===ii)return s.HALF_FLOAT;if(n===uf)return s.ALPHA;if(n===df)return s.RGB;if(n===In)return s.RGBA;if(n===ff)return s.LUMINANCE;if(n===pf)return s.LUMINANCE_ALPHA;if(n===Ks)return s.DEPTH_COMPONENT;if(n===nr)return s.DEPTH_STENCIL;if(n===zl)return s.RED;if(n===Hl)return s.RED_INTEGER;if(n===mf)return s.RG;if(n===Gl)return s.RG_INTEGER;if(n===Vl)return s.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===Ka)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Xc||n===qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Xc)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yc||n===Kc||n===$c||n===Jc||n===Qc||n===Zc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===cl||n===ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gf||n===hl||n===ul||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class O_ extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ae extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const B_={type:"move"};class lc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const b of e.hand.values()){const g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`;class G_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ft,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Nt({vertexShader:z_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V_ extends dr{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const b=new G_,g=t.getContextAttributes();let m=null,_=null;const M=[],v=[],x=new te;let y=null;const A=new nn;A.viewport=new st;const C=new nn;C.viewport=new st;const w=[A,C],S=new O_;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=M[K];return re===void 0&&(re=new lc,M[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=M[K];return re===void 0&&(re=new lc,M[K]=re),re.getGripSpace()},this.getHand=function(K){let re=M[K];return re===void 0&&(re=new lc,M[K]=re),re.getHandSpace()};function z(K){const re=v.indexOf(K.inputSource);if(re===-1)return;const Ee=M[re];Ee!==void 0&&(Ee.update(K.inputSource,K.frame,c||a),Ee.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",Z);for(let K=0;K<M.length;K++){const re=v[K];re!==null&&(v[K]=null,M[K].disconnect(re))}L=null,H=null,b.reset(),e.setRenderTarget(m),f=null,d=null,u=null,i=null,_=null,pt.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",W),i.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),i.renderState.layers===void 0){const re={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Dn(f.framebufferWidth,f.framebufferHeight,{format:In,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let re=null,Ee=null,de=null;g.depth&&(de=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=g.stencil?nr:Ks,Ee=g.stencil?tr:ds);const ke={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ke),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Dn(d.textureWidth,d.textureHeight,{format:In,type:Ci,depthTexture:new Pf(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),pt.setContext(i),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Z(K){for(let re=0;re<K.removed.length;re++){const Ee=K.removed[re],de=v.indexOf(Ee);de>=0&&(v[de]=null,M[de].disconnect(Ee))}for(let re=0;re<K.added.length;re++){const Ee=K.added[re];let de=v.indexOf(Ee);if(de===-1){for(let He=0;He<M.length;He++)if(He>=v.length){v.push(Ee),de=He;break}else if(v[He]===null){v[He]=Ee,de=He;break}if(de===-1)break}const ke=M[de];ke&&ke.connect(Ee)}}const X=new E,ie=new E;function q(K,re,Ee){X.setFromMatrixPosition(re.matrixWorld),ie.setFromMatrixPosition(Ee.matrixWorld);const de=X.distanceTo(ie),ke=re.projectionMatrix.elements,He=Ee.projectionMatrix.elements,Ye=ke[14]/(ke[10]-1),Rt=ke[14]/(ke[10]+1),nt=(ke[9]+1)/ke[5],It=(ke[9]-1)/ke[5],k=(ke[8]-1)/ke[0],wn=(He[8]+1)/He[0],Ze=Ye*k,et=Ye*wn,Ie=de/(-k+wn),yt=Ie*-k;if(re.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(yt),K.translateZ(Ie),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ke[10]===-1)K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Le=Ye+Ie,P=Rt+Ie,T=Ze-yt,B=et+(de-yt),J=nt*Rt/P*Le,ee=It*Rt/P*Le;K.projectionMatrix.makePerspective(T,B,J,ee,Le,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ue(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let re=K.near,Ee=K.far;b.texture!==null&&(b.depthNear>0&&(re=b.depthNear),b.depthFar>0&&(Ee=b.depthFar)),S.near=C.near=A.near=re,S.far=C.far=A.far=Ee,(L!==S.near||H!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,H=S.far),A.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,S.layers.mask=A.layers.mask|C.layers.mask;const de=K.parent,ke=S.cameras;ue(S,de);for(let He=0;He<ke.length;He++)ue(ke[He],de);ke.length===2?q(S,A,C):S.projectionMatrix.copy(A.projectionMatrix),ve(K,S,de)};function ve(K,re,Ee){Ee===null?K.matrix.copy(re.matrixWorld):(K.matrix.copy(Ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(re.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ir*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(S)};let Pe=null;function qe(K,re){if(h=re.getViewerPose(c||a),p=re,h!==null){const Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let de=!1;Ee.length!==S.cameras.length&&(S.cameras.length=0,de=!0);for(let He=0;He<Ee.length;He++){const Ye=Ee[He];let Rt=null;if(f!==null)Rt=f.getViewport(Ye);else{const It=u.getViewSubImage(d,Ye);Rt=It.viewport,He===0&&(e.setRenderTargetTextures(_,It.colorTexture,d.ignoreDepthValues?void 0:It.depthStencilTexture),e.setRenderTarget(_))}let nt=w[He];nt===void 0&&(nt=new nn,nt.layers.enable(He),nt.viewport=new st,w[He]=nt),nt.matrix.fromArray(Ye.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ye.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),He===0&&(S.matrix.copy(nt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),de===!0&&S.cameras.push(nt)}const ke=i.enabledFeatures;if(ke&&ke.includes("depth-sensing")){const He=u.getDepthInformation(Ee[0]);He&&He.isValid&&He.texture&&b.init(e,He,i.renderState)}}for(let Ee=0;Ee<M.length;Ee++){const de=v[Ee],ke=M[Ee];de!==null&&ke!==void 0&&ke.update(de,re,c||a)}Pe&&Pe(K,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}const pt=new Cf;pt.setAnimationLoop(qe),this.setAnimationLoop=function(K){Pe=K},this.dispose=function(){}}}const ss=new Jn,W_=new Ue;function j_(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ef(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Qt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Qt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=e.get(m),M=_.envMap,v=_.envMapRotation;M&&(g.envMap.value=M,ss.copy(v),ss.x*=-1,ss.y*=-1,ss.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),g.envMapRotation.value.setFromMatrix4(W_.makeRotationFromEuler(ss)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){const _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function X_(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const v=M.program;n.uniformBlockBinding(_,v)}function c(_,M){let v=i[_.id];v===void 0&&(p(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));const x=M.program;n.updateUBOMapping(_,x);const y=e.render.frame;r[_.id]!==y&&(d(_),r[_.id]=y)}function h(_){const M=u();_.__bindingPointIndex=M;const v=s.createBuffer(),x=_.__size,y=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,x,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const M=i[_.id],v=_.uniforms,x=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let y=0,A=v.length;y<A;y++){const C=Array.isArray(v[y])?v[y]:[v[y]];for(let w=0,S=C.length;w<S;w++){const L=C[w];if(f(L,y,w,x)===!0){const H=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let Z=0;Z<z.length;Z++){const X=z[Z],ie=b(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,H+W,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,W),W+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,M,v,x){const y=_.value,A=M+"_"+v;if(x[A]===void 0)return typeof y=="number"||typeof y=="boolean"?x[A]=y:x[A]=y.clone(),!0;{const C=x[A];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return x[A]=y,!0}else if(C.equals(y)===!1)return C.copy(y),!0}return!1}function p(_){const M=_.uniforms;let v=0;const x=16;for(let A=0,C=M.length;A<C;A++){const w=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,L=w.length;S<L;S++){const H=w[S],z=Array.isArray(H.value)?H.value:[H.value];for(let W=0,Z=z.length;W<Z;W++){const X=z[W],ie=b(X),q=v%x,ue=q%ie.boundary,ve=q+ue;v+=ue,ve!==0&&x-ve<ie.storage&&(v+=x-ve),H.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=ie.storage}}}const y=v%x;return y>0&&(v+=x-y),_.__size=v,_.__cache={},this}function b(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function g(_){const M=_.target;M.removeEventListener("dispose",g);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}class q_{constructor(e={}){const{canvas:t=km(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const p=new Uint32Array(4),b=new Int32Array(4);let g=null,m=null;const _=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=Yi,this.toneMappingExposure=1;const v=this;let x=!1,y=0,A=0,C=null,w=-1,S=null;const L=new st,H=new st;let z=null;const W=new le(0);let Z=0,X=t.width,ie=t.height,q=1,ue=null,ve=null;const Pe=new st(0,0,X,ie),qe=new st(0,0,X,ie);let pt=!1;const K=new Xl;let re=!1,Ee=!1;const de=new Ue,ke=new Ue,He=new E,Ye=new st,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function It(){return C===null?q:1}let k=n;function wn(R,N){return t.getContext(R,N)}try{const R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nl}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",pe,!1),k===null){const N="webgl2";if(k=wn(N,R),k===null)throw wn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ze,et,Ie,yt,Le,P,T,B,J,ee,Y,Re,fe,_e,it,ne,xe,Ne,Oe,ye,tt,je,gt,D;function he(){Ze=new Qb(k),Ze.init(),je=new F_(k,Ze),et=new Xb(k,Ze,e,je),Ie=new N_(k,Ze),et.reverseDepthBuffer&&d&&Ie.buffers.depth.setReversed(!0),yt=new tv(k),Le=new __,P=new k_(k,Ze,Ie,Le,et,je,yt),T=new Yb(v),B=new Jb(v),J=new c0(k),gt=new Wb(k,J),ee=new Zb(k,J,yt,gt),Y=new iv(k,ee,J,yt),Oe=new nv(k,et,P),ne=new qb(Le),Re=new v_(v,T,B,Ze,et,gt,ne),fe=new j_(v,Le),_e=new y_,it=new A_(Ze),Ne=new Vb(v,T,B,Ie,Y,f,l),xe=new I_(v,Y,et),D=new X_(k,yt,et,Ie),ye=new jb(k,Ze,yt),tt=new ev(k,Ze,yt),yt.programs=Re.programs,v.capabilities=et,v.extensions=Ze,v.properties=Le,v.renderLists=_e,v.shadowMap=xe,v.state=Ie,v.info=yt}he();const j=new V_(v,k);this.xr=j,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=Ze.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ze.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(X,ie,!1))},this.getSize=function(R){return R.set(X,ie)},this.setSize=function(R,N,G=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,ie=N,t.width=Math.floor(R*q),t.height=Math.floor(N*q),G===!0&&(t.style.width=R+"px",t.style.height=N+"px"),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set(X*q,ie*q).floor()},this.setDrawingBufferSize=function(R,N,G){X=R,ie=N,q=G,t.width=Math.floor(R*G),t.height=Math.floor(N*G),this.setViewport(0,0,R,N)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(Pe)},this.setViewport=function(R,N,G,V){R.isVector4?Pe.set(R.x,R.y,R.z,R.w):Pe.set(R,N,G,V),Ie.viewport(L.copy(Pe).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(qe)},this.setScissor=function(R,N,G,V){R.isVector4?qe.set(R.x,R.y,R.z,R.w):qe.set(R,N,G,V),Ie.scissor(H.copy(qe).multiplyScalar(q).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(R){Ie.setScissorTest(pt=R)},this.setOpaqueSort=function(R){ue=R},this.setTransparentSort=function(R){ve=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(R=!0,N=!0,G=!0){let V=0;if(R){let U=!1;if(C!==null){const se=C.texture.format;U=se===Vl||se===Gl||se===Hl}if(U){const se=C.texture.type,me=se===Ci||se===ds||se===Yr||se===tr||se===Ol||se===Bl,Me=Ne.getClearColor(),Se=Ne.getClearAlpha(),Be=Me.r,Ve=Me.g,we=Me.b;me?(p[0]=Be,p[1]=Ve,p[2]=we,p[3]=Se,k.clearBufferuiv(k.COLOR,0,p)):(b[0]=Be,b[1]=Ve,b[2]=we,b[3]=Se,k.clearBufferiv(k.COLOR,0,b))}else V|=k.COLOR_BUFFER_BIT}N&&(V|=k.DEPTH_BUFFER_BIT),G&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),_e.dispose(),it.dispose(),Le.dispose(),T.dispose(),B.dispose(),Y.dispose(),gt.dispose(),D.dispose(),Re.dispose(),j.dispose(),j.removeEventListener("sessionstart",Sh),j.removeEventListener("sessionend",wh),Qi.stop()};function Q(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const R=yt.autoReset,N=xe.enabled,G=xe.autoUpdate,V=xe.needsUpdate,U=xe.type;he(),yt.autoReset=R,xe.enabled=N,xe.autoUpdate=G,xe.needsUpdate=V,xe.type=U}function pe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ge(R){const N=R.target;N.removeEventListener("dispose",Ge),Pt(N)}function Pt(R){Zt(R),Le.remove(R)}function Zt(R){const N=Le.get(R).programs;N!==void 0&&(N.forEach(function(G){Re.releaseProgram(G)}),R.isShaderMaterial&&Re.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,G,V,U,se){N===null&&(N=Rt);const me=U.isMesh&&U.matrixWorld.determinant()<0,Me=Sp(R,N,G,V,U);Ie.setMaterial(V,me);let Se=G.index,Be=1;if(V.wireframe===!0){if(Se=ee.getWireframeAttribute(G),Se===void 0)return;Be=2}const Ve=G.drawRange,we=G.attributes.position;let rt=Ve.start*Be,bt=(Ve.start+Ve.count)*Be;se!==null&&(rt=Math.max(rt,se.start*Be),bt=Math.min(bt,(se.start+se.count)*Be)),Se!==null?(rt=Math.max(rt,0),bt=Math.min(bt,Se.count)):we!=null&&(rt=Math.max(rt,0),bt=Math.min(bt,we.count));const Mt=bt-rt;if(Mt<0||Mt===1/0)return;gt.setup(U,V,Me,G,Se);let un,ot=ye;if(Se!==null&&(un=J.get(Se),ot=tt,ot.setIndex(un)),U.isMesh)V.wireframe===!0?(Ie.setLineWidth(V.wireframeLinewidth*It()),ot.setMode(k.LINES)):ot.setMode(k.TRIANGLES);else if(U.isLine){let Ce=V.linewidth;Ce===void 0&&(Ce=1),Ie.setLineWidth(Ce*It()),U.isLineSegments?ot.setMode(k.LINES):U.isLineLoop?ot.setMode(k.LINE_LOOP):ot.setMode(k.LINE_STRIP)}else U.isPoints?ot.setMode(k.POINTS):U.isSprite&&ot.setMode(k.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ot.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))ot.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ce=U._multiDrawStarts,hi=U._multiDrawCounts,ct=U._multiDrawCount,Fn=Se?J.get(Se).bytesPerElement:1,_s=Le.get(V).currentProgram.getUniforms();for(let vn=0;vn<ct;vn++)_s.setValue(k,"_gl_DrawID",vn),ot.render(Ce[vn]/Fn,hi[vn])}else if(U.isInstancedMesh)ot.renderInstances(rt,Mt,U.count);else if(G.isInstancedBufferGeometry){const Ce=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,hi=Math.min(G.instanceCount,Ce);ot.renderInstances(rt,Mt,hi)}else ot.render(rt,Mt)};function ht(R,N,G){R.transparent===!0&&R.side===Ht&&R.forceSinglePass===!1?(R.side=Qt,R.needsUpdate=!0,oa(R,N,G),R.side=Ri,R.needsUpdate=!0,oa(R,N,G),R.side=Ht):oa(R,N,G)}this.compile=function(R,N,G=null){G===null&&(G=R),m=it.get(G),m.init(N),M.push(m),G.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),R!==G&&R.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();const V=new Set;return R.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const se=U.material;if(se)if(Array.isArray(se))for(let me=0;me<se.length;me++){const Me=se[me];ht(Me,G,U),V.add(Me)}else ht(se,G,U),V.add(se)}),M.pop(),m=null,V},this.compileAsync=function(R,N,G=null){const V=this.compile(R,N,G);return new Promise(U=>{function se(){if(V.forEach(function(me){Le.get(me).currentProgram.isReady()&&V.delete(me)}),V.size===0){U(R);return}setTimeout(se,10)}Ze.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let kn=null;function li(R){kn&&kn(R)}function Sh(){Qi.stop()}function wh(){Qi.start()}const Qi=new Cf;Qi.setAnimationLoop(li),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(R){kn=R,j.setAnimationLoop(R),R===null?Qi.stop():Qi.start()},j.addEventListener("sessionstart",Sh),j.addEventListener("sessionend",wh),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(N),N=j.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,N,C),m=it.get(R,M.length),m.init(N),M.push(m),ke.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(ke),Ee=this.localClippingEnabled,re=ne.init(this.clippingPlanes,Ee),g=_e.get(R,_.length),g.init(),_.push(g),j.enabled===!0&&j.isPresenting===!0){const se=v.xr.getDepthSensingMesh();se!==null&&Do(se,N,-1/0,v.sortObjects)}Do(R,N,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ue,ve),nt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,nt&&Ne.addToRenderList(g,R),this.info.render.frame++,re===!0&&ne.beginShadows();const G=m.state.shadowsArray;xe.render(G,R,N),re===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=g.opaque,U=g.transmissive;if(m.setupLights(),N.isArrayCamera){const se=N.cameras;if(U.length>0)for(let me=0,Me=se.length;me<Me;me++){const Se=se[me];Eh(V,U,R,Se)}nt&&Ne.render(R);for(let me=0,Me=se.length;me<Me;me++){const Se=se[me];Th(g,R,Se,Se.viewport)}}else U.length>0&&Eh(V,U,R,N),nt&&Ne.render(R),Th(g,R,N);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(v,R,N),gt.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],re===!0&&ne.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Do(R,N,G,V){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)G=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||K.intersectsSprite(R)){V&&Ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ke);const me=Y.update(R),Me=R.material;Me.visible&&g.push(R,me,Me,G,Ye.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||K.intersectsObject(R))){const me=Y.update(R),Me=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ye.copy(R.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ye.copy(me.boundingSphere.center)),Ye.applyMatrix4(R.matrixWorld).applyMatrix4(ke)),Array.isArray(Me)){const Se=me.groups;for(let Be=0,Ve=Se.length;Be<Ve;Be++){const we=Se[Be],rt=Me[we.materialIndex];rt&&rt.visible&&g.push(R,me,rt,G,Ye.z,we)}}else Me.visible&&g.push(R,me,Me,G,Ye.z,null)}}const se=R.children;for(let me=0,Me=se.length;me<Me;me++)Do(se[me],N,G,V)}function Th(R,N,G,V){const U=R.opaque,se=R.transmissive,me=R.transparent;m.setupLightsView(G),re===!0&&ne.setGlobalState(v.clippingPlanes,G),V&&Ie.viewport(L.copy(V)),U.length>0&&aa(U,N,G),se.length>0&&aa(se,N,G),me.length>0&&aa(me,N,G),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Eh(R,N,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new Dn(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?ii:Ci,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const se=m.state.transmissionRenderTarget[V.id],me=V.viewport||L;se.setSize(me.z,me.w);const Me=v.getRenderTarget();v.setRenderTarget(se),v.getClearColor(W),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),nt&&Ne.render(G);const Se=v.toneMapping;v.toneMapping=Yi;const Be=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),re===!0&&ne.setGlobalState(v.clippingPlanes,V),aa(R,G,V),P.updateMultisampleRenderTarget(se),P.updateRenderTargetMipmap(se),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let we=0,rt=N.length;we<rt;we++){const bt=N[we],Mt=bt.object,un=bt.geometry,ot=bt.material,Ce=bt.group;if(ot.side===Ht&&Mt.layers.test(V.layers)){const hi=ot.side;ot.side=Qt,ot.needsUpdate=!0,Ah(Mt,G,V,un,ot,Ce),ot.side=hi,ot.needsUpdate=!0,Ve=!0}}Ve===!0&&(P.updateMultisampleRenderTarget(se),P.updateRenderTargetMipmap(se))}v.setRenderTarget(Me),v.setClearColor(W,Z),Be!==void 0&&(V.viewport=Be),v.toneMapping=Se}function aa(R,N,G){const V=N.isScene===!0?N.overrideMaterial:null;for(let U=0,se=R.length;U<se;U++){const me=R[U],Me=me.object,Se=me.geometry,Be=V===null?me.material:V,Ve=me.group;Me.layers.test(G.layers)&&Ah(Me,N,G,Se,Be,Ve)}}function Ah(R,N,G,V,U,se){R.onBeforeRender(v,N,G,V,U,se),R.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),U.onBeforeRender(v,N,G,V,R,se),U.transparent===!0&&U.side===Ht&&U.forceSinglePass===!1?(U.side=Qt,U.needsUpdate=!0,v.renderBufferDirect(G,N,V,U,R,se),U.side=Ri,U.needsUpdate=!0,v.renderBufferDirect(G,N,V,U,R,se),U.side=Ht):v.renderBufferDirect(G,N,V,U,R,se),R.onAfterRender(v,N,G,V,U,se)}function oa(R,N,G){N.isScene!==!0&&(N=Rt);const V=Le.get(R),U=m.state.lights,se=m.state.shadowsArray,me=U.state.version,Me=Re.getParameters(R,U.state,se,N,G),Se=Re.getProgramCacheKey(Me);let Be=V.programs;V.environment=R.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(R.isMeshStandardMaterial?B:T).get(R.envMap||V.environment),V.envMapRotation=V.environment!==null&&R.envMap===null?N.environmentRotation:R.envMapRotation,Be===void 0&&(R.addEventListener("dispose",Ge),Be=new Map,V.programs=Be);let Ve=Be.get(Se);if(Ve!==void 0){if(V.currentProgram===Ve&&V.lightsStateVersion===me)return Ch(R,Me),Ve}else Me.uniforms=Re.getUniforms(R),R.onBeforeCompile(Me,v),Ve=Re.acquireProgram(Me,Se),Be.set(Se,Ve),V.uniforms=Me.uniforms;const we=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(we.clippingPlanes=ne.uniform),Ch(R,Me),V.needsLights=Tp(R),V.lightsStateVersion=me,V.needsLights&&(we.ambientLightColor.value=U.state.ambient,we.lightProbe.value=U.state.probe,we.directionalLights.value=U.state.directional,we.directionalLightShadows.value=U.state.directionalShadow,we.spotLights.value=U.state.spot,we.spotLightShadows.value=U.state.spotShadow,we.rectAreaLights.value=U.state.rectArea,we.ltc_1.value=U.state.rectAreaLTC1,we.ltc_2.value=U.state.rectAreaLTC2,we.pointLights.value=U.state.point,we.pointLightShadows.value=U.state.pointShadow,we.hemisphereLights.value=U.state.hemi,we.directionalShadowMap.value=U.state.directionalShadowMap,we.directionalShadowMatrix.value=U.state.directionalShadowMatrix,we.spotShadowMap.value=U.state.spotShadowMap,we.spotLightMatrix.value=U.state.spotLightMatrix,we.spotLightMap.value=U.state.spotLightMap,we.pointShadowMap.value=U.state.pointShadowMap,we.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Ve,V.uniformsList=null,Ve}function Rh(R){if(R.uniformsList===null){const N=R.currentProgram.getUniforms();R.uniformsList=Ja.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function Ch(R,N){const G=Le.get(R);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Sp(R,N,G,V,U){N.isScene!==!0&&(N=Rt),P.resetTextureUnits();const se=N.fog,me=V.isMeshStandardMaterial?N.environment:null,Me=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:hn,Se=(V.isMeshStandardMaterial?B:T).get(V.envMap||me),Be=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ve=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),we=!!G.morphAttributes.position,rt=!!G.morphAttributes.normal,bt=!!G.morphAttributes.color;let Mt=Yi;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Mt=v.toneMapping);const un=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ot=un!==void 0?un.length:0,Ce=Le.get(V),hi=m.state.lights;if(re===!0&&(Ee===!0||R!==S)){const Tn=R===S&&V.id===w;ne.setState(V,R,Tn)}let ct=!1;V.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==hi.state.version||Ce.outputColorSpace!==Me||U.isBatchedMesh&&Ce.batching===!1||!U.isBatchedMesh&&Ce.batching===!0||U.isBatchedMesh&&Ce.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ce.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ce.instancing===!1||!U.isInstancedMesh&&Ce.instancing===!0||U.isSkinnedMesh&&Ce.skinning===!1||!U.isSkinnedMesh&&Ce.skinning===!0||U.isInstancedMesh&&Ce.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ce.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ce.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ce.instancingMorph===!1&&U.morphTexture!==null||Ce.envMap!==Se||V.fog===!0&&Ce.fog!==se||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ne.numPlanes||Ce.numIntersection!==ne.numIntersection)||Ce.vertexAlphas!==Be||Ce.vertexTangents!==Ve||Ce.morphTargets!==we||Ce.morphNormals!==rt||Ce.morphColors!==bt||Ce.toneMapping!==Mt||Ce.morphTargetsCount!==ot)&&(ct=!0):(ct=!0,Ce.__version=V.version);let Fn=Ce.currentProgram;ct===!0&&(Fn=oa(V,N,U));let _s=!1,vn=!1,xr=!1;const St=Fn.getUniforms(),Zn=Ce.uniforms;if(Ie.useProgram(Fn.program)&&(_s=!0,vn=!0,xr=!0),V.id!==w&&(w=V.id,vn=!0),_s||S!==R){Ie.buffers.depth.getReversed()?(de.copy(R.projectionMatrix),Om(de),Bm(de),St.setValue(k,"projectionMatrix",de)):St.setValue(k,"projectionMatrix",R.projectionMatrix),St.setValue(k,"viewMatrix",R.matrixWorldInverse);const Li=St.map.cameraPosition;Li!==void 0&&Li.setValue(k,He.setFromMatrixPosition(R.matrixWorld)),et.logarithmicDepthBuffer&&St.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,vn=!0,xr=!0)}if(U.isSkinnedMesh){St.setOptional(k,U,"bindMatrix"),St.setOptional(k,U,"bindMatrixInverse");const Tn=U.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),St.setValue(k,"boneTexture",Tn.boneTexture,P))}U.isBatchedMesh&&(St.setOptional(k,U,"batchingTexture"),St.setValue(k,"batchingTexture",U._matricesTexture,P),St.setOptional(k,U,"batchingIdTexture"),St.setValue(k,"batchingIdTexture",U._indirectTexture,P),St.setOptional(k,U,"batchingColorTexture"),U._colorsTexture!==null&&St.setValue(k,"batchingColorTexture",U._colorsTexture,P));const yr=G.morphAttributes;if((yr.position!==void 0||yr.normal!==void 0||yr.color!==void 0)&&Oe.update(U,G,Fn),(vn||Ce.receiveShadow!==U.receiveShadow)&&(Ce.receiveShadow=U.receiveShadow,St.setValue(k,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Zn.envMap.value=Se,Zn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Zn.envMapIntensity.value=N.environmentIntensity),vn&&(St.setValue(k,"toneMappingExposure",v.toneMappingExposure),Ce.needsLights&&wp(Zn,xr),se&&V.fog===!0&&fe.refreshFogUniforms(Zn,se),fe.refreshMaterialUniforms(Zn,V,q,ie,m.state.transmissionRenderTarget[R.id]),Ja.upload(k,Rh(Ce),Zn,P)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ja.upload(k,Rh(Ce),Zn,P),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(k,"center",U.center),St.setValue(k,"modelViewMatrix",U.modelViewMatrix),St.setValue(k,"normalMatrix",U.normalMatrix),St.setValue(k,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Tn=V.uniformsGroups;for(let Li=0,Ii=Tn.length;Li<Ii;Li++){const Ph=Tn[Li];D.update(Ph,Fn),D.bind(Ph,Fn)}}return Fn}function wp(R,N){R.ambientLightColor.needsUpdate=N,R.lightProbe.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function Tp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,N,G){Le.get(R.texture).__webglTexture=N,Le.get(R.depthTexture).__webglTexture=G;const V=Le.get(R);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,N){const G=Le.get(R);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(R,N=0,G=0){C=R,y=N,A=G;let V=!0,U=null,se=!1,me=!1;if(R){const Se=Le.get(R);if(Se.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(k.FRAMEBUFFER,null),V=!1;else if(Se.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Se.__hasExternalTextures)P.rebindTextures(R,Le.get(R.texture).__webglTexture,Le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const we=R.depthTexture;if(Se.__boundDepthTexture!==we){if(we!==null&&Le.has(we)&&(R.width!==we.image.width||R.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(me=!0);const Ve=Le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?U=Ve[N][G]:U=Ve[N],se=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?U=Le.get(R).__webglMultisampledFramebuffer:Array.isArray(Ve)?U=Ve[G]:U=Ve,L.copy(R.viewport),H.copy(R.scissor),z=R.scissorTest}else L.copy(Pe).multiplyScalar(q).floor(),H.copy(qe).multiplyScalar(q).floor(),z=pt;if(Ie.bindFramebuffer(k.FRAMEBUFFER,U)&&V&&Ie.drawBuffers(R,U),Ie.viewport(L),Ie.scissor(H),Ie.setScissorTest(z),se){const Se=Le.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,G)}else if(me){const Se=Le.get(R.texture),Be=N||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Se.__webglTexture,G||0,Be)}w=-1},this.readRenderTargetPixels=function(R,N,G,V,U,se,me){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me){Ie.bindFramebuffer(k.FRAMEBUFFER,Me);try{const Se=R.texture,Be=Se.format,Ve=Se.type;if(!et.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-V&&G>=0&&G<=R.height-U&&k.readPixels(N,G,V,U,je.convert(Be),je.convert(Ve),se)}finally{const Se=C!==null?Le.get(C).__webglFramebuffer:null;Ie.bindFramebuffer(k.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(R,N,G,V,U,se,me){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me){const Se=R.texture,Be=Se.format,Ve=Se.type;if(!et.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=R.width-V&&G>=0&&G<=R.height-U){Ie.bindFramebuffer(k.FRAMEBUFFER,Me);const we=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,we),k.bufferData(k.PIXEL_PACK_BUFFER,se.byteLength,k.STREAM_READ),k.readPixels(N,G,V,U,je.convert(Be),je.convert(Ve),0);const rt=C!==null?Le.get(C).__webglFramebuffer:null;Ie.bindFramebuffer(k.FRAMEBUFFER,rt);const bt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Fm(k,bt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,we),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,se),k.deleteBuffer(we),k.deleteSync(bt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,N=null,G=0){R.isTexture!==!0&&(Or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,R=arguments[1]);const V=Math.pow(2,-G),U=Math.floor(R.image.width*V),se=Math.floor(R.image.height*V),me=N!==null?N.x:0,Me=N!==null?N.y:0;P.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,G,0,0,me,Me,U,se),Ie.unbindTexture()},this.copyTextureToTexture=function(R,N,G=null,V=null,U=0){R.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1],N=arguments[2],U=arguments[3]||0,G=null);let se,me,Me,Se,Be,Ve,we,rt,bt;const Mt=R.isCompressedTexture?R.mipmaps[U]:R.image;G!==null?(se=G.max.x-G.min.x,me=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,Se=G.min.x,Be=G.min.y,Ve=G.isBox3?G.min.z:0):(se=Mt.width,me=Mt.height,Me=Mt.depth||1,Se=0,Be=0,Ve=0),V!==null?(we=V.x,rt=V.y,bt=V.z):(we=0,rt=0,bt=0);const un=je.convert(N.format),ot=je.convert(N.type);let Ce;N.isData3DTexture?(P.setTexture3D(N,0),Ce=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(P.setTexture2DArray(N,0),Ce=k.TEXTURE_2D_ARRAY):(P.setTexture2D(N,0),Ce=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);const hi=k.getParameter(k.UNPACK_ROW_LENGTH),ct=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Fn=k.getParameter(k.UNPACK_SKIP_PIXELS),_s=k.getParameter(k.UNPACK_SKIP_ROWS),vn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Mt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Mt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Se),k.pixelStorei(k.UNPACK_SKIP_ROWS,Be),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ve);const xr=R.isDataArrayTexture||R.isData3DTexture,St=N.isDataArrayTexture||N.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Zn=Le.get(R),yr=Le.get(N),Tn=Le.get(Zn.__renderTarget),Li=Le.get(yr.__renderTarget);Ie.bindFramebuffer(k.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Ie.bindFramebuffer(k.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let Ii=0;Ii<Me;Ii++)xr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(R).__webglTexture,U,Ve+Ii),R.isDepthTexture?(St&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(N).__webglTexture,U,bt+Ii),k.blitFramebuffer(Se,Be,se,me,we,rt,se,me,k.DEPTH_BUFFER_BIT,k.NEAREST)):St?k.copyTexSubImage3D(Ce,U,we,rt,bt+Ii,Se,Be,se,me):k.copyTexSubImage2D(Ce,U,we,rt,bt+Ii,Se,Be,se,me);Ie.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else St?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Ce,U,we,rt,bt,se,me,Me,un,ot,Mt.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(Ce,U,we,rt,bt,se,me,Me,un,Mt.data):k.texSubImage3D(Ce,U,we,rt,bt,se,me,Me,un,ot,Mt):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,U,we,rt,se,me,un,ot,Mt.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,U,we,rt,Mt.width,Mt.height,un,Mt.data):k.texSubImage2D(k.TEXTURE_2D,U,we,rt,se,me,un,ot,Mt);k.pixelStorei(k.UNPACK_ROW_LENGTH,hi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ct),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Fn),k.pixelStorei(k.UNPACK_SKIP_ROWS,_s),k.pixelStorei(k.UNPACK_SKIP_IMAGES,vn),U===0&&N.generateMipmaps&&k.generateMipmap(Ce),Ie.unbindTexture()},this.copyTextureToTexture3D=function(R,N,G=null,V=null,U=0){return R.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,R=arguments[2],N=arguments[3],U=arguments[4]||0),Or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,N,G,V,U)},this.initRenderTarget=function(R){Le.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),Ie.unbindTexture()},this.resetState=function(){y=0,A=0,C=null,Ie.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}class Yl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new le(e),this.near=t,this.far=n}clone(){return new Yl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Uf extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class kf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new E;class Zr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xi extends Nn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ns;const Er=new E,Us=new E,ks=new E,Fs=new te,Ar=new te,Ff=new Ue,Ra=new E,Rr=new E,Ca=new E,Du=new te,hc=new te,Nu=new te;class js extends Tt{constructor(e=new Xi){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new mt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kf(t,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new Zr(n,3,0,!1)),Ns.setAttribute("uv",new Zr(n,2,3,!1))}this.geometry=Ns,this.material=e,this.center=new te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),Ff.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-ks.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Pa(Ra.set(-.5,-.5,0),ks,a,Us,i,r),Pa(Rr.set(.5,-.5,0),ks,a,Us,i,r),Pa(Ca.set(.5,.5,0),ks,a,Us,i,r),Du.set(0,0),hc.set(1,0),Nu.set(1,1);let o=e.ray.intersectTriangle(Ra,Rr,Ca,!1,Er);if(o===null&&(Pa(Rr.set(-.5,.5,0),ks,a,Us,i,r),hc.set(0,1),o=e.ray.intersectTriangle(Ra,Ca,Rr,!1,Er),o===null))return;const l=e.ray.origin.distanceTo(Er);l<e.near||l>e.far||t.push({distance:l,point:Er.clone(),uv:Pn.getInterpolation(Er,Ra,Rr,Ca,Du,hc,Nu,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Pa(s,e,t,n,i,r){Fs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ar.x=r*Fs.x-i*Fs.y,Ar.y=i*Fs.x+r*Fs.y):Ar.copy(Fs),s.copy(e),s.x+=Ar.x,s.y+=Ar.y,s.applyMatrix4(Ff)}const Uu=new E,ku=new st,Fu=new st,Y_=new E,Ou=new Ue,La=new E,uc=new ai,Bu=new Ue,dc=new xo;class K_ extends I{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kh,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingBox.expandByPoint(La)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingSphere.expandByPoint(La)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uc.copy(this.boundingSphere),uc.applyMatrix4(i),e.ray.intersectsSphere(uc)!==!1&&(Bu.copy(i).invert(),dc.copy(e.ray).applyMatrix4(Bu),!(this.boundingBox!==null&&dc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,dc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===om?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;ku.fromBufferAttribute(i.attributes.skinIndex,e),Fu.fromBufferAttribute(i.attributes.skinWeight,e),Uu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Fu.getComponent(r);if(a!==0){const o=ku.getComponent(r);Ou.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Y_.copy(Uu).applyMatrix4(Ou),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Of extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Bf extends Ft{constructor(e=null,t=1,n=1,i,r,a,o,l,c=cn,h=cn,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zu=new Ue,$_=new Ue;class Kl{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:$_;zu.multiplyMatrices(o,t[r]),zu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Kl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Bf(t,e,e,In,qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Of),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class fs extends Ot{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Os=new Ue,Hu=new Ue,Ia=[],Gu=new Sn,J_=new Ue,Cr=new I,Pr=new ai;class Q_ extends I{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,J_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Gu.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Gu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Pr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Os),Hu.multiplyMatrices(n,Os),Cr.matrixWorld=Hu,Cr.raycast(e,Ia);for(let a=0,o=Ia.length;a<o;a++){const l=Ia[a];l.instanceId=r,l.object=this,t.push(l)}Ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bf(new Float32Array(i*this.count),i,this.count,zl,qn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class $l extends Nn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const co=new E,lo=new E,Vu=new Ue,Lr=new xo,Da=new ai,fc=new E,Wu=new E;class So extends Tt{constructor(e=new mt,t=new $l){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)co.fromBufferAttribute(t,i-1),lo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=co.distanceTo(lo);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(i),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;Vu.copy(i).invert(),Lr.copy(e.ray).applyMatrix4(Vu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){const m=h.getX(b),_=h.getX(b+1),M=Na(this,e,Lr,l,m,_);M&&t.push(M)}if(this.isLineLoop){const b=h.getX(p-1),g=h.getX(f),m=Na(this,e,Lr,l,b,g);m&&t.push(m)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=c){const m=Na(this,e,Lr,l,b,b+1);m&&t.push(m)}if(this.isLineLoop){const b=Na(this,e,Lr,l,p-1,f);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Na(s,e,t,n,i,r){const a=s.geometry.attributes.position;if(co.fromBufferAttribute(a,i),lo.fromBufferAttribute(a,r),t.distanceSqToSegment(co,lo,fc,Wu)>n)return;fc.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(fc);if(!(l<e.near||l>e.far))return{distance:l,point:Wu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const ju=new E,Xu=new E;class Z_ extends So{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ju.fromBufferAttribute(t,i),Xu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ju.distanceTo(Xu);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ex extends So{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ea extends Nn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const qu=new Ue,bl=new xo,Ua=new ai,ka=new E;class ho extends Tt{constructor(e=new mt,t=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(i),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;qu.copy(i).invert(),bl.copy(e.ray).applyMatrix4(qu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,b=f;p<b;p++){const g=c.getX(p);ka.fromBufferAttribute(u,g),Yu(ka,g,l,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,b=f;p<b;p++)ka.fromBufferAttribute(u,p),Yu(ka,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Yu(s,e,t,n,i,r,a){const o=bl.distanceSqToPoint(s);if(o<t){const l=new E;bl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Jl extends Ft{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new te:new E);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new E,i=[],r=[],a=[],o=new E,l=new Ue;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new E)}r[0]=new E,a[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(zt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(zt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ql extends oi{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new te){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class tx extends Ql{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Zl(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const Fa=new E,pc=new Zl,mc=new Zl,gc=new Zl;class nx extends oi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Fa.subVectors(i[0],i[1]).add(i[0]),c=Fa);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Fa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),pc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,b,g),mc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,b,g),gc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,b,g)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),mc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),gc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(pc.calc(l),mc.calc(l),gc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ku(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function ix(s,e){const t=1-s;return t*t*e}function sx(s,e){return 2*(1-s)*s*e}function rx(s,e){return s*s*e}function Wr(s,e,t,n){return ix(s,e)+sx(s,t)+rx(s,n)}function ax(s,e){const t=1-s;return t*t*t*e}function ox(s,e){const t=1-s;return 3*t*t*s*e}function cx(s,e){return 3*(1-s)*s*s*e}function lx(s,e){return s*s*s*e}function jr(s,e,t,n,i){return ax(s,e)+ox(s,t)+cx(s,n)+lx(s,i)}class zf extends oi{constructor(e=new te,t=new te,n=new te,i=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new te){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(jr(e,i.x,r.x,a.x,o.x),jr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hx extends oi{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(jr(e,i.x,r.x,a.x,o.x),jr(e,i.y,r.y,a.y,o.y),jr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hf extends oi{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ux extends oi{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gf extends oi{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,i.x,r.x,a.x),Wr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vf extends oi{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,i.x,r.x,a.x),Wr(e,i.y,r.y,a.y),Wr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wf extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Ku(o,l.x,c.x,h.x,u.x),Ku(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new te().fromArray(i))}return this}}var $u=Object.freeze({__proto__:null,ArcCurve:tx,CatmullRomCurve3:nx,CubicBezierCurve:zf,CubicBezierCurve3:hx,EllipseCurve:Ql,LineCurve:Hf,LineCurve3:ux,QuadraticBezierCurve:Gf,QuadraticBezierCurve3:Vf,SplineCurve:Wf});class dx extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $u[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new $u[i.type]().fromJSON(i))}return this}}class fx extends dx{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Hf(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Gf(this.currentPoint.clone(),new te(e,t),new te(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new zf(this.currentPoint.clone(),new te(e,t),new te(n,i),new te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Wf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){const c=new Ql(e,t,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class eh extends mt{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=zt(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new E,d=new te,f=new E,p=new E,b=new E;let g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(b.x,b.y,b.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(p)}for(let _=0;_<=t;_++){const M=n+_*h*i,v=Math.sin(M),x=Math.cos(M);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*v,u.y=e[y].y,u.z=e[y].x*x,a.push(u.x,u.y,u.z),d.x=_/t,d.y=y/(e.length-1),o.push(d.x,d.y);const A=l[3*y+0]*v,C=l[3*y+1],w=l[3*y+0]*x;c.push(A,C,w)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){const v=M+_*e.length,x=v,y=v+e.length,A=v+e.length+1,C=v+1;r.push(x,y,C),r.push(A,C,y)}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(o,2)),this.setAttribute("normal",new Qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eh(e.points,e.segments,e.phiStart,e.phiLength)}}class ta extends eh{constructor(e=1,t=1,n=4,i=8){const r=new fx;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new ta(e.radius,e.length,e.capSegments,e.radialSegments)}}class ps extends mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new E,h=new te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Et extends mt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const b=[],g=n/2;let m=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function _(){const v=new E,x=new E;let y=0;const A=(t-e)/n;for(let C=0;C<=r;C++){const w=[],S=C/r,L=S*(t-e)+e;for(let H=0;H<=i;H++){const z=H/i,W=z*l+o,Z=Math.sin(W),X=Math.cos(W);x.x=L*Z,x.y=-S*n+g,x.z=L*X,u.push(x.x,x.y,x.z),v.set(Z,A,X).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-S),w.push(p++)}b.push(w)}for(let C=0;C<i;C++)for(let w=0;w<r;w++){const S=b[w][C],L=b[w+1][C],H=b[w+1][C+1],z=b[w][C+1];(e>0||w!==0)&&(h.push(S,L,z),y+=3),(t>0||w!==r-1)&&(h.push(L,H,z),y+=3)}c.addGroup(m,y,0),m+=y}function M(v){const x=p,y=new te,A=new E;let C=0;const w=v===!0?e:t,S=v===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),p++;const L=p;for(let H=0;H<=i;H++){const W=H/i*l+o,Z=Math.cos(W),X=Math.sin(W);A.x=w*X,A.y=g*S,A.z=w*Z,u.push(A.x,A.y,A.z),d.push(0,S,0),y.x=Z*.5+.5,y.y=X*.5*S+.5,f.push(y.x,y.y),p++}for(let H=0;H<i;H++){const z=x+H,W=L+H;v===!0?h.push(W,W+1,z):h.push(W+1,W,z),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gn extends Et{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new gn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class th extends mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const M=new E,v=new E,x=new E;for(let y=0;y<t.length;y+=3)f(t[y+0],M),f(t[y+1],v),f(t[y+2],x),l(M,v,x,_)}function l(_,M,v,x){const y=x+1,A=[];for(let C=0;C<=y;C++){A[C]=[];const w=_.clone().lerp(v,C/y),S=M.clone().lerp(v,C/y),L=y-C;for(let H=0;H<=L;H++)H===0&&C===y?A[C][H]=w:A[C][H]=w.clone().lerp(S,H/L)}for(let C=0;C<y;C++)for(let w=0;w<2*(y-C)-1;w++){const S=Math.floor(w/2);w%2===0?(d(A[C][S+1]),d(A[C+1][S]),d(A[C][S])):(d(A[C][S+1]),d(A[C+1][S+1]),d(A[C+1][S]))}}function c(_){const M=new E;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const _=new E;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];const v=g(_)/2/Math.PI+.5,x=m(_)/Math.PI+.5;a.push(v,1-x)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){const M=a[_+0],v=a[_+2],x=a[_+4],y=Math.max(M,v,x),A=Math.min(M,v,x);y>.9&&A<.1&&(M<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),x<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){const v=_*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function p(){const _=new E,M=new E,v=new E,x=new E,y=new te,A=new te,C=new te;for(let w=0,S=0;w<r.length;w+=9,S+=6){_.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),y.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),x.copy(_).add(M).add(v).divideScalar(3);const L=g(x);b(y,S+0,_,L),b(A,S+2,M,L),b(C,S+4,v,L)}}function b(_,M,v,x){x<0&&_.x===1&&(a[M]=_.x-1),v.x===0&&v.z===0&&(a[M]=x/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new th(e.vertices,e.indices,e.radius,e.details)}}class Ki extends th{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ki(e.radius,e.detail)}}class nh extends mt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new E,p=new te;for(let b=0;b<=i;b++){for(let g=0;g<=n;g++){const m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let b=0;b<i;b++){const g=b*(n+1);for(let m=0;m<n;m++){const _=m+g,M=_,v=_+n+1,x=_+n+2,y=_+1;o.push(M,v,y),o.push(v,x,y)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Kt extends mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new E,d=new E,f=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){const _=[],M=m/n;let v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let x=0;x<=t;x++){const y=x/t;u.x=-e*Math.cos(i+y*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(i+y*r)*Math.sin(a+M*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),g.push(y+v,1-M),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){const M=h[m][_+1],v=h[m][_],x=h[m+1][_],y=h[m+1][_+1];(m!==0||a>0)&&f.push(M,v,y),(m!==n-1||l<Math.PI)&&f.push(v,x,y)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(b,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Un extends mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new E,u=new E,d=new E;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const b=p/i*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(b),u.y=(e+t*Math.cos(g))*Math.sin(b),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const b=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,_=(i+1)*f+p;a.push(b,g,_),a.push(g,m,_)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class px extends Nt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Te extends Nn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qn extends Te{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class jf extends Nn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function Oa(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function mx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function gx(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ju(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Xf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class ia{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class bx extends ia{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oh:r=e,o=2*t-n;break;case Bh:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:a=e,l=2*n-t;break;case Bh:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),b=p*p,g=b*p,m=-d*g+2*d*b-d*p,_=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*p+1,M=(-1-f)*g+(1.5+f)*b+.5*p,v=f*g-f*b;for(let x=0;x!==o;++x)r[x]=m*a[h+x]+_*a[c+x]+M*a[l+x]+v*a[u+x];return r}}class vx extends ia{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}}class _x extends ia{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ci{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oa(t,this.TimeBufferType),this.values=Oa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oa(e.times,Array),values:Oa(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _x(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case $r:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&mx(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ko,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const b=t[u+p];if(b!==t[d+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=$r;class pr extends ci{constructor(e,t,n){super(e,t,n)}}pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Kr;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;class qf extends ci{}qf.prototype.ValueTypeName="color";class ar extends ci{}ar.prototype.ValueTypeName="number";class xx extends ia{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Ji.slerpFlat(r,0,a,c-o,a,c,l);return r}}class or extends ci{InterpolantFactoryMethodLinear(e){return new xx(this.times,this.values,this.getValueSize(),e)}}or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;class mr extends ci{constructor(e,t,n){super(e,t,n)}}mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Kr;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;class cr extends ci{}cr.prototype.ValueTypeName="vector";class yx{constructor(e="",t=-1,n=[],i=cm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Yn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Sx(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ci.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=gx(l);l=Ju(l,1,h),c=Ju(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ar(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,b){if(f.length!==0){const g=[],m=[];Xf(f,g,m,p),g.length!==0&&b.push(new u(d,g,m))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let b=0;b<d[p].morphTargets.length;b++)f[d[p].morphTargets[b]]=-1;for(const b in f){const g=[],m=[];for(let _=0;_!==d[p].morphTargets.length;++_){const M=d[p];g.push(M.time),m.push(M.morphTarget===b?1:0)}i.push(new ar(".morphTargetInfluence["+b+"]",g,m))}l=f.length*a}else{const f=".bones["+t[u].name+"]";n(cr,f+".position",d,"pos",i),n(or,f+".quaternion",d,"rot",i),n(cr,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Mx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ar;case"vector":case"vector2":case"vector3":case"vector4":return cr;case"color":return qf;case"quaternion":return or;case"bool":case"boolean":return pr;case"string":return mr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Sx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Mx(s.type);if(s.times===void 0){const t=[],n=[];Xf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const qi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class wx{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const ih=new wx;class gr{constructor(e){this.manager=e!==void 0?e:ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}gr.DEFAULT_MATERIAL_NAME="__DEFAULT";const gi={};class Tx extends Error{constructor(e,t){super(e),this.response=t}}class Yf extends gr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=qi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:n,onError:i});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=gi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let b=0;const g=new ReadableStream({start(m){_();function _(){u.read().then(({done:M,value:v})=>{if(M)m.close();else{b+=v.byteLength;const x=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let y=0,A=h.length;y<A;y++){const C=h[y];C.onProgress&&C.onProgress(x)}m.enqueue(v),_()}},M=>{m.error(M)})}}});return new Response(g)}else throw new Tx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{qi.add(e,c);const h=gi[e];delete gi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=gi[e];if(h===void 0)throw this.manager.itemError(e),c;delete gi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Ex extends gr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=qi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=Qr("img");function l(){h(),qi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class wo extends gr{constructor(e){super(e)}load(e,t,n,i){const r=new Ft,a=new Ex(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class To extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ax extends To{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const bc=new Ue,Qu=new E,Zu=new E;class sh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xl,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qu),Zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zu),t.updateMatrixWorld(),bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Rx extends sh{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ir*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Cx extends To{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Rx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ed=new Ue,Ir=new E,vc=new E;class Px extends sh{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ir),vc.copy(n.position),vc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vc),n.updateMatrixWorld(),i.makeTranslation(-Ir.x,-Ir.y,-Ir.z),ed.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ed)}}class rh extends To{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Px}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Lx extends sh{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vl extends To{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Lx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Xr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Kf extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Ix extends gr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=qi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return qi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),qi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});qi.add(e,l),r.manager.itemStart(e)}}class Dx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=td(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=td();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function td(){return performance.now()}const ah="\\[\\]\\.:\\/",Nx=new RegExp("["+ah+"]","g"),oh="[^"+ah+"]",Ux="[^"+ah.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",oh),Fx=/(WCOD+)?/.source.replace("WCOD",Ux),Ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),zx=new RegExp("^"+kx+Fx+Ox+Bx+"$"),Hx=["material","materials","bones","map"];class Gx{constructor(e,t,n){const i=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ft{constructor(e,t,n){this.path=t,this.parsedPath=n||ft.parseTrackName(t),this.node=ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ft.Composite(e,t,n):new ft(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nx,"")}static parseTrackName(e){const t=zx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Hx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ft.Composite=Gx;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nl);const Eo="AIzaSyAFKN1P3t2L1288Isp_L_wiV9_7J2xyi9A",Vx="finlit-finquest",Ao=`https://firestore.googleapis.com/v1/projects/${Vx}/databases/(default)/documents`;async function Wx(s,e){return(await fetch(`${Ao}/btmDays/${s}/scores?key=${Eo}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:{name:{stringValue:e.name},score:{integerValue:String(e.score)},coins:{integerValue:String(e.coins)}}})})).ok}function jx(s){return s.replace(/[^\p{L}\p{N} ._-]/gu,"").trim().slice(0,16)}async function Xx(s,e){return(await fetch(`${Ao}/waitlist?key=${Eo}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:{contact:{stringValue:s},source:{stringValue:e}}})})).ok}function qx(s){const e=s.trim();if(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e))return e.toLowerCase().slice(0,120);const t=e.replace(/[^\d+]/g,"");return/^\+?\d{10,13}$/.test(t)?t:""}async function Yx(s,e,t){return(await fetch(`${Ao}/reflections?key=${Eo}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:{answer:{stringValue:s},level:{integerValue:String(e)},outcome:{stringValue:t}}})})).ok}const Kx=Date.UTC(2026,11,20);let Bs=null;async function $x(s){const e=[];let t="";do{const n=await fetch(`${Ao}/btmDays/${s}/scores?key=${Eo}&pageSize=300&mask.fieldPaths=name&mask.fieldPaths=score&mask.fieldPaths=coins${t?`&pageToken=${t}`:""}`);if(!n.ok)throw new Error(`leaderboard ${n.status}`);const i=await n.json();for(const r of i.documents??[])e.push({name:r.fields.name?.stringValue??"?",score:Number(r.fields.score?.integerValue??0),coins:Number(r.fields.coins?.integerValue??0),day:s});t=i.nextPageToken??""}while(t&&e.length<3e3);return e}function Ro(s,e=!1){if(!e&&Bs&&Bs.seed===s&&Date.now()-Bs.at<6e4)return Bs.p;const t=(async()=>{const n=[],i=Date.UTC(Math.floor(s/1e4),Math.floor(s/100)%100-1,s%100);for(let c=Kx;c<=i;c+=864e5){const h=new Date(c);n.push(h.getUTCFullYear()*1e4+(h.getUTCMonth()+1)*100+h.getUTCDate())}n.includes(s)||n.push(s);const a=(await Promise.all(n.map(c=>$x(c).catch(()=>[])))).flat(),o=(c,h)=>h.score-c.score,l=a.filter(c=>c.day===s).sort(o);return{today:l,allTime:[...a].sort(o),total:a.length,todayCount:l.length,players:new Set(a.map(c=>c.name.trim().toLowerCase())).size}})();return Bs={at:Date.now(),seed:s,p:t},t.catch(()=>Bs=null),t}const $f=s=>s.todayCount<3&&s.total>s.todayCount;function ch(s){return s.total?`🔥 ${s.players.toLocaleString("en-IN")} ${s.players===1?"saver":"savers"} on the board${s.todayCount?` · ${s.todayCount} today`:""}`:""}const nd="G-R4ZYZ6YJF0";function Jx(){if(window.gtag)return;window.dataLayer=window.dataLayer||[],window.gtag=function(){window.dataLayer.push(arguments)},window.gtag("js",new Date),window.gtag("config",nd,{allow_google_signals:!1,allow_ad_personalization_signals:!1});const s=document.createElement("script");s.async=!0,s.src=`https://www.googletagmanager.com/gtag/js?id=${nd}`,document.head.appendChild(s)}function si(s,e={}){window.gtag?.("event",s,e)}function Qx(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new mt;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=id(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);const p=id(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function id(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Ot(a,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const b=h.getComponent(d,p);o.setComponent(d+u,p,b)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Jf(s,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let a=0;const o=Object.keys(s.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let _=0,M=o.length;_<M;_++){const v=o[_],x=s.attributes[v];l[v]=new x.constructor(new x.array.constructor(x.count*x.itemSize),x.itemSize,x.normalized);const y=s.morphAttributes[v];y&&(c[v]||(c[v]=[]),y.forEach((A,C)=>{const w=new A.array.constructor(A.count*A.itemSize);c[v][C]=new A.constructor(w,A.itemSize,A.normalized)}))}const f=e*.5,p=Math.log10(1/e),b=Math.pow(10,p),g=f*b;for(let _=0;_<r;_++){const M=n?n.getX(_):_;let v="";for(let x=0,y=o.length;x<y;x++){const A=o[x],C=s.getAttribute(A),w=C.itemSize;for(let S=0;S<w;S++)v+=`${~~(C[u[S]](M)*b+g)},`}if(v in t)h.push(t[v]);else{for(let x=0,y=o.length;x<y;x++){const A=o[x],C=s.getAttribute(A),w=s.morphAttributes[A],S=C.itemSize,L=l[A],H=c[A];for(let z=0;z<S;z++){const W=u[z],Z=d[z];if(L[Z](a,C[W](M)),w)for(let X=0,ie=w.length;X<ie;X++)H[X][Z](a,w[X][W](M))}}t[v]=a,h.push(a),a++}}const m=s.clone();for(const _ in s.attributes){const M=l[_];if(m.setAttribute(_,new M.constructor(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),_ in c)for(let v=0;v<c[_].length;v++){const x=c[_][v];m.morphAttributes[_][v]=new x.constructor(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)}}return m.setIndex(h),m}function sd(s,e){if(e===lm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===fl||e===bf){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===fl)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Zx extends gr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new s1(t)}),this.register(function(t){return new r1(t)}),this.register(function(t){return new p1(t)}),this.register(function(t){return new m1(t)}),this.register(function(t){return new g1(t)}),this.register(function(t){return new o1(t)}),this.register(function(t){return new c1(t)}),this.register(function(t){return new l1(t)}),this.register(function(t){return new h1(t)}),this.register(function(t){return new i1(t)}),this.register(function(t){return new u1(t)}),this.register(function(t){return new a1(t)}),this.register(function(t){return new f1(t)}),this.register(function(t){return new d1(t)}),this.register(function(t){return new t1(t)}),this.register(function(t){return new b1(t)}),this.register(function(t){return new v1(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Xr.extractUrlBase(e);a=Xr.resolveURL(c,this.path)}else a=Xr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Yf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Qf){try{a[Ke.KHR_BINARY_GLTF]=new _1(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new I1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ke.KHR_MATERIALS_UNLIT:a[u]=new n1;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[u]=new x1(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[u]=new y1;break;case Ke.KHR_MESH_QUANTIZATION:a[u]=new M1;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function e1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class t1{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],hn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new vl(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new rh(h),c.distance=u;break;case"spot":c=new Cx(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class n1{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return lt}extendParams(e,t,n){const i=[];e.color=new le(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],hn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(i)}}class i1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class s1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new te(o,o)}return Promise.all(r)}}class r1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class a1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class o1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new le(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],hn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,At)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class c1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class l1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new le().setRGB(o[0],o[1],o[2],hn),Promise.all(r)}}class h1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class u1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new le().setRGB(o[0],o[1],o[2],hn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,At)),Promise.all(r)}}class d1{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class f1{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class p1{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class m1{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class g1{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class b1{constructor(e){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class v1{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Cn.TRIANGLES&&c.mode!==Cn.TRIANGLE_STRIP&&c.mode!==Cn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const b=new Ue,g=new E,m=new Ji,_=new E(1,1,1),M=new Q_(p.geometry,p.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,b.compose(g,m,_));for(const v in l)if(v==="_COLOR_0"){const x=l[v];M.instanceColor=new fs(x.array,x.itemSize,x.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);Tt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Qf="glTF",Dr=12,rd={JSON:1313821514,BIN:5130562};class _1{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Dr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Dr,r=new DataView(e,Dr);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===rd.JSON){const c=new Uint8Array(e,Dr+a,o);this.content=n.decode(c)}else if(l===rd.BIN){const c=Dr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class x1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=_l[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=_l[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Js[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const b=f.attributes[p],g=l[p];g!==void 0&&(b.normalized=g)}u(f)},o,c,hn,d)})})}}class y1{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class M1{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class Zf extends ia{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,b=p-c,g=-2*f+3*d,m=f-d,_=1-g,M=m-d+u;for(let v=0;v!==o;v++){const x=a[b+v+o],y=a[b+v+l]*h,A=a[p+v+o],C=a[p+v]*h;r[v]=_*x+M*y+g*A+m*C}return r}}const S1=new Ji;class w1 extends Zf{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return S1.fromArray(r).normalize().toArray(r),r}}const Cn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ad={9728:cn,9729:Mn,9984:of,9985:ja,9986:Fr,9987:Mi},od={33071:ji,33648:ao,10497:Vn},_c={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_l={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},T1={CUBICSPLINE:void 0,LINEAR:$r,STEP:Kr},xc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function E1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Te({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),s.DefaultMaterial}function rs(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function A1(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function R1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function C1(s){let e;const t=s.extensions&&s.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yc(t.attributes):e=s.indices+":"+yc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+yc(s.targets[n]);return e}function yc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function xl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function P1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const L1=new Ue;class I1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new e1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new wo(this.options.manager):this.textureLoader=new Ix(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return rs(r,o,i),xi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(Xr.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=_c[i.type],o=Js[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Ot(c,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=_c[i.type],c=Js[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let b,g;if(f&&f!==u){const m=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=t.cache.get(_);M||(b=new c(o,m*f,i.count*f/h),M=new kf(b,f/h),t.cache.add(_,M)),g=new Zr(M,l,d%f/h,p)}else o===null?b=new c(i.count*l):b=new c(o,d,i.count*l),g=new Ot(b,l,p);if(i.sparse!==void 0){const m=_c.SCALAR,_=Js[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,x=new _(a[1],M,i.sparse.count*m),y=new c(a[2],v,i.sparse.count*l);o!==null&&(g=new Ot(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,C=x.length;A<C;A++){const w=x[A];if(g.setX(w,y[A*l]),l>=2&&g.setY(w,y[A*l+1]),l>=3&&g.setZ(w,y[A*l+2]),l>=4&&g.setW(w,y[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=ad[d.magFilter]||Mn,h.minFilter=ad[d.minFilter]||Mi,h.wrapS=od[d.wrapS]||Vn,h.wrapT=od[d.wrapT]||Vn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==cn&&h.minFilter!==Mn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(b){const g=new Ft(b);g.needsUpdate=!0,d(g)}),t.load(Xr.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),xi(u,a),u.userData.mimeType=a.mimeType||P1(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new ea,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new $l,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Te}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){const u=i[Ke.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new le(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],hn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,At)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ht);const h=r.alphaMode||xc.OPAQUE;if(h===xc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===xc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==lt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new te(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==lt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==lt){const u=r.emissiveFactor;o.emissive=new le().setRGB(u[0],u[1],u[2],hn)}return r.emissiveTexture!==void 0&&a!==lt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,At)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),xi(u,r),t.associations.set(u,{materials:e}),r.extensions&&rs(i,u,r),u})}createUniqueName(e){const t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return cd(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=C1(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=cd(new mt,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?E1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const b=h[f],g=a[f];let m;const _=c[f];if(g.mode===Cn.TRIANGLES||g.mode===Cn.TRIANGLE_STRIP||g.mode===Cn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new K_(b,_):new I(b,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Cn.TRIANGLE_STRIP?m.geometry=sd(m.geometry,bf):g.mode===Cn.TRIANGLE_FAN&&(m.geometry=sd(m.geometry,fl));else if(g.mode===Cn.LINES)m=new Z_(b,_);else if(g.mode===Cn.LINE_STRIP)m=new So(b,_);else if(g.mode===Cn.LINE_LOOP)m=new ex(b,_);else if(g.mode===Cn.POINTS)m=new ho(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&R1(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),xi(m,r),g.extensions&&rs(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&rs(i,u[0],r),u[0];const d=new Ae;r.extensions&&rs(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(Jr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new yo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new Ue;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Kl(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],b=f.target,g=b.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],b=u[3],g=u[4],m=[];for(let _=0,M=d.length;_<M;_++){const v=d[_],x=f[_],y=p[_],A=b[_],C=g[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const w=n._createAnimationTracks(v,x,y,A,C);if(w)for(let S=0;S<w.length;S++)m.push(w[S])}return new yx(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,L1)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Of:c.length>1?h=new Ae:c.length===1?h=c[0]:h=new Tt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),xi(h,r),r.extensions&&rs(n,h,r),r.matrix!==void 0){const u=new Ue;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Ae;n.name&&(r.name=i.createUniqueName(n.name)),xi(r,n),n.extensions&&rs(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Nn||d instanceof Ft)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];Bi[r.path]===Bi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Bi[r.path]){case Bi.weights:c=ar;break;case Bi.rotation:c=or;break;case Bi.position:case Bi.scale:c=cr;break;default:switch(n.itemSize){case 1:c=ar;break;case 2:case 3:default:c=cr;break}break}const h=i.interpolation!==void 0?T1[i.interpolation]:$r,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new c(l[d]+"."+Bi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=xl(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof or?w1:Zf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function D1(s,e,t){const n=e.attributes,i=new Sn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),o.normalized){const h=xl(Js[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new E,l=new E;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const b=xl(Js[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new ai;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function cd(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=_l[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return $e.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),xi(s,e),D1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?A1(s,e.targets,t):s})}var N1=function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var _=new Uint8Array(m.length),M=0;M<m.length;++M){var v=m.charCodeAt(M);_[M]=v>96?v-97:v>64?v-39:v+4}for(var x=0,M=0;M<m.length;++M)_[x++]=_[M]<60?n[_[M]]:(_[M]-60)*64+_[++M];return _.buffer.slice(0,x)}function l(m,_,M,v,x,y){var A=r.exports.sbrk,C=M+3&-4,w=A(C*v),S=A(x.length),L=new Uint8Array(r.exports.memory.buffer);L.set(x,S);var H=m(w,M,v,S,x.length);if(H==0&&y&&y(w,C,v),_.set(L.subarray(w,w+M*v)),A(w-A(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(M){var v=M.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function p(m){for(var _="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+l.toString()+g.toString(),M=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(M),x=0;x<m;++x)u[x]=f(v);URL.revokeObjectURL(v)}function b(m,_,M,v,x){for(var y=u[0],A=1;A<u.length;++A)u[A].pending<y.pending&&(y=u[A]);return new Promise(function(C,w){var S=new Uint8Array(M),L=d++;y.pending+=m,y.requests[L]={resolve:C,reject:w},y.object.postMessage({id:L,count:m,size:_,source:S,mode:v,filter:x},[S.buffer])})}function g(m){a.then(function(){var _=m.data;try{var M=new Uint8Array(_.count*_.size);l(r.exports[_.mode],M,_.count,_.size,_.source,r.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:M},[M.buffer])}catch(v){self.postMessage({id:_.id,count:_.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,_,M,v,x){l(r.exports.meshopt_decodeVertexBuffer,m,_,M,v,r.exports[c[x]])},decodeIndexBuffer:function(m,_,M,v){l(r.exports.meshopt_decodeIndexBuffer,m,_,M,v)},decodeIndexSequence:function(m,_,M,v){l(r.exports.meshopt_decodeIndexSequence,m,_,M,v)},decodeGltfBuffer:function(m,_,M,v,x,y){l(r.exports[h[x]],m,_,M,v,r.exports[c[y]])},decodeGltfBufferAsync:function(m,_,M,v,x){return u.length>0?b(m,_,M,h[v],c[x]):a.then(function(){var y=new Uint8Array(m*_);return l(r.exports[h[v]],y,m,_,M,r.exports[c[x]]),y})}}}();const yl={taxi:1.65,car:1.6,auto:2.3,bus:3.6,bike:1.3,rider:2,dog:.95,lamp:5.6,signal:4.6,planter:1.3,planters:1,chai_cart:2.7,kiosk:3.4,bus_stop:3.2,tree_flower:6.5,tree_palm:8.5,tree_street:7.5,tree_compact:5.8,bank:13,casino:14,flyover_break:0,gate_bank:4.32,fee_casino:1.19,overpass:0,ropeway:0,gondola:3.8,xmas_tree:3.6,snowman:1.7,gifts:1,xmas_tree_big:6.5,rider_xmas:2.25,gate_fd:4.32,gate_mf:4.32,gate_bond:4.32,gate_equity:4.32,gate_reit:4.32,gate_fno:4.32,gate_aif:4.32},U1=new Set(["flyover_break","overpass","ropeway"]),Co=new Map;async function k1(){const s=new Zx().setMeshoptDecoder(N1),e=await fetch("models/manifest.json?v=my4git0l").then(t=>t.json()).catch(()=>({}));await Promise.all(Object.keys(yl).map(t=>new Promise(n=>s.load(`models/${t}.glb?v=my4git0l`,i=>{const r=new Sn().setFromObject(i.scene),a=r.getSize(new E);if(!U1.has(t)){const l=yl[t]/a.y;i.scene.scale.setScalar(l);const c=r.getCenter(new E);i.scene.position.set(-c.x*l,-r.min.y*l,-c.z*l)}const o=new Ae;o.add(i.scene),o.traverse(l=>{const c=l;if(c.isMesh){c.castShadow=!0,c.receiveShadow=!0;const h=c.material;if(h.name==="clay_palette"){const d=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),f={name:"clay_palette",map:h.map,vertexColors:!!c.geometry.getAttribute("color"),roughness:.62,envMapIntensity:.9};c.material=d?new Te(f):new Qn({...f,sheen:.8,sheenRoughness:.55,sheenColor:new le(16773602)});return}const u=c.material;u.name==="clay"&&u.map&&(u.emissive=new le(16777215),u.emissiveMap=u.map,u.emissiveIntensity=.35)}}),Co.set(t,{scene:o,yaw:e[t]?.yaw??0,fwd:e[t]?.fwd}),n()},void 0,()=>n()))))}const zs=s=>Co.has(s);function an(s,e=0){const t=Co.get(s);if(!t)return null;const n=new Ae,i=t.scene.clone(!0);return i.rotation.y=t.yaw+e,n.add(i),n}function F1(s){const e=Co.get(s);if(!e)return null;const t=new Ae,n=e.scene.clone(!0);return n.rotation.y=e.fwd??e.yaw+Math.PI,t.add(n),t}const O1=[0,1,4,5,7,8,11],ld=73.42,B1=[0,null,2,3,4,null,3,2,4,5,4,3,2,null,1,0,0,null,2,3,4,null,6,7,6,4,5,4,3,2,1,null],z1=[0,null,null,0,null,null,0,null,3,null,null,3,null,4,null,2],H1="D..tD.t.D..tD.tt";class G1{ctx=null;master;bus;duck;verb;verbSend;echo;echoSend;noise;sfxBus;buffers={};loading=!1;drone=null;step=0;nextAt=0;timer=0;intensity=0;playing=!1;ensure(){if(this.ctx)return;const e=navigator.audioSession;if(e)try{e.type="playback"}catch{}const t=window.AudioContext??window.webkitAudioContext,n=this.ctx=new t,i=n.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=3.5,i.attack.value=.004,i.release.value=.18,this.master=n.createGain(),this.master.gain.value=0,this.master.connect(i).connect(n.destination),this.sfxBus=n.createGain(),this.sfxBus.gain.value=.9,this.sfxBus.connect(i),this.bus=n.createGain(),this.duck=n.createGain(),this.bus.connect(this.duck).connect(this.master),this.verb=n.createConvolver();const r=Math.floor(n.sampleRate*1.8),a=n.createBuffer(2,r,n.sampleRate);for(let d=0;d<2;d++){const f=a.getChannelData(d);for(let p=0;p<r;p++)f[p]=(Math.random()*2-1)*Math.pow(1-p/r,3.2)}this.verb.buffer=a;const o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=5200,this.verbSend=n.createGain(),this.verbSend.gain.value=.32,this.verbSend.connect(this.verb).connect(o).connect(this.duck),this.echo=n.createDelay(1.5);const l=n.createGain();l.gain.value=.32;const c=n.createStereoPanner();c.pan.value=.45,this.echoSend=n.createGain(),this.echoSend.gain.value=.28,this.echoSend.connect(this.echo),this.echo.connect(l).connect(this.echo),this.echo.connect(c).connect(this.bus);const h=n.sampleRate;this.noise=n.createBuffer(1,h,n.sampleRate);const u=this.noise.getChannelData(0);for(let d=0;d<h;d++)u[d]=Math.random()*2-1}start(){this.ensure();const e=this.ctx;e.resume(),!this.playing&&(this.playing=!0,this.step=0,this.nextAt=e.currentTime+.08,this.master.gain.cancelScheduledValues(e.currentTime),this.master.gain.setTargetAtTime(.6,e.currentTime,.25),this.drone=this.startDrone(),this.timer=window.setInterval(()=>this.schedule(),25))}stop(){if(!this.ctx||!this.playing)return;this.playing=!1,clearInterval(this.timer),this.master.gain.setTargetAtTime(0,this.ctx.currentTime,.12);const e=this.drone;this.drone=null,window.setTimeout(()=>e?.stop(),800)}unlock(e){if(this.ensure(),this.ctx.resume(),!this.loading){this.loading=!0;for(const t of e)fetch(`${t}.mp3`).then(n=>n.arrayBuffer()).then(n=>this.ctx.decodeAudioData(n)).then(n=>this.buffers[t]=n).catch(()=>{})}}sfx(e,t=1){const n=this.buffers[e];if(!this.ctx||!n)return!1;this.ctx.state!=="running"&&this.ctx.resume();const i=this.ctx.createBufferSource();i.buffer=n;const r=this.ctx.createGain();return r.gain.value=t,i.connect(r).connect(this.sfxBus),i.start(),!0}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}whoosh(e){if(!this.ctx||!this.playing)return;const t=this.ctx,n=t.currentTime,i=.42,r=t.createBufferSource();r.buffer=this.noise;const a=t.createBiquadFilter();a.type="bandpass",a.Q.value=1.2,a.frequency.setValueAtTime(500,n),a.frequency.exponentialRampToValueAtTime(2600,n+i*.45),a.frequency.exponentialRampToValueAtTime(700,n+i);const o=t.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.4,n+i*.45),o.gain.exponentialRampToValueAtTime(1e-4,n+i);const l=t.createStereoPanner();l.pan.value=e,r.connect(a).connect(o).connect(l).connect(this.master),r.start(n),r.stop(n+i+.05)}rumble(e=1){if(!this.ctx||!this.playing)return;const t=this.ctx,n=t.currentTime,i=2.8,r=t.createBufferSource();r.buffer=this.noise,r.loop=!0;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(90,n),a.frequency.linearRampToValueAtTime(220,n+.5),a.frequency.exponentialRampToValueAtTime(60,n+i);const o=t.createGain(),l=.25+.55*Math.max(0,Math.min(1,e));o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(l,n+.35),o.gain.exponentialRampToValueAtTime(1e-4,n+i),r.connect(a).connect(o).connect(this.master),r.start(n),r.stop(n+i+.05)}sting(){if(!this.ctx||!this.playing)return;const e=this.ctx,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noise;const i=e.createBiquadFilter();i.type="bandpass",i.Q.value=1.4,i.frequency.setValueAtTime(500,t),i.frequency.exponentialRampToValueAtTime(7e3,t+.4);const r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.3,t+.3),r.gain.exponentialRampToValueAtTime(1e-4,t+.55),n.connect(i).connect(r),r.connect(this.master),r.connect(this.verbSend),n.start(t),n.stop(t+.6);for(const[a,o]of[[0,4],[.07,6],[.14,7]])this.pluck(t+a,this.freq(o,3),.35,.1)}schedule(){const e=this.ctx,n=60/(128+this.intensity*22)/4;for(;this.nextAt<e.currentTime+.12;)this.play(this.step,this.nextAt,n),this.nextAt+=n,this.step=(this.step+1)%128}play(e,t,n){const i=e%16,r=Math.floor(e/16),a=this.intensity,o=r%8===7;i%4===0&&!(o&&i===12)&&(this.kick(t),this.pump(t,n*3.2)),(i===4||i===12)&&this.clap(t),i%2===1?this.hat(t,.05+a*.03,i%4===3):a>.3&&this.hat(t,.025,!1);const l=H1[i];r>0&&l==="D"&&this.dagga(t),r>0&&l==="t"&&this.tilli(t,.16+a*.06);const c=z1[i];c!==null&&this.bass(t,this.freq(c,1),n*(i===15?1.5:2.6));const h=B1[e%32];h!==null&&(r>=4||a>.35)&&this.pluck(t,this.freq(h,3),n*2.2,.11,!0),a>.6&&i%2===0&&this.pluck(t,this.freq(i/2%7,4),n*1.2,.04),o&&i===0&&this.riser(t,n*16),o&&i>=8&&i%2===0&&this.tom(t,170+(i-8)*22)}freq(e,t){const n=(e%7+7)%7,i=t+Math.floor(e/7);return ld*Math.pow(2,(O1[n]+(i-1)*12)/12)}env(e,t,n,i,r=.004){const a=this.ctx.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(t,e+r),a.gain.exponentialRampToValueAtTime(1e-4,e+n),a.connect(i),a}pump(e,t){const n=this.duck.gain;n.cancelScheduledValues(e),n.setValueAtTime(.38,e),n.linearRampToValueAtTime(1,e+Math.min(t,.3))}startDrone(){const e=this.ctx,t=e.createGain();t.gain.setValueAtTime(1e-4,e.currentTime),t.gain.exponentialRampToValueAtTime(.07,e.currentTime+2.5);const n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=1400;const i=e.createOscillator();i.frequency.value=.09;const r=e.createGain();r.gain.value=500,i.connect(r).connect(n.frequency),t.connect(n),n.connect(this.bus),n.connect(this.verbSend);const a=[i];for(const[o,l,c]of[[1.5,4,"sawtooth"],[2,-5,"sawtooth"],[2,6,"triangle"],[1,0,"triangle"]]){const h=e.createOscillator();h.type=c,h.frequency.value=ld*2*o,h.detune.value=l,h.connect(t),a.push(h)}for(const o of a)o.start();return{stop:()=>{const o=e.currentTime;t.gain.setTargetAtTime(1e-4,o,.2);for(const l of a)l.stop(o+1)}}}kick(e){const t=this.ctx,n=t.createOscillator();n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(45,e+.11),n.connect(this.env(e,1,.32,this.master)),n.start(e),n.stop(e+.34);const i=t.createBufferSource();i.buffer=this.noise;const r=t.createBiquadFilter();r.type="highpass",r.frequency.value=3e3,i.connect(r).connect(this.env(e,.12,.012,this.master)),i.start(e),i.stop(e+.02)}clap(e){const t=this.ctx;for(const n of[0,.011,.022]){const i=t.createBufferSource();i.buffer=this.noise;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1500,r.Q.value=.9;const a=this.env(e+n,n===.022?.34:.2,n===.022?.18:.02,this.master);a.connect(this.verbSend),i.connect(r).connect(a),i.start(e+n),i.stop(e+n+.2)}}hat(e,t,n){const i=this.ctx,r=i.createBufferSource();r.buffer=this.noise;const a=i.createBiquadFilter();a.type="highpass",a.frequency.value=8e3;const o=i.createStereoPanner();o.pan.value=n?-.25:.2,r.connect(a).connect(o).connect(this.env(e,t,n?.14:.03,this.master)),r.start(e),r.stop(e+.16)}dagga(e){const n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(120,e),n.frequency.exponentialRampToValueAtTime(70,e+.09);const i=this.env(e,.42,.22,this.bus);n.connect(i),n.start(e),n.stop(e+.25)}tilli(e,t){const n=this.ctx,i=n.createBufferSource();i.buffer=this.noise;const r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=2400,r.Q.value=3;const a=n.createOscillator();a.frequency.setValueAtTime(620,e),a.frequency.exponentialRampToValueAtTime(420,e+.05);const o=this.env(e,t,.07,this.bus);o.connect(this.verbSend),i.connect(r).connect(o),a.connect(this.env(e,t*.6,.06,this.bus)),i.start(e),i.stop(e+.08),a.start(e),a.stop(e+.08)}tom(e,t){const i=this.ctx.createOscillator();i.frequency.setValueAtTime(t*1.6,e),i.frequency.exponentialRampToValueAtTime(t,e+.06);const r=this.env(e,.3,.2,this.bus);r.connect(this.verbSend),i.connect(r),i.start(e),i.stop(e+.22)}bass(e,t,n){const i=this.ctx,r=i.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(t*.97,e),r.frequency.exponentialRampToValueAtTime(t,e+.04);const a=i.createOscillator();a.type="sine",a.frequency.value=t/2;const o=i.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(380+this.intensity*1100,e),o.frequency.exponentialRampToValueAtTime(160,e+n),o.Q.value=5;const l=this.env(e,.26,n,this.bus,.01);r.connect(o).connect(l),a.connect(this.env(e,.32,n,this.bus,.01)),r.start(e),a.start(e),r.stop(e+n+.02),a.stop(e+n+.02)}pluck(e,t,n,i=.1,r=!1){const a=this.ctx,o=a.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(t*.982,e),o.frequency.exponentialRampToValueAtTime(t,e+.06);const l=a.createOscillator();l.type="square",l.frequency.value=t*2.004;const c=a.createGain();c.gain.value=.22;const h=a.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(t*4,e),h.frequency.exponentialRampToValueAtTime(t*2,e+n),h.Q.value=2.2;const u=this.env(e,i,n,this.bus);u.connect(this.verbSend),r&&u.connect(this.echoSend),l.connect(c).connect(h),o.connect(h).connect(u),this.echo.delayTime.setValueAtTime(60/(128+this.intensity*22)*.75,e),o.start(e),l.start(e),o.stop(e+n+.05),l.stop(e+n+.05)}riser(e,t){const n=this.ctx,i=n.createBufferSource();i.buffer=this.noise,i.loop=!0;const r=n.createBiquadFilter();r.type="bandpass",r.Q.value=1.8,r.frequency.setValueAtTime(300,e),r.frequency.exponentialRampToValueAtTime(6e3,e+t);const a=n.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.09,e+t*.95),a.gain.exponentialRampToValueAtTime(1e-4,e+t+.05),i.connect(r).connect(a),a.connect(this.master),a.connect(this.verbSend),i.start(e),i.stop(e+t+.1)}}const Nr=new E;function An(s,e,t,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Nr.copy(e),Nr[n]=0,Nr.normalize();const c=.5*a/(a+o),h=1-Nr.angleTo(s)/l;return Math.sign(Nr[t])===1?h*c:o/(a+o)+c+c*(1-h)}class on extends ze{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new E,l=new E,c=new E(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,p=new E,b=.5/i;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*b,l.y-=Math.sign(l.y)*b,l.z-=Math.sign(l.z)*b,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:p.set(1,0,0),d[m+0]=An(p,l,"z","y",r,n),d[m+1]=1-An(p,l,"y","z",r,t);break;case 1:p.set(-1,0,0),d[m+0]=1-An(p,l,"z","y",r,n),d[m+1]=1-An(p,l,"y","z",r,t);break;case 2:p.set(0,1,0),d[m+0]=1-An(p,l,"x","z",r,e),d[m+1]=An(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),d[m+0]=1-An(p,l,"x","z",r,e),d[m+1]=1-An(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),d[m+0]=1-An(p,l,"x","y",r,e),d[m+1]=1-An(p,l,"y","x",r,t);break;case 5:p.set(0,0,-1),d[m+0]=An(p,l,"x","y",r,e),d[m+1]=1-An(p,l,"y","x",r,t);break}}}const uo=[{name:"POCKET MONEY BAZAAR",emoji:"🪙",color:"#f6c94c",landmarks:["bank","etf","cafe","casino","crypto","busStop"]},{name:"FIRST JOB CITY",emoji:"💼",color:"#5fb8c2",landmarks:["mall","loans","atm","busStop","cafe","lottery"]},{name:"INVESTING DISTRICT",emoji:"📈",color:"#22b573",landmarks:["exchange","gold","bank","etf","sipTower","casino","crypto"]}],Mc={bank:{to:"etf",good:!0},casino:{to:"crypto",good:!1},mall:{to:"loans",good:!1}},zi=440;function V1(s,e,t){const n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"));const i=new Jl(n);return i.colorSpace=At,i.anisotropy=4,i}function Yt(s,e,t,n,i,r={}){const o=Math.round(1024*i/n),l=V1(1024,o,h=>{h.fillStyle=e;const u=o*.18;h.beginPath(),h.roundRect(4,4,1016,o-8,u),h.fill(),h.lineWidth=o*.05,h.strokeStyle="rgba(255,255,255,0.55)",h.stroke(),h.fillStyle=t,h.textAlign="center",h.textBaseline="middle",r.glow&&(h.shadowColor=r.glow,h.shadowBlur=o*.18);const d=Math.min(o*(r.sub?.5:.66),1024*1.6/Math.max(s.length,4));h.font=`400 ${d}px ${r.font??'Bungee, "Baloo 2", sans-serif'}`,h.fillText(s,1024/2,r.sub?o*.4:o/2+d*.04),r.sub&&(h.shadowBlur=0,h.font=`700 ${o*.2}px Inter, sans-serif`,h.fillText(r.sub,1024/2,o*.78))}),c=r.glow?new lt({map:l,transparent:!0}):new Te({map:l,roughness:.6,transparent:!0});return new I(new Ct(n,i),c)}const Xt=(s,e={})=>new Te({color:s,roughness:.92,metalness:0,...e}),fn=(s,e,t,n,i=.25)=>new I(new on(s,e,t,3,Math.min(i,s/2.2,e/2.2,t/2.2)),n),W1={bank:{url:"props/redbank.webp",aspect:973/856,height:17},casino:{url:"props/casino.webp",aspect:912/755,height:14},exchange:{url:"props/exchange.webp",aspect:1024/921,height:28},mall:{url:"props/mall.webp",aspect:1009/740,height:17},auto:{url:"props/auto.webp",aspect:801/697,height:2.6},bus:{url:"props/bus.webp",aspect:1305/760,height:3.8},bike2:{url:"props/bike2.webp",aspect:990/798,height:1.4},busStop:{url:"props/bus_stop.webp",aspect:1101/738,height:3.2},car:{url:"props/car.webp",aspect:987/668,height:1.7},rider:{url:"props/rider.webp",aspect:792/930,height:2.1},treeFlower:{url:"props/tree_flower.webp",aspect:999/894,height:6.5},planters:{url:"props/planters.webp",aspect:1474/532,height:1.1},kiosk:{url:"props/kiosk.webp",aspect:969/886,height:3.4},treePalm:{url:"props/tree_palm.webp",aspect:840/936,height:8.5},planter:{url:"props/planter.webp",aspect:948/798,height:1.4},postbox:{url:"props/postbox_set.webp",aspect:1893/459,height:1.5},lamp:{url:"props/lamp.webp",aspect:630/898,height:5.6},treeStreet:{url:"props/tree_street.webp",aspect:1038/942,height:7.5},taxi:{url:"props/taxi.webp",aspect:1161/692,height:1.8},signal:{url:"props/signal.webp",aspect:252/954,height:4.6},chaiCart:{url:"props/chai_cart.webp",aspect:1095/842,height:2.7},treeCompact:{url:"props/tree_compact.webp",aspect:852/904,height:5.8},dog:{url:"props/dog.webp",aspect:699/662,height:1}},j1=["treeFlower","treePalm","treeStreet","treeCompact","lamp","signal"],hd=new Map;function hs(s,e){const t=W1[s];let n=hd.get(t.url);n||(n=new wo().load(`${t.url}?v=my4git0l`),n.colorSpace=At,n.anisotropy=4,hd.set(t.url,n));const i=t.height*t.aspect,r=new Ct(i,t.height,1,8);r.translate(0,t.height/2,0);const a=new I(r,new lt({map:n,transparent:!0,alphaTest:.35,side:Ht}));return a.rotation.y=e<0?.55:-.55,a.userData.noShadow=!0,j1.includes(s)&&(a.userData.billboard=!0),a}function ud(s,e){const t=new Ae,n=-e,i=h=>n*(h/2+.03),r=n*Math.PI/2,a=(h,u,d,f)=>(h.position.set(u,d,f),t.add(h),h),o=h=>(h.rotation.y=r,h);let l,c=12;switch(s){case"casino":{a(an("casino",e<0?.5:-.5)??hs("casino",e),-n*3,0,0);const h=o(Yt("CASINO","#1a0b33","#ff6ad5",7,1.8,{glow:"#ff2bd6",sub:"WIN BIG!* (*you won’t)"}));a(h,n*4,15.2,0),l=u=>h.visible=Math.floor(u*4)%5!==0,c=18;break}case"lottery":{a(fn(2.6,2.6,3,Xt(14826556)),0,1.3,0),a(fn(3.2,.3,3.6,Xt(16173388)),0,2.75,0),a(o(Yt("LOTTERY","#f6c94c","#b8152c",3.2,1.1,{sub:"₹1 CRORE TODAY!!"})),i(2.6)*1.15,3.6,0),c=5;break}case"mall":{a(hs("mall",e),-n*3,0,0),a(o(Yt("MEGA SALE MALL","#e23c3c","#ffffff",9,1.5,{glow:"#ffffff",sub:"BUY NOW, PAY LATER"})),n*4,18,0),c=22;break}case"bank":{a(an("bank",e<0?.5:-.5)??hs("bank",e),-n*3,0,0),a(o(Yt("BANK","#154b53","#fff4dc",6,1.5,{sub:"SAFE · INSURED · INTEREST"})),n*4,18.2,0),c=20;break}case"atm":{a(fn(2.2,3,2.4,Xt(3108822)),0,1.5,0),a(o(Yt("ATM","#ffffff","#2f6fd6",2,.8)),i(2.2)*1.05,2.5,0),c=4;break}case"loans":{a(fn(6,6,8,Xt(7035727)),0,6/2,0),a(o(Yt("EASY LOANS 0%*","#ffe600","#b8152c",6.5,1.8,{sub:"*T&C: you pay 3x"})),i(6)*1.03,4.4,0),a(o(Yt("🦈","rgba(0,0,0,0)","#fff",1.8,1.8)),i(6)*1.04,1.8,2.2),c=8;break}case"exchange":{a(hs("exchange",e),-n*3,0,0),a(o(Yt("STOCK EXCHANGE","#0f2740","#ffffff",9,1.6,{sub:"OWN A SLICE OF REAL COMPANIES"})),n*4,6,0),c=18;break}case"etf":{a(fn(8,7,12,Xt(2274675)),0,7/2,0),a(fn(8+1.4,.35,12,Xt(16777215)),n*.6,3.2,0),a(o(Yt("INDEX FUND MART","#ffffff","#148a55",7.5,1.6,{sub:"THE WHOLE MARKET IN ONE BASKET 🧺"})),i(8)*1.03,5.4,0),c=12;break}case"gold":{a(fn(7,6,9,Xt(8003389)),0,6/2,0),a(o(Yt("GOLD & JEWELLERS","#f6c94c","#7a1f3d",7,1.4,{glow:"#fff3b0"})),i(7)*1.03,4.6,0);for(let f=0;f<3;f++)a(fn(1.2,.5,.7,Xt(16762941,{metalness:.3,roughness:.3,emissive:7031296}),.08),i(7)*1.15,.35+f*.5,-1+f*.3);c=9;break}case"sipTower":{a(fn(9,30,10,Xt(15984336)),0,30/2,0);for(let f=0;f<6;f++)a(o(new I(new Ct(1.1,3+f*f*.7),new lt({color:[2274675,3003583,2274675,1357990,2274675,1483594][f]}))),i(9)*1.02,2+(3+f*f*.7)/2,-3.5+f*1.4);a(o(Yt("SIP TOWER","#14b8a6","#ffffff",7,1.6,{sub:"A LITTLE EVERY MONTH"})),i(9)*1.02,24,0),c=10;break}case"crypto":{const h=new I(new Et(.25,.3,9,10),Xt(4475477));a(h,0,4.5,0);const u=o(Yt("CRYPTO 100X 🚀","#111827","#22d3ee",9,3.2,{glow:"#22d3ee",sub:"GUARANTEED*  *not guaranteed"}));a(u,n*.4,9.8,0),l=d=>u.visible=Math.floor(d*3)%4!==0,c=6;break}case"busStop":{a(fn(1.2,2.6,5,Xt(3108822,{transparent:!0,opacity:.85})),e*.3,1.3,0),a(fn(2.2,.15,5.6,Xt(16173388)),0,2.7,0),c=16;break}case"cafe":{a(fn(7,5,10,Xt(16237983)),0,5/2,0),a(o(Yt("DARSHINI CAFÉ","#0f5f4a","#fff4dc",7,1.3,{sub:"FILTER COFFEE ₹20"})),i(7)*1.03,4,0);for(let f=0;f<3;f++){const p=-3+f*3;a(new I(new Et(.55,.55,.08,14),Xt(10185279)),n*(7/2+1.6),1,p),a(new I(new Et(.07,.07,1,6),Xt(2829107)),n*(7/2+1.6),.5,p);for(const b of[-.8,.8])a(fn(.5,.5,.5,Xt(2040616),.08),n*(7/2+1.6),.3,p+b);a(new I(new Et(.1,.08,.2,8),Xt(16777215)),n*(7/2+1.6),1.13,p)}c=10;break}}return{group:t,length:c,animate:l}}function dd(s,e,t=s+1){const n=uo[s],i=new Ae;for(const a of[-1,1]){const o=fn(.7,8,.7,Xt(1395539),.15);o.position.set(a*(e+1)/2,4,0),i.add(o)}const r=Yt(`${n.emoji} ${n.name}`,"#154b53",n.color,e+1.6,1.9,{sub:`LEVEL ${t} · YOUR FINANCIAL JOURNEY`});return r.position.y=7.6,i.add(r),i}const X1=[{id:"city",label:"City",emoji:"🏙️"},{id:"forest",label:"Forest",emoji:"🌲"},{id:"desert",label:"Desert",emoji:"🏜️"}];function q1(){const s=t=>t==="city"||t==="forest"||t==="desert",e=typeof location<"u"?new URLSearchParams(location.search).get("world"):null;if(s(e))return e;try{const t=localStorage.getItem("btm-world");if(s(t))return t}catch{}return"city"}const Lt=q1();function Y1(s){try{localStorage.setItem("btm-world",s),sessionStorage.setItem("btm-skip-story","1")}catch{}const e=new URL(location.href);e.searchParams.delete("world"),location.href=e.toString()}const K1={city:{skyTop:"#5b3f8c",skyMid:"#f08a7e",skyLow:"#ffd39a",fog:16168079,fogNear:55,fogFar:190,hemiSky:16773342,hemiGround:9071218,hemi:1.6,sun:16761994,sunI:2.6,fill:16767426,ground:11125884,deep:[.56,.47,.62],warm:[1.06,1,.9],cool:[.95,.9,1.07],haze:0,exposure:1.08,cloud:"rgba(255,236,222,0.95)"},forest:{skyTop:"#2f6f86",skyMid:"#9fd1b8",skyLow:"#ffe1a0",fog:10274729,fogNear:30,fogFar:150,hemiSky:15333340,hemiGround:4086330,hemi:1.45,sun:16765066,sunI:2.9,fill:14086352,ground:6262602,deep:[.33,.5,.46],warm:[1.05,1.02,.88],cool:[.9,1,1.02],haze:0,exposure:1.04,cloud:"rgba(240,250,235,0.9)"},desert:{skyTop:"#2c5e9e",skyMid:"#c9d9e0",skyLow:"#ffd9a6",fog:15518616,fogNear:45,fogFar:210,hemiSky:16774108,hemiGround:11827786,hemi:1.55,sun:16763274,sunI:3.1,fill:16769216,ground:14857338,deep:[.62,.38,.26],warm:[1.07,1,.88],cool:[.97,.93,1.02],haze:.6,exposure:1.06,cloud:"rgba(255,244,228,0.75)"}},Dt=K1[Lt],Ml={city:null,forest:[{name:"SEEDLING TRAIL",emoji:"🌱",color:"#a7f3d0"},{name:"TALLWOOD GROVE",emoji:"🌲",color:"#f6c94c"},{name:"CANOPY HEIGHTS",emoji:"🍃",color:"#9fe0ff"}],desert:[{name:"DRY DUNES",emoji:"🏜️",color:"#f6c94c"},{name:"MIRAGE FLATS",emoji:"🌵",color:"#ffb48a"},{name:"WORM SEA",emoji:"🪱",color:"#ffd9a6"}]},ep={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class br{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $1=new yo(-1,1,1,-1,0,1);class J1 extends mt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}}const Q1=new J1;class lh{constructor(e){this._mesh=new I(Q1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Qa extends br{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rr.clone(e.uniforms),this.material=new Nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new lh(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class fd extends br{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Z1 extends br{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ey{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new te);this._width=n.width,this._height=n.height,t=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ii}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Qa(ep),this.copyPass.material.blending=Ti,this.clock=new Dx}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}fd!==void 0&&(a instanceof fd?n=!0:a instanceof Z1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ty={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ny extends br{constructor(){super();const e=ty;this.uniforms=rr.clone(e.uniforms),this.material=new px({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new lh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ef?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===rf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class iy extends br{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new le}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const sy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class lr extends br{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new te(e.x,e.y):new te(256,256),this.clearColor=new le(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(r,a,{type:ii}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Dn(r,a,{type:ii});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Dn(r,a,{type:ii});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=sy;this.highPassUniforms=rr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new te(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=ep;this.copyUniforms=rr.clone(h.uniforms),this.blendMaterial=new Nt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ei,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new le,this.oldClearAlpha=1,this.basic=new lt,this.fsQuad=new lh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new te(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=lr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=lr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Nt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new te(.5,.5)},direction:{value:new te(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}lr.BlurDirectionX=new te(1,0);lr.BlurDirectionY=new te(0,1);function Ut(s){s.updateMatrixWorld(!0);const e=new Ue().copy(s.matrixWorld).invert(),t=new Map;s.traverse(r=>{const a=r;if(!a.isMesh||a.userData.keep||Array.isArray(a.material)||a.isSkinnedMesh||a.isInstancedMesh||!a.visible||a.geometry.morphAttributes&&Object.keys(a.geometry.morphAttributes).length)return;const o=Object.keys(a.geometry.attributes).filter(h=>["position","normal","uv","color"].includes(h)).sort().join(","),l=`${a.material.uuid}|${o}`,c=t.get(l)??{mat:a.material,meshes:[]};c.meshes.push(a),t.set(l,c)});const n=new Ue;for(const{mat:r,meshes:a}of t.values()){if(a.length<2)continue;const o=a.map(h=>{const u=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();for(const d of Object.keys(u.attributes))["position","normal","uv","color"].includes(d)||u.deleteAttribute(d);return u.clearGroups(),u.applyMatrix4(n.multiplyMatrices(e,h.matrixWorld)),u}),l=Qx(o,!1);for(const h of o)h.dispose();if(!l)continue;const c=new I(l,r);c.castShadow=a.some(h=>h.castShadow),c.receiveShadow=!0,c.renderOrder=a[0].renderOrder;for(const h of a)h.removeFromParent();s.add(c)}const i=[];s.traverse(r=>{r!==s&&r.type==="Group"&&r.children.length===0&&i.push(r)});for(const r of i)r.removeFromParent();return s}class ry extends Uf{constructor(){super();const e=new ze;e.deleteAttribute("uv");const t=new Te({side:Qt}),n=new Te,i=new rh(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new I(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new I(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new I(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new I(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new I(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new I(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new I(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new I(e,Hs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new I(e,Hs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const p=new I(e,Hs(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);const b=new I(e,Hs(43));b.position.set(-.462,8.89,14.52),b.scale.set(4.38,5.441,.088),this.add(b);const g=new I(e,Hs(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const m=new I(e,Hs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Hs(s){const e=new lt;return e.color.setScalar(s),e}class Po extends I{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new nn;const n=this,i=t.color!==void 0?new le(t.color):new le(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||Po.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Hi,u=new E,d=new E,f=new E,p=new Ue,b=new E(0,0,-1),g=new st,m=new E,_=new E,M=new st,v=new Ue,x=this.camera,y=new Dn(r,a,{samples:c,type:ii}),A=new Nt({name:l.name!==void 0?l.name:"unspecified",uniforms:rr.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=y.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=v,this.material=A,this.onBeforeRender=function(C,w,S){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(d,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(d),p.extractRotation(S.matrixWorld),b.set(0,0,-1),b.applyMatrix4(p),b.add(f),_.subVectors(d,b),_.reflect(u).negate(),_.add(d),x.position.copy(m),x.up.set(0,1,0),x.up.applyMatrix4(p),x.up.reflect(u),x.lookAt(_),x.far=S.far,x.updateMatrixWorld(),x.projectionMatrix.copy(S.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(x.projectionMatrix),v.multiply(x.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(x.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const L=x.projectionMatrix;M.x=(Math.sign(g.x)+L.elements[8])/L.elements[0],M.y=(Math.sign(g.y)+L.elements[9])/L.elements[5],M.z=-1,M.w=(1+L.elements[10])/L.elements[14],g.multiplyScalar(2/g.dot(M)),L.elements[2]=g.x,L.elements[6]=g.y,L.elements[10]=g.z+1-o,L.elements[14]=g.w,n.visible=!1;const H=C.getRenderTarget(),z=C.xr.enabled,W=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(y),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(w,x),C.xr.enabled=z,C.shadowMap.autoUpdate=W,C.setRenderTarget(H);const Z=S.viewport;Z!==void 0&&C.state.viewport(Z),n.visible=!0},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),n.material.dispose()}}}Po.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const O=(s,e)=>s+Math.random()*(e-s),De=s=>s[Math.random()*s.length|0],xt=Math.PI*2,pd=new Map;function F(s,e=.85,t){const n=`${s}|${e}|${t?.emissive??""}|${t?.intensity??""}`;let i=pd.get(n);return i||(i=new Te({color:s,roughness:e}),i.name="clay_palette",t&&(i.emissive.setHex(t.emissive),i.emissiveIntensity=t.intensity??1),pd.set(n,i)),i}const ay={};function tp(s){const e=ay[s]??=[];if(e.length<4){const t=e.length*1.7+.3,n=Jf(new Ki(1,s).deleteAttribute("normal").deleteAttribute("uv")),i=n.attributes.position;for(let r=0;r<i.count;r++){const a=i.getX(r),o=i.getY(r),l=i.getZ(r),c=1+.09*Math.sin(a*4.1+t)*Math.cos(l*3.3-t)+.06*Math.sin(o*5.7+t*2);i.setXYZ(r,a*c,o*c,l*c)}return n.computeVertexNormals(),e.push(n),n}return De(e)}function ae(s,e,t=2,n=1){const i=new I(tp(t),e);return i.scale.set(s,s*n,s),i.rotation.y=O(0,xt),i}function _t(s,e,t,n,i=.12){return new I(new on(s,e,t,2,Math.min(i,s/2.2,e/2.2,t/2.2)),n)}function $t(s,e,t,n,i=10){return new I(new Et(s,e,t,i),n)}function at(s,e,t,n,i,r=8){const a=new E().subVectors(e,s),o=new I(new Et(n,t,a.length(),r),i);return o.position.copy(s).addScaledVector(a,.5),o.quaternion.setFromUnitVectors(new E(0,1,0),a.normalize()),o}function ri(s,e){const t=new Et(s*.62,s,e,14,8),n=t.attributes.position;for(let i=0;i<n.count;i++){const r=n.getX(i),a=n.getY(i),o=n.getZ(i),l=Math.atan2(o,r)+a*.05,c=1+.07*Math.sin(l*7)+.04*Math.sin(l*13+a);n.setXYZ(i,r*c,a,o*c)}return t.computeVertexNormals(),t}function Lo(s,e,t,n,i,r=""){const o=Math.round(1024*i/n),l=document.createElement("canvas");l.width=1024,l.height=o;const c=l.getContext("2d");c.fillStyle=e,c.beginPath(),c.roundRect(4,4,1016,o-8,o*.2),c.fill(),c.strokeStyle="rgba(0,0,0,0.18)",c.lineWidth=3;for(let d=o*.33;d<o;d+=o*.33)c.beginPath(),c.moveTo(12,d),c.lineTo(1012,d),c.stroke();c.fillStyle=t,c.textAlign="center",c.textBaseline="middle",c.font=`800 ${Math.round(o*(r?.42:.56))}px "Baloo 2", sans-serif`,c.fillText(s,1024/2,o*(r?.4:.52),984),r&&(c.font=`400 ${Math.round(o*.17)}px Bungee, sans-serif`,c.fillText(r,1024/2,o*.78,984));const h=new Jl(l);h.colorSpace=At,h.anisotropy=4;const u=new I(new Ct(n,i),new Te({map:h,roughness:.8}));return u.userData.keep=!0,u}const hh=[7031346,6045744,8017464,5192236],ms=[3107642,4030271,5215046,2776645,4164178],oy=[14256683,12867374,14725690],hr=[6262586,7775818,5144378],ur=[15251065,14460266,15778954,14921072],Kn=[13003581,14256722,12081715,14721130],uh=15721160;function cy(s,e,t){if(s==="forest"){e.fillStyle="#8a6a4a",e.fillRect(0,0,512,512);for(let a=0;a<7e3;a++)e.fillStyle=Math.random()<.5?"rgba(60,40,25,0.14)":"rgba(190,160,120,0.12)",e.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*3,1+Math.random()*3);for(let a=0;a<160;a++)e.fillStyle=De(["#c98b3a","#a35a2a","#6f8f3a","#d8a64a","#7a4a2a"]),e.save(),e.translate(Math.random()*512,Math.random()*512),e.rotate(Math.random()*xt),e.beginPath(),e.ellipse(0,0,5+Math.random()*4,2.5+Math.random()*2,0,0,xt),e.fill(),e.restore();const r=512/t;e.fillStyle="rgba(70,45,25,0.12)";for(let a=-1;a<=1;a++)e.fillRect(512/2+a*r-26,0,52,512);e.fillStyle="rgba(235,225,200,0.85)";for(const a of[512/2-r/2,512/2+r/2])for(let o=0;o<512;o+=128)for(let l=0;l<6;l++)e.beginPath(),e.ellipse(a+(Math.random()-.5)*6,o+24+l*12,5,4,0,0,xt),e.fill();return}e.fillStyle="#e3b77f",e.fillRect(0,0,512,512);for(let r=0;r<512;r+=8){e.strokeStyle=r%16?"rgba(255,236,200,0.35)":"rgba(170,110,60,0.16)",e.lineWidth=3,e.beginPath();for(let a=0;a<=512;a+=16)e.lineTo(a,r+Math.sin(a*.04+r*.3)*3);e.stroke()}for(let r=0;r<5e3;r++)e.fillStyle=Math.random()<.5?"rgba(160,100,55,0.12)":"rgba(255,240,210,0.14)",e.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2,1+Math.random()*2);const i=512/t;e.fillStyle="rgba(120,70,40,0.55)";for(const r of[512/2-i/2,512/2+i/2])for(let a=0;a<512;a+=128)for(let o=0;o<6;o++)e.beginPath(),e.ellipse(r+(Math.random()-.5)*6,a+24+o*12,4.5,3.5,Math.random(),0,xt),e.fill()}function ly(s,e){if(s==="forest"){e.fillStyle="#5f7f3e",e.fillRect(0,0,128,128);for(let n=0;n<60;n++)e.fillStyle=De(["rgba(40,70,30,0.35)","rgba(140,170,80,0.3)","rgba(110,80,50,0.3)"]),e.beginPath(),e.arc(Math.random()*128,Math.random()*128,2+Math.random()*7,0,xt),e.fill();return}e.fillStyle="#d6a466",e.fillRect(0,0,128,128),e.strokeStyle="rgba(130,80,40,0.45)",e.lineWidth=1.5;for(let n=0;n<14;n++){let i=Math.random()*128,r=Math.random()*128;e.beginPath(),e.moveTo(i,r);for(let a=0;a<4;a++)i+=(Math.random()-.5)*40,r+=(Math.random()-.5)*40,e.lineTo(i,r);e.stroke()}}function hy(s,e){if(e.fillStyle=s==="forest"?"#8f9a86":"#c98a55",e.fillRect(0,0,64,128),e.fillStyle=s==="forest"?"#6f7d64":"#a9693c",e.fillRect(0,60,64,6),e.fillRect(0,124,64,4),s==="forest"){e.fillStyle="rgba(95,143,58,0.7)";for(let t=0;t<10;t++)e.beginPath(),e.arc(Math.random()*64,Math.random()*128,3+Math.random()*6,0,xt),e.fill()}}function uy(s,e){if(s==="forest"){for(const[r,a,o]of[["rgba(70,110,120,0.45)",120,70],["rgba(40,80,70,0.6)",170,50]]){e.fillStyle=r,e.beginPath(),e.moveTo(0,256);for(let l=0;l<=2048;l+=8){const c=a-Math.sin(l*.004)*o*.5-Math.sin(l*.011+1)*o*.3,h=l/8%3===0?-O(6,22):0;e.lineTo(l,c+h)}e.lineTo(2048,256),e.fill()}return}e.fillStyle="rgba(190,120,90,0.45)";let i=0;for(;i<2048;){const r=O(80,220),a=O(40,110);Math.random()<.35&&e.fillRect(i,256-a,r,a),i+=r+O(60,260)}e.fillStyle="rgba(220,150,100,0.5)",e.beginPath(),e.moveTo(0,256);for(let r=0;r<=2048;r+=8)e.lineTo(r,200-Math.sin(r*.006)*26-Math.sin(r*.017+2)*12);e.lineTo(2048,256),e.fill()}function md(s,e,t=!1){const n=new Ae,i=t?O(14,22):O(16,25),r=t?O(.8,1.3):O(1,1.7),a=F(De(hh),.95),o=new I(ri(r,i),a);o.position.y=i/2,n.add(o);for(let h=0;h<5;h++){const u=h/5*xt+O(-.3,.3),d=ae(r*.85,a,2);d.scale.set(r*1.5,r*.9,r*.55),d.rotation.set(0,-u,0),d.position.set(Math.cos(u)*r*.95,.35,Math.sin(u)*r*.95),n.add(d)}const l=Math.random()<.12,c=()=>F(l&&Math.random()<.7?De(oy):De(ms),.9);for(let h=0;h<(t?5:7);h++){const u=ae(O(3,5.2),c(),t?1:2,.78);u.position.set(O(-3,3),i+O(-2.5,1.2),O(-3,3)),n.add(u)}for(let h=0;h<2;h++){const u=O(0,xt),d=i*O(.55,.78),f=O(4,6.5),p=new E(Math.cos(u)*f,d+O(1,2.5),Math.sin(u)*f);n.add(at(new E(0,d,0),p,r*.35,r*.18,a));const b=ae(O(2.2,3.2),c(),t?1:2,.75);b.position.copy(p).add(new E(0,.8,0)),n.add(b)}if(!t&&Math.random()<.55){const h=O(8.5,11),u=O(7,11),d=new E(-s*u*.5,h+1.2,O(-1,1)),f=new E(-s*u,h+.4,O(-1.5,1.5));n.add(at(new E(0,h-1.5,0),d,r*.42,r*.28,a)),n.add(at(d,f,r*.28,r*.14,a));for(const b of[.5,.8,1]){const g=ae(O(1.8,2.8),c(),2,.6);g.position.lerpVectors(new E(0,h,0),f,b).add(new E(0,.9,0)),n.add(g)}const p=F(4880954,.9);for(let b=0;b<4;b++){const g=new E().lerpVectors(d,f,O(0,1)),m=O(2,4.5);n.add(at(g,g.clone().add(new E(O(-.2,.2),-m,0)),.06,.04,p,5));const _=ae(.22,F(De([7319114,15972040]),.9),1);_.position.copy(g).y-=m,n.add(_)}}for(let h=0;h<3;h++){const u=ae(O(.5,.9),F(De(hr),.95),1,.5);u.position.set(O(-r,r)*1.6,.1,O(-r,r)*1.6),n.add(u)}return n.position.x=t?s*(e/2+27.5+r+O(0,8)):s*(e/2+5+r+O(.5,6)),n.userData.side=s,Ut(n)}function gd(s,e,t){const n=new Ae;if(t){for(let a=0;a<9;a++){const o=O(.9,1.8),l=$t(.015,.045,o,F(De([7311162,9083466,5929524]),.9),5);if(l.position.set(O(-.5,.5),o/2,O(-1,1)),l.rotation.z=O(-.15,.15),n.add(l),Math.random()<.4){const c=$t(.06,.06,.28,F(7031346,.9),6);c.position.set(l.position.x,o,l.position.z),n.add(c)}}const r=ae(O(.5,.9),F(De([9411206,8358518]),.9),2,.55);return r.position.set(O(-.3,.3),0,O(-1,1)),n.add(r),n.position.set(s*(e/2+4.6),.25,0),Ut(n)}const i=De(["fern","fern","mushrooms","stump","rock","lantern"]);if(i==="fern"){const r=F(De([4164165,5216842,5940818]),.9);for(let a=0;a<9;a++){const o=a/9*xt,l=ae(.5,r,1);l.scale.set(.18,.08,.95),l.position.set(Math.cos(o)*.55,.35,Math.sin(o)*.55),l.rotation.set(.5*Math.sin(o),-o+Math.PI/2,.5*Math.cos(o)),n.add(l)}}else if(i==="mushrooms")for(let r=0;r<5;r++){const a=O(.2,.55),o=O(.16,.34),l=$t(o*.35,o*.45,a,F(16050904,.8),8),c=O(-.6,.6),h=O(-.6,.6);l.position.set(c,a/2,h),n.add(l);const u=new I(new Kt(o,14,8,0,xt,0,Math.PI/2),F(De([14238778,15231546,13213786]),.6));u.position.set(c,a,h),n.add(u);for(let d=0;d<3;d++){const f=ae(o*.18,F(16774364,.7),1,.5),p=O(0,xt);f.position.set(c+Math.cos(p)*o*.55,a+o*.75,h+Math.sin(p)*o*.55),n.add(f)}}else if(i==="stump"){const r=O(.45,.75),a=new I(ri(r,.9),F(De(hh),.95));a.position.y=.45,n.add(a);const o=$t(r*.6,r*.6,.04,F(14202250,.8),14);o.position.y=.91,n.add(o);const l=ae(.3,F(De(hr),.95),1,.5);l.position.set(r*.4,.9,0),n.add(l)}else if(i==="rock"){const r=ae(O(.6,1.1),F(De([9411206,10130568,8358518]),.9),2,.6);n.add(r);const a=ae(.45,F(De(hr),.95),1,.4);a.position.y=.5,n.add(a)}else{const r=$t(.07,.09,2.4,F(6045744,.9),7);r.position.y=1.2,n.add(r);const a=_t(.6,.08,.08,F(6045744,.9));a.position.set(-s*.25,2.35,0),n.add(a);const o=ae(.18,F(16766346,.4,{emissive:16757322,intensity:1.6}),2,1.25);o.position.set(-s*.5,2.1,0),n.add(o)}return n.position.set(s*(e/2+O(1.3,3.4)),.25,0),Ut(n)}function Sc(s,e){const t=new Ae;if(Math.random()<.6){const n=F(11565642,.85),i=F(15852232,.85),r=F(3811872,.7),a=ae(.55,n,2);a.scale.set(.42,.45,.8),a.position.y=1.05,t.add(a);const l=Math.random()<.5?new E(0,.55,-1.05):new E(0,1.75,-.75);t.add(at(new E(0,1.2,-.5),l,.14,.11,n));const c=ae(.2,n,2);c.scale.set(.17,.18,.28),c.position.copy(l).add(new E(0,.05,-.15)),t.add(c);const h=ae(.05,r,1);h.position.copy(c.position).add(new E(0,0,-.26)),t.add(h);for(const d of[-1,1]){const f=ae(.12,n,1);if(f.scale.set(.05,.13,.08),f.position.copy(c.position).add(new E(d*.15,.17,.05)),t.add(f),Math.random()<.5){const p=c.position.clone().add(new E(d*.07,.15,.05)),b=p.clone().add(new E(d*.2,.42,.05));t.add(at(p,b,.03,.02,i,5)),t.add(at(b.clone().lerp(p,.4),b.clone().add(new E(d*.1,.05,-.12)),.02,.015,i,5))}}for(const[d,f]of[[-.18,-.5],[.18,-.5],[-.18,.5],[.18,.5]])t.add(at(new E(d,.9,f),new E(d,0,f),.06,.04,n,6));const u=ae(.1,i,1);u.position.set(0,1.2,.8),t.add(u);for(let d=0;d<4;d++){const f=ae(.07,i,1,.4);f.position.set(O(-.25,.25),1.42,O(-.4,.5)),t.add(f)}t.rotation.y=s<0?O(.3,1.2):O(-1.2,-.3)}else{const n=F(De([13218970,10127994,15261908]),.9),i=ae(.3,n,2);i.scale.set(.24,.24,.32),i.position.y=.25,t.add(i);const r=ae(.15,n,2);r.position.set(0,.45,-.22),t.add(r);for(const o of[-1,1]){const l=ae(.1,n,1);l.scale.set(.04,.2,.06),l.position.set(o*.06,.68,-.18),l.rotation.z=o*.2,t.add(l)}const a=ae(.07,F(16777215,.9),1);a.position.set(0,.3,.3),t.add(a),t.rotation.y=O(-1,1)}return t.position.set(s*(e/2+O(2.4,3.8)),.25,0),Ut(t)}function dy(s){const e=new Ae,t=F(De(hh),.95),n=new E(-13.399999999999999,7.4,0),i=new E(0,9.4,O(-1,1)),r=new E(s/2+6,8.2,0);e.add(at(n,i,.7,.45,t)),e.add(at(i,r,.45,.22,t));for(let o=0;o<6;o++){const l=o<3?new E().lerpVectors(n,i,(o+1)/3):new E().lerpVectors(i,r,(o-2)/3),c=ae(O(1.6,2.6),F(De(ms),.9),2,.6);c.position.copy(l).add(new E(0,.9,0)),e.add(c)}const a=F(4880954,.9);for(let o=0;o<7;o++){const l=new E().lerpVectors(n,r,O(.15,.95));l.y=8.6;const c=O(1.4,3.4);e.add(at(l,l.clone().add(new E(0,-c,0)),.05,.035,a,5));const h=ae(.2,F(De([15972040,16769162,16777215]),.8),1);h.position.copy(l).y-=c,e.add(h)}return Ut(e)}function bd(s){const e=new Ae,t=s/2+6.5,n=F(6045744,.95);for(const o of[-1,1]){const l=new I(ri(1.3,16),n);l.position.set(o*t,8,0),e.add(l);const c=$t(2.2,2.2,.3,F(9068608,.9),16);c.position.set(o*t,7.6,0),e.add(c);for(let h=0;h<4;h++){const u=ae(O(3,4.5),F(De(ms),.9),2,.75);u.position.set(o*t+O(-2,2),17+O(-1,1.5),O(-2,2)),e.add(u)}}const i=F(11041354,.9),r=F(13218698,.9),a=22;for(let o=0;o<=a;o++){const l=-t+2+(t-2)*2*o/a,c=1.1*(1-(l/(t-2))**2),h=_t(.34,.08,1.6,i,.03);h.position.set(l,7.75-c,0),e.add(h)}for(const o of[-.8,.8])for(let l=0;l<a;l++){const c=-t+2+(t-2)*2*l/a,h=-t+2+(t-2)*2*(l+1)/a,u=8.75-1.1*(1-(c/(t-2))**2),d=8.75-1.1*(1-(h/(t-2))**2);e.add(at(new E(c,u,o),new E(h,d,o),.04,.04,r,4))}return{obj:Ut(e),len:6,side:3}}function vd(s){const e=new Ae,t=s/2+5,n=F(9411206,.9);for(const r of[-1,1]){const a=ae(3.2,n,2,1.6);a.position.set(r*t,2.6,0),e.add(a);const o=ae(1.4,F(De(hr),.95),1,.5);o.position.set(r*t,7.4,0),e.add(o)}const i=new I(ri(1.25,t*2+6),F(7031346,.95));i.rotation.z=Math.PI/2,i.rotation.y=.12,i.position.y=8.6,e.add(i);for(let r=0;r<6;r++){const a=ae(O(.5,.9),F(De(hr),.95),1,.5);if(a.position.set(O(-t,t),9.7,O(-.6,.6)),e.add(a),r%2){const o=new I(new Kt(.4,10,6,0,xt,0,Math.PI/2),F(15254666,.7));o.scale.y=.35,o.position.set(O(-t,t),8,1.2),e.add(o)}}return{obj:Ut(e),len:6,side:3}}function _d(s,e){const t=new Ae,n=e/2+2.4,i=new Et(n,n,8.05,30,1,!0);i.rotateX(Math.PI/2);const r=new I(i,F(7031346,.95)),a=new I(i,new Te({color:12159578,roughness:.95,side:Qt}));a.userData.keep=!0;for(const l of[r,a])l.position.y=n*.55;t.add(r,a);const o=F(10482384,.5,{emissive:4184232,intensity:1.3});for(const l of[-1,1])for(const c of[-2.5,.5,3]){const h=ae(.22,o,1,.7);h.position.set(l*(n-.4),O(.7,2.2),c+O(-.5,.5)),t.add(h)}for(let l=0;l<3;l++){const c=ae(O(.8,1.4),F(De(hr),.95),1,.5);c.position.set(O(-n*.6,n*.6),n*1.5,O(-3,3)),t.add(c)}if(s){const l=s==="in"?4:-4,c=new I(new Un(n,.55,10,36),F(13146986,.9));if(c.position.set(0,n*.55,l),t.add(c),s==="in"){const h=Lo("🌲 HOLLOW LOG","#5c4030","#ffe08a",6,1.2);h.position.set(0,n*1.45,l+.7),t.add(h)}}return Ut(t)}function fy(s){const e=new Ae,t=F(7031346,.95);for(const[i,r]of[[0,9],[-11,-20]]){const a=new I(ri(s/2+.6,Math.abs(r-i)),t);a.rotation.x=Math.PI/2,a.position.set(0,-4.999999999999999*1.13,(i+r)/2),e.add(a);for(let o=0;o<7;o++){const l=new I(new gn(O(.3,.7),O(1,2.4),5),F(13146986,.9)),c=O(0,Math.PI);l.position.set(Math.cos(c)*(s/2),-Math.sin(c)*O(.5,3),i+(i===0?-.6:.6)),l.rotation.x=i===0?-Math.PI/2:Math.PI/2,e.add(l)}}for(const i of[-1,1]){const r=new I(ri(2.2,46),t);r.position.set(i*(s/2+5),-8,-5.5),e.add(r);for(let a=0;a<3;a++){const o=ae(O(4,6),F(De(ms),.9),2,.7);o.position.set(i*(s/2+5+O(-2,2)),14+O(0,3),-5.5+O(-3,3)),e.add(o)}}for(let i=0;i<14;i++){const r=ae(O(3,5),F(De(ms),.9),1,.7);r.position.set(O(-17,17),-20+O(-2,1),O(-13,2)),e.add(r)}const n=new I(new Ct(6,40),new lt({color:9429224}));return n.rotation.x=-Math.PI/2,n.rotation.z=.5,n.position.set(2,-23,-5),n.userData.keep=!0,n.userData.noShadow=!0,e.add(n),Ut(e)}function py(s,e){const t=Math.random(),n=new Ae;if(t<.5){const i=O(7,14);for(let a=0;a<3;a++){const o=ae(i*O(.6,1),F(De(ur),.95),2,O(.28,.42));o.position.set(s*O(0,i*.6),0,O(-4,4)),n.add(o)}const r=ae(i*.5,F(15978392,.95),2,.55);r.position.set(s*i*.3,i*.2,0),n.add(r),n.position.x=s*(e/2+7+i*.7+O(0,6))}else if(t<.75){let i=0,r=O(6,10);const a=O(5,9);for(let o=0;o<O(3,6);o++){const l=O(1.8,3.6),c=_t(r,l,a,F(Kn[o%Kn.length],.95),.6);c.position.set(O(-.4,.4),i+l/2,O(-.4,.4)),n.add(c),i+=l*.96,r*=O(.86,.98)}for(let o=0;o<5;o++){const l=ae(O(.6,1.4),F(De(Kn),.95),1,.6);l.position.set(O(-r*.7,r*.7),.2,O(-a*.7,a*.7)),n.add(l)}n.position.x=s*(e/2+9+r/2+O(0,10))}else if(t<.87){const i=F(uh,.8);for(let a=0;a<6;a++){const o=new I(new Un(O(3,4.2)*(1-a*.06),.28,8,20,Math.PI),i);o.rotation.y=Math.PI/2,o.position.set(0,0,-6+a*2.2),n.add(o)}for(let a=0;a<9;a++){const o=ae(.55,i,1);o.position.set(0,3.9-a*.05,-7+a*1.6),n.add(o)}const r=ae(5,F(De(ur),.95),2,.25);r.position.set(1,-.3,0),n.add(r),n.rotation.y=O(-.3,.3),n.position.x=s*(e/2+10+O(0,8))}else{const i=[F(11039807,.9),F(9067058,.9),F(12749391,.9)];for(let o=0;o<7;o++){const l=O(.8,1.3),c=_t(l,l,l,De(i),.08);c.position.set(O(-2,2),l/2+(o>4?1:0),O(-2,2)),c.rotation.y=O(-.4,.4),n.add(c)}for(let o=0;o<3;o++){const l=$t(.42,.42,1.1,F(De([5926778,9067058]),.8),12);l.position.set(O(-2.5,2.5),.55,O(-2.5,2.5)),n.add(l)}const r=_t(6,.1,5,F(De([13193018,3112842,15257760]),.9),.04);r.position.set(0,3.2,0),r.rotation.z=s*.12,n.add(r);for(const[o,l]of[[-2.8,-2.3],[2.8,-2.3],[-2.8,2.3],[2.8,2.3]]){const c=$t(.07,.07,3.2,F(6045744,.9),6);c.position.set(o,1.6,l),n.add(c)}const a=ae(.22,F(16766346,.4,{emissive:16752704,intensity:1.8}),2,1.2);a.position.set(0,2.7,0),n.add(a),n.position.x=s*(e/2+8+O(0,5))}return n.userData.side=s,Ut(n)}function xd(s,e){const t=new Ae,n=De(["rocks","shrub","cactus","cactus","skull","crate","flag"]);if(n==="rocks")for(let i=0;i<4;i++){const r=ae(O(.25,.7),F(De(Kn),.95),2,.6);r.position.set(O(-.8,.8),0,O(-.8,.8)),t.add(r)}else if(n==="shrub"){const i=F(De([10127962,9075274,11049578]),.95);for(let r=0;r<5;r++){const a=ae(O(.25,.45),i,1,.8);a.position.set(O(-.4,.4),.3,O(-.4,.4)),t.add(a)}}else if(n==="cactus"){const i=F(De([6261322,7314002,5208642]),.75),r=O(1.6,2.8),a=new I(new ta(.28,r,6,12),i);a.position.y=r/2+.2,t.add(a);for(const o of[-1,1]){if(Math.random()<.3)continue;const l=O(r*.35,r*.65);t.add(at(new E(0,l,0),new E(o*.6,l,0),.17,.17,i,10));const c=new I(new ta(.17,.7,4,10),i);c.position.set(o*.6,l+.4,0),t.add(c)}if(Math.random()<.5){const o=ae(.14,F(De([16027569,16765286]),.7),1);o.position.y=r+.5,t.add(o)}}else if(n==="skull"){const i=F(uh,.8),r=ae(.45,i,2,.8);r.scale.set(.45,.36,.6),r.position.y=.3,t.add(r);for(const a of[-1,1]){const o=ae(.1,F(3811872,.9),1);o.position.set(a*.16,.4,-.45),t.add(o),t.add(at(new E(a*.3,.45,-.1),new E(a*.9,.9,-.3),.08,.03,i,6))}}else if(n==="crate"){const i=_t(1.1,1.1,1.1,F(11039807,.9),.08);i.position.y=.35,i.rotation.set(.2,O(0,1),.15),t.add(i);const r=ae(.9,F(De(ur),.95),1,.35);t.add(r)}else{const i=$t(.05,.06,3,F(6045744,.9),6);i.position.y=1.5,t.add(i);const r=_t(.9,.5,.04,F(De([13193018,3112842,16173388]),.9),.02);r.position.set(-s*.48,2.7,0),t.add(r)}return t.position.set(s*(e/2+O(1.4,3.6)),.25,0),Ut(t)}function wc(s,e){const t=new Ae,n=De(["fox","fox","scorpion","beetle","lizard"]);if(n==="fox"){const i=F(15253642,.85),r=F(16773596,.85),a=F(3811872,.7),o=ae(.4,i,2);o.scale.set(.24,.24,.42),o.position.y=.45,t.add(o);const l=ae(.2,i,2);l.position.set(0,.72,-.4),t.add(l);const c=ae(.1,r,1);c.scale.set(.08,.07,.14),c.position.set(0,.66,-.6),t.add(c);const h=ae(.04,a,1);h.position.set(0,.68,-.73),t.add(h);for(const d of[-1,1]){const f=new I(new gn(.14,.5,8),i);f.position.set(d*.15,1.05,-.36),f.rotation.z=-d*.35,t.add(f)}for(const[d,f]of[[-.1,-.25],[.1,-.25],[-.1,.25],[.1,.25]])t.add(at(new E(d,.4,f),new E(d,0,f),.045,.035,i,6));const u=ae(.2,i,1);u.scale.set(.12,.12,.32),u.position.set(0,.5,.6),u.rotation.x=-.5,t.add(u),t.rotation.y=O(-1.2,1.2)}else if(n==="scorpion"){const i=F(8014378,.5);for(let o=0;o<4;o++){const l=ae(.22-o*.02,i,1,.55);l.position.set(0,.18,-.15+o*.22),t.add(l)}let r=new E(0,.2,.55);for(let o=0;o<5;o++){const l=o/5*Math.PI*.9,c=new E(0,.2+Math.sin(l)*.7,.55+Math.sin(l*.5)*.3-(o>3?.2:0));t.add(at(r,c,.07,.06,i,6)),r=c}const a=new I(new gn(.06,.25,6),F(3811872,.4));a.position.copy(r).add(new E(0,-.1,-.12)),a.rotation.x=Math.PI*.8,t.add(a);for(const o of[-1,1]){t.add(at(new E(o*.15,.2,-.2),new E(o*.35,.2,-.55),.05,.04,i,6));const l=ae(.12,i,1,.6);l.scale.set(.1,.07,.16),l.position.set(o*.38,.2,-.65),t.add(l);for(let c=0;c<3;c++)t.add(at(new E(o*.15,.18,-.05+c*.22),new E(o*.42,0,.05+c*.22),.025,.02,i,5))}t.rotation.y=O(0,xt)}else if(n==="beetle"){const i=new I(new Kt(.45,18,12,0,xt,0,Math.PI/2),F(2051930,.3));i.scale.set(.8,.7,1),i.position.y=.15,t.add(i);const r=ae(.16,F(1714734,.4),1);r.position.set(0,.2,-.45),t.add(r);for(const a of[-1,1])for(let o=0;o<3;o++)t.add(at(new E(a*.25,.15,-.2+o*.2),new E(a*.55,0,-.25+o*.25),.03,.02,F(1714734,.5),5));t.rotation.y=O(0,xt)}else{const i=F(13213786,.7),r=ae(.3,i,2);r.scale.set(.15,.1,.4),r.position.y=.12,t.add(r);const a=ae(.12,i,1);a.scale.set(.1,.07,.14),a.position.set(0,.16,-.48),t.add(a),t.add(at(new E(0,.1,.35),new E(.15,.05,1),.06,.015,i,6));for(const[o,l]of[[-1,-.2],[1,-.2],[-1,.2],[1,.2]])t.add(at(new E(o*.1,.1,l),new E(o*.25,0,l-.05),.03,.02,i,5));t.rotation.y=O(0,xt)}return t.position.set(s*(e/2+O(1.6,3.6)),.25,0),Ut(t)}function my(s){const e=new Ae,t=s+8,n=F(6045744,.9);for(const a of[-1,1]){const o=$t(.09,.11,7.4,n,7);o.position.set(a*t/2,3.7,0),e.add(o)}const i=[13193018,3112842,16173388,15257760,9067162],r=14;for(let a=0;a<r;a++){const o=-t/2+(a+.5)*(t/r),l=.9*(1-(2*o/t)**2),c=_t(.5,.75,.03,F(i[a%i.length],.9),.02);c.position.set(o,6.8-l,0),c.rotation.z=O(-.15,.15),e.add(c)}return Ut(e)}function yd(s){const e=new Ae,t=s/2+4.5;for(const r of[-1,1]){let a=0;for(let o=0;o<4;o++){const l=O(2,3),c=_t(O(4,5.5),l,O(4,5.5),F(Kn[o%Kn.length],.95),.6);c.position.set(r*t+O(-.4,.4),a+l/2,O(-.3,.3)),e.add(c),a+=l*.95}}const n=new I(new Un(t,1.6,10,30,Math.PI),F(14256722,.95));n.scale.set(1,.45,1.4),n.position.y=9,e.add(n);const i=ae(2.4,F(13003581,.95),2,.5);return i.position.set(0,9+t*.45,0),e.add(i),{obj:Ut(e),len:6,side:3}}function Md(s){const e=new Ae,t=F(uh,.8),n=s/2+3.5;for(let i=0;i<5;i++){const r=new I(new Un(n,.45,10,28,Math.PI),t);r.scale.y=1.15,r.position.set(0,0,-4+i*2),r.rotation.z=O(-.05,.05),e.add(r)}for(let i=0;i<7;i++){const r=ae(.8,t,1);r.position.set(0,n*1.15+.3,-5+i*1.6),e.add(r)}for(const i of[-1,1]){const r=ae(3,F(De(ur),.95),2,.35);r.position.set(i*n,0,0),e.add(r)}return{obj:Ut(e),len:6,side:3}}function Sd(s,e){const t=new Ae,n=e/2+1.3;for(const l of[-1,1]){let c=0;for(let u=0;u<3;u++){const f=_t(2.4,2.2,8.05,F(Kn[(u+(l>0?1:0))%Kn.length],.95),.5);f.position.set(l*(n+1.1+O(-.15,.15)),c+2.2/2,0),t.add(f),c+=2.2}const h=ae(9,F(De(ur),.95),2,.6);h.scale.z=4.2,h.position.set(l*(n+9),1,0),t.add(h)}const i=_t(n*2+5,1.6,8.05,F(13003581,.95),.6);i.position.y=7.2,t.add(i);const r=ae(n+4,F(De(ur),.95),2,.35);r.scale.z=4.2,r.position.y=8,t.add(r);const a=new I(new Et(.6,1.6,6.6,12,1,!0),new lt({color:16767392,transparent:!0,opacity:.16,depthWrite:!1,blending:Ei,side:Ht}));a.position.set(O(-1.5,1.5),3.6,O(-2,2)),a.rotation.z=.25,a.userData.keep=!0,a.userData.noShadow=!0,t.add(a);const o=ae(.2,F(16766346,.4,{emissive:16752704,intensity:1.6}),1,1.2);if(o.position.set(-5.6,2.6,0),t.add(o),s){const l=s==="in"?4:-4,c=_t(n*2+6,2,1.6,F(12081715,.95),.6);if(c.position.set(0,7.6,l),t.add(c),s==="in"){const h=Lo("🏜️ SANDSTONE CAVE","#8a3f22","#ffe08a",7,1.2);h.position.set(0,7.6,l+.85),t.add(h)}}return Ut(t)}function gy(s){const e=new Ae;for(const[c,h]of[[0,-1],[-11,1]])for(let u=0;u<7;u++){const f=_t(34,3.2,2,F(Kn[u%Kn.length],.95),.5);f.position.set(O(-.3,.3),-3.2/2-u*3.2,c-h*1+h*O(0,.5)*(u%2)),e.add(f)}for(let c=0;c<10;c++){const h=ae(O(1.5,3),F(De(Kn),.95),1,.7);h.position.set(O(-16,16),-22,O(-10,-1)),e.add(h)}const t=ae(16,F(14262368,.95),2,.15);t.position.set(0,-23,-5.5),e.add(t),Ut(e);const n=new Ae;n.position.set(0,-19,-5.5);const i=new I(new Un(4.6,1.3,12,36),F(13208154,.8));i.rotation.x=Math.PI/2,n.add(i);const r=new I(new ps(4.2,32),new lt({color:2756362}));r.rotation.x=-Math.PI/2,r.position.y=-.4,r.userData.noShadow=!0,n.add(r);const a=F(16773590,.5);for(let c=0;c<2;c++)for(let h=0;h<18;h++){const u=h/18*xt+c*.17,d=new I(new gn(.28,1.3-c*.3,6),a),f=4-c*1.1;d.position.set(Math.cos(u)*f,.3,Math.sin(u)*f),d.rotation.set(0,0,0),d.lookAt(0,-1,0),d.rotateX(Math.PI/2),n.add(d)}const o=new I(new ps(2.2,24),new lt({color:16742970,transparent:!0,opacity:.7,blending:Ei,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=-.3,o.userData.noShadow=!0,n.add(o),e.add(n),{obj:e,animate:c=>{n.rotation.y=c*.35,n.position.y=-19+Math.sin(c*1.3)*.4,o.material.opacity=.55+Math.sin(c*3)*.25}}}function by(s,e){const t=new Ae,n=s==="forest"?{taxi:"boar",car:"log",rider:"boar",auto:"stag",bus:"wagon"}[e]??"log":{taxi:"tumbleweed",car:"tortoise",rider:"tumbleweed",auto:"beetle",bus:"caravan"}[e]??"tumbleweed";if(n==="log"){const c=new Ae;c.name="roll";const h=new I(ri(.45,2.3),F(8017464,.95));h.rotation.z=Math.PI/2,c.add(h);for(const u of[-1,1]){const d=$t(.36,.36,.02,F(14202250,.8),14);d.rotation.z=Math.PI/2,d.position.x=u*1.16,c.add(d)}return c.position.y=.45,t.add(c),{obj:t,anim:u=>c.rotation.x=-u*5}}if(n==="boar"){const c=F(5914414,.9),h=ae(.5,c,2);h.scale.set(.42,.45,.75),h.position.y=.7,t.add(h);const u=ae(.3,c,2);u.scale.set(.26,.28,.36),u.position.set(0,.68,-.75),t.add(u);const d=$t(.11,.13,.15,F(13208186,.8),10);d.rotation.x=Math.PI/2,d.position.set(0,.6,-1.1),t.add(d);for(const b of[-1,1]){const g=new I(new gn(.035,.22,6),F(16774364,.5));g.position.set(b*.12,.58,-1.05),g.rotation.x=-.6,t.add(g)}const f=ae(.3,F(3811872,.9),1);f.scale.set(.12,.2,.6),f.position.set(0,1.08,-.1),t.add(f);const p=[];for(const[b,g]of[[-.2,-.4],[.2,-.4],[-.2,.4],[.2,.4]]){const m=at(new E(b,.5,g),new E(b,0,g),.07,.05,c,6);p.push(m),t.add(m)}return{obj:t,anim:b=>{t.position.y=Math.abs(Math.sin(b*9))*.08,p.forEach((g,m)=>g.rotation.x=Math.sin(b*12+m*1.6)*.35)}}}if(n==="stag"){const c=F(10119744,.85),h=F(15852232,.85),u=ae(.7,c,2);u.scale.set(.5,.55,.95),u.position.y=1.35,t.add(u),t.add(at(new E(0,1.6,-.7),new E(0,2.3,-1),.18,.14,c));const d=ae(.25,c,2);d.scale.set(.2,.22,.34),d.position.set(0,2.4,-1.2),t.add(d);for(const b of[-1,1]){const g=new E(b*.1,2.6,-1.1),m=g.clone().add(new E(b*.45,.9,.15));t.add(at(g,m,.05,.03,h,5));for(const _ of[.4,.7]){const M=g.clone().lerp(m,_);t.add(at(M,M.clone().add(new E(b*.05,.35,-.2)),.03,.02,h,5))}}const f=[];for(const[b,g]of[[-.22,-.6],[.22,-.6],[-.22,.6],[.22,.6]]){const m=at(new E(b,1.1,g),new E(b,0,g),.08,.05,c,6);f.push(m),t.add(m)}const p=ae(.12,h,1);return p.position.set(0,1.55,.95),t.add(p),{obj:t,anim:b=>{t.position.y=Math.abs(Math.sin(b*7))*.12,f.forEach((g,m)=>g.rotation.x=Math.sin(b*7+m*1.6)*.3)}}}if(n==="wagon"){const c=F(9067058,.9),h=_t(1.8,.5,4.2,c,.1);h.position.y=1,t.add(h);const u=new Et(1,1,3.6,18,1,!0,-Math.PI/2,Math.PI);u.rotateX(-Math.PI/2);const d=new I(u,new Te({color:15852232,roughness:.9,side:Ht}));d.position.set(0,1.25,0),d.userData.keep=!0,t.add(d);const f=[];for(const[g,m]of[[-.95,-1.4],[.95,-1.4],[-.95,1.4],[.95,1.4]]){const _=new I(new Un(.5,.08,6,16),F(6045744,.9));_.rotation.y=Math.PI/2,_.position.set(g,.55,m),f.push(_),t.add(_)}const p=ae(.6,F(15260872,.85),2);p.scale.set(.5,.55,.9),p.position.set(0,1.1,-3.1),t.add(p);const b=ae(.3,F(15260872,.85),2);b.position.set(0,1.25,-4.05),t.add(b);for(const g of[-1,1])t.add(at(new E(g*.15,1.45,-4.05),new E(g*.45,1.7,-4),.05,.02,F(16774364,.6),5));for(const[g,m]of[[-.25,-2.6],[.25,-2.6],[-.25,-3.6],[.25,-3.6]])t.add(at(new E(g,.8,m),new E(g,0,m),.08,.06,F(15260872,.85),6));return{obj:t,anim:g=>f.forEach(m=>m.rotation.x=-g*3)}}if(n==="tumbleweed"){const c=new Ae;c.name="roll";const h=ae(.5,F(9071168,.95),1);c.add(h);const u=new I(new Ki(.7,1),new lt({color:7031338,wireframe:!0}));u.userData.keep=!0,c.add(u);const d=u.clone();return d.rotation.set(.5,.7,.2),d.scale.setScalar(.85),c.add(d),t.add(c),{obj:t,anim:f=>{c.rotation.x=-f*6,c.position.y=.7+Math.abs(Math.sin(f*4))*.45}}}if(n==="tortoise"){const c=new I(new Kt(.75,18,10,0,xt,0,Math.PI/2),F(9075274,.7));c.scale.set(1,.75,1.2),c.position.y=.2,t.add(c);for(let d=0;d<6;d++){const f=ae(.22,F(7298874,.7),1,.35),p=d/6*xt;f.position.set(Math.cos(p)*.4,.62,Math.sin(p)*.5),t.add(f)}const h=F(12099696,.8),u=ae(.2,h,2);u.position.set(0,.35,-1),t.add(u);for(const[d,f]of[[-.5,-.6],[.5,-.6],[-.5,.6],[.5,.6]]){const p=ae(.16,h,1);p.position.set(d,.12,f),t.add(p)}return{obj:t,anim:d=>t.rotation.z=Math.sin(d*5)*.04}}if(n==="beetle"){const c=F(2051930,.28),h=new I(new Kt(1.2,24,14,0,xt,0,Math.PI/2),c);h.scale.set(.95,1.5,1.35),h.position.y=.5,t.add(h);const u=_t(.05,.05,3.1,F(995126,.4));u.position.y=2.28,t.add(u);const d=ae(.5,F(1389114,.4),2);d.position.set(0,.8,-1.7),t.add(d),t.add(at(new E(0,1.1,-1.9),new E(0,2,-2.5),.15,.05,F(1389114,.4),8));const f=[];for(const p of[-1,1])for(let b=0;b<3;b++){const g=at(new E(p*.9,.7,-.8+b*.8),new E(p*1.5,0,-.9+b*.9),.08,.05,F(1389114,.4),6);f.push(g),t.add(g)}return{obj:t,anim:p=>f.forEach((b,g)=>b.rotation.x=Math.sin(p*10+g)*.18)}}const i=F(11039807,.9),r=_t(2,.6,5.2,i,.1);r.position.y=1.1,t.add(r);const a=F(De([13193018,3112842,15257760]),.9),o=_t(2.3,.12,5.4,a,.05);o.position.y=3,t.add(o);for(const[c,h]of[[-.95,-2.4],[.95,-2.4],[-.95,2.4],[.95,2.4]]){const u=$t(.06,.06,1.7,F(6045744,.9),6);u.position.set(c,2.15,h),t.add(u)}for(let c=0;c<4;c++){const h=_t(.8,.8,.8,De([F(9067058,.9),F(12749391,.9)]),.06);h.position.set(O(-.4,.4),1.8,-1.8+c*1.2),t.add(h)}const l=[];for(const[c,h]of[[-1.1,-1.7],[1.1,-1.7],[-1.1,1.7],[1.1,1.7]]){const u=new I(new Un(.6,.1,6,16),F(6045744,.9));u.rotation.y=Math.PI/2,u.position.set(c,.65,h),l.push(u),t.add(u)}return{obj:t,anim:c=>l.forEach(h=>h.rotation.x=-c*3)}}function wd(s,e,t,n){const i=new Ae;for(const a of[-1,1]){const o=a*(e+1.4)/2;if(s==="forest"){const l=new I(ri(.55,9),F(6045744,.95));l.position.set(o,4.5,0),i.add(l);const c=ae(1.6,F(De(ms),.9),2,.8);c.position.set(o,9.4,0),i.add(c);const h=ae(.22,F(16766346,.4,{emissive:16757322,intensity:1.6}),2,1.2);h.position.set(o-a*.6,6.3,.3),i.add(h)}else{const l=_t(1.2,8.4,1.2,F(14256722,.95),.3);l.position.set(o,4.2,0),i.add(l);const c=new I(new gn(.9,1.4,4),F(13003581,.95));c.position.set(o,9.1,0),c.rotation.y=Math.PI/4,i.add(c)}}Ut(i);const r=Lo(`${t.emoji} ${t.name}`,s==="forest"?"#5c4030":"#8a3f22",t.color,e+1.6,1.9,`LEVEL ${n} · YOUR FINANCIAL JOURNEY`);return r.position.y=7.4,i.add(r),i}const Td=["bank","etf","casino","crypto","mall","loans"],vy={forest:{bank:["🏦 ACORN BANK","SAFE SAVINGS"],etf:["📈 INDEX GROVE","A BIT OF EVERY TREE"],casino:["🎰 LUCKY TOADSTOOL","WIN BIG!* (*YOU WON’T)"],crypto:["🪙 MOON COIN","TO THE MOON?!"],mall:["🛍️ 70% OFF","BUY NOW, PAY LATER"],loans:["💳 EASY LOANS","0% NOW · 36% LATER"]},desert:{bank:["🏦 OASIS BANK","SAFE SAVINGS"],etf:["📈 INDEX OASIS","A BIT OF EVERY PALM"],casino:["🎰 MIRAGE CASINO","WIN BIG!* (*YOU WON’T)"],crypto:["🪙 DUNE COIN","TO THE MOON?!"],mall:["🛍️ 70% OFF","BUY NOW, PAY LATER"],loans:["💳 EASY LOANS","0% NOW · 36% LATER"]}};function Ed(s,e,t){const n=new Ae,i=s==="forest",r=(v,x,y,A)=>(v.position.set(x,y,A),n.add(v),v),a=F(i?8017464:14721130,.9),o=F(i?4030271:13003581,.9),l=F(i?5192236:9060130,.9),c=F(16766346,.4,{emissive:16757322,intensity:1.4});let h,u=12;const d=(v,x,y)=>{if(r(_t(v,x,y,a,.3),0,x/2,0),i){const A=r(new I(new gn(Math.max(v,y)*.78,x*.7,4),o),0,x+x*.35,0);A.rotation.y=Math.PI/4}else r(new I(new Kt(Math.min(v,y)*.42,18,10,0,xt,0,Math.PI/2),o),0,x,0);r(_t(1.3,2.2,.2,l,.1),0,1.1,y/2+.05);for(const A of[-1,1])r(_t(.8,.8,.12,c,.08),A*v*.3,x*.62,y/2+.06)},f=(v,x,y)=>{if(i)r($t(.18,.26,y,F(6045744,.95),8),v,y/2,x),r(ae(y*.32,F(De(ms),.9),2,.9),v,y+y*.15,x);else{n.add(at(new E(v,0,x),new E(v+.3,y,x),.22,.14,F(9067062,.95)));for(let A=0;A<6;A++){const C=A/6*xt;r(new I(new gn(.28,y*.5,5),F(5215046,.85)),v+.3+Math.cos(C)*y*.18,y-.1,x+Math.sin(C)*y*.18).rotation.set(Math.sin(C)*1.2,0,-Math.cos(C)*1.2)}}};switch(e){case"bank":i?(r(new I(ri(2.6,5.4),F(7031346,.95)),0,2.7,0),r(ae(3.4,o,2,.55),0,6,0),r(_t(1.3,2.2,.3,l,.1),0,1.1,2.45),r(new I(new ps(.55,20),c),0,3.6,2.42)):d(6,4.4,5),u=10;break;case"etf":if(!i){const v=r($t(3.2,3.4,.25,F(4171704,.2),24),0,.1,0);v.scale.z=.8}[2.6,3.4,4.2,5,5.8].forEach((v,x)=>f(-3+x*1.5,x%2*1.2-.6,i?v:v+.8));for(let v=0;v<5;v++)r(new I(new Et(.3,.3,.08,14),F(16173388,.35,{emissive:12092939,intensity:.6})),-3+v*1.5,.5+v*.1,1.6).rotation.x=Math.PI/2;u=10;break;case"casino":{const v=F(i?10173910:9133302,.5,{emissive:7153881,intensity:.7});if(i){r($t(.9,1.3,4.5,F(15984335,.8),14),0,2.25,0),r(ae(3.4,v,2,.5),0,5,0);for(let x=0;x<7;x++){const y=x/7*xt;r(ae(.35,F(16773590,.6),1,.6),Math.cos(y)*2.4,5.6,Math.sin(y)*2.4)}}else r(new I(new gn(3.6,5.2,8),v),0,2.6,0),r(new I(new gn(3.7,1,8,1,!0),F(16739029,.6)),0,.5,0).material.side=Ht,r(_t(1.4,2,.2,F(2756362,.9)),0,1,3);u=12;break}case"crypto":{r(i?new I(ri(.9,1.6),F(7031346,.95)):_t(1.1,3.4,1.1,F(14256722,.95),.2),0,i?.8:1.7,0);const v=new I(new Et(.9,.9,.18,24),F(16764730,.3,{emissive:16753434,intensity:1.2}));v.rotation.x=Math.PI/2;const x=new Ae;x.add(v),x.userData.keep=!0,v.userData.keep=!0,r(x,0,i?3:4.6,0);const y=x.position.y;h=A=>{x.rotation.y=A*3,x.position.y=y+Math.sin(A*2)*.25},u=5;break}case"mall":case"loans":{const v=e==="mall"?6:4.2;d(v,3.6,4);const x=r(_t(v+.6,.18,1.6,F(e==="mall"?14826556:9133302,.7),.06),0,3,2.6);x.rotation.x=.25,u=e==="mall"?11:7;break}}Ut(n);const[p,b]=vy[s][e],g=e==="casino"||e==="crypto"||e==="mall"||e==="loans",m=e==="crypto"?3.6:5.2,_=Lo(p,g?"#3b1460":i?"#2f5a2e":"#7a3a1c",g?"#ffd1f5":"#fff3c4",m,1.5,b),M=new Ae;M.add(_);for(const v of[-1,1]){const x=$t(.1,.12,3.6,l,6);x.position.set(v*(m/2-.3),-1.6,-.08),M.add(x)}if(M.position.set(-t*(e==="crypto"?.4:2.2),e==="crypto"?3:3.6,e==="crypto"?1.4:3.6),M.rotation.y=-t*.45,M.userData.keep=!0,n.add(M),e==="casino"){const v=h;h=x=>{v?.(x),_.visible=Math.floor(x*4)%5!==0}}return{group:n,length:u,animate:h}}class ls{group=new Ae;segs=[];head=new Ae;jaws=[];mound;puffs=[];puffMat;wait=6;u=-1;a=new E;b=new E;h=24;dur=7;burst=[!1,!1];onBreach;static N=30;static GAP=.027;narrow=!1;constructor(e){const t=F(10115638,.65),n=F(7289892,.65),i=new Kt(1,20,14);for(let c=0;c<ls.N;c++){const h=new I(i,c%2?n:t),u=4.8-c/ls.N*2.3;h.scale.set(u,u,u*.9),this.segs.push(h),this.group.add(h)}const r=F(9062956,.55),a=new I(new Un(3,.7,10,28),r);this.head.add(a);const o=new I(new ps(2.6,28),new lt({color:2756362,side:Ht}));o.position.z=.2,this.head.add(o);const l=F(16773590,.5);for(let c=0;c<20;c++){const h=c/20*xt,u=new I(new gn(.2,.9,6),l);u.position.set(Math.cos(h)*2.3,Math.sin(h)*2.3,-.1),u.rotation.z=h+Math.PI/2,u.rotateX(-.5),this.head.add(u)}for(let c=0;c<4;c++){const h=new Ae;h.rotation.z=c/4*xt+Math.PI/4;const u=new I(new Kt(3.1,16,10,-Math.PI/4,Math.PI/2,0,Math.PI/2),r);u.material.side=Ht,u.rotation.x=-Math.PI/2;const d=new Ae;d.position.y=2.6,u.position.y=-2.6,d.add(u),h.add(d),this.jaws.push(d),this.head.add(h)}this.head.scale.setScalar(1.5),this.group.add(this.head),this.mound=new I(tp(2),F(14921072,.95)),this.mound.scale.set(6,2,9),this.mound.visible=!1,this.group.add(this.mound),this.puffMat=new Xi({map:e,color:15320206,transparent:!0,depthWrite:!1,opacity:.8}),this.group.visible=!1}at(e,t){return t.lerpVectors(this.a,this.b,e),t.y+=this.h*Math.sin(Math.PI*e),t}puff(e,t){for(let n=0;n<t;n++){const i=new js(this.puffMat.clone());i.position.set(e.x+O(-4,4),O(0,3),e.z+O(-4,4)),i.scale.setScalar(O(8,14)),i.userData.noShadow=!0,this.group.add(i),this.puffs.push({s:i,v:O(2,5),life:0,max:O(2.2,3.6)})}}v=new E;w=new E;update(e,t){for(const r of this.puffs)r.life+=e,r.s.position.y+=r.v*e,r.s.position.z+=t,r.s.scale.multiplyScalar(1+e*.35),r.s.material.opacity=.75*(1-r.life/r.max);for(const r of this.puffs.filter(a=>a.life>=a.max))this.group.remove(r.s),r.s.material.dispose();if(this.puffs=this.puffs.filter(r=>r.life<r.max),this.a.z+=t,this.b.z+=t,this.u<0&&this.wait>0){this.wait-=e,this.wait<=0&&this.start(),this.group.visible=this.puffs.length>0;return}if(this.group.visible=!0,this.u<0){this.u+=e/1.6,this.mound.visible=!0,this.mound.position.lerpVectors(this.v.copy(this.a).add(this.w.set(0,0,26)),this.a,Math.min(1,this.u+1)),this.mound.position.y=.2;for(const r of this.segs)r.visible=!1;this.head.visible=!1;return}this.mound.visible=!1,this.u+=e/this.dur;const n=1+ls.N*ls.GAP+.08;if(this.u>n){this.u=-1,this.wait=this.quick?1:O(9,15),this.group.visible=this.puffs.length>0;for(const r of this.segs)r.visible=!1;this.head.visible=!1;return}for(let r=0;r<this.segs.length;r++){const a=this.u-(r+1)*ls.GAP,o=this.segs[r];this.at(a,o.position),o.visible=o.position.y>-4,this.at(a+.01,this.v),o.lookAt(this.v)}this.at(this.u,this.head.position),this.at(this.u+.01,this.v),this.head.lookAt(this.v),this.head.visible=this.head.position.y>-4;const i=Jr.smoothstep(this.u,.02,.2)*(1-Jr.smoothstep(this.u,.55,.8));for(const r of this.jaws)r.rotation.x=-i*.9;!this.burst[0]&&this.u>.01&&(this.burst[0]=!0,this.puff(this.a,12),this.onBreach?.(Math.hypot(this.a.x,this.a.z))),!this.burst[1]&&this.u>.98&&(this.burst[1]=!0,this.puff(this.b,10))}testSoon(){this.wait=.5,this.quick=!0}quick=!1;start(){const e=Math.random()<.5?-1:1,t=-(this.narrow?O(165,180):O(150,165)),n=this.narrow?O(18,22):O(24,30);this.a.set(-e*n,-9,t),this.b.set(e*n,-9,t-O(10,20)),this.h=this.narrow?O(30,34):O(23,26),this.dur=O(4.2,4.8),this.u=-1,this.burst=[!1,!1],this.u=-.999}}const _y=Dt.skyTop,np=Dt.skyMid,ip=Dt.skyLow,dh=Dt.fog,vt=Lt==="city",wt=Lt==="forest",pn=Lt==="desert",Ur=!pn&&(()=>{const s=typeof location<"u"?new URLSearchParams(location.search).get("xmas"):null;if(s!==null)return s!=="0";const e=new Date;return e.getMonth()===11&&e.getDate()>=15||e.getMonth()===0&&e.getDate()<=6})(),sp=typeof navigator<"u"&&/Android/i.test(navigator.userAgent),Ad=typeof navigator<"u"&&sp&&((navigator.hardwareConcurrency??8)<=4||(navigator.deviceMemory??8)<=4),Bt=typeof navigator<"u"&&/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),Rd=new E(-.32,.1,-1).normalize(),be=bi*3+1.6,us=be/2+5,gs=20,Ba=20,xy=new URLSearchParams(location.search).get("vehicle"),Cd=new URLSearchParams(location.search).has("tunnel"),Hn=10,za=22,Fe=(s,e)=>s+Math.random()*(e-s),yn=s=>s[Math.floor(Math.random()*s.length)];function mn(s,e,t){const n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"));const i=new Jl(n);return i.colorSpace=At,i.anisotropy=4,i}function kr(s,e,t,n=512,i=128,r="Baloo 2"){return mn(n,i,a=>{a.fillStyle=e,a.fillRect(0,0,n,i),a.strokeStyle="rgba(255,255,255,0.6)",a.lineWidth=8,a.strokeRect(6,6,n-12,i-12),a.fillStyle=t,a.font=`800 ${Math.round(i*.62)}px "${r}", Inter, sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillText(s,n/2,i/2+i*.04)})}class Pd{constructor(e,t,n,i,r,a,o){this.cols=t,this.rows=n,this.count=i,this.fps=r,this.tex=new wo().load(e),this.tex.colorSpace=At,this.tex.repeat.set(1/t,1/n);const l=new Xi({map:this.tex,transparent:!0,depthWrite:!1});this.sprite=new js(l),this.sprite.center.set(.5,0),this.sprite.scale.set(a*o,a,1),this.set(0)}sprite;tex;frame=-1;set(e){const t=e%this.count;if(t===this.frame)return;this.frame=t;const n=t%this.cols,i=Math.floor(t/this.cols);this.tex.offset.set(n/this.cols,1-(i+1)/this.rows)}tick(e){this.set(Math.floor(e*this.fps))}}const jn={value:new te(0,55e-5)},vs={value:new E(0,0,70)},vr="{ float zz = min(max(-mvPosition.z, 0.0), 220.0); mvPosition.x += uBend.x * zz * zz; mvPosition.y -= uBend.y * zz * zz; float k = 6.2831 / uHill.z; float hz = (zz - 7.4) * smoothstep(7.4, 20.0, zz); mvPosition.y += uHill.x * (sin((hz + uHill.y) * k) - sin(uHill.y * k)); gl_Position = projectionMatrix * mvPosition; }";function yy(s){if(s.userData.curved)return;s.userData.curved=!0;const e=s.name==="clay_palette";s.onBeforeCompile=t=>{t.uniforms.uBend=jn,t.uniforms.uHill=vs,t.vertexShader=`uniform vec2 uBend; uniform vec3 uHill;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+vr),e&&My(t)},s.needsUpdate=!0}const Sl={value:1};function My(s){s.uniforms.uClayFx=Sl,s.vertexShader=`varying vec3 vClay;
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
        #include <opaque_fragment>`)}function Ha(s){s.traverse(e=>{const t=e;if(t.material){for(const n of Array.isArray(t.material)?t.material:[t.material])!(n instanceof Nt)&&!(n instanceof Xi)&&!(n instanceof ea)&&yy(n);e.isMesh&&!e.userData.noShadow&&(e.castShadow=!0,e.receiveShadow=!0)}})}const Sy={uniforms:{tDiffuse:{value:null},uAmount:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uAmount; varying vec2 vUv;
    void main(){
      vec2 c = vec2(0.5, 0.55);
      vec2 d = vUv - c;
      float edge = smoothstep(0.12, 0.6, length(d));
      vec4 col = vec4(0.0);
      for (int i = 0; i < 8; i++) col += texture2D(tDiffuse, c + d * (1.0 - uAmount * edge * float(i) / 8.0));
      gl_FragColor = col / 8.0;
    }`},wy={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRich:{value:1},uWarm:{value:new E(...Dt.warm)},uCool:{value:new E(...Dt.cool)},uHaze:{value:Dt.haze}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
    }`};function Tc(s,e,t={}){const n=new mt,i=[],r=[],a=new le(t.base??7315023),o=new le(t.tip??13952668);for(let b=0;b<5;b++){const g=b/5*Math.PI+Math.random()*.4,m=.06+Math.random()*.03,_=.2+Math.random()*.14,M=(Math.random()-.5)*.18,v=(Math.random()-.5)*.18,x=(Math.random()-.5)*.18,y=Math.cos(g)*m,A=Math.sin(g)*m;i.push(v-y,0,x-A,v+y,0,x+A,v+M,_,x+M*.5),r.push(a.r,a.g,a.b,a.r,a.g,a.b,o.r,o.g,o.b)}n.setAttribute("position",new Qe(i,3)),n.setAttribute("color",new Qe(r,3)),n.setAttribute("normal",new Qe(i.map((b,g)=>g%3===1?1:0),3));const l=new Kf().copy(n);l.instanceCount=s;const c=new Float32Array(s*4),h=new Float32Array(s*3),u=[new le(15964779),new le(16173388),new le(16027569),new le(16774364)];for(let b=0;b<s;b++){const g=b%2?1:-1,m=Math.pow(Math.random(),2.4)*(t.depth??8),_=t.inner?t.inner[g<0?0:1]:5.15;c.set([g*(be/2+_+m),Math.random()*e,.6+Math.random()*.4,Math.random()*6.28],b*4);const M=Math.random()<(t.bloomRate??.06)?u[Math.random()*4|0]:null,v=.85+Math.random()*.3;h.set(M?[M.r*1.6,M.g*1.6,M.b*1.6]:[v,v*(.95+Math.random()*.1),v*.9],b*3)}l.setAttribute("aOff",new fs(c,4)),l.setAttribute("aTint",new fs(h,3));const d={uScroll:{value:0},uTime:{value:0},uLen:{value:e}},f=new jf({vertexColors:!0,side:Ht});f.userData.curved=!0,f.onBeforeCompile=b=>{Object.assign(b.uniforms,d,{uBend:jn,uHill:vs}),b.vertexShader=`uniform vec2 uBend; uniform vec3 uHill; uniform float uScroll; uniform float uTime; uniform float uLen; attribute vec4 aOff; attribute vec3 aTint; varying vec3 vTint;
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
`+vr),b.fragmentShader=`varying vec3 vTint;
`+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= vTint;`)};const p=new I(l,f);return p.frustumCulled=!1,p.receiveShadow=!1,p.userData.noShadow=!0,{mesh:p,uniforms:d}}function Ec(s,e,t={}){const n=Jf(new Ki(.55,3).deleteAttribute("normal").deleteAttribute("uv")),i=n.attributes.position,r=[];for(let p=0;p<i.count;p++){const b=i.getX(p),g=i.getY(p),m=i.getZ(p),_=1+.08*Math.sin(b*9+m*7)+.06*Math.sin(g*11);i.setXYZ(p,b*_,(g*.78+.36)*_,m*_);const v=.62+.38*((g+.55)/1.1);r.push(v,v,v)}n.computeVertexNormals(),n.setAttribute("color",new Qe(r,3));const a=new Kf().copy(n);a.instanceCount=s;const o=new Float32Array(s*4),l=new Float32Array(s*3),c=(t.greens??[6266440,7777618,9419866,5214026]).map(p=>new le(p)),h=(t.blooms??[16027569,15964779,16173388]).map(p=>new le(p));for(let p=0;p<s;p++){const b=p%2?1:-1,g=Math.pow(Math.random(),1.6)*(t.depth??7),m=t.inner?t.inner[b<0?0:1]+.55:5.7;o.set([b*(be/2+m+g),Math.random()*e,.55+Math.random()*.95,Math.random()*6.28],p*4);const _=Math.random()<(t.bloomRate??.12)?h[Math.random()*h.length|0]:c[Math.random()*c.length|0];l.set([_.r,_.g,_.b],p*3)}a.setAttribute("aOff",new fs(o,4)),a.setAttribute("aTint",new fs(l,3));const u={uScroll:{value:0},uTime:{value:0},uLen:{value:e}},d=new jf({vertexColors:!0});d.userData.curved=!0,d.onBeforeCompile=p=>{Object.assign(p.uniforms,u,{uBend:jn,uHill:vs}),p.vertexShader=`uniform vec2 uBend; uniform vec3 uHill; uniform float uScroll; uniform float uTime; uniform float uLen; attribute vec4 aOff; attribute vec3 aTint; varying vec3 vTint;
`+p.vertexShader.replace("#include <beginnormal_vertex>",`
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
`+vr),p.fragmentShader=`varying vec3 vTint;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= vTint;`)};const f=new I(a,d);return f.frustumCulled=!1,f.userData.noShadow=!0,{mesh:f,uniforms:u}}const Ld=new Nt({uniforms:{uBend:jn,uHill:vs,uFog:{value:new le(dh)},uDeep:{value:new E(...Dt.deep)}},vertexShader:"uniform vec2 uBend; uniform vec3 uHill; varying float vDist; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); vDist = -mvPosition.z; "+vr+" }",fragmentShader:"uniform vec3 uFog; uniform vec3 uDeep; varying float vDist; void main(){ float f = smoothstep(30.0, 120.0, vDist); gl_FragColor = vec4(mix(uDeep, uFog, f), 1.0); gl_FragDepth = 1.0; }",depthFunc:ro,depthWrite:!0}),Ty={uniforms:{tDiffuse:{value:null},uSun:{value:new te(.5,.8)},uAmt:{value:0},uAspect:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
    }`},Id=`uniform mat4 textureMatrix; uniform vec2 uBend; uniform vec3 uHill;
varying vec4 vUv; varying vec3 vW; varying float vDist;
void main(){
  vUv = textureMatrix * vec4(position, 1.0);
  vW = (modelMatrix * vec4(position, 1.0)).xyz;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vDist = -mvPosition.z;
  ${vr}
}`,Dd=`uniform sampler2D tDiffuse; uniform vec3 color; uniform float uTime; uniform float uScroll; uniform vec3 uFog; uniform vec2 uFogR; uniform vec3 uSkyA; uniform vec3 uSkyB;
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
    float far = smoothstep(${(us+gs*.2).toFixed(1)}, ${(us+gs*.75).toFixed(1)}, vW.x + rip.y * 0.8 + smoothstep(25.0, 110.0, vDist) * 8.0);
    refl = mix(sky, trees, far);
  #endif
  float off = vW.x - ${us.toFixed(2)};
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
}`;function Ey(){const s={uTime:{value:0},uScroll:{value:0},uFog:{value:new le(dh)},uFogR:{value:new te(Dt.fogNear,Dt.fogFar)},uSkyA:{value:new le(np)},uSkyB:{value:new le(ip)},uBend:jn,uHill:vs},e=()=>new Ct(gs+3,300,1,100),t=r=>{r.rotation.x=-Math.PI/2,r.position.set(us+(gs+3)/2,-.06,-130),r.renderOrder=-2,r.userData.noShadow=!0,r.frustumCulled=!1},n=new I(e(),new Nt({uniforms:{...s,tDiffuse:{value:null},textureMatrix:{value:new Ue},color:{value:new le}},vertexShader:Id,fragmentShader:Dd}));t(n);const i=new Po(e(),{textureWidth:Bt?512:1024,textureHeight:Bt?288:576,clipBias:.003,multisample:0,shader:{name:"RiverShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:Id,fragmentShader:`#define REFLECT
`+Dd}});return Object.assign(i.material.uniforms,s),t(i),n.visible=!1,{real:i,fake:n,uniforms:s}}function Ay(s,e){const t=new Float32Array(s*3),n=new Float32Array(s);for(let l=0;l<s;l++)t.set([Fe(-16.4,us+gs-3),Fe(.4,3.4),Math.random()*e],l*3),n[l]=Math.random();const i=new mt;i.setAttribute("position",new Ot(t,3)),i.setAttribute("aPhase",new Ot(n,1));const r={uTime:{value:0},uScroll:{value:0},uLen:{value:e},uPR:{value:1},uBend:jn,uHill:vs},a=new Nt({uniforms:r,transparent:!0,depthWrite:!1,blending:Ei,vertexShader:`uniform float uTime; uniform float uScroll; uniform float uLen; uniform float uPR; uniform vec2 uBend; uniform vec3 uHill; attribute float aPhase; varying float vBlink;
      void main(){
        vec3 p = position;
        p.z = mod(p.z + uScroll, uLen) - (uLen - 12.0);
        p.x += sin(uTime * 0.6 + aPhase * 6.0) * 0.7;
        p.y += sin(uTime * 0.9 + aPhase * 4.0) * 0.35;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        vBlink = 0.25 + 0.75 * pow(0.5 + 0.5 * sin(uTime * 2.2 + aPhase * 30.0), 3.0);
        gl_PointSize = 0.2 * uPR * 620.0 / max(1.0, -mvPosition.z);
        ${vr}
      }`,fragmentShader:"varying float vBlink; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vec3(0.85, 1.0, 0.5) * (0.6 + a), a * vBlink); }"}),o=new ho(i,a);return o.frustumCulled=!1,o.userData.noShadow=!0,{points:o,uniforms:r}}class Ry{clayFx=Sl;water;flies;worm;onWorm;fnoGlow;renderer;scene=new Uf;camera=new nn(62,1,.1,400);kip;melt;meltLight=new rh(11104511,0,14,1.6);kipShadow;roadTex;sideTex;props=[];overhead=[];ents=new Map;pools={};sparks=[];sparkMat;shake=0;intro=1;kipFront;kipBackW=1;whip=0;composer;bloom;grade;rays;sunV=new E;speedPass;petals;snow=null;clouds=[];placed=[];plan=[];travelled=0;kerbTex;grass;bushes;startLine;train;halo=new I(new nh(1,1.35,40),new lt({color:2278750,transparent:!0,opacity:.9,depthWrite:!1}));mats={coin:new Te({color:16765503,metalness:.15,roughness:.35,emissive:11565056,emissiveIntensity:.55}),coinEdge:new Te({color:15247360,metalness:.1,roughness:.4,emissive:9067008,emissiveIntensity:.5}),gate:new Te({color:2274675,roughness:.5}),gateGlow:new lt({color:6156968,transparent:!0,opacity:.28,side:Ht,depthWrite:!1,blending:Ei}),wood:new Te({color:10185279,roughness:.8}),red:new Te({color:14826556,roughness:.6}),white:new Te({color:16777215,roughness:.6}),dark:new Te({color:2829107,roughness:.7}),tank:new Te({color:2040616,roughness:.6}),leaf:new Te({color:4168525,roughness:.9,flatShading:!0}),trunk:new Te({color:8016435,roughness:.9}),lamp:new Te({color:4475477,roughness:.5}),bulb:new lt({color:16773560}),skin:new Te({color:10119754,roughness:.8}),pink:new Te({color:16027569,roughness:.85,flatShading:!0}),pink2:new Te({color:15231648,roughness:.85,flatShading:!0}),autoGreen:new Te({color:2067039,roughness:.4,metalness:.1}),autoYellow:new Te({color:16763950,roughness:.45}),glass:new Te({color:10474472,roughness:.1,transparent:!0,opacity:.5}),cow:new Te({color:15722202,roughness:.9}),concrete:new Te({color:14208964,roughness:.9}),rail:new Te({color:3882826,roughness:.6,metalness:.3}),wire:new $l({color:2827827}),shutter:new Te({color:9410467,roughness:.5,metalness:.4})};signs={invest:kr("INVEST ↑","#148a55","#ffffff"),sale:kr("SALE 70% OFF!","#e23c3c","#fff36b"),fee:kr("FEE ₹","#ffffff","#e23c3c",256,96)};bars=mn(256,32,e=>{for(let t=0;t<8;t++)e.fillStyle=t%2?"#ffffff":"#e23c3c",e.beginPath(),e.moveTo(t*32,0),e.lineTo(t*32+32,0),e.lineTo(t*32+16,32),e.lineTo(t*32-16,32),e.fill()});constructor(e){this.renderer=new q_({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=At,this.renderer.toneMapping=kl,this.renderer.toneMappingExposure=Dt.exposure,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Zd;const t=this.scene,n=new Nt({side:Qt,depthWrite:!1,fog:!1,uniforms:{top:{value:new le(_y)},mid:{value:new le(np)},low:{value:new le(ip)},sun:{value:Rd}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        uniform vec3 top; uniform vec3 mid; uniform vec3 low; uniform vec3 sun; varying vec3 vDir;
        void main(){
          float h = clamp(vDir.y, -0.1, 1.0);
          vec3 c = mix(low, mid, smoothstep(0.0, 0.18, h));
          c = mix(c, top, smoothstep(0.18, 0.6, h));
          float s = max(dot(normalize(vDir), sun), 0.0);
          c += vec3(1.0, 0.85, 0.55) * (pow(s, 900.0) * 3.0 + pow(s, 30.0) * 0.45 + pow(s, 4.0) * 0.12);
          gl_FragColor = vec4(c, 1.0);
        }`}),i=new I(new Kt(320,32,16),n);i.renderOrder=-3,t.add(i),t.fog=new Yl(dh,Dt.fogNear,Dt.fogFar),t.add(new Ax(Dt.hemiSky,Dt.hemiGround,Dt.hemi));const r=new ml(this.renderer);t.environment=r.fromScene(new ry,.04).texture,t.environmentIntensity=.22,r.dispose();const a=new vl(Dt.fill,.35);a.position.set(6,8,18),t.add(a);const o=new vl(Dt.sun,Dt.sunI);o.position.set(-14,16,-22),o.target.position.set(0,0,-6),o.castShadow=!0,o.shadow.mapSize.set(Bt?1024:2048,Bt?1024:2048),Object.assign(o.shadow.camera,{left:-22,right:22,top:30,bottom:-30,near:1,far:90}),o.shadow.bias=-6e-4,o.shadow.normalBias=.03,o.shadow.radius=3,t.add(o,o.target),t.add(this.meltLight),this.roadTex=mn(512,512,x=>{if(!vt)return cy(Lt,x,be/bi);x.fillStyle="#6b6f78",x.fillRect(0,0,512,512);for(let C=0;C<9e3;C++){const w=Math.random();x.fillStyle=w<.5?"rgba(40,42,50,0.10)":"rgba(170,172,180,0.10)",x.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2,1+Math.random()*2)}const y=512/(be/bi);x.fillStyle="rgba(40,40,48,0.07)";for(let C=-1;C<=1;C++)for(const w of[-.22,.22])x.fillRect(256+C*y+w*y-9,0,18,512);x.fillStyle="rgba(255,255,255,0.92)";const A=512/(be/bi);for(const C of[256-A/2,256+A/2])for(let w=0;w<512;w+=128)x.fillRect(C-5,w+20,10,70)}),this.roadTex.wrapT=Vn,this.roadTex.repeat.set(1,30);const l=new I(new Ct(be,300,1,150),new Te({map:this.roadTex,roughness:.95}));l.rotation.x=-Math.PI/2,l.position.z=-130,l.receiveShadow=!0,l.renderOrder=-2,t.add(l),this.sideTex=mn(128,128,x=>{if(!vt)return ly(Lt,x);x.fillStyle="#c9b3a0",x.fillRect(0,0,128,128),x.strokeStyle="#bea793",x.lineWidth=2;for(let y=0;y<=128;y+=64)x.beginPath(),x.moveTo(0,y),x.lineTo(128,y),x.stroke(),x.beginPath(),x.moveTo(y,0),x.lineTo(y,128),x.stroke()}),this.sideTex.wrapS=this.sideTex.wrapT=Vn,this.sideTex.repeat.set(2,75);for(const x of[-1,1]){const y=new I(new ze(5,.25,300,1,1,150),new Te({map:this.sideTex,roughness:.9}));y.position.set(x*(be/2+2.5),.12,-130),y.receiveShadow=!0,y.renderOrder=-2,t.add(y);const A=new I(new Ct(60,300,1,100),new Te({color:Dt.ground,roughness:.95}));A.rotation.x=-Math.PI/2,A.position.set(wt&&x>0?us+gs+30:x*(be/2+34),.01,-130),A.renderOrder=-2,t.add(A)}this.kerbTex=mn(64,128,x=>{if(!vt)return hy(Lt,x);x.fillStyle="#f2c230",x.fillRect(0,0,64,128),x.fillStyle="#1f2328",x.fillRect(0,0,64,64)}),this.kerbTex.wrapT=Vn,this.kerbTex.repeat.set(1,120);for(const x of[-1,1]){const y=new I(new ze(.35,.32,300,1,1,150),new Te({map:this.kerbTex,roughness:.7}));y.position.set(x*(be/2+.1),.16,-130),y.receiveShadow=!0,y.renderOrder=-2,t.add(y)}const c=Math.min(this.renderer.capabilities.getMaxAnisotropy(),Bt?4:8);for(const x of[this.roadTex,this.sideTex,this.kerbTex])x.anisotropy=c;const h=us-be/2+gs+.6;this.grass=wt?Tc(Bt?2800:7e3,230,{inner:[5.15,h],depth:9,base:4157242,tip:10471290,bloomRate:.03}):pn?Tc(Bt?600:1400,230,{depth:7,base:10521178,tip:15390368,bloomRate:0}):Tc(Bt?2800:7e3,230),this.grass.mesh.renderOrder=-2,t.add(this.grass.mesh),this.bushes=wt?Ec(Bt?220:420,230,{inner:[5.15,h],depth:10,greens:[3107642,4030271,5214026,2776645],blooms:[15972040,16769162,13213951],bloomRate:.06}):pn?Ec(Bt?50:90,230,{depth:8,greens:[10127962,9075274,11049578,8030810],blooms:[16027569],bloomRate:.04}):Ec(Bt?150:280,230),wt&&(this.water=Ey(),t.add(this.water.real,this.water.fake)),this.bushes.mesh.renderOrder=-2,t.add(this.bushes.mesh);const u=mn(256,64,x=>{for(let y=0;y<2;y++)for(let A=0;A<8;A++)x.fillStyle=(A+y)%2?"#1f2328":"#f4f1ea",x.fillRect(A*32,y*32,32,32)});if(this.startLine=new I(new Ct(be,1.6),new Te({map:u,roughness:.8})),this.startLine.rotation.x=-Math.PI/2,this.startLine.position.set(0,.02,-3),t.add(this.startLine),vt){const x=new I(new ze(4.5,1.2,300,1,1,100),this.mats.concrete);x.position.set(be/2+13,9,-130),t.add(x);const y=mn(512,64,C=>{C.fillStyle="#f4f1ea",C.fillRect(0,0,512,64),C.fillStyle="#7b3fa0",C.fillRect(0,44,512,8),C.fillStyle="#2b3446";for(let w=10;w<512;w+=42)C.fillRect(w,12,30,22)});y.wrapS=Vn,y.repeat.set(3,1),this.train=new I(new ze(3.2,2.6,60),[this.mats.white,this.mats.white,this.mats.white,this.mats.white,new Te({map:y}),new Te({map:y})]),this.train.rotation.y=0;const A=new Te({map:y});this.train.material[0]=A,this.train.material[1]=A,this.train.position.set(be/2+13,11.2,-220),t.add(this.train)}const d=mn(2048,256,x=>{if(!vt)return uy(Lt,x);x.fillStyle="rgba(120,70,120,0.55)";let y=0;for(;y<2048;){const A=Fe(40,120),C=Fe(50,170);x.fillRect(y,256-C,A,C),Math.random()<.25&&(x.beginPath(),x.arc(y+A/2,256-C,A/2.4,Math.PI,0),x.fill()),y+=A+Fe(0,20)}}),f=new I(new Ct(420,52),new lt({map:d,transparent:!0,fog:!1,depthWrite:!1}));f.position.set(0,18,-230),t.add(f);for(let x=0;x<za;x++){for(const y of[-1,1]){const A=this.scenery(y);A.position.z=-x*Hn-Fe(0,3),this.props.push(A),t.add(A)}if(wt){const y=md(-1,be);y.position.x-=Fe(7,14),y.position.z=-x*Hn-Fe(4,7),this.props.push(y),t.add(y)}if(x%(vt?3:2)===0)for(const y of[-1,1]){const A=this.kerbProp(y);A.position.z=-x*Hn-Hn/2,this.props.push(A),t.add(A)}if(vt&&x%2===0){const y=new I(new ze(1.4,8.4,1.4),this.mats.concrete);y.position.set(be/2+13,4.2,-x*Hn),this.props.push(y),t.add(y)}if(x%6===2){const y=Math.random()<.5?-1:1,A=vt?this.parked(y):wt?Sc(y,be):wc(y,be);A.position.z=-x*Hn-3,this.props.push(A),t.add(A)}if(x%(wt?5:8)===1){const y=vt?this.bunting():wt?dy(be):my(be);y.position.z=-x*Hn,this.overhead.push(y),t.add(y)}}this.kip=new Pd("kip_run_sheet.webp?v=my4git0l",6,3,18,22,1.75,268/360),t.add(this.kip.sprite),this.kipBackW=this.kip.sprite.scale.x;const p=new wo().load("kip_front.webp");p.colorSpace=At,this.kipFront=new js(new Xi({map:p,transparent:!0,depthWrite:!1})),this.kipFront.center.set(.5,0),this.kipFront.scale.set(1.75*(242/354),1.75,1),this.kipFront.visible=!1,t.add(this.kipFront),this.kipShadow=new I(new ps(.55,24),new lt({color:0,transparent:!0,opacity:.22,depthWrite:!1})),this.kipShadow.rotation.x=-Math.PI/2,this.kipShadow.position.y=.02,t.add(this.kipShadow),this.melt=new Pd("melt_chase_sheet.webp?v=my4git0l",6,4,24,12,2.6,1.595),this.melt.sprite.material.opacity=.95,t.add(this.melt.sprite);const b=mn(64,64,x=>{const y=x.createRadialGradient(32,32,0,32,32,32);y.addColorStop(0,"rgba(255,255,255,1)"),y.addColorStop(.35,"rgba(255,255,255,0.7)"),y.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=y,x.fillRect(0,0,64,64)}),g=mn(32,32,x=>{if(pn){const y=x.createLinearGradient(0,16,32,16);y.addColorStop(0,"rgba(255,236,200,0)"),y.addColorStop(.5,"rgba(255,236,200,0.85)"),y.addColorStop(1,"rgba(255,236,200,0)"),x.fillStyle=y,x.fillRect(0,14,32,4);return}x.fillStyle=wt?"#d98a2b":"#ffb3cf",x.beginPath(),x.ellipse(16,16,12,7,.6,0,Math.PI*2),x.fill()}),m=Bt?140:260,_=new Float32Array(m*3);for(let x=0;x<m;x++)_.set([Fe(-16,16),pn?Fe(.2,2.5):Fe(.3,9),Fe(-70,8)],x*3);const M=new mt;if(M.setAttribute("position",new Ot(_,3)),this.petals=new ho(M,new ea({map:g,size:pn?.7:.32,transparent:!0,depthWrite:!1,alphaTest:pn?0:.1,opacity:pn?.7:1})),wt&&(this.flies=Ay(Bt?110:220,140),t.add(this.flies.points)),pn&&(this.worm=new ls(b),this.worm.onBreach=x=>{x<110&&this.nudge(.12),this.onWorm?.(x)},t.add(this.worm.group),new URLSearchParams(location.search).has("worm")&&this.worm.testSoon()),t.add(this.petals),Ur){const x=Bt?1100:2200,y=new Float32Array(x*3);for(let C=0;C<x;C++)y.set([Fe(-18,18),Fe(0,12),Fe(-80,8)],C*3);const A=new mt;A.setAttribute("position",new Ot(y,3)),this.snow=new ho(A,new ea({map:b,size:.3,color:16777215,transparent:!0,opacity:.95,depthWrite:!1})),this.snow.userData.noShadow=!0,t.add(this.snow),this.petals.visible=!1}const v=mn(256,128,x=>{x.fillStyle=Dt.cloud;for(const[y,A,C]of[[70,80,40],[120,64,52],[175,80,40],[100,92,34],[150,94,34]])x.beginPath(),x.arc(y,A,C,0,Math.PI*2),x.fill()});for(let x=0;x<6;x++){const y=new I(new Ct(60,30),new lt({map:v,transparent:!0,fog:!1,depthWrite:!1,opacity:.85}));y.position.set(Fe(-160,160),Fe(40,80),-250),t.add(y),this.clouds.push(y)}Ha(t);for(const x of[this.grass.mesh,this.bushes.mesh,this.petals,this.snow,this.flies?.points])x?.layers.set(1);this.camera.layers.enable(1),this.halo.rotation.x=-Math.PI/2,this.halo.visible=!1,t.add(this.halo),this.sparkMat=new Xi({map:b,color:16769658,transparent:!0,blending:Ei,depthWrite:!1}),this.planJourney(),this.composer=new ey(this.renderer),this.composer.addPass(new iy(this.scene,this.camera)),this.bloom=new lr(new te(256,256),.3,.45,.9),this.composer.addPass(this.bloom),this.speedPass=new Qa(Sy),this.composer.addPass(this.speedPass),this.rays=new Qa(Ty),this.composer.addPass(this.rays),this.grade=new Qa(wy),this.composer.addPass(this.grade),this.composer.addPass(new ny),Bt&&this.applyQuality()}plannedLevels=0;planJourney(){for(const e of this.placed)this.scene.remove(e.obj);this.placed=[],this.plan=[],this.travelled=0,this.plannedLevels=0,this.planLevel(),this.planLevel()}planLevel(){const e=this.plannedLevels++,t=e%uo.length,n=uo[t],i=e*zi,r=(v,x,y)=>this.plan.push({at:v,make:x,side:y});r(i+(e===0?30:22),()=>({obj:vt?dd(t,be,e+1):wd(Lt,be,Ml[Lt][t],e+1),len:2,side:0}));const a=(v,x)=>x*(be/2+4.2+(v==="crypto"||v==="lottery"||v==="atm"?-1.8:5)),o=vt?n.landmarks:n.landmarks.filter(v=>Td.includes(v)),l=o.filter((v,x)=>!(x>0&&Mc[o[x-1]]?.to===v)).length;let c=i+(e===0?90:50),h=0,u=1,d=0;o.forEach((v,x)=>{const y=x>0?o[x-1]:null,A=y&&Mc[y]?.to===v,C=A?u:(d+e)%2?1:-1,w=A?h+Ba:c;if(A||(c+=(zi-110)/l,d++),r(w,()=>{const S=vt?ud(v,C):Ed(Lt,v,C);return S.group.position.x=a(v,C),{obj:S.group,animate:S.animate,len:S.length,side:C}},C),A&&y){const S=Mc[y].good;r(w-Ba/2,()=>{const L=this.pairLink(a(y,C),a(v,C),S);return L.obj.userData.cue=y,{obj:L.obj,animate:L.animate,len:1,side:0}})}h=w,u=C});const f=v=>this.plan.some(x=>Math.abs(x.at-v)<16)||t===0&&v>i+70&&v<i+250;for(let v=i+25;v<i+zi-40;v+=70)t===1&&v>i+115&&v<i+275||f(v)||r(v+Fe(0,6),()=>{const x=Math.random()<.5?-1:1;if(!vt)return{obj:Math.random()<.55?wt?Sc(x,be):wc(x,be):wt?gd(x,be,!1):xd(x,be),len:3,side:x};const y=yn(Ur?["snowman","gifts","snowman","chai_cart","kiosk","bus_stop","dog"]:["chai_cart","kiosk","bus_stop","postbox","planters","dog","dog"]),A=x<0?.55:-.55,C=(y==="postbox"?null:an(y,A))??new Ae;return C.children.length||C.add(hs("postbox",x)),C.position.set(x*(be/2+(y==="dog"?1.3:y==="bus_stop"?3.4:2.4)),.25,0),{obj:C,len:3,side:x}});if(vt&&t===0){const v=this.plan.filter(y=>y.at>=i&&y.at<i+zi),x=(y,A)=>v.some(C=>C.side===A&&Math.abs(C.at-y)<14);for(let y=i+80;y<i+240;y+=7)for(const A of[-1,1])x(y,A)||r(y,()=>({obj:this.bazaarStall(A),len:6,side:A}))}if(Ur){for(let v=i+40,x=0;v<i+zi-45;v+=110,x++){if(this.plan.some(A=>A.side!==void 0&&Math.abs(A.at-v)<14)||t===1&&v>i+115&&v<i+275)continue;const y=x%2?-1:1;r(v,()=>this.heroTree(y),y)}for(let v=i+55,x=0;v<i+zi-50;v+=40,x++){if(f(v)||t===1&&v>i+115&&v<i+275)continue;const y=x%2?1:-1;r(v,()=>{const A=an("xmas_tree")??new Ae;return A.position.set(y*(be/2+2.6),.25,0),{obj:A,len:3,side:y}})}}const p=v=>!this.plan.some(x=>x.side!==void 0&&Math.abs(x.at-v)<14)&&!(t===1&&v>i+120&&v<i+280)&&v>i+45,b=v=>{for(let x=v;x<i+zi-60;x+=9)if(p(x))return x;return-1},g=b(i+(t===1?290:265));g>0&&vt&&zs("overpass")?r(g,()=>({obj:an("overpass"),len:6,side:3}),3):g>0&&!vt&&r(g,()=>wt?bd(be):Md(be),3);const m=b(i+(t===1?80:150));m>0&&vt&&zs("ropeway")?r(m,()=>this.ropeway(),3):m>0&&!vt&&r(m,()=>wt?vd(be):yd(be),3);const _=t===1||e===0&&Cd,M=e===0&&Cd?i+60:i+140;if(_)for(let v=M,x=0;v<M+120;v+=8,x++){const y=x===0?"in":v+8>=M+120?"out":null;r(v,()=>({obj:vt?this.tunnelBay(y):wt?_d(y,be):Sd(y,be),len:8,side:2}))}this.plan.sort((v,x)=>v.at-x.at)}ropeway(){const e=an("ropeway"),t=[];for(const[l,c]of[[1,0],[1,60],[-1,25],[-1,85]]){const h=an("gondola");h&&(e.add(h),t.push({o:h,lane:l,off:c}))}const n=9,i=10.8,r=3.8,a=l=>n-.4-(Math.abs(l)<i?.7*(1-(l/i)**2):-.4*((Math.abs(l)-i)/49.2)),o=l=>{for(const c of t){const h=((l*2.6*c.lane+c.off)%120+120)%120-60;c.o.position.set(h,a(h)-r,c.lane*-1.2),c.o.rotation.z=Math.sin(l*1.3+c.off)*.04}};return o(0),{obj:e,animate:o,len:6,side:3}}heroTree(e){const t=new Ae,n=an("xmas_tree_big");n&&t.add(n);const i=new js(new Xi({map:this.sparkMat.map,color:16769162,transparent:!0,depthWrite:!1,blending:Ei}));return i.position.y=6.25,i.scale.setScalar(2.2),t.add(i),t.position.set(e*(be/2+7.2),0,0),{obj:t,animate:a=>{const o=.75+Math.sin(a*5+e)*.25;i.material.opacity=o,i.scale.setScalar(2+o*.8)},len:6,side:e}}bazaarStall(e){const t=new Ae,n=new I(new on(2.4,.9,6,2,.12),this.mats.wood);n.position.set(0,.75,0),t.add(n);const i=mn(256,32,o=>{const l=yn([["#e23c3c","#fff4dc"],["#14b8a6","#fff4dc"],["#2f6fd6","#fff4dc"],["#f28c28","#fff4dc"]]);for(let c=0;c<8;c++)o.fillStyle=l[c%2],o.fillRect(c*32,0,32,32)}),r=new I(new ze(3.4,.12,6.4),new Te({map:i,roughness:.8}));r.position.set(-e*.5,2.9,0),r.rotation.z=e*.18,t.add(r);for(const o of[-2.9,2.9]){const l=new I(new Et(.05,.05,2.4,6),this.mats.dark);l.position.set(-e*1.1,1.9,o),t.add(l)}const a=[16734780,16758311,9159498,16748349,16769126,15753874,16777215];for(let o=0;o<6;o++){const l=new I(new Et(.42,.32,.35,12),this.mats.trunk),c=-2.5+o;l.position.set(Fe(-.5,.5),1.38,c),t.add(l);const h=yn(a);for(let u=0;u<4;u++){const d=new I(new Ki(.16,1),this.colMat(h,.7));d.position.set(l.position.x+Fe(-.2,.2),1.62+Fe(0,.12),c+Fe(-.2,.2)),t.add(d)}}return t.position.x=e*(be/2+2.2),Ut(t)}colCache=new Map;colMat(e,t){const n=`${e}|${t}`;let i=this.colCache.get(n);return i||this.colCache.set(n,i=new Te({color:e,roughness:t})),i}pairLink(e,t,n){const i=new Ae,r=new Vf(new E(e,6,Ba/2-2),new E((e+t)/2,12,0),new E(t,6,-Ba/2+2)),a=new Te({color:n?16766282:9133302,emissive:n?12092939:7153881,emissiveIntensity:.8,transparent:!0,opacity:n?1:.75}),o=[];for(let c=0;c<12;c++){const h=new I(n?new Et(.35,.35,.1,16):new Kt(.45,12,8),a);n&&(h.rotation.x=Math.PI/2),h.userData.noShadow=!0,o.push(h),i.add(h)}const l=c=>o.forEach((h,u)=>{const d=(u/o.length+c*.25)%1;h.position.copy(r.getPoint(d)),n?h.rotation.z=c*4+u:h.scale.setScalar(.7+Math.sin(c*3+u)*.3)});return l(0),{obj:i,animate:l}}cues=[];focusK=0;focusObj=null;tunnelTiles;hillMats;tunnelBay(e){const t=new Ae;this.tunnelTiles??=mn(256,256,c=>{c.fillStyle="#e8efe9",c.fillRect(0,0,256,256),c.strokeStyle="#b9c7bf",c.lineWidth=3;for(let h=0;h<=256;h+=32)c.beginPath(),c.moveTo(0,h),c.lineTo(256,h),c.stroke(),c.beginPath(),c.moveTo(h,0),c.lineTo(h,256),c.stroke();c.fillStyle="#14b8a6",c.fillRect(0,150,256,22),c.fillStyle="#f6c94c",c.fillRect(0,176,256,8)});const n=new Te({map:this.tunnelTiles,roughness:.6}),i=be/2+1.3;for(const c of[-1,1]){const h=new I(new ze(.6,6.2,8.05),n);h.position.set(c*i,3.1,0),t.add(h);const u=new I(new on(1,.35,8.05,2,.1),this.mats.concrete);u.position.set(c*(i-.8),.18,0),t.add(u)}const r=new I(new on(i*2+.6,.8,8.05,2,.2),this.mats.concrete);r.position.y=6.5,t.add(r);for(const c of[-2.4,0,2.4]){const h=new I(new ze(.35,.08,6.5),this.mats.bulb);h.position.set(c,6.06,0),h.userData.noShadow=!0,t.add(h)}this.hillMats??={earth:new Te({color:9420643,roughness:1}),grass:new Te({color:8175450,roughness:1}),stone:new Te({color:3051418,roughness:.85})};const a=this.hillMats,o=26;for(const c of[-1,1]){const h=new I(new ze(o,7.4,8.05),a.earth);h.position.set(c*(i+.3+o/2),3.7,0),t.add(h)}const l=new I(new on(i*2+o*2+.6,1.2,8.05,2,.4),a.grass);l.position.y=7.4,t.add(l);for(let c=0;c<4;c++){const h=new I(new Ki(Fe(1,1.8),1),this.mats.leaf);h.position.set((Math.random()<.5?-1:1)*Fe(i+2,i+o-2),8.2,Fe(-3,3)),h.scale.y=.75,t.add(h)}if(e){const c=e==="in"?4:-4,h=new I(new on(i*2+3.6,2.4,1.4,3,.5),a.stone);h.position.set(0,7.3,c),t.add(h);for(const u of[-1,1]){const d=new I(new on(1.6,7.6,1.4,3,.4),a.stone);d.position.set(u*(i+.9),3.8,c),t.add(d);const f=new I(new ze(o,9.5,.6),a.earth);f.position.set(u*(i+1.7+o/2),3.6,c+(e==="in"?2.4:-2.4)),f.rotation.x=e==="in"?-.55:.55,t.add(f);const p=new I(new on(o,1.2,1.2,2,.3),a.stone);p.position.set(u*(i+1.7+o/2),.6,c+(e==="in"?4.4:-4.4)),t.add(p)}if(e==="in"){const u=Yt("🚇 CITY SUBWAY","#154b53","#f6c94c",7,1.2);u.position.set(0,7.3,c+.75),t.add(u)}}return t}faceCamera(){const e=this.camera.position.x,t=this.camera.position.z,n=i=>{for(const r of i.children)r.userData.billboard&&(r.rotation.y=Math.atan2(e-i.position.x,t-i.position.z))};for(const i of this.props)n(i);for(const i of this.placed)n(i.obj)}updateJourney(e,t){this.travelled+=e,this.plannedLevels*zi-this.travelled<400&&this.planLevel();let n=1;for(;this.plan.length&&this.plan[0].at-this.travelled<175&&(n-- >0||this.plan[0].at-this.travelled<110);){const i=this.plan.shift(),r=i.make();if(Ha(r.obj),r.obj.position.z=-(i.at-this.travelled),this.scene.add(r.obj),this.placed.push({at:i.at,obj:r.obj,animate:r.animate,len:r.len,side:r.side}),r.len>=6)for(const a of this.props)a.userData.side!==void 0&&(r.side===2||a.userData.side===r.side)&&Math.abs(a.position.z-r.obj.position.z)<r.len/2+5&&(a.visible=!1)}for(const i of this.placed){i.obj.position.z+=e,i.animate?.(t);const r=i.obj.userData.cue;r&&i.obj.position.z>-38&&(i.obj.userData.cue=void 0,this.cues.push({kind:r,obj:i.obj}))}for(const i of this.placed){if(i.side===0)continue;const r=i.obj.position.z;if(r<-190||r>20)continue;const a=i.len/2+(i.side===2?4:3);for(const o of this.props)!o.visible||Math.abs(o.position.z-r)>a||!(i.side>=2||Math.sign(o.position.x)===i.side)||(o.userData.side===void 0||i.len>=6)&&(o.visible=!1);if(i.side===2){for(const o of this.overhead)o.visible&&Math.abs(o.position.z-r)<a&&(o.visible=!1);for(const o of this.placed)o.side!==2&&o.obj.visible&&Math.abs(o.obj.position.z-r)<a&&(o.obj.visible=!1)}}this.faceCamera();for(const i of this.placed.filter(r=>r.obj.position.z>30))this.scene.remove(i.obj);this.placed=this.placed.filter(i=>i.obj.position.z<=30)}quality=Ad?1:sp?2:Bt?3:4;ftAvg=16;qTimer=0;baseRatio=Math.min(window.devicePixelRatio,Bt?1.5:2);adapt(e){this.ftAvg+=(Math.min(e*1e3,100)-this.ftAvg)*.12,this.qTimer+=e,!(this.qTimer<(this.ftAvg>26?.5:1.2))&&(this.ftAvg>21&&this.quality>0?(this.quality--,this.qTimer=0,this.applyQuality()):this.ftAvg<13&&this.quality<4&&this.qTimer>8&&(this.quality++,this.qTimer=0,this.applyQuality()))}applyQuality(){const e=this.quality,t=e>=4?this.baseRatio:e===3?Math.min(this.baseRatio,1.25):1;this.renderer.setPixelRatio(t),this.composer.setPixelRatio(t),this.bloom.enabled=e>=3,this.rays.enabled=e>=4,this.speedPass.enabled=e>=2,this.renderer.shadowMap.autoUpdate=e>=2||e===1&&!Ad,this.grass.mesh.visible=e>=(Bt?3:2),this.bushes.mesh.visible=e>=(Bt?2:1),this.grade.uniforms.uRich.value=e>=1?1:.5;const n=this.petals.geometry.attributes.position.count;if(this.petals.geometry.setDrawRange(0,e>=2?n:Math.floor(n/3)),this.snow){const i=this.snow.geometry.attributes.position.count;this.snow.geometry.setDrawRange(0,e>=3?i:Math.floor(e===2?i/2:i/3))}if(Sl.value=e>=2?1:0,this.water&&(this.water.real.visible=e>=3,this.water.fake.visible=e<3),this.flies){const i=this.flies.points.geometry.attributes.position.count;this.flies.points.geometry.setDrawRange(0,e>=2?i:Math.floor(i/2))}this.renderer.shadowMap.needsUpdate=!0,this.resize(window.innerWidth,window.innerHeight)}async warmup(){const e=new Ae;e.position.set(0,0,-25);const t=a=>a&&e.add(a),n=["casino","lottery","mall","bank","atm","loans","exchange","etf","gold","sipTower","crypto","busStop","cafe"];for(const a of vt?n:Td)try{t(vt?ud(a,1).group:Ed(Lt,a,1).group)}catch{}for(const a of Object.keys(yl))t(an(a));for(const a of["coin","gate","sale","fee","scooter","magnet","shield","sip","chasm"])try{t(this.make(a,0,"WARM"))}catch{}if(t(vt?dd(0,be):wd(Lt,be,Ml[Lt][0],1)),!vt){for(let a=0;a<yi.length;a++)t(this.make("scooter",a));t(wt?_d("in",be):Sd("in",be)),t((wt?bd(be):Md(be)).obj),t((wt?vd(be):yd(be)).obj),t(wt?Sc(1,be):wc(1,be))}const i=this.water?[this.water.real.visible,this.water.fake.visible]:null;this.water&&(this.water.real.visible=this.water.fake.visible=!0),Ha(e),this.scene.add(e),e.traverse(a=>{const o=a.material;if(o)for(const l of Array.isArray(o)?o:[o])for(const c of Object.values(l))c instanceof Ft&&this.renderer.initTexture(c)});try{await this.renderer.compileAsync(this.scene,this.camera)}catch{}const r=[this.bloom.enabled,this.rays.enabled,this.speedPass.enabled];this.bloom.enabled=this.rays.enabled=this.speedPass.enabled=!0,this.composer.render(),[this.bloom.enabled,this.rays.enabled,this.speedPass.enabled]=r,this.water&&i&&([this.water.real.visible,this.water.fake.visible]=i),this.scene.remove(e)}resize(e,t){this.renderer.setSize(e,t,!1),this.composer?.setSize(e,t),this.composer?.setPixelRatio(this.renderer.getPixelRatio()),this.camera.aspect=e/t,this.flies&&(this.flies.uniforms.uPR.value=this.renderer.getPixelRatio()*(t/900)),this.camera.fov=e/t<.8?74:60,this.camera.updateProjectionMatrix()}scenery(e){return wt?md(e,be,e>0):pn?py(e,be):this.building(e)}kerbProp(e){return wt?gd(e,be,e>0):pn?xd(e,be):this.sideProp(e)}ambient(e,t,n){if(this.water){const i=this.water.uniforms;i.uTime.value=t%1e3,i.uScroll.value=(i.uScroll.value+e)%2e3}if(this.flies){const i=this.flies.uniforms;i.uTime.value=t%1e3,i.uScroll.value=(i.uScroll.value+e)%i.uLen.value}this.worm&&(this.worm.narrow=this.camera.aspect<.8,this.worm.update(n,e))}building(e){const t=new Ae,n=Fe(6,9),i=Fe(5,13),r=7,a=yn(["#f4a6a6","#9ed9cf","#ffd98a","#b9a3e3","#f7c59f","#a8d5a2","#f2b5d4","#8ecae6"]),o=mn(256,256,b=>{b.fillStyle=a,b.fillRect(0,0,256,256),b.fillStyle="rgba(0,0,0,0.06)";for(let g=0;g<40;g++)b.fillRect(Math.random()*256,Math.random()*256,30,30);for(let g=16;g<256;g+=64)for(let m=20;m<256;m+=64){const _=Math.random()<.3;b.fillStyle=_?"#ffe6a3":"#3e4a63",b.fillRect(m,g,26,34),b.fillStyle="rgba(255,255,255,0.5)",b.fillRect(m-4,g+34,34,4)}});o.wrapS=o.wrapT=Vn,o.repeat.set(n/4,i/4);const l=new I(new on(n,i,r,3,.45),new Te({map:o,roughness:.95}));l.position.set(0,i/2,0),t.add(l);const c=-e*(n/2);for(let b=5;b<i-1;b+=3){if(Math.random()<.55){const g=Fe(1.6,3),m=Fe(-2,2),_=new I(new ze(.9,.12,g),this.mats.concrete);_.position.set(c-e*.45,b,m),t.add(_);const M=new I(new ze(.06,.7,g),this.mats.rail);if(M.position.set(c-e*.88,b+.4,m),t.add(M),Math.random()<.5){const v=new I(new ze(.04,.5,.5),this.colMat(yn([14826556,3108822,16762941,14239471]),1));v.position.set(c-e*.9,b+.55,m+Fe(-.5,.5)),t.add(v)}}if(Math.random()<.4){const g=new I(new ze(.5,.45,.8),this.mats.white);g.position.set(c-e*.25,b+1.3,Fe(-2.8,2.8)),t.add(g)}}const h=new I(new Ct(r*.75,2.3),this.mats.shutter);if(h.position.set(c-e*.01,1.2,0),h.rotation.y=-e*Math.PI/2,t.add(h),Math.random()<.45){const b=new I(new ze(1.2,.8,2.6),this.mats.wood);b.position.set(c-e*1.4,.65,Fe(-1.5,1.5)),t.add(b);const g=[16734780,16758311,9159498,16748349,16769126];for(let m=0;m<9;m++){const _=new I(new Kt(.17,8,6),this.colMat(yn(g),.6));_.position.set(b.position.x+Fe(-.4,.4),1.15,b.position.z+Fe(-1.1,1.1)),t.add(_)}}const u=yn([14826556,2071139,3108822,15895592,9133302]),d=new I(new ze(.12,.5,r*.86),this.colMat(u,.7));d.position.set(-e*(n/2+.75),2.75,0),d.rotation.z=e*.9,t.add(d);const f=yn(["CHAI","KIRANA","SWEETS","MOBILE","TAILOR","MEDICAL","PAAN","BOOKS","DOSA","JUICE"]),p=new I(new Ct(r*.7,.9),new Te({map:kr(f,yn(["#1e2a3a","#7a1f3d","#0f5f4a","#5a3d9a"]),"#ffe27a"),roughness:.6}));if(p.position.set(-e*(n/2+.02),3.6,0),p.rotation.y=-e*Math.PI/2,t.add(p),Math.random()<.7){const b=new I(new Et(.8,.8,1.3,14),this.mats.tank);b.position.set(Fe(-n/4,n/4),i+.65,Fe(-1.5,1.5)),t.add(b)}return t.position.x=e*(be/2+5+n/2),t.userData.side=e,Ut(t)}lamp(e){const t=new Ae,n=new I(new Et(.08,.1,5,8),this.mats.lamp);n.position.y=2.5,t.add(n);const i=new I(new ze(1.2,.08,.08),this.mats.lamp);i.position.set(-e*.6,5,0),t.add(i);const r=new I(new Kt(.18,10,8),this.mats.bulb);r.position.set(-e*1.15,4.85,0),t.add(r);for(const a of[0,.35,.7]){const o=[];for(let l=0;l<=12;l++){const c=l/12;o.push(new E(0,5.6-a-Math.sin(c*Math.PI)*.9,-c*Hn*2))}t.add(new So(new mt().setFromPoints(o),this.mats.wire))}return t.position.x=e*(be/2+1.2),t}tree(e){const t=new Ae,n=Math.random()<.6,i=new I(new Et(.16,.28,3,7),this.mats.trunk);i.position.y=1.5,i.rotation.z=Fe(-.12,.12),t.add(i);const r=n?yn([this.mats.pink,this.mats.pink2]):this.mats.leaf;for(let a=0;a<5;a++){const o=new I(new Ki(Fe(.9,1.5),1),r);o.position.set(Fe(-1,1)-e*.6,Fe(3.1,4.3),Fe(-1,1)),o.scale.y=.8,t.add(o)}return t.position.x=e*(be/2+1.7),t}sideProp(e){if(Math.random()<.18)return this.lamp(e);const n=yn(["tree_flower","tree_flower","tree_street","tree_compact","tree_palm","lamp","signal","planter"]),i=an(n,e<0?.4:-.4)??new Ae;return i.children.length||i.add(hs({tree_flower:"treeFlower",tree_street:"treeStreet",tree_compact:"treeCompact",tree_palm:"treePalm",lamp:"lamp",signal:"signal",planter:"planter"}[n],e)),i.position.set(e*(be/2+(n.startsWith("tree")?2.6:1.4)),.25,0),i}parked(e){if(Math.random()<.55)return new Ae;const n=this.cow();return n.rotation.y=e<0?.25:-.25,n.position.set(e*(be/2+3.4),.25,0),n}auto(){const e=new Ae,t=this.mats.autoGreen,n=this.mats.autoYellow,i=new I(new on(1.3,.55,2,2,.18),t);i.position.y=.55,e.add(i);const r=new I(new ze(.9,.9,.5),t);r.position.set(0,.95,-1.05),e.add(r);const a=new I(new on(1.4,.18,2,2,.08),n);a.position.y=2,e.add(a);const o=new I(new ze(1.36,1.15,.12),n);o.position.set(0,1.4,.95),e.add(o);for(const h of[-.62,.62]){const u=new I(new ze(.07,1.2,.07),this.mats.dark);u.position.set(h,1.4,-.75),e.add(u)}const l=new I(new ze(1.1,.6,.04),this.mats.glass);l.position.set(0,1.6,-.78),e.add(l);const c=new I(new Kt(.12,10,8),this.mats.bulb);c.position.set(0,1,-1.32),e.add(c);for(const[h,u]of[[0,-1],[-.6,.65],[.6,.65]]){const d=new I(new Et(.28,.28,.18,14),this.mats.dark);d.rotation.z=Math.PI/2,d.position.set(h,.28,u),e.add(d)}return e}cow(){const e=new Ae,t=new I(new on(.8,.8,1.7,2,.3),this.mats.cow);t.position.y=1,e.add(t);const n=new I(new ze(.5,.5,.6),this.mats.cow);n.position.set(0,1.35,-1.05),e.add(n);for(const i of[-.15,.15]){const r=new I(new gn(.06,.3,6),this.mats.white);r.position.set(i,1.7,-1.05),e.add(r)}for(const[i,r]of[[-.28,-.6],[.28,-.6],[-.28,.6],[.28,.6]]){const a=new I(new ze(.16,.7,.16),this.mats.cow);a.position.set(i,.35,r),e.add(a)}return e}bunting(){const e=new Ae,t=be+9,n=18,i=[14826556,16762941,2274675,3108822,15895592,14239471],r=new mt().setFromPoints([new E(-.28,0,0),new E(.28,0,0),new E(0,-.5,0)]);for(let a=0;a<n;a++){const o=-t/2+(a+.5)*(t/n),l=1.1*(1-Math.pow(2*o/t,2)),c=new I(r,new lt({color:i[a%i.length],side:Ht}));c.position.set(o,7.2-l,0),e.add(c)}return e}make(e,t,n=""){const i=this.pools[e]??=[],r=e==="chasm"||e==="scooter"||e==="gate"?void 0:i.pop();if(r)return r.visible=!0,r;const a=new Ae;switch(e){case"coin":{if(Ur&&t%4===0&&zs("gifts")){const l=new Ae;l.rotation.x=Math.PI/2,l.position.y=.85,l.name="spin";const c=an("gifts");c.scale.setScalar(.62),c.rotation.x=-Math.PI/2,c.position.z=.3,l.add(c),a.add(l);break}const o=new I(new Et(.42,.42,.1,28),[this.mats.coinEdge,this.mats.coin,this.mats.coin]);o.rotation.x=Math.PI/2,o.position.y=.85,o.name="spin",a.add(o);break}case"gate":{const o=bi*.95,l=(zs("gate_"+n)?an("gate_"+n):null)??an("gate_bank");if(l){a.add(l);const u=n==="fno"?this.fnoGlow??=Object.assign(this.mats.gateGlow.clone(),{color:new le(16734830)}):this.mats.gateGlow,d=new I(new Ct(o-.1,3),u);d.position.set(0,1.62,-.3),d.name="glow",a.add(d);break}for(const u of[-1,1]){const d=new I(new ze(.3,3.4,.3),this.mats.gate);d.position.set(u*o/2,1.7,0),a.add(d)}const c=new I(new ze(o+.4,.9,.25),[this.mats.gate,this.mats.gate,this.mats.gate,this.mats.gate,new lt({map:this.signs.invest}),this.mats.gate]);c.position.y=3.6,a.add(c);const h=new I(new Ct(o-.1,3.2),this.mats.gateGlow);h.position.y=1.65,h.name="glow",a.add(h);break}case"sale":{const o=new I(new on(1.9,1.1,1.3,2,.15),this.mats.wood);o.position.y=.95,a.add(o);const l=new I(new ze(2.2,.15,1.6),this.mats.red);l.position.y=2.6,a.add(l);for(const h of[-1,1]){const u=new I(new Et(.05,.05,1.6,6),this.mats.dark);u.position.set(h*.95,1.8,.5),a.add(u)}const c=new I(new Ct(2.1,.55),new lt({map:this.signs.sale}));c.position.set(0,3,.8),a.add(c);for(let h=0;h<5;h++){const u=new I(new ze(.35,.3,.35),new Te({color:yn([16739226,7067391,16765286,10980346])}));u.position.set(-.7+h*.35,1.65,Fe(-.3,.3)),a.add(u)}break}case"fee":{const o=vt?an("fee_casino"):null;if(o){a.add(o);break}for(const h of[-1,1]){const u=new I(new ze(.18,1,.18),this.mats.dark);u.position.set(h*1.05,.5,0),a.add(u)}const l=new I(new ze(2.3,.28,.16),new Te({map:this.bars}));l.position.y=.78,a.add(l);const c=new I(new Ct(.9,.34),new lt({map:this.signs.fee}));c.position.set(0,1.15,.09),a.add(c);break}case"chasm":{if(!vt){const h=new I(new Ct(34,11),Ld);if(h.rotation.x=-Math.PI/2,h.position.set(0,.02,-5.5),h.renderOrder=-1,h.userData.noShadow=!0,a.add(h),wt)a.add(fy(be));else{const d=gy();a.add(d.obj),a.userData.anim=f=>d.animate(f)}for(const d of[-1,1]){const f=new I(new ze(.5,7,.5),F(wt?6045744:9060130,.9));f.position.set(d*(be/2+.7),3.5,7),a.add(f)}const u=Yt("EMERGENCY FUND JUMP","#b8452c","#fff4dc",be+1.2,2,{sub:`SAVE ₹${n} THIS STAGE TO CLEAR IT`});u.position.set(0,6.6,7),a.add(u),a.userData.gap=!0;break}if(zs("flyover_break")){const h=new I(new Ct(34,11),Ld);h.rotation.x=-Math.PI/2,h.position.set(0,.02,-5.5),h.renderOrder=-1,h.userData.noShadow=!0,a.add(h);const u=an("flyover_break");u&&a.add(u);for(const f of[-1,1]){const p=new I(new ze(.5,7,.5),this.mats.dark);p.position.set(f*(be/2+.7),3.5,7),a.add(p)}const d=Yt("EMERGENCY FUND JUMP","#b8452c","#fff4dc",be+1.2,2,{sub:`SAVE ₹${n} THIS STAGE TO CLEAR IT`});d.position.set(0,6.6,7),a.add(d),a.userData.gap=!0;break}const o=new I(new ze(be,.5,6),new Te({color:15909424,roughness:.8}));o.position.set(0,.25,4.2),o.rotation.x=-.12,a.add(o);const l=new I(new ze(be+.4,.2,11),new lt({color:1708070}));l.position.set(0,.03,-5.5),l.userData.noShadow=!0,a.add(l);for(const h of[.2,-11]){const u=new I(new ze(be+.6,.6,.6),new Te({color:10129286,roughness:1,flatShading:!0}));u.position.set(0,.15,h),a.add(u)}for(const h of[-1,1]){const u=new I(new ze(.5,7,.5),this.mats.dark);u.position.set(h*(be/2+.7),3.5,7),a.add(u)}const c=Yt("EMERGENCY FUND JUMP","#b8452c","#fff4dc",be+1.2,2,{sub:`SAVE ₹${n} THIS STAGE TO CLEAR IT`});c.position.set(0,6.6,7),a.add(c);break}case"magnet":case"shield":case"sip":{const o={magnet:14826556,shield:3108822,sip:1357990}[e],l=new I(new Kt(.55,20,16),new Te({color:o,emissive:o,emissiveIntensity:.9,transparent:!0,opacity:.85}));l.position.y=1.1,l.name="spin",l.userData.noShadow=!0,a.add(l);const c=new js(new Xi({map:kr({magnet:"🧲",shield:"🛡️",sip:"🔁"}[e],"rgba(0,0,0,0)","#ffffff",128,128,"Apple Color Emoji"),transparent:!0,depthWrite:!1}));c.scale.setScalar(.8),c.position.y=1.1,a.add(c);const h=new I(new Un(.75,.06,8,32),new lt({color:16777215}));h.position.y=1.1,h.name="ring",a.add(h);break}case"scooter":{if(!vt){const b=by(Lt,yi[t%yi.length]),g=new Sn().setFromObject(b.obj);b.obj.position.z=.6-g.max.z,a.add(b.obj),b.anim&&(a.userData.anim=b.anim);break}let o=xy??yi[t%yi.length];Ur&&o==="rider"&&zs("rider_xmas")&&(o="rider_xmas");const l=F1(o);if(l){const b=new Sn().setFromObject(l).getSize(new E).z;l.position.z=-b/2+.6,a.add(l);break}if(t%2===0){a.add(hs("auto",1));break}const c=[3108822,14826556,16119285,2274675][t%4],h=new Te({color:c,roughness:.35,metalness:.2}),u=new I(new on(.55,.55,1.5,2,.2),h);u.position.y=.6,a.add(u);const d=new I(new ze(.5,.9,.25),h);d.position.set(0,.95,-.7),a.add(d);for(const b of[-.65,.6]){const g=new I(new Un(.26,.1,8,16),this.mats.dark);g.rotation.y=Math.PI/2,g.position.set(0,.3,b),a.add(g)}const f=new I(new ta(.26,.6,4,8),new Te({color:yn([15909198,6000111,15167313,2792847])}));f.position.set(0,1.45,.15),a.add(f);const p=new I(new Kt(.24,12,10),new Te({color:2238513,roughness:.3}));p.position.set(0,2,.12),a.add(p);break}}return a}burst(e,t=8){for(let n=0;n<t;n++){const i=new js(this.sparkMat.clone());i.material.color.setHex(e),i.scale.setScalar(.32),i.position.copy(this.kip.sprite.position).add(new E(0,1,-.4)),this.scene.add(i),this.sparks.push({m:i,v:new E(Fe(-3,3),Fe(2,5),Fe(-2,1)),life:.5})}}hurt(){this.shake=.35}nudge(e){this.shake=Math.max(this.shake,e)}lastDt=1/60;update(e,t,n,i){this.lastDt=i,this.roadTex.offset.y+=t/10,this.sideTex.offset.y+=t/4,this.grass.uniforms.uScroll.value=(this.grass.uniforms.uScroll.value+t)%230,this.bushes.uniforms.uScroll.value=(this.bushes.uniforms.uScroll.value+t)%230;for(const p of this.props)p.position.z+=t,p.position.z>14&&(p.position.z-=za*Hn,p.visible=!0);this.updateJourney(t,n);for(const p of this.ents.values()){if(!p.userData.gap||!p.visible)continue;const b=p.position.z-12.5,g=p.position.z+1.5;for(const m of this.props)m.position.z>b&&m.position.z<g&&(m.visible=!1);for(const m of this.placed)m.obj.position.z>b-m.len/2&&m.obj.position.z<g+m.len/2&&(m.obj.visible=!1)}for(const p of this.overhead)p.position.z+=t,p.position.z>14&&(p.position.z-=za*Hn,p.visible=!0);this.speedPass.uniforms.uAmount.value=Math.min(.16,Math.max(0,(e.speed-18)/13)*.07+(e.burstT>0?.09:0)),jn.value.x=Math.sin(e.distance/95)*.0028+Math.sin(e.distance/37)*9e-4,jn.value.y=45e-5,vs.value.set(1.3+Math.sin(e.distance/300)*.7,e.distance,110);const r=this.petals.geometry.attributes.position,a=Math.min(r.count,this.petals.geometry.drawRange.count);for(let p=0;p<a;p++){let b=r.getY(p)-(pn?.15:wt?.55:.9)*i,g=r.getZ(p)+t,m=r.getX(p)+(pn?(7+p%5)*i:Math.sin(n*2+p)*(wt?.02:.01));b<.1&&(b=pn?2.5:9),g>8&&(g-=78),m>18&&(m-=36),r.setXYZ(p,m,b,g)}if(r.needsUpdate=!0,this.snow){const p=this.snow.geometry.attributes.position,b=Math.min(p.count,this.snow.geometry.drawRange.count);for(let g=0;g<b;g++){let m=p.getY(g)-(1.1+g%7*.12)*i,_=p.getZ(g)+t;const M=p.getX(g)+Math.sin(n*.9+g*1.7)*.012+.004;m<0&&(m=12),_>8&&(_-=88),p.setXYZ(g,M>18?M-36:M,m,_)}p.needsUpdate=!0}for(const p of this.clouds)p.position.x=(p.position.x+i*1.5+180)%360-180;this.startLine.position.z+=t,this.startLine.visible=this.startLine.position.z<14,this.train&&(this.train.position.z+=t*.2+i*26,this.train.position.z>60&&(this.train.position.z=-260-Math.random()*120)),this.ambient(t,n,i);const o=new Set;for(const p of e.ents){if(p.done&&p.kind!=="gate"&&p.kind!=="chasm")continue;o.add(p.id);let b=this.ents.get(p.id);if(b||(b=this.make(p.kind,p.variant,p.kind==="chasm"?String(bo(e.level)):p.kind==="gate"?p.asset??"fd":""),b.userData.kind=p.kind,this.ents.set(p.id,b),Ha(b),this.scene.add(b)),p.kind==="scooter"){const g=p.lane*bi;b.position.set(b.userData.placed?b.position.x+(g-b.position.x)*Math.min(1,i*4):g,0,-p.z),b.userData.placed=!0,b.userData.half===void 0&&(b.userData.half=new Sn().setFromObject(b).getSize(new E).z/2);const m=p.done||Math.abs(p.lane-e.laneX)<.6;b.visible=m?p.z>-1.2:p.z+b.userData.half>-6.6}else b.position.set(p.lane*bi,0,-p.z);if(b.userData.anim?.(n,b),p.kind==="coin"){const g=b.getObjectByName("spin");g.rotation.z=n*4+p.id,g.position.y=.85+Math.sin(n*5+p.id)*.08}if(p.kind==="magnet"||p.kind==="shield"||p.kind==="sip"){const g=b.getObjectByName("ring");g.rotation.y=n*3,b.position.y=Math.sin(n*4+p.id)*.15}if(b.scale.setScalar(e.spot?.id===p.id?1+Math.sin(n*8)*.06:1),p.kind==="gate"){const g=b.getObjectByName("glow");g.material.opacity=p.done?.6:.22+Math.sin(n*6)*.08,g.visible=p.z>-.4}}for(const[p,b]of this.ents)o.has(p)||(b.visible=!1,this.scene.remove(b),(this.pools[b.userData.kind]??=[]).push(b),this.ents.delete(p));const l=e.laneX*bi,c=Kd(e);this.kip.tick(n),this.kip.sprite.position.set(l,c+.05+Math.abs(Math.sin(n*11))*.06*e.timeScale,0),this.kip.sprite.material.rotation=(e.lane-e.laneX)*-.3-jn.value.x*120,this.kip.sprite.material.color.setHex(e.hurtT>0&&Math.floor(n*20)%2?16746632:16777215),this.kipShadow.position.x=l,this.kipShadow.scale.setScalar(1-c*.25);const h=1-e.gap;this.melt.tick(n),this.melt.sprite.position.set(l*.55-1.3*Math.sign(l||1)+Math.sin(n*1.7)*.35,-1.9+h*1+Math.sin(n*3)*.08,4.6-h*1.2),this.meltLight.position.copy(this.melt.sprite.position).add(new E(0,1.5,0)),this.meltLight.intensity=1.5+h*7;for(const p of this.sparks)p.life-=i,p.v.y-=9*i,p.m.position.addScaledVector(p.v,i),p.m.material.opacity=Math.max(0,p.life/.5);for(const p of this.sparks.filter(b=>b.life<=0))this.scene.remove(p.m),p.m.material.dispose();this.sparks=this.sparks.filter(p=>p.life>0),this.shake=Math.max(0,this.shake-i);const u=this.shake*.5;if(this.intro<1){const p=this.intro,b=p*p*p*(p*(p*6-15)+10),g=Math.PI*(1-b),m=7.4-Math.sin(g)*1.5-b*.9;this.camera.position.set(l*(.55*b)+Math.sin(g)*m*.6,2.1+b*.65,Math.cos(g)*m);const _=new E(l*(.4*b),1.1+b*.1,-10*b+(1-b)*1.5);this.camera.lookAt(_);const M=Math.cos(g),v=1,x=Jr.smoothstep(M,-.12,.12);this.whip=Math.exp(-((M/.32)**2)),this.speedPass.uniforms.uAmount.value=Math.max(this.speedPass.uniforms.uAmount.value,this.whip*.6),this.kipFront.visible=x<.999,this.kip.sprite.visible=x>.001,this.kipFront.material.opacity=1-x,this.kip.sprite.material.opacity=x,this.kipFront.position.copy(this.kip.sprite.position),this.kipFront.scale.set(1.75*(242/354)*v,1.75,1),this.kip.sprite.scale.x=this.kipBackW*v;const y=3.6+(4.6-3.6)*b,A=.1+(-1.9-.1)*b,C=3.6+(2.6-3.6)*b;this.melt.sprite.position.set(l+(2.1+Math.sin(n*1.5)*.3)*(1-b)-1.3*b,A,y),this.melt.sprite.scale.set(C*1.595,C,1)}else{this.kipFront.visible=!1,this.kip.sprite.visible=!0,this.kip.sprite.material.opacity=1,this.kip.sprite.scale.x=this.kipBackW,this.melt.sprite.scale.set(2.6*1.595,2.6,1),this.camera.position.set(l*.55+Fe(-u,u),2.75+Fe(-u,u),6.5);const p=new E(l*.4,1.2,-10);if(this.focusK>0&&this.focusObj){const b=this.focusK*this.focusK*(3-2*this.focusK),g=this.focusObj.position;this.camera.position.y+=b*2.5,this.camera.position.x+=b*Math.sign(g.x||1)*1.5,p.lerp(new E(g.x*.8,7,g.z),b*.85)}this.camera.lookAt(p),this.camera.rotation.z+=jn.value.x*70+(e.lane-e.laneX)*.03,e.burstT>0&&(this.camera.position.y-=.5)}const d=(this.camera.aspect<.8?74:60)+(e.speed-16)*.5;Math.abs(this.camera.fov-d)>.05&&(this.camera.fov=d,this.camera.updateProjectionMatrix());const f=e.spot?e.ents.find(p=>p.id===e.spot.id):void 0;this.halo.visible=!!f,f&&e.spot&&(this.halo.position.set(f.lane*bi,.06,-f.z),this.halo.material.color.setHex(Dl[e.spot.spot].good?2278750:15680580),this.halo.scale.setScalar(1+Math.sin(n*7)*.12)),this.draw(n)}draw(e){this.adapt(this.lastDt),this.grade.uniforms.uTime.value=e%10,this.sunV.copy(Rd).multiplyScalar(300).add(this.camera.position).project(this.camera);const t=this.rays.uniforms;t.uSun.value.set(this.sunV.x*.5+.5,this.sunV.y*.5+.5),t.uAspect.value=this.camera.aspect;const n=Math.max(Math.abs(this.sunV.x),Math.abs(this.sunV.y));t.uAmt.value=(this.camera.aspect<.8?.55:1)*(this.sunV.z<1?1-Jr.smoothstep(n,1.1,1.8):0),this.grass.uniforms.uTime.value=e%1e3,this.bushes.uniforms.uTime.value=e%1e3,this.quality<=1?this.renderer.render(this.scene,this.camera):this.composer.render()}idle(e,t){const n=8*t;this.roadTex.offset.y+=n/10,this.sideTex.offset.y+=n/4,this.grass.uniforms.uScroll.value=(this.grass.uniforms.uScroll.value+n)%230,this.bushes.uniforms.uScroll.value=(this.bushes.uniforms.uScroll.value+n)%230;for(const i of[...this.props,...this.overhead])i.position.z+=n,i.position.z>14&&(i.position.z-=za*Hn);this.ambient(n,e,t),this.kip.tick(e*.6),this.kip.sprite.position.set(0,.05,0),this.melt.tick(e),this.melt.sprite.position.set(Math.sin(e)*.8,-1.6,4.6),this.meltLight.intensity=6,this.camera.position.set(Math.sin(e*.2)*1.2,3.6,7.8),this.camera.lookAt(0,1.4,-10),jn.value.x=Math.sin(e*.25)*7e-4,this.draw(e)}clear(){this.planJourney();for(const e of this.props)e.visible=!0;this.startLine.position.z=-3;for(const[,e]of this.ents)e.visible=!1,this.scene.remove(e),(this.pools[e.userData.kind]??=[]).push(e);this.ents.clear()}}const Nd="https://x.com/mRoyisRoyal",Cy="https://www.linkedin.com/in/milind-roy",Py=location.origin+location.pathname,Ud=["Cash left idle loses value every year. That is inflation, The Melt.","Investing early beats investing more later. Time does the heavy lifting.","A SIP (a little every month) builds the habit and smooths out market ups and downs.","Fees look tiny but compound too, against you. Always check them.",'"Hot tips" and "70% off" are designed to make you act fast. Slow down.',"Growth on growth is compounding: the longer it runs, the faster it snowballs."],$=s=>document.getElementById(s),fh=$("game");ih.onProgress=(s,e,t)=>{const n=Math.round(e/Math.max(t,1)*100),i=document.getElementById("load-fill");i&&(i.style.width=`${n}%`);const r=document.getElementById("load-text");r&&(r.textContent=`${n<50?"Packing Kip's backpack…":n<90?"Waking up The Melt…":"Ready, set…"} ${n}%`)};const Ly=new Promise(s=>{ih.onLoad=()=>s(),window.setTimeout(s,6e3)});Jx();const rp=k1();await Promise.race([rp,new Promise(s=>window.setTimeout(s,2500))]);const Je=new Ry(fh);Je.onWorm=s=>{Wt.rumble(1-s/140),oe&&!oe.over&&Gn("worm","🪱 A sandworm! Like inflation, it moves unseen under the surface.")};window.__world=Je;await Je.warmup();rp.then(()=>Je.warmup());const ln=new URLSearchParams(location.search),ap=Number(ln.get("seed"))||0,qr=Number(ln.get("score"))||0,wl=(ln.get("from")??"").slice(0,20),$n=ap||Lp(),Pi=ln.has("demo"),op=`btm-best-${$n}`,fo=()=>{try{return Number(localStorage.getItem(op))||0}catch{return 0}},Iy=s=>{try{localStorage.setItem(op,String(s))}catch{}};let Jt=!1;try{Jt=localStorage.getItem("btm-sound")==="off"}catch{}const cp={};for(const s of["coin","bank","hit","melt","celebrate","wrong","correct"])cp[s]=new Audio(`${s}.mp3`);const Wt=new G1;window.__music=Wt;const qt=(s,e=1)=>{if(Jt||Wt.sfx(s,e))return;const t=cp[s].cloneNode();t.volume=e,t.play().catch(()=>{})};for(const s of["pointerdown","touchend","keydown"])window.addEventListener(s,()=>Jt?Wt.resume():Wt.unlock(["coin","bank","hit","melt","celebrate","wrong","correct"]),{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden||Wt.resume()});const Ga=new Map;let kd=0;function Dy(s){for(const e of s.ents){if(e.kind!=="scooter"||e.done)continue;const t=Ga.get(e.id);if(Ga.set(e.id,e.z),t===void 0||!(t>.4&&e.z<=.4))continue;const n=Math.abs(e.lane-s.laneX);n>.55&&n<1.45&&(Wt.whoosh(Math.sign(e.lane-s.laneX)*.7),Je.nudge(.12),performance.now()-kd>2500&&(kd=performance.now(),Rn("CLOSE CALL!","#2f6fd6")))}Ga.size>200&&Ga.clear()}const lp=$("music-toggle"),Za=$("hud-mute"),hp=()=>{lp.textContent=Jt?"🔇 SOUND OFF":"🔊 SOUND ON",Za.textContent=Jt?"🔇":"🔊",Za.setAttribute("aria-label",Jt?"Sound off: tap to turn on":"Sound on: tap to mute"),Za.classList.toggle("off",Jt)};hp();const ph=()=>{Jt=!Jt;try{localStorage.setItem("btm-sound",Jt?"off":"on")}catch{}hp(),Jt?Wt.stop():oe&&!oe.over&&!bs&&Wt.start()};lp.addEventListener("click",ph);Za.addEventListener("pointerdown",s=>{s.stopPropagation(),ph()});const na=$("hud"),bn=$("start"),mh=$("end"),up=()=>matchMedia("(pointer: coarse) and (max-width: 600px)").matches,Va=$("toast"),$i=$("hint");let Fd=0;const Rn=(s,e)=>{Va.textContent=s,Va.style.color=e,Va.classList.add("show"),clearTimeout(Fd),Fd=window.setTimeout(()=>Va.classList.remove("show"),750)};$("best-line").textContent=fo()?`Your best on this track: ₹${fo()}`:"";if(ap&&qr){const s=$("challenge-line");s.textContent=`⚔️ ${wl||"A friend"} banked ₹${qr} on this track. Beat it!`,s.classList.remove("hidden")}let oe=null,ei=null,eo={level:1,outcome:"none"},Tl=0,zr=0,El=!1;const _i=$("story"),Ny=[[.4,"Kip’s town ran on coins. Every coin went a long way."],[4.2,"Then <b>THE MELT</b> came: inflation. It quietly ate the value of everyone’s money."],[9.6,"Casinos, “easy loans” and 70% sales lured people in."],[12.2,"One small tortoise decided to fight back."],[15.4,"Your mission: save enough to cross every broken bridge."]],po=()=>window.innerHeight>window.innerWidth;function Uy(){const s=$("story-video"),e=po()?"intro_m.mp4":"intro.mp4";s.src.endsWith(e)||(s.preload="auto",s.src=e,s.load())}new URLSearchParams(location.search).has("demo")||Uy();function gh(s,e=!1){const t=$("story-video"),n=$("story-cap"),i=Ny,r=po()?"intro_m.mp4":"intro.mp4";t.src.endsWith(r)||(t.src=r),_i.classList.remove("hidden"),bn.classList.add("hidden");let a=-1,o=!1;_i.classList.remove("out"),t.classList.remove("in"),_i.querySelector(".story-slides")?.remove(),t.style.display="";let l=0;window.setTimeout(()=>{!o&&t.currentTime<.2&&f()},5e3),t.volume=1;const c=()=>{o||(o=!0,clearTimeout(l),t.ontimeupdate=null,t.onended=null,n.classList.remove("on"),_i.classList.add("out"),window.setTimeout(()=>{t.pause(),_i.classList.add("hidden"),_i.classList.remove("out"),s()},600))};t.onplaying=()=>t.classList.add("in"),t.ontimeupdate=()=>{t.duration&&(t.volume=Math.max(0,Math.min(1,(t.duration-t.currentTime)/.8)));let p=-1;for(let b=0;b<i.length;b++)t.currentTime>=i[b][0]&&(p=b);p!==a&&(a=p,n.classList.remove("on"),p>=0&&window.setTimeout(()=>{n.innerHTML=i[p][1],n.classList.add("on")},180))},t.onended=c,t.onerror=c,t.currentTime=0;const h=$("story-sound"),u=()=>{if(!Jt){t.muted=!1,h.classList.add("hidden");for(const p of["pointerdown","keydown","touchstart"])window.removeEventListener(p,u,!0)}};h.onclick=p=>{p.stopPropagation(),u()},t.muted=Jt,h.classList.add("hidden");const d=()=>t.play().catch(()=>{if(t.muted=!0,!Jt){h.classList.remove("hidden");for(const p of["pointerdown","keydown","touchstart"])window.addEventListener(p,u,{capture:!0})}t.play().catch(f)});function f(){if(o)return;t.pause(),t.style.display="none",h.classList.add("hidden");const p=document.createElement("div");p.className="story-slides",_i.insertBefore(p,_i.firstChild);const b=po()?"m":"d",g=m=>{if(o)return;if(m>=i.length)return c();const _=document.createElement("img");_.src=`story/${b}${m+1}.jpg`,_.alt="",p.appendChild(_),requestAnimationFrame(()=>_.classList.add("on"));const M=p.querySelectorAll("img");M.length>2&&M[0].remove(),n.classList.remove("on"),window.setTimeout(()=>{n.innerHTML=i[m][1],n.classList.add("on")},250),l=window.setTimeout(()=>g(m+1),3600)};g(0)}if(t.readyState>=4)d();else{let p=!1;const b=()=>{p||(p=!0,d())};t.addEventListener("canplaythrough",b,{once:!0}),window.setTimeout(b,3e3)}$("story-skip").onclick=p=>{p.stopPropagation(),c()}}$("story-replay").addEventListener("click",()=>gh(()=>bn.classList.remove("hidden")));let Xn=0;const dp=3.2,Xs=$("countdown");let Al="";function ky(){const s=Xn>2.2?"3":Xn>1.2?"2":Xn>.25?"1":"GO!";s!==Al&&(Al=s,Xs.textContent=s,Xs.classList.remove("pop"),Xs.offsetWidth,Xs.classList.add("pop"),qt(s==="GO!"?"bank":"coin",.6))}function Fy(){let s=!0;try{s=localStorage.getItem("btm-story")==="done",localStorage.setItem("btm-story","done")}catch{}sa()}function sa(){ei=null,si("run_start",{seed:$n}),Je.clear();let s=!0;oe&&oe.spotsSeen.length>=4&&vh();try{s=localStorage.getItem("btm-walkthrough")!=="done"}catch{}oe=Yd($n,!!ln.has("walk")),Tl=0,zr=0;try{El=localStorage.getItem("btm-walkthrough")==="done"}catch{El=!1}bn.classList.add("hidden"),mh.classList.add("hidden"),na.classList.remove("hidden"),Xn=Pi?0:dp,Al="",Xs.classList.toggle("hidden",Xn<=0),Jt||Wt.start()}const Od={fd:{name:"Bank FD",good:"Fixed interest and very safe. Bank deposits are insured up to ₹5 lakh per bank.",risk:"Grows slowly: after tax it barely beats inflation. Breaking it early costs a penalty."},mf:{name:"Mutual fund (SIP)",good:"A manager spreads your money over many companies. A monthly SIP builds the habit and averages out the ups and downs.",risk:"Its value moves with the market and it charges a yearly fee. Best held for years, not months."},bond:{name:"Bonds",good:"You lend to the government or a company and get fixed interest. Steadier than stocks.",risk:"A company can fail to pay you back, and bond prices drop when interest rates rise."},equity:{name:"Stocks",good:"You own a slice of a company. Over many years, shares have grown faster than almost anything else.",risk:"Prices swing a lot and one company can crash. Spread your money out and stay in for the long run."},reit:{name:"REIT",good:"Earn rent from offices and malls without buying a building. Pays out regular income.",risk:"Moves with the property market and interest rates. Fewer choices than stocks."},fno:{name:"F&O bets",good:"Futures and options let you bet big on price moves with little money down.",risk:"That leverage cuts both ways. SEBI found about 9 in 10 people who trade F&O lose money. It’s closer to gambling than investing."},aif:{name:"AIF",good:"Private funds (startups, private loans) that most people can’t get into. Can add variety to a big portfolio.",risk:"In real life the minimum is ₹1 crore, your money is locked for years, and it’s hard to sell."}},Bd={melt:{name:"The Melt (inflation)",info:"Cash sitting idle buys less every year as prices rise (about 5–6% a year in India). Invest it so it grows faster than prices."},sale:{name:"Impulse buys",info:"SALE signs make you spend on things you never planned to buy. Try waiting 24 hours before you buy."},fee:{name:"Fees and charges",info:"Late fees, penalties and hidden charges add up. Pay on time and read the fine print."},scooter:{name:"Emergencies",info:"Life throws surprise bills at you: repairs, hospital visits. An emergency fund and insurance soften the hit."},fno:{name:"F&O losses",info:"Money lost on leveraged bets. Only risk what you could afford to lose completely."}},Gs=s=>"₹"+Math.round(s).toLocaleString("en-IN");function Oy(s){const e=$("money-report"),t=Object.keys(Od).map(l=>({k:l,v:s.holdings[l]??0,put:s.invested[l]??0})).filter(l=>l.v>=.5||l.put>=.5),n=t.reduce((l,c)=>l+c.v,0),i=Object.keys(Bd).map(l=>({k:l,v:l==="melt"?s.melted:s.lost[l]})).filter(l=>l.v>=.5),r=i.reduce((l,c)=>l+c.v,0);if(!t.length&&!i.length){e.classList.add("hidden");return}e.classList.remove("hidden"),$("mr-net").textContent=`Saved ${Gs(n+s.pocket)} · leaked ${Gs(r)}`;const a=Math.max(1,...t.map(l=>l.v));$("mr-assets").innerHTML=t.length?t.sort((l,c)=>c.v-l.v).map(l=>{const c=Od[l.k],h=n>0?Math.round(l.v/n*100):0,u=l.put>0?Math.round((l.v-l.put)/l.put*100):0,d=h<1?"<1%":`${h}%`,f=l.put>0?`<small>${u>=0?"+":"−"}${Math.abs(u)}% · ${d} of savings</small>`:`<small>${d}</small>`;return`<details class="mr-row${l.k==="fno"||l.k==="equity"||l.k==="aif"?" risky":""}"><summary><span class="n">${c.name}</span><span class="v">${Gs(l.v)}${f}</span><span class="mr-bar"><i style="width:${Math.max(3,l.v/a*100)}%"></i></span></summary><p class="mr-info"><b>Why it’s good:</b> ${c.good}<br><b class="r">The risk:</b> ${c.risk}${l.put>0?`<br>You put in ${Gs(l.put)}; it’s worth ${Gs(l.v)} now.`:""}</p></details>`}).join(""):'<p class="mr-empty">You didn’t invest anything this run. Run through a green INVEST gate to put your coins to work.</p>';const o=Math.max(1,...i.map(l=>l.v));$("mr-leaks").innerHTML=i.length?i.sort((l,c)=>c.v-l.v).map(l=>{const c=Bd[l.k];return`<details class="mr-row leak"><summary><span class="n">${c.name}</span><span class="v">−${Gs(l.v)}</span><span class="mr-bar"><i style="width:${Math.max(3,l.v/o*100)}%"></i></span></summary><p class="mr-info">${c.info}</p></details>`}).join(""):'<p class="mr-empty">Nothing leaked. Spotless run!</p>'}function Rl(s){Wt.stop(),ni=0,bh.classList.add("hidden"),$i.classList.add("hidden");const e=Vs(s);si("run_end",{level:s.level,score:e,outcome:s.outcome??"none",world:Lt});const t=e>fo(),n=Math.max(fo(),e);$("new-best").classList.toggle("hidden",!t||e<=0),Wy(s),Mh(e),Iy(n);const i=s.outcome==="caught"||s.outcome==="fell",r=s.outcome==="fell";qt(i?"melt":"celebrate",.8),$("end-kicker").textContent=r?`FELL AT THE LEVEL ${s.level} JUMP`:i?`CAUGHT BY THE MELT · LEVEL ${s.level}`:"RUN COMPLETE",$("end-title").textContent=r?"Not enough saved!":i?"The Melt got you!":"You outran The Melt!",$("end-score").textContent=e.toLocaleString("en-IN");const a=Ip(s);$("end-line").textContent=r?`You needed ₹${bo(s.level)} saved this stage but had ₹${Math.round(s.levelSaved)}. Impulse buys and fees ate the difference. An emergency fund is what gets you over life’s gaps.`:i?`You reached level ${s.level}. Bank coins sooner: idle cash is what The Melt feeds on.`:a>0?`Your banked coins grew ${a}% more than the coins you grabbed. That’s compounding beating inflation.`:`The Melt ate ₹${Math.round(s.melted)} of idle cash. Bank at the green INVEST gates to keep it growing.`,$("end-level").textContent=`LEVEL ${s.level}`,Oy(s),$("end-tip").textContent=Ud[Math.floor(Math.random()*Ud.length)];let o=!0;try{o=localStorage.getItem("btm-reflected")==="1"}catch{}$("reflect").classList.toggle("hidden",o),$("end-tip-row").classList.toggle("hidden",!o),eo={level:s.level,outcome:s.outcome??"none"},qr&&($("end-kicker").textContent=e>qr?`YOU BEAT ${(wl||"YOUR FRIEND").toUpperCase()}! 🏆`:`${(wl||"YOUR FRIEND").toUpperCase()} STILL LEADS (₹${qr})`),$("submit").classList.toggle("hidden",e<=0),$("rank").classList.add("hidden"),na.classList.add("hidden"),window.setTimeout(()=>mh.classList.remove("hidden"),i?900:400)}let to=new Set;try{to=new Set(JSON.parse(localStorage.getItem("btm_nudges")??"[]"))}catch{}let Ac=0;function Gn(s,e){if(to.has(s)||Pi)return;const t=performance.now();if(document.querySelector(".big-banner")||ni>0)return void window.setTimeout(()=>Gn(s,e),700);if(t<Ac)return void window.setTimeout(()=>Gn(s,e),Ac-t+150);to.add(s);try{localStorage.setItem("btm_nudges",JSON.stringify([...to]))}catch{}Ac=t+2800,$i.textContent=e,$i.classList.remove("hidden"),window.setTimeout(()=>$i.classList.add("hidden"),2600)}const By={fd:"🏦 Bank FD: very safe, grows slowly and steadily.",mf:"📊 Mutual Fund: many investments in one. Steady growth, better than an FD.",bond:"📜 Bonds: you lend to a company or the government. Safe, a bit more than an FD.",equity:"📈 Stocks: a share of a company. Grows most over time, but the value wobbles.",reit:"🏢 REIT: own a slice of buildings and earn their rent.",fno:"⚠️ F&O is a bet, not an investment: about 9 in 10 traders lose money.",aif:"💎 AIF: big-money funds with the best returns, only for large savers."};function fp(s){for(const e of s.events.splice(0))switch(e.kind){case"coin":qt("coin",.5),Je.burst(16766282,5),s.coins>=3&&Gn("coin","🪙 Idle coins slowly melt. Bank them at a green INVEST gate!");break;case"bank":qt("bank",.9),Je.burst(6156968,14),Rn(e.amount?`+₹${e.amount} → ${Wa[e.asset??"fd"].label}`:"NOTHING TO BANK","#148a55"),e.amount&&e.asset&&Gn("asset_"+e.asset,By[e.asset]),e.amount&&qs("gate"),navigator.vibrate?.(30);break;case"sale":qt("hit",.8),Je.hurt(),Rn(`IMPULSE BUY −₹${e.amount}`,"#e23c3c"),qs("sale"),navigator.vibrate?.(80);break;case"scooter":qt("hit",.8),Je.hurt(),Rn(`CRASH! −₹${e.amount}`,"#e23c3c"),Gn("crash",Lt==="forest"?"🐗 Bumps cost coins. Swerve, or swipe ↑ to hop over logs and boars.":Lt==="desert"?"🌵 Bumps cost coins. Swerve, or swipe ↑ to hop tumbleweeds and tortoises.":"🛵 Crashes cost coins. Swerve, or swipe ↑ to hop over bikes and cars."),navigator.vibrate?.(80);break;case"fee":qt("wrong",.8),Je.hurt(),Rn(`FEE −₹${e.amount}`,"#e23c3c"),qs("fee"),navigator.vibrate?.(50);break;case"fno":e.win?(qt("celebrate",.6),Rn(`F&O BET WON +₹${e.amount}`,"#b8862a")):(qt("wrong",.8),Je.hurt(),Rn(`F&O BET LOST −₹${Math.abs(e.amount??0)}`,"#e23c3c"),navigator.vibrate?.(60)),Gn("fno_result",e.win?"🎲 Lucky this time. Most F&O bets lose: SEBI found ~9 in 10 traders lose money.":"🎲 That’s F&O: most bets lose. Safer gates grow your money for sure.");break;case"aifMin":qt("wrong",.5),Rn(`AIF NEEDS ₹${e.amount}+ TO ENTER`,"#b8862a"),Gn("aif_min","💎 AIFs only accept big investors. Save more before you aim for one.");break;case"combo":qt("correct",.9),(e.amount===3||!up())&&Cl(`${e.amount}X`,e.amount===3?"COIN STREAK!":"COMBO!");break;case"leap":Gn("leap","🌉 Your Jump Fund carried you over! Each level needs a bigger fund."),Wt.sting(),qt("celebrate",.7),Je.burst(4906624,24),Rn("JUMP CLEARED! 🏦","#148a55");break;case"levelUp":{const t=Ml[Lt]??uo,n=t[(e.amount-1)%t.length];window.setTimeout(()=>Cl(`LEVEL ${e.amount}`,`${n.emoji} ${n.name}`),900);break}case"fell":qt("melt",.9),Rl(s);break;case"booster":{qt("correct",.8),Je.burst(10147839,12);const t=e.booster;Gn("b_"+t,{magnet:"🧲 Magnet: pulls in coins from every lane for a few seconds.",shield:"🛡️ FD Shield: your savings are protected from the next hit.",sip:"🔁 SIP: banks your coins automatically, every second."}[t]),Rn({magnet:"🧲 COIN MAGNET!",shield:"🛡️ FD SHIELD!",sip:"🔁 SIP AUTO-BANK!"}[t],t==="magnet"?"#e23c3c":t==="shield"?"#2f6fd6":"#0f766e"),t==="sip"&&qs("sip");break}case"blocked":qt("bank",.7),Rn("🛡️ SHIELD SAVED YOU!","#2f6fd6"),Gn("blocked","🛡️ Your FD Shield absorbed the hit. Savings protected!");break;case"autoBank":qt("bank",.4),e.amount&&Rn(`SIP +₹${e.amount}`,"#0f766e");break;case"spot":Gy(s),s.spotsSeen.length>=Object.keys(Dl).length&&vh(),qt("correct",.35);break;case"caught":case"finished":Rl(s);break}}let zd=0;function Cl(s,e){if(ni>0||!Io.classList.contains("hidden")||!$i.classList.contains("hidden")){window.setTimeout(()=>Cl(s,e),600);return}na.querySelectorAll(".big-banner").forEach(n=>n.remove());const t=document.createElement("div");t.className="big-banner",t.innerHTML=`${s}<small></small>`,t.querySelector("small").textContent=e,na.appendChild(t),clearTimeout(zd),zd=window.setTimeout(()=>t.remove(),1500),window.setTimeout(()=>t.remove(),1600)}const Rc=[[.8,"Swipe ← → to move · ↑ to jump"]];function zy(s){oe?.walkthrough||oe?.spot||El||zr<Rc.length&&s>=Rc[zr][0]&&($i.textContent=Rc[zr][1],$i.classList.remove("hidden"),zr++,window.setTimeout(()=>$i.classList.add("hidden"),2600))}const Hd={bank:{good:!0,title:"Bank → Investing",chain:["🪙 Pocket money","🏦 Bank account","📈 Index fund"],line:"Your bank account is the doorway: from it you invest, and invested money grows faster than The Melt."},casino:{good:!1,title:"Hot tip → Casino",chain:["📱 “100x hot tip!”","🎰 Gamble it","🫠 Money melts"],line:"Hot tips pull you into gambling. The house always wins."},mall:{good:!1,title:"SALE → Easy loan",chain:["🛍️ 70% OFF","💳 Buy on EMI","💸 Pay back 3x"],line:"Cheap today on credit means far more tomorrow."},gate:{good:!0,title:"Investing protects you",chain:["🪙 Idle coins","🟩 INVEST gate","📈 Grows, Melt-proof"],line:"Idle money melts. Banked money grows every second."},sale:{good:!1,title:"Impulse buy",chain:["🛍️ SALE stall","🪙 Coins spent","🫠 Melt closer"],line:"Things you didn’t plan to buy eat your savings."},fee:{good:!1,title:"Fees add up",chain:["🧾 Small fee","🔁 Every year","📉 Big bite"],line:"A 2% fee looks tiny but takes a big share over a lifetime."},sip:{good:!0,title:"SIP: invest on autopilot",chain:["🔁 Monthly SIP","🏦 Auto-banks","📈 Compounds"],line:"A little invested every month, without thinking, beats timing the market."}};if(ln.has("tips"))try{localStorage.removeItem("btm-walkthrough"),localStorage.removeItem("btm_lessons")}catch{}const Cc=new Set(JSON.parse(localStorage.getItem("btm_lessons")??"[]"));let ni=0;const pp=2.4,bh=$("lesson");function qs(s,e=null){if(Cc.has(s)||ni>0||Hr||!Hd[s])return;if(document.querySelector(".big-banner")){window.setTimeout(()=>qs(s,e&&e.position.z<-8?e:null),400);return}Cc.add(s);try{localStorage.setItem("btm_lessons",JSON.stringify([...Cc]))}catch{}const t=Hd[s];bh.className=`lesson ${t.good?"good":"bad"}`,$("lesson-title").textContent=t.title,$("lesson-line").textContent=t.line;const n=$("lesson-chain");n.replaceChildren(),t.chain.forEach((i,r)=>{if(r){const o=document.createElement("i");o.textContent="→",o.style.animationDelay=`${r*.45-.1}s`,n.append(o)}const a=document.createElement("span");a.textContent=i,a.style.animationDelay=`${r*.45}s`,n.append(a)}),Je.focusObj=e,ni=pp,qt(t.good?"correct":"wrong",.6)}function Hy(s){if(ni<=0)return 1;ni-=s;const e=1-ni/pp,t=Math.min(1,e/.12,(1-e)/.18);return Je.focusK=Je.focusObj?Math.max(0,t):0,ni<=0?(bh.classList.add("hidden"),Je.focusK=0,Je.focusObj=null,1):1-.65*Math.max(0,t)}function vh(){try{localStorage.setItem("btm-walkthrough","done")}catch{}}const Io=$("spot");let Pl=0;function Gy(s){if(!s.spot)return;const e=Dl[s.spot.spot];Io.className=`spot ${e.good?"good":"bad"}`,$("spot-badge").textContent=e.good?"✓ GOOD":"✗ BAD",$("spot-title").textContent=e.title,$("spot-line").textContent=e.line,$("spot-move").textContent=`👉 ${e.move}`,clearTimeout(Pl),Pl=window.setTimeout(()=>_r(!0),up()?3e3:3600)}function _r(s){clearTimeout(Pl),Io.classList.add("hidden"),s&&oe&&Np(oe)}Io.addEventListener("pointerdown",s=>{s.stopPropagation(),_r(!0)});$("spot-skip").addEventListener("pointerdown",s=>{s.stopPropagation(),_r(!1),oe&&Up(oe),vh()});function Vy(s){for(const e of["magnet","shield","sip"]){const t=$(`b-${e}`),n=s.boost[e];t.classList.toggle("hidden",n<=0),n>0&&(t.querySelector("i").style.width=`${n/Vd[e]*100}%`)}}let bs=!1;const _h=$("pause");function xh(s){!oe||oe.over||(bs=s,_h.classList.toggle("hidden",!s),s?Wt.stop():Jt||Wt.start(),go=performance.now())}$("pause-btn").addEventListener("pointerdown",s=>{s.stopPropagation(),xh(!0)});$("resume").addEventListener("click",()=>xh(!1));$("restart").addEventListener("click",()=>{bs=!1,_h.classList.add("hidden"),sa()});$("menu").addEventListener("click",()=>{bs=!1,_h.classList.add("hidden"),Wt.stop(),oe=null,Je.clear(),na.classList.add("hidden"),bn.classList.remove("hidden")});function Ll(){oe&&Fp(oe)&&(Wt.sting(),document.body.classList.add("bursting"),window.setTimeout(()=>document.body.classList.remove("bursting"),2200))}$("boost-btn").addEventListener("pointerdown",s=>{s.stopPropagation(),Ll()});window.addEventListener("keydown",s=>{if(!oe||oe.over){(s.key==="Enter"||s.key===" ")&&!bn.classList.contains("hidden")&&sa();return}if(s.key==="p"||s.key==="Escape"){xh(!bs);return}if(s.key==="m"){ph();return}if(!bs){if(oe.spot&&_r(!0),s.key==="Shift"||s.key==="b"){Ll();return}if(s.key==="ArrowLeft"||s.key==="a")wi(oe,"left");else if(s.key==="ArrowRight"||s.key==="d")wi(oe,"right");else if(s.key===" "&&oe.boostMeter>=1)Ll();else if(s.key==="ArrowUp"||s.key==="w"||s.key===" ")wi(oe,"jump");else return;s.preventDefault()}});let Ln=null;fh.addEventListener("pointerdown",s=>{s.isPrimary&&(Ln={x:s.clientX,y:s.clientY,used:!1})});window.addEventListener("pointercancel",()=>Ln=null);window.addEventListener("contextmenu",s=>s.preventDefault());window.addEventListener("pointermove",s=>{if(!Ln||Ln.used||!oe||oe.over)return;const e=s.clientX-Ln.x,t=s.clientY-Ln.y;Math.max(Math.abs(e),Math.abs(t))<22||(Ln.used=!0,oe.spot&&_r(!0),Math.abs(e)>Math.abs(t)?wi(oe,e>0?"right":"left"):t<0&&wi(oe,"jump"))});window.addEventListener("pointerup",s=>{s.isPrimary&&(Ln&&!Ln.used&&oe&&oe.spot?_r(!0):Ln&&!Ln.used&&oe&&!oe.over&&s.target===fh&&wi(oe,s.clientX<innerWidth/2?"left":"right"),Ln=null)});$("play").addEventListener("click",Fy);const mo=$("board");let ra="";try{ra=localStorage.getItem("btm-name")??""}catch{}const mp=s=>new Date(Date.UTC(Math.floor(s/1e4),Math.floor(s/100)%100-1,s%100)).toLocaleDateString("en-IN",{day:"numeric",month:"short",timeZone:"UTC"});let gp=null,bp=null;const vp=(s,e)=>s.querySelectorAll(".lb-tabs button").forEach(t=>{t.classList.toggle("on",t.dataset.board===e),t.setAttribute("aria-selected",String(t.dataset.board===e))});async function yh(s){mo.classList.remove("hidden");const e=$("board-list");e.innerHTML='<li class="muted">Loading…</li>';try{const t=await Ro($n),n=gp??($f(t)?"all":"today");vp(mo,n),$("board-proof").textContent=ch(t);const i=(n==="all"?t.allTime:t.today).slice(0,25);e.innerHTML=i.length?"":`<li class="muted">${n==="today"?"No scores yet today. Be the first!":"No scores yet. Be the first!"}</li>`,i.forEach((r,a)=>{const o=document.createElement("li");s&&r.name===s&&(o.className="me"),o.innerHTML=`<span class="pos">${a+1}</span><span></span><span>₹${r.score.toLocaleString("en-IN")}</span>`,o.children[1].textContent=r.name,n==="all"&&o.children[1].insertAdjacentHTML("beforeend",`<small>${mp(r.day)}</small>`),e.appendChild(o)})}catch{e.innerHTML='<li class="muted">Couldn’t load the leaderboard. Check your connection.</li>'}}mo.querySelectorAll(".lb-tabs button").forEach(s=>s.addEventListener("click",()=>{gp=s.dataset.board,yh(ra)}));$("board-open").addEventListener("click",()=>yh(ra));$("board-close").addEventListener("click",()=>mo.classList.add("hidden"));$("name").value=ra;$("submit").addEventListener("submit",async s=>{if(s.preventDefault(),!oe)return;const e=oe,t=jx($("name").value);if(!t)return;ra=t;try{localStorage.setItem("btm-name",t)}catch{}const n=$("submit");n.classList.add("hidden");const i=await Wx($n,{name:t,score:Vs(e),coins:e.coins}).catch(()=>!1);i&&si("leaderboard_post",{score:Vs(e)});const r=$("rank");if(r.classList.remove("hidden"),!i){r.textContent="Couldn’t post your score. Try again later.",n.classList.remove("hidden");return}const a=await Ro($n,!0).catch(()=>null),o=h=>h.findIndex(u=>u.name===t&&u.score===Vs(e)&&u.day===$n)+1,l=a?o(a.today):0,c=a?o(a.allTime):0;r.textContent=l?`You’re #${l} today${c?` and #${c} of all time`:""}! 🏆 Tap to see the board.`:"Posted! Tap to see the leaderboard.",Mh(Vs(e),t),r.onclick=()=>yh(t)});$("again").addEventListener("click",sa);$("reflect").addEventListener("submit",async s=>{s.preventDefault();const e=$("reflect-a").value.trim().slice(0,200);if(e.length<2)return;const t=await Yx(e,eo.level,eo.outcome).catch(()=>!1);try{localStorage.setItem("btm-reflected","1")}catch{}si("reflection",{level:eo.level}),$("reflect-note").textContent=t?"Thanks! Now go use it. 🐢":"Thanks! (Couldn’t send it right now.)",$("reflect-a").disabled=!0});{const s=[`MADE BY ${`<a href="${Nd}" target="_blank" rel="noopener">MILIND</a>`}`];s.push(`<a href="${Nd}" target="_blank" rel="noopener">𝕏</a>`),s.push(`<a href="${Cy}" target="_blank" rel="noopener">LINKEDIN</a>`),s.push('<a href="tel:+918777074677">+91 87770 74677</a>'),$("credits").innerHTML=s.join(" · ")}$("end-menu").addEventListener("click",()=>{mh.classList.add("hidden"),oe=null,Je.clear(),bn.classList.remove("hidden")});$("waitlist").addEventListener("submit",async s=>{s.preventDefault();const e=$("wl-note"),t=qx($("wl-contact").value);if(!t){e.textContent="Please enter a valid email or 10-digit mobile number.";return}const n=await Xx(t,"web_game").catch(()=>!1);n&&si("waitlist_join",{kind:t.includes("@")?"email":"phone"}),e.textContent=n?"🎉 You’re on the list! We’ll tell you when Kip launches.":"Couldn’t save that. Please try again later.",n&&($("wl-contact").value="")});async function Mh(s,e){const t=$("live-board");let n;try{n=await Ro($n,!!e)}catch{$("lb-rows").innerHTML='<li class="gap">The global board opens soon. Your best is saved on this device.</li>';return}no={sc:s,postedAs:e};const i=bp??($f(n)?"all":"today");vp(t,i),t.classList.remove("hidden");const r=i==="all"?n.allTime:n.today,a=e?r:[...r,{name:"YOU",score:s,day:$n}].sort((f,p)=>p.score-f.score),o=e?a.findIndex(f=>f.name===e&&f.score===s):a.findIndex(f=>f.name==="YOU"&&f.score===s),l=$("lb-rows");l.innerHTML="";const c=f=>{const p=document.createElement("li");f===o&&(p.className="you"),p.innerHTML=`<span>${f+1}</span><span></span><span>${a[f].score.toLocaleString("en-IN")}</span>`,p.children[1].textContent=f===o&&!e?"YOU · UNSAVED":a[f].name;const b=a[f].day;i==="all"&&b&&f!==o&&p.children[1].insertAdjacentHTML("beforeend",`<small>${mp(b)}</small>`),l.appendChild(p)};for(let f=0;f<Math.min(3,a.length);f++)c(f);if(o>3){const f=document.createElement("li");f.className="gap",f.textContent="⋯",l.appendChild(f)}for(let f=Math.max(3,o-1);f<=Math.min(a.length-1,o+1);f++)c(f);const h=o>0?a[o-1]:null,u=i==="all"?" ALL TIME":" TODAY";$("lb-proj").textContent=o<0?"":`${e?"RANK":"PROJECTED"} #${o+1}${u}${h?` · ${(h.score-s).toLocaleString("en-IN")} PTS BEHIND #${o}`:" · TOP OF THE BOARD! 👑"}`;const d=ch(n);d&&$("lb-proj").insertAdjacentHTML("beforeend",`<small class="lb-proof-end">${d}</small>`)}let no=null;$("live-board").querySelectorAll(".lb-tabs button").forEach(s=>s.addEventListener("click",()=>{bp=s.dataset.board,no&&Mh(no.sc,no.postedAs)}));Pi||Ro($n).then(s=>$("poster-proof").textContent=ch(s)).catch(()=>{});function Wy(s){const e=`${Py}?utm_source=web_game&utm_medium=social&utm_campaign=beat_the_melt`,t=`I reached level ${s.level} (${Vs(s).toLocaleString("en-IN")} pts) in Beat The Melt 🐢💸 How far can your savings take you?`,n=encodeURIComponent(e),i=encodeURIComponent(t);$("sh-wa").onclick=()=>si("share",{method:"whatsapp"}),$("sh-x").onclick=()=>si("share",{method:"x"}),$("sh-wa").href=`https://wa.me/?text=${encodeURIComponent(`${t} ${e}`)}`,$("sh-x").href=`https://x.com/intent/post?text=${i}&url=${n}`,$("sh-copy").onclick=async()=>{try{await navigator.clipboard.writeText(`${t} ${e}`),si("share",{method:"copy"}),$("sh-copy").textContent="Copied ✓",window.setTimeout(()=>$("sh-copy").textContent="Copy link",1600)}catch{}}}function _p(){Je.resize(innerWidth,innerHeight)}window.addEventListener("resize",_p);_p();let go=performance.now(),Gi=0,Il=!1;document.addEventListener("visibilitychange",()=>{Il=document.hidden,Il?Wt.stop():oe&&!oe.over&&!Jt&&Wt.start(),go=performance.now()});function xp(s){requestAnimationFrame(xp);let e=Math.min((s-go)/1e3,.05);if(go=s,!(Il||bs)&&_i.classList.contains("hidden"))if(Gi+=e,oe&&!oe.over&&Xn>0){if(Xn>50)return void Je.update(oe,0,Gi,e);Xn-=e,ky(),Xn<=0&&window.setTimeout(()=>Xs.classList.add("hidden"),450),Je.intro=Math.max(0,Math.min(1,1-(Xn-.3)/(dp-.6))),Je.update(oe,0,Gi,e)}else if(oe&&!oe.over){Je.intro=1;const t=oe.distance;Pi&&Pc(oe);const n=Hy(e);if(e*=n,!oe.spot&&ni<=0){const u=Je.cues.shift();u&&u.obj.position.z<-8&&oe.distance>120&&qs(u.kind,u.obj)}so(oe,e),Dy(oe),Tl+=e,zy(Tl),fp(oe),Je.update(oe,oe.distance-t,Gi,e),$("pocket").textContent=String(Math.round(oe.pocket)),$("banked").textContent=String(Math.round(oe.banked)),$("danger").classList.toggle("hidden",!(oe.gap<.3&&oe.pocket>io)),Vy(oe),$("clock").textContent=`LEVEL ${oe.level}`;const i=bo(oe.level),r=Math.round(oe.levelSaved);$("fund-fill").style.width=`${Math.min(100,r/i*100)}%`,$("fund-txt").textContent=`₹${r} / ₹${i}`,$("fund").classList.toggle("ready",r>=i);const o=Wi-oe.distance%Wi,l=$("jump-warn");l.classList.toggle("hidden",o>110),l.classList.toggle("ok",r>=i),l.textContent=r>=i?`✓ JUMP FUND READY · ${Math.round(o)} m`:`⚠ JUMP IN ${Math.round(o)} m · BANK ₹${i-r} MORE!`;const c=Math.round(oe.speed*3.6);$("speed").textContent=String(c),$("speed-arc").setAttribute("stroke-dashoffset",String(188-Math.min(1,c/160)*188)),$("boost-fill").style.width=`${oe.burstT>0?oe.burstT/2.2*100:oe.boostMeter*100}%`,$("boost-btn").classList.toggle("ready",oe.boostMeter>=1&&oe.burstT<=0);const h=oe.distance%Wi/Wi;$("jm-fill").style.height=`${h*100}%`,$("jm-kip").style.bottom=`${h*100}%`,$("jm-melt").style.bottom=`${Math.max(0,h-(oe.gap*.35+.02))*100}%`,Wt.intensity=Math.min(1,(1-oe.gap)*.9+h*.35)}else if(oe)Je.update(oe,0,Gi,e);else{(!ei||ei.over)&&(Je.clear(),ei=Yd($n+7));const t=ei.distance;Pc(ei),so(ei,e),ei.events.length=0,Je.intro=1,Je.update(ei,ei.distance-t,Gi,e)}}requestAnimationFrame(xp);Pi&&sa();if(ln.has("story")){gh(()=>bn.classList.remove("hidden"));const s=$("story-video");s.muted=!0,s.addEventListener("loadeddata",()=>{s.currentTime=Number(ln.get("story")),s.pause()},{once:!0})}const Hr=Number(ln.get("ff"))||0,Gd=oe;if(Pi&&ln.has("cam")&&Gd){const s=Gd;Xn=99,Je.intro=Number(ln.get("cam")),Je.update(s,0,1,1/60),requestAnimationFrame(()=>Je.update(s,0,1.05,1/60))}if(Pi&&Hr&&oe){const s=oe,e=s.distance;for(let t=0;t<Hr*60&&!s.over;t++)Pc(s),so(s,1/60),t<Hr*60-30?s.events.length=0:fp(s);ln.has("end")&&!s.over&&(s.gap=-1,so(s,1/60)),s.over&&Rl(s),Gi=Hr,Je.update(s,s.distance-e,Gi,1/60),$("pocket").textContent=String(Math.round(s.pocket)),$("banked").textContent=String(Math.round(s.banked))}Promise.all([Ly,document.fonts?.ready]).then(()=>window.setTimeout(()=>{$("loading").classList.add("hidden");let s=!1;try{s=sessionStorage.getItem("btm-skip-story")==="1",sessionStorage.removeItem("btm-skip-story")}catch{}!bn.classList.contains("hidden")&&(Pi||ln.has("nostory")||s)&&Mp(),!Pi&&!ln.has("story")&&!ln.has("nostory")&&!s&&(bn.classList.add("hidden"),si("story_play"),gh(()=>bn.classList.remove("hidden"),!0))},350));const yp=new Image;yp.onload=()=>bn.classList.add("has-art");yp.src="poster.jpg";function Mp(){const s=$("poster-video");if(s.dataset.on)return void s.play().catch(()=>{});s.dataset.on="1",s.src=po()?"trailer_bg_m.mp4":"trailer_bg.mp4",s.addEventListener("playing",()=>bn.classList.add("playing"),{once:!0}),s.play().catch(()=>{})}new MutationObserver(()=>{const s=$("poster-video");bn.classList.contains("hidden")?s.pause():Mp()}).observe(bn,{attributes:!0,attributeFilter:["class"]});{const s=$("world-pick");for(const e of X1){const t=document.createElement("button");t.type="button",t.setAttribute("role","radio"),t.setAttribute("aria-checked",String(e.id===Lt)),t.className=e.id===Lt?"on":"",t.innerHTML=`<span>${e.emoji}</span>${e.label}`,t.onclick=()=>{e.id!==Lt&&(si("world_pick",{world:e.id}),Y1(e.id))},s.appendChild(t)}}
