var S=SND,price=1190;
window.ambient=function(A,out){/* cozy room: soft vinyl crackle + warm pad */
 var n=A.createBufferSource(),b=A.createBuffer(1,A.sampleRate*3,A.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()<.0007?(Math.random()*2-1):(Math.random()*2-1)*.02;n.buffer=b;n.loop=true;var g=A.createGain();g.gain.value=.25;var f=A.createBiquadFilter();f.type="highpass";f.frequency.value=1200;n.connect(f);f.connect(g);g.connect(out);n.start();
 [174.6,220,261.6,329.6].forEach(function(fr,i){var o=A.createOscillator(),og=A.createGain(),l=A.createOscillator(),lg=A.createGain();o.type="sine";o.frequency.value=fr;og.gain.value=.012;l.frequency.value=.05+i*.03;lg.gain.value=.01;l.connect(lg);lg.connect(og.gain);o.connect(og);og.connect(out);o.start();l.start()})};
/* garland */
var bb=$("#bulbs"),N=innerWidth<760?9:17,lit=0;for(var i=0;i<N;i++){var x=(i+.5)/N,y=30+Math.sin(x*Math.PI*4)*-30+40*Math.abs(Math.sin(x*Math.PI*2));var e=document.createElement("i");e.className="bulb";e.style.left=(x*100)+"%";e.style.top=(y+18)+"px";bb.appendChild(e)}
function light(el,i){if(el.classList.contains("on"))return;el.classList.add("on");lit++;S.tone(523*Math.pow(2,[0,2,4,7,9,12,14][i%7]/12),.5,"sine",.06);if(lit==N){toast(T("Всё подключено ♥️ Ждём вас!","Бәрі қосылды ♥️ Күтеміз!"));[0,4,7,12].forEach(function(n,k){S.tone(392*Math.pow(2,n/12),.9,"triangle",.06,k*.12)})}}
$$(".bulb").forEach(function(el,i){el.addEventListener("pointerenter",function(){light(el,i)});el.addEventListener("click",function(){light(el,i)})});
var auto=0;setTimeout(function a(){if(lit<3&&matchMedia("(hover:none)").matches){var b=$$(".bulb")[auto];if(b){light(b,auto);auto++;setTimeout(a,250)}}},1800);
/* price calc */
function calc(){var n=+$("#n").value,h=+$("#h").value;$("#nv").textContent=n;$("#hv").textContent=h;$("#tot").innerHTML=(n*h*price).toLocaleString("ru")+" ₸ <small>"+T("за всё время, кофе и чай — бесплатно","барлық уақытқа, кофе мен шай — тегін")+"</small>"}
["n","h"].forEach(function(id){$("#"+id).oninput=calc});$$("#room button").forEach(function(b){b.onclick=function(){$$("#room button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");price=+b.dataset.p;calc();S.tone(660,.08,"sine",.06)}});calc();window.onLang=calc;
/* share to "своему человеку" */
$("#share").onclick=function(){var d={title:"CONNECT — дом для друзей",text:T("Пойдём в CONNECT? Это наш дом для друзей 🫂","CONNECT-ке барайық па? Бұл — достарға арналған үй 🫂"),url:location.href};
 if(navigator.share)navigator.share(d).catch(function(){});else{try{navigator.clipboard.writeText(d.text+" "+d.url)}catch(e){}toast(T("Ссылка скопирована — отправь своему человеку 🫂","Сілтеме көшірілді — өз адамыңа жібер 🫂"))}};
/* booking via Direct */
$("#d").valueAsDate=new Date();
$("#go").onclick=function(){var msg=["Здравствуйте! Хотим забронировать CONNECT ♥️","Дата: "+($("#d").value||"—")+", "+$("#t").value,"Человек: "+$("#pn").value].join("\n");try{navigator.clipboard.writeText(msg)}catch(e){}window.open("https://ig.me/m/connect.anticafe.s","_blank");toast(T("Сообщение скопировано — вставьте в Direct","Хабарлама көшірілді — Direct-ке қойыңыз"))};
