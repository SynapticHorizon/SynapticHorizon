// Route-based loading. Core auth and editorial remain eager.
const routes={
 ai:['./ai-hub.js?v=56'],
 robot:['./robotics-lab.js?v=57'],
 gaming:['./gaming-hub.js?v=582','./developer-studio.js?v=621'],
 coding:['./code-hub-professional.js?v=55','./project-library.js?v=54']
};
const pending=new Map();
function load(path){
 if(!pending.has(path))pending.set(path,import(path).catch(error=>{pending.delete(path);throw error;}));
 return pending.get(path);
}
function route(){const v=new URLSearchParams(location.search).get('view');return v==='developers'?'coding':v||'all';}
let sequence=0;
async function activate(){
 const current=route(),token=++sequence;
 const target=document.getElementById(current==='coding'?'code-hub':'inicio');
 document.getElementById('sh-module-error')?.remove();
 try{
  for(const path of routes[current]||[]){if(token!==sequence)return;await load(path);}
 }catch(error){
  if(token!==sequence||!target)return;
  const p=document.createElement('p');p.id='sh-module-error';p.setAttribute('role','status');
  p.textContent=document.documentElement.lang==='en'?'Section could not load. Reload the page to retry.':'No se pudo cargar la sección. Recarga la página para reintentar.';
  target.prepend(p);console.error('Section load failed',error);
 }
}
document.addEventListener('sh-view',activate);
activate();
