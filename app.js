'use strict';
const $=q=>document.getElementById(q), esc=t=>String(t??'').replace(/[<>"'&]/g,k=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[k]));
const paths={
home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
truck:'M2 5h12l-2.5 9H5L2 5Zm12 3h4.5l3.5 5v4h-2M3 17h1m4 0h8M14 8v9M6 8l1 3m2-3 1 3M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm13 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
orders:'M8 5H5a1 1 0 0 0-1 1v14l1 1h14l1-1V6l-1-1h-3 M9 3h6v4H9z M8 12h8m-8 4h6',
route:'M7 5h10a3.5 3.5 0 1 1 0 7H7a3.5 3.5 0 1 0 0 7h10 M5 7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm14 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
money:'M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12a2 2 0 0 0 2 2h15V8m1 4h-5a2 2 0 0 0 0 4h5Z',
map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zm6-2v16m6-14v16',
wheel:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM3 10h18m-18 2c5 1 7 3 7 9m11-9c-5 1-7 3-7 9m-3-8h2',
pin:'M19 10q0 4-7 12Q5 14 5 10a7 7 0 0 1 14 0ZM9.5 10a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0Z',
plan:'M3 7h4c4 0 6 10 10 10h4M3 17h4c2 0 3-2 4-3m3-5c1-1 2-2 3-2h4M18 4l3 3-3 3m0 4 3 3-3 3',
chev:'M9 5l7 7-7 7',more:'M4 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2m8 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2m8 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2',
plus:'M12 5v14M5 12h14',right:'M4 12h16m-6-6 6 6-6 6',check:'M3 12l6 6L21 6',close:'M6 6l12 12M6 18 18 6',
done:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM8 12l3 3 5-6',
settings:'M4 5h5m5 0h6M4 12h10m5 0h1M4 19h2m5 0h9M9 5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0ZM14 12a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0ZM6 19a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0Z',
time:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6v6l4 2',
job:'M2 18h14v4H2zm3 0V9h5l3 5v4M10 9l4-7 6 4 2 9h-5l3-3',
market:'M3 10l2-7h14l2 7c0 3-4 4-6 1-1 3-5 3-6 0-2 3-6 2-6-1ZM5 13v8h14v-8M10 21v-5h4v5',
user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z',
refresh:'M20 5v6h-6M4 19v-6h6M19 10a8 8 0 0 0-14-3M5 14a8 8 0 0 0 14 3',
edit:'M15 5l4 4M3 21l5-1L21 7 17 3 4 16z'
};
const ic=(k,cls='')=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="'+cls+'"><path d="'+paths[k]+'"/></svg>';
const btn=(a,t,i='',cls='')=>'<button type="button" class="btn '+cls+'" data-do="'+a+'">'+(i?ic(i):'')+t+'</button>',go=(a,t)=>'<button type="button" class="minilink" data-do="'+a+'">'+t+'</button>';
const stat=(t,cl='')=>'<span class="status '+cl+'">'+esc(t)+'</span>',empty=t=>'<div class="empty">'+t+'</div>',bar=n=>'<div class="bar"><i style="width:'+Math.min(100,n||0)+'%"></i></div>';
const line=(k,v)=>'<div class="values"><span>'+k+'</span><b>'+v+'</b></div>',section=(title,body,more='',cls='')=>'<section class="panel '+cls+'"><div class="panelhead"><h2>'+title+'</h2>'+more+'</div><div class="padx">'+body+'</div></section>';
const fmt=x=>Number(x||0).toLocaleString('ru-RU',{maximumFractionDigits:3}),rub=x=>fmt(round(x*100)/100)+' ₽',vol=x=>fmt(x)+' м³',total=(ls,k)=>round(ls.reduce((n,a)=>n+(Number(a[k])||0),0));
const key='samosval-mobile-v3-izhevsk',day=()=>new Date().toLocaleDateString('ru-RU',{timeZone:'Europe/Samara',day:'numeric',month:'long'}),time=t=>new Date(t).toLocaleTimeString('ru-RU',{timeZone:'Europe/Samara',hour:'2-digit',minute:'2-digit'});
const getT=i=>s.vehicles.find(a=>a.id===i),getO=i=>s.orders.find(a=>a.id===i),getA=i=>s.assignments.find(a=>a.id===i);
const isTruck=t=>t.type==='Самосвал',trucks=()=>s.vehicles.filter(isTruck),aOf=t=>s.assignments.find(a=>a.vehicle===t.id),avail=t=>isTruck(t)&&t.status==='Свободен'&&!aOf(t),assigned=o=>s.assignments.filter(a=>a.order===o.id),unplanned=o=>Math.max(0,round(o.volume-o.done-total(assigned(o),'volume')));
const taskName=(o)=>o.material+' · №'+o.num,labels=['На погрузке','Груз принят','На выгрузке'];
function example(){
 const d=seed(true);d.name='Ижевск';d.market=[];d.settings.shift=10;
 const drivers=['А. Волков','М. Орлов','Н. Петров','И. Смирнов','Р. Сафин','Д. Максимов','П. Сидоров','А. Жуков','В. Козлов'];
 d.vehicles.forEach((v,i)=>{v.driver=drivers[i]||'';v.cost=i<3?1400:i<6?1200:950});
 function add(num,material,client,from,to,volume,density,km,cycle,mode,rate,priority){
   mutate(d,'owner',null,{action:'order',data:{material,client,from,to,volume,density,km,cycle,mode,rate,waitRate:1000,priority}});
   const o=d.orders.at(-1);o.num=num;return o
 }
 const a=add(101,'Песок','СтройГрупп','Карьер Северный','ЖК «Лесной»',300,1.6,15,75,modes[4],3500,2);
 const b=add(102,'Грунт','ГрадСтрой','ул. Кирова','Полигон Южный',200,1.6,9,65,modes[1],230,1);
 add(103,'Щебень','ДорСтрой','База Восточная','ул. Ленина',100,1.45,12,70,modes[2],240,1);
 function exampleTruck(idx,o,n,vol,done,step){
   let t=d.vehicles[idx],load=cap(t,o),a={id:id(),order:o.id,vehicle:t.id,trips:n,remaining:n,volume:vol,load,km:2*n*o.km,created:now(),step};d.assignments.push(a);
   for(let j=1;j<=done;j++){
     let hours=round(o.cycle/60);
     mutate(d,'owner',null,{action:'trip',data:{id:a.id,eventId:id(),volume:load,hours,wait:0,cost:Math.round(t.cost*hours)}});
     d.trips[0].date=new Date(Date.now()-((done-j)*o.cycle+17+idx*9)*60000).toISOString()
   }
 }
 exampleTruck(0,a,8,150,4,2);exampleTruck(1,a,8,150,4,1);exampleTruck(3,b,7,100,3,3);exampleTruck(4,b,7,100,3,0);
 d.trips.sort((x,y)=>y.date.localeCompare(x.date));
 d.market=[{city:'Ижевск',title:'Вывоз грунта',amount:120,unit:'м³',price:210},{city:'Сарапул',title:'Работа фронтального погрузчика',amount:6,unit:'ч',price:2900}];
 return d
}
let s,nav='home',filter='Все',driver='',pending=[],hours=10,toastJob,persistent=true;
try{s=JSON.parse(localStorage.getItem(key))}catch{}if(!s||!s.vehicles)s=example();
function save(){try{localStorage.setItem(key,JSON.stringify(s));persistent=true}catch{persistent=false}}
save();
function toast(t){clearTimeout(toastJob);$('toast').hidden=false;$('toast').textContent=t;toastJob=setTimeout(()=>$('toast').hidden=true,3200)}
const pages={home:'Обзор',orders:'Заявки',plan:'Планирование',route:'Рейсы',truck:'Автопарк',job:'Спецтехника',map:'Карта',money:'Финансы',wheel:'Водитель',market:'Биржа',settings:'Настройки',more:'Ещё'};
const brand='<button class="brand" data-do="nav:home"><span class="mark">'+ic('truck')+'</span><span>Самосвал <strong>PRO</strong></span></button>';
function navButtons(names,mobile=false){return names.map(n=>'<button class="navbutton '+((n===nav||mobile&&n==='more'&&!names.includes(nav))?'on':'')+'" data-do="nav:'+n+'">'+ic(n)+(mobile&&n==='truck'?'Парк':pages[n])+'</button>').join('')}
const demoBtn='<button class="demo" data-do="demo">Демо</button>';
function shell(title,html,actions=''){
 let top='<div class="mobilebar">'+brand+'<div class="flex">'+demoBtn+'<button class="avatar" aria-label="Кабинет водителя" data-do="nav:wheel">'+ic('wheel')+'</button></div></div>';
 let side='<aside>'+brand+'<div class="navset">'+navButtons(['home','orders','plan','route','truck','job'])+'</div><div class="navset">'+navButtons(['money','map','wheel','market','settings'])+'</div><button class="userbox flex" data-do="demo"><span class="avatar">Д</span><span class="grow"><b>Диспетчер</b><small>Демо · Ижевск</small></span>'+ic('more','tiny')+'</button></aside>';
 const subtitle='<div class="place"><span class="flex">'+ic('pin')+'Ижевск</span><span>·</span>'+day()+'<span class="desk">'+demoBtn+'</span></div>';
 let footer='<nav aria-label="Меню" class="mobilefoot">'+navButtons(['home','orders','route','truck','more'],true)+'</nav>';
 $('app').innerHTML=side+top+'<main><div class="content"><div class="titlebar"><div><h1>'+title+'</h1>'+subtitle+'</div><div class="actions">'+actions+'</div></div>'+(!persistent?'<div class="note warn">Браузер блокирует сохранение. Изменения действуют до перезагрузки.</div>':'')+html+'</div></main>'+footer
}
function mat(o){let k=['Песок','ПГС'].includes(o.material)?'sand':o.material==='Грунт'?'earth':'stone';return '<div class="material '+k+'"><img alt="" src="'+k+'.png"></div>'}
function state(o){return o.done>=o.volume?'Закрыта':assigned(o).length?'В работе':o.done>0?'Остаток':'Новая'}
function orderRow(o){
 let tag=state(o);
 return '<button class="ordersRow" data-do="order:'+o.id+'"><div class="orderline">'+mat(o)+'<div class="grow"><div class="between"><h3 class="break">'+esc(o.material)+' <small>№'+o.num+'</small></h3>'+stat(tag,tag==='В работе'?'':tag==='Закрыта'?'grey':'amber')+'</div><div class="route">'+esc(o.from)+' '+ic('right')+esc(o.to)+'</div></div></div><div class="volume">'+bar(o.done/o.volume*100)+'<span>'+fmt(o.done)+' / '+vol(o.volume)+'</span></div></button>'
}
function vehStatus(t){let a=aOf(t);return a?stat(['Назначен','Погрузка','В пути','Выгрузка'][a.step||0],a.step===2?'':a.step===0?'grey':'blue'):stat(t.status,t.status==='ТО'?'amber':'grey')}
function vehicleRow(t,short=false){const a=aOf(t);return '<button class="row" data-do="vehicle:'+t.id+'"><span class="sym '+(a?'g':'')+'">'+ic(isTruck(t)?'truck':'job')+'</span><div class="grow"><h3 class="break">'+esc(t.name)+' '+(isTruck(t)?'<span class="muted" style="font-weight:400"> · '+vol(t.body)+'</span>':'')+'</h3><small class="break">'+esc(isTruck(t)?(short&&a?t.driver||taskName(getO(a.order)):t.ownership+' · '+fmt(t.tons)+' т'):t.type)+'</small></div>'+vehStatus(t)+ic('chev','arrow')+'</button>'}
function home(){
 let d=total(s.orders,'done'),v=total(s.orders,'volume'),pct=v?Math.round(d*100/v):0,active=s.orders.filter(o=>state(o)!=='Закрыта');
 let hero='<div class="feature"><div class="hero '+(fmt(d).length+fmt(v).length>9?'longNumber':'')+'"><img src="quarry.png" alt=""><div class="heroText"><div class="heroName">Выполнение смены</div><div class="big">'+fmt(d)+' <span>/ '+vol(v)+'</span></div>'+bar(v?d*100/v:0)+'<div class="between"><b>'+pct+'%<span class="long"> выполнено</span></b><span>Осталось '+vol(v-d)+'</span></div></div></div>';
 let stats=[['route','route','g','Рейсы',s.trips.length],['truck','truck','b','На заявках',s.assignments.length],['truck','done','o','Свободно',trucks().filter(avail).length],['money','money','v','Выручка',rub(total(s.trips,'revenue')+total(s.jobs,'revenue'))]];
 hero+='<div class="stats">'+stats.map(([a,i,c,t,n])=>'<button class="stat" data-do="'+(i==='done'?'free':'nav:'+a)+'"><span class="sym '+c+'">'+ic(i)+'</span><span><span class="muted">'+t+'</span><b>'+n+'</b></span></button>').join('')+'</div></div>';
 let rows=active.slice(0,4).map(orderRow).join('')||empty('Нет активных заявок')+btn('add','Создать заявку','plus','pale wide');
 let fleet=[...trucks()].sort((a,b)=>Number(!!aOf(b))-Number(!!aOf(a)));
 let due=active.filter(o=>unplanned(o)>0);
 let advice=due.length?'<div class="note"><b>Нужно распределить '+vol(due.reduce((n,o)=>n+unplanned(o),0))+'</b>Свободных самосвалов — '+trucks().filter(avail).length+'. Проверьте план перед назначением.'+go('nav:plan','Рассчитать план')+'</div>':'';
 let over='<div class="duo"><div class="stack">'+section('Заявки на смену <span class="num">'+active.length+'</span>',rows,go('nav:orders','Все заявки'))+advice+'</div>'+section('Самосвалы <span class="num">'+trucks().length+'</span>',fleet.slice(0,5).map(t=>vehicleRow(t,true)).join('')||empty('Нет машин'),go('nav:truck','Весь парк'))+'</div>';
 shell('Диспетчерская',hero+over,btn('nav:plan','Распределить','plan','soft')+btn('add','Новая заявка','plus'))
}
function filters(items){return '<div class="pills">'+items.map(n=>'<button class="chip '+(n===filter?'active':'')+'" data-do="filter:'+n+'">'+n+'</button>').join('')+'</div>'}
function render(){
 document.title='Самосвал PRO · '+(nav==='home'?'Диспетчерская':pages[nav]);
 if(nav==='home')return home();
 if(nav==='orders'){
   const shown=s.orders.filter(o=>filter==='Все'||filter==='Активные'&&state(o)!=='Закрыта'||filter==='Закрытые'&&state(o)==='Закрыта'||filter==='Без машин'&&unplanned(o)>0);
   return shell('Заявки','<div class="stack">'+filters(['Все','Активные','Без машин','Закрытые'])+section('Заявки · '+shown.length,shown.map(orderRow).join('')||empty('Нет заявок в этом разделе'),go('nav:plan','Распределить'))+'</div>',btn('add','Новая заявка','plus'))
 }
 if(nav==='plan')return planning();
 if(nav==='route')return tripsPage();
 if(nav==='wheel')return driverPage();
 if(nav==='truck'||nav==='job')return fleetPage();
 if(nav==='money')return moneyPage();
 if(nav==='map')return mapPage();
 if(nav==='market')return marketPage();
 if(nav==='settings')return settingsPage();
 return shell('Ещё','<div class="stack">'+section('Разделы', ['wheel','plan','job','money','map','market','settings'].map(n=>'<button class="row" data-do="nav:'+n+'"><span class="sym g">'+ic(n)+'</span><b class="grow">'+pages[n]+'</b>'+ic('chev','arrow')+'</button>').join(''))+'<div class="note">Демоверсия. Изменения остаются в этом браузере и не влияют на базу на ПК.</div></div>')
}
function navigate(n){closeModal();nav=n;filter=n==='route'?'Назначения':'Все';render();window.scrollTo(0,0)}
const modal=$('modal');
function closeModal(){if(modal.open)modal.close();modal.innerHTML=''}
function show(title,body,foot='',form=''){
 modal.innerHTML='<div class="dialoghead between"><h2 id="modal-heading">'+title+'</h2><button class="icon" data-do="close" aria-label="Закрыть" autofocus>'+ic('close')+'</button></div>'+(form?'<form id="action" data-form="'+form+'">':'')+'<div class="dialogbody stack">'+body+'</div>'+(foot?'<div class="formfoot"><div class="errors" id="errors" role="alert"></div><div class="actions">'+foot+'</div></div>':'')+(form?'</form>':'');
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function formBox(title,body,button,action){show(title,body,'<button class="btn wide" type="submit">'+button+'</button>',action)}
function field(name,label,value='',type='text',extra=''){return '<label>'+label+'<input autocomplete="off" type="'+type+'" '+(type==='number'?'inputmode="decimal" step="any" min="0"':'maxlength="85"')+' name="'+name+'" value="'+esc(value)+'" '+extra+' required></label>'}
const number=(n,t,v,ex='')=>field(n,t,v,'number',ex);
const select=(n,t,opts,value)=>'<label>'+t+'<select name="'+n+'" required>'+opts.map(it=>{let [k,v]=Array.isArray(it)?it:[it,it];return '<option value="'+esc(k)+'" '+(k===value?'selected':'')+'>'+esc(v)+'</option>'}).join('')+'</select></label>';
const pair=(a,b)=>'<div class="grid">'+a+b+'</div>';
const numVal=(form,n)=>Number(form.elements.namedItem(n).value);
function stops(o){return '<div class="routebig stack"><div class="stop"><small>Погрузка</small><b>'+esc(o.from)+'</b></div><div class="stop"><small>Выгрузка</small><b>'+esc(o.to)+'</b></div></div>'}
function orderBox(i){
 const o=getO(i),a=assigned(o);
 let buttons=unplanned(o)?btn('manual:'+i,'Выбрать машину','truck','soft')+btn('nav:plan','Автоплан','plan'):a.length?btn('drive:'+a[0].vehicle,'Открыть задание','wheel'):'';
 show(esc(taskName(o)), '<div class="between"><b>'+esc(o.client)+'</b>'+stat(state(o))+'</div>'+stops(o)+'<div class="callout">'+line('Доставлено',fmt(o.done)+' / '+vol(o.volume))+bar(o.done*100/o.volume)+line('Осталось назначить',vol(unplanned(o)))+'</div><div>'+line('Плотность',fmt(o.density)+' т/м³')+line('Плечо · цикл',fmt(o.km)+' км · '+fmt(o.cycle)+' мин')+line('Оплата',esc(o.mode)+' · '+rub(o.rate))+(o.mode===modes[4]?line('Ожидание',rub(o.waitRate)+'/ч'):'')+line('Приоритет',['','Обычный','Высокий','Срочный'][o.priority])+'</div><div><h3>Назначенные машины</h3>'+(a.map(assRow).join('')||empty('Нет текущих назначений'))+'</div>'+(!o.done&&!a.length?btn('edit:'+i,'Изменить заявку','edit','soft wide'):'')+go('nav:map','Посмотреть маршруты'),buttons)
}
const densities={'Песок':1.6,'Грунт':1.7,'Щебень':1.45,'ПГС':1.8,'Снег':0.4};
function orderForm(id){
 let o=id?getO(id):{client:'',from:'',to:'',material:'Песок',volume:100,density:1.6,km:15,cycle:75,priority:1,mode:modes[0],rate:3500,waitRate:1000};
 let main=field('client','Заказчик',o.client,'text','placeholder="Название или код объекта"')+pair(select('material','Материал',Object.keys(densities),o.material),number('volume','Объём, м³',o.volume))+field('from','Погрузка',o.from,'text','placeholder="Карьер или адрес"')+field('to','Выгрузка',o.to,'text','placeholder="Объект или адрес"')+pair(number('density','Плотность, т/м³',o.density),select('priority','Приоритет',[[1,'Обычный'],[2,'Высокий'],[3,'Срочный']],o.priority))+'<small>Плотность примерная. Уточните по данным поставщика.</small>'+pair(number('km','В одну сторону, км',o.km),number('cycle','Полный цикл, мин',o.cycle))+'<small>Включите погрузку, ожидание, выгрузку и возврат.</small>'+select('mode','Способ оплаты',modes,o.mode)+number('rate','Ставка, ₽ за единицу',o.rate)+'<div id="waitBlock">'+number('waitRate','Ожидание, ₽/ч',o.waitRate)+'</div>';
 formBox(id?'Изменить заявку':'Новая заявка',main,id?'Сохранить изменения':'Создать заявку','order:'+(id||''));
 let f=$('action');f.elements.material.onchange=()=>f.elements.density.value=densities[f.elements.material.value];
 let update=()=>$('waitBlock').hidden=f.elements.mode.value!==modes[4];update();f.elements.mode.onchange=update;
}

function assRow(a){
 const o=getO(a.order),t=getT(a.vehicle);
 return '<button class="row" data-do="task:'+a.id+'"><span class="sym g">'+ic('truck')+'</span><div class="grow"><h3>'+esc(t.name)+' · '+esc(o.material)+'</h3><small>'+esc(o.to)+' · '+fmt(a.remaining)+' рейс. · '+vol(a.volume)+'</small></div>'+vehStatus(t)+ic('chev','arrow')+'</button>'
}
function planning(){
 pending=calculate(s,hours);
 const targets=s.orders.filter(o=>unplanned(o)>0);
 const calc='<div class="panel panelbody stack">'+pair(number('hours','Часов на машину',hours,'max="24"'),'<div style="align-self:end">'+btn('preview','Рассчитать','','wide pale')+'</div>')+'<p class="muted">Сначала срочные заявки. Для каждой машины учитываем кузов, грузоподъёмность и число полных циклов. Уже назначенные машины останутся на своих заявках.</p></div>';
 const preview=pending.length?'<div class="panel panelbody stack"><div class="between"><h2>План на '+fmt(hours)+' ч</h2>'+stat(total(pending,'trips')+' рейс.')+'</div><div>'+pending.map(a=>'<div class="row"><span class="sym g">'+ic('truck')+'</span><div class="grow"><h3>'+esc(getT(a.vehicle).name)+' · '+esc(taskName(getO(a.order)))+'</h3><small>'+a.trips+' рейс. · до '+vol(a.load)+' за рейс</small></div><b>'+vol(a.volume)+'</b></div>').join('')+'</div>'+line('Плановый пробег',fmt(total(pending,'km'))+' км')+btn('approve','Назначить · '+vol(total(pending,'volume')),'check','wide')+'</div>':'<div class="note">'+(targets.length?'Нет подходящих свободных машин. Проверьте длительность смены и рейса.':'Все доступные объёмы уже распределены. Создайте заявку, чтобы назначить ещё машины.')+'</div>';
 const targetlist=section('Нужно перевезти',targets.map(o=>'<button class="row" data-do="manual:'+o.id+'">'+mat(o)+'<div class="grow"><h3>'+esc(taskName(o))+'</h3><small>Без машины · '+vol(unplanned(o))+'</small><small>После плана · '+vol(Math.max(0,unplanned(o)-total(pending.filter(a=>a.order===o.id),'volume')))+'</small></div><span class="minilink">Вручную</span></button>').join('')||empty('Нет свободного объёма'));
 shell('Планирование','<div class="grid collapse" style="align-items:start"><div class="stack">'+calc+preview+'</div><div class="stack">'+targetlist+section('Назначения',s.assignments.map(assRow).join('')||empty('Нет назначений'))+'</div></div>',btn('add','Новая заявка','plus'));
}
function manual(i){
 const o=getO(i),ts=trucks().filter(avail);
 if(!ts.length)return show('Ручное назначение','<p>Нет свободных самосвалов. Можно добавить наёмную машину или освободить одну из назначенных.</p>',btn('nav:truck','Автопарк','truck'));
 formBox('Выбрать машину','<div class="note"><b>'+esc(taskName(o))+'</b>Осталось распределить '+vol(unplanned(o))+'</div>'+select('vehicle','Свободный самосвал',ts.map(t=>[t.id,t.name+' · до '+vol(cap(t,o))]))+number('trips','Количество рейсов',1,'max="1000"')+'<div class="callout" id="manualInfo"></div>','Назначить машину','manual:'+i);
 let f=$('action'),info=()=>{let t=getT(f.elements.vehicle.value),n=numVal(f,'trips'),c=cap(t,o),max=Math.min(Math.ceil(unplanned(o)/c),Math.floor(hours*60/o.cycle));f.elements.trips.max=max;$('manualInfo').innerHTML=line('Объём',vol(Math.min(Math.max(0,n)*c,unplanned(o))))+line('Циклы, мин',fmt(n*o.cycle))+line('Максимум за '+fmt(hours)+' ч',max+' рейс.');};
 f.oninput=info;info()
}
function taskBox(i){
 const a=getA(i),t=getT(a.vehicle),o=getO(a.order);
 show(esc(t.name)+' · '+esc(taskName(o)),stops(o)+'<div class="callout">'+line('Рейсов осталось',a.remaining)+line('Объём по плану',vol(a.volume))+line('За один рейс','до '+vol(Math.min(a.load,a.volume)))+'</div>'+btn('drive:'+a.vehicle,'В кабинет водителя','wheel','pale wide')+go('release:'+i,'Освободить машину'),btn('closeTrip:'+i,'Закрыть рейс','done'))
}
function closeTrip(i){
 const a=getA(i),o=getO(a.order),t=getT(a.vehicle),c=Math.min(a.load,a.volume);
 formBox('Закрыть рейс','<div class="note"><b>'+esc(t.name)+' · '+esc(taskName(o))+'</b>'+esc(o.from)+' — '+esc(o.to)+'</div>'+number('volume','Доставлено, м³',c,'max="'+c+'"')+'<small>Лимит на этот рейс — '+vol(c)+'. Укажите фактическую загрузку.</small>'+pair(number('hours','Время, ч',round(o.cycle/60)),number('wait','Ожидание, ч',0))+(nav!=='wheel'?number('cost','Прямые расходы, ₽',Math.round(t.cost*o.cycle/60)):'')+'<div id="tripInfo" class="callout"></div>','Подтвердить доставку','trip:'+i);
 const f=$('action');f.oninput=()=>{const v=numVal(f,'volume'),mass=round(v*o.density);$('tripInfo').innerHTML=line('Масса по плотности',fmt(mass)+' т')+line('Останется по заявке',vol(Math.max(0,o.volume-o.done-v)))+(nav!=='wheel'?line('Выручка',rub(income(o,v,mass,numVal(f,'hours'),numVal(f,'wait')))):'')};f.oninput()
}
function tripRow(t){
 return '<button class="row" data-do="history:'+t.id+'"><span class="sym g">'+ic('done')+'</span><div class="grow"><h3>'+esc(getT(t.vehicle).name)+' · '+esc(getO(t.order).material)+'</h3><small>'+time(t.date)+' · '+esc(getO(t.order).to)+'</small></div><div class="right"><b>'+vol(t.volume)+'</b><small>'+rub(t.revenue)+'</small></div>'+ic('chev','arrow')+'</button>'
}
function tripsPage(){
 let hist=filter==='Завершённые',ls=hist?s.trips:s.assignments;
 shell('Рейсы','<div class="stack">'+filters(['Назначения','Завершённые'])+section((hist?'Журнал рейсов':'В работе')+' <span class="num">'+ls.length+'</span>',ls.map(hist?tripRow:assRow).join('')||empty(hist?'Завершённых рейсов пока нет':'Назначьте машины в планировщике.'),go('nav:wheel','Водитель'))+'</div>',btn('nav:plan','Планирование','plan'))
}
function tripInfo(i){
 const t=s.trips.find(t=>t.id===i),o=getO(t.order);
 formBox('Выполненный рейс','<h3>'+esc(getT(t.vehicle).name)+' · '+esc(taskName(o))+'</h3>'+stops(o)+'<div>'+line('Объём и масса',vol(t.volume)+' · '+fmt(t.tons)+' т')+line('Длительность',fmt(t.hours)+' ч')+line('Ожидание',fmt(t.wait)+' ч')+line('Выручка',rub(t.revenue))+'</div>'+number('cost','Расходы, ₽',t.cost),'Сохранить расходы','cost:'+i)
}
function driverPage(){
 let ts=trucks().sort((x,y)=>Number(!!aOf(y))-Number(!!aOf(x)));
 if(!ts.some(t=>t.id===driver))driver=ts[0]?.id;
 const t=getT(driver),a=aOf(t),o=a&&getO(a.order),prev=s.trips.filter(t=>t.vehicle===driver);
 let pick='<div class="panel panelbody">'+select('drive','Самосвал в деморежиме',ts.map(t=>[t.id,t.name+' · '+(t.driver||vol(t.body))+(aOf(t)?'':' · нет заданий')]),driver)+'</div>';
 let task=empty('На эту машину пока нет заданий.')+btn('nav:plan','Распределить заявки','plan','pale wide');
 if(a){
 let n=a.step||0;
 task='<div class="between"><h2>'+esc(taskName(o))+'</h2>'+vehStatus(t)+'</div>'+stops(o)+'<div class="callout">'+line('Следующая загрузка','до '+vol(Math.min(a.volume,a.load)))+line('Осталось рейсов',a.remaining)+line('Осталось перевезти',vol(a.volume))+'</div><div class="steps">'+['Погрузка','В пути','Выгрузка'].map((m,i)=>'<span class="'+(n>i?'passed':'')+'">'+m+'</span>').join('')+'</div>'+(n===3?btn('closeTrip:'+a.id,'Закрыть рейс','check','wide'):btn('step:'+a.id,labels[n],'check','wide'))+'<small>Отметки водителя вводятся вручную. Координаты не отслеживаются.</small>';
 }
 shell('Кабинет водителя','<div class="screen stack">'+pick+'<div class="panel task stack">'+task+'</div>'+section('Мои доставки',prev.map(t=>'<div class="row"><span class="sym g">'+ic('done')+'</span><div class="grow"><b>'+esc(getO(t.order).to)+'</b><small>'+time(t.date)+' · '+esc(getO(t.order).material)+'</small></div><b>'+vol(t.volume)+'</b></div>').join('')||empty('Нет завершённых доставок'))+'</div>',btn('nav:home','Диспетчерская','home','soft'));
 document.querySelector('[name=drive]').onchange=e=>{driver=e.target.value;render()}
}
function fleetPage(){
 let special=nav==='job',shown=s.vehicles.filter(t=>special?!isTruck(t):filter==='Все'||filter==='Свободны'&&avail(t)||filter==='На заявках'&&aOf(t)||filter==='Наёмные'&&t.ownership==='Наёмный'||filter==='Самосвалы'&&isTruck(t)||filter==='ТО'&&t.status==='ТО');
 let joblist=special?section('Журнал работ',s.jobs.map(j=>'<div class="row"><div class="grow"><b>'+esc(getT(j.vehicle).name)+' · '+esc(j.site)+'</b><small>'+esc(j.client)+' · '+fmt(j.hours)+' ч</small></div><b>'+rub(j.revenue)+'</b></div>').join('')||empty('Здесь появятся выполненные работы')):'';
 shell(pages[nav],'<div class="stack">'+(!special?filters(['Все','Самосвалы','Свободны','На заявках','Наёмные','ТО']):'')+section('Техника <span class="num">'+shown.length+'</span>',shown.map(t=>vehicleRow(t)).join('')||empty('Нет подходящей техники'),special?go('addVehicle','Добавить'):go('nav:job','Спецтехника'))+joblist+'</div>',special?btn('addJob','Записать работу','plus'):btn('addVehicle','Добавить технику','plus'))
}
function vehicleBox(i){
 let t=getT(i),a=aOf(t),hist=s.trips.filter(t=>t.vehicle===i);
 show(esc(t.name),' <div class="between"><h3>'+esc(t.type)+'</h3>'+vehStatus(t)+'</div><div>'+line('Владение',esc(t.ownership))+(t.body?line(isTruck(t)?'Кузов':'Объём ковша',vol(t.body)):'')+(t.tons?line('Грузоподъёмность',fmt(t.tons)+' т'):'')+line('Водитель',esc(t.driver||'Не указан'))+line('Затраты в час',rub(t.cost))+(isTruck(t)?line('Выполнено рейсов',hist.length)+line('Доставлено',vol(total(hist,'volume'))):line('Отработано',fmt(total(s.jobs.filter(j=>j.vehicle===i),'hours'))+' ч'))+'</div>'+(a?assRow(a):btn('status:'+i,t.status==='ТО'?'Вернуть в работу':'Отправить на ТО','','soft'))+btn('modify:'+i,'Изменить карточку','edit','soft'),a?btn('drive:'+i,'Открыть задание','wheel'):t.status==='ТО'?'':isTruck(t)?btn('pickOrder:'+i,'Назначить на заявку','plan'):btn('addJob:'+i,'Записать работу','job'))
}
function vehicleForm(i){
 let t=i?getT(i):{name:'',type:nav==='job'?'Фронтальный погрузчик':'Самосвал',body:nav==='job'?1.8:20,tons:nav==='job'?3:30,driver:'',ownership:'Свой',cost:1200};
 formBox(i?'Карточка техники':'Новая техника',field('name','Обозначение',t.name,'text','placeholder="Например, С-010"')+(i?'<div class="note">'+esc(t.type)+'</div>':select('type','Тип',['Самосвал','Фронтальный погрузчик','Экскаватор-погрузчик','Гусеничный экскаватор'],t.type))+(i&&aOf(t)?'<small>Кузов и грузоподъёмность можно изменить после завершения задания.</small>':pair(number('body','Кузов / ковш, м³',t.body),number('tons','Грузоподъёмность, т',t.tons)))+select('ownership','Владение',['Свой','Наёмный'],t.ownership)+'<label>Водитель (псевдоним)<input name="driver" maxlength="45" value="'+esc(t.driver)+'"></label>'+number('cost','Расходы в час, ₽',t.cost),'Сохранить','vehicle:'+(i||''))
}
function addJob(i){
 let options=s.vehicles.filter(t=>!isTruck(t)&&t.status==='Свободен').map(t=>[t.id,t.name+' · '+t.type]);
 if(!options.length)return toast('Нет свободной спецтехники');
 formBox('Работа спецтехники',select('vehicle','Техника',options,i)+field('client','Заказчик')+field('site','Объект')+pair(number('hours','Моточасы',8),number('rate','Ставка, ₽/ч',2500))+number('cost','Расходы, ₽',0),'Записать работу','job')
}
function moneyPage(){
 const all=s.trips.concat(s.jobs),revenue=total(all,'revenue'),cost=total(all,'cost');
 shell('Финансы','<div class="stack"><div class="tiles">'+[['Результат',revenue-cost],['Выручка',revenue],['Расходы',cost]].map(([k,v],i)=>'<div class="panel tile '+(i?'':'primary')+'"><div class="muted">'+k+'</div><b>'+rub(v)+'</b></div>').join('')+'</div><div class="note">Выручка за вычетом прямых расходов, без налогов. Нажмите на рейс, чтобы уточнить расходы.</div>'+section('Выручка по заявкам',s.orders.map(o=>'<button class="row" data-do="order:'+o.id+'"><span class="grow break">'+esc(taskName(o))+'<small>'+esc(o.client)+' · '+esc(o.mode)+'</small></span><b>'+rub(total(s.trips.filter(t=>t.order===o.id),'revenue'))+'</b></button>').join('')||empty('Добавьте заявку'))+section('Выполненные рейсы',s.trips.map(tripRow).join('')||empty('Нет выполненных рейсов'))+section('Спецтехника',s.jobs.map(j=>'<div class="row"><div class="grow">'+esc(j.site)+'<small>'+fmt(j.hours)+' ч · затраты '+rub(j.cost)+'</small></div><b>'+rub(j.revenue)+'</b></div>').join('')||empty('Работ пока нет'),go('addJob','Добавить'))+'</div>')
}
function mapPage(){
 shell('Карта Ижевска','<div class="stack"><div class="note">GlonassSoft и пробки не подключены. На карте нет GPS-меток. Адреса демо условные, внешний маршрут легковой.</div><div class="panel panelbody stack"><iframe title="OpenStreetMap — Ижевск" class="map" src="https://www.openstreetmap.org/export/embed.html?bbox=53.08%2C56.75%2C53.38%2C56.94&amp;layer=mapnik"></iframe><div class="between"><small>© OpenStreetMap contributors</small><a class="minilink" href="https://www.openstreetmap.org/#map=12/56.84/53.21" target="_blank" rel="noopener">Открыть карту</a></div></div>'+section('Направления',s.orders.map(o=>'<div class="item"><div class="row"><div class="grow"><b>'+esc(taskName(o))+'</b><div class="route">'+esc(o.from)+' '+ic('right')+esc(o.to)+'</div></div><a class="minilink" target="_blank" rel="noopener noreferrer" href="https://yandex.ru/maps/?rtext='+encodeURIComponent('Ижевск, '+o.from+'~Ижевск, '+o.to)+'&rtt=auto">Яндекс Карты</a></div></div>').join('')||empty('Пока нет маршрутов'))+'</div>')
}
function marketPage(){
 shell('Биржа','<div class="stack"><div class="note">Тестовые объявления видны только на этом устройстве. Заказы не отправляются другим перевозчикам.</div><div class="grid collapse">'+s.market.map(m=>'<div class="panel panelbody stack"><div class="between"><span class="muted">'+esc(m.city)+'</span>'+stat(m.mine?'Моё':'Демо','grey')+'</div><h2 class="break">'+esc(m.title)+'</h2><div class="between"><b>'+fmt(m.amount)+' '+esc(m.unit)+'</b><b class="positive">'+rub(m.price)+' / '+esc(m.unit)+'</b></div></div>').join('')+'</div></div>',btn('marketAdd','Разместить','plus'))
}
function settingsPage(){
 shell('Настройки','<div class="screen stack"><div class="panel panelbody stack"><h2>Самосвал PRO 3.0</h2><div class="note">Интерактивная демоверсия. Роли можно переключать без приглашений. Данные этого браузера хранятся отдельно от сервера на вашем компьютере.</div><div>'+line('Город','Ижевск')+line('Автопарк',s.vehicles.length+' ед.')+line('Телематика','Не подключена')+line('Данные','Учебная смена')+'</div>'+btn('nav:wheel','Кабинет водителя','wheel','pale')+btn('reset','Сбросить демосмену','refresh','soft')+'</div><div class="note">Для тестирования используйте вымышленные имена и адреса. Доступ без интернета и синхронизация между устройствами в этой версии не предусмотрены.</div></div>')
}

function finish(t,n){
 save();closeModal();
 if(n)navigate(n);else render();
 if(t)toast(t)
}
function handle(cmd){
 let [a,i,j]=cmd.split(':');
 switch(a){
 case 'nav':return navigate(i);
 case 'close':return closeModal();
 case 'demo':return show('Демоверсия','<div class="note"><b>Ижевск · Самосвал PRO 3.0</b>Параметры 13 единиц техники взяты из вашего парка. Заявки, адреса, водители и рейсы — примеры. Данные не передаются в CRM на компьютере.</div><p>Откройте задание водителя, отметьте доставку, затем вернитесь к диспетчеру и проверьте остаток по заявке.</p>'+btn('nav:settings','Настройки демо','settings','soft'),btn('nav:wheel','Попробовать водителем','wheel'));
 case 'filter':filter=i;return render();
 case 'free':navigate('truck');filter='Свободны';return render();
 case 'order':return orderBox(i);
 case 'add':return orderForm();
 case 'edit':return orderForm(i);
 case 'preview':{
   let h=Number(document.querySelector('[name=hours]').value);if(!isFinite(h)||h<1||h>24)return toast('Укажите от 1 до 24 часов');
   hours=h;render();return toast('План пересчитан')
 }
 case 'approve':
   if(hours!==Number(document.querySelector('[name=hours]').value))return toast('Пересчитайте план с новым временем');
   if(!pending.length)return;
   mutate(s,'owner',null,{action:'plan',data:{hours}});return finish('Машины назначены','route');
 case 'manual':manual(i);
   if(j&&$('action')){$('action').elements.vehicle.value=j;$('action').oninput()}return;
 case 'pickOrder':{
   const list=s.orders.filter(o=>unplanned(o)>0);
   return show('Назначить '+esc(getT(i).name),list.map(o=>'<button class="row" data-do="manual:'+o.id+':'+i+'">'+mat(o)+'<div class="grow"><b>'+esc(taskName(o))+'</b><small>'+esc(o.to)+' · '+vol(unplanned(o))+'</small></div>'+ic('chev','arrow')+'</button>').join('')||empty('Нет заявок без назначения.'),btn('add','Новая заявка','plus'))
 }
 case 'task':return taskBox(i);
 case 'release':return show('Освободить машину?','<p>Оставшийся объём '+vol(getA(i).volume)+' снова будет доступен для планирования. Завершённые рейсы сохранятся.</p>',btn('task:'+i,'Отмена','','soft')+btn('yesrelease:'+i,'Освободить'));
 case 'yesrelease':mutate(s,'owner',null,{action:'release',data:{id:i}});return finish('Машина свободна');
 case 'closeTrip':return closeTrip(i);
 case 'drive':driver=i;return navigate('wheel');
 case 'step':{
  const assign=getA(i),n=assign.step||0;
  if(n>=3)return;
  mutate(s,'driver',assign.vehicle,{action:'event',data:{id:i,status:labels[n],eventId:id()}});
  assign.step=n+1;return finish('Отметка сохранена · '+labels[n])
 }
 case 'history':return tripInfo(i);
 case 'vehicle':return vehicleBox(i);
 case 'status':mutate(s,'owner',null,{action:'status',data:{id:i,status:getT(i).status==='ТО'?'Свободен':'ТО'}});return finish('Статус изменён');
 case 'addVehicle':return vehicleForm();
 case 'modify':return vehicleForm(i);
 case 'addJob':return addJob(i);
 case 'marketAdd':return formBox('Новое объявление',field('title','Вид работы')+pair(number('amount','Объём',100),select('unit','Единица',['м³','т','ч','рейс']))+number('price','Цена за единицу, ₽',250)+'<small>Только для этой демосмены.</small>','Добавить в демо','market');
 case 'reset':return show('Сбросить демосмену?','Все изменения в этой демоверсии на устройстве будут удалены. Вернутся исходные примеры и 13 единиц техники.',btn('close','Отмена','','soft')+btn('yesreset','Сбросить','','danger'));
 case 'yesreset':s=example();driver='';hours=10;return finish('Демосмена восстановлена','home')
 }
}
function submitForm(f){
 const [a,i]=f.dataset.form.split(':'),values=Object.fromEntries(new FormData(f));
 let d=Object.fromEntries(Object.entries(values).map(([k,v])=>[k,v.trim()]));
 if(a==='order'){
   const temp=seed(false);mutate(temp,'owner',null,{action:'order',data:d});let o=temp.orders[0];
   if(i){const old=getO(i);if(old.done||assigned(old).length)error('У заявки уже есть рейсы');Object.assign(old,o,{id:i,created:old.created});}
   else{o.num=Math.max(100,...s.orders.map(x=>x.num))+1;s.orders.unshift(o)}
   save();render();return orderBox(i||o.id)
 }
 if(a==='manual'){
   const t=getT(d.vehicle),o=getO(i),n=Number(d.trips),c=cap(t,o);
   if(!avail(t)||!Number.isInteger(n)||n<1||n>Math.min(Math.ceil(unplanned(o)/c),Math.floor(hours*60/o.cycle)))error('Проверьте объём и число полных циклов');
   s.assignments.unshift({id:id(),order:i,vehicle:t.id,trips:n,remaining:n,volume:round(Math.min(unplanned(o),n*c)),load:c,km:round(n*o.km*2),created:now(),step:0});
   driver=t.id;return finish('Машина назначена','route')
 }
 if(a==='trip'){
   const p=getA(i);
   if(Number(d.hours)<=0||Number(d.wait)>Number(d.hours))error('Укажите время рейса с учётом ожидания');
   mutate(s,nav==='wheel'?'driver':'owner',p.vehicle,{action:'trip',data:{...d,id:i,eventId:id()}});
   p.step=0;let o=getO(p.order);
   finish('Доставлено '+vol(d.volume)+' · осталось '+vol(o.volume-o.done));return
 }
 if(a==='vehicle'){
   let old=i?getT(i):null;
   if(s.vehicles.some(t=>t.id!==i&&t.name.toLowerCase()===d.name.toLowerCase()))error('Такой номер уже есть');
   let temp=seed(false);mutate(temp,'owner',null,{action:'vehicle',data:{...(old||{}),...d}});
   if(old)Object.assign(old,temp.vehicles[0],{id:i,status:old.status});
   else s.vehicles.unshift(temp.vehicles[0]);return finish('Техника сохранена','truck')
 }
 if(a==='market'){
    if(!d.title||Number(d.amount)<=0)error('Укажите работу и объём');
    s.market.unshift({...d,city:'Ижевск',mine:true});return finish('Объявление добавлено')
 }
 if(a==='job'&&(!d.client||!d.site))error('Укажите клиента и объект');
 mutate(s,'owner',null,{action:a,data:{...d,id:i}});return finish('Сохранено')
}
function warn(e){let text=e.status?e.message:'Не удалось сохранить. Проверьте поля и повторите.';if($('errors'))$('errors').textContent=text;else toast(text)}
document.addEventListener('click',e=>{let b=e.target.closest('[data-do]');if(!b)return;try{handle(b.dataset.do)}catch(err){console.error(err);warn(err)}});
document.addEventListener('submit',e=>{e.preventDefault();try{submitForm(e.target)}catch(err){warn(err)}});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()}});
modal.addEventListener('cancel',e=>{e.preventDefault();closeModal()});
render()

