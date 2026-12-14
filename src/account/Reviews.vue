<script setup>
import {shallowRef,ref,nextTick,onMounted,onBeforeUnmount} from 'vue';
import {i18n,getLang,areaLabel} from '/scripts/i18n.js';
import {state} from '/scripts/state.js';
// Recursos afegits sense sessió: l'administració els publica com a recurs del catàleg o els elimina.
// El bloc només apareix quan n'hi ha de pendents.
const props=defineProps({onChanged:{type:Function,default:null}});
const context=shallowRef({isAdmin:false,backendMode:'local',epoch:-1,language:getLang()});
const items=ref([]),loading=ref(false),error=ref(false),message=ref(''),busy=ref(''),visible=ref(true);
let sequence=0;
function allowed(){return visible.value&&!context.value.sessionChanging&&context.value.isAdmin&&context.value.backendMode==='remote'&&context.value.epoch===state.preferenceEpoch;}
function t(key,...args){context.value.language;return i18n(key,...args);}
async function refresh(){
  if(!allowed()||loading.value)return;
  const token=++sequence,epoch=context.value.epoch;loading.value=true;error.value=false;
  try{
    const response=await fetch('/api/submissions',{credentials:'same-origin',cache:'no-store'});
    if(!response.ok)throw new Error(String(response.status));
    const data=await response.json();
    if(token!==sequence||!allowed()||epoch!==state.preferenceEpoch)return;
    items.value=Array.isArray(data)?data:[];
    await nextTick();
    if(token===sequence&&allowed()&&location.hash==='#reviewsApp')document.querySelector('#reviewsApp')?.scrollIntoView({block:'start'});
  }catch{if(token===sequence&&allowed())error.value=true;}
  finally{if(token===sequence)loading.value=false;}
}
function safeUrl(url){try{const u=new URL(url);return u.protocol==='https:'||u.protocol==='http:'?u.href:'';}catch{return '';}}
function day(value){const d=new Date(value||'');return Number.isNaN(d.getTime())?'':d.toLocaleDateString(getLang()==='en'?'en':getLang()==='es'?'es':'ca');}
async function decide(item,decision){
  if(busy.value)return;
  if(!confirm(t(decision==='approve'?'proposals_confirm_approve':'proposals_confirm_reject',item.title)))return;
  busy.value=item.id;error.value=false;message.value='';
  try{
    const response=await fetch('/api/admin/submissions/'+encodeURIComponent(item.id),{
      method:'POST',credentials:'same-origin',cache:'no-store',
      headers:{'Content-Type':'application/json'},body:JSON.stringify({decision})});
    if(!response.ok&&response.status!==404)throw new Error(String(response.status));
    await refresh();
    message.value=t(decision==='approve'?'proposals_approved':'proposals_rejected');
    if(props.onChanged)await props.onChanged();
  }catch{error.value=true;}
  finally{busy.value='';}
}
function setContext(next){
  const changed=next.epoch!==context.value.epoch||next.isAdmin!==context.value.isAdmin||next.backendMode!==context.value.backendMode||next.sessionChanging!==context.value.sessionChanging;
  context.value={...next,language:getLang()};
  if(changed){++sequence;items.value=[];message.value='';error.value=false;loading.value=false;if(allowed())void refresh();}
}
function hide(){visible.value=false;++sequence;items.value=[];loading.value=false;}
function show(event){if(!event.persisted)return;visible.value=true;if(allowed())void refresh();}
onMounted(()=>{window.addEventListener('pagehide',hide);window.addEventListener('pageshow',show);});
onBeforeUnmount(()=>{hide();window.removeEventListener('pagehide',hide);window.removeEventListener('pageshow',show);});
defineExpose({setContext});
</script>
<template>
  <section v-if="visible&&!context.sessionChanging&&context.isAdmin&&context.backendMode==='remote'&&(items.length||error||message)" id="reviewsPanel" class="sources-panel" :aria-busy="loading">
    <h2>{{t('proposals_title')}}</h2>
    <p v-if="error" role="alert">{{t('proposals_error')}}</p>
    <p v-if="message" role="status">{{message}}</p>
    <div class="sources-list">
      <article v-for="item in items" :key="item.id" class="source-row review-row proposal-row">
        <strong>{{item.title}}</strong>
        <span>{{item.submitted_by||t('proposals_anonymous')}}<template v-if="item.area"> · {{areaLabel(item.area)||item.area}}</template><template v-if="item.language"> · {{item.language}}</template><template v-if="day(item.created_at)"> · {{day(item.created_at)}}</template></span>
        <span v-if="item.notes" class="proposal-notes">{{item.notes}}</span>
        <a v-if="safeUrl(item.url)" class="proposal-url" :href="safeUrl(item.url)" target="_blank" rel="noopener noreferrer">{{item.url}}</a>
        <span v-else class="review-feedback">{{t('proposals_bad_url')}}</span>
        <div class="review-actions">
          <button class="btn-auth" type="button" :disabled="busy===item.id||!safeUrl(item.url)" @click="decide(item,'approve')">{{t('proposals_approve')}}</button>
          <button class="btn-auth secondary" type="button" :disabled="busy===item.id" @click="decide(item,'reject')">{{t('proposals_reject')}}</button>
        </div>
      </article>
    </div>
  </section>
</template>
