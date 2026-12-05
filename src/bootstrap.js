window.progressStorageKey='engc1-progress:'+ (localStorage.getItem('engc1-account')||'guest');
(async()=>{
 async function latest(){const url='https://greytailang.github.io/EngC1/content.json';const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(6000)});if(!r.ok)throw Error('data unavailable');return r.json()}
 let packs=bundledPacks;window.contentOrigin='随站备用内容';
 try{const data=await latest();if(data.schemaVersion!==1||!Array.isArray(data.packs)||data.packs.length>500)throw Error('bundle');const fetched=data.packs.map(ContentFormat.validate);ContentFormat.combine(fetched);if(!Array.isArray(data.drills)||data.drills.length<12||!data.drills.every(d=>typeof d.q==='string'&&typeof d.ex==='string'&&Array.isArray(d.opts)&&d.opts.every(x=>typeof x==='string')&&Number.isInteger(d.a)&&d.a>=0&&d.a<d.opts.length&&Array.isArray(d.pair)&&d.pair.length===2&&d.pair.every(x=>typeof x==='string')))throw Error('drills');packs=fetched;drills=data.drills;window.contentOrigin='GitHub 最新内容';}catch{}
 window.publicContentPacks=packs;
 let personal=[];try{personal=JSON.parse(localStorage.getItem(window.progressStorageKey)||'{}').contentPacks||[];personal=personal.map(ContentFormat.validate);ContentFormat.combine([...packs,...personal]);}catch{personal=[];}
 const content=ContentFormat.combine([...packs,...personal]);
 // Keep the complete source pack and saved records. Show standalone words only
 // when their use is advanced enough for this B2→C1 course.
 const advancedWords=new Set(['whatsoever','revelation','perceptive','vestibule','gutsy','closure','bluff','orthodontist']);
 const suitable=e=>e.kind!=='word'||e.level==='C1'||e.level==='C2'||advancedWords.has(e.en.toLowerCase().trim());
 historyItems=content.vocabulary;
 screenEpisodes=content.episodes.map(episode=>({...episode,expressions:episode.expressions.filter(suitable)}));
 screenExpressions=screenEpisodes.flatMap(e=>e.expressions);
 for(const name of ['history','listening','netflix-links','screen','precision','word-bank','learning-engine','course-ui','ui','episode-picker','app','materials'])await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=name+'.js';s.onload=resolve;s.onerror=reject;document.body.append(s)});
 const s=document.createElement('script');s.type='module';s.src='account.mjs';document.body.append(s);
})().catch(()=>{document.getElementById('app').textContent='内容加载失败，请刷新重试。'});
