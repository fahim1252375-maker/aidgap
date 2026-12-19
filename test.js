const test=require('node:test'), assert=require('node:assert/strict');
const {plan,calendar}=require('./planner');
for(const [route,gap,date] of [['arts',72,'20261205'],['standard',41,'20270105']]){
 test(route+' gap and review',()=>{
 const p=plan(route,30);assert.equal(p.gap,gap);assert.equal(p.reminder,'2027-01-16');assert.equal(p.late,gap-30);
 assert.equal(p.review,route==='arts'?'2026-11-28':'2026-12-29');
 });
 test(route+' boundary',()=>{for(const i of [-1,0,1])assert.equal(plan(route,gap+i).late,-i||0)});
 test(route+' calendar',()=>{const s=calendar(route);assert.equal(s.match(/BEGIN:VEVENT/g).length,3);assert.ok(s.includes('DATE:'+date));assert.ok(s.includes('DATE:20270215'));assert.ok(s.endsWith('END:VCALENDAR\r\n'))});
}
test('reject bad input',()=>{for(const n of [-1,1.5,91,NaN])assert.throws(()=>plan('arts',n));assert.throws(()=>plan('other',30))});
