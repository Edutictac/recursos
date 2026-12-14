import {test,expect} from '@playwright/test';
import {bank} from './account-fixtures.js';

test('el docent publica un enllaç des de «Publicar un recurs»',async({page})=>{
 const model=await bank(page,{teacher:true});
 await expect(page.locator('#submitActivityBtn')).toHaveCount(0);
 await page.locator('#publishPackageBtn').click();
 await page.locator('#packageKindLink').check();
 await expect(page.locator('#packageFile')).toHaveCount(0);
 await expect(page.locator('#packageDialog')).toContainText('editar o eliminar');
 await page.locator('#packageUrl').fill('https://games.example.test/new');
 await page.locator('#packageConfirm').check();
 await expect(page.locator('#packageTitle')).toHaveAttribute('required','');
 await page.locator('#packageTitle').fill('New activity');await page.locator('#packageDescription').fill('Per a 5é');
 await page.locator('#packageSendBtn').click();
 await expect(page.locator('#packageFeedback')).toContainText("s'ha afegit al catàleg");
 const call=model.calls.find(call=>call.path==='/api/teacher/links');
 expect(call.body).toMatchObject({title:'New activity',url:'https://games.example.test/new',notes:'Per a 5é',area:'General'});
 expect(model.calls.some(call=>call.path==='/api/submissions')).toBeFalsy();
 await page.locator('#packageKindFile').check();await expect(page.locator('#packageFile')).toBeVisible();
});

test('sense sessió el botó es veu i demana iniciar sessió',async({page})=>{
 await bank(page);
 await expect(page.locator('#submitActivityBtn')).toHaveCount(0);
 await page.locator('#publishPackageBtn').click();
 await expect(page.locator('#packageDialog')).not.toBeVisible();
 await expect(page.locator('#publishLoginNotice')).toContainText('has d’iniciar sessió amb el teu compte docent');
 await expect(page.locator('#publishLoginLink')).toHaveAttribute('href','/api/auth/login');
});

test('amb sessió d’alumnat demana entrar amb un compte docent',async({page})=>{
 await bank(page);
 await page.locator('#studentLoginBtn').click();await page.locator('#studentCode').fill('TEST01');await page.locator('#studentPin').fill('1234');
 await page.locator('#studentSendBtn').click();
 await expect(page.locator('#studentLogoutBtn')).toBeVisible();
 await page.locator('#publishPackageBtn').click();
 await expect(page.locator('#publishLoginNotice')).toContainText('sessió d’alumnat');
});

test('un enllaç a una conversa de Gemini no es publica i s’explica per què',async({page})=>{
 await bank(page,{teacher:true});
 let release;const answered=new Promise(resolve=>{release=resolve;});
 await page.route('**/api/teacher/links',async route=>{await answered;return route.fulfill({status:422,json:{detail:'gemini_chat_not_resource'}});});
 await page.locator('#publishPackageBtn').click();
 await page.locator('#packageKindLink').check();
 await page.locator('#packageUrl').fill('https://share.gemini.google/abc123');
 await page.locator('#packageTitle').fill('Insectes');
 await page.locator('#packageConfirm').check();
 await page.locator('#packageSendBtn').click();
 await expect(page.locator('#packageFeedback')).toContainText('Comprovant l’enllaç de Gemini');
 release();
 await expect(page.locator('#packageFeedback')).toContainText('és una conversa de Gemini, no una activitat');
 await expect(page.locator('#packageFeedback')).toHaveClass(/error/);
 await expect(page.locator('#packageUrl')).toHaveValue('https://share.gemini.google/abc123');
});
