const test=require('node:test');
const assert=require('node:assert/strict');
const {weekDates,makeCSV,plannerText}=require('../planner.js');
test('dates cross years and leap days',()=>{
 assert.equal(weekDates('2026-12-27')[6],'2027-01-02');
 assert.equal(weekDates('2028-02-28')[1],'2028-02-29');
 assert.equal(weekDates('2027-02-28')[1],'2027-03-01');
 assert.equal(new Set(weekDates('2026-03-08')).size,7);
});
test('reject missing, malformed and impossible dates',()=>{
 for(const date of ['','2026-02-29','2026-13-01','9999-12-26','bad']) assert.deepEqual(weekDates(date),[]);
});
test('seven distinct ideas per language',()=>{
 for(const lang of ['en','ar','fr']) assert.equal(new Set(plannerText[lang].ideas).size,7);
});
test('spreadsheet-safe UTF-8 CSV with quotes, commas and newlines',()=>{
 assert.equal(makeCSV([['لوز','a,"b"\nc']]),'\uFEFF"لوز","a,""b""\nc"');
 for(const value of ['=2+2',' @hello','\t-1','+1']) assert.equal(makeCSV([[value]]),'\uFEFF"\''+value+'"');
});
