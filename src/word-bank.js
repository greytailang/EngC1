// Sources and topics are presentation metadata; canonical learning IDs stay unchanged.
const bankEpisodeSources=new Map(),bankPatternIndices=new Map();
function bankEpisodeLabel(e){const code=typeof e==='string'?e:e.code||e.source||'',match=code.match(/S0*(\d+)E0*(\d+)/i);return match?`Friends S${Number(match[1])}E${Number(match[2])}`:'Friends';}
for(const course of screenEpisodes)for(const e of course.expressions){const id=screenID(e.id),sources=bankEpisodeSources.get(id)||[];if(!sources.some(s=>s.id===course.id))sources.push({id:course.id,label:bankEpisodeLabel(course),code:course.code});bankEpisodeSources.set(id,sources);}
const bankOriginalTopics=['日常表达','饮食','文化与文学','词汇与发音','旅行生活','语法辨析','社会与工作','关系与情感','健康与身体'];
function bankTopic(e){const t=`${e.en} ${e.zh}`.toLowerCase();const rules=[
['饮食',/食物|餐厅|聚餐|饮食|龙虾|乳汁|牛奶|饥饿|烹饪/],
['健康与身体',/sonogram|pregnan|chickenpox|allergic|itchy|contraction|work out \(exercise\)|健康|过敏|水痘|发痒|超声|怀孕|宫缩|锻炼|皮肤/],
['旅行生活',/laundry|detergent|fabric softener|洗衣|boarding pass|blackout|vestibule|animal control|move out|on your own|登机|停电|门厅|搬出|独居|住处|旅途|机场|动物管理/],
['社会与工作',/responsibility|accountab|audition|agent|fired|promotion|insurance|research|professional|creative|credit|income|budget|afford|bank statement|statement|pay someone back|in charge|overstate|贡献|职责|责任|预算|负担得起|财务|职业|试镜|试演|升职|经纪人|解雇|对账单|借钱|还钱|创作|调解|报复|欺凌|竞争|隐私|知情/],
['关系与情感',/relationship|friendship|partner|intima|commitment|jealous|insecure|vulnerable|forgive|trust|fling|engagement|closure|drift apart|walk out|tell someone off|fawn over|feel guilty|revenge|romantic|apology|compan|亲密|关系|友谊|伴侣|恋爱|分手|疏远|信任|支持|陪伴|内疚|失望|恐惧|情绪|安全感|宽恕|原谅|嫉妒|感情|结婚|葬礼|隐私|自尊|羞辱|安慰/],
['文化与文学',/poker|bluff|gig|low-budget|performance|film|fiction|funeral|电影|演出|表演|扑克|故事|文化|文学|歌曲|角色/]
];for(const [category,re]of rules)if(re.test(t)&&bankOriginalTopics.includes(category))return category;return e.kind==='pattern'?'语法辨析':'日常表达';}
for(const i of historyItems)if(/^Friends\b/i.test(i.category))i.category=bankTopic(i);
function bankLegacyInitialStatus(id){return bankPatternIndices.has(id)?(bankPatternIndices.get(id).some(n=>state.mastered.includes(n))?'known':'unmarked'):null;}
function bankSyncLegacy(id,status){if(!bankPatternIndices.has(id))return;for(const n of bankPatternIndices.get(id)){state.mastered=state.mastered.filter(v=>v!==n);if(status==='known')state.mastered.push(n);}}
function bankSourceSearch(id){return (bankEpisodeSources.get(id)||[]).flatMap(s=>[s.label,`Friends ${s.code}`]).join(' ');}
function bankSearchMatch(i,needle){const code=needle.match(/^(?:friends\s*)?s0*(\d+)e0*(\d+)$/i);if(code)return (bankEpisodeSources.get(i.id)||[]).some(s=>s.label===`Friends S${Number(code[1])}E${Number(code[2])}`);return [i.question,i.en,i.zh,i.note,i.example,i.date,i.source,i.ipa,i.collocations,bankSourceSearch(i.id)].join(' ').toLocaleLowerCase().includes(needle);}
function bankSourceTags(id){const sources=bankEpisodeSources.get(id)||[],tag=s=>`<button class="source-tag" data-bank-episode="${s.id}" title="查看 ${esc(s.label)}">${esc(s.label)}</button>`;return sources.length?`<div class="source-tags">${sources.slice(0,2).map(tag).join('')}${sources.length>2?`<details class="source-more"><summary>另 ${sources.length-2} 集</summary><div>${sources.slice(2).map(tag).join('')}</div></details>`:''}</div>`:'';}
function bankSourceBind(){document.querySelectorAll('[data-bank-episode]').forEach(b=>b.onclick=()=>{screenSelectEpisode(b.dataset.bankEpisode);screenStep=1;go('screen');});}
let phraseSearch='',phraseStatus=['unmarked','new','review','due'];
function publicLibraryIds(){const ids=new Set(publicContentPacks.flatMap(pack=>pack.vocabulary.map(item=>item.id)));const publicEpisodes=new Set(publicContentPacks.flatMap(pack=>pack.episodes.map(episode=>episode.id)));for(const episode of screenEpisodes)if(publicEpisodes.has(episode.id))for(const expression of episode.expressions)ids.add(screenID(expression.id));return ids;}
function libraryItems(){const publicIds=publicLibraryIds(),personalIds=new Set((state.contentPacks||[]).flatMap(pack=>[...pack.vocabulary.map(entry=>entry.id),...pack.episodes.flatMap(episode=>episode.expressions.map(entry=>screenID(entry.id)))]));return historyItems.filter(item=>publicIds.has(item.id)||personalIds.has(item.id));}
function bankPhraseItems(){return sortedLibraryItems(libraryItems().filter(i=>!isWordItem(i)));}
function phraseBankView(embedded=false){const items=bankPhraseItems();return (embedded?'':heading('WORDS & EXPRESSIONS','词组与句型','搜索表达，按学习状态复习。'))+`<div class="scores">${[['表达条目',items.length],['未标记',items.filter(i=>historyEntryStatus(i)==='unmarked').length],['待复习',items.filter(i=>historyEntryStatus(i)==='review').length],['已掌握',items.filter(i=>historyEntryStatus(i)==='known').length]].map(([t,n])=>`<div class="card"><strong class="stat">${n}</strong><div class="muted">${t}</div></div>`).join('')}</div><div class="history-filters phrase-filters"><label>搜索表达<input type="search" id="phrase-search" value="${esc(phraseSearch)}" placeholder="表达、释义、Friends S1E1…"></label>${statusPicker('phrase-status',phraseStatus)}</div><div id="phrase-results">${bankPhraseResults()}</div>`;}
function bankPhraseResults(){const needle=phraseSearch.trim().toLocaleLowerCase(),items=bankPhraseItems().filter(i=>matchesStatuses(i,phraseStatus)&&(!needle||bankSearchMatch(i,needle)));return `<p class="muted" role="status">找到 ${items.length} 项</p><div class="grid">${items.map(i=>historyCard(i,true)).join('')}</div>${items.length?'':'<p class="note">暂无匹配内容。</p>'}`;}
function phraseBankBind(){if(page!=='words'||wordTab!=='phrases')return;historyBindCards();if($('#phrase-search'))$('#phrase-search').oninput=e=>{phraseSearch=e.target.value;$('#phrase-results').innerHTML=bankPhraseResults();historyBindCards();bankSourceBind();bindPatternDrafts();};bindStatusPicker('phrase-status',v=>{phraseStatus=v;$('#phrase-results').innerHTML=bankPhraseResults();historyBindCards();bankSourceBind();bindPatternDrafts()});bindPatternDrafts();}
function bindPatternDrafts(){document.querySelectorAll('[data-pattern-draft]').forEach(t=>t.oninput=()=>{state.drafts[t.dataset.patternDraft]=t.value;save();});}

// A word is shown in the word tab; multiword entries and patterns belong to expressions.
function contentProvenance(item){const personal=(state.contentPacks||[]).some(pack=>pack.vocabulary.some(e=>e.id===item.id)||pack.episodes.some(ep=>ep.expressions.some(e=>e.id===item.id)));return personal?'个人':'公共';}
const statusChoices=[['unmarked','未标记'],['new','新词'],['review','待复习'],['due','今天到期'],['pending','待补充原文'],['known','已掌握']];
function matchesStatuses(item,values){return values.includes('due')&&historyDue(item)||values.includes(historyEntryStatus(item));}
function sortedLibraryItems(items){return items.map((item,index)=>({item,index,time:Date.parse(item.addedAt||'')||0})).sort((a,b)=>b.time-a.time||a.index-b.index).map(x=>x.item)}
function personalVocabularyEntry(id){return (state.contentPacks||[]).some(pack=>pack.vocabulary.some(item=>item.id===id))}
const removedEntries=new Map();
function deletePersonalEntry(id){
 const item=historyItems.find(x=>x.id===id);
 if(!item||!personalVocabularyEntry(id))return;
 const pack=state.contentPacks.find(p=>p.vocabulary.some(x=>x.id===id));
 removedEntries.set(id,{packId:pack.id,entry:pack.vocabulary.find(x=>x.id===id)});
 localStorage.setItem('engc1-material-backup:'+Date.now(),JSON.stringify(state.contentPacks));
 state.contentPacks=state.contentPacks.map(p=>p.id===pack.id?{...p,vocabulary:p.vocabulary.filter(x=>x.id!==id)}:p);
 save();
 const card=document.querySelector(`[data-library-entry="${id}"]`);
 if(card){card.classList.add('entry-removed');card.querySelector('.card-actions').innerHTML=`<span>已移出个人词库</span><button data-restore-entry="${id}">撤回</button>`;card.querySelector('[data-restore-entry]').onclick=()=>restorePersonalEntry(id)}
}
function restorePersonalEntry(id){
 const removed=removedEntries.get(id);
 if(!removed)return;
 state.contentPacks=state.contentPacks.map(p=>p.id===removed.packId?{...p,vocabulary:[...p.vocabulary.filter(x=>x.id!==id),removed.entry]}:p);
 removedEntries.delete(id);save();render();
}
function statusPicker(id,selected){return `<div class="status-filter"><span class="filter-title">学习状态</span><details id="${id}"><summary>${selected.length?selected.filter(v=>v!=='due').map(v=>statusChoices.find(x=>x[0]===v)?.[1]).filter(Boolean).slice(0,2).join('、')+(selected.length>2?` 等 ${selected.length} 项`:''):'选择状态'}<span aria-hidden="true">⌄</span></summary><div class="status-options"><label class="select-all"><input type="checkbox" data-status-all ${selected.length===statusChoices.length?'checked':''}>全选</label>${statusChoices.map(([v,t])=>`<label><input type="checkbox" value="${v}" ${selected.includes(v)?'checked':''}>${t}</label>`).join('')}</div></details></div>`;}
function bindStatusPicker(id,onChange){const root=document.getElementById(id);root?.querySelectorAll('input').forEach(input=>input.onchange=()=>{if(input.hasAttribute('data-status-all'))root.querySelectorAll('input[value]').forEach(box=>box.checked=input.checked);const values=[...root.querySelectorAll('input[value]:checked')].map(x=>x.value);root.querySelector('[data-status-all]').checked=values.length===statusChoices.length;onChange(values);root.querySelector('summary').firstChild.textContent=values.length?values.filter(v=>v!=='due').map(v=>statusChoices.find(x=>x[0]===v)?.[1]).filter(Boolean).slice(0,2).join('、')+(values.length>2?` 等 ${values.length} 项`:''):'选择状态';});}

function isWordItem(item){if(item.kind==='word')return true;const pos=(item.partOfSpeech||item.pos||'').toLowerCase();if(['noun','verb','adjective','adverb','n.','v.','adj.','adv.','名词','动词','形容词','副词'].includes(pos))return true;return /^carbon dioxide(?:\s*(?:[/,;]\s*|\s+)cups?)?$/i.test(item.en.trim())}
const builtInParts={
 noun:'revelation jimmies sprinkles metaphor gravy boat bridesmaid engagement ring sonogram bank statement reward commitment detergent fabric softener agent vestibule blackout funeral pact fling intimacy privacy credit card audition promotion life partner insurance poker animal control orthodontist contraction boarding pass revenge gig closure responsibility lobster chickenpox',
 verb:'quit prefer maintain bluff raise fold pretend afford forgive trust',
 adjective:'upbeat ridiculous complicated inappropriate sensitive responsible superficial gorgeous annoying desperate pathetic embarrassing pregnant perceptive vulnerable needy jealous selfish competitive sarcastic gutsy spontaneous obsessive awkward insecure age-appropriate impressive dull genuine mature realistic supportive itchy low-budget',
 adverb:'whatsoever obviously apparently eventually hypothetically'
};
const builtInPartMap=new Map(Object.entries(builtInParts).flatMap(([part,words])=>words.match(/(?:gravy boat|engagement ring|bank statement|fabric softener|credit card|life partner|animal control|boarding pass|age-appropriate|low-budget|\S+)/g).map(word=>[word,part])));
function partOfSpeech(item){const labels={noun:'名词',verb:'动词',adjective:'形容词',adverb:'副词',pronoun:'代词',preposition:'介词',conjunction:'连词',interjection:'感叹词',n:'名词',v:'动词',adj:'形容词',adv:'副词'};const raw=(item.partOfSpeech||item.pos||'').trim().toLowerCase().replace(/\.$/,'');return labels[raw]||item.partOfSpeech||item.pos||labels[builtInPartMap.get(item.en.toLowerCase())]||(item.kind==='pattern'?'句型':item.kind==='phrase'?'词组':'')}

function displayIpa(item){return item.ipa||screenExpressions.find(e=>screenID(e.id)===item.id&&e.ipa)?.ipa||''}
