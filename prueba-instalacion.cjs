'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('dist/index.html','utf8');
const manifest=JSON.parse(fs.readFileSync('dist/manifest.webmanifest','utf8'));
const root='https://example.com/espomero/dist/';
assert.match(html,/rel="manifest" href="\.\/manifest\.webmanifest"/);
assert.equal(new URL(manifest.start_url,root).href,root);
assert.equal(new URL(manifest.scope,root).href,root);
assert.equal(manifest.display,'standalone');
assert.equal(manifest.short_name,'TagoSeed');
assert.equal(manifest.id,'./');
assert.match(html,/<title>TagoSeed/);
assert.match(html,/<div class="brand-tools">.*data-install-status aria-label="Instalar TagoSeed"/s);
for (const icon of manifest.icons){
 const resource=fs.readFileSync('dist/'+icon.src.replace(/^\.\//,''));
 assert.equal(resource.subarray(1,4).toString(),'PNG');
 assert.equal(resource.readUInt32BE(16),Number(icon.sizes.split('x')[0]));
 assert.equal(resource.readUInt32BE(20),Number(icon.sizes.split('x')[1]));
}
(async()=>{
 const events={},stored=[],deleted=[];
 const self={registration:{scope:root},addEventListener:(k,v)=>events[k]=v,skipWaiting:()=>{},clients:{claim:()=>{}}};
 const archives={match:async()=>new Response('offline'),addAll:async requests=>stored.push(...requests.map(x=>x.url))};
 const caches={open:async()=>archives,keys:async()=>['espomero-shell:'+root+':v0','mambrincidex-shell:v0','espomero-shell:https://example.com/other/:v0'],delete:async k=>deleted.push(k)};
 const fail=async()=>{throw Error('offline')};
 vm.runInNewContext(fs.readFileSync('dist/espomero-sw.js','utf8'),{self,caches,URL,Request,Response,fetch:fail});
 const wait=(name)=>new Promise((resolve,reject)=>events[name]({waitUntil:p=>p.then(resolve,reject)}));
 await wait('install');await wait('activate');
 assert(stored.every(url=>url.startsWith(root)));assert(stored.includes(root+'instalar.js?v=2'));
 assert.deepEqual(deleted,['espomero-shell:'+root+':v0']);
 const make=(url,mode='cors',method='GET',headers={})=>{let promise;events.fetch({request:{url,mode,method,headers:new Headers(headers)},respondWith:value=>{promise=value;}});return promise;};
 assert.equal(await (await make(root+'?v=3','navigate')).text(),'offline');
 assert.equal(await (await make(root+'modelo.js?v=cierretrat1')).text(),'offline');
 assert.equal(make(root+'modelo.js?v=otro'),undefined);
 assert.equal(make(root+'modelo.js?v=cierretrat1','cors','GET',{Authorization:'test'}),undefined);
 assert.equal(make(root+'app.js?v=cierretrat1','cors','POST'),undefined);
 assert.equal(make(root+'rest/v1/datos'),undefined);
 assert.equal(make('https://api.example.com/datos'),undefined);

 const pageEvents={},buttonEvents={},media={matches:false,addEventListener(){}};
 const button={hidden:null,addEventListener:(k,f)=>buttonEvents[k]=f};
 const dialog={open:false,showModal(){this.open=true;},close(){this.open=false;}};
 let registration,promptCount=0,prevented=false;
 const w={matchMedia:()=>media,addEventListener:(k,f)=>pageEvents[k]=f};
 const navigator={serviceWorker:{async register(path,options){registration=[path,options.scope];}}};
 vm.runInNewContext(fs.readFileSync('dist/instalar.js','utf8'),{
  window:w,navigator,document:{querySelectorAll:()=>[button],getElementById:()=>dialog}
 });
 assert.deepEqual(registration,['./espomero-sw.js','./']);
 await buttonEvents.click();assert(dialog.open);dialog.close();
 pageEvents.beforeinstallprompt({preventDefault(){prevented=true;},async prompt(){promptCount++;},userChoice:Promise.resolve({outcome:'accepted'})});
 await buttonEvents.click();assert(prevented);assert.equal(promptCount,1);assert.equal(button.hidden,true);
 console.log('Instalación, iconos, caché, aislamiento de APIs y ayuda manual: OK');
})().catch(e=>{console.error(e);process.exitCode=1;});
