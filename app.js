(function(){
var ua=navigator.userAgent;
if(/KAKAOTALK/i.test(ua)){location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.href);return}
var API='https://script.google.com/macros/s/AKfycbxZPx72uB2Q1khekXAEFBf8dTv65UJueucivH2sM7bzINyksMab6MLyQgSMiO4grY_vsw/exec';
var APPV=19,alive=true;
var K=window.K,D=null,client=null,page=1,cat='ALL',photos={},sel={},pending=0;
var ST={1:'재고',2:'판매',3:'정산완료',5:'배송중'};
var moved=ls('m_'+K)||{};var APP=window.APPNAME||'DESRUES';
var CSS="*{box-sizing:border-box}body{margin:0;font-family:Jost,'Noto Sans KR',sans-serif;color:#2b2724;background:#fff;-webkit-tap-highlight-color:transparent}"+
".top{padding:22px 16px 12px;text-align:center;border-bottom:1px dashed #5d5650}.br{font-weight:500;letter-spacing:.38em;font-size:17px;margin-right:-.38em}.cl{letter-spacing:.3em;font-size:11px;margin-top:6px}"+
".meta{display:flex;justify-content:center;gap:8px;font-size:12px;margin-top:10px;align-items:flex-end;letter-spacing:.15em}.meta .d{width:22px;border-bottom:2px dotted #5d5650;margin-bottom:4px}.meta b{letter-spacing:0}"+
".pages{display:flex;border-bottom:1px solid #2b2724;position:sticky;top:0;background:#fff;z-index:4}.pages button{flex:1;font:inherit;font-size:11px;letter-spacing:.1em;padding:12px 0;border:0;background:#fff;color:#7a736a}.pages button.a{color:#111;font-weight:500;box-shadow:inset 0 -3px 0 #111}"+
".tabs{display:flex;gap:6px;padding:12px 14px;overflow-x:auto;scrollbar-width:none}.tabs::-webkit-scrollbar{display:none}.tab{border:1px solid #2b2724;padding:6px 11px;font-size:10px;letter-spacing:.2em;white-space:nowrap;background:#fff;font-family:inherit;color:#2b2724}.tab.a{background:#111;color:#fff}.tab .n{display:block;font-size:10px;letter-spacing:0;margin-top:3px}"+
".it{display:flex;gap:12px;padding:12px 16px;border-bottom:1px dotted #b9b2a8}.ph{width:68px;height:68px;flex:none;border:1px dashed #b9b2a8;display:flex;align-items:center;justify-content:center;font-size:8px;letter-spacing:.2em;color:#b9b2a8}.ph img{width:64px;height:64px;object-fit:contain}"+
".in{flex:1;min-width:0}.nm{font-size:14px;font-weight:500}.sp{font-size:11px;color:#7a736a;margin:2px 0 8px}.cks{display:flex;gap:8px;flex-wrap:wrap}.ck.wait{opacity:.35}"+
".ck{display:flex;align-items:center;gap:6px;border:1px solid #d6d1c7;padding:6px 9px;font-size:11px;color:#a39b90;background:#fff;font-family:inherit}.bx{width:18px;height:18px;border:1.4px solid #2b2724;display:flex;align-items:center;justify-content:center;font-size:13px;color:#fff}.ck.on{border-color:#111;color:#111;font-weight:500}.ck.on .bx{background:#111}"+
".sub{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;font-size:12px;border-bottom:1px dotted #b9b2a8;background:#f4f2ee}.sub button{font:inherit;font-size:11px;border:1px solid #111;background:#fff;padding:5px 10px;color:#111}"+
".empty,.msg{text-align:center;color:#a39b90;padding:40px 16px;font-size:13px}.msg{padding:70px 16px;letter-spacing:.2em;font-size:12px}"+
".bar{position:fixed;left:0;right:0;bottom:0;background:#111;color:#fff;display:flex;justify-content:space-between;align-items:center;padding:14px 16px calc(14px + env(safe-area-inset-bottom));font-size:12px;letter-spacing:.12em;z-index:5}"+
".bar button{font:inherit;font-size:11px;letter-spacing:.15em;background:#fff;color:#111;border:0;padding:8px 12px}.bar .btns{display:flex;gap:6px}.bar button.ghost{background:#111;color:#fff;border:1px solid #fff}.bar button:disabled{opacity:.35}"+
".modal{position:fixed;inset:0;background:rgba(0,0,0,.45);display:none;align-items:center;justify-content:center;padding:20px;z-index:10}.modal .box{background:#fff;padding:22px;max-width:340px;width:100%;border:1px dashed #5d5650;font-size:13px;line-height:1.7}"+
".modal .row{display:flex;justify-content:space-between;gap:10px}.modal .btns{display:flex;gap:8px;margin-top:16px}.modal .btns button{flex:1;font:inherit;padding:10px;border:1px solid #111;background:#fff;color:#111}.modal .btns .ok{background:#111;color:#fff}"+
".modal .list{max-height:40vh;overflow:auto;margin:10px 0;border-top:1px dotted #b9b2a8;border-bottom:1px dotted #b9b2a8;padding:6px 0;font-size:12px}.modal .tot{font-weight:500}"+
".pk{position:fixed;inset:0;background:#fff;z-index:9;display:none;flex-direction:column}.pk .hd{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid #2b2724;font-size:12px;letter-spacing:.2em}.pk .hd button{font:inherit;font-size:20px;border:0;background:none;padding:0 6px;color:#111}.pk .bd{flex:1;overflow:auto;padding-bottom:30px}.pk .it{cursor:pointer}.qty{display:flex;align-items:center;justify-content:center;gap:18px;margin:14px 0}.qty button{font:inherit;width:44px;height:44px;font-size:22px;border:1px solid #111;background:#fff;color:#111}.qty b{font-size:22px;min-width:40px;text-align:center}.ord{font-size:11px;color:#111;font-weight:500}.dn{opacity:.55}"+
".foot{text-align:center;font-size:10px;letter-spacing:.3em;color:#a39b90;padding:18px 0 100px}.clients{display:flex;gap:6px;justify-content:center;margin-top:12px;flex-wrap:wrap}.clients button{font:inherit;font-size:12px;border:1px solid #2b2724;background:#fff;color:#2b2724;padding:6px 12px}.clients button.a{background:#111;color:#fff;border-color:#111}.sync{position:absolute;top:8px;right:12px;font-size:10px;color:#b9b2a8;letter-spacing:.1em}"+
".sl{margin-top:8px}.su{display:flex;align-items:center;gap:8px;margin-top:6px}.dt{font:inherit;font-size:12px;border:0;border-bottom:1px solid #2b2724;background:none;padding:2px 0;color:#2b2724;min-width:92px;text-align:left}.di{display:block;width:100%;font:inherit;font-size:16px;padding:10px;border:1px solid #2b2724;margin-top:14px;background:#fff;color:#111}"+
".vs{display:flex;gap:8px;margin-top:14px}.vs button{flex:1;font:inherit;padding:11px 6px;border:1px solid #2b2724;background:#fff;color:#2b2724}.vs button.a{background:#111;color:#fff;font-weight:500}.vh{text-align:center;font-size:12px;color:#7a736a;margin-top:8px}.modal .btns .ok:disabled{opacity:.35}"+
"#g{position:fixed;left:0;right:0;bottom:0;background:#2b2724;color:#fff;padding:16px 16px calc(16px + env(safe-area-inset-bottom));font-size:15px;line-height:1.6;display:none;z-index:11}#g b{font-size:16px}#g button{font:inherit;border:0;padding:10px 18px;margin-top:8px}#g .x{position:absolute;right:8px;top:6px;background:none;color:#fff;font-size:24px;padding:4px 10px;margin:0}#g .i{background:#fff;color:#111;font-weight:600}";
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
var fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Jost:wght@400;500&family=Noto+Sans+KR:wght@400;500&display=swap';document.head.appendChild(fl);
document.body.innerHTML='<div class="top" style="position:relative"><span class="sync" id="sync"></span><div class="br">ATELIER DESRUES</div><div class="cl">CHECK LIST</div><div class="meta">CLIENT<span class="d"></span><b id="cname"></b></div><div class="clients" id="clients"></div></div>'+
'<div class="pages"><button id="pg1">재고</button><button id="pg2">판매완료</button><button id="pg3">정산완료</button><button id="pg5">배송중</button><button id="pg4">예약주문</button></div>'+
'<div class="tabs" id="tabs"></div><div id="list"><div class="msg">LOADING</div></div><div class="foot">DESRUES-VINTAGE.COM</div><div class="bar" id="bar"></div>'+
'<div class="modal" id="modal"><div class="box" id="mbox"></div></div><div id="g"><button class="x" id="gx">×</button><div id="gt"></div></div><div class="pk" id="pk"><div class="hd"><span>예약할 제품 고르기</span><button onclick="closePk()">×</button></div><div class="tabs" id="pkt"></div><div class="bd" id="pkb"></div></div>';
function $(i){return document.getElementById(i)}
[1,2,3,4,5].forEach(function(p){$('pg'+p).onclick=function(){setPage(p)}});
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function won(n){return n.toLocaleString('ko-KR')+'원'}
function md(s){if(!s)return'';var p=s.split('-');return (+p[1])+'/'+(+p[2])}
function today(){var t=new Date();return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2)}
function sync(t){$('sync').textContent=t||''}
function setPage(p){page=p;cat='ALL';sel={};render();window.scrollTo(0,0)}
function pickClient(){if(!client||!D.clients.some(function(c){return c.code===client}))client=ls('c_'+K)||D.clients[0].code;if(!D.clients.some(function(c){return c.code===client}))client=D.clients[0].code}
window.setClient=function(c){client=c;ls('c_'+K,c);cat='ALL';sel={};render();window.scrollTo(0,0)};
function idn(x){x=String(x.id);return /^tmp/.test(x)?Infinity:+(x.replace(/^.*-/,'').replace(/\D/g,''))||0}
function dsc(a,b){return a===b?0:a<b?1:-1}
function mine(){return D.items.filter(function(i){return i.client===client})}
window.pick=function(id){if(/^tmp/.test(id))return;if(sel[id])delete sel[id];else sel[id]=1;var on=!!sel[id],off=page===1?'팔리면 선택':'선택';document.querySelectorAll('.ck[data-id="'+id+'"]').forEach(function(b){b.className='ck'+(on?' on':'');b.firstChild.textContent=on?'✓':'';b.lastChild.textContent=on?'선택됨':off});render(true)};
window.setCat=function(c){cat=c;render()};
function selected(){return mine().filter(function(i){return sel[i.id]&&i.status===ST[page]})}
function sum(a){return a.reduce(function(s,i){return s+i.price},0)}
function ph(i){return '<div class="ph">'+(photos[i.photo]?'<img src="'+photos[i.photo]+'">':'PHOTO')+'</div>'}
function spec(i){return [i.metal,i.size,won(i.price)].filter(Boolean).join(' · ')}
function box(i,on,label){return '<button class="ck '+(on?'on':'')+'" data-id="'+i.id+'" onclick="pick(this.dataset.id)"><span class="bx">'+(on?'✓':'')+'</span>'+label+'</button>'}
function row(i,extra,label){var on=!!sel[i.id];return '<div class="it">'+ph(i)+'<div class="in"><div class="nm">'+i.name+'</div><div class="sp">'+spec(i)+extra+'</div><div class="cks">'+box(i,on,on?'선택됨':label)+'</div></div></div>'}
function render(barOnly){
 if(!D)return;
 var cl=D.clients.filter(function(c){return c.code===client})[0];$('cname').textContent=cl?cl.name:'';$('clients').innerHTML=D.clients.length>1?D.clients.map(function(c){return '<button class="'+(c.code===client?'a':'')+'" data-c="'+c.code+'" onclick="setClient(this.dataset.c)">'+c.name+'</button>'}).join(''):'';
 var all=mine();
 [1,2,3,5].forEach(function(p){var b=$('pg'+p),n=all.filter(function(i){return i.status===ST[p]}).length;b.className=page===p?'a':'';b.textContent={1:'재고 ',2:'판매완료 ',3:'정산완료 ',5:'배송중 '}[p]+n});
 var ords=myOrders(),wait=ords.filter(function(o){return o.status==='예약'});var useOrd=true;$('pg4').style.display=useOrd?'':'none';if(!useOrd&&page===4)page=1;$('pg4').className=page===4?'a':'';$('pg4').textContent='예약주문 '+wait.reduce(function(a,o){return a+o.qty},0);
 var its=all.filter(function(i){return i.status===ST[page]}),s=selected(),dis=s.length?'':'disabled',h='',bar='';
 var cats=[];its.forEach(function(i){if(cats.indexOf(i.catEn)<0)cats.push(i.catEn)});
 $('tabs').innerHTML=page===1?['ALL'].concat(cats).map(function(c){return '<button class="tab '+(c===cat?'a':'')+'" data-c="'+c+'" onclick="setCat(this.dataset.c)">'+c+'<span class="n">'+(c==='ALL'?its.length:its.filter(function(i){return i.catEn===c}).length)+'점</span></button>'}).join(''):'';
 if(page===1){
  var show=its.filter(function(i){return cat==='ALL'||i.catEn===cat}),groups=[],by={};
  show.forEach(function(i){if(!by[i.code]){by[i.code]=[];groups.push(i.code)}by[i.code].push(i)});
  var g0=groups.slice(),nm0=g0.map(function(c){return by[c][0].name});groups.sort(function(a,b){var x=by[a][0],y=by[b][0];return x.price-y.price||cats.indexOf(x.catEn)-cats.indexOf(y.catEn)||nm0.indexOf(x.name)-nm0.indexOf(y.name)||g0.indexOf(a)-g0.indexOf(b)});
  groups.forEach(function(code){var u=by[code],f=u[0];
   h+='<div class="it">'+ph(f)+'<div class="in"><div class="nm">'+f.name+'</div><div class="sp">'+spec(f)+' · '+u.length+'점</div><div class="cks">'+u.map(function(i){return box(i,!!sel[i.id],sel[i.id]?'선택됨':'팔리면 선택')}).join('')+'</div></div></div>'});
  if(!groups.length)h='<div class="empty">재고가 없어요</div>';
  bar='<span>선택 '+s.length+'점 · '+won(sum(s))+'</span><span class="btns">'+(D.who.admin&&s.length?'<button class="ghost" onclick="ask(5)">배송중으로</button>':'')+'<button onclick="ask(1)" '+dis+'>판매완료</button></span>';
 } else if(page===2){
  its.sort(function(a,b){var x=a.sold||'',y=b.sold||'';return dsc(x,y)||(moved[b.id]||0)-(moved[a.id]||0)});
  var allOn=its.length&&its.every(function(i){return sel[i.id]});
  if(its.length)h='<div class="sub"><span>판매완료 '+its.length+'점 · '+won(sum(its))+'</span><button onclick="selAll()">'+(allOn?'선택 해제':'전체 선택')+'</button></div>';
  if(client==='c4'){var sg=[],sb={};its.forEach(function(i){if(!sb[i.code]){sb[i.code]=[];sg.push(i.code)}sb[i.code].push(i)});
   sg.forEach(function(code){var u=sb[code],f=u[0];
    h+='<div class="it">'+ph(f)+'<div class="in"><div class="nm">'+f.name+'</div><div class="sp">'+spec(f)+'</div><div class="ord">수량 '+u.length+'개</div><div class="sl">'+u.map(function(i){var on=!!sel[i.id];return '<div class="su"><button class="dt" data-id="'+i.id+'" onclick="editSold(this.dataset.id)">판매 '+(md(i.sold)||'날짜 없음')+' ✎</button>'+box(i,on,on?'선택됨':'선택')+'</div>'}).join('')+'</div></div></div>'})}
  else its.forEach(function(i){h+=row(i,' · 판매 '+md(i.sold),'선택')});
  if(!its.length)h='<div class="empty">판매완료된 제품이 없어요</div>';
  bar='<span>선택 '+s.length+'점 · 입금 '+won(Math.round(sum(s)*0.7))+'</span><span class="btns"><button class="ghost" onclick="ask(0)" '+dis+'>판매 취소</button><button onclick="ask(2)" '+dis+'>정산하기</button></span>';
 } else if(page===5){
  its.sort(function(a,b){return dsc(idn(a),idn(b))});
  var allOn5=its.length&&its.every(function(i){return sel[i.id]});
  if(its.length)h='<div class="sub"><span>배송중 '+its.length+'점 · '+won(sum(its))+'</span>'+(D.who.admin?'<button onclick="selAll()">'+(allOn5?'선택 해제':'전체 선택')+'</button>':'')+'</div>';
  var g5=[],b5={};its.forEach(function(i){if(!b5[i.code]){b5[i.code]=[];g5.push(i.code)}b5[i.code].push(i)});
  g5.forEach(function(code){var u=b5[code],f=u[0];
   h+='<div class="it">'+ph(f)+'<div class="in"><div class="nm">'+f.name+'</div><div class="sp">'+spec(f)+' · '+u.length+'점</div>'+(D.who.admin?'<div class="cks">'+u.map(function(i){return box(i,!!sel[i.id],sel[i.id]?'선택됨':'선택')}).join('')+'</div>':'<div class="ord">배송중 · 도착하면 재고로 들어가요</div>')+'</div></div>'});
  if(!its.length)h='<div class="empty">배송중인 제품이 없어요</div>';
  bar=D.who.admin?'<span>선택 '+s.length+'점 · '+won(sum(s))+'</span><button onclick="ask(4)" '+dis+'>납품완료</button>':'<span>배송중 '+its.length+'점</span><span>'+won(sum(its))+'</span>';
 } else if(page===4){
  var so=wait.filter(function(o){return sel[o.id]}),od=so.length?'':'disabled';
  h='<div class="sub"><span>예약 '+wait.length+'건 · '+wait.reduce(function(a,o){return a+o.qty},0)+'점</span><button onclick="openPk()">+ 예약하기</button></div>';
  wait.slice().sort(function(a,b){return dsc(a.ordered,b.ordered)||dsc(idn(a),idn(b))}).forEach(function(o){var on=!!sel[o.id];
   h+='<div class="it">'+ph(o)+'<div class="in"><div class="nm">'+o.name+'</div><div class="sp">'+spec(o)+'</div><div class="ord">수량 '+o.qty+'개 · 예약 '+md(o.ordered)+'</div><div class="cks" style="margin-top:8px">'+(/^tmp/.test(o.id)?box(o,false,'선택').replace('class="ck ','class="ck wait '):box(o,on,on?'선택됨':'선택'))+'</div></div></div>'});
  if(!wait.length)h+='<div class="empty">예약된 제품이 없어요<br><br>손님이 미리 주문하면 [+ 예약하기]로 넣어 주세요</div>';
  var shp=ords.filter(function(o){return o.status==='배송중'}).sort(function(a,b){return dsc(a.ordered,b.ordered)||dsc(idn(a),idn(b))});
  if(shp.length){h+='<div class="sub"><span>배송 중인 예약</span><span>'+shp.length+'건 · '+shp.reduce(function(a,o){return a+o.qty},0)+'점</span></div>';shp.forEach(function(o){h+='<div class="it">'+ph(o)+'<div class="in"><div class="nm">'+o.name+'</div><div class="sp">'+spec(o)+'</div><div class="ord">수량 '+o.qty+'개 · 예약 '+md(o.ordered)+' · 배송중</div>'+(D.who.admin?'<div class="cks" style="margin-top:8px">'+box(o,!!sel[o.id],sel[o.id]?'선택됨':'선택')+'</div>':'')+'</div></div>'})}
  var done=ords.filter(function(o){return o.status==='납품완료'}).sort(function(a,b){return dsc(a.delivered,b.delivered)||dsc(a.ordered,b.ordered)||dsc(idn(a),idn(b))}).slice(0,30);
  if(done.length){h+='<div class="sub"><span>납품 완료된 예약</span><span>'+done.length+'건</span></div>';done.forEach(function(o){h+='<div class="it dn">'+ph(o)+'<div class="in"><div class="nm">'+o.name+'</div><div class="sp">'+spec(o)+'</div><div class="ord">수량 '+o.qty+'개 · 예약 '+md(o.ordered)+' · 납품 '+md(o.delivered)+'</div>'+(D.who.admin?'<div class="cks" style="margin-top:8px">'+box(o,!!sel[o.id],sel[o.id]?'선택됨':'선택')+'</div>':'')+'</div></div>'})}
  var sd=done.filter(function(o){return sel[o.id]}),ss=shp.filter(function(o){return sel[o.id]});
  bar=sd.length?'<span>납품완료 선택 '+sd.length+'건</span><span class="btns"><button class="ghost" onclick="askOrd(2)">납품 취소</button></span>':ss.length?'<span>배송중 선택 '+ss.length+'건</span><span class="btns"><button class="ghost" onclick="askOrd(4)">배송 취소</button><button onclick="askOrd(5)">납품완료</button></span>':'<span>선택 '+so.length+'건</span><span class="btns"><button class="ghost" onclick="askOrd(0)" '+od+'>예약 취소</button>'+(D.who.admin?'<button class="ghost" onclick="askOrd(3)" '+od+'>배송중으로</button><button onclick="askOrd(1)" '+od+'>납품완료</button>':'')+'</span>';
 } else {
  var dates=[];its.forEach(function(i){if(dates.indexOf(i.settled)<0)dates.push(i.settled)});dates.sort().reverse();
  dates.forEach(function(d){var u=its.filter(function(i){return i.settled===d}).sort(function(a,b){return dsc(a.sold||'',b.sold||'')||(moved[b.id]||0)-(moved[a.id]||0)}),amt=sum(u);
   h+='<div class="sub"><span>'+d.replace(/-/g,'.')+' 정산 · '+u.length+'점</span><span>'+won(amt)+' · 입금 '+won(Math.round(amt*0.7))+'</span></div>';
   u.forEach(function(i){h+=row(i,' · 판매 '+md(i.sold),'선택')})});
  if(!dates.length)h='<div class="empty">아직 정산된 제품이 없어요</div>';
  bar=s.length?'<span>선택 '+s.length+'점</span><button class="ghost" onclick="ask(3)">정산 취소</button>':'<span>정산완료 '+its.length+'점</span><span>'+won(sum(its))+'</span>';
 }
 if(!barOnly)$('list').innerHTML=h;$('bar').innerHTML=bar;
}
function osig(){return myOrders().map(function(o){return o.code+'|'+o.qty+'|'+o.status+'|'+o.ordered}).sort().join(',')}
function setOrders(d){var before=osig();if(d.items){D=d;pickClient()}else{var old=D.orders||[],used={};old.filter(function(t){return /^tmp/.test(t.id)}).forEach(function(t){var m=d.orders.filter(function(n){return !used[n.id]&&n.code===t.code&&+n.qty===+t.qty&&n.status==='예약'&&!old.some(function(x){return x.id===n.id})})[0];if(!m)return;used[m.id]=1;document.querySelectorAll('.ck[data-id="'+t.id+'"]').forEach(function(b){b.setAttribute('data-id',m.id);b.lastChild.textContent='선택';b.classList.remove('wait')})});D.orders=d.orders}ls('d_'+K,D);sync(pending?'저장 중…':'');if(osig()!==before)render();else if(d.items)render(true)}
function myOrders(){return (D.orders||[]).filter(function(o){return o.client===client})}
var pcat='ALL',pq=null;
window.openPk=function(){pcat='ALL';rpk();$('pk').style.display='flex'};
window.closePk=function(){$('pk').style.display='none'};
window.setPcat=function(c){pcat=c;rpk();$('pkb').scrollTop=0};
function rpk(){var cs=(D.catalog||[]).filter(function(c){return (c.cl||[]).indexOf(client)>=0}),cats=[];cs.forEach(function(c){if(cats.indexOf(c.catEn)<0)cats.push(c.catEn)});
 $('pkt').innerHTML=['ALL'].concat(cats).map(function(c){return '<button class="tab '+(c===pcat?'a':'')+'" data-c="'+c+'" onclick="setPcat(this.dataset.c)">'+c+'</button>'}).join('');
 $('pkb').innerHTML=pkGroups(cs.filter(function(c){return pcat==='ALL'||c.catEn===pcat})).map(function(g){return '<div class="it" data-c="'+g.map(function(c){return c.code}).join(',')+'" onclick="pickProd(this.dataset.c)">'+ph(g[0])+'<div class="in"><div class="nm">'+g[0].name+'</div><div class="sp">'+gspec(g)+'</div></div></div>'}).join('')||'<div class="empty">이 거래처에 납품한 제품이 없어요</div>'}
// 모든 거래처: 이름이 같고 골드·실버 두 가지인 제품은 한 줄로 묶고, 누르면 골드/실버를 고르게 함 (2026-12-26)
var GM={'골드':1,'실버':2};
function pkGroups(cs){var out=[],by={};
 cs.forEach(function(c){var k=c.catEn+'|'+c.name,g=by[k];
  if(g&&GM[c.metal]&&g.length===1&&g[0].metal!==c.metal){g.push(c);g.sort(function(a,b){return GM[a.metal]-GM[b.metal]});return}
  g=[c];out.push(g);if(GM[c.metal]&&!by[k])by[k]=g});return out}
function uniq(a){return a.filter(function(x,i){return x&&a.indexOf(x)===i})}
function gspec(g){if(g.length<2)return spec(g[0]);var ps=uniq(g.map(function(c){return c.price})).sort(function(a,b){return a-b});return [g.map(function(c){return c.metal}).join('/'),uniq(g.map(function(c){return c.size})).join('/'),ps.map(won).join('~')].filter(Boolean).join(' · ')}
window.pickProd=function(codes){var v=codes.split(',').map(function(code){return (D.catalog||[]).filter(function(x){return x.code===code})[0]}).filter(Boolean);if(!v.length)return;pq={v:v,c:v.length>1?null:v[0],n:1};rq()};
window.setV=function(code){pq.c=pq.v.filter(function(c){return c.code===code})[0]||null;rq()};
function rq(){var c=pq.c,f=c||pq.v[0],two=pq.v.length>1,sz=uniq(pq.v.map(function(x){return x.size})).length>1;
 $('mbox').innerHTML='<b>예약하기</b><div style="display:flex;gap:12px;margin-top:10px">'+ph(f)+'<div><div class="nm">'+f.name+'</div><div class="sp">'+(c?spec(c):gspec(pq.v))+'</div></div></div>'+(two?'<div class="vs">'+pq.v.map(function(x){return '<button class="'+(x===c?'a':'')+'" data-c="'+x.code+'" onclick="setV(this.dataset.c)">'+x.metal+(sz&&x.size?' '+x.size:'')+'</button>'}).join('')+'</div>'+(c?'':'<div class="vh">골드·실버 중에 골라 주세요</div>'):'')+'<div class="qty"><button onclick="setQ(-1)">−</button><b>'+pq.n+'</b><button onclick="setQ(1)">+</button></div><div class="row tot"><span>수량 '+pq.n+'개</span><span>'+(c?won(c.price*pq.n):'')+'</span></div><div class="btns"><button onclick="closeM()">닫기</button><button class="ok" onclick="placeOrd()"'+(c?'':' disabled')+'>예약하기</button></div>';$('modal').style.display='flex'}
function gotOrd(t,o){D.orders=D.orders.map(function(x){return x.id===t.id?o:x});document.querySelectorAll('.ck[data-id="'+t.id+'"]').forEach(function(b){b.setAttribute('data-id',o.id);b.lastChild.textContent='선택';b.classList.remove('wait')});ls('d_'+K,D);sync(pending?'저장 중…':'')}
window.setQ=function(d){pq.n=Math.max(1,Math.min(99,pq.n+d));rq()};
window.placeOrd=function(){if(!pq||!pq.c)return;var c=pq.c,n=pq.n,tmp={id:'tmp'+Date.now(),client:client,cat:c.cat,catEn:c.catEn,code:c.code,name:c.name,metal:c.metal,size:c.size,price:c.price,photo:c.photo,qty:n,status:'예약',ordered:today(),delivered:''};
 D.orders=(D.orders||[]).concat([tmp]);closeM();closePk();page=4;sel={};render();window.scrollTo(0,0);sync('저장 중…');pending++;
 fetch(API,{method:'POST',body:JSON.stringify({k:K,action:'order',code:c.code,qty:n,client:client,lite:1})}).then(function(r){return r.json()}).then(function(j){pending--;if(!j.ok)throw new Error(j.e);if(j.d.order)gotOrd(tmp,j.d.order);else setOrders(j.d)})
 .catch(function(){pending=Math.max(0,pending-1);D.orders=D.orders.filter(function(o){return o.id!==tmp.id});sync('');render();alert('예약이 저장되지 않았어요. 인터넷 연결을 확인하고 다시 해 주세요.')})};
var OA={0:['예약','취소','cancelOrder','예약을 취소할까요?','예약 취소'],1:['예약','납품완료','deliver','납품완료로 처리할까요? 예약주문 탭 아래 \'납품 완료된 예약\'으로 옮겨져요.','납품완료'],2:['납품완료','예약','undeliver','납품완료를 취소할까요? 다시 예약으로 돌아가고, 재고에 넣었던 제품은 재고에서 빠져요.','납품 취소'],3:['예약','배송중','ship','배송중으로 바꿀까요? 수량만큼 배송중 탭에 들어가고, 도착하면 납품완료를 눌러 재고로 넘겨요.','배송중으로'],4:['배송중','예약','unship','배송을 취소할까요? 다시 예약으로 돌아가고, 배송중에 넣었던 제품은 빠져요.','배송 취소'],5:['배송중','납품완료','deliver','납품완료로 처리할까요? 배송중이던 제품이 재고에 들어가요.','납품완료']};
window.askOrd=function(a){var t=OA[a],so=myOrders().filter(function(o){return o.status===t[0]&&sel[o.id]});if(!so.length)return;var cl=D.clients.filter(function(c){return c.code===client})[0];
 $('mbox').innerHTML='<b>'+cl.name+'</b><div style="margin-top:4px">'+t[3]+'</div><div class="list">'+so.map(function(o){return '<div class="row"><span>'+o.name+'</span><span>'+o.qty+'개</span></div>'}).join('')+'</div><div class="btns"><button onclick="closeM()">닫기</button><button class="ok" onclick="'+(a===1?'askStock()':'goOrd('+a+')')+'">'+t[4]+'</button></div>';$('modal').style.display='flex'};
window.askStock=function(){$('mbox').innerHTML='<b>재고에 포함시킬까요?</b><div style="margin-top:4px">예를 누르면 납품한 수량만큼 이 거래처 재고에 들어가요.</div><div class="btns"><button onclick="goOrd(1,0)">아니요</button><button class="ok" onclick="goOrd(1,1)">예</button></div>';$('modal').style.display='flex'};
window.goOrd=function(a,stock){closeM();var t=OA[a],from=t[0],so=myOrders().filter(function(o){return o.status===from&&sel[o.id]}),ids=so.map(function(o){return o.id});so.forEach(function(o){o._d=o.delivered;o.status=t[1];o.delivered=t[1]==='납품완료'?today():''});sel={};render();sync('저장 중…');pending++;
 fetch(API,{method:'POST',body:JSON.stringify({k:K,ids:ids,action:t[2],stock:!!stock})}).then(function(r){return r.json()}).then(function(j){pending--;if(!j.ok)throw new Error(j.e);setOrders(j.d)})
 .catch(function(e){pending=Math.max(0,pending-1);so.forEach(function(o){o.status=from;o.delivered=o._d||''});sync('');render();alert(e&&e.message&&!/fetch|network|JSON/i.test(e.message)?e.message:'저장이 안 됐어요. 인터넷 연결을 확인하고 다시 해 주세요.')})};
window.editSold=function(id){var i=D.items.filter(function(x){return x.id===id})[0];if(!i||i.status!=='판매')return;
 $('mbox').innerHTML='<b>판매 날짜 바꾸기</b><div style="display:flex;gap:12px;margin-top:10px">'+ph(i)+'<div><div class="nm">'+i.name+'</div><div class="sp">'+spec(i)+'</div></div></div><input type="date" class="di" id="sdate" value="'+(i.sold||today())+'" max="'+today()+'"><div class="btns"><button onclick="closeM()">닫기</button><button class="ok" data-id="'+i.id+'" onclick="saveSold(this.dataset.id)">저장</button></div>';$('modal').style.display='flex'};
window.saveSold=function(id){var v=$('sdate').value,i=D.items.filter(function(x){return x.id===id})[0];if(!i)return;if(!/^\d{4}-\d{2}-\d{2}$/.test(v)){alert('날짜를 골라 주세요');return}if(v>today()){alert('오늘 이후 날짜는 넣을 수 없어요');return}closeM();if(v===i.sold)return;
 var old=i.sold;i.sold=v;render(true);document.querySelectorAll('.dt[data-id="'+id+'"]').forEach(function(b){b.textContent='판매 '+md(v)+' ✎';b.style.opacity='.4'});pending++;sync('저장 중…');
 fetch(API,{method:'POST',body:JSON.stringify({k:K,ids:[id],action:'setSold',date:v})}).then(function(r){return r.json()}).then(function(j){pending--;if(!j.ok)throw new Error(j.e);
  j.r.forEach(function(x){var y=D.items.filter(function(z){return z.id===x.id})[0];if(y){y.status=x.status;y.sold=x.sold;y.settled=x.settled}});ls('d_'+K,D);sync(pending?'저장 중…':'');render()})
 .catch(function(e){pending=Math.max(0,pending-1);i.sold=old;sync('');render();alert(e&&e.message&&!/fetch|network|JSON/i.test(e.message)?e.message:'저장이 안 됐어요. 인터넷 연결을 확인하고 다시 해 주세요.')})};
window.selAll=function(){var its=mine().filter(function(i){return i.status===ST[page]});var on=its.every(function(i){return sel[i.id]});sel={};if(!on)its.forEach(function(i){sel[i.id]=1});render()};
var ACT={1:['sell','판매완료로 옮길까요?','판매완료'],0:['unsell','판매를 취소하고 재고로 되돌릴까요?','판매 취소'],2:['settle','입금하신 제품을 정산할까요?','정산하기'],3:['unsettle','정산을 취소하고 판매완료로 되돌릴까요?','정산 취소'],4:['arrive','납품완료로 처리할까요? 선택한 제품이 재고에 들어가요.','납품완료'],5:['unarrive','배송중으로 되돌릴까요? 선택한 제품이 재고에서 빠져요.','배송중으로']};
window.ask=function(a){var s=selected();if(!s.length)return;var amt=sum(s),cl=D.clients.filter(function(c){return c.code===client})[0],t=ACT[a];
 $('mbox').innerHTML='<b>'+cl.name+'</b><div style="margin-top:4px">'+t[1]+'</div><div class="list">'+s.map(function(i){return '<div class="row"><span>'+i.name+'</span><span>'+won(i.price)+'</span></div>'}).join('')+'</div><div class="row tot"><span>합계 '+s.length+'점</span><span>'+won(amt)+'</span></div>'+(a===2?'<div class="row tot"><span>입금액 (70%)</span><b>'+won(Math.round(amt*0.7))+'</b></div>':'')+'<div class="btns"><button onclick="closeM()">닫기</button><button class="ok" onclick="go('+a+')">'+t[2]+'</button></div>';
 $('modal').style.display='flex'};
window.closeM=function(){$('modal').style.display='none'};
window.go=function(a){closeM();var s=selected(),ids=s.map(function(i){return i.id}),prev=s.map(function(i){return [i,i.status,i.sold,i.settled]}),d=today();
 s.forEach(function(i){if(a===1){i.status='판매';i.sold=d}else if(a===0){i.status='재고';i.sold=''}else if(a===2){i.status='정산완료';i.settled=d}else if(a===4){i.status='재고'}else if(a===5){i.status='배송중'}else{i.status='판매';i.settled=''}});if(a===1||a===2){var now=Date.now();s.forEach(function(i){moved[i.id]=now});ls('m_'+K,moved)}sel={};if(a===1)page=2;else if(a===2)page=3;else if(a===4)page=1;else if(a===5)page=5;cat='ALL';render();window.scrollTo(0,0);
 pending++;sync('저장 중…');
 fetch(API,{method:'POST',body:JSON.stringify({k:K,ids:ids,action:ACT[a][0]})}).then(function(r){return r.json()}).then(function(j){
  pending--;if(!j.ok)throw new Error(j.e);
  j.r.forEach(function(x){var i=D.items.filter(function(y){return y.id===x.id})[0];if(i){i.status=x.status;i.sold=x.sold;i.settled=x.settled}});
  if(j.o)D.orders=j.o;
  ls('d_'+K,D);sync(pending?'저장 중…':'');render();
 }).catch(function(){pending=Math.max(0,pending-1);prev.forEach(function(p){p[0].status=p[1];p[0].sold=p[2];p[0].settled=p[3]});sync('');render();alert('저장이 안 됐어요. 인터넷 연결을 확인하고 다시 해 주세요.')})};
function load(){
 var c=ls('d_'+K),pc=ls('p_'+K);if(pc)photos=pc;
 if(c&&c.clients){D=c;pickClient();render();sync('새로고침 중…')}
 fetch(API+'?api=data&k='+encodeURIComponent(K)).then(function(r){return r.json()}).then(function(j){
  if(!j.ok)throw new Error(j.e);
  if(!alive)return;
  if(j.d.appv&&+j.d.appv>APPV&&!window.__upg){window.__upg=1;alive=false;var sc=document.createElement('script');sc.src='../app.js?v='+j.d.appv;document.body.appendChild(sc);return}
  if(!pending){D=j.d;pickClient();ls('d_'+K,D);render()}
  sync('');
  fetch(API+'?api=photos&k='+encodeURIComponent(K)).then(function(r){return r.json()}).then(function(j2){if(j2.ok){photos=j2.p;ls('p_'+K,photos);render()}}).catch(function(){});
 }).catch(function(){sync('');if(!D)$('list').innerHTML='<div class="msg">연결이 안 돼요<br><br><button class="tab" onclick="location.reload()">다시 열기</button>'+(window.APPNAME?'<br><br><button class="tab" onclick="try{localStorage.removeItem(\'adminK\')}catch(e){}location.reload()">열쇠 다시 넣기</button>':'')+'</div>'});
}
load();
document.addEventListener('visibilitychange',function(){if(alive&&document.visibilityState==='visible'&&D&&!pending)load()});
var standalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone,ios=/iphone|ipad|ipod/i.test(ua),dp=null;
function gshow(h){$('gt').innerHTML=h;$('g').style.display='block'}
$('gx').onclick=function(){$('g').style.display='none'};
window.ins=function(){if(dp){dp.prompt();dp.userChoice.then(function(){$('g').style.display='none'})}};
if(!standalone){
 if(ios)gshow('<b>홈 화면에 '+APP+' 추가하기</b><br>① 아래쪽 <b>공유 버튼</b>(네모에 위 화살표)을 누르고<br>② <b>홈 화면에 추가</b>를 누르세요');
 window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;gshow('<b>홈 화면에 '+APP+' 설치</b><br><button class="i" onclick="ins()">설치하기</button>')});
 setTimeout(function(){if(!ios&&!dp)gshow('<b>홈 화면에 '+APP+' 추가하기</b><br>오른쪽 위 <b>⋮</b> 메뉴 → <b>홈 화면에 추가</b>를 누르세요')},4000);
}
})();
