const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('dist/feedback.js','utf8');
function start({sound=true,vibration=true,coarse=true}={}){
 const handlers={},buzz=[],tones=[];
 const param=()=>({value:1,setValueAtTime(){},exponentialRampToValueAtTime(){},linearRampToValueAtTime(){},cancelScheduledValues(){}});
 class AudioContext{
  currentTime=1; state='suspended'; destination={};
  resume(){this.state='running';return Promise.resolve();}
  createGain(){return {gain:param(),connect(){},disconnect(){}};}
  createOscillator(){return {frequency:param(),connect(){},disconnect(){},addEventListener(){},start(at){tones.push(at);},stop(){}};}
 }
 const window={AudioContext:sound?AudioContext:undefined,matchMedia:()=>({matches:coarse})};
 vm.runInNewContext(src,{window,navigator:{vibrate:vibration?n=>buzz.push(n):undefined},document:{addEventListener:(k,f)=>handlers[k]=f},performance:{now:()=>1500},setTimeout:f=>f()});
 const target={id:'maceta',closest(){return this;},matches(q){return q.startsWith('select');}};
 const event={isTrusted:true,pointerType:'touch',target};
 return {window,handlers,buzz,tones,event};
}
let t=start();
t.handlers.click(t.event);
assert.deepEqual(t.buzz,[22]);assert.equal(t.tones.length,1);
t.handlers.click({...t.event,isTrusted:false});
assert.equal(t.tones.length,1);assert.equal(t.buzz.length,1);
t.handlers.change({...t.event,type:'change',pointerType:undefined});
assert.equal(t.tones.length,2);assert.equal(t.buzz.length,2);
t.event.target.id='save';t.handlers.click(t.event);
assert.equal(t.tones.length,2);
t.window.EspomeroFeedback.saved();assert.equal(t.tones.length,4);
t.window.EspomeroFeedback.intro();assert.equal(t.tones.length,10);
assert.ok(t.tones.at(-1)>t.tones.at(-2));t.window.EspomeroFeedback.stopIntro();
t=start({coarse:false});t.handlers.click({...t.event,pointerType:'mouse'});
assert.equal(t.buzz.length,0);assert.equal(t.tones.length,1);
t=start({sound:false,vibration:false});assert.doesNotThrow(()=>{t.handlers.click(t.event);t.window.EspomeroFeedback.intro();});
console.log('Espomero: touch, mouse, selections, synthetic event, successful save, intro, unsupported devices OK');
