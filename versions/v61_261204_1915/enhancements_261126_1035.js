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
  function bookAccuracy(attempt,count){return attempt?'正答率'+Math.round(attempt.accuracy)+'%':'';}
  function renderBookDirectory(){
    const book=D.getBooks().find(b=>b.id===D.getState().activeBookId);if(!book)return;
    const defs=D.getBookPapers();
    bookPaperRows.forEach((row,index)=>{
      const paper=defs[index];if(!paper)return;
      const attempts=D.getBookAttempts(book.id,paper.id),last=attempts.at(-1);
      const displayName=D.getBookPaperLabel(book.id,paper.id);
      const key='book:'+book.id+':'+paper.id;
      const draft=D.getLearningDraft(key);
      row.dataset.bookPaper=paper.id;
      row.dataset.bookAction=book.expired||last&&!draft?'report':'start';
      const label=bookAccuracy(last,attempts.length);
      const primary=book.expired&&!last?'':book.expired||last&&!draft
        ? '<button class="directory-do answer-review" type="button" data-book-action="report" data-open-result>我的作答</button>'
        : '<button class="directory-do'+(draft?' demo-resume-action':' demo-start-action')+'" type="button" data-book-action="start">'+(draft?'继续作答':'去作答')+'</button>';
      if(row.matches('.directory-action-row')){
        const action=$('.directory-do',row);
        action.hidden=book.expired&&!last;action.textContent=book.expired||last&&!draft?'我的作答':draft?'继续作答':'去作答';
        action.classList.toggle('answer-review',row.dataset.bookAction==='report');action.classList.toggle('demo-resume-action',!book.expired&&!last&&!!draft);action.classList.toggle('demo-start-action',!book.expired&&!last&&!draft);
        if(row.dataset.bookAction==='report')action.setAttribute('data-open-result','');else action.removeAttribute('data-open-result');
        const name=$('.directory-name',row);if(name){name.textContent=displayName;name.setAttribute('title',displayName);}
        let tag=$('.directory-accuracy',row);
        if(label&&!tag){tag=document.createElement('span');tag.className='directory-accuracy';row.insertBefore(tag,action);}
        if(tag){tag.textContent=label;tag.hidden=!label;}
        return;
      }
      row.innerHTML='<span class="directory-child-label"><span class="directory-child-name" title="'+esc(displayName)+'">'+esc(displayName)+'</span>'+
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
    screen?.classList.remove('demo-book-expired');
    bookPaperRows.forEach(row=>row.classList.remove('demo-expired-task'));
    $('.book-directory',screen)?.classList.remove('demo-expired-papers');
  }
  function startBookPaper(bookId,paperId,fresh=false){
    const paper=D.getBookPapers().find(p=>p.id===paperId);if(!paper)return;
    if(D.isBookExpired(bookId)){notify('书籍已过期，无法作答');return;}
    if(D.getBookAttempts(bookId,paperId).length){openBookReport(bookId,paperId);return;}
    if(fresh)D.discardLearningDraft('book:'+bookId+':'+paperId);
    startExerciseSession({bookId,bookPaperId:paperId,title:D.getBookPaperLabel(bookId,paperId),
      mode:'normal',questions:paper.questions,returnView:'book-learning'});
  }
  function openBookReport(bookId,paperId,attemptId=null,fromHistory=false){
    const paper=D.getBookPapers().find(p=>p.id===paperId);if(!paper)return;
    storeWriting=true;
    try{D.selectBook(bookId);}finally{storeWriting=false;}
    const attempts=D.getBookAttempts(bookId,paperId);
    const attempt=attempts.at(-1);
    if(!attempt){openDemoBook(bookId);return;}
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
  function openBookHistory(){ return; /* retired */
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
  function expirationBadge(expired){return '';}
  function syncTaskExpirationTitle(expired){
    if(!practiceCardTitle)return;
    let row=practiceCardTitle.parentNode;
    if(!row.classList.contains('demo-book-title-row')){row=document.createElement('span');row.className='demo-book-title-row';practiceCardTitle.parentNode.insertBefore(row,practiceCardTitle);row.appendChild(practiceCardTitle);}
    let badge=$('.demo-book-badge',row);
    if(badge)badge.remove();
  }
  // Both book locations use the same content; only the directory summary adds accuracy.
  function expiryDateMarkup(book){return '<span class="demo-expiry-date"><img class="demo-calendar" src="assets/ui/calendar_261204_1200.svg" alt="" aria-hidden="true">'+(book.expired?'已过期':'有效期至 '+esc(dateShort(book.expiresAt).slice(0,10)))+'</span>';}
  function bookCardContent(book, summary=false){
    const b={...book,...D.getBookStats(book.id)};
    return `<span class="book-cover-frame"><img class="book-cover${b.expired?' demo-expired-cover':''}" src="assets/books/listening-advanced-g1b.jpg" alt="听力进阶书封"></span><span class="book-info"><span class="demo-book-title-row"><span class="book-name" title="${esc(b.title)}">${esc(b.title)}</span>${expirationBadge(b.expired)}</span><span class="demo-book-meta">${expiryDateMarkup(b)}</span><span class="book-progress" aria-label="已学 ${b.learned}/${b.total}"><span class="book-progress-track"><span class="book-progress-fill" style="width:${b.total?b.learned/b.total*100:0}%"></span></span><span class="book-progress-meta">已学${b.learned}/${b.total}</span></span></span>`+
      (summary?(b.learned?`<span class="book-progress-meta book-accuracy-tag accuracy-good">正答率${Math.round(b.accuracy||0)}%</span>`:''):`<span class="book-action">${b.expired?'查看详情':'学习此书'}</span>`);
  }
  function renderBooks(category=bookCategory){
    bookCategory=category==='purchased'?'purchased':'active';
    const stack=$('.books-screen .books-stack');if(!stack)return;
    const tabs=$$('.books-screen .books-tab');
    tabs.forEach((tab,i)=>{const cat=i?'purchased':'active';tab.dataset.bookCategory=cat;tab.classList.toggle('active',cat===bookCategory);tab.setAttribute('aria-selected',String(cat===bookCategory));tab.textContent=(i?'历史书籍':'我的书籍')+'（'+D.getBooks(cat).length+'）';});
    let list=$('.demo-books-list',stack);
    if(!list){$$('.books-card',stack).forEach(card=>card.remove());list=document.createElement('section');list.className='demo-books-list';list.setAttribute('aria-label','书籍列表');stack.appendChild(list);}
    list.innerHTML=D.getBooks(bookCategory).map(book=>`<button class="books-card book-item demo-book-card" type="button" data-demo-book="${esc(book.id)}" aria-label="${esc(book.title)}">${bookCardContent(book)}</button>`).join('');
  }
  function syncBookSummary(){
    const book=D.getBooks().find(b=>b.id===D.getState().activeBookId);if(!book)return;
    const card=$('.book-learning-screen .learn-summary-card');if(!card)return;
    card.classList.add('demo-book-card');card.innerHTML=bookCardContent(book,true);
    card.setAttribute('aria-label',book.title);card.dataset.demoBookId=book.id;
  }

  function openDemoBook(id){
    displaySimilarBundle(null);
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
    const id=session?.bookOptions?.bookId||report?.bookId||training?.source?.bookId||D.getTask(context?.taskId||report?.taskId||training?.source?.taskId)?.bookId;
    return id&&D.isBookExpired(id)?id:null;
  }

  const canonical = {};
  for (let q = 1; q <= 20; q++) {
    const unit = getQuestionUnitByNumber(q);
    const titleNode = $$('.exercise-question-title > span', unit || document).find(n => !n.classList.contains('exercise-question-index') && !n.classList.contains('similar-question-cn-inline'));
    canonical[q] = {title:titleNode?.textContent.trim() || `第${q}题`, options:[],titleNode};
    $$('.exercise-option', unit || document).forEach((node, i) => {
      const choice = $('strong', node)?.textContent.trim() || 'ABC'[i];
      node.dataset.canonicalChoice = choice;
      canonical[q].options.push({choice, text:getExerciseOptionText(node), node});
    });
  }
  const similarBank=window.StudentSimilarBank||{gaokao:[],bookPoints:{},bookAudio:[]};
  let similarTimelineBackup=null,similarContentKey=null;
  const similarVisited=new Map();
  const similarSourceGroup=document.createElement('div');similarSourceGroup.className='study-settings-group demo-similar-group';similarSourceGroup.hidden=true;
  similarSourceGroup.innerHTML='<p class="study-settings-label">同类题来源</p><div class="study-settings-options mode-options demo-similar-options" role="group" aria-label="同类题来源"><button class="study-settings-radio" type="button" data-similar-source="gaokao">高考</button><button class="study-settings-radio" type="button" data-similar-source="book">本书</button></div>';
  const settingsSheet=$('.study-settings-sheet');settingsSheet?.insertBefore(similarSourceGroup,$('.study-settings-group',settingsSheet));
  const similarEmpty=document.createElement('div');similarEmpty.className='demo-similar-empty';similarEmpty.hidden=true;$('.exercise-screen')?.appendChild(similarEmpty);
  const similarCountNote=document.createElement('p');similarCountNote.className='demo-similar-count-note';similarCountNote.hidden=true;$('.exercise-stage-questions')?.insertBefore(similarCountNote,$('.exercise-stage-questions')?.firstChild);
  function similarBundle(){return training?.similarBundle||report?.attempt?.similarBundle||null;}
  function correctFor(q){return similarBundle()?.questions?.find(x=>x.slot===Number(q))?.correct||exerciseCorrectAnswers[q];}
  function rootSimilarOwner(value){let source=value;while(source?.parentReport)source=source.parentReport;return source;}
  function similarOwnerKey(value){const root=rootSimilarOwner(value);return root?.taskId?'task:'+root.taskId+':'+root.paperId:'book:'+root?.bookId+':'+root?.bookPaperId;}
  function bookSimilarCandidates(source){
    const root=rootSimilarOwner(source),taskBook=D.getTask(root?.taskId)?.bookId,book=D.getBooks().find(x=>x.id===(root?.bookId||taskBook)),paperName=root?.taskId?D.getPaper(root.taskId,root.paperId)?.title:D.getBookPapers().find(x=>x.id===root?.bookPaperId)?.title;
    return Object.entries(canonical).map(([number,data])=>{
      const slot=Number(number),material=slot<=5?slot:slot<=7?6:slot<=9?7:slot<=12?8:slot<=16?9:10,audio=similarBank.bookAudio.find(x=>x.textNo===material),translationMeta=typeof analysisQuestionMeta!=='undefined'?analysisQuestionMeta[slot]:null;
      return {id:'book-q-'+slot,group:'book-material-'+material,originalSlot:slot,title:data.title,translation:translationMeta?.questionTranslation||'',options:data.options.map(o=>({choice:o.choice,text:o.text,translation:translationMeta?.options?.[o.choice]||''})),correct:exerciseCorrectAnswers[slot],point:similarBank.bookPoints[slot]||'其他',questionType:slot<=5?'短对话':slot>=17?'独白':'长对话',source:[book?.title,paperName].filter(Boolean).join(' · '),audio:audio?{src:audio.audioPath,clipStart:0,duration:Math.max(...audio.segments.map(x=>x.end))+.1,segments:audio.segments,translationGroups:audio.translationGroups}:null};
    }).filter(q=>q.audio);
  }
  function makeSimilarBundle(source,baseQuestion,sourceKind='gaokao',resetVisited=false){
    const ownerKey=similarOwnerKey(source),basePoint=similarBank.bookPoints[baseQuestion]||source?.attempt?.similarBundle?.point||'其他';
    const all=sourceKind==='gaokao'?similarBank.gaokao:bookSimilarCandidates(source);
    const completed=new Set(Object.values(D.getState().learningDrafts).flatMap(value=>{const saved=value.report?.attempt?.similarBundle;return saved?.ownerKey===ownerKey&&saved.sourceKind===sourceKind?saved.questions.map(q=>q.id):[];}));
    const visitKey=ownerKey+':'+basePoint+':'+sourceKind,seen=resetVisited?new Set():similarVisited.get(visitKey)||new Set();similarVisited.set(visitKey,seen);
    const candidates=all.filter(q=>q.questionType==='短对话'&&q.point===basePoint&&!(sourceKind==='book'&&q.originalSlot===baseQuestion)&&!completed.has(q.id)&&!seen.has(q.id));
    if(candidates.length<3){const fallback=similarBank.simulated?.[basePoint]||[];for(const q of fallback){if(candidates.length>=3)break;candidates.push({...q,id:sourceKind+':'+q.id,source:(sourceKind==='book'?'本书':'高考')+'同考点 · Demo模拟题'});}}
    const questions=candidates.slice(0,3).map((q,i)=>({...clone(q),slot:i+1}));
    questions.forEach(q=>seen.add(q.id));
    return {id:sid(),baseQuestion,ownerKey,point:basePoint,sourceKind,requestedCount:3,questions,audio:questions[0]?.audio||null,canSwap:false};
  }

  function setSimilarTimeline(next){
    exerciseAudioTimeline.duration=next.duration;exerciseAudioTimeline.sequence=clone(next.sequence||[]);
    if(typeof timelineCues!=='undefined'){timelineCues.splice(0,timelineCues.length,...clone(next.cues||[]));exerciseAudioTimeline.cues=timelineCues;}else exerciseAudioTimeline.cues=clone(next.cues||[]);
    if(typeof materialCues!=='undefined')materialCues.splice(0,materialCues.length,...clone((next.cues||[]).filter(x=>x.kind==='material')));
  }
  function displaySimilarBundle(bundle){
    if(similarContentKey===(bundle?.id||null))return;
    $$('.demo-similar-meta,.demo-similar-source,.demo-similar-stamp').forEach(n=>n.remove());
    for(const data of Object.values(canonical)){
      data.titleNode.textContent=data.title;
      for(const o of data.options)o.node.innerHTML='<strong>'+o.choice+'</strong>'+esc(o.text);
    }
    if(!bundle){if(similarTimelineBackup){setSimilarTimeline(similarTimelineBackup);similarTimelineBackup=null;}similarContentKey=null;similarEmpty.hidden=true;return;}
    if(!similarTimelineBackup)similarTimelineBackup=clone(exerciseAudioTimeline);
    similarContentKey=bundle.id;
    for(const q of bundle.questions){const data=canonical[q.slot];if(!data)continue;data.titleNode.textContent=q.title;const label=document.createElement('small');label.className='demo-similar-source';label.textContent=q.source;data.titleNode.appendChild(label);for(const o of q.options){const node=data.options.find(x=>x.choice===o.choice)?.node;if(node)node.innerHTML='<strong>'+o.choice+'</strong>'+esc(o.text);}}
    const qs=bundle.questions.map(q=>q.slot),sequence=[],cues=[];
    let duration=0;
    for(const group of [...new Set(bundle.questions.map(q=>q.group))]){
      const members=bundle.questions.filter(q=>q.group===group),first=members[0].slot,audio=members[0].audio||bundle.audio;
      const section=first<=5?'first':'second',material=first<=5?first:first<=7?6:first<=9?7:first<=12?8:first<=16?9:10;
      const questions=members.map(q=>q.slot),start=duration;duration+=audio?.duration||0;
      sequence.push({type:'audio',kind:'english',section,material,questions,src:audio?.src,clipStart:audio?.clipStart||0,duration:audio?.duration||0,start,end:duration,repeat:1});
      const secondStart=duration;duration+=audio?.duration||0;sequence.push({type:'audio',kind:'english',section,material,questions,src:audio?.src,clipStart:audio?.clipStart||0,duration:audio?.duration||0,start:secondStart,end:duration,repeat:2});
      cues.push({kind:'material',label:'同类题',section,material,questions,start,englishStart:start,end:duration});
    }
    setSimilarTimeline({duration,sequence,cues});
    similarEmpty.hidden=qs.length>0;similarEmpty.textContent=bundle.sourceKind==='book'?'本书暂无其他同考点短对话，可在学习设置中切换来源':'暂无其他高考同考点短对话，可在学习设置中切换来源';
  }
  function syncSimilarUi(){
    const bundle=similarBundle(),active=currentView==='exercise'&&training?.kind==='similar';
    app.classList.toggle('demo-similar-mode',!!bundle);app.classList.toggle('demo-similar-empty-mode',!!bundle&&!bundle.questions.length);
    similarSourceGroup.hidden=!active;
    similarCountNote.hidden=!active||!bundle?.questions.length||bundle.questions.length>=3;similarCountNote.textContent='当前来源同考点短对话不足3道，本轮共'+(bundle?.questions.length||0)+'道';
    $$('[data-similar-source]',similarSourceGroup).forEach(b=>{const selected=b.dataset.similarSource===(bundle?.sourceKind||D.getState().settings.similarSource||'gaokao');b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});
    if(!bundle?.questions.length&&bundle&&session){exerciseBottomNext.hidden=true;exerciseSubmitButtons.forEach(b=>b.disabled=true);}
  }
  function changeSimilar(sourceKind=null){
    if(training?.kind!=='similar'||!session||session.ended)return;
    const old=training.similarBundle;if(!old||!sourceKind||sourceKind===old.sourceKind)return;
    const replace=()=>{
      const savedTraining=clone(training),source=savedTraining.source,kind=sourceKind||old.sourceKind;
      pauseExerciseTimeline();report=source;training=null;session=null;activeLearningKey=null;
      storeWriting=true;try{D.updateSettings({similarSource:kind});}finally{storeWriting=false;}
      startTraining('similar',null,{baseQuestion:old.baseQuestion,sourceKind:kind,retainVisited:!sourceKind,forceNew:true,returnView:savedTraining.returnView,returnQuestion:savedTraining.returnQuestion});
    };
    if(Object.keys(currentAnswers()).length){const saved=captureDialogState();modal('更换将不保留当前未提交的答案，是否更换？','',[{label:'取消',run:()=>restoreDialogState(saved)},{label:'确认更换',kind:'primary',run:replace}],saved);}else replace();
  }
  const materialCueOriginal = new Map($$('.exercise-material-cue').map(node=>[node,node.textContent]));
  const questionParentOrder=new Map();
  for(let q=1;q<=20;q++){const parent=getQuestionUnitByNumber(q)?.parentNode;if(parent&&!questionParentOrder.has(parent))questionParentOrder.set(parent,[...parent.children]);}
  function applyRecordedQuestionOrder(){
    questionParentOrder.forEach((children,parent)=>children.forEach(child=>parent.appendChild(child)));
    if(training)for(const q of activeQuestionSet){const unit=getQuestionUnitByNumber(q);if(unit?.parentNode)unit.parentNode.appendChild(unit);}
    $$('.demo-similar-meta').forEach(footer=>footer.parentNode?.appendChild(footer));
  }
  const resultHeader = $('.result-nav');
  const historyButton = document.createElement('button');
  historyButton.type = 'button'; historyButton.className = 'assignment-history-link demo-result-history'; historyButton.dataset.openAttemptHistory=''; historyButton.textContent = '作答记录';
  resultHeader?.lastElementChild?.replaceWith(historyButton);
  const historySlot=document.createElement('span');historySlot.className='demo-result-history-slot';historySlot.setAttribute('aria-hidden','true');
  function syncResultHistory(){historyButton.hidden=true;if(historyButton.parentNode)historyButton.replaceWith(historySlot);}
  const retake = document.createElement('button');
  retake.type='button'; retake.className='result-action demo-retake';
  retake.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2.64 6.36M3 3v8h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span data-retake-label>重新作答</span>';
  retake.hidden=true;
  const redoIcon=$('svg',resultReviewButton),priorRetakeIcon=$('svg',retake);if(redoIcon&&priorRetakeIcon)redoIcon.replaceWith(priorRetakeIcon.cloneNode(true));
  $('.result-actions')?.classList.add('demo-result-actions');
  const historyView = document.createElement('main');
  historyView.className='screen view practice-detail-screen assignment-history-screen demo-history-screen'; historyView.dataset.view='answer-history';
  historyView.innerHTML='<section class="assignment-top"><div class="status"><span>9:41</span><span class="status-icons"><span class="signal"><i></i><i></i><i></i><i></i></span>Wi-Fi<span class="battery"><i></i></span></span></div><div class="assignment-nav"><button type="button" class="assignment-history-back demo-history-back" aria-label="返回成绩单"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h1 class="assignment-title">作答记录</h1><span aria-hidden="true"></span></div></section><section class="demo-history-summary"></section><section class="book-directory practice-paper-list demo-history-list" aria-label="作答记录列表"></section>';
  // History page is retired; never mounted.
  historyButton.addEventListener('click',event=>{stop(event);openHistory();});
  const modalLayer = document.createElement('div'); modalLayer.className='demo-modal-layer'; modalLayer.hidden=true;
  $('.app')?.appendChild(modalLayer);
  const classView=document.createElement('main');classView.className='screen view demo-class-screen';classView.dataset.view='my-class';
  const classAvatars=["assets/ui/class_avatar_1_261204_1229.svg", "assets/ui/class_avatar_2_261204_1229.svg", "assets/ui/class_avatar_3_261204_1229.svg", "assets/ui/class_avatar_4_261204_1229.svg", "assets/ui/class_avatar_5_261204_1229.svg", "assets/ui/class_avatar_6_261204_1229.svg"];
  const classPeopleIcon='<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M21 27H4v-3c0-5 3-7 8-7s9 2 9 7v3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M22 17c4 .3 7 2.5 7 7v3h-5M21 5a6 6 0 0 1 0 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="12.5" cy="10" rx="5" ry="6" stroke="currentColor" stroke-width="1.6"/></svg>';
  classView.innerHTML='<section class="assignment-top"><div class="status"></div><div class="assignment-nav"><button type="button" class="assignment-history-back" data-class-back aria-label="返回我的"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 4-8 8 8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h1 class="assignment-title">我的班级</h1><span aria-hidden="true"></span></div></section><section class="demo-class-overview" aria-label="班级信息"><img class="demo-class-school-art" src="assets/ui/class_school_261204_1229.svg" alt="" aria-hidden="true"><h2 class="demo-class-school"></h2><p class="demo-class-count">'+classPeopleIcon+'<span></span></p></section><h2 class="demo-class-section-title"><span class="demo-class-section-icon">'+classPeopleIcon+'</span>成员列表</h2><ul class="demo-class-members" aria-label="班级成员"></ul>';
  $('.status',classView).innerHTML=$('[data-view="me"] .status').innerHTML;
  app.insertBefore(classView,$('.nav'));
  function renderClass(){
    const room=D.getClassroom(),members=room.members;
    $('.assignment-title',classView).textContent=room.className||room.name;
    $('.demo-class-school',classView).textContent=room.school||room.name;
    $('.demo-class-count span',classView).textContent=members.length+'人';
    $('.demo-class-members',classView).setAttribute('aria-label',room.name+'，成员列表');
    $('.demo-class-members',classView).innerHTML=members.length?members.map((m,i)=>'<li class="demo-class-member"><img class="demo-class-avatar" src="'+classAvatars[i%classAvatars.length]+'" alt="" aria-hidden="true"><span class="demo-class-member-name">'+esc(m.name)+'</span></li>').join(''):'<li class="demo-class-empty">暂无成员</li>';
  }
  function openClass(){renderClass();classView.scrollTop=0;showView('my-class');syncRoute('my-class',null,null);}

  // Local prototype feedback: no remote request or email is sent.
  const feedbackView=document.createElement('main');feedbackView.className='screen view demo-feedback-screen';feedbackView.dataset.view='feedback';
  feedbackView.innerHTML='<section class="assignment-top"><div class="status"></div><div class="assignment-nav"><button type="button" class="assignment-history-back" data-feedback-back aria-label="返回我的"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 4-8 8 8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h1 class="assignment-title">投诉与反馈</h1><span></span></div></section><form class="demo-feedback-form" novalidate><section class="demo-feedback-card demo-feedback-content"><label for="demo-feedback-text">反馈内容</label><textarea id="demo-feedback-text" placeholder="请输入您的投诉内容或建议…" aria-describedby="demo-feedback-text-error"></textarea><p id="demo-feedback-text-error" class="demo-feedback-error" role="alert" hidden>请输入反馈内容</p></section><section class="demo-feedback-card demo-feedback-contact"><label for="demo-feedback-email">联系邮箱</label><input id="demo-feedback-email" type="email" inputmode="email" autocomplete="email" placeholder="请输入您的邮箱" aria-describedby="demo-feedback-email-error"><p id="demo-feedback-email-error" class="demo-feedback-error" role="alert" hidden>邮箱格式不正确，请重新输入</p></section><button class="demo-feedback-submit" type="submit">提交</button></form><div class="demo-feedback-success" hidden><div role="status" aria-live="polite"><svg width="50" height="50" viewBox="0 0 50 50" fill="none" aria-hidden="true"><circle cx="25" cy="25" r="22" stroke="white" stroke-width="2.6"/><path d="m14 25 8 8 15-16" stroke="white" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><strong>提交成功</strong></div></div>';
  $('.status',feedbackView).innerHTML=$('[data-view="me"] .status').innerHTML;app.insertBefore(feedbackView,$('.nav'));
  let feedbackSuccessTimer=null;
  const feedbackText=$('#demo-feedback-text',feedbackView),feedbackEmail=$('#demo-feedback-email',feedbackView),feedbackSuccess=$('.demo-feedback-success',feedbackView),feedbackSubmit=$('.demo-feedback-submit',feedbackView);
  function clearFeedbackSuccess(){clearTimeout(feedbackSuccessTimer);feedbackSuccess.hidden=true;feedbackSubmit.disabled=false;}
  function openFeedback(){clearFeedbackSuccess();showView('feedback');syncRoute('feedback',null,null);feedbackView.scrollTop=0;}
  $('.demo-feedback-form',feedbackView).addEventListener('submit',event=>{
    event.preventDefault();if(feedbackSubmit.disabled)return;
    const missing=!feedbackText.value.trim(),invalid=!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(feedbackEmail.value.trim());
    $('#demo-feedback-text-error',feedbackView).hidden=!missing;$('#demo-feedback-email-error',feedbackView).hidden=!invalid;
    feedbackText.setAttribute('aria-invalid',String(missing));feedbackEmail.setAttribute('aria-invalid',String(invalid));
    if(missing||invalid){(missing?feedbackText:feedbackEmail).focus();return;}
    feedbackText.blur();feedbackEmail.blur();feedbackSuccess.hidden=false;feedbackSubmit.disabled=true;
    feedbackSuccessTimer=setTimeout(()=>{clearFeedbackSuccess();feedbackText.value='';feedbackEmail.value='';showView('me');},2200);
  });
  for(const [input,error] of [[feedbackText,'#demo-feedback-text-error'],[feedbackEmail,'#demo-feedback-email-error']])input.addEventListener('input',()=>{input.setAttribute('aria-invalid','false');$(error,feedbackView).hidden=true;});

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

  let modalReturnState=null;
  function captureDialogState(){
    return {view:currentView,sessionId:session?.sessionId||null,timerRunning:!!session?.activeAt,
      audioPlaying:Boolean(exerciseTimelinePlaying),busy,opener:document.activeElement,
      answerOpen:!!$('.exercise-answer-drawer.open'),settingsOpen:!!$('.study-settings-drawer.open'),
      wordOpen:!!$('.analysis-word-drawer.open')};
  }
  function restoreDialogState(saved){
    if(!saved||currentView!==saved.view)return;
    if(saved.sessionId&&session?.sessionId!==saved.sessionId)return;
    if(session?.ended||blockedExpiredBook())return;
    busy=saved.busy;
    if(saved.timerRunning)runTimer();
    if(saved.audioPlaying&&session&&!session.audioFinished)playExerciseTimeline();
    if(saved.answerOpen&&session&&currentView==='exercise')openAnswerDrawer();
    if(saved.settingsOpen&&canOpenStudySettings())openStudySettingsDrawer();
    const word=$('.analysis-word-drawer');if(saved.wordOpen&&word){word.classList.add('open');word.setAttribute('aria-hidden','false');}
    saved.opener?.focus?.();
  }
  function dismissModal(){
    const saved=modalReturnState;modalReturnState=null;
    modalLayer.hidden=true;modalLayer.innerHTML='';restoreDialogState(saved);
  }
  function modal(title, text, actions, returnState=captureDialogState()) {
    modalReturnState=returnState;
    if(currentView==='exercise'&&session){stopTimer();pauseExerciseTimeline();}
    closeShowcaseDirectory();closeAnswerDrawer();closeStudySettingsDrawer();
    if(typeof closeAnalysisWordDrawer==='function')closeAnalysisWordDrawer();
    modalLayer.hidden=false;
    modalLayer.innerHTML=`<section class="demo-modal${text?'':' demo-exit-modal'}" role="alertdialog" aria-modal="true" aria-label="${esc(title)}"><h2 class="demo-modal-title">${esc(title)}</h2>${text?`<div class="demo-modal-text">${esc(text).replaceAll('\n','<br>')}</div>`:''}<div class="demo-modal-actions">${actions.map((a,i)=>`<button type="button" class="demo-btn ${esc(a.kind || 'secondary')}" data-modal-action="${i}">${esc(a.label)}</button>`).join('')}</div></section>`;
    $$('[data-modal-action]',modalLayer).forEach(b=>b.onclick=()=>{const action=actions[Number(b.dataset.modalAction)],saved=modalReturnState;modalReturnState=null;modalLayer.hidden=true;modalLayer.innerHTML='';if(action.run)action.run();else restoreDialogState(saved);});
    $('[data-modal-action]',modalLayer)?.focus();
  }
  document.addEventListener('click',event=>{
    // Capture before other controls so dismissing never clicks through or confirms an action.
    if(!modalLayer.hidden&&!event.target.closest('.demo-modal')){stop(event);dismissModal();return;}
    for(const [rootSelector,sheetSelector,close] of [
      ['.analysis-word-drawer','.analysis-word-sheet',()=>{if(typeof closeAnalysisWordDrawer==='function')closeAnalysisWordDrawer();else{const n=$('.analysis-word-drawer');n?.classList.remove('open');n?.setAttribute('aria-hidden','true');}}],
      ['.study-settings-drawer','.study-settings-sheet',()=>closeStudySettingsDrawer()],
      ['.exercise-answer-drawer','.exercise-answer-sheet',()=>closeAnswerDrawer()]
    ]){
      if($(rootSelector)?.classList.contains('open')&&!event.target.closest(sheetSelector)){stop(event);close();return;}
    }
  },true);
  function notify(text) { modal(text==='书籍已过期'?text:'提示',text==='书籍已过期'?'':text,[{label:'我知道了',kind:'primary'}]); }
  function task() { return context ? D.getTask(context.taskId) : null; }
  function paper() { return context ? D.getPaper(context.taskId,context.paperId) : null; }
  function status() { return context ? D.paperStatus(context.taskId,context.paperId) : null; }
  function syncPresentation(){
    const owner=context||report,bundle=similarBundle();
    window.StudentPaperPresentation?.activatePaper(bundle?{id:bundle.id,presentationNumbers:Object.fromEntries(bundle.questions.map((q,i)=>[q.slot,i+1]))}:owner?.taskId?D.getPaper(owner.taskId,owner.paperId):null);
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
  function isManagedExam() { return Boolean(session && !training && task()?.mode==='exam'); }
  function currentAnswers() { return Object.fromEntries(activeQuestionSet.filter(q=>getSelectedChoice(q)).map(q=>[q,getSelectedChoice(q)])); }
  function sid() { return `answer-${Date.now()}-${Math.random().toString(36).slice(2,9)}`; }
  function syncRoute(entry, taskId=context?.taskId, paperId=context?.paperId, extra={}) {
    try {
      const url=new URL(location.href);
      ['entry','task','paper','attempt','historical','resume','bookPaper','afterRedo','book','category','question','source'].forEach(key=>url.searchParams.delete(key));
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
    const sequence=exerciseAudioTimeline.sequence||[];
    const bookmark=session.audioBookmark||window.StudentResumePolicy.bookmark(sequence,Number(session.position)||0);
    const recording=window.StudentResumePolicy.locate(sequence,bookmark);
    const savedSection=recording?.questions?.length?getQuestionPageForQuestion(recording.questions[0]):(session.section||'').replace(/^second-(\d+)$/,'material-$1');
    if(recording){session.audioBookmark=bookmark;session.audioFinished=false;session.checkDeadline=null;}
    delete session.position;
    showQuestionSection(savedSection||getQuestionPageForQuestion(activeQuestionSet[0]||1));
    orig.seekExerciseTimeline(recording?.start||0,false,{suppressScroll:true});
  }
  function setOptions(orders = {}) {
    Object.entries(canonical).forEach(([q,data])=>{
      const unit=getQuestionUnitByNumber(Number(q)); if(!unit)return;
      const options=data.options; const parent=options[0]?.node.parentNode; if(!parent)return;
      const order=orders[q] || options.map(o=>o.choice);
      order.forEach((choice,index)=>{ const o=options.find(x=>x.choice===choice);if(!o)return;parent.appendChild(o.node);const strong=$('strong',o.node);if(strong)strong.textContent='ABC'[index]; });
    });
  }
  function optionOrderOwner(){
    if(training)return 'training:'+training.kind+':'+similarOwnerKey(training.source)+':q'+(training.similarBundle?.baseQuestion||0);
    const book=session?.bookOptions;
    if(book?.bookId)return 'book:'+book.bookId+':'+book.bookPaperId;
    return context?'task:'+context.taskId+':'+context.paperId:(activeLearningKey||'standalone');
  }
  function freshOrders(random) {
    if(!random)return Object.fromEntries(activeQuestionSet.map(q=>[q,['A','B','C']]));
    return window.StudentOptionOrder.fresh(activeQuestionSet,D.getOptionOrderHistory(optionOrderOwner()));
  }
  function rememberOptionOrders(){
    const orders=Object.fromEntries(activeQuestionSet.map(q=>[q,$$('.exercise-option',getQuestionUnitByNumber(q)).map(n=>n.dataset.canonicalChoice)]));
    const wasWriting=storeWriting;storeWriting=true;
    try{D.saveOptionOrderHistory(optionOrderOwner(),orders);}finally{storeWriting=wasWriting;}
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
    if(session?.ended || blockedExpiredBook() || !modalLayer.hidden)return;
    const unit=option.closest('.exercise-question-item')||option.closest('.exercise-question-card');if(!unit)return;
    $$('.exercise-option',unit).forEach(o=>o.classList.remove('selected','feedback-correct','feedback-wrong'));
    option.classList.add('selected');unit.classList.remove('needs-answer');
    const card=unit.closest('.exercise-question-card');card?.classList.remove('needs-answer');
    updateAnswerCardState();saveCurrent(true);
  };
  getAnalysisQuestionData = function(q) {
    const item=similarBundle()?.questions?.find(x=>x.slot===Number(q)),data=item||canonical[q];
    const order=$$('.exercise-option',getQuestionUnitByNumber(Number(q))).map(n=>n.dataset.canonicalChoice);
    return {question:q,title:data?.title||`第${q}题`,...window.StudentOptionOrder.present(data?.options||[],order,getSelectedChoice(q),correctFor(q))};
  };
  const originalExerciseTranslation=renderSimilarQuestionTranslation;
  renderSimilarQuestionTranslation=function(unit,q){
    const item=similarBundle()?.questions.find(x=>x.slot===Number(q)),meta=analysisQuestionMeta,old=meta[q];
    if(item)meta[q]={questionTranslation:item.translation||'',options:Object.fromEntries(item.options.map(o=>[o.choice,o.translation||'']))};
    try{return originalExerciseTranslation(unit,q);}finally{if(item)meta[q]=old;}
  };
  const originalAnalysisStrip=renderAnalysisStrip;
  renderAnalysisStrip=function(){if(!similarBundle())return originalAnalysisStrip();if(!analysisStrip)return;analysisStrip.innerHTML=activeQuestionSet.map(q=>{const data=getAnalysisQuestionData(q),status=data.selected?(data.selected===data.correct?'correct':'incorrect'):'';return '<button class="analysis-question-dot '+(q===currentAnalysisQuestion?'active ':'')+status+'" type="button" data-analysis-question="'+q+'" aria-label="查看第 '+q+' 题解析">'+q+'</button>';}).join('');};

  function canOpenStudySettings(){return currentView==='exercise';}
  function syncStudySettingsAccess(){
    const allowed=canOpenStudySettings();
    if(exerciseSettingsButton){exerciseSettingsButton.hidden=!allowed;exerciseSettingsButton.disabled=!allowed;}
    if(!allowed)closeStudySettingsDrawer();
  }
  openStudySettingsDrawer=function(){if(!canOpenStudySettings())return false;orig.openStudySettingsDrawer();applySettings();return true;};
  function applySettings(){
    const settings=D.getState().settings;
    studyMode=training?'practice':task()?.mode||'practice';
    shortDialoguePlayCount=isManagedExam()?2:Number(settings.shortDialoguePlayCount||2);
    skipChineseInstructions=!isManagedExam()&&!!settings.skipMainInstruction;
    skipReadingTime=!isManagedExam()&&!!settings.skipReadingTime;
    if(studySkipInstructionToggle)studySkipInstructionToggle.checked=skipChineseInstructions;
    if(studySkipReadingToggle)studySkipReadingToggle.checked=skipReadingTime;
    exerciseSpeedSelect.value=String(settings.speed||1);exerciseAudio.playbackRate=Number(settings.speed||1);
    studySpeedRadios.forEach(r=>r.checked=Number(r.value)===Number(settings.speed||1));
    shortDialoguePlayCountRadios.forEach(r=>r.checked=Number(r.value)===shortDialoguePlayCount);
    studyModeRadios.forEach(r=>r.disabled=true);
    syncStudyModeUi();
    syncStudySettingsAccess();syncSimilarUi();
  }

  shouldSkipTimelineItem = function(item) {
    if(!item)return false;
    if(item.kind==='check')return true;
    if(isManagedExam())return false;
    if(item.kind==='english'&&item.section==='first'&&Number(item.repeat)>shortDialoguePlayCount)return true;
    if(training&&item.questions?.length&&!item.questions.some(q=>activeQuestionSet.includes(q)))return true;
    if(training&&(item.kind==='check'||item.kind==='end'))return true;
    const main=item.kind==='instruction'&&!item.material;
    if(main&&(training||skipChineseInstructions))return true;
    return item.kind==='read'&&skipReadingTime;
  };
  syncStudyModeUi = function() {
    orig.syncStudyModeUi();
    // The old native function hides practice-only groups, including speed in exams.
    // Reapply the current rules after every native refresh, not just on drawer opening.
    $$('.study-settings-group').forEach(g=>{g.hidden=g.contains(studyModeRadios[0])||(training?.kind==='similar'&&g.contains(studySkipInstructionToggle))||(isManagedExam()&&!g.querySelector('[name="study-speed"]'));});
    if(exerciseSpeedSelect)exerciseSpeedSelect.hidden=isManagedExam();
    if(exerciseBottomProgress)exerciseBottomProgress.disabled=isManagedExam();
    syncClipAudioProgress();syncSimilarUi();
  };
  function currentAudioSegment(){
    const raw=Number(getTimelineTime())||0,sequence=exerciseAudioTimeline.sequence||[];
    let item=typeof findTimelineItem==='function'?findTimelineItem(raw):sequence.find(i=>raw>=i.start&&raw<i.end);
    if(!item&&(session?.audioFinished||Number(exerciseAudioTimeline.duration)>0&&raw>=exerciseAudioTimeline.duration))item=[...sequence].reverse().find(i=>i.type==='audio')||sequence.at(-1);
    if(!item&&typeof exerciseTimelineItem!=='undefined')item=exerciseTimelineItem;
    const start=Number(item?.start)||0,total=Math.max(0,Number(item?.duration)||Number(item?.end)-start||0);
    const current=Math.max(0,Math.min(total,raw-start));
    const audio=!!item&&(item.type==='audio'||item.type!=='silence'&&['instruction','english','ding','end'].includes(item.kind));
    return {item,start,total,current,audio};
  }
  function currentPlaybackPolicy(){
    const segment=currentAudioSegment();
    return window.StudentPlaybackPolicy.describe({kind:segment.item?.kind,repeat:segment.item?.repeat,remaining:segment.total-segment.current,total:segment.total,exam:isManagedExam(),ended:!!session?.ended,expired:!!blockedExpiredBook(),finished:!!session?.audioFinished,paused:!exerciseTimelinePlaying});
  }
  function syncClipAudioProgress(){
    const shown=currentView==='exercise'&&!!session;
    app.classList.toggle('demo-clip-audio',shown);
    if(!shown){app.classList.remove('demo-seek-unavailable');return;}
    const {item,total,current}=currentAudioSegment(),percent=total?current/total*100:0,policy=currentPlaybackPolicy();
    const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0');
    app.classList.toggle('demo-seek-unavailable',!policy.showProgress);
    exerciseAudioToggle?.style.setProperty('--audio-progress',policy.showProgress?percent*3.6+'deg':'0deg');
    if(exerciseBottomLabel)exerciseBottomLabel.textContent=policy.label;
    if(exerciseBottomProgress){exerciseBottomProgress.value=String(percent);exerciseBottomProgress.disabled=!policy.canSeek;exerciseBottomProgress.hidden=!policy.showProgress;exerciseBottomProgress.setAttribute('aria-label','当前录音稿音频进度');exerciseBottomProgress.style.setProperty('--clip-progress',percent+'%');}
    const time=$('.exercise-bottom-time');if(time){time.hidden=!policy.showProgress;time.textContent=clock(current)+'/'+clock(total);}
  }
  if(typeof updateExerciseAudioProgress==='function'){
    const nativeProgress=updateExerciseAudioProgress;
    updateExerciseAudioProgress=function(){nativeProgress();syncClipAudioProgress();};
  }
  syncExerciseAudioControl = function() {
    orig.syncExerciseAudioControl();syncClipAudioProgress();
    if(isManagedExam()) {
      exerciseAudioToggle?.classList.toggle('playing',exerciseTimelinePlaying);
      exerciseAudioToggle?.setAttribute('aria-label',exerciseTimelinePlaying?'暂停音频':'继续播放');
      exerciseAudioToggle?.setAttribute('aria-disabled',String(Boolean(session?.audioFinished)||Boolean(session?.ended)));
      if(exerciseBottomProgress)exerciseBottomProgress.disabled=true;if(session?.audioFinished&&exerciseBottomLabel)exerciseBottomLabel.textContent='本次练习完成';
    }
  };

  function selectTab(name) { selectAssignmentTab(name); renderTasks(); showView('assignments'); }
  function cardHTML(t) {
    const name=esc(D.getTaskFullLabel(t.id)||t.title);
    const stats=D.getTaskStats(t.id); const st=D.taskStatus(t.id);
    const expired=D.isBookExpired(t.bookId),book=D.getBooks().find(b=>b.id===t.bookId);
    const complete=stats.total>0&&stats.completed===stats.total;
    const stamp=D.now()<t.startAt?{state:'not_started',label:'未开始'}:complete?{state:'completed',label:'已完成'}:st==='history'?{state:'incomplete',label:'未完成'}:{state:'pending',label:'待完成'};
    return `<button class="books-card book-item practice-task-card" type="button" data-demo-task="${esc(t.id)}" title="${name}"><span class="demo-cover-column"><span class="book-cover-frame"><img class="book-cover${expired?' demo-expired-cover':''}" src="assets/books/listening-advanced-g1b.jpg" alt="听力进阶书封"></span>${expired?'<small class="demo-cover-expired">已过期</small>':''}</span><span class="book-info"><span class="demo-book-title-row"><span class="book-name">${name}</span>${expirationBadge(expired)}</span><span class="book-detail practice-date-lines"><span>开始时间：${esc(dateShort(t.startAt))}</span><span>结束时间：${esc(dateShort(t.endAt))}</span></span><span class="book-progress"><span class="book-progress-track"><span class="book-progress-fill" style="width:${stats.total?stats.completed/stats.total*100:0}%"></span></span><span class="book-progress-meta">完成${stats.completed}/${stats.total}</span></span></span><span class="task-status-stamp task-status-stamp--${stamp.state}" data-task-stamp="${stamp.state}" role="img" aria-label="${stamp.label}"><img src="${stamp.state==='not_started'?'assets/ui/task_stamp_not_started_261204_1321.png':`assets/ui/task_stamp_${stamp.state}_261202_1552.png`}" alt="" aria-hidden="true"><span class="task-status-stamp-label" aria-hidden="true">${stamp.label}</span></span></button>`;
  }
  const taskPaging=Object.fromEntries(['pending','makeup','all'].map(key=>[key,{limit:4,loading:false,generation:0}]));
  let taskGroups={pending:[],makeup:[],all:[]};
  function resetTaskPaging(key=null){for(const k of key?[key]:Object.keys(taskPaging)){const p=taskPaging[k];p.limit=4;p.loading=false;p.generation++;}}
  function renderTaskPanel(key){
    const list=taskGroups[key]||[],page=taskPaging[key],panel=$('[data-assignment-panel="'+key+'"]');if(!panel)return;
    panel.setAttribute('aria-busy',String(page.loading));
    panel.innerHTML=list.length?list.slice(0,page.limit).map(cardHTML).join('')+'<div class="demo-list-progress" role="status" aria-live="polite">'+(page.loading?'加载中':page.limit>=list.length?'已经到最底部啦':'')+'</div>':'<div class="demo-list-empty">暂无任务</div>';
  }
  function loadMoreTasks(){
    if(currentView!=='assignments')return;const key=selectedTab,page=taskPaging[key],list=taskGroups[key]||[];if(!page||page.loading||page.limit>=list.length)return;
    page.loading=true;const generation=page.generation;renderTaskPanel(key);
    setTimeout(()=>{if(page.generation!==generation)return;page.limit+=4;page.loading=false;renderTaskPanel(key);},350);
  }
  $('.assignment-screen')?.addEventListener('scroll',event=>{const screen=event.currentTarget||event.target;if(screen.scrollHeight>0&&screen.scrollTop+screen.clientHeight>=screen.scrollHeight-60)loadMoreTasks();});
  function renderTasks(){
    const tasks=D.getState().tasks.filter(t=>taskIsVisible(t.id)).sort((a,b)=>b.startAt-a.startAt);
    const groups={pending:tasks.filter(t=>D.taskStatus(t.id)==='pending'),makeup:tasks.filter(t=>D.taskStatus(t.id)==='makeup'),all:tasks};taskGroups=groups;
    $$('.assignment-history-link:not(.demo-result-history)').forEach(n=>n.remove());
    let tab=$('[data-assignment-tab="all"]');
    if(!tab){tab=document.createElement('button');tab.className='assignment-tab';tab.type='button';tab.setAttribute('role','tab');tab.dataset.assignmentTab='all';$('.assignment-tabs').append(tab);const panel=document.createElement('section');panel.className='assignment-list assignment-panel practice-task-list';panel.dataset.assignmentPanel='all';$('.assignment-screen').append(panel);}
    for(const [key,list] of Object.entries(groups)){
      const b=$('[data-assignment-tab="'+key+'"]');if(b)b.textContent=({pending:'待完成',makeup:'待补交',all:'全部'})[key]+'（'+list.length+'）';
      renderTaskPanel(key);
    }
    const count=$('.practice-tile.cool .tile-count');if(count)count.textContent=groups.pending.length;
    const late=$('.practice-tile.warm .tile-count');if(late)late.textContent=groups.makeup.length;
    const pendingNote=$('.practice-tile.cool .tile-note');if(pendingNote)pendingNote.textContent=groups.pending.length?'今天的练习还没有完成哦':'待完成清零啦，耶！';
    const makeupNote=$('.practice-tile.warm .tile-note');if(makeupNote)makeupNote.textContent=groups.makeup.length?'逾期的作业还没有补交哦':'没有待补交，真棒！';
    $$('[data-assignment-tab]').forEach(b=>{const active=b.dataset.assignmentTab===selectedTab;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});
    $$('[data-assignment-panel]').forEach(p=>p.hidden=p.dataset.assignmentPanel!==selectedTab);
  }

  function renderTaskDetail(taskId) {
    const t=D.getTask(taskId);if(!t)return;
    if(!taskIsVisible(taskId))return;
    const name=D.getTaskFullLabel(t.id)||t.title;
    for(const element of [practiceDetailTitle,practiceCardTitle]){
      if(!element)continue;
      element.textContent=name;
      element.setAttribute('title',name);
    }
    const expired=D.isBookExpired(t.bookId),book=D.getBooks().find(b=>b.id===t.bookId);
    syncTaskExpirationTitle(expired);
    $('.practice-detail-card .book-cover')?.classList.toggle('demo-expired-cover',expired);
    const cover=$('.practice-detail-card .book-cover-frame');
    if(cover){let column=cover.closest('.demo-cover-column');if(!column){column=document.createElement('span');column.className='demo-cover-column';cover.parentNode.insertBefore(column,cover);column.appendChild(cover);}let note=$('.demo-cover-expired',column);if(expired&&!note){note=document.createElement('small');note.className='demo-cover-expired';note.textContent='已过期';column.appendChild(note);}if(note)note.hidden=!expired;}

    if(practiceStartText)practiceStartText.textContent=`开始时间：${dateShort(t.startAt)}`;
    if(practiceEndText){practiceEndText.textContent=`结束时间：${dateShort(t.endAt)}`;practiceEndText.hidden=false;}
    practicePaperList?.classList.remove('demo-expired-papers');
    const stats=D.getTaskStats(taskId);
    if(practiceProgressText)practiceProgressText.textContent=`完成${stats.completed}/${stats.total}`;
    if(practiceProgressFill)practiceProgressFill.style.width=`${stats.total?stats.completed/stats.total*100:0}%`;
    if(practiceAccuracyText){practiceAccuracyText.hidden=!t.published||!stats.completed;practiceAccuracyText.textContent=t.published?`正答率${Math.round(stats.accuracy||0)}%`:'正答率--';}
    const nextLocked=t.papers.filter(p=>D.paperStatus(taskId,p.id).visible&&D.getPaperUnlockAt(taskId,p.id)>D.now()).sort((a,b)=>D.getPaperUnlockAt(taskId,a.id)-D.getPaperUnlockAt(taskId,b.id))[0];
    const tomorrow=dateShort(D.now()+86400000).slice(0,10);
    if(practicePaperList)practicePaperList.innerHTML=t.papers.map(p=>{
      const ps=D.paperStatus(taskId,p.id);
      if(!ps.visible)return '';
      const resume=ps.canResume;
      const openResult=!resume&&ps.hasAttempt;
      const label=resume?'继续作答':openResult?'我的作答':'去作答';
      const tag=accuracyLabel(ps.latest,ps.attemptCount,taskId,p.id);
      const locked=!expired&&!ps.unlocked;
      const lockMarkup=locked?'<span class="directory-do demo-paper-lock" aria-label="'+(p.id===nextLocked?.id&&dateShort(ps.unlockAt).slice(0,10)===tomorrow?'明日解锁':'未解锁')+'"><img class="demo-lock-icon" src="assets/ui/lock_261204_1838.svg" alt="" aria-hidden="true">'+(p.id===nextLocked?.id&&dateShort(ps.unlockAt).slice(0,10)===tomorrow?'明日解锁':'')+'</span>':'';
      const action=(openResult||resume||ps.canStart)?`<button type="button" class="directory-do ${openResult?'answer-review':resume?'demo-resume-action':'demo-start-action'}" data-demo-paper-action="${openResult?'result':'start'}">${label}</button>`:'';
      return `<div class="directory-child" data-demo-paper="${esc(p.id)}"><span class="directory-child-label"><span class="directory-child-name" title="${esc(D.getPaperLabel(taskId,p.id)||p.title)}">${esc(D.getPaperLabel(taskId,p.id)||p.title)}</span>${tag?`<span class="directory-accuracy">${esc(tag)}</span>`:''}</span><span class="demo-paper-actions">${lockMarkup}${action}</span></div>`;
    }).join('');
  }
  function openTask(taskId){const t=D.getTask(taskId);if(!t||!taskIsVisible(taskId))return;activePracticeTaskKey=taskId;renderTaskDetail(taskId);syncRoute('detail',taskId,context?.taskId===taskId?context.paperId:t.papers[0]?.id);showView('practice-detail');}

  renderPracticeDetail = openTask;
  openPracticeTask = openTask;
  function goToPaperList() { busy=false;session=null;training=null;activeLearningKey=null;modalLayer.hidden=true;pauseExerciseTimeline();if(context)openTask(context.taskId);else showView('book-learning'); }
  function accuracyLabel(attempt){return attempt?'正答率'+Math.round(attempt.accuracy)+'%':'';}
  function openHistory() { return; /* retired */
    if(report?.bookPaperId&&!report.training){openBookHistory();return;}
    if(!report || report.training || report.isBook || !itemIsVisible(report.taskId,report.paperId))return;
    if(!resultFromHistory || !historyReturn){historyReturn=clone(report);if(resultFromHistory)historyReturn.attempt=clone(D.paperStatus(report.taskId,report.paperId).latest||report.attempt);historyOriginFromHistory=false;}
    const list=$('.demo-history-list',historyView); const t=D.getTask(report.taskId);
    const attempts=D.paperStatus(report.taskId,report.paperId).attempts||[];
    const paperState=D.paperStatus(report.taskId,report.paperId);const stats={total:1,completed:paperState.everPassed?1:0,accuracy:paperState.latest?.accuracy??null};
    const summary=$('.demo-history-summary',historyView);
    if(summary)summary.innerHTML=`<section class="books-card book-item learn-summary-card practice-detail-card" aria-label="作答记录详情"><span class="book-cover-frame"><img class="book-cover" src="assets/books/listening-advanced-g1b.jpg" alt="听力进阶书封"></span><span class="book-info"><span class="book-name">${esc(D.getPaperLabel(report.taskId,report.paperId))}</span><span class="book-detail practice-date-lines"><span>开始时间：${esc(dateShort(t.startAt))}</span><span>结束时间：${esc(dateShort(t.endAt))}</span></span><span class="book-progress"><span class="book-progress-track"><span class="book-progress-fill" style="width:${stats.total?stats.completed/stats.total*100:0}%"></span></span><span class="book-progress-meta">完成${stats.completed}/${stats.total}</span>${t.published&&stats.accuracy!==null?`<span class="book-progress-meta book-accuracy-tag accuracy-good">正答率${Math.round(stats.accuracy)}%</span>`:''}</span></span></section>`;
    list.innerHTML=attempts.length?[...attempts].reverse().map((a,i)=>`<button class="directory-child demo-history-row" data-demo-attempt="${esc(a.id)}" type="button" aria-label="查看第${attempts.length-i}次作答的成绩单"><span class="directory-child-label"><span class="directory-child-name"><span class="demo-attempt-ordinal">第${attempts.length-i}次作答</span><span class="demo-attempt-time">${esc(dateShort(a.submittedAt))}${a.late?' · 补交':''}</span></span>${t.published?`<span class="directory-accuracy">正答率${Math.round(a.accuracy)}%</span>`:''}</span></button>`).join(''):'<div class="demo-list-empty">暂无作答记录</div>';
    syncRoute('history',report.taskId,report.paperId);
    showView('answer-history');$('.demo-history-back',historyView)?.focus();
  }
  function restoreAttempt(a) {
    activeQuestionSet=window.StudentOptionOrder.recordedQuestions(a,paper()?.questions||Array.from({length:20},(_,i)=>i+1));
    displaySimilarBundle(a?.similarBundle||null);setOptions(a?.optionOrders||{});restoreExerciseSelections(a?.answers||{});updateVisibleQuestionScope();
  }
  function openReport(taskId,paperId,attemptId=null,fromHistory=false) {
    if(!taskIsVisible(taskId)||!D.getPaper(taskId,paperId)||!D.paperStatus(taskId,paperId).visible)return;
    if(!fromHistory||historyReturn?.taskId!==taskId||historyReturn?.paperId!==paperId){historyReturn=null;historyOriginFromHistory=false;}
    pauseExerciseTimeline();
    context={taskId,paperId};session=null;training=null;activeLearningKey=null;
    const st=D.paperStatus(taskId,paperId); const attempt=st.latest;if(!attempt){openTask(taskId);return;}
    report={taskId,paperId,attempt:attempt||null};resultFromHistory=fromHistory;
    currentExerciseMode='assignment';activeResultTitle=D.getPaperLabel(taskId,paperId)||'我的作答';
    activeAssignmentPassRate=D.getTask(taskId)?.passRate??70;
    syncRoute('result',taskId,paperId,{attempt:attemptId,historical:fromHistory?'1':null});
    restoreAttempt(attempt);renderExerciseResult();showView('exercise-result');
  }
  // A saved book or map result belongs to the view that opened it.
  if(typeof openSavedExerciseResult==='function'){
    openSavedExerciseResult=function(options={}){
      // Compatibility entries may open persisted records only; never synthesize a scorecard.
      if(options.taskId&&options.paperId){openReport(options.taskId,options.paperId);return true;}
      const bookId=options.bookId||(currentView==='book-learning'?D.getState().activeBookId:null);
      const bookPaper=bookId&&D.getBookPapers().find(p=>p.id===options.bookPaperId||p.title===options.title||D.getBookPaperLabel(bookId,p.id)===options.title);
      if(bookPaper){openBookReport(bookId,bookPaper.id);return true;}
      return false;
    };
  }
  renderExerciseResult=function(){
    if(!report?.attempt)return;
    const a=report.attempt,policy=D.resultPolicy(report.taskId,report.paperId,a,{bookId:report.bookId});
    canReviewCurrentResult=policy.canReview;currentExerciseMode=report.isBook?'normal':'assignment';
    $('.result-title').textContent='我的成绩单';resultScore.textContent=a.score;
    $('.result-score > span').textContent='/'+(a.totalScore||30)+'分';
    resultRank.textContent='正答率'+Math.round(a.accuracy)+'%';
    resultCorrect.innerHTML=a.correctCount+'<span class="metric-unit">题</span>';
    resultWrong.innerHTML=a.wrongCount+'<span class="metric-unit">题</span>';
    resultTime.innerHTML=formatResultTimeMarkup(a.elapsedSeconds||0);
    resultAnswerNumbers.forEach(b=>{const q=Number(b.dataset.resultJump),choice=a.answers[q];b.classList.toggle('practice-question-hidden',!activeQuestionSet.includes(q));b.classList.toggle('correct',choice===correctFor(q));b.classList.toggle('incorrect',choice!==correctFor(q));b.classList.remove('demo-result-neutral');const index=a.optionOrders?.[q]?.indexOf(choice);b.innerHTML='<span class="result-answer-index">'+q+'</span><span class="result-answer-choice">'+(index>=0?'ABC'[index]:choice||'--')+'</span>';});
    resultReviewLabel.textContent='错题重做';resultReviewButton.hidden=!policy.canReview;
    resultReviewButton.disabled=false;resultAnalysisButton.hidden=!policy.canReview;retake.hidden=true;
    syncResultHistory(false);app.classList.remove('assignment-retake-result','no-review');syncPresentation();
  };
  function refreshDerivedViews(){
    renderTasks();renderBooks();syncBookSummary();renderBookDirectory();
    if(D.getTask(activePracticeTaskKey))renderTaskDetail(activePracticeTaskKey);
    if(report&&!report.training){
      const latest=report.taskId?D.paperStatus(report.taskId,report.paperId).latest:report.bookPaperId?D.getBookAttempts(report.bookId,report.bookPaperId).at(-1):null;
      if(latest){const changed=latest.id!==report.attempt?.id;report.attempt=latest;if(changed){restoreAttempt(latest);if(currentView==='question-analysis'){pauseAnalysisAudio();renderAnalysisQuestion(currentAnalysisQuestion);}}}
    }
    if(report?.attempt&&currentView==='exercise-result')renderExerciseResult();
  }
  function returnToPaperList(){
    let owner=report;while(owner?.parentReport)owner=owner.parentReport;
    displaySimilarBundle(null);
    pauseExerciseTimeline();pauseAnalysisAudio();session=null;training=null;activeLearningKey=null;report=null;
    if(owner?.taskId){context={taskId:owner.taskId,paperId:owner.paperId};openTask(owner.taskId);}
    else{context=null;if(owner?.bookId)D.selectBook(owner.bookId);showView('book-learning');syncRoute('book-learning',null,null,{book:owner?.bookId||D.getState().activeBookId});}
  }
  function elapsed(){return Math.max(0,Number(session?.elapsedSeconds||0)+(session?.activeAt?(Date.now()-session.activeAt)/1000:0));}
  function stopTimer(){if(!session)return;session.elapsedSeconds=elapsed();session.activeAt=null;}
  function runTimer(){if(session&&!session.ended&&modalLayer.hidden&&!session.activeAt)session.activeAt=Date.now();}

  tryAutoPlayExerciseAudio = function() { if(starting&&session?.restored)return;orig.tryAutoPlayExerciseAudio(); };
  function makeSession(draft=null){return {...(draft?clone(draft):{sessionId:sid(),startedAt:D.now(),answers:{},optionOrders:{},section:'first',elapsedSeconds:0}),activeAt:Date.now(),checkDeadline:null,restored:!!draft,ended:false,pendingSubmission:null};}
  function startPaper(taskId,paperId,{fresh=false}={}) {
    displaySimilarBundle(null);
    const t=D.getTask(taskId),p=D.getPaper(taskId,paperId);if(!t||!p)return;
    const st=D.paperStatus(taskId,paperId);
    if(!taskIsVisible(taskId)||!st.visible)return;
    if(!st.started){notify('尚未到老师设置的开始时间');return;}
    let existingDraft=fresh?null:D.getDraft(taskId,paperId);
    if(!st.unlocked){notify('该套题尚未解锁，将于'+dateShort(st.unlockAt)+'解锁');return;}
    if(!st.canStart&&!existingDraft){if(st.latest)openReport(taskId,paperId);else if(st.bookExpired){openTask(taskId);notify('书籍已过期，无法作答');}else openTask(taskId);return;}
    if(existingDraft&&typeof D.prepareShowcaseScenario==='function'){
      const previousStarting=starting;starting=true;
      try { existingDraft=D.prepareShowcaseScenario(taskId,paperId)||existingDraft; } finally { starting=previousStarting; }
    }
    context={taskId,paperId};training=null;report=null;busy=false;activeLearningKey=null;
    const draft=existingDraft;session=makeSession(draft);
    starting=true;studyMode=t.mode||'practice';applySettings();
    orig.startExerciseSession({title:D.getPaperLabel(taskId,paperId),mode:'assignment',questions:p.questions||Array.from({length:20},(_,i)=>i+1),returnView:'practice-detail',passRate:t.passRate??70});
    if(!draft)session.optionOrders=freshOrders(true);
    setOptions(session.optionOrders);rememberOptionOrders();restoreExerciseSelections(session.answers||{});
    exerciseStartedAt=session.startedAt;
    if(draft)restoreSessionPosition();
    starting=false;applySettings();updateAnswerCardState();syncSimilarUi();saveCurrent(true);
    syncRoute('exercise',taskId,paperId);
    if(session.audioFinished)finishExamAudio();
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
    context=null;report=null;training=null;busy=false;displaySimilarBundle(null);
    options={...options,bookId:options.bookId||D.getState().activeBookId};if(options.bookId)D.selectBook(options.bookId);
    activeLearningKey=options.bookPaperId?'book:'+options.bookId+':'+options.bookPaperId:`book:${options.bookId}:${options.mode||'normal'}:${options.title||'听力训练'}:${(options.questions||[]).join('-')}`;
    if(options.bookPaperId&&D.getBookAttempts(options.bookId,options.bookPaperId).length){openBookReport(options.bookId,options.bookPaperId);return;}
    const saved=D.getLearningDraft(activeLearningKey);
    session=makeSession(saved?.session);session.bookOptions=clone(options);if(options.mode==='wrong-book-review')options.hideQuestionHead=true;starting=true;
    studyMode='practice';orig.startExerciseSession(options);
    if(!saved)session.optionOrders=freshOrders(true);
    setOptions(session.optionOrders);rememberOptionOrders();restoreExerciseSelections(session.answers||{});exerciseStartedAt=session.startedAt;
    if(saved)restoreSessionPosition();
    starting=false;applySettings();saveCurrent(true);
    syncRoute('learning',null,null,{resume:activeLearningKey});
  };
  function startTraining(kind,questions=null,similarOptions={}) {
    if(!report&&!context){notify('请先打开一份作答成绩单');return;}
    const expired=blockedExpiredBook();if(expired){notify('书籍已过期');return;}
    if(report&&!reportReviewAllowed()){notify(reviewBlockedMessage());return;}
    const source=report?clone(report):null;
    const originalQuestion=similarOptions.baseQuestion||source?.attempt?.similarBundle?.baseQuestion||currentAnalysisQuestion||1;
    const savedResult=kind==='similar'&&!similarOptions.forceNew?D.getSimilarResult(similarOwnerKey(source),originalQuestion):null;
    if(savedResult){pauseExerciseTimeline();showLocalResult(savedResult,false);return;}
    const returnView=currentView==='question-analysis'?'question-analysis':'exercise-result';
    const returnQuestion=currentAnalysisQuestion;
    const answers=source?source.attempt?.answers||{}:currentAnswers();
    const recorded=source?.attempt;
    const sourceQuestions=recorded?window.StudentOptionOrder.recordedQuestions(recorded):activeQuestionSet;
    const bundle=kind==='similar'?makeSimilarBundle(source,similarOptions.baseQuestion||source?.attempt?.similarBundle?.baseQuestion||currentAnalysisQuestion||sourceQuestions[0]||1,similarOptions.sourceKind||D.getState().settings.similarSource||'gaokao',!similarOptions.retainVisited):source?.attempt?.similarBundle||null;
    if(kind==='similar')questions=bundle.questions.map(q=>q.slot);
    else if(!questions)questions=sourceQuestions.filter(q=>answers[q]!==correctFor(q));
    questions=[...new Set(questions)];
    if(!questions.length&&kind!=='similar'){notify('本次作答没有错题');return;}
    activeLearningKey=`training:${kind}:${source?.taskId||'book'}:${source?.paperId||'book'}:${source?.attempt?.id||'current'}:${questions.join('-')}`;
    const saved=null;
    training={kind,source,questions,similarBundle:bundle,returnView:similarOptions.returnView||returnView,returnQuestion:similarOptions.returnQuestion||returnQuestion,fromHistory:resultFromHistory};
    pauseExerciseTimeline();displaySimilarBundle(bundle);
    if(saved?.training)training={...saved.training,source};
    report=null;session=makeSession(saved?.session);busy=false;
    starting=true;studyMode='practice';
    orig.startExerciseSession({title:kind==='wrong'?'错题重做':'同类题-'+bundle.point,mode:'normal',questions,returnView:'exercise-result',hideQuestionHead:true,canReview:false});
    if(!saved)session.optionOrders=kind==='wrong'?window.StudentOptionOrder.reviewOrders(recorded,questions):freshOrders(true);
    setOptions(session.optionOrders);rememberOptionOrders();restoreExerciseSelections(session.answers||{});exerciseStartedAt=session.startedAt;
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
    pauseExerciseTimeline();session=null;training=null;activeLearningKey=null;busy=false;modalLayer.hidden=true;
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
    const answers=currentAnswers();const correctCount=activeQuestionSet.filter(q=>answers[q]===correctFor(q)).length;
    return {id:sid(),similarBundle:similarBundle()?clone(similarBundle()):null,answers,questions:[...activeQuestionSet],questionOrder:[...activeQuestionSet],optionOrders:clone(session?.optionOrders||{}),correctCount,totalCount:activeQuestionSet.length,wrongCount:activeQuestionSet.length-correctCount,accuracy:100*correctCount/activeQuestionSet.length,score:Math.round(30*correctCount/activeQuestionSet.length),totalScore:30,elapsedSeconds:Math.round(elapsed()),submittedAt:D.now()};
  }
  function showLocalResult(value,remember=true) {
    report=value;resultFromHistory=false;session=null;training=null;activeLearningKey=null;
    const key=`result:${value.attempt.id}`;
    storeWriting=true;
    try { if(remember){D.saveLearningDraft(key,{report:clone(value)});D.saveSimilarResult(value);} } finally { storeWriting=false; }
    syncRoute('local-result',value.taskId,value.paperId,{resume:key});
    restoreAttempt(value.attempt);renderExerciseResult();showView('exercise-result');
  }
  function requestSubmit({confirmLate=false}={}){
    if(!session||currentView!=='exercise'){closeAnswerDrawer();return;}
    if(!activeQuestionSet.length)return;
    if(session.ended||busy&&!confirmLate)return;
    if(activeQuestionSet.some(q=>!getSelectedChoice(q))){updateAnswerCardState();return;}
    const dialogState=captureDialogState();
    const source=training?.source;
    const owner=source||context;
    const bookId=source?.bookId||D.getTask(owner?.taskId)?.bookId||session.bookOptions?.bookId;
    if(D.isBookExpired(bookId)){stopTimer();pauseExerciseTimeline();modal('无法提交','书籍已过期，无法提交',[{label:'我知道了',kind:'primary',run:()=>{if(source){report=source;returnToPaperList();}else if(context)goToPaperList();else leaveLearning(true);}}],dialogState);return;}
    const payload={answers:currentAnswers(),sessionId:session.sessionId,startedAt:session.startedAt,elapsedSeconds:Math.round(elapsed()),optionOrders:session.optionOrders,confirmLate,redo:training?.kind==='wrong'};
    if(training?.kind==='similar'||source?.training){
      let a=localAttempt();
      if(source?.training&&training?.kind==='wrong'){
        const previous=source.attempt,answers={...previous.answers,...a.answers},questions=previous.questions;
        const correctCount=questions.filter(q=>answers[q]===correctFor(q)).length;
        a={...a,answers,questions:[...questions],optionOrders:{...previous.optionOrders,...a.optionOrders},correctCount,totalCount:questions.length,wrongCount:questions.length-correctCount,accuracy:correctCount/questions.length*100,score:Math.round(30*correctCount/questions.length*100)/100,elapsedSeconds:(previous.elapsedSeconds||0)+a.elapsedSeconds};
      }
      session.ended=true;pauseExerciseTimeline();showLocalResult({attempt:a,training:true,trainingKind:'similar',parentReport:source?.training?source.parentReport:source,taskId:source?.taskId,paperId:source?.paperId,bookId:source?.bookId,returnView:'book-learning'});return;
    }
    let outcome;storeWriting=true;
    try{if(owner?.taskId)outcome=D.submit({...payload,taskId:owner.taskId,paperId:owner.paperId});else{const b=source||session.bookOptions;outcome=D.saveBookAttempt(b.bookId,b.bookPaperId,payload);}}finally{storeWriting=false;}
    if(outcome.status==='missing'){updateAnswerCardState();return;}
    if(outcome.status==='blocked'||outcome.status==='locked'){
      stopTimer();pauseExerciseTimeline();saveCurrent(true);
      modal(outcome.prompt==='P01'?D.PROMPTS.P01.title:'无法提交',outcome.message,[{label:'我知道了',kind:'primary',run:()=>{if(source){report=source;returnToPaperList();}else goToPaperList();}}],dialogState);return;
    }
    if(outcome.status==='late_confirmation'){
      busy=true;stopTimer();pauseExerciseTimeline();saveCurrent(true);
      modal(D.PROMPTS.P02.title,D.PROMPTS.P02.message,[
       {label:D.PROMPTS.P02.buttons[0],kind:'secondary',run:()=>{if(source){report=source;returnToPaperList();}else{D.discardDraft(context.taskId,context.paperId);goToPaperList();}}},
       {label:D.PROMPTS.P02.buttons[1],kind:'primary',run:()=>{busy=false;requestSubmit({confirmLate:true});}}
      ],dialogState);return;
    }
    if(outcome.status==='success'){
      const hideRedo=false,backSource=null;
      session.ended=true;stopTimer();pauseExerciseTimeline();busy=false;
      if(owner?.taskId){context={taskId:owner.taskId,paperId:owner.paperId};report={...context,attempt:outcome.attempt,hideRedo,backSource};session=null;training=null;activeLearningKey=null;syncRoute('result',context.taskId,context.paperId,{afterRedo:hideRedo?'1':null});restoreAttempt(outcome.attempt);renderExerciseResult();showView('exercise-result');}
      else{const b=source||session.bookOptions;const id=b.bookId,p=b.bookPaperId;session=null;training=null;activeLearningKey=null;openBookReport(id,p);report.hideRedo=hideRedo;report.backSource=backSource;syncRoute('book-result',null,null,{book:id,bookPaper:p,afterRedo:hideRedo?'1':null});renderExerciseResult();}
    }
  }

  submitExercise = function({force=false}={}) {requestSubmit();};
  function saveCurrent(force=false) {
    if(starting||!session||storeWriting||blockedExpiredBook())return;
    if(session.ended&&!session.pendingSubmission)return;
    if(!context&&!activeLearningKey)return;
    if(training)return;
    if(!force&&D.now()-lastSavedAt<1500)return;
    session.answers=currentAnswers();session.audioBookmark=window.StudentResumePolicy.bookmark(exerciseAudioTimeline.sequence,orig.getTimelineTime());delete session.position;session.section=$('.exercise-section-panel.active')?.dataset.questionSection||session.section;
    session.elapsedSeconds=elapsed();if(session.activeAt)session.activeAt=Date.now();session.savedAt=D.now();lastSavedAt=D.now();storeWriting=true;
    try{
      if(activeLearningKey)D.saveLearningDraft(activeLearningKey,{session:clone(session),training:training?clone(training):null});
      else D.saveDraft(context.taskId,context.paperId,clone(session));
    }finally{storeWriting=false;}
  }
  function abandon() { if(activeLearningKey){leaveLearning(true);return;}if(context)D.discardDraft(context.taskId,context.paperId);session=null;goToPaperList(); }
  function requestBack(){
    if(!session){goToPaperList();return;}
    const dialogState=captureDialogState();
    stopTimer();pauseExerciseTimeline();saveCurrent(true);
    if(training){modal('退出将不保留本次作答记录，是否退出？','',[{label:'取消',run:()=>restoreDialogState(dialogState)},{label:'确认退出',kind:'danger',run:()=>leaveLearning(true)}],dialogState);return;}
    modal(D.PROMPTS.P04.title,D.PROMPTS.P04.message,[{label:D.PROMPTS.P04.buttons[0],kind:'secondary',run:abandon},{label:D.PROMPTS.P04.buttons[1],kind:'primary',run:()=>{saveCurrent(true);if(activeLearningKey)leaveLearning(false);else{session=null;goToPaperList();}}}],dialogState);
  }
  function finishExamAudio(){if(!isManagedExam())return false;session.audioFinished=true;pauseExerciseTimeline();app.classList.add('exam-checking');exerciseBottomLabel.textContent='本次练习完成';updateBottomExerciseAction();saveCurrent(true);return true;}
  isExamCheckStage=function(){return !!(isManagedExam()&&session?.audioFinished);};
  syncExamStageState=function(){app.classList.toggle('exam-checking',isExamCheckStage());};
  function beginCheck(){return finishExamAudio();}
  function tickCheck(){}
  getTimelineTime=function(){return orig.getTimelineTime();};
  seekExerciseTimeline=function(time,play=exerciseTimelinePlaying,options={}){if(isManagedExam()&&session?.audioFinished&&!starting)return;if(isManagedExam()&&time>=exerciseAudioTimeline.duration-.02){orig.seekExerciseTimeline(exerciseAudioTimeline.duration,false,options);finishExamAudio();return;}orig.seekExerciseTimeline(time,play,options);};

  function isLastQuestionPage() {
    const section=$('.exercise-section-panel.active')?.dataset.questionSection;
    const sections=getActiveQuestionSections();
    return Boolean(section&&sections.length&&section===sections[sections.length-1]);
  }
  function syncAnswerCardAccess(){
    const allowed=currentView==='exercise'&&!!session&&activeQuestionSet.length>0&&!session.ended&&!blockedExpiredBook();
    const fab=$('.exercise-answer-fab');
    if(fab){fab.hidden=!allowed;fab.disabled=!allowed;fab.setAttribute('aria-hidden',String(!allowed));}
    if(!allowed)closeAnswerDrawer();
  }
  function syncManualSubmitState(){
    syncAnswerCardAccess();
    const blocked=currentView!=='exercise'||!session||!activeQuestionSet.length||activeQuestionSet.some(q=>!getSelectedChoice(q))||!!session.ended;
    exerciseSubmitButtons.forEach(b=>{b.hidden=!b.closest('.exercise-answer-drawer');b.disabled=blocked;b.setAttribute('aria-disabled',String(blocked));b.classList.toggle('demo-submit-muted',blocked);b.textContent='提交';});
    if(exerciseBottomNext?.dataset.action==='submit'){exerciseBottomNext.disabled=blocked;exerciseBottomNext.classList.toggle('demo-submit-muted',blocked);}else if(exerciseBottomNext){exerciseBottomNext.disabled=false;exerciseBottomNext.classList.remove('demo-submit-muted');}
  }

  updateAnswerCardState = function() {
    const count=orig.updateAnswerCardState();syncManualSubmitState();syncPresentation();return count;
  };
  updateBottomExerciseAction = function() {
    orig.updateBottomExerciseAction();
    if(!exerciseBottomNext)return;
    const section=$('.exercise-section-panel.active')?.dataset.questionSection;
    const sections=getActiveQuestionSections();const i=sections.indexOf(section);
    const examLocked=isManagedExam()&&!session?.audioFinished&&!isLastQuestionPage();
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
    if(training?.kind==='similar')return 'first';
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
    if(!materialRound()||training?.kind==='similar')resetShortPanel();
    applyRecordedQuestionOrder();orig.updateVisibleQuestionScope();syncTrainingQuestionScope();
    const short=Number(shortPanel?.dataset.questionSection?.replace('short-',''));
    if(materialRound()&&short>=1&&short<=5)for(let q=1;q<=5;q++)getQuestionUnitByNumber(q)?.classList.toggle('practice-question-hidden',q!==short);
    syncPresentation();
    $$('.demo-exam-future').forEach(n=>n.classList.remove('demo-exam-future'));
  };
  function examScope() {
    // Formal exercises show all active questions of the current section; playback is only a highlight.
    // Recording-by-recording filtering belongs exclusively to training rounds.
    $$('.demo-exam-future').forEach(n=>n.classList.remove('demo-exam-future'));
  }
  function normalizeQuestionPage(section){
    if(section==='first-intro')return getQuestionPageForQuestion(activeQuestionSet.find(q=>q<=5)||activeQuestionSet[0]);
    if(section==='second-intro'||section==='second')return getQuestionPageForQuestion(activeQuestionSet.find(q=>q>5)||activeQuestionSet[0]);
    return section;
  }
  // Resolve the currently active question IDs, rather than the retired fixed page names.
  jumpToQuestionPageAudio=function(page,shouldPlay=exerciseTimelinePlaying){
    if(isManagedExam()||isExamStudyMode())return false;
    const normalized=normalizeQuestionPage(page),questions=activeQuestionSet.filter(q=>getQuestionPageForQuestion(q)===normalized);
    const cue=(exerciseAudioTimeline.cues||[]).find(c=>c.kind==='material'&&c.questions?.includes(questions[0]));
    if(!cue)return false;
    seekExerciseTimeline(cue.start,shouldPlay,{applySkip:true,suppressScroll:true});
    saveCurrent(true);return true;
  };
  function advanceQuestionPage(){
    if(session?.ended||isManagedExam()&&!session.audioFinished)return;
    const current=$('.exercise-section-panel.active')?.dataset.questionSection,sections=getActiveQuestionSections();
    const index=sections.indexOf(current),next=index>=0?sections[index+1]:null;if(!next)return;
    const shouldPlay=exerciseTimelinePlaying;
    showQuestionSection(next);
    jumpToQuestionPageAudio(next,shouldPlay);
    $('.exercise-screen')?.scrollTo({top:0,behavior:'auto'});
  }
  showQuestionSection = function(section) {
    section=normalizeQuestionPage(section);
    const short=materialRound()&&/^short-[1-5]$/.test(section)?Number(section.slice(6)):null;
    resetShortPanel();orig.showQuestionSection(short?'first':section);
    if(short&&shortPanel){
      shortPanel.dataset.questionSection=section;
      for(let q=1;q<=5;q++)getQuestionUnitByNumber(q)?.classList.toggle('practice-question-hidden',q!==short);
    }updateBottomExerciseAction();saveCurrent();
  };
  openAnalysisAtQuestion = function(q=1) {
    const expired=blockedExpiredBook();if(expired){notify('书籍已过期');return;}
    if(report&&!reportReviewAllowed()){notify(reviewBlockedMessage());return;}
    orig.openAnalysisAtQuestion(q);const index=activeQuestionSet.indexOf(q);if(analysisCounter)analysisCounter.textContent=`${index+1}/${activeQuestionSet.length}`;
  };
  const originalAnalysisText=typeof getAnalysisTextForQuestion==='function'?getAnalysisTextForQuestion:null;
  if(originalAnalysisText)getAnalysisTextForQuestion=function(q){const bundle=similarBundle(),item=bundle?.questions.find(x=>x.slot===Number(q)),audio=item?.audio||bundle?.audio;return audio?{textNo:item?.simulated?0:1,preserveSpeakers:!!item?.simulated,audioPath:audio.src,segments:audio.segments,translationGroups:audio.translationGroups||[]}:originalAnalysisText(q);};
  renderAnalysisQuestion = function(q=currentAnalysisQuestion) {
    const item=similarBundle()?.questions.find(x=>x.slot===Number(q)),meta=typeof analysisQuestionMeta!=='undefined'?analysisQuestionMeta:null,old=meta?.[q];
    if(item&&meta)meta[q]={questionTranslation:item.translation||'',options:Object.fromEntries(getAnalysisQuestionData(q).options.map(o=>[o.choice,o.translation||'']))};
    try{orig.renderAnalysisQuestion(q);}finally{if(meta)meta[q]=old;}
    if(item&&$('[data-analysis-point-tag]'))$('[data-analysis-point-tag]').textContent='考点：'+item.point;
syncAnalysisExtras(q);if(analysisCounter)analysisCounter.textContent=`${Math.max(0,activeQuestionSet.indexOf(q))+1}/${activeQuestionSet.length}`;
    $$('.demo-simulated-explanation').forEach(n=>n.remove());if(item?.simulated){const note=document.createElement('p');note.className='demo-simulated-explanation';note.textContent=item.analysis.replace(/选[ABC]/g,'选'+getAnalysisQuestionData(q).correct);$('.analysis-card-actions')?.before(note);}
    syncPresentation();
  };
  function syncAnalysisExtras(q){
    const topics=['餐饮','购物','影视','旅行','节日','日常交流','旅行安排','学习生活','活动安排','文化活动'];
    let tag=$('.demo-topic-tag');const point=$('[data-analysis-point-tag]'),footer=$('.analysis-screen .analysis-transcript-actions');
    const oldGroup=$('.demo-analysis-tags');if(oldGroup){if(point)oldGroup.parentNode.insertBefore(point,oldGroup);oldGroup.remove();}
    if(!tag){tag=document.createElement('span');tag.className='analysis-point-tag demo-topic-tag';}
    if(footer&&tag.parentNode!==footer)footer.insertBefore(tag,footer.firstElementChild);
    const n=q<=5?q:q<=7?6:q<=9?7:q<=12?8:q<=16?9:10;tag.textContent='话题：'+topics[n-1];tag.hidden=!!similarBundle();
    $$('.analysis-link-button').forEach(b=>{if(b.textContent.trim()==='话题')b.hidden=true;if(['AI翻译','同类题'].some(t=>b.textContent.trim()===t)&&!b.querySelector('.demo-limited')){const l=document.createElement('small');l.className='demo-limited';l.textContent='限免';b.append(l);}});
  }
  showView = function(target) {
    if(target==='assignments'&&currentView!=='assignments')resetTaskPaging();
    if(target!=='exercise')closeAnswerDrawer();
    if(target==='assignment-history'){target='assignments';selectedTab='all';}
    feedbackView.classList.remove('active');if(target!=='feedback')clearFeedbackSuccess();
    app.classList.toggle('demo-feedback-mode',target==='feedback');
    classView.classList.remove('active');
    app.classList.toggle('demo-class-mode',target==='my-class');
    if(currentView==='exercise'&&target!=='exercise'&&session&&!session.ended){stopTimer();saveCurrent(true);}
    if(target==='exercise')runTimer();
    if(target==='ai-level-map'&&['home','ai-study-all'].includes(currentView))mapOrigin=currentView;
    currentView=target;historyView.classList.remove('active');expiredView.classList.remove('active');
    if(target==='feedback'){orig.showView('me');$$('.view.active').forEach(v=>v.classList.remove('active'));feedbackView.classList.add('active');}
    else if(target==='my-class'){orig.showView('me');$$('.view.active').forEach(v=>v.classList.remove('active'));classView.classList.add('active');$$('.nav button[data-target]').forEach(b=>b.classList.toggle('active',b.dataset.target==='me'));renderClass();}
    else if(target==='expired-book'){
      orig.showView('book-learning');$$('.view.active').forEach(v=>v.classList.remove('active'));expiredView.classList.add('active');
    }else if(target==='answer-history'){
      orig.showView('exercise-result');$$('.view.active').forEach(v=>v.classList.remove('active'));historyView.classList.add('active');app.classList.remove('result-mode','exercise-mode','analysis-mode');app.classList.add('learning-mode');
    }else orig.showView(target);
    refreshDerivedViews();
    if(target==='book-learning')$$('.nav button[data-target]').forEach(button=>button.classList.toggle('active',button.dataset.target==='books'));
    if(target!=='exercise')closeStudySettingsDrawer();
    if(target!=='exercise')syncManualSubmitState();
    if(['home','books','me'].includes(target))syncRoute(target,null,null,target==='books'?{category:bookCategory}:{});
    syncStudySettingsAccess();syncAnswerCardAccess();syncClipAudioProgress();syncSimilarUi();
  };

  function stop(event){event.preventDefault();event.stopImmediatePropagation();}
  document.addEventListener('click',event=>{
    const n=event.target.closest('button,.exercise-option,[data-book-paper]');if(!n)return;
    if(n.closest('.demo-modal'))return;
    if(n.matches('.exercise-answer-fab')){stop(event);syncAnswerCardAccess();if(currentView==='exercise'&&session&&!session.ended&&!blockedExpiredBook())openAnswerDrawer();return;}
    if(n.matches('[data-open-feedback]')){stop(event);openFeedback();return;}
    if(n.matches('[data-feedback-back]')){stop(event);showView('me');return;}
    if(n.matches('[data-open-class]')){stop(event);openClass();return;}
    if(n.matches('[data-class-back]')){stop(event);showView('me');syncRoute('me',null,null);return;}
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
    if(n.matches('[data-assignment-tab]')){stop(event);const name=n.dataset.assignmentTab;if(selectedTab!==name){resetTaskPaging(name);$('.assignment-screen')?.scrollTo({top:0,behavior:'auto'});}selectedTab=name;renderTasks();showView('assignments');return;}
    if(n.matches('.practice-tile.cool,.practice-tile.warm')||n===practiceCenterViewAll){stop(event);selectedTab=n===practiceCenterViewAll?'all':n.matches('.practice-tile.warm')?'makeup':'pending';renderTasks();showView('assignments');return;}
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
    if(n===resultBack&&report){stop(event);returnToPaperList();return;}
    if(n===retake){stop(event);if(report?.bookPaperId){startBookPaper(report.bookId,report.bookPaperId,true);}else if(report?.isBook){startExerciseSession({title:activeResultTitle,mode:report.originMode||'normal',returnView:report.returnView||'book-learning',questions:report.attempt.questions});}else if(report?.training){const previous=report;report=previous.parentReport||previous;resultFromHistory=Boolean(previous.parentFromHistory);startTraining(previous.trainingKind||'wrong',previous.attempt.questions);}else if(context)startPaper(context.taskId,context.paperId,{fresh:true});else startExerciseSession({title:activeResultTitle});return;}
    if(n===resultReviewButton&&report){stop(event);startTraining('wrong');return;}
    if(n===resultAnalysisButton&&report){stop(event);openAnalysisAtQuestion(activeQuestionSet[0]||1);return;}
    if(n.matches('[data-result-jump]')&&report){stop(event);if(!reportReviewAllowed()){notify(reviewBlockedMessage());return;}openAnalysisAtQuestion(Number(n.dataset.resultJump));return;}
    if(n===analysisBack&&report){stop(event);pauseAnalysisAudio();renderExerciseResult();showView('exercise-result');return;}
    if(n.matches('[data-similar-source]')){stop(event);changeSimilar(n.dataset.similarSource);return;}
    if(n===similarQuestionButton&&report){stop(event);startTraining('similar');return;}
    if(n===exerciseBack){stop(event);requestBack();return;}
    if(n.matches('.exercise-option')){stop(event);selectExerciseOption(n);return;}
    if(n.matches('.exercise-submit-button')){stop(event);if(!n.disabled)requestSubmit();return;}
    if(n===exerciseBottomNext){
      stop(event);if(session?.ended)return;
      if(n.dataset.action==='submit'){if(!n.disabled&&isLastQuestionPage())requestSubmit();return;}
      advanceQuestionPage();return;
    }
    if(n.matches('.exercise-next-section-button')){stop(event);advanceQuestionPage();return;}
    if(n.matches('[data-answer-jump]')){
      stop(event);if(session?.ended)return;const q=Number(n.dataset.answerJump);if(!activeQuestionSet.includes(q))return;
      if(isManagedExam()&&!session?.audioFinished)return;
      closeAnswerDrawer();
      if(isManagedExam()){showQuestionSection(getQuestionPageForQuestion(q));scrollToQuestion(q);}else jumpToQuestionAudio(q,{scrollToQuestion:true});
      return;
    }
    if(n===exerciseAudioToggle){
      stop(event);if(blockedExpiredBook())return;if(session?.ended||session?.audioFinished||!modalLayer.hidden)return;
      if(isManagedExam()){if(exerciseTimelinePlaying)pauseExerciseTimeline();else{runTimer();exerciseAudio.playbackRate=Number(D.getState().settings.speed||1);playExerciseTimeline();}}
      else if(exerciseTimelinePlaying)pauseExerciseTimeline();else playExerciseTimeline();
      saveCurrent(true);return;
    }
    if(n.matches('.exercise-question-index')&&isManagedExam()&&!session?.audioFinished){stop(event);return;}
    if(n===exerciseSettingsButton){stop(event);if(canOpenStudySettings()){openStudySettingsDrawer();applySettings();}return;}
  },true);
  ['pointerdown','mousedown','touchstart','input','change','keydown'].forEach(type=>{
    exerciseBottomProgress?.addEventListener(type,e=>{if(!session||!currentPlaybackPolicy().canSeek){e.preventDefault();e.stopImmediatePropagation();syncClipAudioProgress();}},true);
  });
  exerciseBottomProgress?.addEventListener('input',event=>{
    if(currentView!=='exercise')return;
    const percent=Math.max(0,Math.min(100,Number(exerciseBottomProgress.value)||0));
    stop(event);
    const {start,total}=currentAudioSegment();
    if(!session||!currentPlaybackPolicy().canSeek||!modalLayer.hidden||!total){syncClipAudioProgress();return;}
    seekExerciseTimeline(start+total*percent/100,exerciseTimelinePlaying,{suppressScroll:false});
    syncClipAudioProgress();saveCurrent(true);
  },true);
  document.addEventListener('change',event=>{
    const n=event.target;
    if(n.matches('input[name="study-mode"]')){stop(event);applySettings();return;}
    if(!n.closest('.study-settings-drawer')&&n!==exerciseSpeedSelect)return;
    if(isManagedExam()&&!n.matches('input[name="study-speed"]')&&n!==exerciseSpeedSelect){stop(event);applySettings();return;}
    const patch={};
    if(n.matches('input[name="study-speed"]')||n===exerciseSpeedSelect)patch.speed=Number(n.value)||1;
    if(n.matches('input[name="short-dialogue-play-count"]'))patch.shortDialoguePlayCount=Number(n.value)||2;
    if(n===studySkipInstructionToggle)patch.skipMainInstruction=n.checked;
    if(n===studySkipReadingToggle)patch.skipReadingTime=n.checked;
    if(Object.keys(patch).length){stop(event);D.updateSettings(patch);applySettings();if(n===studySkipInstructionToggle||n===studySkipReadingToggle)seekExerciseTimeline(getTimelineTime(),exerciseTimelinePlaying,{applySkip:true,suppressScroll:true});saveCurrent(true);}
  },true);
  function interrupted(){
    if(!session||session.ended||currentView!=='exercise')return;
    stopTimer();pauseExerciseTimeline();saveCurrent(true);
    if(training){const source=training.source;leaveLearning(true);if(source&&report)renderExerciseResult();}
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupted();else if(currentView==='exercise')runTimer();});
  window.addEventListener('pagehide',interrupted);window.addEventListener('beforeunload',interrupted);window.addEventListener('blur',interrupted);window.addEventListener('focus',()=>{if(currentView==='exercise')runTimer();});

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
    if(['publishAnswers','advanceTaskDeadline','nextUnlockDay'].includes(action)){
      const id=context?.taskId||activePracticeTaskKey||resolveTarget()?.taskId,t=D.getTask(id);
      if(!t)return {ok:false,message:'没有当前任务'};
      if(action==='publishAnswers')return {ok:false,message:'本版提交后开放解析，不设公布状态'};
      else if(action==='advanceTaskDeadline')D.setClock({now:t.endAt+1,running:false});
      else {const times=t.papers.map(p=>D.getPaperUnlockAt(id,p.id)).filter(at=>at>D.now());if(!times.length)return {ok:false,message:'全部已解锁'};D.setClock({now:Math.min(...times)+1,running:false});}
      D.tickPolicies();return {ok:true,message:'已更新任务配置状态'};
    }
    if(action==='lastPage'||action==='questionPage'){
      if(!session||session.ended||isManagedExam()&&!session.audioFinished)return {ok:false,message:'当前阶段不可自由切页'};
      const page=action==='lastPage'?getActiveQuestionSections().slice(-1)[0]:getQuestionPageForQuestion(Number(payload.question));
      if(!getActiveQuestionSections().includes(page))return {ok:false,message:'题目不属于本轮'};
      showQuestionSection(page);updateAnswerCardState();return {ok:true,message:'已定位作答材料'};
    }
    if(action==='finishAudio'){return {ok:finishExamAudio(),message:'考试音频播放结束，可补答，不限时'};}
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
      const a=Object.fromEntries(answered.map((q,i)=>{const wrong=payload.wrongQuestions?payload.wrongQuestions.includes(q):i>=Number(count);return [q,wrong?(correctFor(q)==='A'?'B':'A'):correctFor(q)];}));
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
  window.StudentApp={refreshDerivedViews,openClass,renderClass,openBookReport,startBookPaper,renderBookDirectory,openExpiredBook,renderBooks,openDemoBook,getCaptureStatus:()=>clone(captureStatus),command,openTask,startPaper,openReport,openHistory,openShowcaseDirectory,launchShowcaseScenario,getContext:()=>clone({context,report,session,training}),version:D.VERSION};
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
    const expired=blockedExpiredBook();
    if(expired&&currentView==='exercise'){
      const owner=training?.source||report||context;
      stopTimer();pauseExerciseTimeline();closeAnswerDrawer();closeStudySettingsDrawer();
      session=null;training=null;activeLearningKey=null;report=null;busy=false;modalLayer.hidden=true;
      if(owner?.taskId){context={taskId:owner.taskId,paperId:owner.paperId};openTask(owner.taskId);}
      else{context=null;openDemoBook(expired);}
      return;
    }else if(expired&&currentView==='question-analysis'){renderExerciseResult();showView('exercise-result');return;}
    if(currentView==='exercise'&&!training&&session?.bookOptions?.bookPaperId){const b=session.bookOptions;if(D.getBookAttempts(b.bookId,b.bookPaperId).length){stopTimer();pauseExerciseTimeline();openBookReport(b.bookId,b.bookPaperId);return;}}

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
    refreshDerivedViews();
    if(currentView==='question-analysis'&&report&&!reportReviewAllowed()){renderExerciseResult();showView('exercise-result');}
    if(currentView==='my-class')renderClass();
    if(currentView==='answer-history'&&report)openHistory();
    if(currentView==='exercise'){applySettings();tickCheck();}
  });
  let selectedTab='pending';
  setInterval(()=>{tickCheck();examScope();if(currentView==='exercise'){syncExerciseAudioControl();updateBottomExerciseAction();updateAnswerCardState();saveCurrent();}},400);
  exerciseSimulateFab?.setAttribute('hidden','');
  $$('button').filter(b=>b.textContent.trim()==='跟读').forEach(b=>b.remove());
  $$('.books-total,.practice-panel[aria-label="AI听力自习室"],[data-view="me"] .icon-button[aria-label="设置"]').forEach(n=>n.remove());
  $$('[data-view="me"] button').filter(n=>['生词本','错题集','我的学情'].includes(n.textContent.trim())).forEach(n=>n.remove());
  $$('.result-metric > span').filter(n=>n.textContent==='答题用时').forEach(n=>n.textContent='套题用时');
  $$('.analysis-link-button').filter(n=>['AI翻译','同类题'].some(t=>n.textContent.includes(t))).forEach(n=>{const label=document.createElement('small');label.className='demo-limited';label.textContent='限免';n.append(label);});
  $$('.exercise-instruction-page').forEach(n=>n.remove());
  $('[data-view="me"] .quick-panel')?.remove();
  $('[data-view="me"] .hero-tools')?.setAttribute('aria-hidden','true');
  $$('[data-view="me"] .row-title').filter(n=>n.textContent.trim()==='我的学情').forEach(n=>n.closest('button')?.remove());
  const feedbackButton=$$('[data-view="me"] button.row').find(b=>$('.row-title',b)?.textContent.trim()==='投诉与反馈');if(feedbackButton)feedbackButton.dataset.openFeedback='';
  const classButton=$$('[data-view="me"] button.row').find(b=>$('.row-title',b)?.textContent.trim()==='我的班级');if(classButton)classButton.dataset.openClass='';
  $('[data-view="assignment-history"]')?.remove();
  renderTasks();applySettings();
  const target=resolveTarget();const params=new URLSearchParams(location.search);
  if(target&&(params.has('case')||params.has('task')||params.has('entry'))){
    const entry=params.get('entry')||target.case?.entry||'detail';
    if(!itemIsVisible(target.taskId,target.paperId)&&!['home','assignments','assignment-history','books','book-learning','expired-book','local-result','learning','book-result','book-history','my-class','me','feedback'].includes(entry)){showView('assignments');syncRoute('assignments',null,null);}
    else if(entry==='feedback')openFeedback();
    else if(entry==='my-class')openClass();
    else if(entry==='me'){showView('me');}
    else if(entry==='book-result'||entry==='book-history'){openBookReport(params.get('book'),params.get('bookPaper'),params.get('attempt'),params.get('historical')==='1');}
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
    else if(entry==='history'||entry==='answer-history'){openTask(target.taskId);}
    else if(entry==='home'||entry==='assignments'||entry==='assignment-history'){if(['pending','makeup','all'].includes(params.get('tab')))selectedTab=params.get('tab');renderTasks();showView(entry);}
    else if(entry==='result')openReport(target.taskId,target.paperId,params.get('attempt'),params.get('historical')==='1');
    else if(entry==='similar'){openReport(target.taskId,target.paperId);if(report){openAnalysisAtQuestion(Number(params.get('question'))||1);startTraining('similar',null,{sourceKind:['gaokao','book'].includes(params.get('source'))?params.get('source'):undefined});}}
    else if(entry==='exercise')startPaper(target.taskId,target.paperId);
    else openTask(target.taskId);
    const action=target.case?.action;
    if(taskIsVisible(target.taskId)&&action&&action!=='missing'&&!params.has('entry'))setTimeout(()=>{command(action,target.case?.preset||{});applyCaptureRecipe();},150);
    else applyCaptureRecipe();
  }
})();
