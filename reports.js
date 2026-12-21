const reports = JSON.parse(document.getElementById('reports').textContent);
const es = document.documentElement.lang === 'es';
const links = [...document.querySelectorAll('[data-report]')];
const get = id => document.getElementById(id);
const frame = get('report-frame');
if (document.fullscreenEnabled && frame.requestFullscreen) {
  get('full').hidden = false;
  get('full').addEventListener('click', async () => {
    try { await frame.requestFullscreen(); }
    catch { get('open').focus(); }
  });
}
const first = Object.keys(reports)[0];
let current;
function select(slug, moveFocus=false){
  if(!Object.hasOwn(reports,slug)) slug=first;
  const report=reports[slug];
  if(current!==slug){
    current=slug;
    get('category').textContent=report.category;
    get('report-title').textContent=report.title;
    get('context').textContent=report.context;
    get('description').textContent=report.desc;
    get('open').href=report.url;
    get('open').setAttribute('aria-label',es ? 'Abrir en Power BI: '+report.title+' (nueva pestaña)' : 'Open in Power BI: '+report.title+' (new tab)');
    const source=get('source');
    source.hidden=!report.link;
    if(report.link){
      source.href=report.link;
      source.textContent = slug === 'clic' ? (es ? 'Ver programa CLiC ↗' : 'CLiC programme ↗')
        : (es ? 'Ver curso ↗' : 'Course website ↗');
    } else source.removeAttribute('href');
    get('report-frame').title=(es ? 'Tablero interactivo: ' : 'Interactive dashboard: ')+report.title;
    get('report-frame').src=report.url;
    links.forEach(a=>a.dataset.report===slug?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
    const language=document.querySelector('.site-nav [hreflang]');
    language.href=(document.documentElement.lang==='en'?'bi-es.html':'bi.html')+'#'+slug;
    document.title=report.title+(es ? ' | Portafolio BI' : ' | BI Portfolio')+' · Carlos Alfonso Mantilla Duarte';
  }
  if(moveFocus) get('report-title').focus();
}
links.forEach(a=>a.addEventListener('click',e=>{
  if(e.button!==0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const slug=a.dataset.report;
  if(location.hash!=='#'+slug)history.pushState(null,'','#'+slug);
  select(slug,true);
}));
addEventListener('hashchange',()=>select(location.hash.slice(1)));
addEventListener('popstate',()=>select(location.hash.slice(1)));
select(location.hash.slice(1));
