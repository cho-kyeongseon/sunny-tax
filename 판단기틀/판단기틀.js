/* 판단기 틀 — 메뉴 이동, 예시 불러오기, 목록에 저장, 새로 작성, 파일 열기, 저장 목록. 원본: 홈페이지/판단기틀/판단기틀.js
   Shell({key,file,noun,nameId,main,get,set,blank,ex,head,side,gates,cols,sum,keep,onview,draft,note})
   화면은 <div id="v-메뉴이름">, 메뉴는 .side a[href="#메뉴이름"], 저장 목록은 <div id="v-list"> */
function Shell(o){
  const $=i=>document.getElementById(i),E=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
  const LK='sh-list-'+o.key,DK='sh-draft-'+o.key,noun=o.noun||'계산',views=[...document.querySelectorAll('.side a[href^="#"]')].map(a=>a.getAttribute('href').slice(1));
  let recs=[],id=null,isEx=false,view=o.main,undo=null;
  const read=()=>{try{const a=JSON.parse(localStorage.getItem(LK));return Array.isArray(a)?a:[]}catch{return[]}};
  const write=a=>{localStorage.setItem(LK,JSON.stringify(a));recs=a};
  recs=read();
  const day=t=>{const d=new Date(t);return`${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.`};
  const say=(t,btns=[])=>{for(const e of[$('sh-hm'),...document.querySelectorAll('.sh-msg')])if(e)e.textContent=t;for(const[n,f]of btns){const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=f;$('sh-hm').append(b)}};
  const save=(name,data,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name.replace(/[^\p{L}\p{N} ._-]/gu,'');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);say(a.download+' 저장을 요청했습니다.')};
  const name=()=>($(o.nameId)?.value||'').trim();

  /* 상단 단추 */
  const pre=$('sh-pre');if(pre){pre.insertAdjacentHTML('beforeend',(o.ex||[]).map((e,i)=>`<option value="${i}">${E(e[0])}</option>`).join(''));pre.onchange=()=>{const v=pre.value;pre.value='';if(v==='')return;load(o.ex[v][1],null,true);say('');go(o.main)}}
  function load(s,rid,ex){id=rid||null;isEx=!!ex;o.set(structuredClone(s));refresh()}
  $('sh-new').onclick=()=>{undo=[o.get(),id,isEx];load(o.blank());say('새 양식입니다.',[['이전 입력 되돌리기',()=>{load(...undo);say('되돌렸습니다.')}]]);go(o.main);$(o.nameId)?.focus()};
  const file=$('sh-file');$('sh-load').onclick=()=>file.click();
  file.onchange=async()=>{const f=file.files[0];file.value='';if(!f)return;
    try{const j=JSON.parse(await f.text());if(j.app!==o.key)throw 0;
      if(Array.isArray(j.list)){let n=0;const a=read();for(const r of j.list){if(!r||typeof r.id!=='string'||!r.s||!Array.isArray(r.c))continue;const k=a.findIndex(x=>x.id===r.id);if(k>=0&&a[k].at>=r.at)continue;if(k>=0)a[k]=r;else a.push(r);n++}write(a);go('list');refresh();say(`백업에서 ${n}건을 불러왔습니다. 이미 있는 것은 더 최근 것을 남겼습니다.`);return}
      if(!j.state)throw 0;load(j.state);go(o.main);say(f.name+' 파일을 불러왔습니다.')}
    catch{say('이 도구에서 저장한 입력 파일이 아닙니다.')}};
  const put=rid=>{const r={id:rid,at:Date.now(),n:name(),c:o.sum().map(String),s:o.get()};try{write([...read().filter(x=>x.id!==rid),r]);id=rid;isEx=false;refresh();say(`목록에 저장했습니다: ${r.n}`)}catch{say('목록에 저장하지 못했습니다. 입력 파일로 저장해 두고 다시 시도하세요.')}};
  const rid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
  $('sh-keep').onclick=()=>{const no=o.canSave?.();if(no){say(no);return}
    if(!name()){say(`${o.nameLabel||'이름'}을(를) 넣어야 목록에 저장할 수 있습니다.`.replace('을(를)',jo(o.nameLabel||'이름')));go(o.main);$(o.nameId)?.focus();return}
    if(id&&recs.some(x=>x.id===id))return put(id);const same=recs.find(x=>x.n===name());if(!same)return put(rid());
    say('같은 이름이 이미 목록에 있습니다.',[['덮어쓰기',()=>put(same.id)],['따로 저장',()=>put(rid())]])};
  const jo=w=>(w.charCodeAt(w.length-1)-44032)%28?'을':'를';

  /* 결과 보관 */
  document.querySelectorAll('[data-keep]').forEach(b=>{b.innerHTML='<h2>결과 보관</h2><p class="s" style="margin:4px 0 12px">입력 파일(.json)은 나중에 ‘파일 열기’로 다시 불러옵니다.</p><div class="btns"></div><p class="s sh-msg" role="status"></p>';
    const add=(t,f,p)=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.onclick=f;if(p)x.className='p';b.querySelector('.btns').append(x)};
    (o.keep||[]).forEach(([t,f],i)=>add(t,f,!i));add('입력 파일 저장',saveIn,!(o.keep||[]).length);add('인쇄',()=>print())});
  function saveIn(){save(`${o.file}_입력_${name()||'이름없음'}.json`,JSON.stringify({app:o.key,state:o.get()},null,1),'application/json')}

  /* 저장 목록 */
  const cols=[o.nameLabel||'이름',...o.cols,'저장일',''];
  if($('v-list')){$('v-list').innerHTML=`<h2>저장한 ${E(noun)} 목록</h2><p class="s">이 브라우저에 저장됩니다. 브라우저 기록을 지우면 함께 사라지니 ‘전체 백업 저장’으로 보관하세요.${o.note?' '+E(o.note):''}</p>
  <div class="lf"><input type="search" id="sh-lq" placeholder="${E(o.nameLabel||'이름')} 찾기" aria-label="목록에서 찾기"><select id="sh-lo" aria-label="정렬"><option value="at">최근 저장순</option><option value="n">이름순</option></select></div>
  <table class="stack" id="sh-lt"><thead><tr>${cols.map(c=>`<th>${E(c)}</th>`).join('')}</tr></thead><tbody></tbody></table>
  <div class="btns" style="margin-top:18px"><button type="button" id="sh-csv">목록 엑셀용(.csv) 저장</button><button type="button" id="sh-bk">전체 백업 저장</button><button type="button" id="sh-rs">백업 불러오기</button></div>`;
    $('sh-lq').oninput=$('sh-lo').oninput=list;$('sh-rs').onclick=()=>file.click();
    $('sh-bk').onclick=()=>recs.length?save(`${o.file}_목록_백업.json`,JSON.stringify({app:o.key,list:recs},null,1),'application/json'):say('저장한 것이 없습니다.');
    $('sh-csv').onclick=()=>{const q=v=>{v=String(v??'');if(/^[=+\-@]/.test(v)&&!/^-?[\d,.]+원?$/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'};save(`${o.file}_목록.csv`,'\ufeff'+[cols.slice(0,-1),...rows().map(r=>[r.n,...r.c,day(r.at)])].map(r=>r.map(q).join(',')).join('\r\n'),'text/csv')};
    $('sh-lt').onclick=e=>{const d=e.target.dataset,r=recs.find(x=>x.id===(d.op||d.rm));if(!r)return;
      if(d.op){load(r.s,r.id);go(o.main);say(`열었습니다: ${r.n}`);return}
      if(!d.ok){e.target.dataset.ok=1;e.target.textContent='한 번 더 눌러 삭제';e.target.classList.add('N');return}
      write(read().filter(x=>x.id!==r.id));if(id===r.id)id=null;refresh();list();say(`삭제했습니다: ${r.n}`,[['되돌리기',()=>{write([...read(),r]);refresh();list();say('되돌렸습니다.')}]])}}
  function rows(){const q=$('sh-lq').value.trim().toLowerCase();return recs.filter(r=>!q||r.n.toLowerCase().includes(q)).sort((a,b)=>$('sh-lo').value==='n'?a.n.localeCompare(b.n,'ko'):b.at-a.at)}
  function list(){const R=rows();$('sh-lt').tBodies[0].innerHTML=R.map(r=>`<tr>${[`<b>${E(r.n)}</b>`,...r.c.map(E),day(r.at),`<div class="btns"><button type="button" data-op="${E(r.id)}">열기</button><button type="button" data-rm="${E(r.id)}">삭제</button></div>`].map((c,i)=>`<td data-l="${E(cols[i])}">${c}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${cols.length}">${recs.length?'찾는 이름이 없습니다.':'아직 저장한 것이 없습니다. 위의 ‘목록에 저장’을 누르면 여기에 모입니다.'}</td></tr>`}

  /* 메뉴 이동과 상단 표시 */
  function show(){const k=location.hash.slice(1);view=views.includes(k)?k:o.main;for(const v of views){const e=$('v-'+v);if(e)e.hidden=v!==view;const a=document.querySelector(`.side a[href="#${v}"]`);v===view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')}
    if(view==='list')list();o.onview?.(view);refresh()}
  function go(v){if(location.hash.slice(1)!==v)location.hash=v;show()}
  addEventListener('hashchange',()=>{show();scrollTo(0,0)});
  document.querySelector('.side').addEventListener('click',e=>{if(e.target.closest('a'))say('')});
  function refresh(){const[a,b]=view==='list'?[`저장한 ${noun} ${recs.length}건`,recs.length?'열어서 이어서 고치거나 엑셀용 파일로 저장할 수 있습니다.':'위의 ‘목록에 저장’을 누르면 여기에 모입니다.']:o.head(view);
    $('sh-vd').textContent=a;$('sh-vs').textContent=b;const s={list:`${recs.length}건`,...o.side?.()};for(const k in s){const e=$('s-'+k);if(e)e.textContent=s[k]??''}
    const g=$('sh-gates'),L=o.gates?.(view);if(g){g.hidden=!L;if(L)g.querySelector('ol').innerHTML=L.map(([n,t,c])=>`<li class="${c||''}">${E(n)}<b>${E(t)}</b></li>`).join('')}
    const x=$('sh-ex');if(x){x.textContent=isEx?'예시 데이터입니다. 값을 고치거나 ‘새로 작성’으로 시작하세요.':'';x.hidden=!isEx}
    if(o.draft!==false)try{localStorage.setItem(DK,JSON.stringify({id,isEx,s:o.get()}))}catch{}}
  let tm;const later=()=>{clearTimeout(tm);tm=setTimeout(refresh,0)};
  const app=$('app');for(const t of['input','change','click','submit'])app.addEventListener(t,e=>{if(t==='input'&&e.target.id===o.nameId)isEx=false;if(view!=='list')later()});

  let d=null;if(o.draft!==false)try{d=JSON.parse(localStorage.getItem(DK))}catch{}
  try{if(d?.s){o.set(d.s);id=d.id;isEx=!!d.isEx}else throw 0}catch{if(o.ex?.length&&o.draft!==false){o.set(structuredClone(o.ex[0][1]));isEx=true}else if(o.draft!==false)o.set(o.blank())}
  show();
  return{say,refresh,go,save,saveIn,name};
}
