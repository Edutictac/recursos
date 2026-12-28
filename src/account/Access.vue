<script setup>
import {ref, shallowRef, nextTick, onMounted, onBeforeUnmount} from 'vue';
import {i18n, getLang} from '/scripts/i18n.js';
import {authMe, studentLogin, studentLogout} from '/scripts/api.js';
import {state} from '/scripts/state.js';
const props=defineProps({onSessionChange:Function,onPublishPackage:Function,onBusy:Function,onIdentity:Function});
const context=shallowRef({backendMode:'local',epoch:-1,language:getLang()});
const identity=ref({}), busy=ref(false), checking=ref(false), feedback=ref(''), error=ref(false);
const dialog=ref(), codeInput=ref(), code=ref(''), pin=ref('');
let sequence=0, active=true;
function t(key,...args){context.value.language;return i18n(key,...args);}
function clear(){code.value='';pin.value='';feedback.value='';error.value=false;
  if(codeInput.value)codeInput.value.value='';
  const input=dialog.value?.querySelector('#studentPin');if(input)input.value='';
}
function close(){dialog.value?.close();clear();}
const loginNeeded=ref(false);
function isTeacher(){return identity.value.logged_in===true&&!identity.value.student_logged_in;}
function publish(){
  if(busy.value||checking.value)return;
  if(isTeacher()){loginNeeded.value=false;props.onPublishPackage?.();return;}
  loginNeeded.value=true;
}
// Les pestanyes compartixen la galeta. Només avisem del canvi, sense enviar la identitat.
const sessions=typeof BroadcastChannel==='function'?new BroadcastChannel('recursos-session'):null;
if(sessions)sessions.onmessage=()=>{if(active)void props.onSessionChange();};
function sessionChanged(){
  sessions?.postMessage('changed');
  return props.onSessionChange();
}
async function recheck(){
  if(!active||busy.value||checking.value||(!identity.value.logged_in&&!identity.value.student_logged_in))return;
  const request=sequence, previous=identity.value;
  const me=await authMe();
  // Sense resposta no sabem si el compte ha canviat: no perdem el que s'està escrivint.
  if(!me.unavailable&&active&&request===sequence&&!busy.value&&['logged_in','student_logged_in','student_code','sub','admin'].some(key=>me[key]!==previous[key])){
    await props.onSessionChange();
  }
}
function loginUrl(){return '/api/auth/login';}
async function identify(){
  const request=++sequence, epoch=context.value.epoch;
  identity.value={};checking.value=true;
  const me=await authMe();
  if(!active||request!==sequence||epoch!==state.preferenceEpoch)return;
  identity.value=me;state.isTeacher=isTeacher();checking.value=false;props.onIdentity();
}
function setContext(next){
  const changed=next.epoch!==context.value.epoch||next.backendMode!==context.value.backendMode;
  context.value={...next,language:getLang()};
  if(changed){close();loginNeeded.value=false;identity.value={};checking.value=false;++sequence;if(active&&next.backendMode==='remote')void identify();}
}
async function open(){if(busy.value)return;clear();dialog.value.showModal();await nextTick();codeInput.value?.focus();}
async function authenticate(){
  if(busy.value||!active||context.value.epoch!==state.preferenceEpoch)return;
  const publicCode=code.value.trim();let submittedPin=pin.value.trim();pin.value='';
  if(!publicCode||!submittedPin){feedback.value='student_login_missing';error.value=true;return;}
  busy.value=true;props.onBusy(true);feedback.value='student_login_loading';error.value=false;
  try{
    const pending=studentLogin({publicCode,pin:submittedPin});submittedPin='';
    await pending;
    if(!active)return;
    close();await sessionChanged();
  }catch{if(active&&dialog.value?.open){feedback.value='student_login_error';error.value=true;}}
  finally{submittedPin='';busy.value=false;props.onBusy(false);}
}
async function logout(){
  if(busy.value||!active||context.value.epoch!==state.preferenceEpoch)return;busy.value=true;props.onBusy(true);feedback.value='';
  try{await studentLogout();if(active)await sessionChanged();}
  catch{if(active){feedback.value='session_error';error.value=true;}}
  finally{busy.value=false;props.onBusy(false);}
}
function hide(){active=false;++sequence;close();identity.value={};checking.value=true;}
async function show(event){if(!event.persisted)return;active=true;await props.onSessionChange();void identify();}
onMounted(()=>{window.addEventListener('focus',recheck);window.addEventListener('pagehide',hide);window.addEventListener('pageshow',show);});
onBeforeUnmount(()=>{hide();sessions?.close();window.removeEventListener('focus',recheck);window.removeEventListener('pagehide',hide);window.removeEventListener('pageshow',show);});
defineExpose({setContext});
</script>
<template>
  <Teleport to="#authMount">
    <div v-if="context.backendMode==='remote'" id="authPanel" class="auth-panel" aria-live="polite">
      <div class="auth-actions">
        <!-- Amb la sessió central, entrar i eixir (docents i alumnat) es fa des del xip de Commons. -->
        <a v-if="!checking && !identity.central" id="loginBtn" class="btn-auth secondary" @click="event=>{if(busy)event.preventDefault();}" :aria-disabled="busy" :href="identity.logged_in?'/api/auth/logout':'/api/auth/login'">{{t(identity.logged_in?'logout_btn':'login_btn')}}</a>
        <button v-if="!identity.central && !identity.student_logged_in" id="studentLoginBtn" class="btn-auth secondary" :disabled="busy||checking" @click="open">{{t('student_login_btn')}}</button>
        <button v-else-if="!identity.central" id="studentLogoutBtn" class="btn-auth secondary" :disabled="busy||checking" @click="logout">{{t('student_logout_btn',identity.student_code||'')}}</button>
        <button id="publishPackageBtn" class="btn-auth" :disabled="busy||checking" :aria-expanded="loginNeeded&&!isTeacher()" @click="publish">{{t('package_btn')}}</button>
      </div>
      <p v-if="loginNeeded&&!isTeacher()&&!checking" id="publishLoginNotice" class="publish-login-notice" role="status">{{t(identity.student_logged_in?'publish_login_student':'publish_login_required')}} <a id="publishLoginLink" :href="loginUrl()">{{t('publish_login_link')}}</a></p>
      <p v-if="feedback==='session_error'" role="alert">{{t(feedback)}}</p>
    </div>
  </Teleport>
  <Teleport to="#prefsMount">
    <p id="personalPrefsNote" class="personal-note" :class="{remote:context.backendMode==='remote'}">{{t(context.backendMode==='remote'?'personal_prefs_note_remote':'personal_prefs_note_local')}}</p>
  </Teleport>
  <dialog ref="dialog" id="studentDialog" class="submit-dialog" aria-labelledby="studentDialogTitle" @close="clear" @cancel="clear" @click="event=>{if(event.target===dialog)close();}">
    <h2 id="studentDialogTitle" class="submit-dialog-title">{{t('student_dialog_title')}}</h2>
    <form id="studentForm" @submit.prevent="authenticate">
      <div class="submit-fields">
        <label><span>{{t('student_code_label')}}</span><input ref="codeInput" id="studentCode" v-model="code" type="text" required autocomplete="off" maxlength="12" :disabled="busy" /></label>
        <label><span>{{t('student_pin_label')}}</span><input id="studentPin" v-model="pin" type="password" required inputmode="numeric" autocomplete="off" :disabled="busy" /></label>
      </div>
      <p v-if="feedback" id="studentFeedback" class="submit-feedback" :class="{error}" :role="error?'alert':'status'">{{t(feedback)}}</p>
      <div class="submit-actions"><button id="studentCancelBtn" type="button" class="btn-auth secondary" @click="close">{{t('submit_cancel')}}</button><button id="studentSendBtn" class="btn-auth" :disabled="busy">{{t('student_send')}}</button></div>
    </form>
  </dialog>
</template>
