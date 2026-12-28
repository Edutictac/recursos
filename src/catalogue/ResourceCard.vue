<script setup>
import {computed, ref} from 'vue';
import {i18n, getLang, areaLabel, levelLabel} from '/scripts/i18n.js';
import {applicationLabel, gameKey, gameLanguageText, normalizeUrl} from '/scripts/filters.js';
import {DEFAULT_GAME_IMAGE} from '/scripts/state.js';
import {openFlashDialog} from '/scripts/flash.js';
import {openJClicDialog} from '/scripts/jclic.js';
import {webUrl} from '/scripts/web-url.js';
import {openIframeDialog,packageViewerUrl} from '/scripts/external.js';
const props=defineProps({game:Object, context:Object, onAction:Function});
const pending=ref(false), message=ref(''), failed=ref(false), fallback=ref(false);
const editing=ref(false), draft=ref({title:'',notes:'',url:'',area:'',language:''});
const editable=computed(()=>props.context.backendMode==='remote'&&['teacher-link','teacher-package'].includes(props.game.provider)&&Boolean(props.game.external_id)&&((props.context.isTeacher&&props.game.owned===true)||props.context.isAdmin));
const isLink=computed(()=>props.game.provider==='teacher-link');
function startEdit(){
  const lang=Array.isArray(props.game.language)?props.game.language[0]||'':props.game.language||'';
  draft.value={title:props.game.title||'',notes:props.game.notes||'',url:props.game.url||'',area:props.game.area||'',language:lang};
  message.value='';failed.value=false;editing.value=true;
}
async function saveEdit(){
  const fields={...draft.value,title:draft.value.title.trim(),url:draft.value.url.trim()};
  if(!fields.title||(isLink.value&&!safeUrl(fields.url))){failed.value=true;message.value='resource_invalid';return;}
  await action('edit',{resource:{provider:props.game.provider,external_id:props.game.external_id},fields});
  if(!failed.value){editing.value=false;message.value='resource_saved';}
}
function removeResource(){
  if(!window.confirm(i18n('resource_delete_confirm',title.value)))return;
  void action('delete',{resource:{provider:props.game.provider,external_id:props.game.external_id}});
}
const key=computed(()=>gameKey(props.game));
const title=computed(()=>{props.context;const lang=getLang();return ((lang==='va'||lang==='ca')?props.game.title_ca:lang==='en'?props.game.title_en:'')||props.game.title||i18n('no_title');});
const notes=computed(()=>{props.context;const lang=getLang();return ((lang==='va'||lang==='ca')?props.game.notes_ca:lang==='en'?props.game.notes_en:'')||props.game.notes||i18n('no_notes');});
const hasNotes=computed(()=>Boolean(props.game.notes||props.game.notes_ca||props.game.notes_en));
const favorite=computed(()=>props.context.favorites.has(key.value));
const rating=computed(()=>props.context.userRatings.get(key.value)||0);
const summary=computed(()=>props.context.ratingSummary.get(key.value));
const report=computed(()=>props.context.brokenSummary.get(key.value));
const reported=computed(()=>props.context.userReports.has(key.value));
const remote=computed(()=>props.context.backendMode==='remote');
const health=computed(()=>props.context.reportByUrl.get(normalizeUrl(props.game.url)));
const healthText=computed(()=> !health.value ? (props.context.isAdmin?i18n('not_checked'):'') : health.value.ok ? '' : i18n(health.value.severity==='warning'?'link_warn':'link_error',health.value.error||`HTTP ${health.value.httpStatus||'error'}`));
const levels=computed(()=>{props.context;return (props.game.levels||(props.game.level?[props.game.level]:[i18n('no_level')])).map(levelLabel);});
const isPlaceholder=computed(()=>fallback.value||image.value===DEFAULT_GAME_IMAGE);
const image=computed(()=>safeUrl(props.game.image)||DEFAULT_GAME_IMAGE);
const isPackage=computed(()=>props.game.provider==='teacher-package');
const url=computed(()=>isPackage.value?packageViewerUrl(props.game.url):safeUrl(props.game.url));
function safeUrl(raw){return webUrl(raw,window.location.href);}
const activityUrl=computed(()=>{
  if(!url.value)return '';
  if(!props.game.flash)return url.value;
  const player=new URL('/flash.html',window.location.origin);
  player.searchParams.set('url',url.value);
  player.searchParams.set('title',props.game.title||'');
  return player.href;
});
const downloads=computed(()=>{props.context;const lang=getLang()==='va'?'ca':getLang();return (props.game.downloads||[]).map(item=>({name:item.name,url:safeUrl(item.url),label:item.labels?.[lang]||item.labels?.es||item.name})).filter(item=>item.url);});
const embedded=computed(()=>props.game.flash||props.game.provider==='teacher-package'||['jclic','llibres','educrea'].includes(props.game.format));
function open() {
  if(!url.value)return;
  if(isPackage.value)openIframeDialog(url.value,props.game.title,'package');
  else if(props.game.flash)openFlashDialog(url.value,props.game.title);
  else if(props.game.format==='jclic')openJClicDialog(url.value,props.game.title);
  else openIframeDialog(url.value,props.game.title,props.game.format==='llibres'?'book':'educrea');
}
async function action(type,value) {
  if(pending.value||props.context.sessionChanging)return;
  if(['hide','unhide'].includes(type)&&!props.context.isAdmin)return;
  const confirmKey=type==='report'?(props.context.isAdmin?'report_broken_confirm_admin':'report_broken_confirm'):type==='hide'?'admin_hide_confirm':type==='unhide'?'admin_unhide_confirm':null;
  if(confirmKey&&!window.confirm(i18n(confirmKey,title.value)))return;
  pending.value=true;message.value='';failed.value=false;
  try { await props.onAction(type,key.value,value,props.context.epoch);if(type==='report')message.value='report_broken_feedback'; }
  catch(error) { failed.value=true;message.value=error?.detail==='gemini_chat_not_resource'?'link_gemini_chat':'catalogue_action_error'; }
  finally { pending.value=false; }
}
</script>
<template>
  <article class="card" :class="{submission:game._isSubmission,broken:health&&!health.ok}" :aria-busy="pending">
    <button v-if="embedded" type="button" class="card-image-link" :title="i18n(game.flash?'play_ruffle':'open_game')" :aria-label="i18n(game.flash?'play_ruffle':'open_game')" :disabled="!url" @click="open"><img class="card-image" :class="{placeholder:isPlaceholder}" :src="fallback?DEFAULT_GAME_IMAGE:image" :alt="game.title||i18n('no_title')" loading="lazy" decoding="async" @error="fallback=true"></button>
    <a v-else class="card-image-link" :href="url||undefined" target="_blank" rel="noreferrer noopener" :title="i18n('open_game')" :aria-label="i18n('open_game')"><img class="card-image" :class="{placeholder:isPlaceholder}" :src="fallback?DEFAULT_GAME_IMAGE:image" :alt="game.title||i18n('no_title')" loading="lazy" decoding="async" @error="fallback=true"></a>
    <div class="card-actions">
      <a v-if="activityUrl" class="activity-link" :href="activityUrl" target="_blank" rel="noreferrer noopener" :title="i18n('activity_link')" :aria-label="i18n('activity_link')"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 3l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21l1.7-1.7"/></svg></a>
      <button type="button" class="fav-btn" :class="{active:favorite}" :title="i18n(favorite?'favorite_remove':'favorite_add')" :aria-label="i18n(favorite?'favorite_remove':'favorite_add')" :aria-pressed="favorite" :disabled="context.sessionChanging||pending" @click="action('favorite')">❤</button>
      <button v-if="remote" type="button" class="report-btn" :class="{active:reported}" :title="i18n(reported?'report_broken_active':'report_broken')" :aria-label="i18n(reported?'report_broken_active':'report_broken')" :disabled="context.sessionChanging||pending||reported" @click="action('report')">⚠</button>
      <button v-if="remote&&context.isAdmin" type="button" class="admin-hide-btn" :title="i18n('admin_hide_resource')" :aria-label="i18n('admin_hide_resource')" :disabled="context.sessionChanging||pending" @click="action('hide')">×</button>
      <button v-if="remote&&context.isAdmin&&report?.adminReported" type="button" class="admin-unhide-btn" :title="i18n('admin_unhide_resource')" :aria-label="i18n('admin_unhide_resource')" :disabled="context.sessionChanging||pending" @click="action('unhide')">↩</button>
      <button v-if="editable" type="button" class="owner-edit-btn" :title="i18n('resource_edit')" :aria-label="i18n('resource_edit')" :disabled="context.sessionChanging||pending" @click="startEdit">✎</button>
      <button v-if="editable" type="button" class="owner-delete-btn" :title="i18n('resource_delete')" :aria-label="i18n('resource_delete')" :disabled="context.sessionChanging||pending" @click="removeResource">🗑</button>
    </div>
    <h3 class="card-title">{{ title }}</h3>
    <form v-if="editing" class="resource-edit" @submit.prevent="saveEdit">
      <label><span>{{ i18n('submit_field_title') }}</span><input v-model="draft.title" class="resource-edit-title" required maxlength="200"></label>
      <label v-if="isLink"><span>{{ i18n('submit_field_url') }}</span><input v-model="draft.url" class="resource-edit-url" type="url" required maxlength="2048"></label>
      <label><span>{{ i18n('submit_field_notes') }}</span><textarea v-model="draft.notes" class="resource-edit-notes" rows="3" maxlength="2000"></textarea></label>
      <div class="resource-edit-actions"><button type="submit" class="btn-auth" :disabled="pending">{{ i18n('resource_save') }}</button><button type="button" class="btn-auth secondary" :disabled="pending" @click="editing=false">{{ i18n('resource_cancel') }}</button></div>
    </form>
    <div class="meta">
      <span v-if="game._isSubmission" class="tag submission">{{ i18n('submission_badge') }}</span>
      <span v-if="game.provider==='teacher-package'||game.provider==='teacher-link'" class="tag submission">{{ i18n('teacher_publication') }}</span>
      <span class="tag">{{ areaLabel(game.area||'General') }}</span>
      <span class="tag level">{{ levels[0] }}</span><span v-if="levels.length>1" class="tag more" :title="levels.slice(1).join(', ')">+{{ levels.length-1 }}</span>
      <span class="tag lang" :title="gameLanguageText(game)||i18n('catalogue_no_language')">{{ gameLanguageText(game)||i18n('catalogue_no_language') }}</span>
      <span v-if="['jclic','h5p','eduhoot','scorm','llibres','educrea'].includes(game.format)||(game.provider==='teacher-package'&&game.format)" class="tag format">{{ game.format.toUpperCase() }}</span>
      <span v-if="applicationLabel(game)" class="tag application">{{ applicationLabel(game) }}</span>
      <span v-if="game.flash" class="tag flash">Flash</span>
    </div>
    <p v-if="hasNotes" class="note" :title="notes">{{ notes }}</p><p v-if="healthText" class="health">{{ healthText }}</p>
    <ul v-if="downloads.length" class="downloads" :aria-label="i18n('download_formats')"><li v-for="item in downloads" :key="item.name"><a :href="item.url" download :title="i18n('download_format',item.label)" :aria-label="i18n('download_format',item.label)">{{ item.label }}</a></li></ul>
    <p v-if="game._isSubmission&&game._submittedBy" class="note submission-by">{{ i18n('submission_by',game._submittedBy) }}</p>
    <div class="card-foot">
      <div class="rating" role="group" :aria-label="i18n('rating_group_label')">
        <span class="rating-label sr-only">{{ i18n('rating_label') }}</span>
        <div class="stars"><button v-for="value in 5" :key="value" class="star-btn" :class="{active:value<=rating}" type="button" :title="i18n('rating_set',value)" :aria-label="i18n('rating_set',value)" :aria-pressed="value<=rating" :disabled="context.sessionChanging||pending" @click="action('rating',value)">★</button></div>
        <span v-if="remote&&summary?.count" class="rating-summary" :title="i18n('rating_avg',summary.avg.toFixed(1),summary.count)">{{ summary.avg.toFixed(1) }} <small>({{ summary.count }})</small></span>
      </div>
    </div>
    <p v-if="message" class="report-feedback" :role="failed?'alert':'status'">{{ i18n(message) }}</p>
  </article>
</template>
