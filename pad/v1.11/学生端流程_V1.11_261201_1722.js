/* Student APP v14, 2026-11-27. Existing layouts are retained; named task states live in StudentDemo. */
(() => {
  'use strict';
  const D = window.StudentDemo;
  if (!D) { console.error('StudentDemo state module is required'); return; }
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clone = v => JSON.parse(JSON.stringify(v));
  const fmt = t => new Date(Number(t)).toLocaleString('zh-CN', {timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).replaceAll('/', '-');
  const dateShort = t => fmt(t).slice(0,16);
  const orig = {
    showView, startExerciseSession, renderExerciseResult, renderPracticeDetail,
    getTimelineTime, seekExerciseTimeline, syncExerciseAudioControl,
    updateAnswerCardState, updateVisibleQuestionScope, showQuestionSection,
    openAnalysisAtQuestion, renderAnalysisQuestion, getAnalysisQuestionData,
    shouldSkipTimelineItem, updateBottomExerciseAction, playExerciseTimeline,
    syncStudyModeUi, jumpToQuestionAudio, selectExerciseOption, tryAutoPlayExerciseAudio,
    getQuestionPageForQuestion, getActiveQuestionSections, openStudySettingsDrawer
  };
  let context = null, report = null, session = null, training = null;
  let activeLearningKey = null;
  let busy = false, starting = false, storeWriting = false, lastSavedAt = 0;
  let currentView = $('.view.active')?.dataset.view || 'home';
  let resultFromHistory = false, historyReturn = null, historyOriginFromHistory = false;
  let detailOrigin = null, mapOrigin = 'home';
  let machineRun = null;
  let machineTrainingAdapter=null,trainingMachinePaper=null,pendingMachineTraining=null;
  const machineMode = value => ['machine-single','machine-ab'].includes(value);
  const reportMachinePaper = () => report?.attempt?.machinePapers?.[window.machinePaperIndex || 0] || null;
  function resetMachineTraining(){
    if(trainingMachinePaper)machineTrainingAdapter?.exit();
    trainingMachinePaper=null;
  }
  function clearMachinePresentation(){
    window.machineAttempt=null;window.machinePaperIndex=0;
    app.classList.remove('machine-external-paper');
    document.querySelector('.machine-paper-tabs')?.setAttribute('hidden','');
  }
  function syncMachinePresentation(attempt,reset=false){
    if(attempt?.trainingMachinePaper){
      const p=clone(attempt.trainingMachinePaper);
      p.questions.forEach(q=>q.selected=attempt.answers?.[q.number]||null);
      window.machineAttempt={papers:[p],mode:'single',session:attempt.id};window.machinePaperIndex=0;
      app.classList.toggle('machine-external-paper',p.sourcePaperKey!=='demo-source-11114');return;
    }
    if(!attempt?.machinePapers?.length){clearMachinePresentation();return;}
    if(reset||window.machineAttempt?.session!==attempt.sessionId)window.machinePaperIndex=report?.machinePaperIndex||0;
    window.machineAttempt={papers:attempt.machinePapers,mode:attempt.mode==='machine-ab'?'ab':'single',session:attempt.sessionId};
    const p=reportMachinePaper()||attempt.machinePapers[0];
    app.classList.toggle('machine-external-paper',p.sourcePaperKey!=='demo-source-11114');
  }

  let bookCategory='active';
  const bookPaperRows=[...$$('.book-learning-screen .book-directory .directory-child'),...$$('.book-learning-screen .book-directory .directory-action-row')];
  const bookPaperDefs=bookPaperRows.map((row,index)=>({
    id:'book-paper-'+String(index+1).padStart(2,'0'),
    title:$('.directory-child-name',row)?.textContent.trim()||$('.directory-name',row)?.textContent.trim()||'听力训练',
    group:row.closest('.directory-group')?.querySelector('.directory-name')?.textContent.trim()||'独立检测',
    questions:Array.from({length:20},(_,i)=>i+1),
    seedAccuracy:Number($('.directory-accuracy',row)?.textContent.match(/\d+/)?.[0]||0)
  }));
  D.ensureBookLibrary(bookPaperDefs);
  function bookAccuracy(attempt,count){
    return attempt?(count>1?'第'+count+'次作答：':'')+'正答率'+Math.round(attempt.accuracy)+'%':'';
  }
  function renderBookDirectory(){
    const book=D.getBooks().find(b=>b.id===D.getState().activeBookId);if(!book)return;
    const defs=D.getBookPapers();
    bookPaperRows.forEach((row,index)=>{
      const paper=defs[index];if(!paper)return;
      const attempts=D.getBookAttempts(book.id,paper.id),last=attempts.at(-1);
      const key='book:'+book.id+':'+paper.id;
      const draft=D.getLearningDraft(key);
      row.dataset.bookPaper=paper.id;
      row.dataset.bookAction=book.expired||last&&!draft?'report':'start';
      const label=bookAccuracy(last,attempts.length);
      const primary=book.expired||last&&!draft
        ? '<button class="directory-do answer-review" type="button" data-book-action="report" data-open-result>我的作答</button>'
        : '<button class="directory-do" type="button" data-book-action="start">'+(draft?'继续作答':'去做题')+'</button>';
      if(row.matches('.directory-action-row')){
        const action=$('.directory-do',row);
        action.textContent=book.expired||last&&!draft?'我的作答':draft?'继续作答':'去做题';
        action.classList.toggle('answer-review',row.dataset.bookAction==='report');
        if(row.dataset.bookAction==='report')action.setAttribute('data-open-result','');else action.removeAttribute('data-open-result');
        const name=$('.directory-name',row);name?.setAttribute('title',paper.title);
        let tag=$('.directory-accuracy',row);
        if(label&&!tag){tag=document.createElement('span');tag.className='directory-accuracy';row.insertBefore(tag,action);}
        if(tag){tag.textContent=label;tag.hidden=!label;}
        return;
      }
      row.innerHTML='<span class="directory-child-label"><span class="directory-child-name" title="'+esc(paper.title)+'">'+esc(paper.title)+'</span>'+
        (label?'<span class="directory-accuracy">'+esc(label)+'</span>':'')+'</span><span class="directory-child-actions">'+primary+'</span>';
    });
    $$('.book-learning-screen .directory-group').forEach(group=>{
      const ids=$$('[data-book-paper]',group).map(row=>row.dataset.bookPaper);
      const latest=ids.map(id=>D.getBookAttempts(book.id,id).at(-1)).filter(Boolean);
      const tag=$('.directory-unit-accuracy',group);if(!tag)return;
      const total=latest.reduce((n,a)=>n+a.totalCount,0);
      tag.hidden=!total;
      tag.textContent=total?'正答率'+Math.round(latest.reduce((n,a)=>n+a.correctCount,0)/total*100)+'%':'';
    });
    const screen=$('.book-learning-screen');
    screen?.classList.toggle('demo-book-expired',Boolean(book.expired));
  }
  function startBookPaper(bookId,paperId,fresh=false,selectedMode=null){
    const paper=D.getBookPapers().find(p=>p.id===paperId);if(!paper)return;
    if(D.isBookExpired(bookId)){notify('书籍已过期，无法作答');return;}
    const saved=fresh?null:D.getLearningDraft('book:'+bookId+':'+paperId);
    if(!selectedMode&&!saved){
      modalLayer.hidden=false;
      modalLayer.innerHTML='<section class="demo-modal pad-book-mode-dialog" role="dialog" aria-modal="true" aria-label="选择作答模式"><h2 class="demo-modal-title">选择作答模式</h2><p class="demo-modal-text">'+esc(paper.title)+'</p><div class="pad-book-mode-options"><button class="demo-btn secondary" data-book-mode="practice" type="button">练习模式</button><button class="demo-btn secondary" data-book-mode="exam" type="button">考试模式</button><button class="demo-btn secondary" data-book-mode="machine" type="button">机考模式</button></div><div class="pad-machine-format-options" hidden><p>选择机考试卷</p><button class="demo-btn secondary" data-book-mode="machine-single" type="button">单卷 · 当前套题</button><button class="demo-btn secondary" data-book-mode="machine-ab" type="button">AB卷 · 当前套题与餐馆</button></div><div class="demo-modal-actions"><button class="demo-btn secondary" type="button" data-mode-cancel>取消</button></div></section>';
      $('[data-mode-cancel]',modalLayer).onclick=()=>{modalLayer.hidden=true;modalLayer.innerHTML='';};
      $$('[data-book-mode]',modalLayer).forEach(button=>button.onclick=()=>{
        if(button.dataset.bookMode==='machine'){
          $('.pad-machine-format-options',modalLayer).hidden=false;
          $$('[data-book-mode]',modalLayer).forEach(b=>b.classList.toggle('primary',b===button));return;
        }
        const selected=button.dataset.bookMode;modalLayer.hidden=true;modalLayer.innerHTML='';startBookPaper(bookId,paperId,fresh,selected);
      });
      return;
    }
    if(fresh)D.discardLearningDraft('book:'+bookId+':'+paperId);
    startExerciseSession({bookId,bookPaperId:paperId,title:paper.title,
      mode:'normal',studyMode:selectedMode||saved?.session?.mode||saved?.session?.bookOptions?.studyMode||'practice',questions:paper.questions,returnView:'book-learning'});
  }
  function openBookReport(bookId,paperId,attemptId=null,fromHistory=false){
    const paper=D.getBookPapers().find(p=>p.id===paperId);if(!paper)return;
    storeWriting=true;
    try{D.selectBook(bookId);}finally{storeWriting=false;}
    const attempts=D.getBookAttempts(bookId,paperId);
    const attempt=attemptId?attempts.find(a=>a.id===attemptId):attempts.at(-1);
    if(attemptId&&!attempt)return;
    const scroll=report?.bookId===bookId?report.returnScroll:$('.book-learning-screen')?.scrollTop||0;
    if(!fromHistory){historyReturn=null;historyOriginFromHistory=false;}
    pauseExerciseTimeline();context=null;session=null;training=null;activeLearningKey=null;
    report={taskId:null,paperId:null,isBook:true,bookId,bookPaperId:paperId,
      attempt:attempt||null,returnView:'book-learning',returnScroll:scroll};
    resultFromHistory=fromHistory;activeResultTitle=paper.title;
    restoreAttempt(attempt||{questions:paper.questions,answers:{}});
    renderExerciseResult();showView('exercise-result');
    syncRoute('book-result',null,null,{book:bookId,bookPaper:paperId,
      attempt:attemptId,historical:fromHistory?'1':null});
  }
  function openBookHistory(){
    if(!report?.bookPaperId||report.training)return;
    if(!resultFromHistory||!historyReturn){historyReturn=clone(report);historyOriginFromHistory=false;}
    const attempts=D.getBookAttempts(report.bookId,report.bookPaperId);
    const paper=D.getBookPapers().find(p=>p.id===report.bookPaperId);
    const summary=$('.demo-history-summary',historyView),list=$('.demo-history-list',historyView);
    summary.innerHTML='<section class="books-card book-item learn-summary-card"><span class="book-cover-frame"><img class="book-cover" src="assets/books/listening-advanced-g1b.jpg" alt=""></span><span class="book-info"><span class="book-name">'+esc(paper.title)+'</span><span class="book-detail">'+esc(D.getBooks().find(b=>b.id===report.bookId)?.title||'')+'</span>'+
      (attempts.length?'<span class="book-progress-meta">'+esc(bookAccuracy(attempts.at(-1),attempts.length))+'</span>':'')+'</span></section>';
    list.innerHTML=attempts.length?[...attempts].reverse().map(a=>'<button class="directory-child demo-history-row" type="button" data-demo-attempt="'+esc(a.id)+'"><span class="directory-child-label"><span class="directory-child-name"><span class="demo-attempt-ordinal">第'+a.ordinal+'次作答</span><span class="demo-attempt-time">'+esc(dateShort(a.submittedAt))+'</span></span><span class="directory-accuracy">正答率'+Math.round(a.accuracy)+'%</span></span></button>').join(''):'<div class="demo-list-empty">暂无作答记录</div>';
    showView('answer-history');
    syncRoute('book-history',null,null,{book:report.bookId,bookPaper:report.bookPaperId});
  }
  function renderBooks(category=bookCategory){
    bookCategory=category==='purchased'?'purchased':'active';
    const stack=$('.books-screen .books-stack');if(!stack)return;
    const tabs=$$('.books-screen .books-tab');
    tabs.forEach((tab,i)=>{const cat=i?'purchased':'active';tab.dataset.bookCategory=cat;tab.classList.toggle('active',cat===bookCategory);tab.setAttribute('aria-selected',String(cat===bookCategory));tab.textContent=(i?'已过期':'已激活书籍')+'（'+D.getBooks(cat).length+'）';});
    let list=$('.demo-books-list',stack);
    if(!list){$$('.books-card',stack).forEach(card=>card.remove());list=document.createElement('section');list.className='demo-books-list';list.setAttribute('aria-label','书籍列表');stack.appendChild(list);}
    list.innerHTML=D.getBooks(bookCategory).map(book=>{const b={...book,...D.getBookStats(book.id)};return `<button class="books-card book-item" type="button" data-demo-book="${esc(b.id)}" aria-label="${esc(b.title)}"><span class="book-cover-frame"><img class="book-cover" src="assets/books/listening-advanced-g1b.jpg" alt="听力进阶书封"></span><span class="book-info"><span class="book-name">${esc(b.title)}</span><span class="book-detail">${esc(b.edition)}</span><span class="book-progress" aria-label="已学 ${b.learned}/${b.total}"><span class="book-progress-track"><span class="book-progress-fill" style="width:${b.learned/b.total*100}%"></span></span><span class="book-progress-meta">已学${b.learned}/${b.total}</span></span></span><span class="book-action">${b.expired?'查看详情':'学习此书'}</span></button>`;}).join('');
  }
  function syncBookSummary(){
    const selected=D.getBooks().find(b=>b.id===D.getState().activeBookId);if(!selected)return;
    const book={...selected,...D.getBookStats(selected.id)};
    const card=$('.book-learning-screen .learn-summary-card');if(!card)return;
    $('.book-name',card).textContent=book.title;$('.book-detail',card).textContent=book.edition+(book.expired?' · 已过期':'');
    $('.book-progress-fill',card).style.width=book.learned/book.total*100+'%';
    $('.book-progress-meta',card).textContent='已学'+book.learned+'/'+book.total;
    const accuracy=$('.book-accuracy-tag',card);if(accuracy){accuracy.hidden=!book.learned;accuracy.textContent='正答率'+Math.round(book.accuracy||0)+'%';}
    card.dataset.demoBookId=book.id;
  }
  function openDemoBook(id){
    let book;storeWriting=true;
    try{book=D.selectBook(id);}finally{storeWriting=false;}
    if(!book)return;
    bookCategory=book.category;pauseExerciseTimeline();context=null;report=null;session=null;training=null;activeLearningKey=null;syncBookSummary();renderBookDirectory();showView('book-learning');
    if(typeof openCurrentLesson==='function')openCurrentLesson();
    $$('.nav button[data-target]').forEach(n=>n.classList.toggle('active',n.dataset.target==='books'));
    syncRoute('book-learning',null,null,{book:id});
  }

  const expiredView=document.createElement('main');
  expiredView.className='screen view practice-detail-screen demo-expired-screen';expiredView.dataset.view='expired-book';
  $('.app')?.insertBefore(expiredView,$('.nav'));
  let expiredBookId=null;
  function openExpiredBook(id,recordId=null){
    if(!D.isBookExpired(id))return;
    if(recordId&&D.getBookPapers().some(p=>p.id===recordId))openBookReport(id,recordId);
    else openDemoBook(id);
  }
  function blockedExpiredBook(){
    const id=session?.bookOptions?.bookId||(report?.isBook?report.bookId:null)||(training?.source?.isBook?training.source.bookId:null);
    return id&&D.isBookExpired(id)?id:null;
  }

  const canonical = {};
  for (let q = 1; q <= 20; q++) {
    const unit = getQuestionUnitByNumber(q);
    const titleNode = $$('.exercise-question-title > span', unit || document).find(n => !n.classList.contains('exercise-question-index') && !n.classList.contains('similar-question-cn-inline'));
    canonical[q] = {title:titleNode?.textContent.trim() || `第${q}题`, options:[]};
    $$('.exercise-option', unit || document).forEach((node, i) => {
      const choice = $('strong', node)?.textContent.trim() || 'ABC'[i];
      node.dataset.canonicalChoice = choice;
      canonical[q].options.push({choice, text:getExerciseOptionText(node), node});
    });
  }
  const materialCueOriginal = new Map($$('.exercise-material-cue').map(node=>[node,node.textContent]));
  const questionParentOrder=new Map();
  for(let q=1;q<=20;q++){const parent=getQuestionUnitByNumber(q)?.parentNode;if(parent&&!questionParentOrder.has(parent))questionParentOrder.set(parent,[...parent.children]);}
  function applyRecordedQuestionOrder(){
    if(!trainingMachinePaper)questionParentOrder.forEach((children,parent)=>children.forEach(child=>parent.appendChild(child)));
    if(!training)return;
    for(const q of activeQuestionSet){const unit=getQuestionUnitByNumber(q);if(unit?.parentNode)unit.parentNode.appendChild(unit);}
  }
  const resultHeader = $('.result-nav');
  const historyButton = document.createElement('button');
  historyButton.type = 'button'; historyButton.className = 'assignment-history-link demo-result-history'; historyButton.dataset.openAttemptHistory=''; historyButton.textContent = '作答记录';
  resultHeader?.lastElementChild?.replaceWith(historyButton);
  const historySlot=document.createElement('span');historySlot.className='demo-result-history-slot';historySlot.setAttribute('aria-hidden','true');
  function syncResultHistory(allowed){
    historyButton.hidden=!allowed;historyButton.disabled=!allowed;
    if(allowed){if(!historyButton.parentNode&&historySlot.parentNode)historySlot.replaceWith(historyButton);}
    else if(historyButton.parentNode)historyButton.replaceWith(historySlot);
  }

  const retake = document.createElement('button');
  retake.type='button'; retake.className='result-action demo-retake';
  retake.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2.64 6.36M3 3v8h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span data-retake-label>重新作答</span>';
  $('.result-actions')?.insertBefore(retake, $('.result-actions')?.firstElementChild);
  $('.result-actions')?.classList.add('demo-result-actions');
  const historyView = document.createElement('main');
  historyView.className='screen view practice-detail-screen assignment-history-screen demo-history-screen'; historyView.dataset.view='answer-history';
  historyView.innerHTML='<section class="assignment-top"><div class="status"><span>9:41</span><span class="status-icons"><span class="signal"><i></i><i></i><i></i><i></i></span>Wi-Fi<span class="battery"><i></i></span></span></div><div class="assignment-nav"><button type="button" class="assignment-history-back demo-history-back" aria-label="返回成绩单"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h1 class="assignment-title">作答记录</h1><span aria-hidden="true"></span></div></section><section class="demo-history-summary"></section><section class="book-directory practice-paper-list demo-history-list" aria-label="作答记录列表"></section>';
  $('.app')?.insertBefore(historyView, $('.nav'));
  historyButton.addEventListener('click',event=>{stop(event);openHistory();});
  const modalLayer = document.createElement('div'); modalLayer.className='demo-modal-layer'; modalLayer.hidden=true;
  $('.app')?.appendChild(modalLayer);
  const showcaseLayer = document.createElement('div');
  showcaseLayer.className='demo-showcase-layer'; showcaseLayer.hidden=true;
  showcaseLayer.innerHTML='<section class="demo-showcase-panel" role="dialog" aria-modal="true" aria-label="状态案例目录"><header class="demo-showcase-header"><div><h2>状态案例</h2><p class="demo-showcase-summary"></p></div><button type="button" class="demo-showcase-close" data-showcase-close aria-label="关闭状态案例">×</button></header><p class="demo-showcase-note">任务和套题已直接放入练习中心。这里可定位案例并演示进行中的状态；只有“恢复此案例”会重置该任务。</p><label class="demo-showcase-search-label">查找状态<input type="search" class="demo-showcase-search" placeholder="如：补交后仍未达标、未公布、续播" autocomplete="off"></label><div class="demo-showcase-list"></div><p class="demo-showcase-footer">演示辅助目录 · 不属于学生正式产品流程</p></section>';
  // Scenario navigation belongs to the external workbench.
  let showcaseOpener=null;

  function taskIsVisible(taskId) { const value=D.getTask(taskId);return Boolean(value&&D.now()>=Number(value.visibleAt||0)); }
  function itemIsVisible(taskId,paperId){
    return taskIsVisible(taskId)&&(!paperId||Boolean(D.getPaper(taskId,paperId)));
  }
  function showcaseRows() { return typeof D.getShowcaseScenarios==='function'?D.getShowcaseScenarios().filter(row=>taskIsVisible(row.taskId)):[]; }
  function closeShowcaseDirectory() {
    if(showcaseLayer.hidden)return;
    showcaseLayer.hidden=true;
    showcaseOpener?.focus?.();
  }
  function renderShowcaseDirectory() {
    if(showcaseLayer.hidden)return;
    const rows=showcaseRows();
    const filter=$('.demo-showcase-search',showcaseLayer)?.value.trim().toLowerCase()||'';
    const filtered=rows.filter(row=>[row.title,row.category,row.description,row.expected,D.getTask(row.taskId)?.title,D.getPaper(row.taskId,row.paperId)?.title].join(' ').toLowerCase().includes(filter));
    const labels={pending:'待完成',makeup:'待补交',completed:'已完成',history:'历史练习'};
    $('.demo-showcase-summary',showcaseLayer).textContent=`${rows.length} 个状态任务 · 显示 ${filtered.length} 项`;
    $('.demo-showcase-list',showcaseLayer).innerHTML=filtered.length?filtered.map(row=>{
      const task=D.getTask(row.taskId),paper=D.getPaper(row.taskId,row.paperId),ps=D.paperStatus(row.taskId,row.paperId);
      const label=!ps.started?'尚未开始 · 可查看任务':labels[D.taskStatus(row.taskId)]||'查看';
      return `<article class="demo-showcase-item"><div class="demo-showcase-item-top"><h3>${esc(row.title)}</h3><span class="demo-showcase-state">${esc(label)}</span></div><p class="demo-showcase-paper">套题：${esc(paper?.title||row.paperTitle||'--')}${task?.papers.length>1?`（本任务共 ${task.papers.length} 套）`:''}</p><p>${esc(row.description)}</p><p class="demo-showcase-expected">预期：${esc(row.expected)}</p><div class="demo-showcase-actions"><button type="button" class="demo-btn secondary" data-showcase-task="${esc(row.caseId)}"${ps.visible?'':' disabled'}>查看任务</button><button type="button" class="demo-btn primary" data-showcase-launch="${esc(row.caseId)}">演示此状态</button><button type="button" class="demo-showcase-reset" data-showcase-reset="${esc(row.caseId)}">恢复此案例</button></div></article>`;
    }).join(''):'<p class="demo-list-empty">没有匹配的状态案例</p>';
  }
  function openShowcaseDirectory() { /* External workbench only. */ }
  function syncShowcaseEntries() { $$('.demo-showcase-entry').forEach(node=>node.remove()); }
  function launchShowcaseScenario(caseId) {
    const row=showcaseRows().find(item=>item.caseId===caseId);if(!row)return;
    closeShowcaseDirectory();
    if(row.entry==='exercise')startPaper(row.taskId,row.paperId);
    else if(row.entry==='result'){
      openReport(row.taskId,row.paperId);
      if((row.action==='wrong'||row.action==='similar')&&context?.taskId===row.taskId&&context?.paperId===row.paperId)command(row.action,row.preset||{});
    }else openTask(row.taskId);
    // Prepared exam drafts arm their countdown once in startPaper. Re-entry keeps that deadline.
    // Saved practice/exam drafts are already paused at their breakpoint; no delayed helper action runs.
  }
  function confirmResetShowcase(caseId) {
    const row=showcaseRows().find(item=>item.caseId===caseId);if(!row)return;
    modal('恢复此案例',`将恢复“${row.title}”的初始任务配置、作答记录和暂存。其他案例和任务不会改变。`,[
      {label:'取消',kind:'secondary',run:openShowcaseDirectory},
      {label:'恢复此案例',kind:'primary',run:()=>{
        const sameTask=context?.taskId===row.taskId;
        if(sameTask){pauseExerciseTimeline();session=null;training=null;report=null;context=null;activeLearningKey=null;}
        const previousStarting=starting;starting=true;
        try { D.resetShowcaseScenario(caseId); } finally { starting=previousStarting; }
        renderTasks();
        if(sameTask)openTask(row.taskId);
        openShowcaseDirectory();
      }}
    ]);
  }
  showcaseLayer.addEventListener('input',event=>{if(event.target.matches('.demo-showcase-search'))renderShowcaseDirectory();});
  showcaseLayer.addEventListener('click',event=>{
    if(event.target===showcaseLayer){stop(event);closeShowcaseDirectory();return;}
    const button=event.target.closest('button');if(!button)return;
    if(button.matches('[data-showcase-close]')){stop(event);closeShowcaseDirectory();}
    else if(button.matches('[data-showcase-task]')){stop(event);const row=showcaseRows().find(item=>item.caseId===button.dataset.showcaseTask);closeShowcaseDirectory();if(row)openTask(row.taskId);}
    else if(button.matches('[data-showcase-launch]')){stop(event);launchShowcaseScenario(button.dataset.showcaseLaunch);}
    else if(button.matches('[data-showcase-reset]')){stop(event);confirmResetShowcase(button.dataset.showcaseReset);}
  });
  showcaseLayer.addEventListener('keydown',event=>{
    if(event.key==='Escape'){stop(event);closeShowcaseDirectory();return;}
    if(event.key!=='Tab')return;
    const focusable=$$('button,input',showcaseLayer).filter(node=>!node.disabled&&!node.hidden);
    const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&document.activeElement===first){stop(event);last?.focus();}
    else if(!event.shiftKey&&document.activeElement===last){stop(event);first?.focus();}
  });

  function modal(title, text, actions) {
    closeShowcaseDirectory();
    closeAnswerDrawer(); closeStudySettingsDrawer();
    modalLayer.hidden=false;
    modalLayer.innerHTML=`<section class="demo-modal" role="alertdialog" aria-modal="true" aria-label="${esc(title)}"><h2 class="demo-modal-title">${esc(title)}</h2><div class="demo-modal-text">${esc(text).replaceAll('\n','<br>')}</div><div class="demo-modal-actions">${actions.map((a,i)=>`<button type="button" class="demo-btn ${esc(a.kind || 'secondary')}" data-modal-action="${i}">${esc(a.label)}</button>`).join('')}</div></section>`;
    $$('[data-modal-action]',modalLayer).forEach(b=>b.onclick=()=>{ const action=actions[Number(b.dataset.modalAction)]; modalLayer.hidden=true;modalLayer.innerHTML='';action.run?.(); });
    $('[data-modal-action]',modalLayer)?.focus();
  }
  function notify(text) { modal('提示',text,[{label:'我知道了',kind:'primary'}]); }
  function task() { return context ? D.getTask(context.taskId) : null; }
  function paper() { return context ? D.getPaper(context.taskId,context.paperId) : null; }
  function status() { return context ? D.paperStatus(context.taskId,context.paperId) : null; }
  function syncPresentation(){
    const owner=context||report;
    window.StudentPaperPresentation?.activatePaper(owner?.taskId?D.getPaper(owner.taskId,owner.paperId):null);
    window.StudentPaperPresentation?.refresh({questions:[...activeQuestionSet],training:Boolean(training),analysisQuestion:currentAnalysisQuestion});
  }
  function reportReviewAllowed() { return report?(!report.taskId||itemIsVisible(report.taskId,report.paperId))&&D.resultPolicy(report.taskId,report.paperId,report.attempt,{learningRound:Boolean(report.training),bookId:report.bookId||report.parentReport?.bookId}).canReview:true; }
  function reviewBlockedMessage(){
    if(!report)return '请先打开一份作答成绩单';
    return D.resultPolicy(report.taskId,report.paperId,report.attempt,{
      learningRound:Boolean(report.training),bookId:report.bookId||report.parentReport?.bookId
    }).reviewBlockedMessage;
  }
  function syncReportRoute(){
    if(report?.bookPaperId){
      syncRoute('book-result',null,null,{book:report.bookId,bookPaper:report.bookPaperId,
        attempt:resultFromHistory?report.attempt?.id:null,historical:resultFromHistory?'1':null});
    }else syncRoute('result',report?.taskId,report?.paperId,{
      attempt:resultFromHistory?report?.attempt?.id:null,historical:resultFromHistory?'1':null});
  }
  function isChild() { return Boolean(training); }
  function isManagedExam() { return Boolean(session && !training && (session.mode||task()?.mode)==='exam'); }
  function currentAnswers() { return Object.fromEntries(activeQuestionSet.filter(q=>getSelectedChoice(q)).map(q=>[q,getSelectedChoice(q)])); }
  function sid() { return `answer-${Date.now()}-${Math.random().toString(36).slice(2,9)}`; }
  function syncRoute(entry, taskId=context?.taskId, paperId=context?.paperId, extra={}) {
    try {
      const url=new URL(location.href);
      ['entry','task','paper','attempt','historical','resume','bookPaper'].forEach(key=>url.searchParams.delete(key));
      url.searchParams.set('entry',entry);
      if(taskId)url.searchParams.set('task',taskId);
      if(paperId)url.searchParams.set('paper',paperId);
      Object.entries(extra).forEach(([key,value])=>{if(value!==null&&value!==undefined&&value!=='')url.searchParams.set(key,String(value));});
      history.replaceState(null,'',url.href);
    } catch (_) {}
  }
  function restoreSessionPosition() {
    if(!session)return;
    pauseExerciseTimeline();
    const savedSection=(session.section||'').replace(/^second-(\d+)$/,'material-$1');
    showQuestionSection(savedSection||getQuestionPageForQuestion(activeQuestionSet[0]||1));
    orig.seekExerciseTimeline(Number(session.position||0),false,{suppressScroll:true});
  }
  function setOptions(orders = {}) {
    Object.entries(canonical).forEach(([q,data])=>{
      const unit=getQuestionUnitByNumber(Number(q)); if(!unit)return;
      const options=data.options; const parent=options[0]?.node.parentNode; if(!parent)return;
      const order=orders[q] || options.map(o=>o.choice);
      order.forEach((choice,index)=>{ const o=options.find(x=>x.choice===choice);if(!o)return;parent.appendChild(o.node);const strong=$('strong',o.node);if(strong)strong.textContent='ABC'[index]; });
    });
  }
  function freshOrders(random) {
    const orders={};
    for (const q of activeQuestionSet) {
      const arr=['A','B','C']; if(random)for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}
      orders[q]=arr;
    }
    return orders;
  }
  getSelectedChoice = function(q) { return getQuestionUnitByNumber(q)?.querySelector('.exercise-option.selected')?.dataset.canonicalChoice || ''; };
  restoreExerciseSelections = function(answers={}) {
    $$('.exercise-option').forEach(o=>o.classList.remove('selected','feedback-correct','feedback-wrong'));
    $$('.similar-question-answered,.similar-analysis-panel.open').forEach(n=>n.classList.remove('similar-question-answered','open'));
    Object.entries(answers).forEach(([q,c])=>{const n=$$('.exercise-option',getQuestionUnitByNumber(Number(q))||document).find(o=>o.dataset.canonicalChoice===c);n?.classList.add('selected');});
    updateAnswerCardState();
  };
  selectQuestionChoice = function(q,c) { const n=$$('.exercise-option',getQuestionUnitByNumber(q)||document).find(o=>o.dataset.canonicalChoice===c);if(n)selectExerciseOption(n); };
  selectExerciseOption = function(option) {
    if(session?.ended || !modalLayer.hidden)return;
    const unit=option.closest('.exercise-question-item')||option.closest('.exercise-question-card');if(!unit)return;
    $$('.exercise-option',unit).forEach(o=>o.classList.remove('selected','feedback-correct','feedback-wrong'));
    option.classList.add('selected');unit.classList.remove('needs-answer');
    const card=unit.closest('.exercise-question-card');card?.classList.remove('needs-answer');
    updateAnswerCardState();saveCurrent(true);
  };
  getAnalysisQuestionData = function(q) {
    const item=window.machineAttempt?.papers?.[window.machinePaperIndex||0]?.questions?.find(item=>item.number===Number(q));
    if(item)return {question:Number(q),title:item.stem,options:item.options.map((text,i)=>({choice:'ABC'[i],text})),selected:trainingMachinePaper&&session?getSelectedChoice(q):item.selected||'',correct:item.answer};
    const data=canonical[q];return {question:q,title:data?.title||`第${q}题`,options:(data?.options||[]).map(o=>({choice:o.choice,text:o.text})),selected:getSelectedChoice(q),correct:exerciseCorrectAnswers[q]};
  };

  function canOpenStudySettings(){return currentView==='exercise'&&!isManagedExam();}
  function syncStudySettingsAccess(){
    const allowed=canOpenStudySettings();
    if(exerciseSettingsButton){exerciseSettingsButton.hidden=!allowed;exerciseSettingsButton.disabled=!allowed;exerciseSettingsButton.setAttribute('aria-hidden',String(!allowed));}
    if(!allowed)closeStudySettingsDrawer();
  }
  openStudySettingsDrawer = function(){
    if(!canOpenStudySettings()){closeStudySettingsDrawer();return false;}
    orig.openStudySettingsDrawer();return true;
  };
  function applySettings() {
    const settings=D.getState().settings || {};
    studyMode = session?.mode || task()?.mode || 'practice';
    if(training)studyMode='practice';
    shortDialoguePlayCount = isManagedExam()?2:Number(settings.shortDialoguePlayCount||2);
    skipChineseInstructions = Boolean(settings.skipMainInstruction);
    skipReadingTime = Boolean(settings.skipReadingTime);
    if(studySkipInstructionToggle)studySkipInstructionToggle.checked=skipChineseInstructions;
    if(studySkipReadingToggle)studySkipReadingToggle.checked=skipReadingTime;
    if(exerciseSpeedSelect)exerciseSpeedSelect.value=String(isManagedExam()?1:(settings.speed||1));
    if(exerciseAudio)exerciseAudio.playbackRate=Number(exerciseSpeedSelect?.value||1);
    studySpeedRadios.forEach(r=>r.checked=Number(r.value)===Number(exerciseSpeedSelect?.value||1));
    shortDialoguePlayCountRadios.forEach(r=>r.checked=Number(r.value)===shortDialoguePlayCount);
    studyModeRadios.forEach(r=>{r.checked=r.value===studyMode;r.disabled=true;});
    const modeGroup=studyModeRadios[0]?.closest('.study-settings-group');if(modeGroup)modeGroup.hidden=true;
    const repeatGroup=shortDialoguePlayCountRadios[0]?.closest('.study-settings-group');if(repeatGroup)repeatGroup.hidden=isManagedExam();
    const instructionText=$('.study-skip-instruction-toggle')?.closest('label')?.querySelector('.study-settings-switch-text');
    if(instructionText)instructionText.innerHTML='<span>跳过主指令</span><span class="study-settings-note">仅跳过第一节、第二节主指令，段落指令正常播放</span>';
    orig.syncStudyModeUi();syncStudySettingsAccess();
  }
  shouldSkipTimelineItem = function(item) {
    if(!item)return false;
    if(isManagedExam())return false;
    if(item.kind==='english'&&item.section==='first'&&Number(item.repeat)>shortDialoguePlayCount)return true;
    if(training&&item.questions?.length&&!item.questions.some(q=>activeQuestionSet.includes(q)))return true;
    if(training&&(item.kind==='check'||item.kind==='end'))return true;
    const main=item.kind==='instruction'&&!item.material;
    if(main&&(training||skipChineseInstructions))return true;
    return item.kind==='read'&&skipReadingTime;
  };
  syncStudyModeUi = function() { orig.syncStudyModeUi(); if(exerciseSpeedSelect)exerciseSpeedSelect.hidden=isManagedExam();if(exerciseBottomProgress&&isManagedExam())exerciseBottomProgress.disabled=true; };
  syncExerciseAudioControl = function() {
    orig.syncExerciseAudioControl();
    if(isManagedExam()) {
      exerciseAudioToggle?.classList.remove('playing');
      exerciseAudioToggle?.setAttribute('aria-label',exerciseTimelinePlaying?'正在播放，考试中不可暂停':'继续播放');
      exerciseAudioToggle?.setAttribute('aria-disabled',String(exerciseTimelinePlaying||Boolean(session?.checkDeadline)||Boolean(session?.ended)));
      if(exerciseBottomProgress)exerciseBottomProgress.disabled=true;
    }
  };

  function selectTab(name) { selectAssignmentTab(name); renderTasks(); showView('assignments'); }
  function cardHTML(t) {
    const name=esc(D.getTaskFullLabel(t.id)||t.title);
    const stats=D.getTaskStats(t.id); const st=D.taskStatus(t.id);
    const labels={pending:D.now()<t.startAt?'查看详情':'去作答',makeup:'去补交',completed:'查看详情',history:'查看详情'};
    return `<button class="books-card book-item practice-task-card" type="button" data-demo-task="${esc(t.id)}" title="${name}"><span class="book-cover-frame"><img class="book-cover" src="assets/books/listening-advanced-g1b.jpg" alt="听力进阶书封"></span><span class="book-info"><span class="book-name">${name}</span><span class="book-detail practice-date-lines"><span>开始日期：${esc(dateShort(t.startAt))}</span><span>截止日期：${esc(dateShort(t.endAt))}</span></span><span class="book-progress"><span class="book-progress-track"><span class="book-progress-fill" style="width:${stats.total?stats.completed/stats.total*100:0}%"></span></span><span class="book-progress-meta">完成${stats.completed}/${stats.total}</span></span></span><span class="book-action">${labels[st]||'查看'}</span></button>`;
  }
  function renderTasks() {
    const tasks=D.getState().tasks||[];
    const available=tasks.filter(t=>D.now()>=Number(t.visibleAt||0));
    const pending=available.filter(t=>D.taskStatus(t.id)==='pending');
    const makeup=available.filter(t=>D.taskStatus(t.id)==='makeup');
    const completed=available.filter(t=>D.taskStatus(t.id)==='completed');
    const history=available.filter(t=>D.taskStatus(t.id)==='history');
    const count=$('.practice-tile.cool .tile-count');if(count)count.textContent=String(pending.filter(t=>D.now()>=t.startAt&&D.now()<t.endAt).length);
    const late=$('.practice-tile.warm .tile-count');if(late)late.textContent=String(makeup.length);
    const p=$('[data-assignment-panel="pending"]');if(p)p.innerHTML=pending.map(cardHTML).join('')||'<div class="demo-list-empty">当前没有待完成任务</div>';
    const m=$('[data-assignment-panel="makeup"]');if(m)m.innerHTML=makeup.map(cardHTML).join('')||'<div class="demo-list-empty">当前没有待补交任务</div>';
    let tab=$('[data-assignment-tab="completed"]');
    if(!tab){tab=document.createElement('button');tab.className='assignment-tab';tab.type='button';tab.setAttribute('role','tab');tab.dataset.assignmentTab='completed';tab.textContent='已完成';$('.assignment-tabs')?.appendChild(tab);const pane=document.createElement('section');pane.className='assignment-list assignment-panel practice-task-list';pane.dataset.assignmentPanel='completed';pane.hidden=true;$('.assignment-screen')?.appendChild(pane);}
    const c=$('[data-assignment-panel="completed"]');if(c)c.innerHTML=completed.map(cardHTML).join('')||'<div class="demo-list-empty">当前没有已完成任务</div>';
    const h=$('.assignment-history-screen .assignment-list');if(h)h.innerHTML=history.map(cardHTML).join('')||'<div class="demo-list-empty">暂无历史练习</div>';
    $$('[data-assignment-tab]').forEach(b=>{const active=b.dataset.assignmentTab===(selectedTab);b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});
    $$('[data-assignment-panel]').forEach(pane=>pane.hidden=pane.dataset.assignmentPanel!==(selectedTab));
    syncShowcaseEntries();
  }
  function openTask(taskId) {
    const t=D.getTask(taskId);if(!t)return;
    if(!taskIsVisible(taskId))return;
    activePracticeTaskKey=taskId;
    const name=D.getTaskFullLabel(t.id)||t.title;
    for(const element of [practiceDetailTitle,practiceCardTitle]){
      if(!element)continue;
      element.textContent=name;
      element.setAttribute('title',name);
    }
    if(practiceStartText)practiceStartText.textContent=`开始日期：${dateShort(t.startAt)}`;
    if(practiceEndText)practiceEndText.textContent=`截止日期：${dateShort(t.endAt)}`;
    const stats=D.getTaskStats(taskId);
    if(practiceProgressText)practiceProgressText.textContent=`完成${stats.completed}/${stats.total}`;
    if(practiceProgressFill)practiceProgressFill.style.width=`${stats.total?stats.completed/stats.total*100:0}%`;
    if(practiceAccuracyText){practiceAccuracyText.hidden=!t.published||!stats.completed;practiceAccuracyText.textContent=t.published?`正答率${Math.round(stats.accuracy||0)}%`:'正答率--';}
    if(practicePaperList)practicePaperList.innerHTML=t.papers.map(p=>{
      const ps=D.paperStatus(taskId,p.id);
      if(!ps.visible)return '';
      const resume=ps.canResume;
      const openResult=!resume&&(ps.everPassed||(ps.expired&&!t.allowLate));
      const label=resume?'继续作答':openResult?'我的作答':'去作答';
      const tag=accuracyLabel(ps.latest,ps.attemptCount,taskId,p.id);
      const action=ps.started&&ps.unlocked?`<button type="button" class="directory-do ${openResult?'answer-review':''}" data-demo-paper-action="${openResult?'result':'start'}">${label}</button>`:'';
      return `<div class="directory-child" data-demo-paper="${esc(p.id)}"><span class="directory-child-label"><span class="directory-child-name" title="${esc(D.getPaperLabel(taskId,p.id)||p.title)}">${esc(D.getPaperLabel(taskId,p.id)||p.title)}</span>${tag?`<span class="directory-accuracy">${esc(tag)}</span>`:''}</span><span class="demo-paper-actions">${action}</span></div>`;
    }).join('');
    syncRoute('detail',taskId,context?.taskId===taskId?context.paperId:t.papers[0]?.id);
    showView('practice-detail');
  }
  renderPracticeDetail = openTask;
  openPracticeTask = openTask;
  function goToPaperList() { busy=false;session=null;training=null;activeLearningKey=null;modalLayer.hidden=true;pauseExerciseTimeline();if(context)openTask(context.taskId);else showView('book-learning'); }
  function accuracyLabel(attempt,ordinal,taskId,paperId) {
    const policy=D.resultPolicy(taskId,paperId,attempt);
    if(!policy.published)return '';
    if(!attempt)return D.paperStatus(taskId,paperId).expired?'正答率--':'';
    return (ordinal>1?'第'+ordinal+'次作答：':'')+'正答率'+Math.round(attempt.accuracy)+'%';
  }
  function openHistory() {
    if(report?.bookPaperId&&!report.training){openBookHistory();return;}
    if(!report || report.training || report.isBook || !itemIsVisible(report.taskId,report.paperId))return;
    if(!resultFromHistory || !historyReturn){historyReturn=clone(report);if(resultFromHistory)historyReturn.attempt=clone(D.paperStatus(report.taskId,report.paperId).latest||report.attempt);historyOriginFromHistory=false;}
    const list=$('.demo-history-list',historyView); const t=D.getTask(report.taskId);
    const attempts=D.paperStatus(report.taskId,report.paperId).attempts||[];
    const paperState=D.paperStatus(report.taskId,report.paperId);const stats={total:1,completed:paperState.everPassed?1:0,accuracy:paperState.latest?.accuracy??null};
    const summary=$('.demo-history-summary',historyView);
    if(summary)summary.innerHTML=`<section class="books-card book-item learn-summary-card practice-detail-card" aria-label="作答记录详情"><span class="book-cover-frame"><img class="book-cover" src="assets/books/listening-advanced-g1b.jpg" alt="听力进阶书封"></span><span class="book-info"><span class="book-name">${esc(D.getPaperLabel(report.taskId,report.paperId))}</span><span class="book-detail practice-date-lines"><span>开始日期：${esc(dateShort(t.startAt))}</span><span>截止日期：${esc(dateShort(t.endAt))}</span></span><span class="book-progress"><span class="book-progress-track"><span class="book-progress-fill" style="width:${stats.total?stats.completed/stats.total*100:0}%"></span></span><span class="book-progress-meta">完成${stats.completed}/${stats.total}</span>${t.published&&stats.accuracy!==null?`<span class="book-progress-meta book-accuracy-tag accuracy-good">正答率${Math.round(stats.accuracy)}%</span>`:''}</span></span></section>`;
    list.innerHTML=attempts.length?[...attempts].reverse().map((a,i)=>`<button class="directory-child demo-history-row" data-demo-attempt="${esc(a.id)}" type="button" aria-label="查看第${attempts.length-i}次作答的成绩单"><span class="directory-child-label"><span class="directory-child-name"><span class="demo-attempt-ordinal">第${attempts.length-i}次作答</span><span class="demo-attempt-time">${esc(dateShort(a.submittedAt))}${a.late?' · 补交':''}</span></span>${t.published?`<span class="directory-accuracy">正答率${Math.round(a.accuracy)}%</span>`:''}</span></button>`).join(''):'<div class="demo-list-empty">暂无作答记录</div>';
    syncRoute('history',report.taskId,report.paperId);
    showView('answer-history');$('.demo-history-back',historyView)?.focus();
  }
  function restoreAttempt(a) {
    resetMachineTraining();
    if(a?.trainingMachinePaper&&machineTrainingAdapter){trainingMachinePaper=clone(a.trainingMachinePaper);machineTrainingAdapter.enter(clone(trainingMachinePaper));}
    syncMachinePresentation(a,true);
    activeQuestionSet=a?.questions?.length?[...a.questions]:(paper()?.questions||Array.from({length:20},(_,i)=>i+1));
    setOptions(a?.optionOrders||{});restoreExerciseSelections(a?.answers||{});updateVisibleQuestionScope();
  }
  function closeMachineHost(){
    const run=machineRun;machineRun=null;
    if(run){run.host.remove();$('.phone').inert=false;}
  }
  function abandonMachine(){
    const previous=context?{...context}:null,bookId=session?.bookOptions?.bookId;
    closeMachineHost();pauseExerciseTimeline();pauseAnalysisAudio();
    session=null;training=null;report=null;activeLearningKey=null;busy=false;clearMachinePresentation();
    if(previous)openTask(previous.taskId);else if(bookId)openDemoBook(bookId);else showView('book-learning');
  }
  function startMachineSession(mode){
    if(machineRun||!session)return false;
    if(activeQuestionSet.length!==20){notify('机考需要完整的20题套卷，当前材料练习不能转换为机考。');return false;}
    pauseExerciseTimeline();pauseAnalysisAudio();closeAnswerDrawer();closeStudySettingsDrawer();
    session.mode=mode;
    // This mode deliberately has no draft: reloading/closing requires a new attempt.
    if(context)D.discardDraft(context.taskId,context.paperId);
    if(activeLearningKey)D.discardLearningDraft(activeLearningKey);
    clearMachinePresentation();setOptions({});restoreExerciseSelections({});syncPresentation();
    let papers;
    try{
      const source=currentPadPaper();
      papers=mode==='machine-ab'?{A:buildMachinePaper(source,'A'),B:buildMachinePaper(window.PAD_COMPANION_PAPER,'B')}:{single:buildMachinePaper(source,'single')};
      Object.values(papers).forEach(paper=>paper.questions.forEach(question=>{
        const order=[0,1,2];for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
        const previousOptions=[...question.options],previousAnswer='ABC'.indexOf(question.answer);
        question.canonicalAnswer=question.answer;question.canonicalOptions=previousOptions;
        question.optionOrder=order.map(index=>'ABC'[index]);question.options=order.map(index=>previousOptions[index]);question.answer='ABC'[order.indexOf(previousAnswer)];
        if(question.meta?.options){const previousTranslations={...question.meta.options};question.meta.options=Object.fromEntries(order.map((index,position)=>['ABC'[position],previousTranslations['ABC'[index]]]));}
      }));
    }catch(error){notify('机考素材未就绪：'+error.message);return false;}
    const engineMode=mode==='machine-ab'?'ab':'single';
    const url=new URL('机考/考试_V1.10_261113_1124.html',location.href);
    url.searchParams.set('source','host');url.searchParams.set('mode',engineMode);url.searchParams.set('session',session.sessionId);
    if(new URLSearchParams(location.search).get('review')==='1')url.searchParams.set('review','1');
    const host=document.createElement('div');host.id='machine-exam-host';
    const frame=document.createElement('iframe');frame.title=engineMode==='ab'?'AB卷机考':'单卷机考';frame.allow='autoplay';frame.src=url.href;host.append(frame);
    machineRun={sessionId:session.sessionId,mode:engineMode,papers,host,frame};
    $('.phone').inert=true;document.body.append(host);frame.focus();
    // Keep only the source route. There is no machine resume route after reload.
    if(context)syncRoute('detail',context.taskId,context.paperId);else syncRoute('book-learning',null,null,{book:session.bookOptions?.bookId});
    return true;
  }
  function submitMachinePapers(papers,{confirmLate=false}={}){
    if(!session||!machineMode(session.mode))return;
    const expired=blockedExpiredBook();if(expired){abandonMachine();notify('书籍已过期，无法提交本次作答');return;}
    const payload={mode:session.mode,machinePapers:clone(papers),sessionId:session.sessionId,startedAt:session.startedAt,auto:true,confirmLate};
    let outcome;storeWriting=true;
    try{
      if(context)outcome=D.submit({...payload,taskId:context.taskId,paperId:context.paperId});
      else outcome=D.saveBookAttempt(session.bookOptions.bookId,session.bookOptions.bookPaperId,payload);
    }finally{storeWriting=false;}
    if(outcome.status==='late_confirmation'){
      busy=true;session.pendingMachinePapers=clone(papers);
      modal(D.PROMPTS.P02.title,D.PROMPTS.P02.message,[
        {label:D.PROMPTS.P02.buttons[0],kind:'secondary',run:abandonMachine},
        {label:D.PROMPTS.P02.buttons[1],kind:'primary',run:()=>{busy=false;submitMachinePapers(session.pendingMachinePapers,{confirmLate:true});}}
      ]);return;
    }
    if(outcome.status!=='success'){
      const message=outcome.prompt==='P01'?D.PROMPTS.P01.message:outcome.message||'当前状态无法提交本次作答';
      modal(outcome.prompt==='P01'?D.PROMPTS.P01.title:'提示',message,[{label:'返回列表',kind:'primary',run:abandonMachine}]);return;
    }
    session.ended=true;busy=false;const bookOptions=session.bookOptions,target=context?{...context}:null;
    session=null;activeLearningKey=null;
    if(target){report={...target,attempt:outcome.attempt};resultFromHistory=false;syncRoute('result',target.taskId,target.paperId);restoreAttempt(outcome.attempt);renderTasks();renderExerciseResult();showView('exercise-result');}
    else openBookReport(bookOptions.bookId,bookOptions.bookPaperId,outcome.attempt.id);
  }
  window.addEventListener('message',event=>{
    const run=machineRun,data=event.data;
    if(!run||event.source!==run.frame.contentWindow||!data||data.session!==run.sessionId||data.mode!==run.mode)return;
    if(location.protocol==='file:'?event.origin!=='null':event.origin!==location.origin)return;
    if(data.type==='victor-exam-ready'){
      run.frame.contentWindow.postMessage({type:'victor-exam-init',schemaVersion:1,session:run.sessionId,mode:run.mode,papers:run.papers},location.protocol==='file:'?'*':location.origin);return;
    }
    if(data.type==='victor-exam-exit'){abandonMachine();return;}
    if(data.type!=='victor-exam-finish')return;
    const ids=run.mode==='ab'?['A','B']:['single'];
    if(!Array.isArray(data.papers)||data.papers.length!==ids.length||!data.papers.every((p,i)=>p.id===ids[i]&&p.questions?.length===20&&p.questions.every((q,j)=>q.number===j+1&&[null,'A','B','C'].includes(q.selected))))return;
    // Keep the parent-owned question/media snapshot and accept only recorded choices/time.
    const papers=ids.map((id,i)=>({...clone(run.papers[id]),elapsedSeconds:Number(data.papers[i].elapsedSeconds)||0,questions:run.papers[id].questions.map((q,j)=>({...clone(q),selected:data.papers[i].questions[j].selected}))}));
    closeMachineHost();submitMachinePapers(papers);
  });
  function openReport(taskId,paperId,attemptId=null,fromHistory=false) {
    if(!taskIsVisible(taskId)||!D.getPaper(taskId,paperId)||!D.paperStatus(taskId,paperId).visible)return;
    if(!fromHistory||historyReturn?.taskId!==taskId||historyReturn?.paperId!==paperId){historyReturn=null;historyOriginFromHistory=false;}
    pauseExerciseTimeline();
    context={taskId,paperId};session=null;training=null;activeLearningKey=null;
    const st=D.paperStatus(taskId,paperId); const attempt=attemptId?st.attempts.find(a=>a.id===attemptId):st.latest;
    report={taskId,paperId,attempt:attempt||null};resultFromHistory=fromHistory;
    currentExerciseMode='assignment';activeResultTitle=D.getPaperLabel(taskId,paperId)||'我的作答';
    activeAssignmentPassRate=D.getTask(taskId)?.passRate??70;
    syncRoute('result',taskId,paperId,{attempt:attemptId,historical:fromHistory?'1':null});
    restoreAttempt(attempt);renderExerciseResult();showView('exercise-result');
  }
  // A saved book or map result belongs to the view that opened it.
  if(typeof openSavedExerciseResult==='function'){
    const openOriginalSavedResult=openSavedExerciseResult;
    openSavedExerciseResult=function(options={}){
      const returnView=currentView;
      const returnScroll=$('[data-view="'+returnView+'"]')?.scrollTop||0;
      context=null;report=null;session=null;training=null;activeLearningKey=null;
      resultFromHistory=false;historyReturn=null;historyOriginFromHistory=false;busy=false;
      if(!['book-learning','ai-level-map'].includes(returnView)){
        openOriginalSavedResult(options);
        return;
      }
      const bookId=returnView==='book-learning'?D.getState().activeBookId:null;
      if(bookId){
        const paper=D.getBookPapers().find(p=>p.title===options.title)||D.getBookPapers()[0];
        openBookReport(bookId,paper.id);return;
      }
      pauseExerciseTimeline();clearPlayingQuestionCard();closeAnswerDrawer();
      activeResultTitle=options.title||'我的作答';
      activeQuestionSet=Array.from({length:20},(_,i)=>i+1);
      setOptions({});
      restoreExerciseSelections(options.selections||savedExerciseSelections);
      exerciseStartedAt=D.now()-2000;
      const attempt=localAttempt();
      report={taskId:null,paperId:null,attempt,isBook:true,savedRecord:true,bookId,returnView,returnScroll};
      restoreAttempt(attempt);renderExerciseResult();showView('exercise-result');
    };
  }
  renderExerciseResult = function() {
    if(!report){
      const title=$('.result-title');if(title)title.textContent='我的成绩单';
      resultAnalysisButton.hidden=false;resultReviewButton.hidden=false;resultReviewButton.disabled=false;
      resultAnswerNumbers.forEach(button=>button.classList.remove('demo-result-neutral','practice-question-hidden'));
      orig.renderExerciseResult();syncResultHistory(false);retake.hidden=true;return;
    }
    const t=D.getTask(report.taskId);
    const a=report.attempt;
    syncMachinePresentation(a);
    const machinePaper=reportMachinePaper();
    const policy=D.resultPolicy(report.taskId,report.paperId,a,{learningRound:Boolean(report.training),bookId:report.bookId||report.parentReport?.bookId});
    const passed=policy.everPassed,visible=policy.canReview,counts=policy.showCounts;
    canReviewCurrentResult=visible;currentExerciseMode=report.isBook?'normal':'assignment';
    const title=$('.result-title');if(title)title.textContent=resultFromHistory&&a?'第'+(a.ordinal||1)+'次作答':'我的成绩单';
    resultScore.textContent=policy.showScore?String(a.score):'--';
    const scoreSuffix=$('.result-score > span');if(scoreSuffix)scoreSuffix.textContent=`/${a?.totalScore||30}分`;
    resultRank.innerHTML=!a?'正答率--<br>暂无作答记录':`${policy.showAccuracy?`正答率${Math.round(a.accuracy)}%`:'正答率--'}<br>${t?(passed?`已达到老师设置的${policy.passRate}%达标线`:`未到达老师设置${policy.passRate}%达标线`):'作答已完成'}`;
    resultCorrect.innerHTML=counts?`${a.correctCount}<span class="metric-unit">题</span>`:'--';
    resultWrong.innerHTML=counts?`${a.wrongCount}<span class="metric-unit">题</span>`:'--';
    resultTime.innerHTML=a?formatResultTimeMarkup(a.elapsedSeconds||0):'--';
    resultAnswerNumbers.forEach(b=>{
      const q=Number(b.dataset.resultJump),machineQuestion=machinePaper?.questions?.find(item=>item.number===q),choice=machineQuestion?.selected||(!machinePaper?a?.answers?.[q]:'')||'';
      const correct=machineQuestion?.answer||exerciseCorrectAnswers[q];
      b.classList.toggle('practice-question-hidden',!activeQuestionSet.includes(q));
      b.classList.toggle('correct',Boolean(visible&&a&&choice===correct));
      b.classList.toggle('incorrect',Boolean(visible&&a&&choice!==correct));
      b.classList.toggle('demo-result-neutral',!visible||!a);
      const originalPosition=machinePaper?undefined:a?.optionOrders?.[q]?.indexOf(choice);
      const displayChoice=choice&&originalPosition>=0?'ABC'[originalPosition]:choice;
      b.innerHTML=`<span class="result-answer-index">${q}</span><span class="result-answer-choice">${displayChoice||'--'}</span>`;
      b.setAttribute('aria-label',`第${q}题${visible&&a?(choice===correct?'正确':'错误'):a?'，对错未显示':'，未作答'}`);
    });
    const actions=$('.result-actions');actions?.classList.add('demo-result-actions');
    resultReviewLabel.textContent='错题巩固';resultReviewButton.hidden=!visible;resultReviewButton.disabled=Boolean(a&&a.wrongCount===0);
    resultAnalysisButton.hidden=!visible;
    retake.hidden=!policy.canRetake;$('[data-retake-label]',retake).textContent='重新作答';
    syncResultHistory(Boolean((report.taskId&&!report.training&&!report.isBook)||report.bookPaperId&&!report.training));
    let tabs=$('.machine-paper-tabs');
    if(!tabs){
      tabs=document.createElement('div');tabs.className='machine-paper-tabs';tabs.setAttribute('aria-label','切换机考分卷成绩');
      tabs.innerHTML='<button type="button" data-report-paper="0">A卷</button><button type="button" data-report-paper="1">B卷</button>';
      const answerCard=resultAnswerNumbers[0]?.closest('.result-answer-card')||$('.result-answer-grid')?.parentNode;
      if(answerCard)answerCard.before(tabs);else $('.result-actions')?.before(tabs);
      $$('[data-report-paper]',tabs).forEach(button=>button.addEventListener('click',()=>selectMachineReportPaper(Number(button.dataset.reportPaper))));
    }
    tabs.hidden=a?.mode!=='machine-ab';
    $$('[data-report-paper]',tabs).forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.reportPaper)===(window.machinePaperIndex||0))));
    if(machinePaper){
      const label=machinePaper.id==='single'?'单卷':machinePaper.id+'卷';
      resultScore.textContent=policy.showScore?String(machinePaper.score):'--';
      if(scoreSuffix)scoreSuffix.textContent='/30分';
      resultCorrect.innerHTML=counts?`${machinePaper.correctCount}<span class="metric-unit">题</span>`:'--';
      resultWrong.innerHTML=counts?`${machinePaper.wrongCount}<span class="metric-unit">题</span>`:'--';
      resultReviewButton.disabled=machinePaper.wrongCount===0;
      resultTime.innerHTML=formatResultTimeMarkup(machinePaper.elapsedSeconds||a.elapsedSeconds||0);
      const overall=a.mode==='machine-ab'?(policy.showAccuracy?'两卷合计正答率'+Math.round(a.accuracy)+'%':'两卷合计正答率--'):(policy.showAccuracy?'正答率'+Math.round(a.accuracy)+'%':'正答率--');
      resultRank.innerHTML=esc(label+' · '+machinePaper.title)+'<br>'+overall+(a.mode==='machine-ab'&&policy.showScore?' · '+a.score+'/60分':'')+(t?'<br>'+esc(passed?'已达到老师设置的'+policy.passRate+'%达标线':'未到达老师设置'+policy.passRate+'%达标线'):'');
    }
    app.classList.remove('assignment-retake-result','no-review');syncPresentation();
  };
  function selectMachineReportPaper(index){
    if(!report?.attempt?.machinePapers?.[index])return false;
    pauseAnalysisAudio();window.machinePaperIndex=index;report.machinePaperIndex=index;syncMachinePresentation(report.attempt);
    renderExerciseResult();return true;
  }

  tryAutoPlayExerciseAudio = function() { if(starting&&(session?.restored||machineMode(session?.mode)))return;orig.tryAutoPlayExerciseAudio(); };
  function makeSession(draft=null) {
    return draft?{...clone(draft),restored:true,ended:false}:{sessionId:sid(),startedAt:D.now(),answers:{},optionOrders:{},position:0,section:'first-intro',checkDeadline:null,ended:false};
  }
  function startPaper(taskId,paperId,{fresh=false}={}) {
    const t=D.getTask(taskId),p=D.getPaper(taskId,paperId);if(!t||!p)return;
    const st=D.paperStatus(taskId,paperId);
    if(!taskIsVisible(taskId)||!st.visible)return;
    if(!st.started){notify('尚未到老师设置的开始时间');return;}
    let existingDraft=fresh||machineMode(t.mode)?null:D.getDraft(taskId,paperId);
    if(!st.unlocked){notify('该套题尚未解锁，将于'+dateShort(st.unlockAt)+'解锁');return;}
    if(!st.canStart&&!existingDraft){openReport(taskId,paperId);return;}
    if(existingDraft&&typeof D.prepareShowcaseScenario==='function'){
      const previousStarting=starting;starting=true;
      try { existingDraft=D.prepareShowcaseScenario(taskId,paperId)||existingDraft; } finally { starting=previousStarting; }
    }
    resetMachineTraining();closeMachineHost();clearMachinePresentation();context={taskId,paperId};training=null;report=null;busy=false;activeLearningKey=null;
    const draft=existingDraft;session=makeSession(draft);
    session.mode=t.mode||'practice';
    starting=true;studyMode=t.mode||'practice';applySettings();
    orig.startExerciseSession({title:D.getPaperLabel(taskId,paperId),mode:'assignment',questions:p.questions||Array.from({length:20},(_,i)=>i+1),returnView:'practice-detail',passRate:t.passRate??70});
    if(machineMode(t.mode)){starting=false;pauseExerciseTimeline();startMachineSession(t.mode);return;}
    if(!draft)session.optionOrders=freshOrders(true);
    setOptions(session.optionOrders);restoreExerciseSelections(session.answers||{});
    exerciseStartedAt=session.startedAt;
    if(draft){
      pauseExerciseTimeline();
      showQuestionSection((session.section||'').replace(/^second-(\d+)$/, 'material-$1')||getQuestionPageForQuestion(activeQuestionSet[0]));
      if(session.checkDeadline){
        const check=getTimelineCheckItem();if(check){exerciseTimelinePosition=check.start;exerciseTimelineItem=check;checkStageOpened=true;app.classList.add('exam-checking');}
      }else orig.seekExerciseTimeline(Number(session.position||0),false,{suppressScroll:true});
    }
    starting=false;applySettings();updateAnswerCardState();saveCurrent(true);
    syncRoute('exercise',taskId,paperId);
    if(session.pendingSubmission)requestSubmit(session.pendingSubmission);
    else if(session.checkDeadline)tickCheck();
  }
  startPracticePaper = function(title) {
    const t=D.getTask(activePracticeTaskKey)||D.getState().tasks[0];const p=t?.papers.find(x=>x.title===title)||t?.papers[0];if(p)startPaper(t.id,p.id);
  };
  openPracticeResult = function(title) {const t=D.getTask(activePracticeTaskKey)||D.getState().tasks[0];const p=t?.papers.find(x=>x.title===title)||t?.papers[0];if(p)openReport(t.id,p.id);};
  startExerciseSession = function(options={}) {
    if(options.returnView==='book-learning'&&!options.bookPaperId){
      const paper=D.getBookPapers().find(p=>p.title===options.title);
      if(paper)options={...options,bookPaperId:paper.id,bookId:options.bookId||D.getState().activeBookId};
    }
    const ownerBook=options.bookId||D.getState().activeBookId;
    if(D.isBookExpired(ownerBook)){openExpiredBook(ownerBook);return;}
    if(options.mode==='similar'||options.mode==='similar-review') {startTraining(options.mode==='similar-review'?'wrong':'similar',options.questions);return;}
    resetMachineTraining();closeMachineHost();clearMachinePresentation();context=null;report=null;training=null;busy=false;
    options={...options,bookId:options.bookId||D.getState().activeBookId};if(options.bookId)D.selectBook(options.bookId);
    activeLearningKey=options.bookPaperId?'book:'+options.bookId+':'+options.bookPaperId:`book:${options.bookId}:${options.mode||'normal'}:${options.title||'听力训练'}:${(options.questions||[]).join('-')}`;
    const saved=machineMode(options.studyMode)?null:D.getLearningDraft(activeLearningKey);
    session=makeSession(saved?.session);session.mode=saved?.session?.mode||options.studyMode||'practice';session.bookOptions=clone(options);if(options.mode==='wrong-book-review')options.hideQuestionHead=true;starting=true;
    studyMode=session.mode;orig.startExerciseSession(options);
    if(machineMode(session.mode)){starting=false;pauseExerciseTimeline();startMachineSession(session.mode);return;}
    if(!saved)session.optionOrders=freshOrders(true);
    setOptions(session.optionOrders);restoreExerciseSelections(session.answers||{});exerciseStartedAt=session.startedAt;
    if(saved)restoreSessionPosition();
    starting=false;applySettings();saveCurrent(true);
    syncRoute('learning',null,null,{resume:activeLearningKey});
  };
  function startTraining(kind,questions=null) {
    if(!report&&!context){notify('请先打开一份作答成绩单');return;}
    const expired=blockedExpiredBook();if(expired){openExpiredBook(expired);return;}
    if(report&&!reportReviewAllowed()){notify(reviewBlockedMessage());return;}
    const source=report?clone(report):null;
    const sourceMachine=source?.attempt?.machinePapers?.[source.machinePaperIndex||0]||source?.attempt?.trainingMachinePaper||null;
    if(sourceMachine&&sourceMachine.sourcePaperKey!=='demo-source-11114'&&!machineTrainingAdapter){pendingMachineTraining={kind,questions};return;}
    const returnView=currentView==='question-analysis'?'question-analysis':'exercise-result';
    const returnQuestion=currentAnalysisQuestion;
    const answers=sourceMachine?Object.fromEntries(sourceMachine.questions.map(q=>[q.number,q.selected||''])):source?source.attempt?.answers||{}:currentAnswers();
    const recorded=source?.attempt;
    const sourceQuestions=recorded?(recorded.questionOrder?.length?recorded.questionOrder:recorded.questions).filter(q=>recorded.questions.includes(q)):activeQuestionSet;
    if(!questions)questions=kind==='wrong'?sourceQuestions.filter(q=>answers[q]!==(sourceMachine?.questions.find(item=>item.number===q)?.answer||exerciseCorrectAnswers[q])):getSimilarPracticeQuestions(currentAnalysisQuestion||sourceQuestions[0]||1);
    questions=[...new Set(questions)];
    if(!questions.length){notify('本次作答没有错题');return;}
    resetMachineTraining();clearMachinePresentation();
    if(sourceMachine&&sourceMachine.sourcePaperKey!=='demo-source-11114'){
      trainingMachinePaper=clone(sourceMachine);machineTrainingAdapter.enter(clone(sourceMachine));
      window.machineAttempt={papers:[trainingMachinePaper],mode:'single',session:source.attempt.id};window.machinePaperIndex=0;
    }
    activeLearningKey=`training:${kind}:${source?.taskId||'book'}:${source?.paperId||'book'}:${source?.attempt?.id||'current'}:${sourceMachine?.id||'native'}:${questions.join('-')}`;
    const saved=D.getLearningDraft(activeLearningKey);
    training={kind,source,questions,returnView,returnQuestion,fromHistory:resultFromHistory};
    if(saved?.training)training={...saved.training,source};
    report=null;session=makeSession(saved?.session);busy=false;
    starting=true;studyMode='practice';
    orig.startExerciseSession({title:kind==='wrong'?'错题巩固':'同类题练习',mode:'normal',questions,returnView:'exercise-result',hideQuestionHead:true,canReview:false});
    if(!saved)session.optionOrders=freshOrders(true);
    setOptions(session.optionOrders);restoreExerciseSelections(session.answers||{});exerciseStartedAt=session.startedAt;
    if(saved)restoreSessionPosition();else showQuestionSection(getActiveQuestionSections()[0]||getQuestionPageForQuestion(questions[0]));
    starting=false;applySettings();updateAnswerCardState();saveCurrent(true);
    syncRoute('learning',context?.taskId,context?.paperId,{resume:activeLearningKey});
  }
  function leaveLearning(discard=false) {
    const source=training?.source;
    const returnView=training?.returnView;
    const returnQuestion=training?.returnQuestion;
    const wasHistorical=training?.fromHistory||false;
    const bookReturn=session?.bookOptions?.returnView||report?.returnView||'book-learning';
    if(discard&&activeLearningKey)D.discardLearningDraft(activeLearningKey);
    pauseExerciseTimeline();resetMachineTraining();session=null;training=null;activeLearningKey=null;busy=false;modalLayer.hidden=true;
    if(source) {
      report=source;context=source.taskId?{taskId:source.taskId,paperId:source.paperId}:null;resultFromHistory=wasHistorical;
      restoreAttempt(source.attempt);renderExerciseResult();showView('exercise-result');
      syncReportRoute();
      if(returnView==='question-analysis')openAnalysisAtQuestion(returnQuestion||source.attempt?.questions?.[0]||1);
    } else {
      context=null;report=null;showView(bookReturn);syncRoute(bookReturn);
    }
  }
  function localAttempt() {
    const answers=currentAnswers();const correctCount=activeQuestionSet.filter(q=>answers[q]===exerciseCorrectAnswers[q]).length;
    return {id:sid(),answers,questions:[...activeQuestionSet],optionOrders:clone(session?.optionOrders||{}),correctCount,totalCount:activeQuestionSet.length,wrongCount:activeQuestionSet.length-correctCount,accuracy:100*correctCount/activeQuestionSet.length,score:Math.round(30*correctCount/activeQuestionSet.length),totalScore:30,elapsedSeconds:Math.max(1,Math.round((D.now()-(session?.startedAt||D.now()))/1000)),submittedAt:D.now(),...(trainingMachinePaper?{trainingMachinePaper:clone(trainingMachinePaper)}:{})};
  }
  function showLocalResult(value) {
    report=value;resultFromHistory=false;session=null;training=null;activeLearningKey=null;
    const key=`result:${value.attempt.id}`;
    storeWriting=true;
    try { D.saveLearningDraft(key,{report:clone(value)}); } finally { storeWriting=false; }
    syncRoute('local-result',value.taskId,value.paperId,{resume:key});
    renderExerciseResult();showView('exercise-result');
  }
  function requestSubmit({auto=false,confirmLate=false}={}) {
    if(busy&&!confirmLate)return;
    if(!session)return;
    if(machineMode(session.mode))return;
    const expired=blockedExpiredBook();if(expired){openExpiredBook(expired);return;}
    const missing=activeQuestionSet.filter(q=>!getSelectedChoice(q));
    if(!auto&&(missing.length||!isLastQuestionPage()||isManagedExam()&&!session.checkDeadline)){
      updateBottomExerciseAction();updateAnswerCardState();return;
    }
    if(training){
      const a=localAttempt(),source=training.source;session.ended=true;pauseExerciseTimeline();
      if(activeLearningKey)D.discardLearningDraft(activeLearningKey);
      const localReport={bookId:source?.bookId,taskId:context?.taskId||source?.taskId,paperId:context?.paperId||source?.paperId,attempt:a,training:true,parentReport:source,trainingKind:training.kind,parentView:training.returnView,parentQuestion:training.returnQuestion,parentFromHistory:Boolean(training.fromHistory)};
      showLocalResult(localReport);return;
    }
    if(!context&&session.bookOptions?.bookPaperId){
      const {bookId,bookPaperId}=session.bookOptions;
      let outcome;
      storeWriting=true;
      try{outcome=D.saveBookAttempt(bookId,bookPaperId,{
        answers:currentAnswers(),sessionId:session.sessionId,startedAt:session.startedAt,
        optionOrders:session.optionOrders,mode:session.mode||'practice',auto});}finally{storeWriting=false;}
      if(outcome.status!=='success'){if(outcome.message)notify(outcome.message);return;}
      session.ended=true;pauseExerciseTimeline();
      if(activeLearningKey)D.discardLearningDraft(activeLearningKey);
      openBookReport(bookId,bookPaperId);
      return;
    }
    if(!context){
      const a=localAttempt(),originMode=currentExerciseMode,returnView=exerciseReturnView;
      session.ended=true;pauseExerciseTimeline();
      if(originMode==='wrong-book-review'&&returnView==='wrong-book'&&a.wrongCount===0)activeQuestionSet.forEach(markWrongBookQuestionMastered);
      if(activeLearningKey)D.discardLearningDraft(activeLearningKey);
      showLocalResult({taskId:null,paperId:null,attempt:a,training:true,isBook:true,bookId:session?.bookOptions?.bookId||D.getState().activeBookId,originMode,returnView});return;
    }
    const answers=currentAnswers();
    let outcome;
    storeWriting=true;
    try { outcome=D.submit({taskId:context.taskId,paperId:context.paperId,answers,questions:[...activeQuestionSet],startedAt:session.startedAt,auto,confirmLate,sessionId:session.sessionId,optionOrders:session.optionOrders}); }
    finally { storeWriting=false; }
    if(outcome.status==='locked'){pauseExerciseTimeline();saveCurrent(true);notify(outcome.message);return;}
    if(outcome.status==='missing'){updateAnswerCardState();return;}
    if(outcome.status==='blocked'){
      if(outcome.prompt!=='P01'){notify(outcome.message);return;}
      busy=true;session.ended=auto;session.pendingSubmission={auto};pauseExerciseTimeline();saveCurrent(true);
      modal(D.PROMPTS.P01.title,D.PROMPTS.P01.message,[{label:D.PROMPTS.P01.buttons[0],kind:'primary',run:()=>{D.discardDraft(context.taskId,context.paperId);goToPaperList();}}]);return;
    }
    if(outcome.status==='late_confirmation'){
      busy=true;session.ended=auto;session.pendingSubmission={auto};pauseExerciseTimeline();saveCurrent(true);
      modal(D.PROMPTS.P02.title,D.PROMPTS.P02.message,[
        {label:D.PROMPTS.P02.buttons[0],kind:'secondary',run:()=>{D.discardDraft(context.taskId,context.paperId);goToPaperList();}},
        {label:D.PROMPTS.P02.buttons[1],kind:'primary',run:()=>{busy=false;requestSubmit({auto,confirmLate:true});}}
      ]);return;
    }
    if(outcome.status==='success'){
      session.ended=true;pauseExerciseTimeline();busy=false;const target={...context};
      report={...target,attempt:outcome.attempt};resultFromHistory=false;session=null;
      syncRoute('result',target.taskId,target.paperId);
      restoreAttempt(outcome.attempt);renderTasks();renderExerciseResult();showView('exercise-result');
    }
  }
  submitExercise = function({force=false}={}) {requestSubmit({auto:force});};
  function saveCurrent(force=false) {
    if(starting||!session||storeWriting||blockedExpiredBook())return;
    if(machineMode(session.mode))return;
    if(session.ended&&!session.pendingSubmission)return;
    if(!context&&!activeLearningKey)return;
    if(!force&&D.now()-lastSavedAt<1500)return;
    session.answers=currentAnswers();session.position=orig.getTimelineTime();session.section=$('.exercise-section-panel.active')?.dataset.questionSection||session.section;
    session.savedAt=D.now();lastSavedAt=D.now();storeWriting=true;
    try{
      if(activeLearningKey)D.saveLearningDraft(activeLearningKey,{session:clone(session),training:training?clone(training):null});
      else D.saveDraft(context.taskId,context.paperId,clone(session));
    }finally{storeWriting=false;}
  }
  function abandon() { if(activeLearningKey){leaveLearning(true);return;}if(context)D.discardDraft(context.taskId,context.paperId);session=null;goToPaperList(); }
  function requestBack() {
    if(!session){goToPaperList();return;}
    pauseExerciseTimeline();saveCurrent(true);
    if(isManagedExam())modal(D.PROMPTS.P03.title,D.PROMPTS.P03.message,[{label:D.PROMPTS.P03.buttons[0],run:()=>{}},{label:D.PROMPTS.P03.buttons[1],kind:'danger',run:abandon}]);
    else modal(D.PROMPTS.P04.title,D.PROMPTS.P04.message,[{label:D.PROMPTS.P04.buttons[0],kind:'secondary',run:abandon},{label:D.PROMPTS.P04.buttons[1],kind:'primary',run:()=>{saveCurrent(true);if(activeLearningKey)leaveLearning(false);else{session=null;goToPaperList();}}}]);
  }
  function beginCheck(seconds=120) {
    if(!isManagedExam())return false;
    const check=getTimelineCheckItem();if(!check)return false;
    const length=Math.min(120,Math.max(0,Number(seconds)||0));
    session.checkDeadline=D.now()+length*1000;session.position=check.end-length;session.section=getActiveQuestionSections().slice(-1)[0]||getQuestionPageForQuestion(activeQuestionSet.slice(-1)[0]||20);
    pauseExerciseTimeline();exerciseTimelinePosition=check.end-length;exerciseTimelineItem=check;checkStageOpened=true;
    showQuestionSection(session.section);app.classList.add('exam-checking');closeAnswerDrawer();saveCurrent(true);tickCheck();return true;
  }
  function tickCheck() {
    if(!isManagedExam()||!session.checkDeadline||session.ended||busy)return;
    const remaining=Math.max(0,(session.checkDeadline-D.now())/1000);
    const check=getTimelineCheckItem();
    if(check){exerciseTimelinePosition=check.end-remaining;exerciseTimelineItem=check;}
    if(exerciseBottomLabel)exerciseBottomLabel.textContent=`请检查 ${formatTimelineCountdown(remaining)}`;
    app.classList.add('exam-checking');
    if(remaining<=0){session.ended=true;requestSubmit({auto:true});}
  }
  getTimelineTime = function() {
    if(isManagedExam()&&session?.checkDeadline){const check=getTimelineCheckItem();if(check)return Math.min(check.end,Math.max(check.start,check.end-(session.checkDeadline-D.now())/1000));}
    return orig.getTimelineTime();
  };
  seekExerciseTimeline = function(time,shouldPlay=exerciseTimelinePlaying,options={}) {
    if(isManagedExam()&&session&&!starting){
      const check=getTimelineCheckItem();
      if(check&&time>=check.start){
        if(!session.checkDeadline)beginCheck(Math.max(0,Math.min(120,check.end-time)));
        else tickCheck();return;
      }
    }
    orig.seekExerciseTimeline(time,shouldPlay,options);
  };
  function isLastQuestionPage() {
    const section=$('.exercise-section-panel.active')?.dataset.questionSection;
    const sections=getActiveQuestionSections();
    return Boolean(section&&sections.length&&section===sections[sections.length-1]);
  }
  function syncManualSubmitState() {
    const incomplete=activeQuestionSet.some(q=>!getSelectedChoice(q));
    const blocked=incomplete||Boolean(session?.ended)||Boolean(isManagedExam()&&!session?.checkDeadline);
    exerciseSubmitButtons.forEach(button=>{
      // The answer drawer and the old static last-panel button are not additional submit entries.
      button.hidden=true;button.disabled=blocked;button.setAttribute('aria-disabled',String(blocked));
      button.classList.toggle('demo-submit-muted',blocked);button.textContent='提交';
    });
    if(exerciseBottomNext?.dataset.action==='submit'){
      exerciseBottomNext.disabled=blocked;exerciseBottomNext.classList.toggle('demo-submit-muted',blocked);
      exerciseBottomNext.setAttribute('aria-disabled',String(blocked));
    }else if(exerciseBottomNext){exerciseBottomNext.disabled=false;exerciseBottomNext.classList.remove('demo-submit-muted');exerciseBottomNext.setAttribute('aria-disabled','false');}
  }
  updateAnswerCardState = function() {
    const count=orig.updateAnswerCardState();syncManualSubmitState();syncPresentation();return count;
  };
  updateBottomExerciseAction = function() {
    orig.updateBottomExerciseAction();
    if(!exerciseBottomNext)return;
    const section=$('.exercise-section-panel.active')?.dataset.questionSection;
    const sections=getActiveQuestionSections();const i=sections.indexOf(section);
    const examLocked=isManagedExam()&&!session?.checkDeadline;
    if(examLocked){exerciseBottomNext.hidden=true;delete exerciseBottomNext.dataset.action;delete exerciseBottomNext.dataset.nextSection;}
    else if(i>=0){
      const last=i===sections.length-1;
      exerciseBottomNext.hidden=false;exerciseBottomNext.textContent=last?'提交':'下一页';
      exerciseBottomNext.dataset.action=last?'submit':'next';
      if(last)delete exerciseBottomNext.dataset.nextSection;else exerciseBottomNext.dataset.nextSection=sections[i+1];
    }else if(exerciseBottomNext.dataset.action==='submit'){
      exerciseBottomNext.hidden=true;delete exerciseBottomNext.dataset.action;delete exerciseBottomNext.dataset.nextSection;
    }
    syncManualSubmitState();
  };
  const shortPanel=$('.exercise-section-panel[data-question-section="first"]');
  function materialRound(){return Boolean(training||session?.bookOptions?.mode==='wrong-book-review');}
  function resetShortPanel(){if(shortPanel)shortPanel.dataset.questionSection='first';}
  getQuestionPageForQuestion = function(q) {
    if(materialRound()&&Number(q)<=5)return 'short-'+Number(q);
    return getQuestionUnitByNumber(Number(q))?.closest('.exercise-section-panel')?.dataset.questionSection || orig.getQuestionPageForQuestion(Number(q));
  };
  getActiveQuestionSections = function() {
    const requested=[...new Set(activeQuestionSet.map(getQuestionPageForQuestion))];
    const ordered=$$('.exercise-screen .exercise-section-panel').map(panel=>panel.dataset.questionSection).filter(section=>requested.includes(section));
    return materialRound()?requested:(ordered.length?ordered:orig.getActiveQuestionSections());
  };
  function syncTrainingQuestionScope() {
    const active=new Set(activeQuestionSet.map(Number));
    $$('.exercise-screen .exercise-question-card').forEach(card=>{
      const units=getQuestionUnits(card);
      if(materialRound()){
        units.forEach(unit=>{const number=getQuestionNumberFromIndex($('.exercise-question-index',unit));unit.classList.toggle('practice-question-hidden',!active.has(number));});
        card.classList.toggle('practice-question-hidden',!units.some(unit=>!unit.classList.contains('practice-question-hidden')));
      }
      const cue=$('.exercise-material-cue',card);if(!cue)return;
      const original=materialCueOriginal.get(cue);if(original===undefined)return;
      if(materialRound()){
        const questions=units.map(unit=>getQuestionNumberFromIndex($('.exercise-question-index',unit))).filter(q=>active.has(q));
        cue.textContent=questions.length?original.replace(/回答第[\s\S]*?题[。．]?/,`回答第 ${questions.join('、')} 题。`):original;
      }else cue.textContent=original;
    });
  }
  updateVisibleQuestionScope = function() {
    if(!materialRound())resetShortPanel();
    applyRecordedQuestionOrder();orig.updateVisibleQuestionScope();syncTrainingQuestionScope();
    const short=Number(shortPanel?.dataset.questionSection?.replace('short-',''));
    if(materialRound()&&short>=1&&short<=5)for(let q=1;q<=5;q++)getQuestionUnitByNumber(q)?.classList.toggle('practice-question-hidden',q!==short);
    syncPresentation();
    $$('.demo-exam-future').forEach(n=>n.classList.remove('demo-exam-future'));
  };
  function examScope() {
    if(!isManagedExam()||session?.checkDeadline||currentView!=='exercise'){$$('.demo-exam-future').forEach(n=>n.classList.remove('demo-exam-future'));return;}
    const cue=getCueForTime(getTimelineTime());if(!cue?.questions?.length)return;
    $$('.exercise-question-index').forEach(index=>{
      const q=getQuestionNumberFromIndex(index);const unit=index.closest('.exercise-question-item')||index.closest('.exercise-question-card');
      unit?.classList.toggle('demo-exam-future',activeQuestionSet.includes(q)&&!cue.questions.includes(q));
    });
    $$('.exercise-question-card').forEach(card=>{const units=getQuestionUnits(card);if(units.length>1)card.classList.toggle('demo-exam-future',units.every(u=>u.classList.contains('demo-exam-future')||u.classList.contains('practice-question-hidden')));});
  }
  showQuestionSection = function(section) {
    const short=materialRound()&&/^short-[1-5]$/.test(section)?Number(section.slice(6)):null;
    resetShortPanel();orig.showQuestionSection(short?'first':section);
    if(short&&shortPanel){
      shortPanel.dataset.questionSection=section;
      for(let q=1;q<=5;q++)getQuestionUnitByNumber(q)?.classList.toggle('practice-question-hidden',q!==short);
    }updateBottomExerciseAction();saveCurrent();
  };
  openAnalysisAtQuestion = function(q=1) {
    const expired=blockedExpiredBook();if(expired){openExpiredBook(expired);return;}
    if(report&&!reportReviewAllowed()){notify(reviewBlockedMessage());return;}
    orig.openAnalysisAtQuestion(q);const index=activeQuestionSet.indexOf(q);if(analysisCounter)analysisCounter.textContent=`${index+1}/${activeQuestionSet.length}`;
  };
  renderAnalysisQuestion = function(q=currentAnalysisQuestion) {
    orig.renderAnalysisQuestion(q);if(analysisCounter)analysisCounter.textContent=`${Math.max(0,activeQuestionSet.indexOf(q))+1}/${activeQuestionSet.length}`;
    syncPresentation();
  };
  showView = function(target) {
    if(machineRun&&target!=='exercise'){
      closeMachineHost();session=null;activeLearningKey=null;busy=false;
    }
    if(target==='ai-level-map'&&['home','ai-study-all'].includes(currentView))mapOrigin=currentView;
    currentView=target;historyView.classList.remove('active');expiredView.classList.remove('active');
    if(target==='expired-book'){
      orig.showView('book-learning');$$('.view.active').forEach(v=>v.classList.remove('active'));expiredView.classList.add('active');
    }else if(target==='answer-history'){
      orig.showView('exercise-result');$$('.view.active').forEach(v=>v.classList.remove('active'));historyView.classList.add('active');app.classList.remove('result-mode','exercise-mode','analysis-mode');app.classList.add('learning-mode');
    }else orig.showView(target);
    if(target==='books')renderBooks();if(target==='book-learning'){syncBookSummary();renderBookDirectory();$$('.nav button[data-target]').forEach(button=>button.classList.toggle('active',button.dataset.target==='books'));}
    if(target==='assignments'||target==='assignment-history'||target==='home')renderTasks();
    if(target==='exercise-result'&&report){renderExerciseResult();}
    if(target!=='exercise')closeStudySettingsDrawer();
    syncStudySettingsAccess();
  };

  function stop(event){event.preventDefault();event.stopImmediatePropagation();}
  document.addEventListener('click',event=>{
    const n=event.target.closest('button,.exercise-option,[data-book-paper]');if(!n)return;
    if(n.closest('.demo-modal'))return;
    const bookRow=n.closest('[data-book-paper]');
    if(bookRow){
      stop(event);
      const bookId=D.getState().activeBookId,paperId=bookRow.dataset.bookPaper;
      if(n.dataset.bookAction==='start'||n===bookRow&&bookRow.dataset.bookAction==='start')startBookPaper(bookId,paperId);
      else openBookReport(bookId,paperId);
      return;
    }
    if(n.matches('[data-expired-back]')){stop(event);if(expiredView.dataset.record)openExpiredBook(expiredBookId);else{renderBooks('purchased');showView('books');}return;}
    if(n.matches('[data-expired-record]')){stop(event);openExpiredBook(expiredBookId,n.dataset.expiredRecord);return;}
    if(n.matches('[data-book-category]')){stop(event);renderBooks(n.dataset.bookCategory);return;}
    const bookCard=n.closest('[data-demo-book]');if(bookCard){stop(event);openDemoBook(bookCard.dataset.demoBook);return;}
    if(n.matches('[data-showcase-directory]')){stop(event);openShowcaseDirectory();return;}
    if(n.matches('[data-demo-task]')){stop(event);detailOrigin=currentView;openTask(n.dataset.demoTask);return;}
    if(n.matches('[data-assignment-tab]')){stop(event);const name=n.dataset.assignmentTab;selectedTab=name;renderTasks();showView('assignments');return;}
    if(n.matches('.practice-tile.cool,.practice-tile.warm')||n===practiceCenterViewAll){stop(event);selectedTab=n.matches('.practice-tile.warm')?'makeup':'pending';renderTasks();showView('assignments');return;}
    if(n===assignmentHistoryLink){stop(event);renderTasks();showView('assignment-history');return;}
    if(n===assignmentHistoryBack){stop(event);showView('assignments');return;}
    if(n===practiceDetailBack){
      stop(event);
      const back=['assignments','assignment-history'].includes(detailOrigin)
        ? detailOrigin : D.taskStatus(activePracticeTaskKey)==='history'?'assignment-history':'assignments';
      detailOrigin=null;showView(back);syncRoute(back,null,null);return;
    }
    if(n.matches('[data-ai-map-back]')){stop(event);showView(mapOrigin);return;}
    const row=n.closest('[data-demo-paper]');
    if(row&&n.matches('[data-demo-paper-action]')){stop(event);if(n.dataset.demoPaperAction==='result')openReport(activePracticeTaskKey,row.dataset.demoPaper);else startPaper(activePracticeTaskKey,row.dataset.demoPaper);return;}
    if(n===historyButton||n.matches('[data-open-attempt-history]')){stop(event);openHistory();return;}
    if(n.matches('.demo-history-back')){stop(event);if(historyReturn){report=clone(historyReturn);context=report.taskId?{taskId:report.taskId,paperId:report.paperId}:null;resultFromHistory=historyOriginFromHistory;restoreAttempt(report.attempt);syncReportRoute();renderExerciseResult();showView('exercise-result');}else goToPaperList();return;}
    if(n.matches('[data-demo-attempt]')){stop(event);if(report.bookPaperId)openBookReport(report.bookId,report.bookPaperId,n.dataset.demoAttempt,true);else openReport(report.taskId,report.paperId,n.dataset.demoAttempt,true);return;}
    if(n===resultBack&&report){stop(event);if(report?.training&&report.parentReport){const child=report;report=report.parentReport;training=null;session=null;activeLearningKey=null;context=report.taskId?{taskId:report.taskId,paperId:report.paperId}:null;resultFromHistory=Boolean(child.parentFromHistory);restoreAttempt(report.attempt);renderExerciseResult();showView('exercise-result');syncReportRoute();if(child.parentView==='question-analysis')openAnalysisAtQuestion(child.parentQuestion||activeQuestionSet[0]||1);}else if(resultFromHistory&&report?.bookPaperId){openBookHistory();}else if(report?.isBook){const back=report.returnView||'book-learning',scroll=report.returnScroll;session=null;training=null;context=null;report=null;showView(back);const screen=$('[data-view="'+back+'"]');if(screen&&scroll!==undefined)screen.scrollTop=scroll;if(back==='book-learning')$$('.nav button[data-target]').forEach(button=>button.classList.toggle('active',button.dataset.target==='books'));syncRoute(back,null,null);}else if(resultFromHistory){openHistory();}else goToPaperList();return;}
    if(n===retake){stop(event);if(report?.bookPaperId){startBookPaper(report.bookId,report.bookPaperId,true);}else if(report?.isBook){startExerciseSession({title:activeResultTitle,mode:report.originMode||'normal',returnView:report.returnView||'book-learning',questions:report.attempt.questions});}else if(report?.training){const previous=report;report=previous.parentReport||previous;resultFromHistory=Boolean(previous.parentFromHistory);startTraining(previous.trainingKind||'wrong',previous.attempt.questions);}else if(context)startPaper(context.taskId,context.paperId,{fresh:true});else startExerciseSession({title:activeResultTitle});return;}
    if(n===resultReviewButton&&report){stop(event);startTraining('wrong');return;}
    if(n===resultAnalysisButton&&report){stop(event);openAnalysisAtQuestion(activeQuestionSet[0]||1);return;}
    if(n.matches('[data-result-jump]')&&report){stop(event);if(report.bookId&&D.isBookExpired(report.bookId)){notify('书籍已过期，暂时无法查看题目内容和解析');return;}openAnalysisAtQuestion(Number(n.dataset.resultJump));return;}
    if(n===analysisBack&&report){stop(event);pauseAnalysisAudio();renderExerciseResult();showView('exercise-result');return;}
    if(n===similarQuestionButton&&report){stop(event);startTraining('similar');return;}
    if(n===exerciseBack){stop(event);requestBack();return;}
    if(n.matches('.exercise-option')){stop(event);selectExerciseOption(n);return;}
    if(n.matches('.exercise-submit-button')){stop(event);return;}
    if(n===exerciseBottomNext){
      stop(event);if(session?.ended)return;
      if(n.dataset.action==='submit'){if(!n.disabled&&isLastQuestionPage())requestSubmit();return;}
      if(isManagedExam()&&!session?.checkDeadline)return;
      const section=$('.exercise-section-panel.active')?.dataset.questionSection;
      const sections=getActiveQuestionSections();
      let next=n.dataset.nextSection||$('.exercise-section-panel.active .exercise-next-section-button')?.dataset.nextPage;
      if(training)next=sections[sections.indexOf(section)+1];
      if(next){showQuestionSection(next);jumpToQuestionPageAudio(next,exerciseTimelinePlaying);$('.exercise-screen')?.scrollTo({top:0,behavior:'auto'});}
      return;
    }
    if(n.matches('.exercise-next-section-button')&&training){
      stop(event);const section=n.closest('.exercise-section-panel')?.dataset.questionSection;const sections=getActiveQuestionSections();const next=sections[sections.indexOf(section)+1];if(next){showQuestionSection(next);jumpToQuestionPageAudio(next,exerciseTimelinePlaying);}return;
    }
    if(n.matches('[data-answer-jump]')){
      stop(event);if(session?.ended)return;const q=Number(n.dataset.answerJump);if(!activeQuestionSet.includes(q))return;
      if(isManagedExam()&&!session?.checkDeadline)return;
      closeAnswerDrawer();
      if(isManagedExam()){showQuestionSection(getQuestionPageForQuestion(q));scrollToQuestion(q);}else jumpToQuestionAudio(q,{scrollToQuestion:true});
      return;
    }
    if(n===exerciseAudioToggle){
      stop(event);if(session?.ended||session?.checkDeadline||!modalLayer.hidden)return;
      if(isManagedExam()){if(!exerciseTimelinePlaying){exerciseAudio.playbackRate=1;playExerciseTimeline();}}
      else if(exerciseTimelinePlaying)pauseExerciseTimeline();else playExerciseTimeline();
      saveCurrent(true);return;
    }
    if(n.matches('.exercise-question-index')&&isManagedExam()&&!session?.checkDeadline){stop(event);return;}
    if(n===exerciseSettingsButton){stop(event);if(canOpenStudySettings()){openStudySettingsDrawer();applySettings();}return;}
  },true);
  ['pointerdown','mousedown','touchstart','input','change','keydown'].forEach(type=>{
    exerciseBottomProgress?.addEventListener(type,e=>{if(isManagedExam()){e.preventDefault();e.stopImmediatePropagation();exerciseBottomProgress.disabled=true;}},true);
  });
  document.addEventListener('change',event=>{
    const n=event.target;
    if(n.matches('input[name="study-mode"]')){stop(event);applySettings();return;}
    if(!n.closest('.study-settings-drawer')&&n!==exerciseSpeedSelect)return;
    if(isManagedExam()){stop(event);applySettings();return;}
    const patch={};
    if(n.matches('input[name="study-speed"]')||n===exerciseSpeedSelect)patch.speed=Number(n.value)||1;
    if(n.matches('input[name="short-dialogue-play-count"]'))patch.shortDialoguePlayCount=Number(n.value)||2;
    if(n===studySkipInstructionToggle)patch.skipMainInstruction=n.checked;
    if(n===studySkipReadingToggle)patch.skipReadingTime=n.checked;
    if(Object.keys(patch).length){stop(event);D.updateSettings(patch);applySettings();if(n===studySkipInstructionToggle||n===studySkipReadingToggle)seekExerciseTimeline(getTimelineTime(),exerciseTimelinePlaying,{applySkip:true,suppressScroll:true});saveCurrent(true);}
  },true);
  function interrupted() {
    if(!session||session.ended||currentView!=='exercise')return;
    if(session.checkDeadline){saveCurrent(true);tickCheck();return;}
    pauseExerciseTimeline();saveCurrent(true);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupted();else tickCheck();});
  window.addEventListener('pagehide',()=>{interrupted();saveCurrent(true);});
  window.addEventListener('beforeunload',()=>saveCurrent(true));
  window.addEventListener('blur',interrupted);
  window.addEventListener('focus',tickCheck);
  const captureStatus={id:null,prepared:false,errors:[]};
  function applyCaptureRecipe(){
    const id=new URLSearchParams(location.search).get('capture');if(!id)return;
    const recipe=window.StudentCapture?.get(id);captureStatus.id=id;
    if(!recipe){captureStatus.errors.push('Unknown capture id');return;}
    if(recipe.freezeClock)D.setClock({now:D.now(),running:false});
    for(const step of recipe.commands||[]){
      const outcome=command(step.name,step.payload||{});
      if(!outcome?.ok)captureStatus.errors.push(step.name+': '+(outcome?.message||'failed'));
    }
    captureStatus.prepared=captureStatus.errors.length===0;
  }
  function command(action,payload={}) {
    if(action==='machineState')return {ok:true,running:Boolean(machineRun),mode:machineRun?.mode||null,state:window.StudentMachine.getState()};
    if(action==='machineCommand')return window.StudentMachine.command(payload.action,payload.value);
    if(machineRun)return {ok:false,message:'机考进行中，请使用机考控制区或先退出本次考试'};
    if(['publishAnswers','advanceTaskDeadline','nextUnlockDay'].includes(action)){
      const id=context?.taskId||activePracticeTaskKey||resolveTarget()?.taskId,t=D.getTask(id);
      if(!t)return {ok:false,message:'没有当前任务'};
      if(action==='publishAnswers')D.publishTask(id);
      else if(action==='advanceTaskDeadline')D.setClock({now:t.endAt+1,running:false});
      else {const times=t.papers.map(p=>D.getPaperUnlockAt(id,p.id)).filter(at=>at>D.now());if(!times.length)return {ok:false,message:'全部已解锁'};D.setClock({now:Math.min(...times)+1,running:false});}
      D.tickPolicies();return {ok:true,message:'已更新任务配置状态'};
    }
    if(action==='lastPage'||action==='questionPage'){
      if(!session||session.ended||isManagedExam()&&!session.checkDeadline)return {ok:false,message:'当前阶段不可自由切页'};
      const page=action==='lastPage'?getActiveQuestionSections().slice(-1)[0]:getQuestionPageForQuestion(Number(payload.question));
      if(!getActiveQuestionSections().includes(page))return {ok:false,message:'题目不属于本轮'};
      showQuestionSection(page);updateAnswerCardState();return {ok:true,message:'已定位作答材料'};
    }
    if(action==='advanceCheck'){
      if(!isManagedExam()||!session?.checkDeadline)return {ok:false,message:'当前不在考试检查阶段'};
      D.setClock({now:session.checkDeadline,running:false});tickCheck();return {ok:true,message:'已推进至检查截止并执行真实交卷校验'};
    }
    if(action==='analysis'){
      if(!report||!reportReviewAllowed())return {ok:false,message:reviewBlockedMessage()};
      openAnalysisAtQuestion(Number(payload.question)||1);return {ok:true,message:'已打开解析'};
    }

    if(action==='fill'){
      if(!session||session.ended)return {ok:false,message:'请先打开作答页'};
      const qs=[...activeQuestionSet],blank=Math.min(qs.length,Math.max(0,Number(payload.blankCount)||0));
      const answered=qs.slice(0,qs.length-blank);let count=payload.correctCount;
      if(count===undefined)count=Math.round(answered.length*(payload.accuracy===undefined?80:Number(payload.accuracy))/100);
      const a=trainingMachinePaper?Object.fromEntries(answered.map((q,i)=>[q,i<count?exerciseCorrectAnswers[q]:getWrongChoice(q)])):D.answersFor?D.answersFor(Number(count),answered,payload.wrongQuestions):Object.fromEntries(answered.map((q,i)=>[q,i<count?exerciseCorrectAnswers[q]:getWrongChoice(q)]));
      restoreExerciseSelections(a);saveCurrent(true);return {ok:true,message:`已填写${answered.length}题`};
    }
    if(action==='check'||action==='autoSoon'){
      if(!isManagedExam())return {ok:false,message:'当前不是考试作答'};
      beginCheck(action==='check'?120:(payload.seconds===undefined?3:Number(payload.seconds)));return {ok:true,message:action==='check'?'已进入2分钟检查':'已定位到即将自动交卷'};
    }
    if(action==='interrupt'){interrupted();return {ok:true,message:'已保存断点并暂停音频；可点击继续播放'};}
    if(action==='report'){const c=context||resolveTarget();if(c)openReport(c.taskId,c.paperId);return {ok:Boolean(c),message:'已打开最新成绩单'};}
    if(action==='wrong'||action==='similar'){
      if(!report){const c=context||resolveTarget();if(c)openReport(c.taskId,c.paperId);}
      if(action==='similar'&&report&&reportReviewAllowed()){openAnalysisAtQuestion(activeQuestionSet[0]||1);}
      startTraining(action);return {ok:Boolean(training),message:training?'已进入整轮练习':'当前状态不能进入练习'};
    }
    if(action==='submit'){requestSubmit({auto:Boolean(payload.auto)});return {ok:true,message:'已发起提交校验'};}
    if(action==='settings'){if(!canOpenStudySettings())return{ok:false,message:'学习设置仅在练习作答页显示'};openStudySettingsDrawer();applySettings();return{ok:true,message:'已打开学习设置'};}
    return {ok:false,message:'不支持的演示操作'};
  }
  function resolveTarget() {
    const params=new URLSearchParams(location.search); const c=D.getCase(params.get('case')||D.getState().caseId);
    const taskId=params.get('task')||c?.taskId||D.getState().tasks.find(t=>D.now()>=t.visibleAt)?.id||D.getState().tasks[0]?.id;
    const paperId=params.get('paper')||c?.paperId||D.getTask(taskId)?.papers[0]?.id;
    return taskId&&paperId?{taskId,paperId,case:c}:null;
  }
  renderBooks();
  window.StudentMachine={
    getAttempt:()=>window.machineAttempt?clone(window.machineAttempt):null,
    getAnalysisPaper:()=>window.machineAttempt?.papers?.[window.machinePaperIndex||0]||null,
    getTrainingPaper:()=>trainingMachinePaper?clone(trainingMachinePaper):null,
    setTrainingAdapter(adapter){
      machineTrainingAdapter=adapter;
      if(pendingMachineTraining){const pending=pendingMachineTraining;pendingMachineTraining=null;queueMicrotask(()=>startTraining(pending.kind,pending.questions));}
      else if(report?.attempt?.trainingMachinePaper){restoreAttempt(report.attempt);renderExerciseResult();}
    },
    selectPaper:selectMachineReportPaper,
    getState(){
      if(!machineRun)return null;
      const api=machineRun.frame.contentWindow?.VictorExamReview;
      return api?.getState?{...api.getState(),running:true,mode:machineRun.mode,sessionId:machineRun.sessionId}:{running:true,mode:machineRun.mode,sessionId:machineRun.sessionId};
    },
    command(action,value){
      if(new URLSearchParams(location.search).get('review')!=='1')return {ok:false,message:'机考调节仅在外侧控制台可用'};
      const api=machineRun?.frame.contentWindow?.VictorExamReview;
      if(!api)return {ok:false,message:'请先进入机考并等待试听页面加载'};
      return api.command(action,value);
    }
  };
  window.StudentApp={openBookReport,startBookPaper,renderBookDirectory,openExpiredBook,renderBooks,openDemoBook,getCaptureStatus:()=>clone(captureStatus),command,openTask,startPaper,openReport,openHistory,openShowcaseDirectory,launchShowcaseScenario,getContext:()=>clone({context,report,session,training}),version:D.VERSION};
  window.addEventListener('message',event=>{
    if(event.data?.type!=='student-demo-command')return;
    const fileMode=location.protocol==='file:';
    if(fileMode){if(event.origin!=='null'||event.source!==window.opener)return;}
    else if(!/^https?:$/.test(location.protocol)||event.origin!==location.origin)return;
    let result;try{result=command(event.data.command,event.data.payload||{});}catch(error){result={ok:false,message:error.message};}
    event.source?.postMessage({type:'student-demo-command-result',requestId:event.data.requestId,...result},fileMode?'*':location.origin);
  });
  D.subscribe(()=>{
    if(storeWriting||starting)return;
    if(!D.getBookPapers().length)D.ensureBookLibrary(bookPaperDefs);
    const expired=blockedExpiredBook();if(expired&&['exercise','question-analysis'].includes(currentView)){openExpiredBook(expired);return;}
    if(currentView==='book-learning'){syncBookSummary();renderBookDirectory();}
    if(currentView==='books')renderBooks();
    const shownOwner=context||report;
    const shownTaskId=['exercise','exercise-result','answer-history','question-analysis','practice-detail'].includes(currentView)?(currentView==='practice-detail'?activePracticeTaskKey:shownOwner?.taskId):null;
    const shownPaperId=currentView==='practice-detail'?null:shownOwner?.paperId;
    if(shownTaskId&&!itemIsVisible(shownTaskId,shownPaperId)){
      if(currentView==='exercise'&&session&&!session.ended)saveCurrent(true);
      pauseExerciseTimeline();session=null;training=null;report=null;context=null;activeLearningKey=null;historyReturn=null;
      modalLayer.hidden=true;closeShowcaseDirectory();showView('assignments');syncRoute('assignments',null,null);
    }
    if(currentView==='exercise'&&context&&!D.paperStatus(context.taskId,context.paperId).unlocked){
      const source={...context};saveCurrent(true);pauseExerciseTimeline();session=null;training=null;
      activeLearningKey=null;busy=false;modalLayer.hidden=true;openTask(source.taskId);return;
    }
    renderTasks();
    if(currentView==='exercise-result'&&report){
      if(report.taskId&&!report.training){const attempts=D.paperStatus(report.taskId,report.paperId).attempts;if(report.attempt)report.attempt=attempts.find(a=>a.id===report.attempt.id)||null;}
      renderExerciseResult();
    }
    if(currentView==='question-analysis'&&report&&!reportReviewAllowed()){renderExerciseResult();showView('exercise-result');}
    if(currentView==='practice-detail')openTask(activePracticeTaskKey);
    if(currentView==='answer-history'&&report)openHistory();
    if(currentView==='exercise'){applySettings();tickCheck();}
  });
  let selectedTab='pending';
  setInterval(()=>{tickCheck();examScope();if(currentView==='exercise'){syncExerciseAudioControl();updateBottomExerciseAction();updateAnswerCardState();saveCurrent();}},400);
  exerciseSimulateFab?.removeAttribute('hidden');
  $$('button').filter(b=>b.textContent.trim()==='跟读').forEach(b=>b.remove());
  renderTasks();applySettings();
  const target=resolveTarget();const params=new URLSearchParams(location.search);
  if(target&&(params.has('case')||params.has('task')||params.has('entry'))){
    const entry=params.get('entry')||target.case?.entry||'detail';
    if(!itemIsVisible(target.taskId,target.paperId)&&!['home','assignments','assignment-history','books','book-learning','expired-book','local-result','learning','book-result','book-history'].includes(entry)){showView('assignments');syncRoute('assignments',null,null);}
    else if(entry==='book-result'||entry==='book-history'){openBookReport(params.get('book'),params.get('bookPaper'),params.get('attempt'),params.get('historical')==='1');if(entry==='book-history')openBookHistory();}
    else if(entry==='local-result'){
      const saved=D.getLearningDraft(params.get('resume')||'');
      if(saved?.report&&(!saved.report.taskId||itemIsVisible(saved.report.taskId,saved.report.paperId))){report=clone(saved.report);context=report.taskId?{taskId:report.taskId,paperId:report.paperId}:null;restoreAttempt(report.attempt);renderExerciseResult();showView('exercise-result');}
      else openTask(target.taskId);
    }
    else if(entry==='learning'){
      const saved=D.getLearningDraft(params.get('resume')||'');
      if(saved?.training?.source&&(!saved.training.source.taskId||itemIsVisible(saved.training.source.taskId,saved.training.source.paperId))){report=clone(saved.training.source);context=report.taskId?{taskId:report.taskId,paperId:report.paperId}:null;resultFromHistory=Boolean(saved.training.fromHistory);startTraining(saved.training.kind,saved.training.questions);}
      else if(saved?.session?.bookOptions)startExerciseSession(saved.session.bookOptions);
      else openTask(target.taskId);
    }
    else if(entry==='expired-book'){openExpiredBook(params.get('book'),params.get('record'));}
    else if(entry==='books'){renderBooks(params.get('category'));showView('books');}
    else if(entry==='book-learning'){openDemoBook(params.get('book')||D.getState().activeBookId);}
    else if(entry==='history'||entry==='answer-history'){openReport(target.taskId,target.paperId);openHistory();}
    else if(entry==='home'||entry==='assignments'||entry==='assignment-history'){if(['pending','makeup','completed'].includes(params.get('tab')))selectedTab=params.get('tab');renderTasks();showView(entry);}
    else if(entry==='result')openReport(target.taskId,target.paperId,params.get('attempt'),params.get('historical')==='1');
    else if(entry==='exercise')startPaper(target.taskId,target.paperId);
    else openTask(target.taskId);
    const action=target.case?.action;
    if(taskIsVisible(target.taskId)&&action&&action!=='missing'&&!params.has('entry'))setTimeout(()=>{command(action,target.case?.preset||{});applyCaptureRecipe();},150);
    else applyCaptureRecipe();
  }
})();
