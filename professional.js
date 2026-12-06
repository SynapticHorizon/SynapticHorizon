// Additive module. Reuses the existing Supabase client and public RLS policies.
import {db} from './code-hub.js?v=22';
const categories=document.getElementById('categories');
const section=document.createElement('section');section.className='sh-featured';section.id='sh-featured-code';
const heading=document.createElement('h2');heading.textContent='Featured Code';section.append(heading);
const mission=document.createElement('p');mission.className='sh-mission';section.append(mission);
const status=document.createElement('p');status.className='sh-featured-status';status.setAttribute('role','status');section.append(status);
const grid=document.createElement('div');grid.className='sh-featured-grid';section.append(grid);
const link=document.createElement('a');link.href='?view=coding';section.append(link);categories.after(section);
const tr=(es,en)=>document.documentElement.lang==='en'?en:es;
let rows=[],state='loading';
function draw(){const view=new URLSearchParams(location.search).get('view');section.hidden=!!view&&view!=='all';mission.textContent=tr('Descubre. Aprende. Construye. Comparte.','Discover. Learn. Build. Share.');link.textContent=tr('Explorar Code Hub →','Explore Code Hub →');grid.replaceChildren();status.textContent=state==='loading'?tr('Cargando proyectos…','Loading projects…'):state==='error'?tr('No se pudieron cargar los proyectos. Visita Code Hub.','Projects could not be loaded. Visit Code Hub.'):rows.length?'':tr('Aún no hay proyectos públicos. Comparte el primero en Code Hub.','No public projects yet. Share the first in Code Hub.');for(const row of rows){const card=document.createElement('article');card.className='sh-featured-card';const title=document.createElement('h3');title.textContent=row.title;const meta=document.createElement('small');meta.textContent=[row.language,row.license].filter(Boolean).join(' · ');const desc=document.createElement('p');desc.textContent=(row.description||'').slice(0,240);card.append(title,meta,desc);grid.append(card)}}
document.addEventListener('sh-view',draw);document.addEventListener('sh-language',draw);window.addEventListener('popstate',draw);draw();
try{const {data,error}=await db.from('code_posts').select('title,description,language,license').eq('visibility','public').order('created_at',{ascending:false}).limit(4);if(error)throw error;rows=data||[];state='ready'}catch{state='error'}draw();
