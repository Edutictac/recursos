import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';

async function worker(offline=false, entries=[]) {
  const listeners={}, stored=[], precached=[];
  const cache={keys:async()=>entries,delete:async request=>entries.splice(entries.indexOf(request),1),addAll:async paths=>precached.push(...paths),match:async()=>new Response('old private preferences'),put:async request=>stored.push(request.url)};
  const caches={open:async()=>cache,match:async()=>offline?new Response('old private preferences'):undefined,keys:async()=>[]};
  class WorkerRequest extends Request {constructor(path,options){super(new URL(path,'http://bank.test/'),options);}}
  const context={self:{location:{origin:'http://bank.test'},addEventListener:(name,fn)=>listeners[name]=fn,skipWaiting:()=>{},clients:{claim:async()=>{}}},caches,URL,Request:WorkerRequest,fetch:async()=>{if(offline)throw new Error('offline');return new Response('{"value":"synthetic"}',{headers:{'Content-Type':'application/json'}});}};
  vm.runInNewContext(await readFile(new URL('../sw.js',import.meta.url),'utf8'),context);
  return {listeners,stored,precached};
}

test('private API responses are not written to the offline cache',async()=>{
  const {listeners,stored}=await worker();
  for(const path of ['/api/preferences','/api/auth/me','/api/submissions','/api/llibres/books','/api/documents/demo/download','/api/teacher/packages','/api/student/login']){
    let response;
    listeners.fetch({request:new Request('http://bank.test'+path),respondWith:p=>response=p});
    assert.equal((await response).status,200);
  }
  assert.deepEqual(stored,[]);
});

test('offline session requests never recover a previous cached identity',async()=>{
  const {listeners}=await worker(true);
  let response;
  listeners.fetch({request:new Request('http://bank.test/api/preferences'),respondWith:p=>response=p});
  await assert.rejects(response,/offline/);
});

test('offline shell includes the compiled UI and its external module dependencies',async()=>{
  const {listeners,precached}=await worker();let done;
  listeners.install({waitUntil:p=>done=p});await done;
  for(const path of ['/scripts/language-preference.js','/assets/ui/catalogue.js','/scripts/state.js','/scripts/filters.js','/scripts/flash.js','/scripts/jclic.js','/scripts/external.js','/scripts/web-url.js'])assert.ok(precached.some(request=>new URL(request.url).pathname===path),path);
});

test('install bypasses a still-fresh HTTP cache of the previous frontend',async()=>{
  const {listeners,precached}=await worker();let done;
  listeners.install({waitUntil:p=>done=p});await done;
  assert.ok(precached.length>0);
  for(const request of precached)assert.equal(request.cache,'reload',request.url);
});

test('player and search parameters stay out of offline shell keys',async()=>{
  const {listeners,stored}=await worker();
  for(const path of ['/?q=demo','/jclic.html?project=demo','/flash.html?title=demo','/index.html?fav=1']){
    let response;
    listeners.fetch({request:new Request('http://bank.test'+path),respondWith:p=>response=p});
    assert.equal((await response).status,200);
  }
  assert.deepEqual(stored.map(value=>new URL(value).search),['','','','']);
});

test('activation removes only older parameterized page entries from the current cache',async()=>{
  const entries=['/?q=demo','/index.html','/api/thumb?id=demo','/jclic.html?project=test'].map(path=>new Request('http://bank.test'+path));
  const {listeners}=await worker(false,entries);
  let done;
  listeners.activate({waitUntil:p=>done=p});
  await done;
  assert.deepEqual(entries.map(request=>request.url),['http://bank.test/index.html','http://bank.test/api/thumb?id=demo']);
});
