/* Only the separate review window embeds a review-enabled Pad. */
(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  if (params.get('review') !== '1' || window.parent === window) return;
  const $ = selector => document.querySelector(selector);
  const names = {
    home:'首页', books:'我的书籍', 'book-learning':'书籍目录', me:'我的',
    assignments:'练习中心', 'practice-detail':'任务详情', 'assignment-history':'历史练习',
    'ai-study-all':'AI 听力自习室', 'ai-level-map':'分级听力地图', 'wrong-book':'错题集',
    exercise:'作答', 'exercise-result':'我的成绩单', 'question-analysis':'题目解析'
  };
  function tap(el) {
    if (!el || el.disabled) return false;
    el.click();
    return true;
  }
  function currentTarget() {
    const D=window.StudentDemo, c=window.StudentApp?.getContext?.();
    const t=params.get('task') || c?.context?.taskId || D?.getState().tasks.find(x=>D.now()>=x.visibleAt)?.id;
    const p=params.get('paper') || c?.context?.paperId || D?.getTask(t)?.papers[0]?.id;
    return {taskId:t,paperId:p};
  }
  function openScene(scene) {
    const target=currentTarget(), api=window.StudentApp;
    switch (scene) {
      case 'home': showView('home'); return true;
      case 'books': case 'me': return tap($('[data-target="'+scene+'"]'));
      case 'ai': return tap(aiStudyViewAll);
      case 'map': return tap($('.home-screen [data-ai-study-entry="level"]'));
      case 'tasks': return tap(practiceCenterViewAll);
      case 'task-detail': if(!target.taskId)return false;api.openTask(target.taskId);return true;
      case 'task-start': if(!target.taskId||!target.paperId)return false;api.startPaper(target.taskId,target.paperId);return true;
      case 'history': return tap(practiceCenterViewAll) && tap(assignmentHistoryLink);
      case 'wrong': return tap($('[data-target="me"]')) && tap(wrongBookButton);
      case 'report': case 'analysis':
        if(!target.taskId||!target.paperId)return false;
        api.openReport(target.taskId,target.paperId);
        if(scene==='analysis')return api.command('analysis',{question:1}).ok;
        return true;
      default: return false;
    }
  }
  function examAPI() { return window.StudentMachine || null; }
  function ordinaryPhases() {
    return exerciseAudioTimeline.sequence.map((item,index) => {
      const number = item.questions?.join('、');
      const kind = {ding:'提示音',instruction:'指令',english:'听录音',read:'读题',answer:'作答',check:'检查',end:'结束'}[item.kind] || item.kind;
      return {index, label:(number?'第'+number+'题 · ':'')+kind+(item.repeat?' · 第'+item.repeat+'遍':''), time:item.start};
    });
  }
  function getState() {
    const view=$('.view.active')?.dataset.view || 'home';
    const base={view,title:names[view]||view,mode:'page',actions:[],stages:[],speeds:[],position:0,duration:0};
    const exam=examAPI()?.getState();
    const machineHost=$('#machine-exam-host');
    if (exam || machineHost?.querySelector('iframe') && !machineHost.hidden && getComputedStyle(machineHost).display!=='none') {
      if (!exam?.stages) return {...base,view:'machine',title:'正在载入机考',mode:'loading'};
      const stages=exam.stages||[], stage=stages[exam.index], waiting=exam.kind==='trialReady';
      const actions=['jump','speed','volume'];
      if (exam.canPause) actions.push('play');
      if (exam.canSeek ?? (exam.duration>0 && !waiting)) actions.push('seek');
      if (exam.canSimulate) actions.push('simulate');
      if (exam.canReplayTrial) actions.push('trial-replay');
      if (exam.canSkipPreflight) actions.push('preflight-skip');
      if (exam.canNext!==false) actions.push('next');
      return {...base,...exam,view:'machine',mode:'machine',paperMode:/ab$/.test(exam.mode)?'ab':'single',title:(/ab$/.test(exam.mode)?'AB卷':'单卷')+'机考',subtitle:stage?.label||'考试中',stages,actions,
        speeds:[.7,.8,.9,1,1.1,1.2,1.3,1.4,1.5,2]};
    }
    const modePicker=$('.pad-book-mode-dialog');
    if(modePicker&&!modePicker.closest('[hidden]'))return {...base,mode:'settings',title:'选择作答模式',subtitle:'请在学生页面选择练习、考试或机考'};
    const drawer=$('.study-settings-drawer.open');
    if (drawer && view==='exercise') return {...base,mode:'settings',title:'学习设置',
      subtitle:studyMode==='exam'?'普通考试':'练习模式',
      actions:$('[data-start-mode]')&&!$('[data-start-mode]').hidden?['start']:[]};
    if (view==='exercise') {
      const phases=ordinaryPhases();
      const small=isSimilarExerciseMode() || currentExerciseMode==='wrong-book-review' || hideExerciseQuestionHead;
      const index=exerciseAudioTimeline.sequence.indexOf(findTimelineItem(getTimelineTime()));
      const actions=['play','volume'];
      if(!small) actions.push('seek','jump','next','submit');
      if(exerciseSimulateFab&&!exerciseSimulateFab.hidden&&!exerciseSimulateFab.disabled) actions.push('simulate');
      if (!small && !isExamStudyMode()) actions.push('speed');
      return {...base, mode:'exercise', title:isExamStudyMode()?'普通考试':names.exercise,subtitle:activeResultTitle+' · 已答 '+getAnsweredCount()+'/'+activeQuestionSet.length,
        actions,index,stages:small?[]:phases,duration:exerciseAudioTimeline.duration,position:getTimelineTime(),paused:!exerciseTimelinePlaying,
        volume:exerciseAudio.volume,speed:isExamStudyMode()?1:Number(exerciseSpeedSelect.value),speeds:[.75,1,1.25,1.5]};
    }
    if (view==='exercise-result') return {...base,mode:'result',subtitle:resultRank.textContent,actions:resultAnalysisButton&&!resultAnalysisButton.hidden&&!resultAnalysisButton.disabled?['analysis']:[]};
    if (view==='question-analysis') {
      const actions=['speed','back-report'];
      if(analysisAudio.getAttribute('src')) { actions.push('play','volume'); if(analysisAudio.duration>0) actions.push('seek'); }
      if(activeQuestionSet.indexOf(currentAnalysisQuestion)<activeQuestionSet.length-1) actions.push('next');
      const items=activeQuestionSet.map((n,i)=>({index:i,label:'第'+n+'题',number:n}));
      return {...base,mode:'analysis',subtitle:analysisCounter.textContent,actions:[...actions,'jump'],stages:items,
        index:activeQuestionSet.indexOf(currentAnalysisQuestion),speed:analysisSpeedOptions[analysisSpeedIndex],speeds:analysisSpeedOptions,
        duration:Number.isFinite(analysisAudio.duration)?analysisAudio.duration:0,position:analysisAudio.currentTime||0,volume:analysisAudio.volume,paused:analysisAudio.paused};
    }
    return base;
  }
  function command(action,value) {
    const s=getState();
    if (!s.actions.includes(action)) return false;
    if (s.mode==='machine') {
      const verb=action==='play'?(s.paused?'resume':'pause'):action;
      return examAPI()?.command(verb,value)?.ok===true;
    }
    if (action==='start') return tap($('[data-start-mode]'));
    if (action==='analysis') return window.StudentApp.command('analysis',{question:1}).ok===true;
    if (action==='back-report') return tap(analysisBack);
    if (action==='volume') {
      if (!Number.isFinite(value) || value<0 || value>1) return false;
      (s.mode==='analysis'?analysisAudio:exerciseAudio).volume=value;
      return true;
    }
    if (action==='speed' && !s.speeds.includes(value)) return false;
    if (action==='jump' && (!Number.isInteger(value) || !s.stages[value])) return false;
    if (action==='seek' && (!Number.isFinite(value) || value<0 || value>s.duration)) return false;
    if (s.mode==='exercise') {
      if (action==='simulate') return tap(exerciseSimulateFab);
      if (action==='play') {
        if(s.paused) playExerciseTimeline(); else pauseExerciseTimeline();
      } else if (action==='submit') {
        submitExercise();
      } else if (action==='speed') {
        exerciseSpeedSelect.value=String(value); exerciseSpeedSelect.dispatchEvent(new Event('change'));
      } else if (action==='seek') {
        seekExerciseTimeline(value,exerciseTimelinePlaying);
      } else if (action==='jump'||action==='next') {
        const target=action==='jump'?s.stages[value]:s.stages[s.index+1];
        if(!target) return false;
        seekExerciseTimeline(target.time,exerciseTimelinePlaying);
      } else return false;
      return true;
    }
    if (s.mode==='analysis') {
      if (action==='play') return tap(analysisPlay);
      if (action==='seek') {seekAnalysisAudio(value,!s.paused);return true;}
      if (action==='jump'||action==='next') {
        const item=s.stages[action==='jump'?value:s.index+1];
        return !!item && tap($('[data-analysis-question="'+item.number+'"]'));
      }
      if (action==='speed') {
        for(let i=0;i<analysisSpeedOptions.length&&analysisSpeedOptions[analysisSpeedIndex]!==value;i++) tap(analysisSpeedButton);
        return true;
      }
    }
    return false;
  }
  Object.defineProperty(window,'VictorPadConsole',{value:Object.freeze({getState,command})});
  const scene=params.get('scene');
  if (scene) requestAnimationFrame(()=>openScene(scene));
})();
