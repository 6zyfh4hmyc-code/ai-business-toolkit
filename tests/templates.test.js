const test=require('node:test');
const assert=require('node:assert/strict');
const {build,templates}=require('../templates.js');
for(const lang of ['ar','fr','en']){
 test(lang+' covers all tasks, formats and tones',()=>{
   const outputs=new Set();
   for(let task=0;task<6;task++){
     assert.equal(templates[lang][task].length,7);
     for(let format=0;format<3;format++){
       for(let tone=0;tone<3;tone++){
         const text=build(lang,task,format,tone,[' لوز ','students','350 DZD']);
         assert.match(text,/لوز[\s\S]*students[\s\S]*350 DZD/);
         assert.doesNotMatch(text,/undefined|\[/);
         outputs.add(text);
       }
     }
   }
   assert.equal(outputs.size,54);
 });
 test(lang+' leaves explicit blanks',()=>{
   assert.equal(build(lang,0,0,0,[' ','','']).match(/\[/g).length,3);
 });
}
