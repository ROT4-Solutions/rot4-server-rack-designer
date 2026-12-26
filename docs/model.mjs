export const TYPES=['Server','Switch','Firewall','Patch panel','UPS','Storage','Other'];
export function validateRack(units,devices){
 if(!Number.isInteger(units)||units<6||units>60)throw RangeError('Rack height must be 6–60 U.');
 if(!Array.isArray(devices)||devices.length>60)throw RangeError('Invalid equipment list.');
 const occupied=new Set(),ids=new Set();
 for(const d of devices){
  if(typeof d.id!=='string'||ids.has(d.id)||typeof d.name!=='string'||!d.name.trim()||d.name.length>80||!TYPES.includes(d.type))throw RangeError('Invalid equipment details.');
  ids.add(d.id);
  if(!Number.isInteger(d.start)||!Number.isInteger(d.height)||d.start<1||d.height<1||d.start+d.height-1>units)throw RangeError('Device does not fit within rack height.');
  if(!Number.isFinite(d.power)||d.power<0||d.power>100000||!Number.isFinite(d.weight)||d.weight<0||d.weight>1000)throw RangeError('Enter valid power and weight.');
  for(let u=d.start;u<d.start+d.height;u++){if(occupied.has(u))throw RangeError('Equipment positions overlap.');occupied.add(u);}
 }
 return {used:occupied.size,free:units-occupied.size,power:devices.reduce((s,d)=>s+d.power,0),weight:devices.reduce((s,d)=>s+d.weight,0)};
}
export function place(units,devices,device){const next=[...devices.filter(d=>d.id!==device.id),device];validateRack(units,next);return next;}
export function sample(){return [{id:'r1',name:'UPS 3000 VA',type:'UPS',start:1,height:3,power:100,weight:50},{id:'r2',name:'Storage array',type:'Storage',start:5,height:4,power:600,weight:35},{id:'r3',name:'Compute node 01',type:'Server',start:10,height:2,power:450,weight:20},{id:'r4',name:'Core switch',type:'Switch',start:22,height:1,power:140,weight:5},{id:'r5',name:'Patch panel',type:'Patch panel',start:24,height:1,power:0,weight:2}];}
