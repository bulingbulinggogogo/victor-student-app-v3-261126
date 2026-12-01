(() => {
  'use strict';
  const pack = structuredClone(window.EXAM_PACK);
  const query = new URLSearchParams(location.search);
  const mode = query.get('mode') === 'ab' ? 'ab' : 'single';
  const session = query.get('session');
  const hostSource = query.get('source') === 'host';
  const parentOrigin = location.protocol === 'file:' ? '*' : location.origin;
  let initialized = false;
  let initializationError = '';
  let boundaryFrame = 0;
  const paperIds = mode === 'ab' ? ['A', 'B'] : ['single'];
  const firstPaper = paperIds[0];
  const preflight = [
    {kind:'trialGuide', ...pack.preflight.trialGuide},
    {kind:'trialReady', type:'wait'},
    {kind:'trialSample', ...pack.preflight.trialSample},
    {kind:'notice', ...(mode === 'ab' ? pack.preflight.noticeAB : pack.preflight.noticeSingle)},
    {kind:'noticeCountdown', type:'timer', seconds:5}
  ];
  if (mode === 'ab') preflight.push({kind:'cover', ...pack.preflight.coverA});
  const stages = [];
  const answers = Object.fromEntries(paperIds.map(id => [id, {}]));
  function buildStages() {
    stages.push(...preflight.map(s => ({...s,paperId:firstPaper,preflight:true})), ...paperIds.flatMap(id => {
      const paperStages = pack.papers[id].phases.map(item => ({...item,paperId:id}));
      if (id === 'A') paperStages.push({...pack.bridge,kind:'bridge',paperId:'A',page:0});
      return paperStages;
    }));
  }
  const sealedPapers = new Set();
  const elapsedMs = Object.fromEntries(paperIds.map(id => [id, 0]));
  const audio = document.querySelector('#exam-audio');
  const main = document.querySelector('.exam-main');
  const sidebar = document.querySelector('.sidebar');
  const nav = document.querySelector('.exam-nav');
  const simulateButton = document.querySelector('[data-action="simulate"]');
  const volumeDialog = document.querySelector('#volume-dialog');
  const noticeSkip = document.querySelector('[data-action="notice-skip"]');
  const exitDialog = document.querySelector('#exit-dialog');
  const errorBox = document.querySelector('.audio-error');
  const menu = document.querySelector('.speed-dropdown');
  const checkActions = document.querySelector('.check-actions');
  const label = document.querySelector('.footer-label');
  const wave = document.querySelector('.wave');
  const count = document.querySelector('.count');
  const reviewEnabled = window !== window.parent && query.get('review') === '1';
  const state = {index:-1, item:null, page:0, speed:1, volume:.75, paused:false, closed:false, token:0,
    heldPosition:0, deadline:0, startedAt:null, stageStarted:0, menu:false};
  let timer = 0;
  let previousContentKey = '';
  const esc = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paper = () => pack.papers[state.item.paperId];
  const ending = () => ['end','ending'].includes(state.item?.kind);
  const checking = () => ['check','checkIntro','end','ending'].includes(state.item.kind);
  const duration = () => state.item.type === 'wait' ? 0 : state.item.type === 'timer' ? state.item.seconds : (state.item.end-state.item.start)*(state.item.sourceRate||1);
  const rate = () => state.item.sourceRate || 1;
  function position() {
    if (state.item.type==='wait') return 0;
    if (state.paused) return state.heldPosition;
    if (state.item.type === 'timer') return Math.min(duration(),Math.max(0,duration()-(state.deadline-performance.now())/1000));
    if (audio.readyState === 0) return state.heldPosition;
    return Math.min(duration(),Math.max(0,(audio.currentTime-state.item.start)*rate()));
  }
  function visibleNumbers() {
    if (!state.item || state.item.preflight || ['bridge','cover','intro'].includes(state.item.kind)) return [];
    return paper().groups[state.page] || [];
  }
  const firstNote = '听下面 5 段录音。每段录音后有一个小题，从题中所给的 A、B、C 三个选项中选出最佳选项。听完每段录音后，你都有 10 秒钟的时间来回答有关小题和阅读下一小题。每段录音播放两遍。';
  const secondNote = '听下面 5 段录音。每段录音后有几个小题，从题中所给的 A、B、C 三个选项中选出最佳选项。听每段录音前，你将有时间阅读各个小题，每小题 5 秒钟。听完后，各小题将给出 5 秒钟的作答时间。每段录音播放两遍。';
  function question(number) {
    const q = paper().questions[number-1];
    const isPlaying = !checking() && state.page === 0 && number === state.item.material;
    const choices = q.options.map((option,i) => {
      const letter = 'ABC'[i], chosen = answers[paper().id][number] === letter;
      return `<button type="button" role="radio" aria-checked="${chosen}" ${sealedPapers.has(paper().id)||ending()?'disabled':''} data-question="${number}" data-choice="${letter}" class="choice ${chosen?'chosen selected':''}"><span class="radio" aria-hidden="true">${chosen?'✓':''}</span><span>${letter}. ${esc(option)}</span></button>`;
    }).join('');
    return `<article class="question ${isPlaying?'playing':''}" id="q-${number}"><p class="q-title">${number}. ${esc(q.stem)}</p><div role="radiogroup" aria-label="第${number}题选项">${choices}</div></article>`;
  }
  function navGroup(section,numbers) {
    return `<p class="nav-caption">${paper().label} - 第${section}节</p><div class="nav-grid">${numbers.map(n => {
      const chosen = answers[paper().id][n];
      return `<button class="nav-num" data-jump="${n}" aria-label="第${n}题${chosen?'，已选'+chosen:''}" ${checking()&&!ending()?'':'disabled'}>${n}${chosen?`<img src="${pack.icons.check}" alt="">`:''}</button>`;
    }).join('')}</div>`;
  }
  const isTrial = () => state.item.kind.startsWith('trial');
  const isNotice = () => state.item.kind==='notice' || state.item.kind==='noticeCountdown';
  const trialReady = () => state.item.kind==='trialReady';
  const stageFor = kind => stages.findIndex(stage=>stage.kind===kind);
  function renderTrial() {
    return `<div class="trial-content"><div class="trial-tag">试听</div><h2 class="trial-heading">操作提示</h2>
      <div class="headphone-block"><div class="headphone-pair"><img src="${pack.icons.front}" alt="耳机正面佩戴示例"><img src="${pack.icons.side}" alt="耳机侧面佩戴示例"></div>
      <p class="headphone-copy">请按图示方法佩戴好耳机，并通过右下角音量调节按钮调至合适的音量大小</p></div>
      <h2 class="trial-heading test">放音测试</h2><p class="trial-instruction">如能清晰听到声音，请点击【清晰】；若一直不清晰请联系监考老师调换设备。</p>
      <div class="trial-script"><p>生活就像海洋，只有意志坚强的人，才能到达彼岸。</p><p>This is an apple. I like apples. Apples are good for our health.</p><button class="button" data-action="trial-skip">跳过</button></div>
      <div class="trial-actions"><button class="button" data-action="trial-clear" ${state.item.kind==='trialGuide'?'disabled':''}>清晰</button>
      <button class="button" data-action="trial-replay" ${trialReady()?'':'disabled'}>播放试听音频</button></div></div>`;
  }
  function renderNotice() {
    const ab=mode==='ab';
    return `<div class="notice-box"><p>1. 听力考试由${ab?'A、B两套试卷组成，每套试卷各20小题，满分均为30分。考生须依次完成两套试卷作答。':'一套试卷组成，一套试卷20小题，满分为30分。考生须完成本套试卷作答。'}</p>
      <p>2. 注意，回答听力部分时，可以先将答案记录在草稿纸上。${ab?'每套试卷听力播放全部结束后':'听力播放结束后'}，你将有2分钟的时间将你的答案录入计算机，并进行确认和修改。</p>
      <p>3. 听力考试过程中，如出现播放不清、设备故障等，请立即举手向工作人员示意。</p></div>`;
  }
  function skipPreflight() {
    if (isTrial()) {go(stageFor('notice'));return true;}
    if (isNotice()) {go(stageFor('noticeCountdown')+1);return true;}
    return false;
  }
  function render() {
    const item = state.item, group = visibleNumbers(), check = checking();
    const isBridge = item.kind === 'bridge', isCover = item.kind === 'cover';
    const contentKey = [item.paperId,state.page,check,isBridge,isCover,isTrial(),isNotice(),item.kind==='intro'].join('-');
    const oldScroll = previousContentKey===contentKey ? main.scrollTop : 0;
    previousContentKey = contentKey;
    const oldNavScroll = nav.scrollTop;
    const section = state.page === 0 ? 1 : 2;
    main.className = 'exam-main '+(check?'checking':section===2?'long':'');
    if (isTrial()) main.innerHTML=renderTrial();
    else if (isNotice()) main.innerHTML=renderNotice();
    else if (isBridge || isCover) {
      main.innerHTML = isBridge ? '<div class="bridge-box">A卷作答完成，请继续作答B卷！</div><button class="button skip" data-action="skip-bridge">跳过</button>' :
        `<div class="bridge-box"><span>试卷${esc(paper().id)}<br>${paper().id==='A'?'一':'二'}、${esc(paper().title)}</span></div>`;
    } else {
      let body = check ? `<h2 class="check-heading">${paper().label}检查</h2><p class="check-note">通过点击 <span class="pill-inline">上一页</span> 或 <span class="pill-inline">下一页</span> 按钮切换页面，检查作答情况或修改答案</p>` : '';
      body += `<h1 class="exam-title">第${section===1?'一':'二'}节（共${section===1?'5':'15'}小题；每小题1.5分，满分${section===1?'7.5':'22.5'}分）</h1>`;
      if ((section===1 && !check) || (section===2 && item.kind==='intro')) body += `<div class="section-note">${section===1?firstNote:secondNote}</div>`;
      if (section===2 && group.length) body += `<p class="material">听第${state.page+5}段录音，回答第${group.join('、')}题。</p>`;
      body += `<div class="questions">${group.map(question).join('')}</div>`;
      main.innerHTML = body;
    }
    main.scrollTop = oldScroll;
    nav.hidden = isBridge || isCover || item.preflight;
    noticeSkip.hidden=!isNotice();
    sidebar.classList.toggle('no-nav',nav.hidden);
    nav.innerHTML = nav.hidden?'':navGroup('一',paper().groups[0])+navGroup('二',paper().groups.slice(1).flat());
    nav.scrollTop = oldNavScroll;
    checkActions.hidden = !check || ending();
    checkActions.querySelector('[data-page="prev"]').disabled = state.page===0;
    checkActions.querySelector('[data-page="next"]').disabled = state.page>=paper().groups.length-1;
    checkActions.querySelector('[data-action="skip-check"]').disabled = item.kind!=='check';
    syncSimulationButton();
    status();
  }
  function status() {
    const item=state.item;
    if (item.kind==='check') syncSimulationButton();
    const labels={trialGuide:'听语音',trialReady:'',trialSample:'例音播放',notice:'听语音',noticeCountdown:'',intro:'听指令',instruction:'听语音',read:'答题准备',listen:'听语音',answer:'请选择',end:'听语音',ending:'听语音',cover:'听语音',bridge:'',checkIntro:paper().label+'听力检查',check:paper().label+'听力检查'};
    label.textContent=labels[item.kind]||'';
    count.hidden = item.type !== 'timer';
    wave.hidden = item.type !== 'audio' || audio.paused || state.paused;
    if (!count.hidden) count.textContent=String(Math.ceil(Math.max(0,duration()-position())));
  }
  function updateSpeed(speed) {
    if (!pack.speedValues.includes(speed)) return false;
    state.speed=speed;
    if (state.item?.type==='audio') audio.playbackRate=state.speed/rate();
    const trigger=document.querySelector('.speed-pill');
    trigger.textContent='倍速'+speed.toFixed(1)+'x';
    trigger.setAttribute('aria-label','播放倍速，当前'+speed.toFixed(1)+'倍');
    menu.querySelectorAll('[data-speed]').forEach(b=>b.setAttribute('aria-selected',String(Number(b.dataset.speed)===speed)));
    setMenu(false);
    return true;
  }
  function setMenu(open) {
    state.menu=open;
    menu.hidden=!open;
    document.querySelector('.speed-pill').setAttribute('aria-expanded',String(open));
    if(open) menu.querySelector('[aria-selected=true]')?.scrollIntoView({block:'nearest'});
  }
  function volume(value) {
    if (!Number.isFinite(value)||value<0||value>1) return false;
    audio.volume=state.volume=value;
    const control=document.querySelector('[aria-label="音量"]');
    control.value=value;
    control.style.setProperty('--volume',value*100+'%');
    return true;
  }
  function stopClock() {
    ++state.token;
    clearTimeout(timer);
    cancelAnimationFrame(boundaryFrame);
    boundaryFrame=0;
    audio.onloadedmetadata=audio.onended=audio.onerror=audio.ontimeupdate=null;
    audio.pause();
  }
  function elapsedToNow() {
    if (!state.item || state.stageStarted===null) return;
    if (!state.item.preflight && state.item.kind!=='bridge') elapsedMs[state.item.paperId]+=performance.now()-state.stageStarted;
    state.stageStarted=null;
  }
  function notify(type) {
    if (state.closed) return;
    elapsedToNow();
    state.closed=true;
    stopClock();
    clearInterval(statusTimer);
    const message={type,session,mode};
    if (type==='victor-exam-finish') {
      message.elapsedSeconds=state.startedAt===null?0:Math.round((performance.now()-state.startedAt)/1000);
      message.papers=paperIds.map(id=>({
        ...structuredClone(pack.papers[id]),id,elapsedSeconds:Math.round(elapsedMs[id]/1000),
        questions:pack.papers[id].questions.map(q=>({...q,selected:answers[id][q.number]||null}))
      }));
    }
    if (window.parent!==window && session) {
      window.parent.postMessage(message,parentOrigin);
    } else {
      document.querySelector('#app').replaceChildren();
    }
  }
  function go(index) {
    if (state.closed || index<0) return;
    if (index>=stages.length) {notify('victor-exam-finish');return;}
    elapsedToNow();
    stopClock();
    if (stages[index].kind==='bridge'||stages[index].paperId==='B') sealedPapers.add('A');
    const next=stages[index],isEnding=['end','ending'].includes(next.kind);
    const nextPage=isEnding&&state.item?.paperId===next.paperId?state.page:next.page||0;
    if(isEnding)sealedPapers.add(next.paperId);
    Object.assign(state,{index,item:next,page:nextPage,heldPosition:0,paused:false,stageStarted:performance.now()});
    if (!state.item.preflight && state.startedAt===null) state.startedAt=state.stageStarted;
    errorBox.hidden=true;
    setMenu(false);
    state.deadline=performance.now()+duration()*1000;
    if (state.item.type==='wait') state.paused=true;
    render();
    if (state.item.type!=='wait') playFrom(0);
  }
  function playFrom(seconds) {
    if (state.closed) return;
    stopClock();
    const token=state.token, item=state.item;
    const valid=()=>!state.closed && token===state.token;
    let completed=false;
    const complete=()=>{
      if (!valid() || completed) return;
      completed=true;
      go(item.kind==='trialSample'?stageFor('trialReady'):state.index+1);
    };
    state.heldPosition=seconds;
    state.paused=false;
    errorBox.hidden=true;
    if (seconds>=duration()) {complete();return;}
    if (item.type==='timer') {
      state.deadline=performance.now()+(duration()-seconds)*1000;
      timer=setTimeout(complete,(duration()-seconds)*1000);
      status();return;
    }
    function fail(error) {
      if (!valid()) return;
      state.heldPosition=position();
      state.paused=true;
      stopClock();
      errorBox.querySelector('span').textContent=error?.name==='NotAllowedError'?'请点击开启考试声音。':'音频未能播放，请重试。';
      errorBox.hidden=false;
      status();
    }
    function begin() {
      if (!valid()) return;
      audio.onloadedmetadata=null;
      if (Number.isFinite(audio.duration) && (item.start>=audio.duration || item.end>audio.duration+.12)) {
        fail(new Error('Audio range outside media'));return;
      }
      audio.currentTime=item.start+seconds/rate();
      audio.volume=state.volume;
      audio.preservesPitch=true;
      audio.playbackRate=state.speed/rate();
      audio.onended=complete;
      function checkBoundary() {
        if (!valid() || completed || state.paused || audio.paused) return;
        if (audio.currentTime>=item.end-.005) complete();
      }
      function monitorBoundary() {
        if (!valid() || completed) return;
        checkBoundary();
        if (valid() && !completed) boundaryFrame=requestAnimationFrame(monitorBoundary);
      }
      audio.ontimeupdate=checkBoundary;
      audio.play().then(()=>{
        if (!valid()) return;
        status();
        boundaryFrame=requestAnimationFrame(monitorBoundary);
      }).catch(fail);
    }
    audio.onerror=fail;
    const url=new URL(item.file,document.baseURI).href;
    if (audio.src===url && audio.readyState>=1 && !audio.error) begin();
    else {audio.onloadedmetadata=begin;audio.src=url;audio.load();}
    status();
  }
  function pause() {
    if (state.paused) return;
    state.heldPosition=position();state.paused=true;
    stopClock();status();
  }
  function choose(number,choice) {
    if (ending() || sealedPapers.has(paper().id) || !visibleNumbers().includes(number) || !['A','B','C'].includes(choice)) return;
    answers[paper().id][number]=choice;
    main.querySelectorAll('[data-question="'+number+'"]').forEach(b=>{
      const selected=b.dataset.choice===choice;
      b.setAttribute('aria-checked',String(selected));
      b.classList.toggle('chosen',selected);b.classList.toggle('selected',selected);
      b.querySelector('.radio').textContent=selected?'✓':'';
    });
    const btn=nav.querySelector('[data-jump="'+number+'"]');
    btn.setAttribute('aria-label','第'+number+'题，已选'+choice);
    if(!btn.querySelector('img')) {const mark=new Image();mark.src=pack.icons.check;mark.alt='';btn.append(mark);}
  }
  function simulationAvailable() {
    return !!state.item && !state.item.preflight && ['intro','instruction','ding','read','listen','answer','checkIntro','check'].includes(state.item.kind) && !sealedPapers.has(paper().id);
  }
  function inFinalFive() {
    return state.item.kind==='check' && duration()-position()<=5;
  }
  function canSimulate() {
    if (!simulationAvailable()) return false;
    return !inFinalFive() || paper().questions.some(q=>!answers[paper().id][q.number]);
  }
  function syncSimulationButton() {
    simulateButton.hidden=!simulationAvailable();
    simulateButton.disabled=!canSimulate();
  }
  function simulate() {
    if (!canSimulate()) return false;
    const blanks=paper().questions.map(q=>q.number).filter(n=>!answers[paper().id][n]);
    const weight=n=>(n*37+17)%101;
    const ranked=blanks.slice().sort((a,b)=>weight(a)-weight(b));
    const correct=new Set(ranked.slice(0,Math.round(blanks.length*.8)));
    for (const n of blanks) {
      const key=paper().questions[n-1].answer;
      const wrong=['A','B','C'].filter(x=>x!==key);
      answers[paper().id][n]=correct.has(n)?key:wrong[weight(n)%wrong.length];
    }
    if (state.item.kind!=='check') {
      const checkIndex=stages.findIndex(s=>s.kind==='check' && s.paperId===paper().id);
      go(checkIndex);
    }
    if (!inFinalFive()) playFrom(Math.max(0,duration()-5));
    render();
    return true;
  }
  document.addEventListener('click',e=>{
    if (state.closed) return;
    if (state.menu&&!e.target.closest('.volume')) setMenu(false);
    const b=e.target.closest('button');if(!b||b.disabled)return;
    if (b.dataset.dialog) {
      if (b.dataset.dialog==='exit-confirm') notify('victor-exam-exit');
      else if (b.dataset.dialog==='volume-confirm') {
        volumeDialog.close();
        if (isTrial()) go(stageFor('notice'));
      } else if (b.dataset.dialog==='volume-cancel') volumeDialog.close();
      else exitDialog.close();
      return;
    }
    if (exitDialog.open || volumeDialog.open) return;
    if (!state.item) {if(b.dataset.action==='exit')exitDialog.showModal();return;}
    if (b.dataset.question) {choose(Number(b.dataset.question),b.dataset.choice);syncSimulationButton();return;}
    if (b.dataset.speed) {updateSpeed(Number(b.dataset.speed));return;}
    if (checking() && !ending() && (b.dataset.page||b.dataset.jump)){
      let n=Number(b.dataset.jump);
      state.page=b.dataset.page ? Math.max(0,Math.min(paper().groups.length-1,state.page+(b.dataset.page==='next'?1:-1))) : paper().groups.findIndex(g=>g.includes(n));
      render();if(n) main.querySelector('#q-'+n)?.scrollIntoView({block:'nearest'});return;
    }
    switch(b.dataset.action) {
      case 'trial-replay':if(trialReady())go(stageFor('trialSample'));break;
      case 'trial-clear':if(isTrial() && state.item.kind!=='trialGuide')volumeDialog.showModal();break;
      case 'trial-skip':case 'notice-skip':skipPreflight();break;
      case 'simulate':simulate();break;
      case 'speed-menu':setMenu(!state.menu);break;
      case 'exit':exitDialog.showModal();break;
      case 'skip-check':if(state.item.kind==='check')go(state.index+1);break;
      case 'skip-bridge':if(state.item.kind==='bridge')go(state.index+1);break;
      case 'retry-audio':playFrom(state.heldPosition);break;
    }
  });
  volumeDialog.addEventListener('cancel',event=>event.preventDefault());
  exitDialog.addEventListener('cancel',event=>event.preventDefault());
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && state.menu)setMenu(false);});
  document.querySelector('[aria-label="音量"]').addEventListener('input',e=>volume(Number(e.target.value)));
  menu.innerHTML=pack.speedValues.map(v=>`<button role="option" aria-selected="${v===1}" data-speed="${v}">${v.toFixed(1)}x</button>`).join('');
  document.querySelector('.avatar').src=pack.icons.avatar;
  document.querySelectorAll('.close-circle img').forEach(image=>image.src=pack.icons.close);
  wave.innerHTML=Array.from({length:73},(_,i)=>`<i style="--height:${16+[22,7,20,29,17,23,8,15,28,26,13,19][i%12]}rem;--delay:-${i%7/10}s"></i>`).join('');
  function describe(item) {
    const p=pack.papers[item.paperId],labels={trialGuide:'试听引导',trialReady:'确认音量',trialSample:'例音播放',notice:'考试须知',noticeCountdown:'考前倒计时',cover:'卷别提示',intro:'听指令',instruction:'提示音',read:'读题',listen:'听音',answer:'作答',checkIntro:'检查说明',check:'检查',end:'结束提示',ending:'结束提示',bridge:'转入B卷'};
    const numbers=item.material?(item.section===1?[item.material]:p.groups[item.page]):[];
    const scope=numbers.length?'第'+(numbers.length===1?numbers[0]:numbers[0]+'–'+numbers.at(-1))+'题':'';
    return [p.label,scope,labels[item.kind]].filter(Boolean).join(' · ');
  }
  function snapshot() {
    const item=state.item;
    if (!item) return {mode,screen:state.closed?'closed':initializationError?'error':'loading',index:-1,paperId:firstPaper,kind:'loading',
      page:0,paused:true,canPause:false,canSeek:false,canReplayTrial:false,canSkipPreflight:false,canSimulate:false,
      position:0,duration:0,remaining:0,speed:state.speed,volume:state.volume,stages:[],answers:{},sealedPapers:[],visibleNumbers:[],error:initializationError};
    return {mode,screen:state.closed?'closed':isTrial()?'trial':isNotice()?'notice':(['cover','bridge'].includes(item.kind)?item.kind:'exam'),
      index:state.index,paperId:item.paperId,kind:item.kind,page:state.page,paused:state.paused,canPause:!state.closed&&item.type!=='wait',
      canSeek:!state.closed&&item.type!=='wait',canReplayTrial:!state.closed&&trialReady(),canSkipPreflight:!state.closed&&(isTrial()||isNotice()),
      canSimulate:!state.closed&&!exitDialog.open&&!volumeDialog.open&&canSimulate(),
      position:position(),duration:duration(),remaining:Math.max(0,duration()-position()),speed:state.speed,volume:state.volume,
      stages:stages.map((s,index)=>({index,kind:s.kind,type:s.type,page:s.page||0,paperId:s.paperId,label:describe(s)})),
      source:hostSource?'host':'reference',contentVersion:paper().contentVersion||null,sourcePaperKey:paper().sourcePaperKey||null,
      visibleNumbers:[...visibleNumbers()],sealedPapers:[...sealedPapers],
      answers:Object.fromEntries(Object.entries(answers).map(([id,selections])=>[id,{...selections}]))};
  }
  function command(action,value) {
    let ok=!state.closed && initialized && !!state.item;
    if(ok) switch(action) {
      case 'jump':ok=Number.isInteger(value)&&value>=0&&value<stages.length;if(ok){if(volumeDialog.open)volumeDialog.close();if(exitDialog.open)exitDialog.close();go(value);}break;
      case 'next':if(volumeDialog.open)volumeDialog.close();if(exitDialog.open)exitDialog.close();go(state.index+1);break;
      case 'pause':ok=state.item.type!=='wait';if(ok)pause();break;
      case 'resume':ok=state.item.type!=='wait';if(ok&&state.paused)playFrom(state.heldPosition);break;
      case 'seek':case 'back10':case 'forward10':{
        const seconds=action==='seek'?Number(value):position()+(action==='back10'?-10:10);
        ok=state.item.type!=='wait'&&Number.isFinite(seconds);if(!ok)break;
        const target=Math.min(duration(),Math.max(0,seconds));
        if(state.paused){state.heldPosition=target;status();}else if(target===duration()){pause();state.heldPosition=target;status();}else playFrom(target);
        break;
      }
      case 'trial-replay':ok=trialReady()&&!volumeDialog.open&&!exitDialog.open;if(ok)go(stageFor('trialSample'));break;
      case 'preflight-skip':ok=!volumeDialog.open&&!exitDialog.open&&skipPreflight();break;
      case 'simulate':ok=!exitDialog.open&&!volumeDialog.open&&simulate();break;
      case 'speed':ok=updateSpeed(value);break;
      case 'volume':ok=volume(value);break;
      default:ok=false;
    }
    return {ok,...(!ok?{reason:'当前阶段不能执行此操作'}:{}),state:snapshot()};
  }
  if (reviewEnabled) Object.defineProperty(window,'VictorExamReview',{value:Object.freeze({getState:snapshot,command})});
  const statusTimer=setInterval(()=>{if(state.item && !state.closed)status();},125);
  window.addEventListener('pagehide',()=>{state.closed=true;stopClock();clearInterval(statusTimer);});
  function validatePapers(papers) {
    if (!papers || typeof papers!=='object' || Object.keys(papers).length!==paperIds.length) throw new Error('试卷数量不完整');
    const kinds=new Set(['cover','intro','instruction','ding','read','listen','answer','checkIntro','check','end','ending']);
    for (const id of paperIds) {
      const p=papers[id];
      if (!p || p.id!==id || typeof p.title!=='string' || typeof p.label!=='string') throw new Error('试卷标识不完整');
      if (!Array.isArray(p.questions) || p.questions.length!==20 || p.questions.some((q,i)=>!q || q.number!==i+1 || typeof q.stem!=='string' ||
        !Array.isArray(q.options) || q.options.length!==3 || q.options.some(x=>typeof x!=='string') || !['A','B','C'].includes(q.answer))) throw new Error('试题内容不完整');
      if (!Array.isArray(p.groups) || p.groups.length!==6 || p.groups.some(g=>!Array.isArray(g)||!g.length) ||
        JSON.stringify(p.groups[0])!==JSON.stringify([1,2,3,4,5]) || JSON.stringify(p.groups.flat())!==JSON.stringify(p.questions.map(q=>q.number))) throw new Error('题组范围不完整');
      if (!Array.isArray(p.phases) || !p.phases.length || p.phases.filter(s=>s.kind==='check').length!==1) throw new Error('考试阶段不完整');
      for (const s of p.phases) {
        if (!s || !kinds.has(s.kind) || !['audio','timer'].includes(s.type) || s.preflight ||
          !Number.isInteger(s.page) || s.page<0 || s.page>=p.groups.length) throw new Error('考试阶段不完整');
        if (s.kind==='check' && (s.type!=='timer'||s.seconds!==120)) throw new Error('检查时长不正确');
        if (s.type==='timer' && (!Number.isFinite(s.seconds)||s.seconds<=0)) throw new Error('阶段时长不正确');
        if (s.type==='audio') {
          if (typeof s.file!=='string' || !s.file || !Number.isFinite(s.start) || s.start<0 || !Number.isFinite(s.end) || s.end<=s.start ||
            (s.sourceRate!=null && (!Number.isFinite(s.sourceRate)||s.sourceRate<=0))) throw new Error('音频阶段不完整');
          const url=new URL(s.file);
          if (location.protocol==='file:' ? url.protocol!=='file:' : url.origin!==location.origin) throw new Error('音频来源不正确');
        }
      }
    }
  }
  function initialize(papers) {
    if (initialized || state.closed) return;
    try {
      validatePapers(papers);
      const copied=structuredClone(papers);
      paperIds.forEach(id=>{pack.papers[id]=copied[id];});
      buildStages();
      initialized=true;
      initializationError='';
      go(0);
    } catch (error) {
      initializationError=error.message||'试卷内容未能加载';
      main.innerHTML='<div class="notice-box" role="alert"><p>试卷内容未能加载，请退出后重新进入。</p></div>';
      nav.hidden=true;
      if (window.parent!==window) window.parent.postMessage({type:'victor-exam-init-error',session,mode,message:initializationError},parentOrigin);
    }
  }
  if (hostSource) {
    main.innerHTML='<div class="notice-box" role="status"><p>正在加载试卷…</p></div>';
    nav.hidden=true;
    sidebar.classList.add('no-nav');
    window.addEventListener('message',event=>{
      const data=event.data;
      const correctOrigin=location.protocol==='file:' ? ['null','file://'].includes(event.origin) : event.origin===location.origin;
      if (event.source!==window.parent || !correctOrigin || !data || data.type!=='victor-exam-init' ||
        data.session!==session || data.mode!==mode || data.schemaVersion!==1 || initialized || state.closed) return;
      initialize(data.papers);
    });
    if (window.parent!==window && session) window.parent.postMessage({type:'victor-exam-ready',session,mode,schemaVersion:1},parentOrigin);
    else {
      initializationError='请从学生端进入本次考试';
      main.innerHTML='<div class="notice-box" role="alert"><p>请从学生端进入本次考试。</p></div>';
    }
  } else {
    initialized=true;
    buildStages();
    go(0);
  }
})();
