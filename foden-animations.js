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
