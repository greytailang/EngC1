(function(){
const modal=document.createElement('dialog');modal.className='materials-dialog';
let section='vocabulary',pending=null;
const personal=()=>state.contentPacks||[];
const episodeKey=e=>[e.show.trim().toLowerCase(),e.season,e.number].join('|');
const wordKey=e=>e.en.trim().toLowerCase().replace(/\s+/g,' ');
function persist(packs){localStorage.setItem('engc1-material-backup:'+Date.now(),JSON.stringify(personal()));state.contentPacks=packs;save();}
function prepare(pack){
  const combined=ContentFormat.combine([...publicContentPacks,...personal()]);
  const known=new Set(combined.episodes.map(episodeKey)),seen=new Set(),fresh=[],skipped=[];
  for(const episode of pack.episodes){const key=episodeKey(episode);if(known.has(key)||seen.has(key))skipped.push(episode);else{seen.add(key);fresh.push(episode);}}
  const words=new Set(combined.vocabulary.map(wordKey)),vocabulary=pack.vocabulary.filter(item=>{const key=wordKey(item);if(words.has(key))return false;words.add(key);return true;});
  const old=personal().find(item=>item.id===pack.id);
  const packs=[...personal().filter(item=>item.id!==pack.id),{...pack,episodes:[...(old?.episodes||[]),...fresh],vocabulary:[...(old?.vocabulary||[]),...vocabulary]}];
  ContentFormat.combine([...publicContentPacks,...packs]);
  if(new TextEncoder().encode(JSON.stringify({...state,contentPacks:packs})).length>480000)throw Error('个人材料总量接近同步上限（约 480 KB）。请缩小文件范围后再上传。');
  return {packs,fresh,skipped,vocabulary};
}
function draw(){
  pending=null;
  const count=personal().reduce((n,p)=>n+(section==='episodes'?p.episodes.length:p.vocabulary.length),0);
  modal.innerHTML=`<form method="dialog"><button class="dialog-close" aria-label="关闭">×</button></form><h2>${section==='episodes'?'导入剧集':'导入个人词库'}</h2>${count?`<p class="muted">已有 ${count} ${section==='episodes'?'集':'项'}个人内容</p>`:''}<div class="actions material-import-actions"><label class="button-file">${section==='episodes'?'上传剧集文件':'上传词汇文件'}<input id="material-file" type="file" accept="application/json,.json" hidden></label><a href="${section==='episodes'?'episode-guide.html':'vocabulary-guide.html'}" target="_blank" rel="noopener noreferrer">生成提示词与格式</a></div><div id="material-result" role="status" aria-live="polite"></div>`;
  const result=modal.querySelector('#material-result');
  modal.querySelector('#material-file').onchange=async event=>{
    const file=event.target.files[0];event.target.value='';pending=null;if(!file)return;
    try{
      if(file.size>450000)throw Error('文件超过 450 KB。请按每批 1–3 集拆分上传。');
      const pack=ContentFormat.validate(JSON.parse(await file.text()));
      if(section==='episodes'&&!pack.episodes.length||section==='vocabulary'&&!pack.vocabulary.length)throw Error('文件内容与当前入口不符，请选择对应的学习材料。');
      if(section==='vocabulary'){
        const old=personal().find(p=>p.id===pack.id),now=new Date().toISOString();
        pack.vocabulary=pack.vocabulary.map(item=>({...item,addedAt:old?.vocabulary.find(x=>x.id===item.id)?.addedAt||item.addedAt||now}));
        const packs=[...personal().filter(p=>p.id!==pack.id),pack];ContentFormat.combine([...publicContentPacks,...packs]);
        if(new TextEncoder().encode(JSON.stringify({...state,contentPacks:packs})).length>480000)throw Error('个人材料总量接近同步上限，请分批整理。');
        persist(packs);location.reload();return;
      }
      pending=prepare(pack);result.replaceChildren();
      const seasons=new Set(pack.episodes.map(e=>e.show+'|'+e.season)).size;
      const summary=document.createElement('p');
      summary.textContent=`检查完成：${seasons} 季、${pack.episodes.length} 集、${pack.episodes.reduce((n,e)=>n+e.expressions.length,0)} 项剧集表达。可新增 ${pending.fresh.length} 集、${pending.fresh.reduce((n,e)=>n+e.expressions.length,0)} 项表达；重复 ${pending.skipped.length} 集跳过。独立词条新增 ${pending.vocabulary.length} 项，重复 ${pack.vocabulary.length-pending.vocabulary.length} 项跳过。`;
      result.append(summary);
      if(pending.skipped.length){const note=document.createElement('p');note.className='muted';note.textContent=`已存在：${pending.skipped.slice(0,8).map(e=>e.show+' '+e.code).join('、')}${pending.skipped.length>8?' 等':''}。已有集数和学习记录不会覆盖。`;result.append(note);}
      if(pending.fresh.length||pending.vocabulary.length){
        const button=document.createElement('button');button.className='primary';button.textContent=`确认导入 ${pending.fresh.length} 集`;
        button.onclick=()=>{try{persist(pending.packs);button.disabled=true;location.reload();}catch(error){result.append(' 保存失败：'+error.message)}};result.append(button);
      }else{const note=document.createElement('p');note.textContent='没有新内容需要导入。';result.append(note);}
    }catch(error){result.textContent=error instanceof SyntaxError?'文件无法读取。请按生成页面的格式重新生成并上传。':error.message;}
  };
}
document.body.append(modal);
function open(type){section=type;draw();modal.showModal();}
document.querySelector('#content-open').onclick=()=>open('vocabulary');
document.addEventListener('click',event=>{const button=event.target.closest('[data-open-material]');if(button)open(button.dataset.openMaterial)});
})();
