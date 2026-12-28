/* Foden-Quiz : questions ivoiriennes + thèmes Culture et Sport. Ajoutés à la suite de ton tableau Q, sans le modifier. */
(function(){
TH["Culture"]="#FFE680";TH["Sport"]="#A8E6E0";
var N=[
["Géographie","Quelle est la capitale économique de la Côte d’Ivoire ?",["Abidjan","Yamoussoukro","Bouaké","San-Pédro"],0,"Abidjan est la capitale économique. Yamoussoukro est la capitale politique."],
["Géographie","Quel est le plus grand marché d’Abidjan ?",["Le Forum d’Adjamé","Le marché de Treichville","Le marché de Cocody","Le marché de Yopougon"],0,"Au Forum d’Adjamé, on trouve de tout."],
["Géographie","Sur quelle lagune est bâtie Abidjan ?",["La lagune Ébrié","Le Bandama","Le Sassandra","Le Comoé"],0,"Abidjan s’étend autour de la lagune Ébrié."],
["Géographie","Quelle est la monnaie de la Côte d’Ivoire ?",["Le franc CFA","Le naira","Le cedi","Le franc guinéen"],0,"Le franc CFA est partagé par les pays de l’UEMOA."],
["Géographie","Quelle commune d’Abidjan est surnommée « Yop City » ?",["Yopougon","Cocody","Le Plateau","Marcory"],0,"Yopougon est la commune la plus peuplée et la plus animée."],
["Géographie","Quelles sont les couleurs du drapeau ivoirien, de gauche à droite ?",["Orange, blanc, vert","Rouge, jaune, vert","Bleu, blanc, rouge","Vert, jaune, rouge"],0,"Orange pour la savane, blanc pour la paix, vert pour la forêt."],
["Géographie","Quel port est le premier pour l’exportation du cacao ivoirien ?",["San-Pédro","Daloa","Soubré","Abengourou"],0,"La Côte d’Ivoire est le premier producteur mondial de cacao."],
["Histoire","Quel président a fait construire la basilique de Yamoussoukro ?",["Houphouët-Boigny","Laurent Gbagbo","Alassane Ouattara","Henri Konan Bédié"],0,"Elle a été inaugurée en 1990 et domine la ville."],
["Histoire","En quelle année la Côte d’Ivoire a-t-elle remporté sa troisième CAN ?",["2024","2015","2023","1992"],0,"La CAN 2023 s’est jouée en janvier-février 2024. Les Éléphants ont gagné à domicile."],
["Fun facts","Quel plat ivoirien associe attiéké, thon frit et piment ?",["Le garba","Le placali","Le foutou","Le kédjénou"],0,"Le garba est le plat préféré des étudiants."],
["Fun facts","Quel plat ivoirien est un poulet cuit à l’étouffée dans un canari ?",["Le kédjénou","Le garba","Le riz gras","Le foutou"],0,"Le kédjénou cuit doucement, sans eau ajoutée."],
["Fun facts","Le foutou ivoirien se prépare avec quoi ?",["Banane plantain et manioc","Igname et manioc","Riz et manioc","Maïs et manioc"],0,"Le foutou banane se mange souvent avec la sauce graine."],
["Fun facts","Que désigne le « gbaka » à Abidjan ?",["Un minibus de transport","Un plat","Un jeu","Un quartier"],0,"Le gbaka est conduit avec un apprenti qui annonce la destination."],
["Fun facts","Que signifie « enjailler » en nouchi ?",["S’amuser, mettre l’ambiance","Manger","Dormir","Travailler"],0,"On enjaille au maquis, en soirée, partout."],
["Fun facts","Que veut dire « avoir le bara » en nouchi ?",["Avoir la force de travailler","Avoir de l’argent","Avoir faim","Avoir peur"],0,"En nouchi, « bara » désigne le travail et l’énergie."],
["Culture","Qui est surnommé le « Daïshi » du coupé-décalé ?",["DJ Arafat","Debordo","Ariel Sheney","Serge Beynaud"],0,"DJ Arafat est une figure majeure du coupé-décalé, décédé en 2019."],
["Culture","Quel groupe a chanté « Premier Gaou » ?",["Magic System","Alpha Blondy","Tiken Jah Fakoly","Meiway"],0,"Ce tube de 1999 a fait danser bien au-delà de l’Afrique."],
["Culture","Qui a chanté « Brigadier Sabari » ?",["Alpha Blondy","Tiken Jah Fakoly","Meiway","Johnny Lafleur"],0,"Alpha Blondy est une grande figure du reggae africain."],
["Culture","Dans quel milieu est né le zouglou ?",["Chez les étudiants","Dans les maquis","Chez les gbakamen","Dans les villages du nord"],0,"Le zouglou est né au début des années 1990 sur les campus d’Abidjan."],
["Culture","Quel est l’argot d’Abidjan parlé par presque tout le monde ?",["Le nouchi","Le baoulé","Le dioula","Le bété"],0,"Le nouchi mélange français et langues locales."],
["Littérature","Qui a écrit « Climbié » ?",["Bernard Dadié","Ahmadou Kourouma","Aké Loba","Jean-Marie Adiaffi"],0,"Bernard Dadié est l’une des grandes figures de la littérature ivoirienne."],
["Sport","Dans quel club anglais Didier Drogba a-t-il brillé ?",["Chelsea","Arsenal","Manchester United","Liverpool"],0,"Il a remporté la Ligue des champions avec Chelsea en 2012."],
["Sport","Quel joueur ivoirien a remporté quatre Ballons d’or africains d’affilée ?",["Yaya Touré","Didier Drogba","Gervinho","Kolo Touré"],0,"Yaya Touré les a remportés de 2011 à 2014."],
["Sport","En quelle année la Côte d’Ivoire a-t-elle gagné sa première CAN ?",["1992","2006","2015","1984"],0,"En 1992 au Sénégal, en finale contre le Ghana aux tirs au but."],
["Sport","Quel stade a accueilli la finale de la CAN 2023 ?",["Le stade d’Ebimpé","Le stade Félix Houphouët-Boigny","Le stade de Bouaké","Le stade de Korhogo"],0,"Le stade Alassane Ouattara d’Ebimpé compte environ 60 000 places."],
["Sport","Quel club ivoirien a remporté la Ligue des champions de la CAF en 1998 ?",["L’ASEC Mimosas","L’Africa Sports","Le Stella Club","Le FC San-Pédro"],0,"L’ASEC Mimosas est un des clubs les plus titrés du pays."]
];
N.forEach(function(r){if(!Q.some(function(q){return q[1]===r[1]}))Q.push(r)});
})();

/* Foden-Quiz : couche d'animations. Ne modifie ni les points, ni les niveaux, ni le localStorage existant. */
(function(){
var CSS=`
#oc{position:fixed;inset:0;z-index:-1;overflow:hidden;background:linear-gradient(rgba(255,210,31,.16),rgba(255,210,31,.16)),linear-gradient(#bff0f7,#5cc4de 55%,#2f9dc4)}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) #oc{background:linear-gradient(#0a2536,#0e3b55 60%,#12597a)}}
:root[data-theme="dark"] #oc{background:linear-gradient(#0a2536,#0e3b55 60%,#12597a)}
.fh{position:absolute;left:0;top:var(--t);animation:swim var(--d) linear var(--l) infinite}
.fh i{display:block;font-style:normal;font-size:var(--s);transform:scaleX(-1);animation:bob 3.2s ease-in-out infinite}
.bb{position:absolute;bottom:-24px;left:var(--x);width:var(--z);height:var(--z);border-radius:50%;border:2px solid rgba(255,255,255,.75);background:rgba(255,255,255,.2);animation:rise var(--d) ease-in var(--l) infinite}
@keyframes swim{from{transform:translateX(-18vw)}to{transform:translateX(112vw)}}
@keyframes bob{0%,100%{transform:scaleX(-1) translateY(0)}50%{transform:scaleX(-1) translateY(-9px)}}
@keyframes rise{0%{transform:translate(0,0);opacity:0}10%{opacity:1}50%{transform:translate(-14px,-55vh)}100%{transform:translate(12px,-112vh);opacity:0}}
@keyframes pop{0%{transform:scale(.95)}55%{transform:scale(1.1)}100%{transform:scale(1)}}
.btn.pop{animation:pop .32s ease-out}
.btn.pulse2{animation:pulse2 1s ease-in-out infinite}
@keyframes pulse2{50%{transform:scale(1.07)}}
#ed{position:fixed;inset:0;pointer-events:none;z-index:55;opacity:0;box-shadow:inset 0 0 0 5px #ff1f1f,inset 0 0 50px 12px rgba(255,0,0,.55)}
.alarm #ed{animation:edge .5s infinite}
@keyframes edge{50%{opacity:1}}
#tm.urg,#bt.urg{color:#e00000;font-weight:900;animation:tshk .25s infinite}
@keyframes tshk{0%,100%{transform:scale(1.4) translateX(0)}25%{transform:scale(1.4) translateX(-3px) rotate(-4deg)}75%{transform:scale(1.4) translateX(3px) rotate(4deg)}}
.flash{position:fixed;inset:0;z-index:45;pointer-events:none;opacity:.5;animation:fl .6s ease-out forwards}
@keyframes fl{to{opacity:0}}
.bigtxt{position:fixed;left:0;right:0;top:26%;margin:auto;width:92%;max-width:440px;z-index:70;pointer-events:none;text-align:center;font:900 40px/1.05 system-ui,sans-serif;text-shadow:0 4px 0 #1A1A1A,0 0 12px #fff;animation:bigpop 1.4s ease-out forwards}
@keyframes bigpop{0%{transform:scale(.2) rotate(-8deg);opacity:0}25%{transform:scale(1.35) rotate(3deg);opacity:1}45%{transform:scale(1)}85%{opacity:1}100%{transform:scale(1.1);opacity:0}}
.fly{position:fixed;left:50%;top:50%;z-index:75;pointer-events:none;font:900 44px system-ui,sans-serif;color:#009E60;text-shadow:0 3px 0 #1A1A1A}
.sc{position:fixed;right:16px;top:calc(env(safe-area-inset-top,0px) + 64px);z-index:74}
.sc.bump{animation:pop .4s}
#app.shk>*:not(#fb){animation:lr .5s}
@keyframes lr{20%{transform:translateX(-12px)}40%{transform:translateX(12px)}60%{transform:translateX(-8px)}80%{transform:translateX(8px)}}
#app .redc{background:var(--ko)}
.flame{position:fixed;left:0;right:0;top:18%;text-align:center;font-size:150px;line-height:1;z-index:72;pointer-events:none;animation:fl2 2.1s ease-out forwards}
.flame small{display:block;font:900 28px/1.1 system-ui,sans-serif;color:#FF8200;text-shadow:0 3px 0 #1A1A1A;margin-top:6px}
@keyframes fl2{0%{transform:scale(0) translateY(60px);opacity:0}20%{transform:scale(1.25);opacity:1}35%{transform:scale(1)}55%{transform:scale(1.12)}75%{transform:scale(1);opacity:1}100%{transform:scale(1.2) translateY(-40px);opacity:0}}
.ar{opacity:0;animation:arr .5s ease-out var(--dl) forwards}
@keyframes arr{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
.dfc{position:relative;animation:pulse 1.6s ease-in-out infinite}
.dfc.ar{animation:arr .5s ease-out var(--dl) both,pulse 1.6s ease-in-out .9s infinite}
@keyframes pulse{0%,100%{background:var(--card)}50%{background:var(--accent);box-shadow:0 5px 0 var(--ink),0 0 24px 6px rgba(255,210,31,.8)}}
.nv{position:absolute;top:-12px;right:12px;background:#e03131;color:#fff;border:3px solid var(--ink);border-radius:99px;padding:2px 10px;font-weight:800;font-size:12px;animation:blink .8s steps(2) infinite}
@keyframes blink{50%{opacity:0}}
.trophy{font-size:80px;animation:tb .8s ease-in-out infinite alternate}
@keyframes tb{to{transform:translateY(-22px) scale(1.1)}}
.champ{font:900 26px/1.1 system-ui,sans-serif;color:#FF8200;text-shadow:0 2px 0 #1A1A1A;margin:4px 0 8px}
.rev{font:900 34px system-ui,sans-serif;color:#e03131;animation:blink .8s steps(2) infinite}
.ulk{position:fixed;inset:0;z-index:80;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,.4);animation:fio 2.6s forwards}
@keyframes fio{0%{opacity:0}12%,85%{opacity:1}100%{opacity:0}}
.lk{font-size:110px;line-height:1;animation:lks .4s}
.lk.open{animation:unl .6s ease-out}
@keyframes lks{25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}
@keyframes unl{0%{transform:rotate(-20deg) scale(.8)}40%{transform:rotate(15deg) scale(1.3)}100%{transform:none}}
.ut{font:900 30px system-ui,sans-serif;color:#FFD21F;text-shadow:0 3px 0 #1A1A1A;margin-top:10px}
.st2{position:absolute;left:50%;top:42%;font-size:28px}
.cd .btn,.cd .opt{animation:dance .5s ease-in-out infinite alternate}
.cd .btn:nth-child(even){animation-delay:-.25s}
.cd .opt.ok,.cd .opt.ko{animation:none}
@keyframes dance{from{transform:translateX(-5px) rotate(-2deg)}to{transform:translateX(5px) rotate(2deg)}}
.dn{float:right;animation:tb .4s ease-in-out infinite alternate}
.cd .btn.pop{animation:pop .32s ease-out}
@media(prefers-reduced-motion:reduce){#oc *,.ar,.dfc,.nv,.cd .btn,.cd .opt,.btn.pulse2,.trophy,.rev,.dn{animation:none!important}.ar{opacity:1!important}}
`;
var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);

var AC=window.AudioContext||window.webkitAudioContext,ac=null,
RM=matchMedia("(prefers-reduced-motion:reduce)").matches,
OK=["GBOOR !","C’est dosé !","Tu connais affaire là !","Y’a pas l’homme !"],prev=S.pts;
function $(i){return document.getElementById(i)}
function vib(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
function ding(){if(!ac)return;try{if(ac.state==="suspended")ac.resume();var t=ac.currentTime;[880,1320].forEach(function(f,i){var o=ac.createOscillator(),g=ac.createGain(),s=t+i*.13;o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.3,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.7);o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+.75)})}catch(e){}}
function big(t,c){var e=document.createElement("div");e.className="bigtxt";e.textContent=t;e.style.color=c;document.body.appendChild(e);setTimeout(function(){e.remove()},1500)}
function flash(c){var e=document.createElement("div");e.className="flash";e.style.background=c;document.body.appendChild(e);setTimeout(function(){e.remove()},700)}
function cf2(n,cols){if(RM)return;for(var i=0;i<n;i++)(function(i){var e=document.createElement("i"),w=6+Math.random()*6;e.className="cf";e.style.cssText="left:"+Math.random()*100+"vw;width:"+w+"px;height:"+w*1.5+"px;background:"+cols[i%cols.length]+";box-shadow:0 0 0 1px rgba(0,0,0,.3)";document.body.appendChild(e);e.animate([{transform:"translateY(0) rotate(0deg)"},{transform:"translateY(105vh) rotate("+(360+Math.random()*360)+"deg)"}],{duration:1600+Math.random()*1400,delay:Math.random()*350,fill:"forwards"}).onfinish=function(){e.remove()}})(i)}
var CI=["#FF8200","#FFFFFF","#009E60"];
// +points qui volent vers un petit score affiché en haut
function fly(n){var s=document.createElement("div");s.className="pill sc";s.textContent="⭐ "+(S.pts-n);document.body.appendChild(s);
 var f=document.createElement("div");f.className="fly";f.textContent="+"+n;document.body.appendChild(f);
 var r=s.getBoundingClientRect(),x=r.left+r.width/2-innerWidth/2,y=r.top+r.height/2-innerHeight/2;
 f.animate([{transform:"translate(-50%,-50%) scale(1.8)",opacity:1},{transform:"translate(-50%,-50%) translate("+x+"px,"+y+"px) scale(.6)",opacity:.9}],{duration:RM?1:900,delay:300,easing:"ease-in",fill:"both"}).onfinish=function(){f.remove();s.textContent="⭐ "+S.pts;s.classList.add("bump");setTimeout(function(){s.remove()},900)}}
function flame(){var f=document.createElement("div");f.className="flame";f.innerHTML="🔥<small>EN FEU ! COMME LES ÉLÉPHANTS !</small>";document.body.appendChild(f);setTimeout(function(){f.remove()},2200);vib([40,30,40,30,90])}
function stars(u){for(var i=0;i<12;i++)(function(i){var s=document.createElement("i");s.className="st2";s.textContent=i%2?"⭐":"✨";u.appendChild(s);var a=i/12*6.283,r=90+Math.random()*60;s.animate([{transform:"translate(-50%,-50%) scale(.3)",opacity:1},{transform:"translate(-50%,-50%) translate("+Math.cos(a)*r+"px,"+Math.sin(a)*r+"px) scale(1.2)",opacity:0}],{duration:900,fill:"forwards"})})(i)}
function unlockFx(){var u=document.createElement("div");u.className="ulk";u.innerHTML='<div class="lk">🔒</div><div class="ut">NIVEAU DÉBLOQUÉ !</div>';document.body.appendChild(u);vib([30,40,30]);
 setTimeout(function(){var l=u.firstChild;l.textContent="🔓";l.classList.add("open");stars(u);ding();vib([20,30,80])},450);
 setTimeout(function(){u.remove()},2600)}

// ---- Fond océan vivant (poissons + bulles, CSS seulement) ----
function ocean(){var o=$("oc");if(o)return o;o=document.createElement("div");o.id="oc";
 var h="",i,F=["🐟","🐠","🐡","🐠","🐟","🐠"];
 for(i=0;i<6;i++)h+='<span class="fh" style="--t:'+(8+i*14)+'%;--s:'+(26+i%3*10)+'px;--d:'+(30+i*6)+'s;--l:-'+i*9+'s"><i>'+F[i]+'</i></span>';
 for(i=0;i<14;i++)h+='<b class="bb" style="--x:'+(Math.random()*96|0)+'%;--z:'+(6+Math.random()*12|0)+'px;--d:'+(7+Math.random()*8|0)+'s;--l:-'+(Math.random()*12|0)+'s"></b>';
 o.innerHTML=h;document.body.prepend(o);return o}
// S.bg "" = océan vivant, "jaune" = fond jaune uni, sinon = photo choisie
applyBg=function(){var o=ocean(),d=$("bgl");if(!d){d=document.createElement("div");d.id="bgl";document.body.prepend(d)}
 var u=S.bg&&S.bg!=="jaune"?S.bg:"";o.style.display=S.bg?"none":"block";
 d.style.backgroundImage=u?'linear-gradient(rgba(255,210,31,.28),rgba(255,210,31,.28)),url("'+u+'")':"none"};

// ---- Boutons jaunes : rebond + vibration ----
document.addEventListener("click",function(e){if(!ac&&AC){try{ac=new AC()}catch(x){}}
 var b=e.target.closest&&e.target.closest(".btn");if(!b||b.disabled)return;vib(25);b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop");setTimeout(function(){b.classList.remove("pop")},340)},true);

// ---- Réactions aux bonnes / mauvaises réponses ----
function react(sh){var ko=sh.classList.contains("ko"),h=sh.querySelector("h2"),d=S.pts-prev;
 if(ko){if(h&&h.textContent==="Petit faux pas")h.textContent="Aïe ! Petit faux pas";
  app.classList.add("shk");setTimeout(function(){app.classList.remove("shk")},600);
  var c=app.querySelector(".card");if(c)c.classList.add("redc");
  big(h&&/Temps/.test(h.textContent)?"Temps écoulé !":"Aïe ! Petit faux pas","#FF4D4D");vib([60,40,60]);return}
 flash("#2ecc71");cf2(44,CI);vib(40);
 if(run&&!run.t&&$("tm")&&run.cons>0&&run.cons%3===0)flame();else big(OK[Math.random()*4|0],"#FF8200");
 if(d>0)fly(d);
 if(S.cd)app.querySelectorAll(".opt.ok").forEach(function(o){o.insertAdjacentHTML("beforeend",'<span class="dn">🕺</span>')})}
// ---- Chrono : 5 dernières secondes ----
function timerFx(sh){var t=$("tm")||$("bt"),n=t?+t.textContent:99,on=!!t&&n>0&&n<=5&&!sh;if(t)t.classList.toggle("urg",on);document.body.classList.toggle("alarm",on)}
var ed=document.createElement("div");ed.id="ed";document.body.appendChild(ed);
new MutationObserver(function(){var sh=document.querySelector(".sheet");
 if(sh&&!sh._f){sh._f=1;react(sh)}
 if(!sh)prev=S.pts;timerFx(sh)}).observe(app,{childList:true,subtree:true,characterData:true});

// ---- Accueil : cartes en cascade, Défi du Jour, Mode Coupé-Décalé ----
var _hm=home;
home=function(){var was=!!$("go");_hm();if(!$("go"))return;
 var b=$("bgd");
 if(b){b.insertAdjacentHTML("afterend",'<button class="btn mt" id="cdb">🕺 Mode Coupé-Décalé : '+(S.cd?"ON":"OFF")+"</button>");
  $("cdb").onclick=function(){S.cd=!S.cd;save();document.body.classList.toggle("cd",!!S.cd);home()}}
 var dc=$("dc");if(dc){var c=dc.closest(".card");c.classList.add("dfc");c.insertAdjacentHTML("afterbegin",'<span class="nv">NOUVEAU</span>')}
 if(!was){var i=0,k=app.children;for(var j=0;j<k.length;j++)if(k[j].classList.contains("card")){k[j].style.setProperty("--dl",i*.14+"s");k[j].classList.add("ar");i++}}};

// ---- Duel Foden VS Gavi ----
var _ds=duelSetup;duelSetup=function(){_ds();var h=app.querySelector("h2"),p=$("p2");if(h)h.textContent="Duel Foden VS Gavi";if(p)p.placeholder="Gavi"};
var _du=duel;duel=function(n){n=n.slice();if(n[0]==="Joueur 1")n[0]="Foden";if(n[1]==="Joueur 2")n[1]="Gavi";_du(n)};
var _te=teamEnd;teamEnd=function(){_te();var t=run&&run.t;if(!t||t.mode!=="duel")return;
 var c=app.querySelector(".card"),rv=$("rv");if(!c)return;
 if(t.s[0]>t.s[1]){c.insertAdjacentHTML("afterbegin",'<div class="trophy">🏆</div><div class="champ">CHAMPION D’ABIDJAN !</div>');
  cf2(80,CI.concat(["#FFD21F","#FF4D6D"]));if(rv)rv.classList.add("pulse2");vib([40,30,40,30,120])}
 else if(t.s[0]<t.s[1])c.insertAdjacentHTML("afterbegin",'<div class="rev">REVANCHE ?</div>')};

// ---- Niveau débloqué ----
var _en=end;end=function(){var l=S.lv;_en();if(S.lv>l)unlockFx()};

// ---- Démarrage ----
document.body.classList.toggle("cd",!!S.cd);applyBg();home();
})();

/* Foden-Quiz : couche d'animations n°2. À charger APRÈS animations.js. Ne touche pas à la logique. */
(function(){
var W="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 120' preserveAspectRatio='none'%3E%3Cpath d='M0 60Q150 0 300 60T600 60T900 60T1200 60V120H0Z' fill='%23";
var CSS=`
#sp{position:fixed;inset:0;z-index:100;background:linear-gradient(#FFD21F,#ffb300);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;transition:opacity .25s}
.lg{width:110px;height:110px;border-radius:50%;background:#B79CFF;border:4px solid #1A1A1A;color:#1A1A1A;font:900 64px/102px system-ui,sans-serif;text-align:center;box-shadow:0 6px 0 #1A1A1A;animation:lgo 1s ease-out both}
@keyframes lgo{from{transform:scale(0) rotate(0)}to{transform:scale(1) rotate(720deg)}}
.tx{margin-top:18px;font:900 34px system-ui,sans-serif;color:#1A1A1A;letter-spacing:1px}
.tx span{display:inline-block;animation:ltr .3s ease-out calc(var(--i)*.07s + .4s) both}
@keyframes ltr{from{opacity:0;transform:translateY(16px) scale(.5)}to{opacity:1;transform:none}}
.sf{position:absolute;left:0;top:var(--t);font-size:36px;animation:swim 1.4s linear var(--d) both}
.sf i{display:block;font-style:normal;transform:scaleX(-1)}
.av::after{content:"";position:absolute;left:14px;right:14px;top:40%;height:5px;border-radius:3px;background:var(--ink);transform:scaleY(0);animation:lid 4.5s infinite}
@keyframes lid{0%,92%,100%{transform:scaleY(0)}95%{transform:scaleY(1)}}
.av.jump{animation:jmp .7s ease-out 3}
@keyframes jmp{40%{transform:translateY(-26px) scale(1.12)}}
.av.sad{animation:sadk 1.2s ease-in-out 3}
@keyframes sadk{50%{transform:rotate(-12deg) translateY(4px);filter:grayscale(.8)}}
.av .tr{right:-8px;top:-6px;font-size:20px;animation:tear 1s ease-in infinite}
@keyframes tear{from{transform:translateY(-3px)}to{transform:translateY(6px)}}
.chip{box-shadow:0 3px 0 var(--ink);transition:transform .15s,box-shadow .15s}
.chip:active{transform:perspective(300px) rotateY(24deg) scale(1.07);box-shadow:0 9px 0 var(--ink)}
.chip[data-t]::before{display:inline-block;margin-right:4px;animation:flt 2.4s ease-in-out infinite}
.chip[data-t]:nth-child(even)::before{animation-delay:-1.2s}
@keyframes flt{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-4px) rotate(6deg)}}
[data-t="Géographie"]::before{content:"🌍"}[data-t="Histoire"]::before{content:"📚"}[data-t="Fun facts"]::before{content:"🎉"}[data-t="Science"]::before{content:"🔬"}[data-t="Littérature"]::before{content:"📖"}[data-t="Psychologie"]::before{content:"🧠"}[data-t="Culture"]::before{content:"🎭"}[data-t="Sport"]::before{content:"⚽"}
#app .bar i{background:linear-gradient(90deg,#B79CFF,#e6dcff,#B79CFF);background-size:200% 100%;animation:shine 1.5s linear infinite}
@keyframes shine{to{background-position:-200% 0}}
.spk{position:fixed;z-index:60;pointer-events:none;font-size:18px;animation:spk .8s ease-out forwards}
@keyframes spk{to{transform:translate(var(--dx),var(--dy)) scale(.4);opacity:0}}
.blz #oc{background:linear-gradient(#ff9a1f,#e8321a)!important}
.blz .fh{animation-duration:7s!important}
.blz .bb{animation-duration:2.5s!important}
.blz .wave{animation-duration:2.5s!important}
.blz #bt:not(.urg){animation:tic 1s steps(1) infinite;font-weight:900}
@keyframes tic{0%{transform:scale(1.3);color:#e00000}50%{transform:scale(1)}}
.blz .opt{animation:trem .16s linear infinite alternate}
@keyframes trem{from{transform:translate(-2px,1px)}to{transform:translate(2px,-1px)}}
.crown{display:inline-block;margin-right:3px;animation:crw 1.2s ease-in-out infinite}
@keyframes crw{0%,100%{transform:scale(1);filter:drop-shadow(0 0 4px #FFD21F)}50%{transform:scale(1.25) rotate(-8deg);filter:drop-shadow(0 0 14px #FFD21F) brightness(1.5)}}
.tb.up{animation:up2 1s ease-out}
@keyframes up2{0%{transform:translateY(80px);background:#6BCB77}}
.gar{color:#009E60;font-size:20px;margin-left:4px;display:inline-block;animation:bnc .5s ease-in-out infinite alternate}
@keyframes bnc{to{transform:translateY(-5px)}}
.bgx{position:fixed;inset:0;z-index:90;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,.45)}
.be{font-size:120px;line-height:1;animation:glow .5s ease-in-out infinite alternate}
@keyframes glow{from{filter:drop-shadow(0 0 14px #FFD21F)}to{filter:drop-shadow(0 0 34px #fff) brightness(1.4)}}
.bn{color:#fff;font:800 22px system-ui,sans-serif;margin-top:8px}
.bkc{display:flex;align-items:center;justify-content:center;gap:12px;font-size:64px;line-height:1.1;margin:8px 0 12px;min-height:70px}
.b2,.wv{display:none}
.bkc.on .b1{display:none}
.bkc.on .b2{display:inline;animation:opn .5s ease-out}
.b1{animation:opn .4s ease-out}
@keyframes opn{from{transform:scaleX(.1)}to{transform:none}}
.bkc.on .wv{display:inline-flex;gap:4px;align-items:center;height:56px}
.wv i{width:7px;height:50px;border-radius:4px;background:#B79CFF;border:2px solid var(--ink);animation:wave .5s ease-in-out infinite alternate}
.wv i:nth-child(2n){animation-duration:.4s}.wv i:nth-child(3n){animation-delay:-.2s}.wv i:nth-child(5n){animation-duration:.65s}
@keyframes wave{from{transform:scaleY(.15)}to{transform:scaleY(1)}}
#go:not(:disabled):not(.pop){animation:breathe 1.8s ease-in-out infinite}
@keyframes breathe{50%{transform:scale(1.06)}}
.wave{position:absolute;left:0;bottom:0;width:200%;height:90px;background-repeat:repeat-x;background-size:50% 100%;animation:wvx 9s linear infinite}
.w2{height:64px;animation-duration:6s;animation-direction:reverse}
@keyframes wvx{to{transform:translateX(-50%)}}
#oc::after{content:"";position:absolute;inset:0;background:rgba(5,20,70,.32);opacity:0;transition:opacity 2s}
.night #oc::after{opacity:1}
@media(prefers-reduced-motion:reduce){.wave,.chip::before,.av::after,#go,.bkc *,.crown,#app .bar i,.blz .opt,.blz #bt,.gar{animation:none!important}}
`;
CSS+=".w1{background-image:"+W+"fff' fill-opacity='.55'/%3E%3C/svg%3E\")}.w2{background-image:"+W+"2f9dc4' fill-opacity='.6'/%3E%3C/svg%3E\")}";
var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);

var AC=window.AudioContext||window.webkitAudioContext,ac2=null,nb=null,RM=matchMedia("(prefers-reduced-motion:reduce)").matches,
joy=0,sad=0,shown=0,lastDone=-1;
function $(i){return document.getElementById(i)}
function vib(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
document.addEventListener("click",function(){if(!ac2&&AC){try{ac2=new AC()}catch(e){}}},true);

// ---- Sons synthétisés (aucun fichier) : foule + voix ----
function snd(f0,f1,dur,vol,v0,v1){if(!ac2)return;try{if(ac2.state==="suspended")ac2.resume();var t=ac2.currentTime;
 if(!nb){nb=ac2.createBuffer(1,ac2.sampleRate*2,ac2.sampleRate);var d=nb.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 var s=ac2.createBufferSource(),f=ac2.createBiquadFilter(),g=ac2.createGain();s.buffer=nb;s.loop=true;f.type="bandpass";f.Q.value=.8;
 f.frequency.setValueAtTime(f0,t);f.frequency.linearRampToValueAtTime(f1,t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+dur*.25);g.gain.linearRampToValueAtTime(.0001,t+dur);
 s.connect(f);f.connect(g);g.connect(ac2.destination);s.start(t);s.stop(t+dur);
 if(v0){var o=ac2.createOscillator(),h=ac2.createGain(),l=ac2.createBiquadFilter();o.type="sawtooth";l.type="lowpass";l.frequency.value=700;
  o.frequency.setValueAtTime(v0,t);o.frequency.linearRampToValueAtTime(v1,t+dur);h.gain.setValueAtTime(.0001,t);h.gain.linearRampToValueAtTime(vol*.35,t+dur*.2);h.gain.linearRampToValueAtTime(.0001,t+dur);
  o.connect(l);l.connect(h);h.connect(ac2.destination);o.start(t);o.stop(t+dur)}}catch(e){}}
function big2(t,c){var e=document.createElement("div");e.className="bigtxt";e.textContent=t;e.style.color=c;e.style.fontSize="32px";document.body.appendChild(e);setTimeout(function(){e.remove()},1500)}
function cf3(n,x,y){if(RM)return;var C=["#FF8200","#fff","#009E60","#FFD21F","#B79CFF"];for(var i=0;i<n;i++)(function(i){var e=document.createElement("i"),a=Math.random()*6.283,r=80+Math.random()*180;e.className="cf";e.style.cssText="left:"+x+"px;top:"+y+"px;background:"+C[i%5]+";box-shadow:0 0 0 1px rgba(0,0,0,.3)";document.body.appendChild(e);
 e.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:"translate("+Math.cos(a)*r+"px,"+(Math.sin(a)*r+160)+"px) rotate("+Math.random()*720+"deg)",opacity:0}],{duration:1300+Math.random()*700,fill:"forwards",easing:"cubic-bezier(.1,.7,.4,1)"}).onfinish=function(){e.remove()}})(i)}

// ---- 1. Splash ----
if(!RM){var sp=document.createElement("div");sp.id="sp";
 sp.innerHTML='<div class="lg">F</div><div class="tx">'+"FODEN-QUIZ".split("").map(function(c,i){return'<span style="--i:'+i+'">'+c+"</span>"}).join("")+"</div>"+
 [12,35,62,80].map(function(t,i){return'<span class="sf" style="--t:'+t+"%;--d:"+i*.25+'s"><i>'+["🐟","🐠","🐡","🐠"][i]+"</i></span>"}).join("");
 document.body.appendChild(sp);
 setTimeout(function(){sp.style.opacity=0},1250);
 setTimeout(function(){sp.remove();if($("go"))enter(true)},1500)}

// ---- 2 et 4. Compteur de points, barre d'objectif, étincelles, confettis ----
function cnt(el,from,to){var t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/900);el.textContent="⭐ "+Math.round(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
function sparks(b,fr){if(!document.body.contains(b)||RM)return;var r=b.getBoundingClientRect();
 for(var i=0;i<8;i++){var s=document.createElement("i");s.className="spk";s.textContent="✨";s.style.cssText="left:"+(r.left+r.width*fr)+"px;top:"+(r.top+r.height/2)+"px;--dx:"+((Math.random()*80-40)|0)+"px;--dy:"+((-20-Math.random()*50)|0)+"px";document.body.appendChild(s);setTimeout(function(e){e.remove()},900,s)}}
function enter(rp){var p=app.querySelector(".top .pill"),i=app.querySelector(".bar i"),g=Math.min(S.done,3),f=lastDone<0?0:lastDone;
 if(p)cnt(p,shown,S.pts);shown=S.pts;
 if(i){var w=i.style.width,b=i.parentNode;i.style.transition="none";i.style.width=f/3*100+"%";void i.offsetWidth;i.style.transition="width 1.1s cubic-bezier(.2,.8,.2,1)";i.style.width=w;
  if(g>f)setTimeout(function(){sparks(b,g/3)},1100);
  if(g===3&&f<3)setTimeout(function(){if(document.body.contains(b)){var r=b.getBoundingClientRect();cf3(70,r.left+r.width/2,r.top)}},1150)}
 lastDone=g;
 if(rp)app.querySelectorAll(".card.ar").forEach(function(c){c.classList.remove("ar");void c.offsetWidth;c.classList.add("ar")})}
var _h2=home;
home=function(){var was=!!$("go");_h2();if(!$("go"))return;
 var a=app.querySelector(".av");
 if(a){if(joy){a.classList.add("jump");joy=0}
  if(sad){a.classList.add("sad");a.insertAdjacentHTML("beforeend",'<i class="tr">😢</i>');sad=0;setTimeout(function(){var t=a.querySelector(".tr");if(t)t.remove()},3800)}}
 if(!was)enter(false)};
// avatar : sauter de joie (niveau gagné) / triste (duel perdu) au prochain affichage de l'accueil
var _e2=end;end=function(){var l=S.lv;_e2();if(S.lv>l)joy=1};
var _t2=teamEnd;teamEnd=function(){_t2();var t=run&&run.t;if(t&&t.mode==="duel"&&t.s[0]<t.s[1])sad=1};

// ---- 7. Badges ----
function badgeFx(id){var b=B.filter(function(x){return x[0]===id})[0];if(!b)return;
 var o=document.createElement("div");o.className="bgx";o.innerHTML='<div class="be">'+b[1]+'</div><div class="ut">NOUVEAU BADGE DÉBLOQUÉ !</div><div class="bn">'+b[2]+"</div>";document.body.appendChild(o);
 var t=$("bg"),r=t?t.getBoundingClientRect():{left:innerWidth/2,top:innerHeight-30,width:0,height:0},x=r.left+r.width/2-innerWidth/2,y=r.top+r.height/2-innerHeight*.4,P="perspective(500px) rotateY(";
 o.firstChild.animate([{transform:"translate(0,0) scale(0) "+P+"0deg)"},{transform:"translate(0,0) scale(1.6) "+P+"360deg)",offset:.25},{transform:"translate(0,0) scale(1.6) "+P+"1080deg)",offset:.7},{transform:"translate("+x+"px,"+y+"px) scale(.15) "+P+"1440deg)"}],{duration:RM?1:2600,easing:"ease-in-out",fill:"forwards"});
 o.animate([{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.7},{opacity:0}],{duration:RM?1:2600,fill:"forwards"}).onfinish=function(){o.remove()}}
var _un=unlock;unlock=function(id){var had=S.b[id];_un(id);if(!had&&S.b[id])setTimeout(function(){badgeFx(id)},400)};

// ---- 6. Classement ----
var _bd=board;
board=function(){_bd();var R=app.querySelectorAll(".tb:not(.th)"),m=-1,old=0;if(!R.length)return;
 R.forEach(function(r,i){if(r.classList.contains("me"))m=i});
 try{old=+localStorage.getItem("fq_rank")||0}catch(e){}
 if(R[0].children[1])R[0].children[1].insertAdjacentHTML("afterbegin",'<span class="crown">👑</span>');
 if(m>=0&&old&&m+1<old){R[m].classList.add("up");R[m].children[1].insertAdjacentHTML("beforeend",'<b class="gar">↑</b>');
  var v=R[m+1];if(v)big2("TU AS DÉPASSÉ "+v.children[1].textContent.toUpperCase()+" !","#009E60");
  snd(700,1500,1.8,1);vib([40,30,80])}
 try{localStorage.setItem("fq_rank",m+1)}catch(e){}};

// ---- 8. Fiches de lecture ----
var _fc=fiche;
fiche=function(i){_fc(i);var a=$("au");if(a)a.insertAdjacentHTML("beforebegin",'<div class="bkc" id="bkc"><span class="b1">📕</span><span class="b2">📖</span><span class="wv"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></div>')};

// ---- Surveillance de l'écran : sons, Blitz, livre ----
new MutationObserver(function(){var sh=document.querySelector(".sheet");
 if(sh&&!sh._g){sh._g=1;
  if(sh.classList.contains("ko")){snd(1100,350,1.3,.8,300,150);vib(450)}   // « Ohhh » + vibration longue
  else snd(500,1400,1,.9,140,260)}                                       // « GBOOR »
 document.body.classList.toggle("blz",!!$("bt"));
 var a=$("au"),k=$("bkc");if(a&&k)k.classList.toggle("on",a.textContent==="Arrêter")
}).observe(app,{childList:true,subtree:true,characterData:true});

// ---- 10. Vagues et mode nuit automatique ----
var oc=$("oc");if(oc)oc.insertAdjacentHTML("beforeend",'<div class="wave w2"></div><div class="wave w1"></div>');
function ng(){var h=new Date().getHours();document.body.classList.toggle("night",h>=19||h<6)}
ng();setInterval(ng,6e5);
})();

/* ===== Foden-Quiz : DUEL À DISTANCE (MQTT public gratuit, sans compte, sans clé) ===== */
(function(){
var BROKER="wss://broker.hivemq.com:8884/mqtt",LIB="https://unpkg.com/mqtt@4.3.7/dist/mqtt.min.js",D=null;
function $(i){return document.getElementById(i)}
function vib(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
function ava(){return S.avatar||"🙂"}
function cl(s,m){return String(s==null?"":s).slice(0,m||12)}
function num(x,m){x=Math.floor(+x);return isFinite(x)&&x>=0?Math.min(x,m):0}
function L(p,s){return p.avatar+" "+p.pseudo+" : "+s}
function mkCode(){var c="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",s="FOD";for(var i=0;i<3;i++)s+=c[Math.floor(Math.random()*c.length)];return s}
function pickQs(th,n){var all=Q.slice(),pool=th==="mix"?all:all.filter(function(q){return q[0]===th}),r=shuffle(pool).slice(0,n);
 if(r.length<n)r=r.concat(shuffle(all.filter(function(q){return r.indexOf(q)<0})).slice(0,n-r.length));return r}
function okQs(a){return Array.isArray(a)&&a.length>=1&&a.length<=20&&a.every(function(q){return Array.isArray(q)&&typeof q[0]==="string"&&typeof q[1]==="string"&&Array.isArray(q[2])&&q[2].length>=2&&q[2].length<=6&&q[2].every(function(x){return typeof x==="string"})&&q[3]===0&&typeof q[4]==="string"})}
function copy(t){var ok=function(){toast("📋 Code copié !")};
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){old(t)})}else old(t)}
function old(t){var e=document.createElement("textarea");e.value=t;e.style.cssText="position:fixed;opacity:0";document.body.appendChild(e);e.select();e.setSelectionRange(0,99);
 try{document.execCommand("copy");toast("📋 Code copié !")}catch(x){toast("Note bien le code : "+t)}e.remove()}

// ---- Fermer proprement la connexion ----
function closeDuel(){var d=D;if(!d)return;D=null;clearInterval(d.t);clearInterval(d.jt);clearTimeout(d.to);clearTimeout(d.ft);
 try{if(d.client){if(d.connected)d.client.publish(d.topic,JSON.stringify({type:"left",who:d.role}));d.client.end()}}catch(e){}}
function fail(msg){closeDuel();app.innerHTML=back()+'<div class="card c" style="margin-top:20px"><div class="big" style="font-size:44px">😕</div><h2>Oups</h2><p>'+msg+'</p></div><button class="btn" id="rt">Réessayer</button><button class="link" style="display:block;margin:16px auto" id="hm4">Retour à l’accueil</button>';
 $("bk").onclick=remoteMenu;$("rt").onclick=remoteMenu;$("hm4").onclick=home}

// ---- Connexion MQTT ----
function withMqtt(ok,bad){if(window.mqtt)return ok();var s=document.createElement("script");s.src=LIB;s.onload=function(){window.mqtt?ok():bad()};s.onerror=bad;document.head.appendChild(s)}
function connect(then){var d=D;
 d.ft=setTimeout(function(){if(D===d&&!d.connected)fail("La connexion est trop lente. Vérifie ton internet et réessaie.")},12000);
 withMqtt(function(){if(D!==d)return;var c;
  try{c=mqtt.connect(BROKER,{clientId:"foden-"+Math.random().toString(16).slice(2,10),clean:true,reconnectPeriod:2000,connectTimeout:8000,will:{topic:d.topic,payload:JSON.stringify({type:"left",who:d.role}),qos:0,retain:false}})}
  catch(e){return fail("Impossible de se connecter. Réessaie dans un instant.")}
  d.client=c;
  c.on("connect",function(){if(D!==d)return;
   c.subscribe(d.topic,{qos:0},function(err){if(D!==d)return;
    if(err)return fail("Impossible d’ouvrir le salon du duel. Réessaie.");
    if(d.connected){toast("✅ Reconnecté");return}
    d.connected=true;clearTimeout(d.ft);then()})});
  c.on("message",function(t,m){if(D!==d)return;var o;try{o=JSON.parse(m.toString())}catch(e){return}
   if(o&&typeof o==="object"&&o.who&&o.who!==d.role)onMsg(o)});
  c.on("reconnect",function(){if(D===d&&d.connected)toast("⚠️ Connexion perdue, on réessaie…")});
  c.on("error",function(){})},
 function(){if(D===d)fail("Le duel à distance ne peut pas se charger. Vérifie ton internet.")})}
function pub(o){var d=D;if(!d||!d.client)return;o.who=d.role;try{d.client.publish(d.topic,JSON.stringify(o),{qos:0})}catch(e){}}

// ---- Messages reçus ----
function onMsg(o){var d=D;
 if(o.type==="left"){if(!d.started){if(d.role==="host")d.gp=null;return}
  if(d.done&&d.odone)return;d.oleft=true;toast("⚠️ Ton adversaire a perdu la connexion");if(d.done&&!d.odone)waitFinish();return}
 d.oleft=false;
 if(o.type==="join"&&d.role==="host"){var p=cl(o.pseudo)||"Joueur";if(d.gp&&p!==d.gp)return;
  d.gp=p;d.op={pseudo:p,avatar:cl(o.avatar,4)||"🙂"};sendStart();if(!d.started)begin()}
 else if(o.type==="start"&&d.role==="guest"){if(d.sid===o.sid)return;
  if(!okQs(o.questions))return fail("Le défi reçu n’est pas valide. Demande un nouveau code.");
  d.sid=o.sid;d.op={pseudo:cl(o.hostPseudo)||"Adversaire",avatar:cl(o.hostAvatar,4)||"🙂"};d.qs=o.questions;begin()}
 else if(o.type==="rematch"&&d.role==="host"&&d.done&&d.odone)rematch();
 else if(o.type==="score"&&d.qs){d.osc=num(o.score,d.qs.length);upd()}
 else if(o.type==="done"&&d.qs){d.odone=true;d.osc=num(o.finalScore,d.qs.length);if(d.done)result();else upd()}}
function sendStart(){var d=D;pub({type:"start",sid:d.sid,hostPseudo:d.me.pseudo,hostAvatar:d.me.avatar,theme:d.theme,questions:d.qs})}

// ---- Écrans de départ ----
var _ds4=duelSetup;
duelSetup=function(){closeDuel();app.innerHTML=back()+'<h2>Défier un ami</h2><div class="card"><p>Comment veux-tu jouer ?</p></div><button class="btn" id="dl">📱 Même téléphone</button><button class="btn mt" id="dr">🌍 À distance avec un code</button>';
 $("bk").onclick=home;$("dl").onclick=_ds4;$("dr").onclick=remoteMenu};
function remoteMenu(){closeDuel();app.innerHTML=back()+'<h2>🌍 Duel à distance</h2><div class="card"><p>Joue contre un ami sur un autre téléphone. Pas de compte, juste un code.</p></div><button class="btn" id="cr">➕ Créer un défi</button><button class="btn mt" id="jn">🔑 Rejoindre avec un code</button>';
 $("bk").onclick=duelSetup;$("cr").onclick=createScreen;$("jn").onclick=joinScreen}

function createScreen(){var th="mix",n=5,pv=S.pseudo||"";
 function draw(){
  app.innerHTML=back()+'<h2>Créer un défi 🌍</h2><div class="card"><label>Ton pseudo<input id="p1" class="in" maxlength="12" autocomplete="off" value="'+esc(pv)+'"></label><b>Ton avatar : '+esc(ava())+'</b></div>'+
  '<div class="card"><b>Thème</b><div class="chips">'+["mix"].concat(Object.keys(TH)).map(function(t){return '<button class="chip" style="--c:'+(TH[t]||"#FFE680")+'" aria-pressed="'+(t===th)+'" data-t="'+t+'">'+(t==="mix"?"🎲 Mélange":t)+'</button>'}).join("")+'</div></div>'+
  '<div class="card"><b>Nombre de questions</b><div class="chips">'+[5,10].map(function(k){return '<button class="chip" style="--c:#FFE680" aria-pressed="'+(k===n)+'" data-n="'+k+'">'+k+'</button>'}).join("")+'</div></div><button class="btn" id="gen">GÉNÉRER MON CODE</button>';
  $("bk").onclick=remoteMenu;$("p1").oninput=function(){pv=this.value};
  app.querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){th=b.dataset.t;draw()}});
  app.querySelectorAll("[data-n]").forEach(function(b){b.onclick=function(){n=+b.dataset.n;draw()}});
  $("gen").onclick=function(){var code=mkCode();closeDuel();
   D={role:"host",code:code,topic:"foden-quiz-duel/"+code,me:{pseudo:cl(pv.trim()||S.pseudo||"Joueur"),avatar:ava()},op:{pseudo:"Adversaire",avatar:"🙂"},theme:th,n:n,qs:pickQs(th,n),sid:Date.now()};
   waitScreen();connect(function(){var s=$("st");if(s)s.innerHTML="<b>En attente de ton adversaire...</b>"})}};
 draw()}
function waitScreen(){var d=D,cancel=function(){closeDuel();duelSetup()};
 app.innerHTML=back()+'<h2>Ton défi est prêt 🌍</h2><div class="card c"><p>Donne ce code à ton ami :</p><div class="big" style="font-size:64px;letter-spacing:6px">'+d.code+'</div><button class="btn" id="cp">📋 Copier le code</button><button class="btn mt" id="wa">💬 Envoyer sur WhatsApp</button></div><div class="card c"><div class="big" style="font-size:36px">⏳</div><p id="st"><b>Connexion…</b></p></div><button class="link" style="display:block;margin:10px auto" id="cx">Annuler</button>';
 $("bk").onclick=cancel;$("cx").onclick=cancel;$("cp").onclick=function(){copy(d.code)};
 $("wa").onclick=function(){var t="🎮 Je te défie sur Foden-Quiz ! Ouvre le jeu, va dans « Défier un ami », puis « À distance avec un code », « Rejoindre », et entre ce code : "+d.code+"\n"+location.href.split("#")[0];
  window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank")}}
function joinScreen(){var pv=S.pseudo||"";
 app.innerHTML=back()+'<h2>Rejoindre un duel 🔑</h2><div class="card"><label>Ton pseudo<input id="p2" class="in" maxlength="12" autocomplete="off" value="'+esc(pv)+'"></label><label>Code du défi<input id="cj" class="in" maxlength="6" autocomplete="off" autocapitalize="characters" placeholder="FOD7K2" style="text-align:center;font-size:28px;letter-spacing:4px"></label><p id="jm" class="c"></p></div><button class="btn" id="jo">REJOINDRE LE DUEL</button>';
 $("bk").onclick=remoteMenu;$("cj").oninput=function(){this.value=this.value.toUpperCase().replace(/[^A-Z0-9]/g,"")};
 $("jo").onclick=function(){var code=$("cj").value;if(code.length!==6){$("jm").textContent="Le code a 6 caractères, par exemple FOD7K2.";return}
  var ps=cl($("p2").value.trim()||S.pseudo||"Joueur");closeDuel();
  D={role:"guest",code:code,topic:"foden-quiz-duel/"+code,me:{pseudo:ps,avatar:ava()},op:{pseudo:"Adversaire",avatar:"🙂"}};var d=D;
  app.innerHTML=back()+'<div class="card c" style="margin-top:30px"><div class="big" style="font-size:44px">🔎</div><h2>Code '+code+'</h2><p id="st"><b>Connexion…</b></p></div><button class="link" style="display:block;margin:10px auto" id="cx">Annuler</button>';
  $("bk").onclick=$("cx").onclick=function(){closeDuel();joinScreen()};
  connect(function(){var s=$("st");if(s)s.innerHTML="<b>Recherche de ton adversaire...</b>";
   var send=function(){pub({type:"join",pseudo:d.me.pseudo,avatar:d.me.avatar})};send();d.jt=setInterval(send,2000);
   d.to=setTimeout(function(){if(D!==d||d.started)return;closeDuel();
    app.innerHTML=back()+'<div class="card c" style="margin-top:20px"><div class="big" style="font-size:44px">😕</div><h2>Code invalide ou adversaire introuvable</h2><p>Vérifie le code et demande à ton ami de garder son écran ouvert.</p></div><button class="btn" id="rj">Réessayer</button><button class="link" style="display:block;margin:16px auto" id="hm5">Retour à l’accueil</button>';
    $("bk").onclick=remoteMenu;$("rj").onclick=joinScreen;$("hm5").onclick=home},10000)})}}

// ---- Le duel ----
function begin(){var d=D;d.started=true;d.i=0;d.sc=0;d.osc=0;d.done=false;d.odone=false;clearTimeout(d.to);clearInterval(d.jt);run=null;count(3)}
function count(k){var d=D;if(!d)return;
 app.innerHTML='<div class="card c" style="margin-top:40px"><h2>Duel contre '+esc(d.op.avatar+" "+d.op.pseudo)+'</h2><p>Prêt ? Ça commence dans…</p><div class="big" style="font-size:96px">'+k+'</div></div>';
 vib(30);setTimeout(function(){if(D!==d)return;if(k>1)count(k-1);else showQ()},1000)}
function hdr(){var d=D;return '<div class="top" style="gap:8px;margin-bottom:12px"><span class="pill" id="sme" style="flex:1;text-align:center;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">'+esc(L(d.me,d.sc))+'</span><span class="pill" id="sop" style="flex:1;text-align:center;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">'+esc(L(d.op,d.osc))+'</span></div>'}
function upd(){var d=D;if(!d||!d.me)return;var a=$("sme"),b=$("sop");if(a)a.textContent=L(d.me,d.sc);if(b)b.textContent=L(d.op,d.osc)}
function showQ(){var d=D,q=d.qs[d.i],opts=shuffle(q[2].map(function(o,k){return{o:o,r:k===q[3]}})),left=15,lock=false;
 app.innerHTML=hdr()+'<div class="qtop"><button class="x" id="dq" aria-label="Quitter">✕</button><div class="bar"><i style="width:'+(d.i/d.qs.length*100)+'%"></i></div><span class="pill" id="tm">15</span></div>'+
 '<div class="card"><span class="tag" style="background:'+(TH[q[0]]||"#FFE680")+'">'+esc(q[0])+'</span><div class="q">'+esc(q[1])+'</div></div>'+
 opts.map(function(x,k){return '<button class="opt" data-k="'+k+'">'+esc(x.o)+'</button>'}).join("")+'<div id="fb"></div>';
 $("dq").onclick=function(){closeDuel();home()};
 var bs=app.querySelectorAll(".opt"),tm=$("tm");
 function pick(b,r,late){if(lock)return;lock=true;clearInterval(d.t);
  bs.forEach(function(e,k){if(opts[k].r)e.classList.add("ok")});if(b&&!r)b.classList.add("ko");
  if(r){d.sc++;pub({type:"score",score:d.sc});upd()}
  var last=d.i===d.qs.length-1;
  $("fb").innerHTML='<div class="sheet'+(r?'':' ko')+'" role="status"><div><h2>'+(r?'Bonne réponse !':late?'Temps écoulé':'Petit faux pas')+'</h2><button class="link" id="ex">Voir l’explication</button><p class="exp" id="et" hidden>'+esc(q[4])+'</p><button class="btn" id="nx">'+(last?'Terminer':'Continuer')+'</button></div></div>';
  $("ex").onclick=function(){$("et").hidden=false;this.hidden=true};
  $("nx").onclick=function(){d.i++;if(d.i<d.qs.length)showQ();else finish()}}
 bs.forEach(function(b,k){b.onclick=function(){pick(b,opts[+b.dataset.k].r,false)}});
 d.t=setInterval(function(){if(D!==d)return clearInterval(d.t);left--;tm.textContent=left;if(left<=5)tm.style.background="var(--ko)";if(left<=0)pick(null,false,true)},1000)}
function finish(){var d=D;d.done=true;pub({type:"done",finalScore:d.sc});if(d.odone)result();else waitFinish()}
function waitFinish(){var d=D;if(!d)return;
 app.innerHTML=hdr()+'<div class="card c" style="margin-top:30px"><div class="big" style="font-size:44px">⏳</div><h2>'+(d.oleft?'Ton adversaire s’est déconnecté.':'En attente que ton adversaire finisse...')+'</h2><p>Ton score : <b>'+d.sc+'/'+d.qs.length+'</b></p></div><button class="btn" id="hm6">Retour accueil</button>';
 $("hm6").onclick=function(){closeDuel();home()}}
function result(){var d=D,m=d.sc,o=d.osc,w=m>o?d.me:o>m?d.op:null,n=d.qs.length;
 app.innerHTML='<div class="card c" style="margin-top:30px">'+(w?'<div class="trophy">🏆</div><div class="champ">CHAMPION D’ABIDJAN !</div><h2>'+esc(w.avatar+" "+w.pseudo)+'</h2>':'<h2>🤝 ÉGALITÉ !</h2>')+'<div class="big">'+m+' – '+o+'</div>'+(w===d.op?'<div class="rev">REVANCHE ?</div>':'')+'</div>'+
 '<div class="card"><div class="row"><b style="flex:1">'+esc(d.me.avatar+" "+d.me.pseudo)+' (toi)</b><b>'+m+'/'+n+'</b></div><div class="row"><b style="flex:1">'+esc(d.op.avatar+" "+d.op.pseudo)+'</b><b>'+o+'/'+n+'</b></div></div>'+
 '<button class="btn" id="rv">Revanche</button><button class="link" style="display:block;margin:16px auto" id="hm7">Retour accueil</button>';
 $("hm7").onclick=function(){closeDuel();home()};
 $("rv").onclick=function(){if(d.role==="host")rematch();else{pub({type:"rematch"});this.disabled=true;this.textContent="En attente de ton adversaire…"}};
 if(w)conf()}
function rematch(){var d=D;d.qs=pickQs(d.theme,d.n);d.sid=Date.now();sendStart();begin()}

// ---- Branchements : bouton « Défier un ami » et retour accueil ----
var _h5=home;home=function(){closeDuel();_h5()};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#du");if(b){e.stopPropagation();duelSetup()}},true);
})();
/* ===== Foden-Quiz : 150 questions Afrique/Monde + 40 Kdo + Tournoi + Musique ===== */
(function(){
function $(i){return document.getElementById(i)}
TH["Afrique"]="#FFE680";TH["Monde"]="#A8E6E0";

// ---------- 150 QUESTIONS (75 Afrique + 75 Monde) ----------
var AF=[["Côte d’Ivoire","Yamoussoukro"],["Sénégal","Dakar"],["Mali","Bamako"],["Burkina Faso","Ouagadougou"],["Niger","Niamey"],["Guinée","Conakry"],["Liberia","Monrovia"],["Sierra Leone","Freetown"],["Ghana","Accra"],["Togo","Lomé"],["Bénin","Porto-Novo"],["Nigeria","Abuja"],["Cameroun","Yaoundé"],["Gabon","Libreville"],["Congo","Brazzaville"],["RD Congo","Kinshasa"],["Angola","Luanda"],["Zambie","Lusaka"],["Zimbabwe","Harare"],["Mozambique","Maputo"],["Madagascar","Antananarivo"],["Tanzanie","Dodoma"],["Kenya","Nairobi"],["Ouganda","Kampala"],["Rwanda","Kigali"],["Éthiopie","Addis-Abeba"],["Somalie","Mogadiscio"],["Soudan","Khartoum"],["Égypte","Le Caire"],["Libye","Tripoli"],["Tunisie","Tunis"],["Algérie","Alger"],["Maroc","Rabat"],["Mauritanie","Nouakchott"],["Tchad","N’Djaména"],["Centrafrique","Bangui"],["Soudan du Sud","Djouba"],["Érythrée","Asmara"],["Djibouti","Djibouti"],["Botswana","Gaborone"],["Namibie","Windhoek"],["Afrique du Sud","Pretoria"],["Lesotho","Maseru"],["Eswatini","Mbabane"],["Malawi","Lilongwe"],["Burundi","Gitega"],["Guinée-Bissau","Bissau"],["Gambie","Banjul"],["Cap-Vert","Praia"],["Maurice","Port-Louis"]];
var MO=[["France","Paris"],["Espagne","Madrid"],["Portugal","Lisbonne"],["Italie","Rome"],["Allemagne","Berlin"],["Royaume-Uni","Londres"],["Irlande","Dublin"],["Belgique","Bruxelles"],["Pays-Bas","Amsterdam"],["Suisse","Berne"],["Autriche","Vienne"],["Pologne","Varsovie"],["Grèce","Athènes"],["Turquie","Ankara"],["Russie","Moscou"],["Ukraine","Kiev"],["Suède","Stockholm"],["Norvège","Oslo"],["Finlande","Helsinki"],["Danemark","Copenhague"],["Islande","Reykjavik"],["Chine","Pékin"],["Japon","Tokyo"],["Corée du Sud","Séoul"],["Inde","New Delhi"],["Pakistan","Islamabad"],["Thaïlande","Bangkok"],["Vietnam","Hanoï"],["Indonésie","Jakarta"],["Philippines","Manille"],["Malaisie","Kuala Lumpur"],["Singapour","Singapour"],["Iran","Téhéran"],["Irak","Bagdad"],["Arabie saoudite","Riyad"],["Israël","Jérusalem"],["Liban","Beyrouth"],["Jordanie","Amman"],["Canada","Ottawa"],["États-Unis","Washington"],["Mexique","Mexico"],["Brésil","Brasilia"],["Argentine","Buenos Aires"],["Chili","Santiago"],["Pérou","Lima"],["Colombie","Bogota"],["Venezuela","Caracas"],["Cuba","La Havane"],["Australie","Canberra"],["Nouvelle-Zélande","Wellington"]];
function genQuestions(cat,list){
 list.forEach(function(p,i){
  var f=[list[(i+7)%50][1],list[(i+13)%50][1],list[(i+21)%50][1]];
  var q1="Quelle est la capitale de ce pays : "+p[0]+" ?";
  if(!Q.some(function(q){return q[1]===q1}))Q.push([cat,q1,[p[1]].concat(f),0,p[1]+" est la capitale de : "+p[0]+"."]);
 });
 list.slice(0,25).forEach(function(p,i){
  var f=[list[(i+9)%50][0],list[(i+17)%50][0],list[(i+27)%50][0]];
  var q2=p[1]+" est la capitale de quel pays ?";
  if(!Q.some(function(q){return q[1]===q2}))Q.push([cat,q2,[p[0]].concat(f),0,p[1]+" est la capitale de : "+p[0]+"."]);
 });
}
genQuestions("Afrique",AF);
genQuestions("Monde",MO);

// ---------- 40 KDO ----------
var KDO=["🍬 Bonbon","🍫 Chocolat","⚽ Ballon","🧢 Casquette","👟 Baskets","🎧 Écouteurs","🕶️ Lunettes","⌚ Montre","🎒 Sac à dos","📚 Livre","🧸 Peluche","🚲 Vélo","🛹 Skate","🎸 Guitare","🥁 Tambour","🎮 Manette","📱 Téléphone","👕 Maillot de Phil Foden","🏍️ Moto","📺 Télévision","👕 Maillot de la Côte d’Ivoire","🐆 Léopard","🚗 Voiture","🏠 Maison","✈️ Avion","👕 Maillot de Foden signé","💎 Diamant","👑 Couronne","🏆 Trophée","🎁 Coffre surprise","🍕 Pizza géante","🍔 Burger géant","🧃 Jus frais","🍦 Glace","🎂 Gâteau","🌴 Voyage à Assinie","🏖️ Journée à la plage","🎤 Micro","📸 Appareil photo","⭐ Étoile d’or"];
if(!S.kdo)S.kdo={};
var serie=0;
function gagnerKdo(){
 var manquants=KDO.filter(function(k){return !S.kdo[k]});
 if(!manquants.length)return;
 var k=manquants[Math.floor(Math.random()*manquants.length)];
 S.kdo[k]=1;save();
 var o=document.createElement("div");
 o.style.cssText="position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.55);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px";
 o.innerHTML='<div style="font-size:90px">🎁</div><div style="color:#FFD21F;font:900 28px system-ui">KDO GAGNÉ !</div><div style="color:#fff;font:800 24px system-ui;margin:10px 0">'+esc(k)+'</div><button class="btn" id="kdoOk">SUPER !</button>';
 document.body.appendChild(o);
 if(window.conf)conf();
 $("kdoOk").onclick=function(){o.remove()};
}
new MutationObserver(function(){
 var sh=document.querySelector(".sheet");
 if(sh&&!sh._kdo){sh._kdo=1;
  if(sh.classList.contains("ko"))serie=0;
  else{serie++;if(serie>=6){serie=0;setTimeout(gagnerKdo,700)}}}
}).observe(app,{childList:true,subtree:true});

function ecranKdo(){
 var n=Object.keys(S.kdo).length;
 app.innerHTML=back()+'<h2>🎁 Collection Kdo</h2><div class="card c"><b>Collection : '+n+' / 40 Kdo</b><p>Fais 6 bonnes réponses d’affilée pour gagner un Kdo !</p></div>'+
 '<div class="card">'+KDO.map(function(k){return '<div class="row"><b style="flex:1">'+(S.kdo[k]?esc(k):"❓ Kdo mystère")+'</b><span>'+(S.kdo[k]?"✅":"🔒")+'</span></div>'}).join("")+'</div>';
 $("bk").onclick=home;
}

// ---------- MUSIQUE ----------
var AC=window.AudioContext||window.webkitAudioContext,ac=null,mTimer=null,sonOn=S.son!==false;
function note(f,d){
 if(!sonOn)return;
 if(!ac&&AC){try{ac=new AC()}catch(e){return}}
 if(ac.state==="suspended")ac.resume();
 var o=ac.createOscillator(),g=ac.createGain();
 o.type="sine";o.frequency.value=f;g.gain.value=.05;
 o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+(d||.28));
}
function musique(on){
 clearInterval(mTimer);mTimer=null;
 if(!on)return;
 var notes=[523,587,659,784,659,587,523,440,523,659,784,880,784,659,587,523],i=0;
 mTimer=setInterval(function(){note(notes[i++%notes.length])},340);
}
var btnSon=document.createElement("button");
btnSon.textContent=sonOn?"🔊":"🔇";
btnSon.style.cssText="position:fixed;right:12px;bottom:12px;z-index:110;width:52px;height:52px;border-radius:50%;border:3px solid #1A1A1A;background:#FFD21F;font-size:24px";
document.body.appendChild(btnSon);
btnSon.onclick=function(e){e.stopPropagation();sonOn=!sonOn;S.son=sonOn;save();btnSon.textContent=sonOn?"🔊":"🔇";musique(sonOn)};
document.addEventListener("click",function(){if(sonOn&&!mTimer)musique(true)},{once:true});

// ---------- TOURNOI À DISTANCE ----------
var T=null,BROKER="wss://broker.hivemq.com:8884/mqtt",LIB="https://unpkg.com/mqtt@4.3.7/dist/mqtt.min.js";
function codeTournoi(){var c="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",s="TRN";for(var i=0;i<3;i++)s+=c[Math.floor(Math.random()*c.length)];return s}
function pubT(o){if(T&&T.client){o.who=T.id;try{T.client.publish(T.topic,JSON.stringify(o))}catch(e){}}}
function fermerT(){if(T){clearInterval(T.timer);try{T.client&&T.client.end()}catch(e){}T=null}}
function connecterT(cb){
 function go(){
  T.client=mqtt.connect(BROKER,{clientId:"foden-t-"+Math.random().toString(16).slice(2,10),clean:true,reconnectPeriod:2000});
  T.client.on("connect",function(){T.client.subscribe(T.topic,function(){cb()})});
  T.client.on("message",function(t,m){var o;try{o=JSON.parse(m.toString())}catch(e){return}if(o&&o.who!==T.id)msgT(o)});
 }
 if(window.mqtt)go();
 else{var s=document.createElement("script");s.src=LIB;s.onload=go;s.onerror=function(){toast("Connexion impossible, vérifie ton internet")};document.head.appendChild(s)}
}
function listeJoueurs(){
 var el=$("tlist");if(!el||!T)return;
 var js=Object.values(T.joueurs);
 el.innerHTML="<b>"+js.length+" joueur(s) dans le tournoi</b>"+js.map(function(j){return '<div class="row"><b style="flex:1">'+esc(j.pseudo)+'</b><b>'+j.score+' pts</b></div>'}).join("");
 var b=$("tstart");if(b)b.disabled=js.length<2;
}
function msgT(o){
 if(!T)return;
 if(o.type==="join"){
  T.joueurs[o.who]={pseudo:String(o.pseudo||"Joueur").slice(0,12),score:0,done:false};
  if(T.role==="host")pubT({type:"lobby",joueurs:T.joueurs});
  listeJoueurs();
 }
 if(o.type==="lobby"&&T.role==="guest"){T.joueurs=o.joueurs;T.joueurs[T.id]={pseudo:T.pseudo,score:0,done:false};listeJoueurs()}
 if(o.type==="start"&&T.role==="guest"){T.qs=o.questions;T.i=0;T.score=0;jouerT()}
 if(o.type==="score"&&T.joueurs[o.who]){T.joueurs[o.who].score=+o.score||0;listeJoueurs()}
 if(o.type==="done"&&T.joueurs[o.who]){T.joueurs[o.who].done=true;T.joueurs[o.who].score=+o.score||0;verifierFinT()}
}
function ecranTournoi(){
 fermerT();
 app.innerHTML=back()+'<h2>🏆 Tournoi à distance</h2><div class="card"><p>Crée un tournoi, partage le code, tout le monde joue les mêmes 10 questions. Le meilleur score gagne !</p></div><button class="btn" id="tcr">➕ Créer un tournoi</button><button class="btn mt" id="tjn">🔑 Rejoindre un tournoi</button>';
 $("bk").onclick=home;
 $("tcr").onclick=function(){
  var code=codeTournoi();
  T={role:"host",code:code,topic:"foden-quiz-tournoi/"+code,id:"h"+Math.random().toString(16).slice(2,8),pseudo:S.pseudo||"Organisateur",joueurs:{},i:0,score:0};
  T.joueurs[T.id]={pseudo:T.pseudo,score:0,done:false};
  app.innerHTML=back()+'<h2>🏆 Ton tournoi</h2><div class="card c"><p>Partage ce code :</p><div class="big" style="font-size:56px;letter-spacing:5px">'+code+'</div><button class="btn" id="twa">💬 Partager sur WhatsApp</button></div><div class="card" id="tlist">Connexion…</div><button class="btn" id="tstart" disabled>LANCER LE TOURNOI</button>';
  $("bk").onclick=function(){fermerT();home()};
  $("twa").onclick=function(){window.open("https://wa.me/?text="+encodeURIComponent("🏆 Rejoins mon tournoi Foden-Quiz ! Entre ce code dans le jeu : "+code+"\n"+location.href.split("#")[0]),"_blank")};
  connecterT(function(){listeJoueurs()});
  $("tstart").onclick=function(){
   T.qs=shuffle(Q.slice()).slice(0,10);T.i=0;T.score=0;
   pubT({type:"start",questions:T.qs});jouerT();
  };
 };
 $("tjn").onclick=function(){
  app.innerHTML=back()+'<h2>🔑 Rejoindre un tournoi</h2><div class="card"><label>Ton pseudo<input id="tp" class="in" maxlength="12" value="'+esc(S.pseudo||"")+'"></label><label>Code du tournoi<input id="tc" class="in" maxlength="6" placeholder="TRN8K2" style="text-align:center;font-size:28px;letter-spacing:4px"></label></div><button class="btn" id="tgo">REJOINDRE</button>';
  $("bk").onclick=ecranTournoi;
  $("tc").oninput=function(){this.value=this.value.toUpperCase().replace(/[^A-Z0-9]/g,"")};
  $("tgo").onclick=function(){
   var code=$("tc").value;if(code.length!==6){toast("Le code a 6 caractères");return}
   T={role:"guest",code:code,topic:"foden-quiz-tournoi/"+code,id:"g"+Math.random().toString(16).slice(2,8),pseudo:($("tp").value.trim()||"Joueur").slice(0,12),joueurs:{},i:0,score:0};
   T.joueurs[T.id]={pseudo:T.pseudo,score:0,done:false};
   app.innerHTML=back()+'<h2>🏆 Tournoi '+code+'</h2><div class="card" id="tlist">Connexion…</div><div class="card c"><b>⏳ En attente du lancement par l’organisateur…</b></div>';
   $("bk").onclick=function(){fermerT();home()};
   connecterT(function(){pubT({type:"join",pseudo:T.pseudo});listeJoueurs();setInterval(function(){if(T&&T.role==="guest"&&!T.qs)pubT({type:"join",pseudo:T.pseudo})},3000)});
  };
 };
}
function jouerT(){
 var q=T.qs[T.i],opts=shuffle(q[2].map(function(o,k){return{o:o,r:k===q[3]}})),left=15,lock=false;
 app.innerHTML='<div class="qtop"><div class="bar"><i style="width:'+(T.i/T.qs.length*100)+'%"></i></div><span class="pill" id="ttm">15</span></div>'+
 '<div class="card"><span class="tag" style="background:'+(TH[q[0]]||"#FFE680")+'">'+esc(q[0])+'</span><div class="q">'+esc(q[1])+'</div></div>'+
 opts.map(function(x,k){return '<button class="opt" data-k="'+k+'">'+esc(x.o)+'</button>'}).join("")+'<div id="tfb"></div>';
 function pick(b,r){
  if(lock)return;lock=true;clearInterval(T.timer);
  app.querySelectorAll(".opt").forEach(function(e,k){if(opts[k].r)e.classList.add("ok")});
  if(b&&!r)b.classList.add("ko");
  if(r){T.score+=10;note(880,.15);setTimeout(function(){note(1320,.2)},120)}
  else note(220,.3);
  T.joueurs[T.id].score=T.score;
  pubT({type:"score",score:T.score});
  $("tfb").innerHTML='<div class="sheet'+(r?'':' ko')+'"><div><h2>'+(r?'Bonne réponse !':'Petit faux pas')+'</h2><p>'+esc(q[4])+'</p><button class="btn" id="tnx">'+(T.i===T.qs.length-1?'Terminer':'Continuer')+'</button></div></div>';
  $("tnx").onclick=function(){T.i++;if(T.i<T.qs.length)jouerT();else finT()};
 }
 app.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){pick(b,opts[+b.dataset.k].r)}});
 T.timer=setInterval(function(){left--;var e=$("ttm");if(e)e.textContent=left;if(left<=0)pick(null,false)},1000);
}
function finT(){
 T.joueurs[T.id].done=true;
 pubT({type:"done",score:T.score});
 app.innerHTML='<div class="card c" style="margin-top:30px"><div class="big" style="font-size:44px">⏳</div><h2>Tournoi terminé pour toi !</h2><p>Ton score : <b>'+T.score+' pts</b></p><p>En attente des autres joueurs…</p></div><div class="card" id="tlist"></div>';
 listeJoueurs();verifierFinT();
}
function verifierFinT(){
 if(!T||!T.qs)return;
 var js=Object.values(T.joueurs);
 if(!js.length||!js.every(function(j){return j.done}))return;
 js.sort(function(a,b){return b.score-a.score});
 app.innerHTML='<div class="card c" style="margin-top:30px"><div class="trophy">🏆</div><div class="champ">CHAMPION DU TOURNOI</div><h2>'+esc(js[0].pseudo)+'</h2><div class="big">'+js[0].score+' pts</div></div>'+
 '<div class="card">'+js.map(function(j,i){return '<div class="row"><b style="flex:1">'+(i+1)+'. '+esc(j.pseudo)+'</b><b>'+j.score+' pts</b></div>'}).join("")+'</div>'+
 '<button class="btn" id="thome">Retour à l’accueil</button>';
 if(window.conf)conf();
 $("thome").onclick=function(){fermerT();home()};
}

// ---------- BOUTONS SUR L'ACCUEIL ----------
var _homeMaj=home;
home=function(){
 _homeMaj();
 if(!$("go"))return;
 var n=Object.keys(S.kdo).length;
 var ref=$("du")||$("go");
 ref.insertAdjacentHTML("afterend",'<button class="btn mt" id="btnTournoi">🏆 TOURNOI</button><button class="btn mt" id="btnKdo">🎁 Mes Kdo : '+n+' / 40</button>');
 $("btnTournoi").onclick=ecranTournoi;
 $("btnKdo").onclick=ecranKdo;
};
home();
})();
// Installation Android (PWA)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js");
  });
}

let installPrompt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  installPrompt = e;
  const btn = document.createElement("button");
  btn.textContent = "📲 Installer l'application";
  btn.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:90px;z-index:99999;padding:14px 20px;border-radius:999px;border:3px solid #111;background:#ffd21f;font-weight:800;font-size:16px";
  btn.onclick = async () => {
    btn.remove();
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
  };
  document.body.appendChild(btn);
});