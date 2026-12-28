import {test,expect} from '@playwright/test';
const games=Array.from({length:55},(_,i)=>({id:'game-'+i,title:'Game '+i,title_ca:'Joc '+i,title_en:'Game EN '+i,url:'https://games.example.test/'+i,area:i%2?'Musica':'Matematicas',language:i%2?'Castellano':'Català/Valencià',levels:['Primaria'],format:i%2?'h5p':'html',notes:'Geometry numbers'}));
async function bank(page,{remote=false,admin=false,items=games,books=[],play=[],educrea=[],eduhoot=[]}={}){
 const prefs={admin,favorites:[],ratings:{},reports:[],rating_summary:{},broken_reports:{}};const calls=[];
 await page.addInitScript(()=>localStorage.setItem('recursos-lang','va'));
 await page.route('**/*',route=>{const url=new URL(route.request().url());if(url.hostname!=='127.0.0.1')return route.abort();return route.continue();});
 await page.route('**/data/games*.json',route=>route.fulfill({json:items}));
 await page.route('**/reports/link-report.json',route=>route.fulfill({json:{results:[]}}));
 await page.route('**/api/**',route=>{
  const path=new URL(route.request().url()).pathname,method=route.request().method();
  if(path==='/api/llibres/books')return route.fulfill({json:{items:books,more:false}});
  if(path==='/api/resources'){const url=new URL(route.request().url());const offset=Number(url.searchParams.get('offset'))||0;const provider=url.searchParams.get('provider');const source=provider==='edutictac-play'?play:provider==='edutictac-educrea'?educrea:provider==='eduhoot'?eduhoot:[];return route.fulfill({json:{items:source.slice(offset,offset+200),total:source.length}});}
  if(path==='/api/preferences'&&remote)return route.fulfill({json:prefs});
  if(path==='/api/auth/me')return route.fulfill({json:{logged_in:remote,admin,student_logged_in:false}});
  if(path==='/api/submissions')return route.fulfill({json:[]});
  if(path==='/api/admin/sources')return route.fulfill({json:{providers:[]}});
  if(method==='POST'){
   const body=route.request().postDataJSON();calls.push({path,body});
   if(path==='/api/favorites/toggle'){const favorite=!prefs.favorites.includes(body.game_key);prefs.favorites=favorite?[...prefs.favorites,body.game_key]:prefs.favorites.filter(key=>key!==body.game_key);return route.fulfill({json:{favorite}});}
   if(path==='/api/ratings')return route.fulfill({json:{value:body.value,avg:body.value,count:1}});
   if(path==='/api/reports')return route.fulfill({json:{count:1,admin_reported:false}});
   if(path==='/api/admin/resources/hide')return route.fulfill({json:{count:0,admin_reported:true}});
   if(path==='/api/admin/resources/unhide')return route.fulfill({json:{count:0,admin_reported:false}});
  }
  return route.fulfill({status:503,json:{detail:'unavailable'}});
 });
 await page.goto('/');await expect(page.locator('#grid article').first()).toBeVisible();await openFilters(page);return{prefs,calls};
}
// En mòbil els filtres secundaris estan plegats darrere de «Filtres».
async function openFilters(page){
 const toggle=page.locator('#filtersToggle');
 if(await toggle.isVisible()&&await toggle.getAttribute('aria-expanded')!=='true')await toggle.click();
}

test('catàleg públic paginat, idioma i filtres reactius sense perdre la pàgina',async({page})=>{
 await bank(page);
 await expect(page.locator('#grid article')).toHaveCount(48);
 await page.locator('#loadMoreBtn').click();await expect(page.locator('#grid article')).toHaveCount(55);
 await page.locator('[data-lang=es]').click();await expect(page.locator('#grid article')).toHaveCount(55);
 await expect(page.locator('#grid article h3').first()).toHaveText('Game 0');
 await page.locator('#areaFilter').selectOption('Musica');await expect(page.locator('#grid article')).toHaveCount(27);
 await page.locator('#languageFilter').selectOption('Català/Valencià');await expect(page.locator('#emptyState')).toBeVisible();
 await page.locator('#languageFilter').selectOption('');await page.locator('#areaFilter').selectOption('');
 await page.locator('#searchInput').fill('geometru');await expect(page.locator('#grid article')).toHaveCount(48);
 expect(new URL(page.url()).searchParams.get('q')).toBe('geometru');
});

test('enllaç amb filtres restaura fins i tot valors que arriben amb la càrrega completa',async({page})=>{
 await bank(page);
 await page.goto('/?q=Geometry&level=Primaria&lang=Castellano&area=Musica&format=h5p&rating=0');
 await expect(page.locator('#grid article')).toHaveCount(27);
 await expect(page.locator('#formatFilter')).toHaveValue('h5p');
 await page.locator('[data-lang=en]').click();await expect(page.locator('#levelFilter option:checked')).toHaveText('Primary');
 await expect(page.locator('#searchInput')).toHaveValue('Geometry');
 await page.reload();await expect(page.locator('#grid article')).toHaveCount(27);
});

test('favorits i valoracions locals es conserven en recarregar i es poden filtrar',async({page})=>{
 await bank(page,{items:games.slice(0,3)});const card=page.locator('#grid article').first();
 await card.locator('.fav-btn').click();await expect(card.locator('.fav-btn')).toHaveAttribute('aria-pressed','true');
 await card.locator('.star-btn').nth(3).click();await expect(card.locator('.star-btn.active')).toHaveCount(4);
 await page.locator('#favoritesOnly').check();await expect(page.locator('#grid article')).toHaveCount(1);
 await page.reload();await expect(page.locator('#grid article')).toHaveCount(1);
 await expect(page.locator('.star-btn.active')).toHaveCount(4);
 await page.locator('.fav-btn').click();await expect(page.locator('#emptyState')).toBeVisible();
});

test('API de preferències conserva contractes i errors visibles permeten reintentar',async({page})=>{
 const {calls}=await bank(page,{remote:true,items:games.slice(0,2)});
 const card=page.locator('#grid article').first();await card.locator('.fav-btn').click();
 await expect(card.locator('.fav-btn')).toHaveAttribute('aria-pressed','true');
 expect(calls[0]).toEqual({path:'/api/favorites/toggle',body:{game_key:games[0].url}});
 await card.locator('.star-btn').nth(4).click();await expect(card.locator('.rating-summary')).toContainText('5.0');
 await page.locator('#ratingFilter').selectOption('4');await expect(page.locator('#grid article')).toHaveCount(1);
 await page.route('**/api/favorites/toggle',route=>route.fulfill({status:503,json:{detail:'internal detail'}}));
 await card.locator('.fav-btn').click();await expect(card.getByRole('alert')).toContainText('No s’ha pogut guardar');
 await expect(card.locator('.fav-btn')).toBeEnabled();
 await page.unroute('**/api/favorites/toggle');await card.locator('.fav-btn').click();await expect(card.locator('.fav-btn')).toHaveAttribute('aria-pressed','false');
});

test('administració oculta i restaura, confirmació cancel·lada no envia res',async({page})=>{
 const {calls}=await bank(page,{remote:true,admin:true,items:games.slice(0,1)});
 page.once('dialog',dialog=>dialog.dismiss());await page.locator('.admin-hide-btn').click();expect(calls).toHaveLength(0);
 page.on('dialog',dialog=>dialog.accept());await page.locator('.admin-hide-btn').click();await expect(page.locator('#emptyState')).toBeVisible();
 await page.locator('#brokenOnly').check();await expect(page.locator('#grid article')).toHaveCount(1);
 await page.locator('.admin-unhide-btn').click();await expect(page.locator('#emptyState')).toBeVisible();
 await page.locator('#brokenOnly').uncheck();await expect(page.locator('#grid article')).toHaveCount(1);
});

test('els informes no s’envien dos voltes i no apareixen controls admin per a convidats',async({page})=>{
 const {calls}=await bank(page,{remote:true,items:games.slice(0,1)});
 await expect(page.locator('.admin-hide-btn')).toHaveCount(0);await expect(page.locator('#brokenOnly')).toHaveCount(0);
 page.on('dialog',dialog=>dialog.accept());await page.locator('.report-btn').click();await expect(page.locator('.report-btn')).toBeDisabled();
 expect(calls.filter(call=>call.path==='/api/reports')).toHaveLength(1);
});

test('lector Llibres i EduHoot mantenen el reproductor existent i sandbox del llibre',async({page})=>{
 const book={provider:'edutictac-llibres',external_id:'book',title:'Story',format:'llibres',play_url:'/book-reader',subject:'General',language:['Castellano']};
 await bank(page,{items:[],books:[book]});
 await expect(page.locator('#iframeDialog')).toBeHidden();
 expect(await page.locator('#iframeDialog').evaluate(el=>el.getBoundingClientRect().height)).toBe(0);
 await page.route('**/book-reader',route=>route.fulfill({contentType:'text/html',body:'<h1>Story reader</h1>'}));
 await page.locator('#grid .card-image-link').click();await expect(page.locator('#iframeDialog')).toBeVisible();
 await expect(page.locator('#iframeContainer iframe')).toHaveAttribute('sandbox','allow-downloads');
 await page.locator('#iframeClose').click();await expect(page.locator('#iframeContainer iframe')).toHaveCount(0);
 await expect(page.locator('#iframeDialog')).toBeHidden();
 expect(await page.locator('#iframeDialog').evaluate(el=>el.getBoundingClientRect().height)).toBe(0);
});

test('títols i notes amb HTML queden inerts i URL executables no creen enllaços',async({page})=>{
 await bank(page,{items:[{title:'<img src=x onerror="window.bad=true">',notes:'<script>bad()</script>',url:'javascript:alert(1)',image:'javascript:alert(1)',area:'General'}]});
 await expect(page.locator('#grid h3')).toContainText('<img src=x');await expect(page.locator('#grid h3 img')).toHaveCount(0);
 await expect(page.locator('.card-image-link')).not.toHaveAttribute('href',/javascript:/);
 await expect(page.locator('.activity-link')).toHaveCount(0);
 expect(await page.evaluate(()=>window.bad)).toBeUndefined();
});

test('cada activitat ofereix un enllaç directe, també les que utilitzen reproductor',async({page})=>{
 const items=[
  {title:'Web',url:'https://games.example.test/a'},
  {title:'JClic',format:'jclic',url:'/jclic.html?project=https%3A%2F%2Fclic.xtec.cat%2Fprojects%2Fa.jclic.zip'},
  {title:'Flash',flash:true,url:'/assets/flash/test.swf'},
 ];
 await bank(page,{items});
 const links=page.locator('#grid .activity-link');await expect(links).toHaveCount(3);
 await expect(links.nth(0)).toHaveAttribute('href','https://games.example.test/a');
 await expect(links.nth(1)).toHaveAttribute('href',/\/jclic\.html\?project=/);
 await expect(links.nth(2)).toHaveAttribute('href',/\/flash\.html\?url=/);
 await expect(links.nth(2)).toHaveAttribute('target','_blank');
 await page.addInitScript(()=>{window.RufflePlayer={newest:()=>({createPlayer:()=>{const el=document.createElement('div');el.load=async ({url})=>{window.flashUrl=url;};return el;}})};});
 await page.route('**/assets/ruffle/ruffle.js',route=>route.fulfill({body:''}));
 await page.goto(await links.nth(2).getAttribute('href'));
 await expect.poll(()=>page.evaluate(()=>window.flashUrl)).toBe('http://127.0.0.1:18086/assets/flash/test.swf');
});

test('un canvi de sessió descarta una resposta antiga de valoració',async({page})=>{
 await bank(page,{remote:true,items:games.slice(0,1)});let release,started;const waiting=new Promise(resolve=>started=resolve);
 await page.route('**/api/ratings',async route=>{started();await new Promise(resolve=>release=resolve);await route.fulfill({json:{value:5,avg:5,count:1}});});
 await page.locator('.star-btn').nth(4).click();await waiting;
 await page.evaluate(async()=>{await(await import('/scripts/api.js')).initPreferenceBackend();});release();
 await expect(page.locator('.fav-btn')).toBeEnabled();
 expect(await page.evaluate(async()=>[...(await import('/scripts/state.js')).state.userRatings])).toEqual([]);
});

test('la cerca no desborda el mòbil i no duplica targetes en carregar més',async({page})=>{
 await bank(page);await page.locator('#loadMoreBtn').click();await expect(page.locator('#grid article')).toHaveCount(55);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('si falla el bundle es mostra un missatge i es conserva la navegació',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('recursos-lang','va'));
 await page.route('**/assets/ui/catalogue.js',route=>route.abort());await page.goto('/');await expect(page.locator('#catalogueApp')).toContainText('Torna a carregar');
 await expect(page.locator('.hero')).toBeVisible();
});

test('la càrrega completa conserva els filtres d’un catàleg inicial parcial',async({page})=>{
 await bank(page,{items:games.slice(0,1)});
 let release,started;const waiting=new Promise(resolve=>started=resolve);
 await page.route('**/data/games-home.json',route=>route.fulfill({json:games.slice(0,1)}));
 await page.route('**/data/games.json',async route=>{started();await new Promise(resolve=>release=resolve);await route.fulfill({json:games});});
 await page.goto('/?area=Musica&format=h5p');await waiting;
 await expect(page.locator('#areaFilter')).toHaveValue('');
 release();await expect(page.locator('#areaFilter')).toHaveValue('Musica');
 await expect(page.locator('#formatFilter')).toHaveValue('h5p');
 await expect(page.locator('#grid article')).toHaveCount(27);
});

test('una petició pendent bloqueja dobles favorits',async({page})=>{
 await bank(page,{remote:true,items:games.slice(0,1)});let release,started,requests=0;const waiting=new Promise(resolve=>started=resolve);
 await page.route('**/api/favorites/toggle',async route=>{requests++;started();await new Promise(resolve=>release=resolve);await route.fulfill({json:{favorite:true}});});
 await page.locator('.fav-btn').click();await waiting;await expect(page.locator('.fav-btn')).toBeDisabled();
 await page.locator('.fav-btn').evaluate(button=>button.click());release();
 await expect(page.locator('.fav-btn')).toHaveAttribute('aria-pressed','true');expect(requests).toBe(1);
});

test('els quatre idiomes traduïxen les targetes conservant els filtres',async({page})=>{
 await bank(page,{items:games.slice(0,1)});
 for(const [lang,title] of [['es','Game 0'],['ca','Joc 0'],['va','Joc 0'],['en','Game EN 0']]){
  await page.locator('[data-lang='+lang+']').click();await expect(page.locator('.card h3')).toHaveText(title);
  await expect(page.locator('#searchInput')).toHaveValue('');
 }
});

test('si falta el catàleg inicial recupera el catàleg complet',async({page})=>{
 await bank(page,{items:games.slice(0,2)});
 await page.route('**/data/games-home.json',route=>route.fulfill({status:404}));
 await page.reload();await expect(page.locator('#grid article')).toHaveCount(2);
});

for(const format of ['flash','jclic','eduhoot','h5p','scorm']){
 test(`el reproductor ${format} conserva la seua integració`,async({page})=>{
  const url=format==='jclic'?'/jclic.html?project=https%3A%2F%2Fclic.xtec.cat%2Fprojects%2Fproject.jclic.zip&title=Project':format==='flash'?'/assets/flash/test.swf':'/activity-view';
  await bank(page,{items:[{title:'Player test',url,format,flash:format==='flash'}]});
  if(['h5p','scorm','eduhoot'].includes(format)){
   await expect(page.locator('.card-image-link')).toHaveAttribute('target','_blank');
   await expect(page.locator('.card-image-link')).toHaveAttribute('rel','noreferrer noopener');return;
  }
  if(format==='flash'){
   await page.evaluate(()=>window.RufflePlayer={newest:()=>({createPlayer:()=>{const element=document.createElement('div');element.load=async options=>{window.loadedFlash=options.url;};return element;}})});
   await page.route('**/assets/flash/test.swf',route=>route.fulfill({status:200,body:'synthetic'}));
  }
  if(format==='jclic')await page.evaluate(()=>window.JClicObject={loadProject:(_container,project)=>{window.loadedJClic=project;}});
  await page.route('**/activity-view',route=>route.fulfill({contentType:'text/html',body:'<p>Activity</p>'}));
  await page.locator('.card-image-link').click();
  if(format==='flash')await expect.poll(()=>page.evaluate(()=>window.loadedFlash)).toContain('/assets/flash/test.swf');
  else if(format==='jclic')expect(await page.evaluate(()=>window.loadedJClic)).toBe('https://clic.xtec.cat/projects/project.jclic.zip');
  else{await expect(page.locator('#iframeContainer iframe')).not.toHaveAttribute('sandbox',/.*/);await expect(page.locator('#iframeDialog')).toBeVisible();}
 });
}

test('les activitats eduhoot estàtiques no es dupliquen amb les federades',async({page})=>{
 const item={id:'eduhoot-one',title:'EduHoot única',source:'eduhoot',format:'eduhoot',url:'https://eduhoot.example.test/solo/?id=1'};
 const federated=[{provider:'eduhoot',external_id:'eduhoot-one',title:'EduHoot única',format:'eduhoot',play_url:'https://eduhoot.example.test/solo/?id=1'}];
 await bank(page,{items:[item],eduhoot:federated});
 await expect(page.locator('#grid article')).toHaveCount(1);
 await expect(page.locator('#grid h3')).toHaveText('EduHoot única');
});

test('una targeta d’un context anterior no envia favorits al context nou',async({page})=>{
 const {calls}=await bank(page,{remote:true,items:games.slice(0,1)});
 await page.evaluate(async()=>{const api=await import('/scripts/api.js');const refreshing=api.initPreferenceBackend();document.querySelector('.fav-btn').click();await refreshing;});
 await expect(page.locator('.fav-btn')).toBeEnabled();
 expect(calls).toHaveLength(0);
 expect(await page.evaluate(async()=>[...(await import('/scripts/state.js')).state.favorites])).toEqual([]);
});


test('Play té etiqueta pròpia i conserva el filtre de format',async({page})=>{
 const play=Array.from({length:201},(_,i)=>({provider:'edutictac-play',external_id:'edutictac-play:'+i,title:'Play activity '+i,format:'h5p',play_url:'https://play.example.test/'+i,subject:'General'}));
 await bank(page,{items:[games[1]],play,books:[{provider:'edutictac-llibres',title:'Story',format:'llibres',play_url:'https://books.example.test/story'}]});
 await expect(page.locator('#applicationFilter')).toHaveCount(0);
 await page.locator('#formatFilter').selectOption('h5p');
 await expect(page.locator('#resultCount')).toContainText('202');
 await expect(page.locator('#grid .tag.application').first()).toHaveText('Play');
 await expect(page.locator('#grid .tag.format').last()).toHaveText('H5P');
 await page.reload();await expect(page.locator('#formatFilter')).toHaveValue('h5p');
});

test('recents ordena dates del catàleg i de les fonts federades, conserva altres filtres i l’enllaç',async({page})=>{
 const items=[{...games[0],title:'Sense data',title_ca:'Sense data'},{...games[1],title:'Antiga',title_ca:'Antiga',indexed_at:'2026-10-01T00:00:00Z'},{...games[3],title:'Nova',title_ca:'Nova',indexed_at:'2026-11-01T00:00:00Z'}];
 const educrea=[{provider:'edutictac-educrea',external_id:'one',title:'Més nova',format:'h5p',play_url:'https://games.example.test/latest',subject:'Musica',indexed_at:'2026-12-01T00:00:00Z'}];
 await bank(page,{items,educrea});
 await expect(page.locator('#grid article')).toHaveCount(4);
 await page.locator('#sortFilter').selectOption('recent');
 await expect(page.locator('#grid h3')).toHaveText(['Més nova','Nova','Antiga','Sense data']);
 await page.locator('#areaFilter').selectOption('Musica');
 await expect(page.locator('#grid h3')).toHaveText(['Més nova','Nova','Antiga']);
 expect(new URL(page.url()).searchParams.get('sort')).toBe('recent');
 await page.reload();await expect(page.locator('#sortFilter')).toHaveValue('recent');
 await expect(page.locator('#grid h3')).toHaveText(['Més nova','Nova','Antiga']);
 for(const [lang,label] of [['es','Añadidas recientemente'],['ca','Afegides recentment'],['va','Afegides recentment'],['en','Recently added']]){
  await page.locator('[data-lang='+lang+']').click();await expect(page.locator('#sortFilter option:checked')).toHaveText(label);
 }
});


test('les activitats aprovades d’EduCrea apareixen al catàleg i s’obrin al reproductor',async({page})=>{
 const activity={provider:'edutictac-educrea',external_id:'educrea-1',title:'Bateria de proves',format:'educrea',play_url:'/educrea/activity',subject:'General',language:['Català/Valencià'],educational_stage:'Primària'};
 await bank(page,{items:[],educrea:[activity]});
 await expect(page.locator('#grid article')).toHaveCount(1);
 await expect(page.locator('#grid h3')).toHaveText('Bateria de proves');
 await expect(page.locator('#grid .tag.application')).toHaveText('EduCrea');
 await expect(page.locator('#grid .tag.format')).toHaveText('EDUCREA');
 await page.route('**/educrea/activity',route=>route.fulfill({contentType:'text/html',body:'<h1>Bateria</h1>'}));
 await page.locator('#grid .card-image-link').click();
 await expect(page.locator('#iframeDialog')).toBeVisible();
 await expect(page.locator('#iframeContainer iframe')).toHaveAttribute('title','Bateria de proves');
 await expect(page.locator('#iframeContainer iframe')).toHaveAttribute('sandbox','allow-scripts allow-downloads');
 await page.locator('#iframeClose').click();
});

test('el filtre de publicacions pròpies només mostra les de l’usuari',async({page})=>{
 const mine={provider:'edutictac-educrea',external_id:'educrea-mine',title:'Sopa pròpia',format:'educrea',play_url:'/educrea/mine',subject:'Artes',language:['va'],educational_stage:'Primaria',owned:true};
 const other={...mine,external_id:'educrea-other',title:'Sopa aliena',play_url:'/educrea/other',owned:false};
 await bank(page,{remote:true,items:[],educrea:[mine,other]});
 await expect(page.locator('#grid article')).toHaveCount(2);
 await expect(page.locator('#mineOnly')).toBeVisible();
 await page.locator('#mineOnly').check();
 await expect(page.locator('#grid article')).toHaveCount(1);
 await expect(page.locator('#grid h3')).toHaveText('Sopa pròpia');
 expect(new URL(page.url()).searchParams.get('mine')).toBe('1');
 await page.reload();
 await expect(page.locator('#mineOnly')).toBeChecked();
 await expect(page.locator('#grid article')).toHaveCount(1);
});

test('reobrir una activitat JClic deté el reproductor anterior',async({page})=>{
 const url='/jclic.html?project=https%3A%2F%2Fclic.xtec.cat%2Fprojects%2Fone.jclic.zip&title=One';
 await bank(page,{items:[{title:'Player test',url,format:'jclic'}]});
 await page.evaluate(()=>{
  const container=document.querySelector('#jclicContainer');
  window.__jclicEnded=false;window.__jclicStopped=0;
  window.JClicObject={currentPlayers:[{end(){window.__jclicEnded=true;},timer:{stop(){window.__jclicStopped++;}},delayedTimer:{stop(){window.__jclicStopped++;}},$topDiv:{get:()=>container}}],
   loadProject:(_container,project)=>{window.loadedJClic=project;window.loadedAfterEnd=window.__jclicEnded;}};
 });
 await page.locator('.card-image-link').click();
 await expect.poll(()=>page.evaluate(()=>window.loadedJClic)).toContain('one.jclic.zip');
 expect(await page.evaluate(()=>window.loadedAfterEnd)).toBe(true);
 expect(await page.evaluate(()=>window.__jclicStopped)).toBe(2);
 expect(await page.evaluate(()=>window.JClicObject.currentPlayers.length)).toBe(0);
 await page.evaluate(()=>{
  const container=document.querySelector('#jclicContainer');
  window.__closeEnded=false;
  window.JClicObject.currentPlayers.push({end(){window.__closeEnded=true;},timer:{stop(){}},delayedTimer:{stop(){}},$topDiv:{get:()=>container}});
 });
 await page.locator('#jclicClose').click();
 expect(await page.evaluate(()=>window.__closeEnded)).toBe(true);
});

test('una publicació d’EduCrea oferix tots els seus formats per a descarregar',async({page})=>{
 const file=(name,ca,es)=>({name,labels:{ca,es,en:es},url:'http://127.0.0.1/api/educrea/public/one/files/'+name});
 const activity={provider:'edutictac-educrea',external_id:'one',title:'L’hort',format:'educrea',play_url:'/educrea/activity',subject:'General',metadata_json:{downloads:[file('ficha.pdf','PDF','PDF'),file('ficha-alumnado.pdf','PDF alumnat','PDF alumnado'),{name:'roin',labels:{ca:'Roín'},url:'javascript:alert(1)'}]}};
 const plain={...activity,external_id:'two',title:'Sense formats',metadata_json:{}};
 await bank(page,{items:[],educrea:[activity,plain]});
 const card=page.locator('#grid article',{hasText:'L’hort'});
 await expect(card.locator('.downloads a')).toHaveText(['PDF','PDF alumnat']);
 await expect(card.locator('.downloads a').first()).toHaveAttribute('href',/files\/ficha\.pdf$/);
 await expect(card.locator('.downloads a').first()).toHaveAttribute('aria-label','Descarrega: PDF');
 await expect(page.locator('#grid article',{hasText:'Sense formats'}).locator('.downloads')).toHaveCount(0);
});

test('JClic descarta un projecte sense URL web tant en la targeta com en el reproductor',async({page})=>{
 const url='/jclic.html?project=data%3Atext%2Fplain%2Cdemo';
 await bank(page,{items:[{title:'Demo',url,format:'jclic'}]});
 await page.addInitScript(()=>{window.JClicObject={loadProject:()=>{window.projectLoaded=true;}};});
 await page.route('**/assets/jclic/jclic.min.js',route=>route.fulfill({contentType:'text/javascript',body:''}));
 await page.reload();
 await page.locator('.card-image-link').click();
 await expect.soft(page.locator('#jclicDialog')).not.toBeVisible();
 await page.goto(url);
 expect(await page.evaluate(()=>Boolean(window.projectLoaded))).toBe(false);
});

test('l’exemple d’importació tracta les metadades com a text i filtra els enllaços',async({page})=>{
 await bank(page,{items:games.slice(0,1)});
 const result=await page.evaluate(async()=>{
  const {createActivityCard}=await import('/scripts/integration-example.js');
  const card=createActivityCard({area:'<b>Àrea</b>',levels:['<i>Nivell</i>'],notes:'<em>Nota</em>',url:'data:text/plain,demo'});
  return [card.querySelectorAll('b,i,em,a[href]').length,card.textContent];
 });
 expect(result[0]).toBe(0);
 expect(result[1]).toContain('<em>Nota</em>');
});

// JClic i Ruffle s'executen amb l'origen i la sessió del Banc.
for(const project of ['https://example.test/demo.jclic','https://clic.xtec.cat.example.test/projects/demo.jclic','https://clic.xtec.cat/projects/../demo.jclic','/api/packages/demo/demo.jclic.zip'])test(`JClic no carrega un projecte de fora del catàleg: ${project}`,async({page})=>{
 const url='/jclic.html?project='+encodeURIComponent(project);
 await bank(page,{items:[{title:'Demo',url,format:'jclic'}]});
 await page.addInitScript(()=>{window.JClicObject={loadProject:()=>{window.projectLoaded=true;}};});
 await page.route('**/assets/jclic/jclic.min.js',route=>route.fulfill({contentType:'text/javascript',body:''}));
 await page.reload();
 await page.locator('.card-image-link').click();
 await expect.soft(page.locator('#jclicDialog')).not.toBeVisible();
 await page.goto(url);
 await expect(page.locator('#activityName')).toHaveText('Sense activitat');
 expect(await page.evaluate(()=>Boolean(window.projectLoaded))).toBe(false);
});

for(const file of ['https://example.test/assets/flash/demo.swf','/assets/flash/../../api/demo.swf'])test(`Flash no carrega un fitxer de fora del catàleg: ${file}`,async({page})=>{
 await page.addInitScript(()=>{window.RufflePlayer={newest:()=>({createPlayer:()=>{const el=document.createElement('div');el.load=async()=>{window.flashLoaded=true;};return el;}})};});
 await bank(page,{items:[{title:'Demo',url:file,flash:true,format:'flash'}]});
 await page.locator('.card-image-link').click();
 await expect.soft(page.locator('#flashDialog')).not.toBeVisible();
 await page.goto('/flash.html?url='+encodeURIComponent(file));
 await expect(page.locator('#player')).toContainText('No se ha podido cargar');
 expect(await page.evaluate(()=>Boolean(window.flashLoaded))).toBe(false);
});
