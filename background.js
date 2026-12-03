// Reconcile background game tabs with active debugger connections.
const origins=['https://pokecatch-online.app','https://pokecatch-online.netlify.app'];
const allowed=url=>{try{return origins.includes(new URL(url).origin)}catch{return false}};
const attached=new Set(), intentional=new Set();
let busy=false, dirty=false;
const modes=['AUTO','ON','OFF'];
const key=id=>`paused:${id}`;
async function getMode(){const {mode}=await chrome.storage.local.get('mode');return modes.includes(mode)?mode:'AUTO';}
async function stop(id){if(!attached.delete(id))return; intentional.add(id);try{await chrome.debugger.sendCommand({tabId:id},'Emulation.setFocusEmulationEnabled',{enabled:false})}catch{}try{await chrome.debugger.detach({tabId:id})}catch{}finally{intentional.delete(id)}}
async function scan(){
 const mode=await getMode();
 const tabs=await chrome.tabs.query({url:origins.map(x=>x+'/*')});
 const windows=await chrome.windows.getAll();
 const activeWindow=windows.find(w=>w.focused)?.id;
 const eligible=new Set(), errors=[], details=[];let ready=0, paused=0;
 for(const tab of tabs){
 const id=tab.id;if(id==null||!allowed(tab.url)|| (tab.pendingUrl&&!allowed(tab.pendingUrl)))continue;
 if(mode==='OFF'||(await chrome.storage.session.get(key(id)))[key(id)]){paused++;continue;}
 const win=windows.find(w=>w.id===tab.windowId);
 if(mode==='AUTO'&&tab.active&&tab.windowId===activeWindow&&win?.state!=='minimized'){ready++;continue;}
 if(tab.status==='loading'){ready++;continue;} eligible.add(id);
 }
 for(const id of [...attached])if(!eligible.has(id))await stop(id);
 for(const id of eligible){try{
 const tab=await chrome.tabs.get(id);if(!allowed(tab.url)||(tab.pendingUrl&&!allowed(tab.pendingUrl)))continue;
 if(!attached.has(id)){await chrome.debugger.attach({tabId:id},'1.3');attached.add(id);}
 await chrome.debugger.sendCommand({tabId:id},'Emulation.setFocusEmulationEnabled',{enabled:true});
 }catch(e){await stop(id);errors.push(String(e.message||e));}}
 const label=errors.length?'ERR':mode==='OFF'?'OFF':attached.size?'ON':mode==='ON'&&ready?'WAIT':mode==='ON'&&paused?'OFF':'AUTO';
 await chrome.action.setBadgeBackgroundColor({color:label==='ON'?'#18794e':label==='ERR'?'#b91c1c':'#64748b'});
 await chrome.action.setBadgeText({text:label});
 await chrome.action.setTitle({title:`PokeCatch | mode: ${mode} | attached: ${attached.size} | foreground/waiting: ${ready} | paused: ${paused}${errors.length?' | '+errors.join('; '):''}`});
}
async function refresh(){dirty=true;if(busy)return;busy=true;try{while(dirty){dirty=false;try{await scan()}catch(e){console.error(e);await chrome.action.setBadgeText({text:'ERR'});await chrome.action.setTitle({title:String(e.message||e)})}}}finally{busy=false}}
function trigger(){void refresh()}
chrome.windows.onFocusChanged.addListener(()=>{trigger();setTimeout(trigger,400)});
chrome.windows.onBoundsChanged.addListener(trigger);
chrome.tabs.onActivated.addListener(trigger);
chrome.tabs.onAttached.addListener(trigger);
chrome.tabs.onUpdated.addListener((id,c,t)=>{if(attached.has(id)||allowed(t.url)||allowed(c.url))trigger()});
chrome.tabs.onRemoved.addListener(id=>{attached.delete(id);void chrome.storage.session.remove(key(id));trigger()});
chrome.debugger.onDetach.addListener(({tabId},reason)=>{if(intentional.has(tabId)||!attached.delete(tabId))return;if(reason==='canceled_by_user'){void chrome.storage.session.set({[key(tabId)]:true}).then(trigger)}else trigger()});
// Serialize clicks so rapid clicks cannot overwrite the selected mode.
let clickQueue=Promise.resolve();
chrome.action.onClicked.addListener(()=>{clickQueue=clickQueue.catch(console.error).then(async()=>{
 const next=modes[(modes.indexOf(await getMode())+1)%modes.length];
 await chrome.storage.local.set({mode:next});
 const session=await chrome.storage.session.get(null);
 await chrome.storage.session.remove(Object.keys(session).filter(k=>k.startsWith('paused:')));
 await refresh();
 }).catch(console.error)});
chrome.alarms.onAlarm.addListener(a=>{if(a.name==='recheck')trigger()});
async function init(){await chrome.alarms.create('recheck',{periodInMinutes:0.5});trigger()}
chrome.runtime.onInstalled.addListener(init);chrome.runtime.onStartup.addListener(init);void init();
