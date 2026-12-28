<script setup>
import {ref,reactive,shallowRef,computed,onMounted,onBeforeUnmount,nextTick} from 'vue';
import {i18n,getLang,areaLabel,languageLabel,levelLabel} from '/scripts/i18n.js';
import {uniqueValues,uniqueLanguageValues} from '/scripts/filters.js';
import {submitActivity,listMyPackages,uploadPackage,replacePackageFile,deletePackage,PACKAGE_MAX_BYTES,PACKAGE_EXTENSIONS} from '/scripts/api.js';
import {openIframeDialog,closeIframeDialog,packageViewerUrl} from '/scripts/external.js';
import {state} from '/scripts/state.js';
const props=defineProps({onChanged:Function});
const STAGES=['Infantil','Primaria','Secundaria'];
const LICENSES=['CC BY-SA','CC BY','CC BY-NC-SA','CC BY-NC','CC0'];
const LICENSE_KEYS={'CC BY-SA':'package_license_by_sa','CC BY':'package_license_by','CC BY-NC-SA':'package_license_by_nc_sa','CC BY-NC':'package_license_by_nc','CC0':'package_license_cc0'};
const ERROR_KEYS=new Set(['package_extension_not_allowed','package_not_zip','package_unsafe_zip','package_without_html','package_too_large','package_empty','h5p_without_manifest','h5p_invalid_manifest','h5p_missing_libraries','html_not_utf8','html_invalid','license_not_allowed']);
const context=shallowRef({epoch:-1,backendMode:'local',games:[],language:getLang()});
const dialog=ref(), fileInput=ref(), replaceInput=ref(), busy=ref(false), feedback=ref(''), failed=ref(false);
const mine=ref([]), loadingMine=ref(false), replacing=ref('');
const draft=reactive({title:'',description:'',area:'',stage:'',language:'',license:'CC BY-SA',author:'',confirm:false});
const file=shallowRef(null), kind=ref('file'), linkUrl=ref('');
let generation=0, active=true;
const areas=computed(()=>uniqueValues(context.value.games,'area'));
const languages=computed(()=>uniqueLanguageValues(context.value.games));
const accept=PACKAGE_EXTENSIONS.join(',');
function t(key,...args){context.value.language;return i18n(key,...args);}
function size(bytes){return bytes>=1024*1024?`${(bytes/1024/1024).toFixed(1)} MB`:`${Math.max(1,Math.round(bytes/1024))} KB`;}
function errorKey(error){return ERROR_KEYS.has(error?.code)?error.code:error?.status===401?'package_error_session':'package_error';}
function checkFile(candidate){
  if(!candidate)return 'package_error_no_file';
  const name=candidate.name.toLowerCase();
  if(!PACKAGE_EXTENSIONS.some(ext=>name.endsWith(ext)))return 'package_extension_not_allowed';
  if(candidate.size>PACKAGE_MAX_BYTES)return 'package_too_large';
  if(!candidate.size)return 'package_empty';
  return '';
}
function isGemini(value){try{const u=new URL(value);return u.hostname==='share.gemini.google'||(u.hostname==='gemini.google.com'&&u.pathname.startsWith('/share/'))||(u.hostname==='g.co'&&u.pathname.startsWith('/gemini/share/'));}catch{return false;}}
function validUrl(value){try{const url=new URL(value);return ['http:','https:'].includes(url.protocol)&&!url.username&&!url.password;}catch{return false;}}
function setKind(next){if(busy.value)return;kind.value=next;feedback.value='';failed.value=false;}
function reset(){linkUrl.value='';Object.assign(draft,{title:'',description:'',area:'',stage:'',language:'',license:'CC BY-SA',author:'',confirm:false});file.value=null;if(fileInput.value)fileInput.value.value='';feedback.value='';failed.value=false;}
function close(){
  ++generation;
  if(dialog.value?.open){closeIframeDialog();dialog.value.close();}
  reset();replacing.value='';mine.value=[];loadingMine.value=false;
  if(replaceInput.value)replaceInput.value.value='';
}
function setContext(next){if(next.epoch!==context.value.epoch||next.backendMode!==context.value.backendMode)close();context.value={...next,language:getLang()};}
async function refreshMine(){
  const token=generation;loadingMine.value=true;
  try{const items=await listMyPackages();if(token===generation)mine.value=items;}
  catch{if(token===generation)mine.value=[];}
  finally{if(token===generation)loadingMine.value=false;}
}
async function open(){
  if(!active||context.value.backendMode!=='remote'||context.value.epoch!==state.preferenceEpoch||busy.value)return;
  reset();++generation;dialog.value.showModal();void refreshMine();await nextTick();fileInput.value?.focus();
}
function pick(event){file.value=event.target.files?.[0]||null;const problem=file.value?checkFile(file.value):'';feedback.value=problem;failed.value=Boolean(problem);}
async function changed(){try{await props.onChanged?.();}catch{/* el catálogo se actualizará al recargar */}}
async function submit(){
  if(busy.value||!active)return;
  const link=kind.value==='link';
  const problem=(link?(draft.title.trim()&&validUrl(linkUrl.value.trim())?'':'resource_invalid'):checkFile(file.value))||(draft.confirm?'':'package_error_confirm');
  if(problem){feedback.value=problem;failed.value=true;return;}
  const token=generation;busy.value=true;failed.value=false;feedback.value=link?(isGemini(linkUrl.value.trim())?'link_checking':'link_publishing'):'package_uploading';
  try{
    if(link){
      await submitActivity({title:draft.title.trim(),url:linkUrl.value.trim(),notes:draft.description,area:draft.area||'General',language:draft.language,name:draft.author},true);
      if(token!==generation)return;
      reset();feedback.value='link_published';
      await changed();return;
    }
    await uploadPackage(file.value,{Title:draft.title,Description:draft.description,Subject:draft.area,Stage:draft.stage,Language:draft.language,License:draft.license,Author:draft.author});
    if(token!==generation)return;
    reset();feedback.value='package_published';
    await Promise.all([refreshMine(),changed()]);
  }catch(error){if(token===generation){feedback.value=error?.detail==='gemini_chat_not_resource'?'link_gemini_chat':kind.value==='link'?'link_publish_error':errorKey(error);failed.value=true;}}
  finally{busy.value=false;}
}
function chooseReplacement(id){if(busy.value)return;replacing.value=id;replaceInput.value.value='';replaceInput.value.click();}
async function replace(event){
  const candidate=event.target.files?.[0],id=replacing.value;if(!candidate||!id)return;
  const problem=checkFile(candidate);if(problem){feedback.value=problem;failed.value=true;return;}
  const token=generation;busy.value=true;failed.value=false;feedback.value='package_uploading';
  try{await replacePackageFile(id,candidate);if(token!==generation)return;feedback.value='package_replaced';await Promise.all([refreshMine(),changed()]);}
  catch(error){if(token===generation){feedback.value=errorKey(error);failed.value=true;}}
  finally{busy.value=false;replacing.value='';}
}
async function remove(item){
  if(busy.value||!window.confirm(t('package_delete_confirm',item.title)))return;
  const token=generation;busy.value=true;failed.value=false;feedback.value='';
  try{await deletePackage(item.package_id);if(token!==generation)return;feedback.value='package_deleted';await Promise.all([refreshMine(),changed()]);}
  catch(error){if(token===generation){feedback.value=errorKey(error);failed.value=true;}}
  finally{busy.value=false;}
}
function preview(item){openIframeDialog(item.play_url,item.title,'package');}
function hide(){active=false;close();}
function show(){active=true;}
onMounted(()=>{window.addEventListener('pagehide',hide);window.addEventListener('pageshow',show);});
onBeforeUnmount(()=>{hide();window.removeEventListener('pagehide',hide);window.removeEventListener('pageshow',show);});
defineExpose({setContext,open});
</script>
<template>
  <dialog ref="dialog" id="packageDialog" class="submit-dialog package-dialog" aria-labelledby="packageDialogTitle" @cancel="event=>{if(event.target===dialog)close();}" @click="event=>{if(event.target===dialog)close();}">
    <h2 id="packageDialogTitle" class="submit-dialog-title">{{t('package_dialog_title')}}</h2>
    <div class="package-kind" role="radiogroup" :aria-label="t('package_kind_label')">
      <label><input id="packageKindFile" type="radio" name="packageKind" value="file" :checked="kind==='file'" :disabled="busy" @change="setKind('file')" /><span>{{t('package_kind_file')}}</span></label>
      <label><input id="packageKindLink" type="radio" name="packageKind" value="link" :checked="kind==='link'" :disabled="busy" @change="setKind('link')" /><span>{{t('package_kind_link')}}</span></label>
    </div>
    <p class="package-intro">{{t(kind==='link'?'link_publish_intro':'package_intro')}}</p>
    <form id="packageForm" @submit.prevent="submit">
      <fieldset class="submit-fields" :disabled="busy">
        <label v-if="kind==='link'"><span>{{t('submit_field_url')}}</span><input id="packageUrl" v-model="linkUrl" type="url" inputmode="url" placeholder="https://" maxlength="2048" required /></label>
        <label v-else><span>{{t('package_field_file')}}</span><input ref="fileInput" id="packageFile" type="file" :accept="accept" required @change="pick" /><small>{{t('package_field_file_help')}}</small></label>
        <details v-if="kind==='file'" id="packageGuide" class="package-guide">
          <summary>{{t('package_guide_title')}}</summary>
          <dl>
            <template v-for="kind in ['html','zip','scorm','elpx','h5p']" :key="kind"><dt>{{t('package_guide_'+kind+'_name')}}</dt><dd>{{t('package_guide_'+kind)}}</dd></template>
          </dl>
          <p class="package-guide-subtitle">{{t('package_guide_tips_title')}}</p>
          <ul><li v-for="tip in ['index','paths','case','browser','external','limits']" :key="tip">{{t('package_guide_tip_'+tip)}}</li></ul>
        </details>
        <label><span>{{t('package_field_title')}}</span><input id="packageTitle" v-model="draft.title" maxlength="200" :required="kind==='link'" /><small v-if="kind==='file'">{{t('package_field_title_help')}}</small></label>
        <label><span>{{t('package_field_description')}}</span><textarea id="packageDescription" v-model="draft.description" rows="3" maxlength="2000"></textarea></label>
        <label><span>{{t('area_label')}}</span><select id="packageArea" v-model="draft.area"><option value="">—</option><option v-for="area in areas" :key="area" :value="area">{{areaLabel(area)}}</option></select></label>
        <label v-if="kind==='file'"><span>{{t('level_label')}}</span><select id="packageStage" v-model="draft.stage"><option value="">—</option><option v-for="stage in STAGES" :key="stage" :value="stage">{{levelLabel(stage)}}</option></select></label>
        <label><span>{{t('language_label')}}</span><select id="packageLanguage" v-model="draft.language"><option value="">—</option><option v-for="language in languages" :key="language" :value="language">{{languageLabel(language)}}</option></select></label>
        <fieldset v-if="kind==='file'" class="package-licenses"><legend>{{t('package_field_license')}}</legend>
          <label v-for="license in LICENSES" :key="license" class="package-license"><input type="radio" name="packageLicense" :value="license" v-model="draft.license" /><span><strong>{{license}}</strong> — {{t(LICENSE_KEYS[license])}}</span></label>
        </fieldset>
        <label><span>{{t('package_field_author')}}</span><input id="packageAuthor" v-model="draft.author" maxlength="120" /><small>{{t('package_field_author_help')}}</small></label>
        <label class="package-confirm"><input id="packageConfirm" type="checkbox" v-model="draft.confirm" /><span>{{t('package_confirm')}}</span></label>
      </fieldset>
      <p v-if="feedback" id="packageFeedback" class="submit-feedback" :class="{error:failed,ok:!failed&&!['package_uploading','link_publishing','link_checking'].includes(feedback)}" :role="failed?'alert':'status'">{{t(feedback)}}</p>
      <div class="submit-actions"><button id="packageCancelBtn" type="button" class="btn-auth secondary" @click="close">{{t('dialog_close')}}</button><button id="packageSendBtn" class="btn-auth" :disabled="busy">{{t('package_send')}}</button></div>
    </form>
    <section class="package-mine" aria-labelledby="packageMineTitle">
      <h3 id="packageMineTitle">{{t('package_mine_title')}}</h3>
      <p v-if="loadingMine&&!mine.length">{{t('catalogue_loading')}}</p>
      <p v-else-if="!mine.length" id="packageMineEmpty">{{t('package_mine_empty')}}</p>
      <ul v-else id="packageMineList">
        <li v-for="item in mine" :key="item.package_id">
          <span class="package-mine-title">{{item.title}}</span>
          <span class="tag format">{{(item.format||'').toUpperCase()}}</span>
          <span class="package-mine-size">{{size(item.metadata_json?.size||0)}}</span>
          <span class="package-mine-actions">
            <button type="button" class="btn-auth secondary" :disabled="busy||!packageViewerUrl(item.play_url)" @click="preview(item)">{{t('package_open')}}</button>
            <button type="button" class="btn-auth secondary" :disabled="busy" @click="chooseReplacement(item.package_id)">{{t('package_replace')}}</button>
            <button type="button" class="btn-auth secondary" :disabled="busy" @click="remove(item)">{{t('package_delete')}}</button>
          </span>
        </li>
      </ul>
      <input ref="replaceInput" id="packageReplaceFile" type="file" :accept="accept" hidden @change="replace" />
    </section>
  </dialog>
</template>
