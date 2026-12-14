import {test,expect} from '@playwright/test';
import {bank} from './account-fixtures.js';

const link={id:1,provider:'teacher-link',external_id:'teacher-link:abc123XYZ',title:'El meu enllaç',description:'Abans',
 subject:'Matematicas',language:['va'],play_url:'https://games.example.test/mine',source_url:'https://games.example.test/mine',format:'link',owned:true};
const other={...link,id:2,external_id:'teacher-link:zzz999AAA',title:'Enllaç d’altri',play_url:'https://games.example.test/other',source_url:'https://games.example.test/other',owned:false};

async function withLinks(page,options){
 const calls=[];let items=[{...link,owned:Boolean(options.teacher)},other];
 await bank(page,options);
 await page.route('**/api/resources?**',route=>{
  const provider=new URL(route.request().url()).searchParams.get('provider');
  return route.fulfill({json:provider==='teacher-link'?{items,total:items.length}:{items:[],total:0}});
 });
 await page.route('**/api/teacher/resources/**',route=>{
  const method=route.request().method(),path=new URL(route.request().url()).pathname;
  calls.push({method,path,body:method==='PATCH'?route.request().postDataJSON():null});
  if(method==='DELETE'){items=items.filter(item=>!path.endsWith(item.external_id.split(':')[1]));return route.fulfill({status:204,body:''});}
  const body=route.request().postDataJSON();items=items.map(item=>path.endsWith(item.external_id.split(':')[1])?{...item,title:body.title,description:body.notes,play_url:body.url,source_url:body.url}:item);
  return route.fulfill({json:{ok:true}});
 });
 await page.reload();
 return calls;
}

test('el docent edita i elimina només els seus recursos',async({page})=>{
 const calls=await withLinks(page,{teacher:true});
 const mine=page.locator('#grid article',{hasText:'El meu enllaç'});
 const others=page.locator('#grid article',{hasText:'Enllaç d’altri'});
 await expect(mine).toBeVisible();
 await expect(others.locator('.owner-edit-btn')).toHaveCount(0);
 await mine.locator('.owner-edit-btn').click();
 await mine.locator('.resource-edit-title').fill('Títol nou');
 await mine.locator('.resource-edit-url').fill('javascript:alert(1)');
 await mine.getByRole('button',{name:'Guardar',exact:true}).click();
 await expect(mine).toContainText('enllaç vàlid');
 await mine.locator('.resource-edit-url').fill('https://games.example.test/nou');
 await mine.locator('.resource-edit-notes').fill('Per a 5é');
 await mine.getByRole('button',{name:'Guardar',exact:true}).click();
 const renamed=page.locator('#grid article',{hasText:'Títol nou'});
 await expect(renamed).toContainText('Per a 5é');
 expect(calls[0]).toEqual({method:'PATCH',path:'/api/teacher/resources/teacher-link/abc123XYZ',
  body:{title:'Títol nou',notes:'Per a 5é',url:'https://games.example.test/nou',area:'Matematicas',language:'va'}});
 page.once('dialog',dialog=>dialog.accept());
 await renamed.locator('.owner-delete-btn').click();
 await expect(page.locator('#grid article',{hasText:'Títol nou'})).toHaveCount(0);
 expect(calls[1]).toEqual({method:'DELETE',path:'/api/teacher/resources/teacher-link/abc123XYZ',body:null});
});

test('l’administració pot editar qualsevol recurs afegit per docents',async({page})=>{
 await withLinks(page,{teacher:true,admin:true});
 await expect(page.locator('#grid article',{hasText:'Enllaç d’altri'}).locator('.owner-delete-btn')).toBeVisible();
});

test('sense sessió no hi ha botons d’edició',async({page})=>{
 await withLinks(page,{});
 await expect(page.locator('#grid article',{hasText:'El meu enllaç'})).toBeVisible();
 await expect(page.locator('.owner-edit-btn')).toHaveCount(0);
});
