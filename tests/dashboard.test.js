const test=require('node:test');
const assert=require('node:assert/strict');
const {scenarios}=require('../dashboard.js');
const inputs=[1500,200,500,50,20,3000,4000];
test('hold quantity constant and recalculate fees for every price',()=>{
 const rows=scenarios(inputs);
 assert.deepEqual(rows.map(r=>r.cents),[1200,1350,1500,1650,1800]);
 assert.deepEqual(rows.map(r=>r.profit),[148,176.5,205,233.5,262]);
 assert.deepEqual(rows[4].costs,[40,28,30]);
 for(const r of rows) assert.equal(r.revenue-r.costs.reduce((a,b)=>a+b),r.profit);
 assert.equal(inputs[0],1500);
});
test('zero and sub-cent differences leave one current scenario',()=>{
 for(const price of [0,1]){
   const rows=scenarios([price,...inputs.slice(1)]);
   assert.equal(rows.length,1);
   assert.equal(rows[0].delta,0);
   assert.ok(rows[0].profit<0);
 }
});
test('stay within calculator limits and handle missing data',()=>{
 assert.equal(scenarios([1e9,...inputs.slice(1)]).length,3);
 assert.deepEqual(scenarios([NaN,...inputs.slice(1)]),[]);
 assert.deepEqual(scenarios([100,0,0,0,0,0,0]),[]);
});
