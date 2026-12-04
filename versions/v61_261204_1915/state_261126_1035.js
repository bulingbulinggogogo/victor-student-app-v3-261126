/* V53: student-side meeting rules. Formal task and book attempts have separate identities. */
(function(global){
'use strict';
const VERSION='学生端APP_v61_261204_1915', STORAGE_KEY='victor-student-app:v61:261204_1915', DAY=86400000;
const ALL=Array.from({length:20},(_,i)=>i+1);
const CORRECT={1:'A',2:'B',3:'B',4:'A',5:'B',6:'B',7:'C',8:'A',9:'C',10:'B',11:'A',12:'C',13:'C',14:'C',15:'A',16:'A',17:'C',18:'B',19:'C',20:'B'};
const copy=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
const PROMPTS={P01:{title:'无法提交',message:'您已经超过了老师的规定作答时间，无法提交',buttons:['我知道了']},P02:{title:'您已经超过了老师的规定作答时间，是否立即补交？',message:'',buttons:['放弃本次作答','立即补交']},P04:{title:'是否暂存本次作答？下次可继续作答',message:'',buttons:['放弃本次作答','确认暂存']}};
const SPECS=[
 ['T01','听力基础训练','practice',false,'future','locked'],
 ['T02','日常对话练习','practice',true,'open','new-draft'],
 ['T03','综合听力测试','exam',false,'open','new-draft'],
 ['T04','周末听力补交','practice',true,'late','new-draft'],
 ['T05','综合测试补交','exam',true,'late','new-draft'],
 ['T06','截止作答核对','practice',false,'late','new-draft'],
 ['T07','听力订正练习','practice',true,'open','mixed'],
 ['T08','听力测试订正','exam',false,'open','mixed'],
 ['T09','截止成绩查看','practice',false,'late','complete'],
 ['T10','历史听力作业','practice',true,'expired','mixed'],
 ['T11','任务成绩汇总','practice',false,'open','average'],
 ['T12','作业书籍关联','practice',true,'open','sync'],
 ['T13','考试截止核对','exam',false,'late','new-draft'],
 ['T14','逐日听力训练','practice',true,'open','daily'],
 ['T15','过期书籍已完成作业','practice',false,'expired','complete']
];
let state, channel, memory=null;const subscribers=new Set();
function now(){const c=state?.clock||{};return c.running===false?Number(c.now):Date.now()+Number(c.offsetMs||0);}
function answersFor(count=16,qs=ALL,wrongQuestions){const a={};qs.forEach((q,i)=>a[q]=(wrongQuestions?wrongQuestions.includes(q):i>=count)?(CORRECT[q]==='A'?'B':'A'):CORRECT[q]);return a;}
function score(answers,qs){const a={};qs.forEach(q=>{if(['A','B','C'].includes(answers?.[q]))a[q]=answers[q];});const c=qs.filter(q=>a[q]===CORRECT[q]).length;return {answers:a,correct:c,total:qs.length,correctCount:c,totalCount:qs.length,wrongCount:qs.length-c,accuracy:qs.length?100*c/qs.length:0,score:qs.length?Math.round(30*c/qs.length*100)/100:0,totalScore:30};}
function seed(p,owner,at,count=16,wrong){return {...score(answersFor(count,p.questions,wrong),p.questions),id:'seed-'+owner+'-'+p.id,sessionId:'seed-'+owner+'-'+p.id,questions:copy(p.questions),questionOrder:copy(p.questions),submittedAt:at,startedAt:at-186000,elapsedSeconds:186,durationSeconds:186,ordinal:1,optionOrders:{},source:'作业',taskId:owner,paperId:p.id};}
function fresh(){
 const at=Date.now(),books=[
 {id:'active-01',category:'active',title:'新高中英语听力进阶 高一下',edition:'2026·人教版',expiresAt:at+365*DAY},
 {id:'active-02',category:'active',title:'高中英语听力专项训练 高一分册',edition:'2026·专项训练',expiresAt:at+180*DAY},
 {id:'purchased-01',category:'purchased',title:'听力进阶 基础巩固',edition:'2025·基础训练',expiresAt:at-DAY},
 {id:'purchased-02',category:'purchased',title:'听力进阶 提升训练',edition:'2025·提升训练',expiresAt:at-30*DAY}
 ];
 const s={schemaVersion:2,version:VERSION,caseId:'personal',createdAt:at,revision:0,books,activeBookId:'active-01',tasks:[],attempts:{},drafts:{},learningDrafts:{},similarResults:{},optionOrderHistory:{},bookAttempts:{},bookPapers:[],settings:{shortDialoguePlayCount:2,speed:1,skipMainInstruction:false,skipReadingTime:false,similarSource:'gaokao'},clock:{offsetMs:0,running:true}};
 SPECS.forEach(([code,title,mode,allowLate,phase,condition],i)=>{
  const startAt=phase==='future'?at+DAY:at-(i+1)*DAY,endAt=phase==='future'?at+3*DAY:phase==='expired'?at-2*DAY:phase==='late'?at-DAY:at+30*DAY;
  const bookId=phase==='expired'?'purchased-01':code==='T12'?'active-02':'active-01';
  const task={id:'task-'+code.toLowerCase(),catalogCode:code,title,mode,allowLate,startAt,endAt,visibleAt:at-DAY*60,bookId,planDays:2,unlockMode:'all',randomOptions:true,published:true,papers:[1,2].map(n=>({id:code.toLowerCase()+'-paper-0'+n,title:code==='T12'?['综合训练一','综合训练二'][n-1]:['模拟试题一','模拟试题二'][n-1],questions:code==='T11'&&n===1?ALL.slice(0,10):ALL.slice(),bookPaperId:'book-paper-0'+n}))};
  if(condition==='daily'){task.unlockMode='daily';task.startAt=at-60000;task.papers[1].unlockAt=at+DAY;}
  s.tasks.push(task);
  if(['mixed','complete','average'].includes(condition))task.papers.forEach((p,j)=>{s.attempts[p.id]=[seed(p,task.id,Math.min(at-60000,endAt-60000),condition==='average'?(j?16:6):j?20:16,condition==='mixed'&&!j?[2,7,11,12,18]:null)];});
  if(['new-draft','sync','daily'].includes(condition)){
   const p=task.papers[condition==='daily'?0:1];
   if(condition==='mixed')return;
   s.drafts[p.id]={taskId:task.id,paperId:p.id,sessionId:'draft-'+p.id,answers:answersFor(4,ALL.slice(0,7)),optionOrders:{},section:'material-6',audioBookmark:{material:6,section:'second',repeat:1},startedAt:condition==='daily'?at-30000:at-120000,elapsedSeconds:condition==='daily'?30:120,audioFinished:false};
  }
  if(phase==='expired'&&condition!=='complete')delete s.attempts[task.papers[1].id];
 });
 return s;
}
function load(){try{const x=JSON.parse(global.localStorage.getItem(STORAGE_KEY)||'null');if(x?.version===VERSION)return x;}catch(_){}return fresh();}
state=load();state.similarResults||={};state.optionOrderHistory||={};
function emit(reason){subscribers.forEach(fn=>{try{fn(state,{reason});}catch(e){global.console?.error(e);}});}
function persist(reason){state.revision++;state.updatedAt=Date.now();try{global.localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch(_){memory=copy(state);}channel?.postMessage({revision:state.revision});emit(reason);}
function getTask(id){return state.tasks.find(t=>t.id===id)||null;}
function getPaper(t,p){return getTask(t)?.papers.find(x=>x.id===p)||null;}
function canEditTaskStart(id){const t=getTask(id);return !!t&&!t.startLocked&&now()<t.startAt;}
function lockStartedTasks(at=now()){let changed=false;for(const t of state.tasks)if(at>=t.startAt&&!t.startLocked){t.startLocked=true;changed=true;}return changed;}
function isBookExpired(id){const b=state.books.find(b=>b.id===id);return !!b&&now()>=b.expiresAt;}
function getBooks(cat){return state.books.map(b=>({...copy(b),expired:isBookExpired(b.id),category:isBookExpired(b.id)?'purchased':'active'})).filter(b=>!cat||cat===b.category);}
function pruneExpired(){let changed=false;for(const [p,d] of Object.entries(state.drafts)){if(isBookExpired(getTask(d.taskId)?.bookId)){delete state.drafts[p];changed=true;}}for(const [k,d] of Object.entries(state.learningDrafts)){if(!d.session)continue;const id=d.session?.bookOptions?.bookId;if(id&&isBookExpired(id)){delete state.learningDrafts[k];changed=true;}}return changed;}
function getPaperUnlockAt(t,p){const task=getTask(t),i=task?.papers.findIndex(x=>x.id===p)||0;return getPaper(t,p)?.unlockAt??(task?.startAt+(task?.unlockMode==='daily'?Math.floor(i/dailyCount(task))*DAY:0));}
function dailyCount(task){return Math.max(1,Math.ceil(task.papers.length/Math.max(1,task.planDays||1)));}
function getDraft(t,p){if(isBookExpired(getTask(t)?.bookId)){delete state.drafts[p];return null;}const d=state.drafts[p];return d?.taskId===t?copy(d):null;}
function saveDraft(t,p,d){const task=getTask(t);if(!getPaper(t,p)||now()<task.startAt||now()<getPaperUnlockAt(t,p)||now()<Number(task.visibleAt||0)||isBookExpired(task.bookId)||state.attempts[p]?.length)return null;const clean=copy(d);delete clean.position;delete clean.timelinePosition;delete clean.audioCurrentTime;state.drafts[p]={...clean,taskId:t,paperId:p};persist('draft');return getDraft(t,p);}
function discardDraft(t,p){delete state.drafts[p];persist('discard');return true;}
function paperStatus(t,p){const task=getTask(t),paper=getPaper(t,p);if(!task||!paper)return {visible:false,attempts:[]};const attempts=state.attempts[p]||[],latest=attempts.at(-1)||null,at=now(),started=at>=task.startAt,unlocked=at>=getPaperUnlockAt(t,p),expired=at>=task.endAt,bookExpired=isBookExpired(task.bookId),draft=getDraft(t,p),visible=at>=Number(task.visibleAt||0),canSubmit=visible&&started&&unlocked&&!bookExpired&&(!expired||task.allowLate);return {visible,started,unlocked,unlockAt:getPaperUnlockAt(t,p),expired,bookExpired,hasAttempt:!!latest,everPassed:!!latest,latest:copy(latest),attempts:copy(attempts),attemptCount:attempts.length,hasDraft:!!draft,canResume:visible&&started&&unlocked&&!bookExpired&&!!draft,canStart:canSubmit&&!latest,canRedo:visible&&!!latest&&!bookExpired&&latest.wrongCount>0,canReview:visible&&!!latest&&!bookExpired,published:true,phase:bookExpired?'book_expired':!unlocked?'locked':expired?'ended':'answering'};}
function getTaskStats(t){const task=getTask(t),a=(task?.papers||[]).map(p=>paperStatus(t,p.id).latest).filter(Boolean);return {total:task?.papers.length||0,completed:a.length,accuracy:a.length?a.reduce((n,x)=>n+x.accuracy,0)/a.length:null,correct:a.reduce((n,x)=>n+x.correctCount,0),questions:a.reduce((n,x)=>n+x.totalCount,0)};}
function taskStatus(t){const x=getTask(t),s=getTaskStats(t);if(s.completed===s.total&&s.total)return 'completed';if(isBookExpired(x.bookId))return 'history';if(now()>=x.endAt)return x.allowLate&&!isBookExpired(x.bookId)?'makeup':'history';return 'pending';}
function validateSubmit(t,p,data){const x=getTask(t),s=paperStatus(t,p);if(isBookExpired(x.bookId))return {status:'blocked',reason:'book_expired',message:'书籍已过期，无法提交'};if(!s.visible)return {status:'locked',message:'任务尚未公开，无法提交'};if(!s.started||!s.unlocked)return {status:'locked',message:'该套题尚未解锁，无法提交'};if(data.redo)return null;if(s.expired&&!x.allowLate)return {status:'blocked',prompt:'P01',message:PROMPTS.P01.message};if(s.expired&&!data.confirmLate)return {status:'late_confirmation',prompt:'P02',message:PROMPTS.P02.message};return null;}
function buildRecord(p,previous,data,owner){
 const qs=p.questions;let answers=copy(data.answers||{}),orders=copy(data.optionOrders||{}),elapsed=Math.max(0,Number(data.elapsedSeconds)||0);
 if(previous){const wrong=qs.filter(q=>previous.answers[q]!==CORRECT[q]);if(wrong.some(q=>!answers[q]))return {status:'missing'};answers={...previous.answers,...Object.fromEntries(wrong.map(q=>[q,answers[q]]))};orders={...previous.optionOrders,...Object.fromEntries(wrong.filter(q=>orders[q]).map(q=>[q,orders[q]]))};elapsed+=previous.elapsedSeconds||0;}
 if(qs.some(q=>!['A','B','C'].includes(answers[q])))return {status:'missing'};
 const at=now(),id=data.sessionId||('session-'+at+'-'+Math.random().toString(36).slice(2));
 return {status:'success',attempt:{...score(answers,qs),...owner,id:'attempt-'+id,sessionId:id,questions:copy(qs),questionOrder:copy(previous?.questionOrder?.length?previous.questionOrder:qs),optionOrders:orders,startedAt:data.startedAt||at,submittedAt:at,elapsedSeconds:elapsed,durationSeconds:elapsed,ordinal:(previous?.ordinal||0)+1,kind:previous?'wrong':'formal'}};
}
function syncToBook(task,p,attempt){const bookPaper=state.bookPapers.find(x=>x.id===p.bookPaperId);if(!bookPaper||bookPaper.questions.length!==p.questions.length||!bookPaper.questions.every(q=>p.questions.includes(q)))return;const records=(state.bookAttempts[task.bookId]||={})[p.bookPaperId]||=[];const last=records.at(-1);if(last&&last.submittedAt>attempt.submittedAt)return;records.push({...copy(attempt),bookId:task.bookId,bookPaperId:p.bookPaperId,source:'作业',sourceTaskId:task.id});delete state.learningDrafts['book:'+task.bookId+':'+p.bookPaperId];}
function submit(data={}){
 const task=getTask(data.taskId),p=getPaper(data.taskId,data.paperId);if(!p)return {status:'blocked',message:'未找到对应套题'};
 const records=state.attempts[p.id]||=[];const duplicate=records.find(a=>a.sessionId===data.sessionId);if(duplicate)return {status:'success',attempt:copy(duplicate),duplicate:true};
 const rejected=validateSubmit(task.id,p.id,data);if(rejected)return rejected;
 const prev=records.at(-1);if(prev&&!data.redo)return {status:'blocked',message:'本套试题已提交，请通过错题重做继续练习'};
 if(data.redo&&(!prev||!prev.wrongCount))return {status:'blocked',message:'当前没有可重做的错题'};
 const result=buildRecord(p,prev,data,{taskId:task.id,paperId:p.id,source:'作业'});if(result.status!=='success')return result;
 result.attempt.late=now()>=task.endAt;records.push(result.attempt);delete state.drafts[p.id];syncToBook(task,p,result.attempt);persist('submit');return copy(result);
}
function ensureBookLibrary(papers){if(state.bookPapers.length)return;state.bookPapers=copy(papers);state.books.forEach((b,i)=>{state.bookAttempts[b.id]||={};papers.forEach((p,j)=>{if(j<2&&b.id!=='active-02'){const a=seed(p,b.id,Math.min(state.createdAt-(10+i)*DAY+j*60000,b.expiresAt-(2-j)*60000),j?20:16);delete a.taskId;delete a.paperId;Object.assign(a,{bookId:b.id,bookPaperId:p.id,source:'自主练习'});state.bookAttempts[b.id][p.id]=[a];}});});const p=papers[2];if(p)state.learningDrafts['book:active-01:'+p.id]={session:{sessionId:'book-draft',bookOptions:{bookId:'active-01',bookPaperId:p.id,title:p.title,returnView:'book-learning',mode:'normal',questions:p.questions},startedAt:now()-90000,elapsedSeconds:90,audioBookmark:{material:6,section:'second',repeat:1},section:'material-6',answers:answersFor(7,ALL.slice(0,7)),optionOrders:{}}};const syncPaper=papers[0];if(syncPaper){delete state.bookAttempts['active-02'][syncPaper.id];state.learningDrafts['book:active-02:'+syncPaper.id]={session:{sessionId:'book-sync-draft',bookOptions:{bookId:'active-02',bookPaperId:syncPaper.id,title:syncPaper.title,returnView:'book-learning',mode:'normal',questions:syncPaper.questions},startedAt:now()-30000,elapsedSeconds:30,audioBookmark:{material:1,section:'first',repeat:1},section:'first',answers:{1:'A'},optionOrders:{}}};}for(const task of state.tasks)for(const paper of task.papers){const latest=state.attempts[paper.id]?.at(-1);if(latest)syncToBook(task,paper,latest);}persist('books');}
function getBookAttempts(b,p){return copy(state.bookAttempts[b]?.[p]||[]);}
function saveBookAttempt(b,p,data){if(isBookExpired(b))return {status:'blocked',message:'书籍已过期，无法提交'};const paper=state.bookPapers.find(x=>x.id===p);if(!paper)return {status:'blocked',message:'未找到书籍试题'};const records=(state.bookAttempts[b]||={})[p]||=[],duplicate=records.find(a=>a.sessionId===data.sessionId);if(duplicate)return {status:'success',attempt:copy(duplicate),duplicate:true};const prev=records.at(-1);if(prev&&!data.redo)return {status:'blocked',message:'本套试题已提交，请通过错题重做继续练习'};const r=buildRecord(paper,prev,data,{bookId:b,bookPaperId:p,source:'自主练习'});if(r.status!=='success')return r;records.push(r.attempt);delete state.learningDrafts['book:'+b+':'+p];persist('book-submit');return copy(r);}
function getBookStats(b){const a=state.bookPapers.map(p=>getBookAttempts(b,p.id).at(-1)).filter(Boolean),last=a.slice().sort((a,b)=>b.submittedAt-a.submittedAt)[0];return {learned:a.length,total:state.bookPapers.length,accuracy:a.length?a.reduce((n,x)=>n+x.accuracy,0)/a.length:null,lastAttempt:last||null};}
function getLearningDraft(k){pruneExpired();return copy(state.learningDrafts[k]||null);}
function saveLearningDraft(k,d){if(d.training)return null;const owner=d.session?.bookOptions;if(owner?.bookPaperId&&state.bookAttempts[owner.bookId]?.[owner.bookPaperId]?.length)return null;if(isBookExpired(d.session?.bookOptions?.bookId))return null;const saved=copy(d);if(saved.session){delete saved.session.position;delete saved.session.timelinePosition;delete saved.session.audioCurrentTime;}state.learningDrafts[k]=saved;persist('learning-draft');return copy(d);}
function getOptionOrderHistory(key){return copy(state.optionOrderHistory?.[key]||{});}
function saveOptionOrderHistory(key,orders){state.optionOrderHistory||={};state.optionOrderHistory[key]=copy(orders);persist('option-orders');return getOptionOrderHistory(key);}
function getSimilarResult(ownerKey,baseQuestion){return copy(state.similarResults?.[ownerKey+':q'+Number(baseQuestion)]||null);}
function saveSimilarResult(value){const bundle=value?.attempt?.similarBundle;if(!bundle?.ownerKey||!bundle.baseQuestion)return null;state.similarResults||={};state.similarResults[bundle.ownerKey+':q'+Number(bundle.baseQuestion)]=copy(value);persist('similar-result');return copy(value);}
function discardLearningDraft(k){delete state.learningDrafts[k];persist('learning-discard');}
function resultPolicy(t,p,a,{bookId=null}={}){const task=getTask(t),expired=isBookExpired(bookId||task?.bookId),s=task?paperStatus(t,p):null;return {hasAttempt:!!a,published:true,showAccuracy:!!a,showScore:!!a,showCounts:!!a,canReview:!!a&&!expired&&(!s||s.visible),canRetake:false,canRedo:!!a&&!expired&&(!s||s.visible),reviewBlockedMessage:expired?'书籍已过期':'暂无作答结果，请先完成本套试题'};}
function validateTaskWindow(task,books=state.books){
 if(!Number.isFinite(task.startAt)||!Number.isFinite(task.endAt)||task.endAt<=task.startAt)throw Error('截止时间应晚于开始时间');
 const book=books.find(b=>b.id===task.bookId);if(!book)throw Error('未找到关联书籍');
 if(!Number.isFinite(book.expiresAt)||task.endAt>=book.expiresAt)throw Error('书籍到期时间必须晚于任务截止时间');
 for(const [i,paper] of task.papers.entries()){const unlock=paper.unlockAt??(task.startAt+(task.unlockMode==='daily'?Math.floor(i/dailyCount(task))*DAY:0));if(unlock<task.startAt||unlock>task.endAt)throw Error('套题解锁时间必须位于任务开始和截止时间内');}
}
function updateTask(id,patch){const t=getTask(id);if(!t)return null;if(patch.startAt!==undefined&&patch.startAt!==t.startAt&&!canEditTaskStart(id))throw Error('任务已到开始时间，开始时间不可修改');const next=copy(t);for(const k of ['title','mode','startAt','endAt','allowLate','planDays','unlockMode','bookId'])if(patch[k]!==undefined)next[k]=patch[k];validateTaskWindow(next);if(now()>=next.startAt)next.startLocked=true;Object.assign(t,next);persist('task-config');return copy(t);}
function updateBook(id,patch){const b=state.books.find(b=>b.id===id);if(!b)return null;const next={...b,...copy(patch)};if(!Number.isFinite(next.expiresAt))throw Error('请填写有效的书籍到期时间');const books=state.books.map(x=>x.id===id?next:x);for(const t of state.tasks.filter(t=>t.bookId===id))validateTaskWindow(t,books);delete next.expired;Object.assign(b,next);delete b.expired;pruneExpired();persist('book-config');return copy(b);}
function setClock(v){
 const real=v===null||v==='real',at=real?Date.now():Number(v?.now??v);
 if(!Number.isFinite(at))throw Error('请填写有效的演示时间');
 for(const task of state.tasks)if(at<task.startAt&&task.papers.some(p=>(state.attempts[p.id]?.length||state.drafts[p.id])))throw Error('该时间早于已有作答数据的任务开始时间，无法应用；原记录和存稿已保留');
 lockStartedTasks();state.clock=real?{offsetMs:0,running:true}:{offsetMs:at-Date.now(),running:v.running!==false,now:at};lockStartedTasks();pruneExpired();persist('clock');return now();
}
function updateSettings(p){for(const k of ['speed','shortDialoguePlayCount','skipMainInstruction','skipReadingTime','similarSource'])if(p[k]!==undefined)state.settings[k]=p[k];persist('settings');return copy(state.settings);}
function getCatalog(){return state.tasks.map(t=>({id:t.catalogCode,taskId:t.id,title:getTaskFullLabel(t.id),group:t.mode==='exam'?'考试模式':'练习模式',paperCount:t.papers.length}));}
function cases(){return getCatalog().map(g=>({...g,category:g.group,description:SPECS.find(s=>s[0]===g.id)?.slice(4).join(' / '),entry:'detail',paperId:getTask(g.taskId).papers[0].id,expected:'见本版案例清单'}));}
function resetShowcaseScenario(id){const item=cases().find(c=>c.id===id||c.taskId===id),f=fresh();if(!item)return;const i=state.tasks.findIndex(t=>t.id===item.taskId),t=f.tasks[i];validateTaskWindow(t);state.tasks[i]=t;for(const p of t.papers){delete state.attempts[p.id];delete state.drafts[p.id];if(f.attempts[p.id])state.attempts[p.id]=f.attempts[p.id];if(f.drafts[p.id])state.drafts[p.id]=f.drafts[p.id];}persist('reset-task');}
function refresh(){try{const s=JSON.parse(global.localStorage.getItem(STORAGE_KEY));if(s?.revision>state.revision){state=s;pruneExpired();emit('external');}}catch(_){}return state;}
try{channel=new global.BroadcastChannel(STORAGE_KEY);channel.onmessage=refresh;}catch(_){}
global.addEventListener?.('storage',e=>{if(e.key===STORAGE_KEY)refresh();});
let expirySignature='';function tickPolicies(){const startLocked=lockStartedTasks(),signature=state.books.map(b=>isBookExpired(b.id)).join(',')+state.tasks.map(t=>paperStatus(t.id,t.papers[0].id).phase).join(',');if(startLocked||signature!==expirySignature){expirySignature=signature;pruneExpired();persist('policy-time');}}
function taskTimeLabel(t){return now()<t.startAt?'未开始':now()>=t.endAt?'已截止':'截止前';}
function getTaskFullLabel(id){const t=getTask(id);if(!t)return '';const x=getTaskStats(id);return [t.catalogCode+' '+(t.mode==='exam'?'考试模式':'练习模式'),({pending:'待完成',makeup:'待补交',completed:'已完成',history:'已结束未完成'})[taskStatus(id)],taskTimeLabel(t),t.allowLate?'允许补交':'禁止补交','完成'+x.completed+'/'+x.total,isBookExpired(t.bookId)?'书籍已过期':'书籍有效',t.title].join('｜');}
function getPaperFullLabel(t,p){const task=getTask(t),paper=getPaper(t,p);if(!paper)return '';const x=paperStatus(t,p);const code=task.catalogCode+'-'+String(task.papers.indexOf(paper)+1).padStart(2,'0');return [code,x.hasAttempt?'已提交'+(x.latest.kind==='wrong'?'·重做后结果':''): '首次未提交',x.hasDraft?'有存稿':'无存稿',x.unlocked?'已解锁':'未解锁',taskTimeLabel(task),task.allowLate?'允许补交':'禁止补交',x.bookExpired?'书籍已过期':'书籍有效',x.latest?(x.latest.wrongCount?'剩余错题'+x.latest.wrongCount+'道':'全部正确'):'无作答结果',paper.title].join('｜');}
function getBookPaperLabel(b,p){const paper=state.bookPapers.find(x=>x.id===p);if(!paper)return '';const a=getBookAttempts(b,p).at(-1),draft=getLearningDraft('book:'+b+':'+p);return [paper.title,a?'已提交'+(a.kind==='wrong'?'·重做后结果':''):'首次未提交',draft?'有存稿':'无存稿',isBookExpired(b)?'书籍已过期':'书籍有效',a?(a.wrongCount?'剩余错题'+a.wrongCount+'道':'全部正确'):'无作答结果'].join('｜');}
function getClassroom(){return {name:'济南市第一中学 2026级1班',school:'济南市第一中学',className:'2026级1班',currentStudentId:'20260708',members:['李兰兰','王晨曦','张若涵','刘子昂','陈雨桐','杨浩然','赵欣怡','黄思远','周语彤','吴嘉树','徐可心','孙博文','胡嘉怡','朱俊熙'].map((name,i)=>({name,studentId:String(20260708+i)}))};}
const api={getOptionOrderHistory,saveOptionOrderHistory,getSimilarResult,saveSimilarResult,getClassroom,VERSION,STORAGE_KEY,SCHEMA_VERSION:2,PROMPTS,CORRECT_ANSWERS:CORRECT,NAME_CODEBOOK:[],getState:()=>state,getTask,getPaper,canEditTaskStart,getBooks,isBookExpired,updateBook,selectBook(id){state.activeBookId=id;persist('select-book');return getBooks().find(b=>b.id===id);},now,setClock,updateTask,updateSettings,submit,saveDraft,getDraft,discardDraft,getLearningDraft,saveLearningDraft,discardLearningDraft,paperStatus,taskStatus,getTaskStats,dailyCount,getPaperUnlockAt,resultPolicy,answersFor,ensureBookLibrary,getBookPapers:()=>copy(state.bookPapers),getBookAttempts,getBookStats,saveBookAttempt,syncToBook,getCatalog,getShowcaseScenarios:cases,getTaskLabel:getTaskFullLabel,getTaskFullLabel,getPaperLabel:getPaperFullLabel,getPaperFullLabel,getBookPaperLabel,taskStableCode:t=>t.catalogCode,getCase:id=>cases().find(c=>c.id===id),resetShowcaseScenario,prepareShowcaseScenario:(t,p)=>getDraft(t,p),getStorageKey:()=>STORAGE_KEY,isPersistent:()=>true,refresh,tickPolicies,subscribe(fn){subscribers.add(fn);return()=>subscribers.delete(fn);},resolveCatalogCase:id=>cases().filter(c=>c.id===id),selectCase:()=>state,resetCase:resetShowcaseScenario,getExpiredBookRecords:()=>[],publishTask(){},passRateOf:()=>0};
Object.defineProperty(api,'cases',{get:cases});global.StudentDemo=api;
lockStartedTasks();pruneExpired();global.setInterval?.(tickPolicies,500);
})(typeof window==='undefined'?globalThis:window);
