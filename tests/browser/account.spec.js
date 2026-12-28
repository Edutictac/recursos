import {test,expect} from '@playwright/test';
import {bank} from './account-fixtures.js';
async function credentials(page){await page.locator('#studentLoginBtn').click();await page.locator('#studentCode').fill('TEST01');await page.locator('#studentPin').fill('1234');}

test('alumnat entra amb codi i PIN i recupera preferències; eixir les neteja',async({page})=>{
 const model=await bank(page);await credentials(page);await page.locator('#studentSendBtn').click();
 await expect(page.locator('#studentDialog')).not.toBeVisible();await expect(page.locator('#studentLogoutBtn')).toContainText('TEST01');
 await expect(page.locator('.fav-btn')).toHaveAttribute('aria-pressed','true');
 expect(model.calls[0]).toEqual({path:'/api/student/login',body:{public_code:'TEST01',pin:'1234'}});
 await page.locator('#studentLogoutBtn').click();await expect(page.locator('#studentLoginBtn')).toBeEnabled();
 await expect(page.locator('.fav-btn')).toHaveAttribute('aria-pressed','false');
 await page.locator('#studentLoginBtn').click();await expect(page.locator('#studentPin')).toHaveValue('');
 expect(await page.evaluate(()=>Object.values(localStorage).join(' '))).not.toContain('1234');
});

test('PIN net en enviar; petició única, error traduït i reintent',async({page})=>{
 await bank(page);let release,started;const waiting=new Promise(resolve=>started=resolve);let calls=0;
 await page.route('**/api/student/login',async route=>{calls++;started();await new Promise(resolve=>release=resolve);await route.fulfill({status:401,json:{detail:'private error'}});});
 await credentials(page);await page.locator('#studentSendBtn').click();await waiting;
 await expect(page.locator('#studentPin')).toHaveValue('');await expect(page.locator('#studentSendBtn')).toBeDisabled();
 await page.locator('#studentForm').evaluate(form=>form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));
 release();await expect(page.locator('#studentFeedback')).toContainText("No s'ha pogut validar");expect(calls).toBe(1);
 await expect(page.locator('#studentSendBtn')).toBeEnabled();
 await page.unroute('**/api/student/login');await page.locator('#studentPin').fill('1234');await page.locator('#studentSendBtn').click();
 await expect(page.locator('#studentLogoutBtn')).toBeVisible();
});

test('cancel·lar, Escape i pagehide esborren credencials',async({page})=>{
 await bank(page);await credentials(page);await page.locator('#studentCancelBtn').click();
 await page.locator('#studentLoginBtn').click();await expect(page.locator('#studentCode')).toHaveValue('');await expect(page.locator('#studentPin')).toHaveValue('');
 await page.locator('#studentPin').fill('1234');await page.keyboard.press('Escape');
 await page.locator('#studentLoginBtn').click();await expect(page.locator('#studentPin')).toHaveValue('');
 await page.locator('#studentPin').fill('1234');await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pagehide')));
 await expect(page.locator('#studentDialog')).not.toBeVisible();await expect(page.locator('#studentPin')).toHaveValue('');
 await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));await expect(page.locator('#studentLoginBtn')).toBeEnabled();
});

test('accés docent conserva OIDC i canvi d’idioma conserva el formulari',async({page})=>{
 await bank(page,{teacher:true});await expect(page.locator('#loginBtn')).toHaveAttribute('href','/api/auth/logout');
 await credentials(page);await page.locator('#studentCancelBtn').click();
 await page.locator('[data-lang=en]').click();await expect(page.locator('#loginBtn')).toHaveText('Log out');
 await page.locator('#studentLoginBtn').click();await page.locator('#studentCode').fill('TEST01');await page.locator('#studentCancelBtn').click();
 await expect(page.locator('#loginBtn')).toHaveAttribute('href','/api/auth/logout');
});

test('mode sense API conserva catàleg i preferències locals sense controls privats',async({page})=>{
 await bank(page,{remote:false});await expect(page.locator('#authPanel')).toHaveCount(0);
 await expect(page.locator('#personalPrefsNote')).toContainText('navegador');await page.locator('.fav-btn').click();await expect(page.locator('.fav-btn')).toHaveAttribute('aria-pressed','true');
});

test('identitat pendent anterior no restaura una sessió docent nova',async({page})=>{
 const model=await bank(page,{teacher:true});let release,started;const waiting=new Promise(resolve=>started=resolve);
 await page.route('**/api/auth/me',async route=>{started();await new Promise(resolve=>release=resolve);await route.fulfill({json:{logged_in:true,student_logged_in:false}});});
 await page.evaluate(async()=>{await (await import('/scripts/api.js')).initPreferenceBackend();document.querySelector('[data-lang=en]').click();});await waiting;
 await page.unroute('**/api/auth/me');model.teacher=false;
 await page.evaluate(async()=>{await (await import('/scripts/api.js')).initPreferenceBackend();document.querySelector('[data-lang=es]').click();});
 await expect(page.locator('#loginBtn')).toHaveAttribute('href','/api/auth/login');release();
 await expect(page.locator('#loginBtn')).toHaveAttribute('href','/api/auth/login');
});

test('canvi de sessió pendent bloqueja preferències fins i tot si tanquem el diàleg',async({page})=>{
 const model=await bank(page);let release,started;const waiting=new Promise(resolve=>started=resolve);
 await page.route('**/api/student/login',async route=>{started();await new Promise(resolve=>release=resolve);model.student=true;await route.fulfill({json:{ok:true}});});
 await credentials(page);await page.locator('#studentSendBtn').click();await waiting;await page.locator('#studentCancelBtn').click();
 await expect(page.locator('.fav-btn')).toBeDisabled();await page.locator('.fav-btn').evaluate(button=>button.click());
 expect(model.calls).toHaveLength(0);
 release();await expect(page.locator('#studentLogoutBtn')).toBeEnabled();await expect(page.locator('.fav-btn')).toBeEnabled();
});

test('eixir en una pestanya neteja el codi i els favorits en les altres',async({page,context})=>{
 const model=await bank(page);
 await credentials(page);await page.locator('#studentSendBtn').click();
 await expect(page.locator('#studentLogoutBtn')).toBeEnabled();
 const other=await context.newPage();
 const second=await bank(other);
 second.student=true;await other.reload();
 await expect(other.locator('#studentLogoutBtn')).toContainText('TEST01');
 await expect(other.locator('.fav-btn')).toHaveAttribute('aria-pressed','true');
 second.student=false;
 await page.locator('#studentLogoutBtn').click();
 await expect(page.locator('#studentLoginBtn')).toBeEnabled();
 expect(model.student).toBe(false);
 await expect(other.locator('#studentLoginBtn')).toBeEnabled();
 await expect(other.locator('.fav-btn')).toHaveAttribute('aria-pressed','false');
});

test('en recuperar el focus es comprova si el compte docent encara està actiu',async({page})=>{
 const model=await bank(page,{teacher:true});
 await page.locator('#publishPackageBtn').click();
 await expect(page.locator('#packageDialog')).toBeVisible();
 model.teacher=false;
 await page.evaluate(()=>window.dispatchEvent(new Event('focus')));
 await expect(page.locator('#packageDialog')).not.toBeVisible();
 await expect(page.locator('#loginBtn')).toHaveAttribute('href','/api/auth/login');
});

test('una fallada de xarxa en recuperar el focus no tanca la sessió ni esborra el formulari',async({page})=>{
 await bank(page,{teacher:true});
 await page.locator('#publishPackageBtn').click();
 await page.locator('#packageTitle').fill('Esborrany');
 let failed=0;
 await page.route('**/api/auth/me',route=>{failed++;return route.abort();});
 await page.evaluate(()=>window.dispatchEvent(new Event('focus')));
 await expect.poll(()=>failed).toBe(1);
 await page.waitForTimeout(300);
 await expect(page.locator('#packageDialog')).toBeVisible();
 await expect(page.locator('#packageTitle')).toHaveValue('Esborrany');
 expect(failed).toBe(1);
});
