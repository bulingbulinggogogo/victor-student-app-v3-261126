/* B 卷错题沿用其真实题目、录音及解析；退出训练时恢复普通题库。 */
(function () {
  'use strict';
  if(window.StudentMachineTrainingAdapterLoaded)return;
  const clone = value => JSON.parse(JSON.stringify(value));
  const labels = ['A','B','C'];
  let original = null, activePaper = null;
  const originalQuestionPage = getQuestionPageForQuestion;
  function replaceObject(target,source) {
    Object.keys(target).forEach(key=>delete target[key]);
    Object.assign(target,clone(source||{}));
  }
  function replaceArray(target,source) { target.splice(0,target.length,...clone(source||[])); }
  function assignTimeline(value) {
    exerciseAudioTimeline.duration=value.duration;
    replaceArray(exerciseAudioTimeline.sequence,value.sequence);
    replaceArray(timelineCues,value.cues);
    exerciseAudioTimeline.cues=timelineCues;
    materialCues.splice(0,materialCues.length,...timelineCues.filter(cue=>cue.kind==='material'));
  }
  function captureOriginal() {
    const questions=Array.from({length:20},(_,i)=>{
      const number=i+1,unit=getQuestionUnitByNumber(number);
      const title=Array.from(unit.querySelectorAll('.exercise-question-title > span')).find(node=>!node.classList.contains('exercise-question-index')&&!node.classList.contains('similar-question-cn-inline'));
      return {number,unit,title,titleHTML:title.innerHTML,options:Array.from(unit.querySelectorAll('.exercise-option')).map(node=>({node,html:node.innerHTML}))};
    });
    const groups=Array.from(document.querySelectorAll('.exercise-section-panel[data-question-section^="material-"] .exercise-question-card')).map(card=>({card,children:Array.from(card.childNodes),cue:card.querySelector('.exercise-material-cue'),cueText:card.querySelector('.exercise-material-cue')?.textContent}));
    return {questions,groups,answers:clone(exerciseCorrectAnswers),materials:clone(exerciseRealAudioMaterials),
      templates:clone(audioTemplateSrc),durations:clone(audioTemplateDurations),timeline:clone(exerciseAudioTimeline),
      textData:clone(analysisTextData),meta:clone(analysisQuestionMeta),points:clone(questionPointNames),
      knowledge:clone(analysisKnowledgeTypesByText),highlights:clone(analysisHighlightsByText),
      wordNotes:clone(analysisWordNotes),teacherNotes:clone(analysisTeacherWordNotes)};
  }
  function enter(paper) {
    if(!paper?.questions?.length||!paper.materials?.length)throw new Error('机考错题素材缺失');
    const structure=paper.materials.slice(5).map(m=>m.questions.length).join('');
    const instructions=window.ANHUI_AUDIO?.secondSegments?.[structure];
    if(!instructions)throw new Error('机考错题缺少对应题组指令');
    exit();
    original=captureOriginal();activePaper=clone(paper);
    resetExerciseTimelineForNewSession();pauseAnalysisAudio();
    try {
      const byNumber=new Map(activePaper.questions.map(q=>[Number(q.number),q]));
      original.questions.forEach(saved=>{
        const question=byNumber.get(saved.number);if(!question)throw new Error('机考错题题目不完整');
        saved.title.textContent=question.stem;
        saved.options.forEach(({node})=>{
          const choice=node.dataset.canonicalChoice||node.querySelector('strong')?.textContent?.trim();
          const index=labels.indexOf(choice);if(index<0)throw new Error('机考选项标记缺失');
          node.innerHTML='<strong>'+choice+'</strong>'+escapeHTML(question.options[index]);
          node.classList.remove('selected','feedback-correct','feedback-wrong');
        });
      });
      activePaper.materials.filter(m=>Number(m.material)>5).forEach(material=>{
        const card=document.querySelector('.exercise-section-panel[data-question-section="material-'+material.material+'"] .exercise-question-card');
        const cue=card?.querySelector('.exercise-material-cue');
        if(!card||!cue)throw new Error('机考题组页面缺失');
        cue.textContent='听第 '+material.material+' 段材料，回答第 '+material.questions.join('、')+' 题。';
        material.questions.forEach(number=>card.appendChild(original.questions.find(q=>q.number===Number(number)).unit));
      });
      replaceObject(exerciseCorrectAnswers,Object.fromEntries(activePaper.questions.map(q=>[q.number,q.answer])));
      replaceArray(exerciseRealAudioMaterials,activePaper.materials.map(material=>({...material,section:Number(material.material)<=5?'first':'second',clipStart:0})));
      for(const [number,track] of Object.entries(instructions)){
        audioTemplateSrc.secondSegments[number]=track.src;
        audioTemplateDurations.secondSegments[number]=track.duration;
      }
      const snapshot=activePaper.analysisSnapshot||{};
      replaceArray(analysisTextData,activePaper.materials.map(material=>material.textData||activePaper.questions.find(q=>material.questions.includes(q.number))?.textData).filter(Boolean));
      replaceObject(analysisQuestionMeta,Object.fromEntries(activePaper.questions.map(q=>[q.number,q.meta||{}])));
      replaceObject(questionPointNames,Object.fromEntries(activePaper.questions.map(q=>[q.number,q.pointName||'其他'])));
      replaceObject(analysisKnowledgeTypesByText,snapshot.knowledgeTypesByText);
      replaceObject(analysisHighlightsByText,snapshot.highlightsByText);
      replaceObject(analysisWordNotes,snapshot.wordNotes);
      replaceObject(analysisTeacherWordNotes,snapshot.teacherWordNotes);
      assignTimeline(buildExerciseAudioTimeline());
      return {sourcePaperKey:activePaper.sourcePaperKey,groups:activePaper.materials.map(m=>m.questions.slice())};
    } catch(error) { exit();throw error; }
  }
  function exit() {
    if(!original)return;
    resetExerciseTimelineForNewSession();pauseAnalysisAudio();
    const saved=original;original=null;activePaper=null;
    saved.groups.forEach(group=>{group.card.replaceChildren(...group.children);if(group.cue)group.cue.textContent=group.cueText;});
    saved.questions.forEach(question=>{question.title.innerHTML=question.titleHTML;question.options.forEach(option=>option.node.innerHTML=option.html);});
    replaceObject(exerciseCorrectAnswers,saved.answers);replaceArray(exerciseRealAudioMaterials,saved.materials);
    replaceObject(audioTemplateSrc,saved.templates);replaceObject(audioTemplateDurations,saved.durations);
    replaceArray(analysisTextData,saved.textData);replaceObject(analysisQuestionMeta,saved.meta);replaceObject(questionPointNames,saved.points);
    replaceObject(analysisKnowledgeTypesByText,saved.knowledge);replaceObject(analysisHighlightsByText,saved.highlights);
    replaceObject(analysisWordNotes,saved.wordNotes);replaceObject(analysisTeacherWordNotes,saved.teacherNotes);
    assignTimeline(saved.timeline);
  }
  getQuestionPageForQuestion=function(number){
    if(activePaper){const material=activePaper.materials.find(m=>m.questions.includes(Number(number)));if(material)return Number(material.material)<=5?originalQuestionPage(number):'material-'+material.material;}
    return originalQuestionPage(number);
  };
  window.StudentMachine.setTrainingAdapter({enter,exit});
  window.StudentMachineTrainingAdapterLoaded=true;
})();
