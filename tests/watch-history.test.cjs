const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const source=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
const auditSource=source.slice(source.indexOf('function loadAudit()'),source.indexOf('function formatWatchTime('));
function deferred(){let resolve;const promise=new Promise(done=>{resolve=done;});return {promise,resolve};}
function setup({pending=[],local=[],migrated=true,upload,read}={}){
  const storage=new Map();
  storage.set('audit',JSON.stringify(local));storage.set('pending',JSON.stringify(pending));
  if(migrated)storage.set('migrated','true');
  const cloud=new Map();const calls=[];let status='';let uploadCalls=0;
  const api={from(table){assert.equal(table,'watch_history');return {
    upsert(rows){calls.push(rows);return {async select(){uploadCalls++;if(upload)return upload(rows,uploadCalls,cloud);rows.forEach(row=>cloud.set(row.id,row));return {data:rows.map(row=>({id:row.id})),error:null};}};},
    select(){const query={order(){return query;},async range(start,end){if(read)return read(start,end,cloud);return {data:[...cloud.values()].slice(start,end+1),error:null};}};return query;}
  };}};
  const context=vm.createContext({supabaseClient:api,localStorage:{getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value)},AUDIT_STORAGE_KEY:'audit',AUDIT_PENDING_KEY:'pending',AUDIT_MIGRATED_KEY:'migrated',setAuditStatus:message=>{status=message;},renderAudit(){},console,crypto:require('node:crypto')});
  vm.runInContext('let watchAudit=JSON.parse(localStorage.getItem("audit"));\n'+auditSource,context);
  return {run:code=>vm.runInContext(code,context),storage,calls,cloud,status:()=>status};
}
const event=id=>({id,showId:'show-1',title:'Test show',category:'china',watchedAt:'2027-01-01T05:00:00.000Z'});

test('local-only history is uploaded on migration without a login',async()=>{
  const state=setup({local:[event('legacy')],migrated:false});
  await state.run('syncAudit()');
  assert.equal(state.cloud.get('legacy').user_id,null);
  assert.equal(state.run('loadPendingAudit().length'),0);
  assert.match(state.status(),/已同步所有设备/);
});

test('events queued during an in-flight upload are retained and uploaded exactly once',async()=>{
  const gate=deferred();const entered=deferred();
  const state=setup({pending:[event('first')],upload:async(rows,count,cloud)=>{if(count===1){entered.resolve();await gate.promise;}rows.forEach(row=>cloud.set(row.id,row));return {data:rows.map(row=>({id:row.id})),error:null};}});
  const syncing=state.run('syncAudit()');await entered.promise;
  state.run(`queueAuditEvent(${JSON.stringify(event('second'))});syncAudit()`);
  gate.resolve();await syncing;
  assert.deepEqual(state.calls.flat().map(row=>row.id),['first','second']);
  assert.equal(state.run('loadPendingAudit().length'),0);
  assert.equal(state.run('watchAudit.length'),2);
});

test('upload failure preserves local queue but still fetches other devices history',async()=>{
  let failing=true;
  const state=setup({pending:[event('local')],upload:async(rows,count,cloud)=>{if(failing)return {error:{code:'42501',message:'row-level security'}};rows.forEach(row=>cloud.set(row.id,row));return {data:rows.map(row=>({id:row.id})),error:null};}});
  state.cloud.set('remote',{id:'remote',show_id:'show-2',title:'Remote show',category:'china',watched_at:'2027-01-01T05:00:00.000Z'});
  await assert.rejects(state.run('syncAudit()'));
  assert.equal(state.run('loadPendingAudit().length'),1);
  assert.equal(state.run('watchAudit.length'),2);
  assert.match(state.status(),/云端权限/);
  failing=false;await state.run('syncAudit()');
  assert.equal(state.run('loadPendingAudit().length'),0);
  assert.match(state.status(),/已同步所有设备/);
});

test('only server-acknowledged IDs are removed from the queue',async()=>{
  const state=setup({pending:[event('confirmed'),event('unconfirmed')],upload:async()=>({data:[{id:'confirmed'}],error:null})});
  await assert.rejects(state.run('syncAudit()'));
  assert.equal(state.run('loadPendingAudit()[0].id'),'unconfirmed');
  assert.equal(state.run('loadPendingAudit().length'),1);
});

test('shared history is paginated beyond Supabase default 1000-row limit',async()=>{
  const state=setup();
  for(let index=0;index<1001;index++)state.cloud.set(String(index),{id:String(index),show_id:'show-1',title:'Test show',category:'china',watched_at:'2027-01-01T05:00:00.000Z'});
  await state.run('syncAudit()');
  assert.equal(state.run('watchAudit.length'),1001);
});
