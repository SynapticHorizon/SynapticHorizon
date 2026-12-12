// Synaptic Horizon 5.5 — additive presentation layer.
const hub = document.getElementById('code-hub');
if (hub && !hub.dataset.sh55) {
  hub.dataset.sh55 = 'true';
  const hero = hub.querySelector('.hub-hero');
  const editor = hub.querySelector('#editor');
  const account = hub.querySelector('#account');
  const auth = hub.querySelector('#auth');
  const posts = hub.querySelector('#posts');
  const community = posts.closest('section');
  const news = hub.querySelector('#hub-news');
  const tr = (es,en) => document.documentElement.lang === 'en' ? en : es;
  const make = (tag, parent, cls) => {const n=document.createElement(tag); if(cls)n.className=cls;parent.append(n);return n;};
  const style = document.createElement('style');
  style.textContent = `#code-hub .sh55-toolbar{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:18px 0 24px}#code-hub .sh55-toolbar button{padding:12px 18px}#code-hub .sh55-primary{background:linear-gradient(110deg,#7736d5,#505ee5);color:white}#code-hub .sh55-collapsed{display:none!important}#code-hub .sh55-heading{margin:24px 0 6px;font-size:clamp(24px,3vw,32px)}#code-hub .sh55-mission{color:#b9a7f9;margin:0 0 18px}#code-hub #sh-project-library .articles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px}#code-hub #sh-project-library article{padding:18px;border:1px solid #39344e;border-radius:12px;overflow-wrap:anywhere}#code-hub #sh-project-library pre{overflow:auto}#code-hub #sh-project-library form{margin:24px 0}#code-hub .sh55-toolbar button:focus-visible{outline:2px solid #c7b6ff;outline-offset:3px}`;
  document.head.append(style);
  const toolbar=make('div',hero,'sh55-toolbar');
  const create=make('button',toolbar,'sh55-primary');create.type='button';
  const profile=make('button',toolbar);profile.type='button';
  const featured=make('div',hub,'sh55-featured');
  const heading=make('h2',featured,'sh55-heading');heading.textContent='Featured Code';
  const mission=make('p',featured,'sh55-mission');
  hero.after(featured);
  let library;
  function place(){const found=hub.querySelector('#sh-project-library');if(found&&found!==library){library=found;featured.after(library);library.after(community);community.after(news);}}
  place();
  const observer=new MutationObserver(place);observer.observe(hub,{childList:true});
  editor.classList.add('sh55-collapsed');account.classList.add('sh55-collapsed');
  function openEditor(){editor.classList.remove('sh55-collapsed');editor.scrollIntoView({block:'start',behavior:'smooth'});}
  function openAccount(){account.classList.remove('sh55-collapsed');(account.hidden?auth:account).scrollIntoView({block:'start',behavior:'smooth'});}
  create.onclick=()=>{if(editor.hidden){openAccount();return;}openEditor();};
  profile.onclick=openAccount;
  document.getElementById('hubAccount')?.addEventListener('click',()=>{account.classList.remove('sh55-collapsed');});
  posts.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&['Editar','Edit'].includes(b.textContent.trim()))openEditor();},true);
  const close=make('button',editor);close.type='button';close.onclick=()=>{editor.classList.add('sh55-collapsed');create.focus();};
  const closeAccount=make('button',account);closeAccount.type='button';closeAccount.onclick=()=>{account.classList.add('sh55-collapsed');profile.focus();};
  function translate(){mission.textContent=tr('Descubre. Aprende. Construye. Comparte.','Discover. Learn. Build. Share.');create.textContent=tr('+ Nuevo proyecto','+ New project');profile.textContent=tr('Mi cuenta','My account');close.textContent=tr('Cerrar editor','Close editor');closeAccount.textContent=tr('Cerrar perfil','Close profile');}
  document.addEventListener('sh-language',translate);translate();
}
