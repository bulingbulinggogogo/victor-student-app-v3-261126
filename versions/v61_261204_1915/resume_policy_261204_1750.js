/* Save a recording identity, never a playback second offset. */
(function(global){
'use strict';
function bookmark(sequence,time=0){
 const rows=sequence||[];const at=Math.max(0,Number(time)||0);
 const current=rows.find(x=>at>=x.start&&at<x.end)||rows.at(-1);
 let item=current?.kind==='english'?current:null;
 if(!item&&current?.material){
  const same=rows.filter(x=>x.kind==='english'&&x.material===current.material&&x.section===current.section);
  item=same.find(x=>x.start>=at)||same.at(-1);
 }
 if(!item)item=rows.find(x=>x.kind==='english'&&x.start>=at)||rows.filter(x=>x.kind==='english').at(-1);
 return item?{material:item.material,section:item.section,repeat:Number(item.repeat)||1,src:item.src}:null;
}
function locate(sequence,saved){
 if(!saved)return null;
 const candidates=(sequence||[]).filter(x=>x.kind==='english'&&x.material===saved.material&&(!saved.section||x.section===saved.section));
 return candidates.find(x=>(Number(x.repeat)||1)===(Number(saved.repeat)||1)&&(!saved.src||x.src===saved.src))||candidates[0]||null;
}
function sanitize(session){const clean=JSON.parse(JSON.stringify(session));delete clean.position;delete clean.timelinePosition;delete clean.audioCurrentTime;return clean;}
global.StudentResumePolicy={bookmark,locate,sanitize};
})(typeof window!=='undefined'?window:globalThis);
