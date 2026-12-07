
const products=[
 {name:'POS System',type:'Hardware',segment:'B2B',desc:'Placeholder for an approved point-of-sale terminal or system model.',icon:'▣'},
 {name:'POS Software',type:'Software',segment:'B2B',desc:'Placeholder for the verified POS software product and its key capabilities.',icon:'⌘'},
 {name:'Business Software',type:'Software',segment:'B2B',desc:'Add the confirmed business software product description and supported workflows.',icon:'▤'},
 {name:'Retail POS',type:'Hardware',segment:'B2C',desc:'Placeholder category. Confirm target customers and supported device models.',icon:'▣'}
];
const projects=[];
function setupCatalog(){
 const pg=document.getElementById('product-grid');
 if(pg){
  let filters={segment:'all',type:'all'};
  const render=()=>{const shown=products.filter(p=>(filters.segment==='all'||p.segment===filters.segment)&&(filters.type==='all'||p.type===filters.type));pg.innerHTML=shown.map(p=>`<article class="card product-card reveal visible"><div class="product-visual">${p.icon}</div><div class="product-body"><span class="product-meta">${p.segment} · ${p.type} · Placeholder</span><h3>${p.name}</h3><p>${p.desc}</p><div class="card-actions"><a class="btn btn-outline" href="contact.html">Enquire now ↗</a></div></div></article>`).join('');document.getElementById('product-empty').style.display=shown.length?'none':'block';};
  document.querySelectorAll('#product-filters [data-filter]').forEach(btn=>btn.addEventListener('click',()=>{const v=btn.dataset.filter;if(v==='all'){filters={segment:'all',type:'all'};}else if(v==='B2B'||v==='B2C'){filters.segment=filters.segment===v?'all':v;}else{filters.type=filters.type===v?'all':v;}document.querySelectorAll('#product-filters .filter-btn').forEach(b=>b.classList.toggle('active',b===btn));render();}));
  document.getElementById('reset-products').addEventListener('click',()=>{filters={segment:'all',type:'all'};document.querySelectorAll('#product-filters .filter-btn').forEach((b,i)=>b.classList.toggle('active',i===0));render();});render();
 }
 const pr=document.getElementById('project-grid');
 if(pr){pr.innerHTML='<div class="card" style="grid-column:1/-1"><div class="card-icon">＋</div><h3>Approved case studies coming soon</h3><p>Add real project titles, client-approved visuals, industry, category, technologies and outcomes when the information is ready for publication.</p><a class="card-link" href="contact.html">Discuss a project ↗</a></div>';document.getElementById('project-empty').style.display='none';}
}
document.addEventListener('DOMContentLoaded',setupCatalog);
