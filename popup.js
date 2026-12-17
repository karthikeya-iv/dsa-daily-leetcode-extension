const plan=[
 {title:'Two Sum',topic:'HASH MAPS',url:'https://leetcode.com/problems/two-sum/',why:'Build fluency with lookup tradeoffs and one-pass reasoning.'},
 {title:'Longest Substring Without Repeating Characters',topic:'SLIDING WINDOW',url:'https://leetcode.com/problems/longest-substring-without-repeating-characters/',why:'Practice maintaining a valid window as you scan.'},
 {title:'Search in Rotated Sorted Array',topic:'BINARY SEARCH',url:'https://leetcode.com/problems/search-in-rotated-sorted-array/',why:'Practice choosing a sorted half at each step.'},
 {title:'Daily Temperatures',topic:'MONOTONIC STACK',url:'https://leetcode.com/problems/daily-temperatures/',why:'Recognize when a stack can resolve earlier values.'},
 {title:'Binary Tree Level Order Traversal',topic:'BFS / TREES',url:'https://leetcode.com/problems/binary-tree-level-order-traversal/',why:'Use a queue to process nodes level by level.'},
 {title:'Course Schedule',topic:'GRAPH / TOPOLOGICAL SORT',url:'https://leetcode.com/problems/course-schedule/',why:'Model dependencies and detect cycles.'},
 {title:'Coin Change',topic:'DYNAMIC PROGRAMMING',url:'https://leetcode.com/problems/coin-change/',why:'Build a state from smaller subproblems.'}
];
const today=new Date(), key=today.toISOString().slice(0,10), p=plan[Math.floor((today.getTime()/86400000))%plan.length];
document.querySelector('#problem').textContent=p.title;document.querySelector('#topic').textContent=p.topic;document.querySelector('#why').textContent=p.why;
const el=id=>document.getElementById(id); let data={};
async function load(){data=await chrome.storage.local.get(['settings','completedDates','attempts']);const s=data.settings||{reminderEnabled:true,reminderTime:'18:00',minutes:45};el('enabled').checked=s.reminderEnabled;el('time').value=s.reminderTime;el('minutes').value=String(s.minutes||45);el('estimate').textContent=(s.minutes||45)+' min';const done=data.completedDates||[];el('week').textContent=done.filter(d=>{const dt=new Date(d+'T00:00:00');return (today-dt)/86400000<7&&(today-dt)/86400000>=0}).length+' / 5 days';el('reviews').textContent=(data.attempts||[]).filter(a=>a.reviewAt&&a.reviewAt<=key&&!a.reviewed).length;}
el('open').onclick=()=>chrome.tabs.create({url:p.url});
el('done').onclick=async()=>{const dates=data.completedDates||[];if(!dates.includes(key))dates.push(key);await chrome.storage.local.set({completedDates:dates});el('done').textContent='Done for today ✓';load();};
el('save').onclick=async()=>{const s={...(data.settings||{}),reminderEnabled:el('enabled').checked,reminderTime:el('time').value,minutes:Number(el('minutes').value)};await chrome.storage.local.set({settings:s});chrome.runtime.sendMessage({type:'schedule'});el('save').textContent='Saved ✓';};load();
