import {test,expect} from '@playwright/test';
import {bank} from './account-fixtures.js';

const VIEWER='https://visor.edutictac.es';
function packageItem(id,title,format='html',hash='aaaaaaaaaaaaaaaa'){
 const download=`https://recursos.edutictac.es/api/packages/${id}/${hash}.zip`;
 const play=`${VIEWER}/?url=${encodeURIComponent(download)}&embed=1`;
 return {provider:'teacher-package',external_id:`teacher-package:${id}`,package_id:id,title,description:'Feta a classe',
  subject:'Matematicas',educational_stage:'Primaria',educational_level:['Primaria'],language:['ca'],format,
  play_url:play,source_url:play,download_url:download,owned:true,metadata_json:{size:2048,format}};
}

// Simula la API de paquets sobre el banc de proves: publica, llista, substitueix i retira.
async function packagesApi(page){
 const api={items:[],uploads:[]};
 await page.route('**/api/teacher/packages**',async route=>{
  const request=route.request(),path=new URL(request.url()).pathname,method=request.method();
  if(path==='/api/teacher/packages'&&method==='GET')return route.fulfill({json:{items:api.items}});
  if(path==='/api/teacher/packages'&&method==='POST'){
   const headers=request.headers();api.uploads.push({headers,size:(request.postDataBuffer()||Buffer.alloc(0)).length});
   if(decodeURIComponent(headers['x-upload-filename'])==='sense-biblioteques.h5p')return route.fulfill({status:422,json:{detail:'h5p_missing_libraries'}});
   const item=packageItem('pkg-'+api.items.length+'-abcdefghij',decodeURIComponent(headers['x-upload-title']||'')||'Sense títol');
   api.items.push(item);return route.fulfill({status:201,json:item});
  }
  const id=path.split('/')[4];
  if(path.endsWith('/file')&&method==='POST'){
   const index=api.items.findIndex(item=>item.package_id===id);api.items[index]=packageItem(id,api.items[index].title,'html','bbbbbbbbbbbbbbbb');
   return route.fulfill({json:api.items[index]});
  }
  if(method==='DELETE'){api.items=api.items.filter(item=>item.package_id!==id);return route.fulfill({status:204,body:''});}
  return route.fulfill({status:404,json:{detail:'not found'}});
 });
 await page.route(/\/api\/resources\?provider=teacher-package/,route=>route.fulfill({json:{items:api.items,total:api.items.length}}));
 await page.route(`${VIEWER}/**`,route=>route.fulfill({contentType:'text/html',body:'<!doctype html><title>Visor</title><p id="visor">Visor</p>'}));
 return api;
}

test('docent publica un HTML: apareix al catàleg, s’obri al visor, es substitueix i es retira',async({page})=>{
 await bank(page,{teacher:true});const api=await packagesApi(page);
 await page.locator('#publishPackageBtn').click();
 await expect(page.locator('#packageDialog')).toBeVisible();await expect(page.locator('#packageMineEmpty')).toBeVisible();
 const guide=page.locator('#packageGuide');await expect(guide.locator('summary')).toHaveText('Què puc pujar?');
 await expect(guide.locator('dl')).not.toBeVisible();await guide.locator('summary').click();
 await expect(guide.locator('dt')).toHaveCount(5);await expect(guide).toContainText('index.html');await expect(guide).toContainText('funcione bé');
 await guide.locator('summary').click();
 await page.locator('#packageFile').setInputFiles({name:'fraccions.html',mimeType:'text/html',buffer:Buffer.from('<!doctype html><title>Fraccions</title>')});
 await page.locator('#packageTitle').fill('Fraccions àgils');
 await page.locator('#packageArea').selectOption('Matematicas');await page.locator('#packageStage').selectOption('Primaria');
 await page.locator('#packageSendBtn').click();
 await expect(page.locator('#packageFeedback')).toHaveClass(/error/);expect(api.uploads).toHaveLength(0);
 await page.locator('#packageConfirm').check();await page.locator('#packageSendBtn').click();
 await expect(page.locator('#packageFeedback')).toHaveClass(/ok/);
 const headers=api.uploads[0].headers;
 expect(decodeURIComponent(headers['x-upload-title'])).toBe('Fraccions àgils');
 expect(headers['x-upload-subject']).toBe('Matematicas');expect(headers['x-upload-stage']).toBe('Primaria');
 expect(headers['x-upload-license']).toBe(encodeURIComponent('CC BY-SA'));
 await expect(page.locator('#packageMineList li')).toHaveCount(1);

 await page.locator('#packageCancelBtn').click();
 const card=page.locator('#grid article',{hasText:'Fraccions àgils'});await expect(card).toBeVisible();
 await expect(card.locator('.tag.format')).toHaveText('HTML');
 await card.locator('button.card-image-link').click();
 const frame=page.locator('#iframeContainer iframe');
 await expect(frame).toHaveAttribute('src',new RegExp('^'+VIEWER.replace(/\./g,'\\.')+'/\\?url=.*aaaaaaaaaaaaaaaa\\.zip.*&embed=1$'));
 await page.locator('#iframeClose').click();

 await page.locator('#publishPackageBtn').click();await expect(page.locator('#packageMineList li')).toHaveCount(1);
 await page.locator('#packageMineList button',{hasText:'Substituir'}).click();
 await page.locator('#packageReplaceFile').setInputFiles({name:'v2.html',mimeType:'text/html',buffer:Buffer.from('<p>v2</p>')});
 await expect(page.locator('#packageFeedback')).toContainText('substituït');
 expect(api.items[0].download_url).toContain('bbbbbbbbbbbbbbbb');
 page.once('dialog',dialog=>dialog.accept());
 await page.locator('#packageMineList button',{hasText:'Retirar'}).click();
 await expect(page.locator('#packageMineEmpty')).toBeVisible();
 await page.locator('#packageCancelBtn').click();
 await expect(page.locator('#grid article',{hasText:'Fraccions àgils'})).toHaveCount(0);
});

test('una publicació docent és visible i es pot obrir sense sessió',async({page})=>{
 await bank(page);const api=await packagesApi(page);
 const item=packageItem('public-abcdefghij','Activitat pública');api.items.push(item);
 await page.reload();
 const card=page.locator('#grid article',{hasText:'Activitat pública'});await expect(card).toBeVisible();
 await expect(card).toContainText('Publicat per docents');
 await expect(card.locator('.activity-link')).toHaveAttribute('href',item.play_url);
 await card.locator('.card-image-link').click();
 await expect(page.locator('#iframeContainer iframe')).toHaveAttribute('src',item.play_url);
});

test('errors: format, mida i H5P sense biblioteques es mostren traduïts',async({page})=>{
 await bank(page,{teacher:true});const api=await packagesApi(page);
 await page.locator('#publishPackageBtn').click();await page.locator('#packageConfirm').check();
 await page.locator('#packageFile').setInputFiles({name:'apunts.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF')});
 await expect(page.locator('#packageFeedback')).toContainText('Format no admés');
 await page.locator('#packageFile').setInputFiles({name:'gran.zip',mimeType:'application/zip',buffer:Buffer.alloc(20*1024*1024+1)});
 await expect(page.locator('#packageFeedback')).toContainText('20 MB');
 await page.locator('#packageSendBtn').click();expect(api.uploads).toHaveLength(0);
 await page.locator('#packageFile').setInputFiles({name:'sense-biblioteques.h5p',mimeType:'application/zip',buffer:Buffer.from('PK')});
 await page.locator('#packageSendBtn').click();
 await expect(page.locator('#packageFeedback')).toContainText('biblioteques');
});

test('sense sessió de docent el botó no obri el formulari de publicació',async({page})=>{
 await bank(page);await packagesApi(page);
 await page.locator('#publishPackageBtn').click();
 await expect(page.locator('#packageDialog')).not.toBeVisible();
 await expect(page.locator('#publishLoginNotice')).toBeVisible();
});

test('la marca de propietat no substituïx la comprovació del compte docent',async({page})=>{
 await bank(page);const api=await packagesApi(page);
 api.items.push(packageItem('demo','Paquet visible'));
 await page.reload();
 await expect(page.locator('#grid article',{hasText:'Paquet visible'})).toBeVisible();
 await expect(page.locator('#loginBtn')).toHaveAttribute('href','/api/auth/login');
 await expect(page.locator('.owner-edit-btn,.owner-delete-btn')).toHaveCount(0);
});

test('canviar de compte tanca la previsualització i buida els paquets anteriors',async({page})=>{
 const model=await bank(page,{teacher:true});const api=await packagesApi(page);
 api.items.push(packageItem('demo','Paquet anterior'));
 await page.locator('#publishPackageBtn').click();
 await page.locator('#packageMineList button').first().click();
 await expect(page.locator('#iframeDialog')).toBeVisible();
 model.teacher=false;
 await page.evaluate(()=>window.dispatchEvent(new Event('edutictac:sessionchange')));
 await expect(page.locator('#packageDialog')).not.toBeVisible();
 await expect.soft(page.locator('#packageMineList li')).toHaveCount(0);
 await expect(page.locator('#iframeContainer iframe')).toHaveCount(0);
});

test('el visor extern queda limitat al marc i es descarrega amb Escape',async({page})=>{
 await bank(page);const api=await packagesApi(page);
 api.items.push(packageItem('demo','Paquet de prova'));
 await page.reload();
 await page.locator('#grid article',{hasText:'Paquet de prova'}).locator('.card-image-link').click();
 const frame=page.locator('#iframeContainer iframe');
 await expect.soft(frame).toHaveAttribute('sandbox','allow-scripts allow-same-origin allow-downloads allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox');
 await expect.soft(frame).toHaveAttribute('referrerpolicy','no-referrer');
 await page.keyboard.press('Escape');
 await expect(frame).toHaveCount(0);
});

test('els paquets han de vindre d’un visor web separat',async({page})=>{
 await bank(page,{teacher:true});const api=await packagesApi(page);
 for(const play_url of [new URL('/demo',page.url()).href,'/demo','data:text/plain,demo','javascript:void(0)']){
  api.items.push({...packageItem('demo'+api.items.length,play_url),play_url});
 }
 await page.locator('#publishPackageBtn').click();
 await expect(page.locator('#packageMineList li')).toHaveCount(api.items.length);
 await expect(page.locator('#packageMineList li button:first-child:enabled')).toHaveCount(0);
});

test('un paquet pot validar formularis, mostrar avisos i obrir enllaços, però no canviar la pàgina del Banc',async({page,context})=>{
 await bank(page);const api=await packagesApi(page);
 api.items.push(packageItem('demo','Qüestionari'));
 await page.route(`${VIEWER}/**`,route=>route.fulfill({contentType:'text/html; charset=utf-8',body:`<!doctype html><form onsubmit="event.preventDefault();document.title='ok';this.dataset.sent='1'"><button id="send">Envia</button></form>
  <button id="alert" onclick="alert('Molt bé')">Avís</button><a id="link" target="_blank" href="${VIEWER}/ajuda">Ajuda</a>
  <button id="top" onclick="try{top.location='${VIEWER}/fora'}catch{this.dataset.blocked='1'}">Fora</button>`}));
 await context.route(`${VIEWER}/ajuda`,route=>route.fulfill({contentType:'text/html',body:'<p>Ajuda</p>'}));
 await page.reload();
 await page.locator('#grid article',{hasText:'Qüestionari'}).locator('.card-image-link').click();
 const frame=page.frameLocator('#iframeContainer iframe');
 await frame.locator('#send').click();
 await expect.soft(frame.locator('form')).toHaveAttribute('data-sent','1');
 const messages=[];page.on('dialog',dialog=>{messages.push(dialog.message());return dialog.accept();});
 await frame.locator('#alert').click();
 expect.soft(messages).toEqual(['Molt bé']);
 const opened=context.waitForEvent('page',{timeout:3000}).catch(()=>null);
 await frame.locator('#link').click();
 expect.soft(await opened).not.toBeNull();
 await frame.locator('#top').click();
 await expect(frame.locator('#top')).toHaveAttribute('data-blocked','1');
 await expect(page.locator('#iframeDialog')).toBeVisible();
});
