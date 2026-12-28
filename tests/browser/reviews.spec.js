import {test,expect} from '@playwright/test';
import {bank} from './account-fixtures.js';

const pending=[{id:'p1',title:'Els insectes',url:'https://games.example.test/insectes',notes:'Per a 3r',area:'Matematicas',language:'va',submitted_by:'DMG',created_at:'2026-12-14T15:36:04+00:00'},
 {id:'p2',title:'Prova',url:'javascript:alert(1)',notes:'',area:'General',language:'',submitted_by:'',created_at:''}];

test('sense recursos pendents no hi ha bloc de revisió ni enllaç',async({page})=>{
 await bank(page,{admin:true,teacher:true});
 await expect(page.locator('#reviewsPanel')).toHaveCount(0);
 await expect(page.locator('#reviewsNavigation')).toBeHidden();
 await expect(page.locator('body')).not.toContainText('EduCrea');
});

test('sense permisos no apareix ni consulta les accions d’administració',async({page})=>{
 let requests=0;
 page.on('request',request=>{if(new URL(request.url()).pathname.startsWith('/api/admin/'))requests++;});
 const model=await bank(page,{teacher:true});
 model.submissions.push(...pending);await page.reload();
 await expect(page.locator('#reviewsNavigation')).toBeHidden();
 await expect(page.locator('#reviewsPanel')).toHaveCount(0);
 expect(requests).toBe(0);
});

test('l’administració publica o elimina els recursos afegits sense sessió',async({page})=>{
 const model=await bank(page,{admin:true,teacher:true});
 model.submissions.push(...pending.map(item=>({...item})));
 const decisions=[];
 await page.route('**/api/admin/submissions/*',route=>{
  const id=decodeURIComponent(new URL(route.request().url()).pathname.split('/').pop());
  decisions.push({id,...route.request().postDataJSON()});
  model.submissions=model.submissions.filter(item=>item.id!==id);
  return route.fulfill({json:{id}});
 });
 await page.goto('/#reviewsApp');await page.reload();
 await expect(page.locator('#reviewsNavigation')).toBeVisible();
 const rows=page.locator('.proposal-row');
 await expect(rows).toHaveCount(2);
 await expect(page.locator('#reviewsPanel h2')).toHaveText('Recursos afegits sense sessió');
 await expect(rows.first()).toContainText('DMG');
 await expect(rows.nth(1).getByRole('button',{name:'Acceptar'})).toBeDisabled();
 page.once('dialog',dialog=>dialog.accept());
 await rows.first().getByRole('button',{name:'Acceptar'}).click();
 await expect(page.locator('#reviewsPanel')).toContainText('Recurs publicat al catàleg.');
 await expect(rows).toHaveCount(1);
 page.once('dialog',dialog=>dialog.dismiss());
 await rows.first().getByRole('button',{name:'Eliminar'}).click();
 await expect(rows).toHaveCount(1);
 page.once('dialog',dialog=>dialog.accept());
 await rows.first().getByRole('button',{name:'Eliminar'}).click();
 await expect(rows).toHaveCount(0);
 await expect(page.locator('#reviewsNavigation')).toBeHidden();
 expect(decisions).toEqual([{id:'p1',decision:'approve'},{id:'p2',decision:'reject'}]);
});

test('les propostes conserven el text literal i rebutgen enllaços amb usuari o dades',async({page})=>{
 const model=await bank(page,{admin:true,teacher:true});
 model.submissions.push(...['https://demo@example.test/','data:text/plain,demo'].map((url,id)=>({
  id:String(id),title:'<b>Títol</b>',notes:'<em>Nota</em>',submitted_by:'<i>Autoria</i>',area:'<u>Àrea</u>',url,
 })));
 await page.reload();
 const rows=page.locator('.proposal-row');
 await expect(rows).toHaveCount(2);
 await expect(rows.first()).toContainText('<i>Autoria</i>');
 await expect(page.locator('.submission-by').first()).toContainText('<i>Autoria</i>');
 await expect(page.locator('.proposal-row,.card.submission').locator('b,i,u,em')).toHaveCount(0);
 await expect(page.locator('.submission .activity-link,.proposal-url')).toHaveCount(0);
 await expect(rows.first().getByRole('button',{name:'Acceptar'})).toBeDisabled();
});
