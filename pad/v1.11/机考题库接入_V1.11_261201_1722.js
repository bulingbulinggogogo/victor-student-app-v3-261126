window.machineAttempt = null;
window.machinePaperIndex = 0;
function machineQuestion(number) { return machinePaperSnapshot()?.questions.find(q=>Number(q.number)===Number(number)) || null; }
// Export the active Pad paper together with the data used by its analysis page.
function copyPaperData(value) {
  return JSON.parse(JSON.stringify(value));
}

function absolutePaperAssets(value) {
  if (typeof value === 'string' && /^(assets|机考)\//.test(value)) {
    return new URL(value, document.baseURI).href;
  }
  if (Array.isArray(value)) return value.map(absolutePaperAssets);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, absolutePaperAssets(item)]));
  }
  return value;
}

function currentPadPaper() {
  const materials = exerciseRealAudioMaterials.map(item => {
    const measured = window.PAD_CLEAN_AUDIO.byMaterial[item.material];
    return { material: item.material, questions: [...item.questions], src: measured.src, duration: measured.duration };
  });
  const questions = activeQuestionSet.map(number => {
    const source = getAnalysisQuestionData(number);
    const material = materials.find(item => item.questions.includes(number));
    const textData = analysisTextData.find(item => item.textNo === material.material);
    return {
      number,
      questionId: 'demo-source-11114-q' + number,
      materialId: 'demo-source-11114-text' + material.material,
      stem: source.title,
      options: source.options.map(item => item.text),
      answer: source.correct,
      meta: copyPaperData(analysisQuestionMeta[number]),
      pointName: questionPointNames[number],
      textData: copyPaperData(textData),
      audio: textData.audioPath,
      audioSourceRate: 1
    };
  });
  return {
    sourcePaperKey: 'demo-source-11114',
    contentVersion: 'pad-source-261023',
    title: activeResultTitle,
    groups: [[1, 2, 3, 4, 5], ...materials.slice(5).map(item => [...item.questions])],
    questions,
    materials,
    analysisSnapshot: copyPaperData({
      knowledgeTypesByText: analysisKnowledgeTypesByText,
      highlightsByText: analysisHighlightsByText,
      wordNotes: analysisWordNotes,
      teacherWordNotes: analysisTeacherWordNotes
    })
  };
}

function buildMachinePaper(source, id) {
  const paper = copyPaperData(source);
  delete paper.sourceArchive;
  delete paper.analysisSnapshot?.sourceRecords;
  delete paper.analysisSnapshot?.lexicalSourceRecords;
  paper.id = id;
  paper.label = id === 'single' ? '单卷' : id + '卷';
  const template = window.ANHUI_AUDIO;
  const structure = paper.materials.slice(5).map(item => item.questions.length).join('');
  const secondInstructions = template.secondSegments[structure];
  if (!secondInstructions) throw new Error('缺少当前题组结构的机考指令');
  const phases = [];
  function sound(kind, track, page = 0, material = null, repeat = null) {
    if (!track || !(track.duration > 0)) throw new Error('机考音频或时长缺失');
    phases.push({ type: 'audio', kind, page, material, repeat, section: page === 0 ? 1 : 2,
      file: track.src, start: 0, end: track.duration, sourceRate: 1 });
  }
  function clock(kind, seconds, page, material = null) {
    phases.push({ type: 'timer', kind, seconds, page, material, section: page === 0 ? 1 : 2 });
  }
  if (id === 'B') sound('cover', template.coverB);
  sound('intro', template.firstInstruction);
  for (const material of paper.materials) {
    const page = material.material <= 5 ? 0 : material.material - 5;
    if (material.material === 6) sound('intro', template.secondInstruction, page);
    if (page === 0) clock('read', 5, page, material.material);
    sound('ding', template.ding, page, material.material);
    sound('instruction', page === 0 ? template.firstSegments[material.material] : secondInstructions[material.material], page, material.material);
    if (page > 0) clock('read', material.questions.length * 5, page, material.material);
    sound('listen', material, page, material.material, 1);
    sound('listen', material, page, material.material, 2);
    clock('answer', material.questions.length * 5, page, material.material);
  }
  sound('checkIntro', template.checks[id]);
  clock('check', 120, 0);
  if (id !== 'A') sound('ending', template.ending);
  paper.phases = phases;
  return absolutePaperAssets(paper);
}

function machinePaperSnapshot() {
  return window.machineAttempt?.papers?.[window.machinePaperIndex] || null;
}

function activeAnalysisSnapshot() {
  return machinePaperSnapshot()?.analysisSnapshot || null;
}

function machineAnalysisDetails(textData) {
  const snapshot = activeAnalysisSnapshot();
  if (!snapshot) return '';
  const entries = snapshot.explanationsByText?.[textData.textNo] || [];
  const shown = entries.filter(item => item.type === analysisActiveTab && (!item.questionNumber || item.questionNumber === currentAnalysisQuestion));
  const notes = shown.map(item => {
    const media = (item.media || []).map(asset => {
      const src = escapeHTML(asset.src);
      if (asset.type === 'audio') return `<audio controls preload="none" src="${src}"></audio>`;
      if (asset.type === 'video') return `<video controls preload="none" src="${src}"></video>`;
      if (asset.type === 'image') return `<img src="${src}" alt="${escapeHTML(asset.caption || item.term || '')}">`;
      return '';
    }).join('');
    return `<section class="analysis-source-note"><strong>${escapeHTML(item.lexicalEntry?.word || item.term || item.type)}</strong><p>${escapeHTML(item.content || '')}</p>${media}</section>`;
  }).join('');
  const answer = machineQuestion(currentAnalysisQuestion)?.analysis;
  return notes + (answer ? `<section class="analysis-source-note"><strong>答案解析</strong><p>${escapeHTML(answer)}</p></section>` : '');
}
