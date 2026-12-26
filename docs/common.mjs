export const $=id=>document.getElementById(id);
export const fmt=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(n);
export function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=String(text);if(cls)e.className=cls;return e;}
export function table(id,rows){$(id).replaceChildren(...rows.map(row=>{const tr=el('tr');for(const value of row){const td=el('td');if(value instanceof Node)td.append(value);else td.textContent=String(value);tr.append(td);}return tr;}));}
export function download(name,data){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+'\n'],{type:'application/json'}));const a=el('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export function output(id,text){$(id).textContent=String(text);}
export function button(text,handler){const b=el('button',text,'alt small no-print');b.type='button';b.addEventListener('click',handler);return b;}
export function metric(id,label,value){output(id,value);}
export function report(name,content){return {tool:name,version:'1.0.0',generated_at:new Date().toISOString(),...content};}
$('print').addEventListener('click',()=>window.print());
