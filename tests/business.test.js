const test=require('node:test');
const assert=require('node:assert/strict');
const {estimate,businessText}=require('../business.js');
test('example includes percentage and fixed fees, expenses and overhead',()=>{
 const result=estimate([1500,200,500,50,20,3000,4000]);
 assert.deepEqual(result,{revenue:300,profit:205,margin:205/3,breakEven:3,target:7.28});
});
test('profit may be negative and price zero',()=>{
 const result=estimate([0,100,0,0,2,50,5000]);
 assert.deepEqual(result,{revenue:0,profit:-2.5,margin:null,breakEven:null,target:2.5});
});
test('impossible target and invalid inputs',()=>{
 assert.equal(estimate([100,50,1500,0,1,0,8500]).target,null);
 assert.equal(estimate([100,0,0,0,1,0,4000]).target,null);
 for(const n of [-1,0,0.2,NaN,100001]) assert.equal(estimate([100,20,100,0,n,0,1000]),null);
});
test('target is the lowest whole cent reaching the margin',()=>{
 for(const fee of [0,500,3333]) for(const units of [1,3,200]) for(const margin of [0,3300,6050]){
   const result=estimate([100,41,fee,12,units,2300,margin]);
   const cents=Math.round(result.target*100);
   const meets=p=>p*units*(10000-fee-margin)>=(53*units+2300)*10000;
   assert.ok(meets(cents)&&!meets(cents-1));
 }
});
test('12 distinct offers in each supported language',()=>{
 for(const lang of ['ar','en','fr']){
   const ideas=businessText[lang].offers.flatMap(row=>row.slice(1,4));
   assert.equal(new Set(ideas).size,12);
 }
});
