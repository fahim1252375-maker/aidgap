'use strict';
const routes = {standard:'2027-01-05',arts:'2026-12-05'};
const priority = '2027-02-15';
function plan(route,lead) {
  if (!Object.hasOwn(routes,route) || !Number.isInteger(lead) || lead<0 || lead>90)
    throw RangeError('Choose a route and 0 to 90 whole days.');
  const due=routes[route];
  const gap=(Date.parse(priority)-Date.parse(due))/86400000;
  const shift=(day,n)=>new Date(Date.parse(day)-86400000*n).toISOString().slice(0,10);
  return {due,gap,late:gap-lead,reminder:shift(priority,lead),review:shift(due,7)};
}
function calendar(route,now=new Date()){
  const {due,review}=plan(route,0);
  const stamp=now.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AidGap//Stanford 2027//EN'];
  for (const [day,title] of [[review,'Review aid intent before submission (suggested)'],[due,'Common App due - indicate aid intent if seeking aid'],[priority,'Financial aid priority filing date']]){
    const date=day.replaceAll('-','');
    lines.push('BEGIN:VEVENT','UID:'+date+'-stanford@aidgap.local','DTSTAMP:'+stamp,
      'DTSTART;VALUE=DATE:'+date,'SUMMARY:Stanford - '+title,'END:VEVENT');
  }
  return [...lines,'END:VCALENDAR',''].join('\r\n');
}
if(typeof module!=='undefined') module.exports={plan,calendar};
