import {validateRack,place,sample} from './model.mjs';import {$,fmt,el,table,download,output,button,report} from './common.mjs';
let units=24,devices=sample(),selected=null,seq=0,limit=3000;
function notify(s){output('notice',s)}
function move(id,start){const d=devices.find(x=>x.id===id);if(!d)return;try{devices=place(units,devices,{...d,start});selected=null;notify('Equipment moved.');render();}catch(e){notify(e.message)}}
function render(){
 const m=validateRack(units,devices);output('used',m.used+' / '+units+' U');output('power-total',fmt(m.power)+' W');output('weight-total',fmt(m.weight)+' kg');output('remaining',m.free+' U available');output('rack-status',m.power>limit?'Power budget exceeded by '+fmt(m.power-limit)+' W.':fmt(m.power/limit*100)+'% of entered power budget used.');
 const slots=[];for(let u=units;u>=1;u--){const row=el('div',undefined,'rack-slot');row.append(el('span',u));const d=devices.find(x=>u>=x.start&&u<x.start+x.height);const b=el('button',d?(u===d.start+d.height-1?d.name+' · '+d.height+'U':'— '+d.name):'Empty U '+u,d?'occupied':'');b.type='button';b.setAttribute('aria-label',d?('U '+u+' '+d.name):('Empty U '+u));
 if(d){if(selected===d.id)b.classList.add('selected');b.draggable=true;b.addEventListener('dragstart',e=>e.dataTransfer.setData('text/plain',d.id));b.addEventListener('click',()=>{selected=selected===d.id?null:d.id;notify(selected?'Select empty U for bottom position.':'Selection cleared.');render();});}
 else{b.addEventListener('click',()=>{if(selected)move(selected,u);else $('start').value=u;});b.addEventListener('dragover',e=>e.preventDefault());b.addEventListener('drop',e=>{e.preventDefault();move(e.dataTransfer.getData('text/plain'),u);});}row.append(b);slots.push(row);}
 $('rack').replaceChildren(...slots);
 table('inventory',[...devices].sort((a,b)=>a.start-b.start).map(d=>[d.name,d.type,d.start+'–'+(d.start+d.height-1),fmt(d.power)+' W',fmt(d.weight)+' kg',button('Remove',()=>{devices=devices.filter(x=>x.id!==d.id);selected=null;render();})]));
}
$('units').addEventListener('change',()=>{try{const next=$('units').valueAsNumber;validateRack(next,devices);units=next;notify('Rack height updated.');render();}catch(e){$('units').value=units;notify(e.message);}});
$('limit').addEventListener('change',()=>{const v=$('limit').valueAsNumber;if(!Number.isFinite(v)||v<1||v>100000){$('limit').value=limit;notify('Invalid power budget.');return;}limit=v;render();});
$('form').addEventListener('submit',e=>{e.preventDefault();try{devices=place(units,devices,{id:'u'+(++seq),name:$('name').value.trim(),type:$('type').value,start:$('start').valueAsNumber,height:$('height').valueAsNumber,power:$('power').valueAsNumber,weight:$('weight').valueAsNumber});notify('Equipment added.');render();}catch(e){notify(e.message);}});
$('clear').addEventListener('click',()=>{devices=[];selected=null;notify('Rack cleared.');render();});$('sample').addEventListener('click',()=>{units=24;devices=sample();selected=null;$('units').value=units;notify('Sample loaded.');render();});
$('export').addEventListener('click',()=>download('ROT4-rack-plan.json',report('ROT4 Server Rack Designer',{units,powerBudgetW:limit,summary:validateRack(units,devices),devices})));render();
