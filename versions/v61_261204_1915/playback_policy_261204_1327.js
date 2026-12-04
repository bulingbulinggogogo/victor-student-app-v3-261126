/* Phase labels and seek rules aligned to the current official teacher player.
 * The student's existing exam restriction remains independent of phase rules.
 */
(function(global){
  'use strict';
  function countdown(seconds){const n=Math.max(0,Math.ceil(Number(seconds)||0));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');}
  function describe({kind='',repeat=1,remaining=0,total=0,exam=false,ended=false,expired=false,finished=false,paused=false}={}){
    const phase=finished?'completed':({english:'recording',instruction:'instruction',ding:'ding',read:'reading',answer:'answering',check:'checking',end:'ending'})[kind]||'idle';
    const clock=countdown(remaining);
    const label={idle:'套题播放',instruction:'听指令',ding:'听指令',reading:'请阅读相关小题 '+clock,recording:'听录音 · 第'+(Number(repeat)||1)+'遍',answering:'请回答 '+clock,checking:'请检查 '+clock,ending:'听指令',completed:'本次练习完成'}[phase];
    const canSeek=phase==='recording'&&Number(total)>0&&!exam&&!ended&&!expired&&!finished;
    return {phase,label:label+(paused&&!['idle','completed'].includes(phase)?' · 已暂停':''),canSeek,showProgress:canSeek};
  }
  global.StudentPlaybackPolicy={describe,countdown};
})(typeof window!=='undefined'?window:globalThis);
