import assert from 'node:assert/strict';
import {Context} from '@deepseek-ai/cordis';
import Timer from '@deepseek-ai/cordis-plugin-timer';
import WebServer from '@deepseek-ai/dsh-host-webserver';
import * as plugin from '../lib/index.js';
import {mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';import {join} from 'node:path';
const home=mkdtempSync(join(tmpdir(),'mydsh-schedule-package-'));
const previous=process.env.DSH_HOME;process.env.DSH_HOME=home;
const contexts=[];
const pause=()=>new Promise(resolve=>setTimeout(resolve,5));
async function open(){
 const ctx=new Context();contexts.push(ctx);ctx.plugin(Timer);ctx.plugin(WebServer,{host:'127.0.0.1',port:0});ctx.plugin(plugin,{allowShell:false});
 const deadline=Date.now()+2000;
 while(Date.now()<deadline){
  const gateway=ctx.get('scheduleTasks');
  if(gateway&&ctx.get('webServer')?.port){try{readFileSync(join(home,'storages/schedule_tasks.json'));return {ctx,g:gateway}}catch{}}
  await pause();
 }
 throw Error('Packaged plugin entry did not initialize');
}
try {
 let {ctx,g}=await open();
 const api=async(path,data)=>{const response=await fetch('http://127.0.0.1:'+ctx.get('webServer').port+'/api/schedule-tasks/'+path,{method:data?'POST':'GET',headers:{'content-type':'application/json','connection':'close'},...(data?{body:JSON.stringify(data)}:{})});assert.equal(response.status,200);return response.json()};
 const created=await api('create',{name:'isolated acceptance',cron:'0 0 1 1 *',action:{kind:'notify',message:'isolated OK'}});
 assert.equal(created.ok,true);const id=created.value.id;
 assert.equal((await api('toggle',{id,enabled:false})).ok,true);
 assert.equal((await api('run-now',{id})).ok,true);
 await ctx.fiber.dispose();
 ({ctx,g}=await open());const restored=(await g.list()).value;
 assert.equal(restored.length,1);assert.equal(restored[0].enabled,false);assert.equal(restored[0].lastResult.detail,'isolated OK');
 assert.equal((await api('delete',{id})).ok,true);assert.equal((await api('list')).value.length,0);
 const path=join(home,'storages/schedule_tasks.json');
 for(const raw of ['{broken', '{"wrong":"schema"}']){
  writeFileSync(path,raw);assert.throws(()=>g.loadStore());assert.equal(readFileSync(path,'utf8'),raw);
 }
 console.log('Packaged entry + real HTTP lifecycle: create, disable, run, persist, reload, delete; corrupt files preserved');
} finally {
 for(const ctx of contexts)await ctx.fiber.dispose();
 rmSync(home,{recursive:true,force:true});
 if(previous===undefined)delete process.env.DSH_HOME;else process.env.DSH_HOME=previous;
}
