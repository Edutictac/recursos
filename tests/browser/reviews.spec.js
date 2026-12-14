import {test,expect} from '@playwright/test';
import {bank} from './account-fixtures.js';

test('l’enllaç directe mostra les revisions abans del catàleg i dins de la pantalla',async({page})=>{
 await bank(page,{admin:true,teacher:true});
 await page.route('**/api/admin/educrea/reviews?**',async route=>{
  await new Promise(resolve=>setTimeout(resolve,150));
  await route.fulfill({json:{items:[{id:'review-test',title:'Sopa de prova',author:'Aula',license:'CC BY 4.0',template:'sopa_letras',revision:1,status:'pending'}]}});
 });
 await page.goto('/?review-test=1#reviewsApp');
 await expect(page.locator('#reviewsPanel')).toContainText('Sopa de prova');
 await expect(page.locator('#reviewsPanel')).toBeInViewport();
 await expect(page.locator('#reviewsNavigation')).toBeVisible();
 expect(await page.evaluate(()=>Boolean(document.querySelector('#reviewsApp').compareDocumentPosition(document.querySelector('#catalogueApp'))&Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
 await page.locator('#reviewsNavigation a').click();
 await expect(page.locator('#reviewsPanel')).toBeInViewport();
});

test('la navegació de revisions no apareix ni consulta propostes sense permisos',async({page})=>{
 let requests=0;
 page.on('request',request=>{if(new URL(request.url()).pathname.startsWith('/api/admin/educrea/reviews'))requests++;});
 await bank(page,{teacher:true});
 await expect(page.locator('#reviewsNavigation')).toBeHidden();
 await expect(page.locator('#reviewsPanel')).toHaveCount(0);
 expect(requests).toBe(0);
});

test('la pestanya Propostes accepta i rebutja propostes del professorat',async({page})=>{
 const model=await bank(page,{admin:true,teacher:true});
 model.submissions.push({id:'p1',title:'Els insectes',url:'https://games.example.test/insectes',notes:'Per a 3r',area:'Matematicas',language:'va',submitted_by:'DMG',created_at:'2026-12-14T15:36:04+00:00'},
  {id:'p2',title:'Prova',url:'javascript:alert(1)',notes:'',area:'General',language:'',submitted_by:'',created_at:''});
 const decisions=[];
 await page.route('**/api/admin/submissions/*',route=>{
  const id=decodeURIComponent(new URL(route.request().url()).pathname.split('/').pop());
  decisions.push({id,...route.request().postDataJSON()});
  model.submissions=model.submissions.filter(item=>item.id!==id);
  return route.fulfill({json:{id}});
 });
 await page.goto('/#reviewsApp');
 await page.locator('#reviewsTabProposals').click();
 const rows=page.locator('.proposal-row');
 await expect(rows).toHaveCount(2);
 await expect(rows.first()).toContainText('Els insectes');
 await expect(rows.first()).toContainText('DMG');
 await expect(rows.nth(1).getByRole('button',{name:'Acceptar'})).toBeDisabled();
 await expect(rows.nth(1).locator('a.proposal-url')).toHaveCount(0);
 page.once('dialog',dialog=>dialog.accept());
 await rows.first().getByRole('button',{name:'Acceptar'}).click();
 await expect(page.locator('#reviewsPanel')).toContainText('Proposta publicada al catàleg.');
 await expect(rows).toHaveCount(1);
 page.once('dialog',dialog=>dialog.dismiss());
 await rows.first().getByRole('button',{name:'Rebutjar'}).click();
 await expect(rows).toHaveCount(1);
 page.once('dialog',dialog=>dialog.accept());
 await rows.first().getByRole('button',{name:'Rebutjar'}).click();
 await expect(page.locator('#reviewsPanel')).toContainText('No hi ha propostes pendents.');
 expect(decisions).toEqual([{id:'p1',decision:'approve'},{id:'p2',decision:'reject'}]);
});
