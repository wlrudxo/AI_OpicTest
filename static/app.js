'use strict';
// Compared with the Korean official tutorial on 2026-09-17; see docs/SURVEY_AUDIT_2026-09-17.md.
// Absence from the tutorial does not prove absence from the actual exam.
let surveyPresets = {}, activeSurveyPreset = '';
function presetStatus(){const el=$('preset-status');el.hidden=!activeSurveyPreset;el.textContent=activeSurveyPreset+' 설문을 불러왔습니다. '+(radio('study')?'선택 내용을 확인하고 Next를 눌러주세요.':'수강 정보는 처음 한 번 선택해주세요. 다음부터 이 브라우저에서 기억합니다.');}
function useSurveyPreset(id){const preset=surveyPresets[id];if(!preset)throw new Error('저장된 설문이 없습니다.');let study=preset.study_type;try{study=study||JSON.parse(localStorage.getItem('opic-preset-study')||'{}')[id]||'';}catch{}localStorage.setItem('opic-survey',JSON.stringify({...preset,study}));renderSurvey();document.querySelectorAll('#levels input').forEach(e=>e.checked=Number(e.value)===preset.level);$('set-number').value=String(preset.set_number);$('mode').value=preset.mode;resumeMode=false;surveyPart=0;surveyPage();}
const surveyRecentExamReported = new Set(['gaming','reading']); // User saw these in the exam last week.
const surveyDemoExtra = new Set(['cooking_shows','gaming','social_posts','job_search','bars','texting','billiards','volunteering','driving','test_prep','news','cafe','chess','tv','shopping','reality_shows','travel_reading','photography','investing','newspapers','reading','taekwondo','exercise_classes']);
function radio(name){return document.querySelector(`input[name="${name}"]:checked`)?.value||'';}
function surveyPage(){setupStep(0);document.querySelectorAll('.survey-part').forEach((e,i)=>e.hidden=i!==surveyPart);$('part-title').textContent=`Part ${surveyPart+1} of 4`;}
function surveyNext(){if(surveyPart===0&&!radio('occupation'))throw new Error('종사 분야를 선택해주세요.');if(surveyPart===1&&(!radio('student')||!radio('study')))throw new Error('학생 여부와 강의 정보를 선택해주세요.');if(surveyPart===2&&!radio('residence'))throw new Error('거주 형태를 선택해주세요.');if(surveyPart<3){surveyPart++;surveyPage();return;}const selected=topicsChosen();if(selected.length<12)throw new Error('총 12개 이상의 항목을 선택해주세요.');for(const group of [...new Set(topicCatalog.map(t=>t.group))]){const entries=topicCatalog.filter(t=>t.group===group);if(entries.filter(t=>selected.includes(t.id)).length<entries[0].minimum)throw new Error(entries[0].group_label+' '+entries[0].minimum+'개 이상 선택해주세요.');}localStorage.setItem('opic-survey',JSON.stringify({profile_id:activeSurveyPreset,topics:selected,occupation:radio('occupation'),student:radio('student'),study:radio('study'),residence:radio('residence')}));if(activeSurveyPreset){let studies={};try{studies=JSON.parse(localStorage.getItem('opic-preset-study')||'{}');}catch{}studies[activeSurveyPreset]=radio('study');localStorage.setItem('opic-preset-study',JSON.stringify(studies));}setupStep(1);}
function renderSurvey(){const groups=[...new Set(topicCatalog.map(t=>t.group))];$('topics').innerHTML=groups.map(g=>{const entries=topicCatalog.filter(t=>t.group===g);return `<div class="survey-group"><h3>${escapeHTML(entries[0].group_label)} (${entries[0].minimum===2?'두':'한'} 개 이상 선택)</h3>${entries.map(t=>`<label><input type="checkbox" value="${t.id}">${escapeHTML(t.name)}${surveyRecentExamReported.has(t.id)?' <small title="사용자가 지난주 실제 시험 설문에서 확인했다고 알려준 항목 (2026-09-17)">[실전 확인]</small>':surveyDemoExtra.has(t.id)?' <small title="2025~2026년 공개 설문 정리 자료에서 확인. 공식 체험판에는 없지만 실전 부존재를 뜻하지 않음">[공개자료 확인]</small>':''}</label>`).join('')}</div>`;}).join('');const count=()=>{$('topic-count').textContent=topicsChosen().length+'개 항목을 선택했습니다.';};$('topics').onchange=count;function study(){$('study-correction').hidden=true;const yes=radio('student')==='예';$('study-title').textContent=yes?'현재 어떤 강의를 듣고 있습니까?':'최근 어떤 강의를 수강했습니까?';const choices=yes?['학위 과정 수업','전문 기술 향상을 위한 평생 학습','어학수업']:['학위 과정 수업','전문 기술 향상을 위한 평생 학습','어학수업','수강 후 5년 이상 지남'];$('study-type').innerHTML=choices.map(v=>`<label><input type="radio" name="study" value="${v}">${v}</label>`).join('');}$('student').onchange=study;study();try{const saved=JSON.parse(localStorage.getItem('opic-survey')||'null');if(saved){activeSurveyPreset=['KT','SH'].includes(saved.profile_id)?saved.profile_id:'';for(const name of ['occupation','student','residence'])document.querySelectorAll(`input[name="${name}"]`).forEach(e=>e.checked=e.value===saved[name]);study();document.querySelectorAll('input[name="study"]').forEach(e=>e.checked=e.value===saved.study);if(saved.study&&!radio('study'))$('study-correction').hidden=false;document.querySelectorAll('#topics input').forEach(e=>e.checked=saved.topics.includes(e.value));}}catch{}count();presetStatus();}
function renderLevels(){const descriptions=['나는 10단어 이하의 단어로 말할 수 있습니다.','나는 기본적인 물건, 색깔, 요일, 음식, 의류, 숫자 등을 말할 수 있습니다. 나는 항상 완벽한 문장을 구사하지는 못하고 간단한 질문도 하기 어렵습니다.','나는 나 자신, 직장, 친숙한 사람과 장소, 일상에 대한 기본적인 정보를 간단한 문장으로 전달할 수 있습니다. 간단한 질문을 할 수 있습니다.','나는 나 자신, 일/학교, 취미에 대해 간단한 대화를 할 수 있습니다. 나는 이런 친숙한 주제와 일상에 대해 일련의 간단한 문장들을 쉽게 만들어 낼 수 있습니다. 내가 필요한 것을 얻기 위한 질문도 할 수 있습니다.','나는 친숙한 주제와 가정, 일/학교, 개인 및 사회적 관심사에 대해 대화할 수 있습니다. 나는 일어난 일과 일어나고 있는 일, 일어날 일에 대해 문장을 연결하여 말할 수 있습니다. 필요한 경우 설명도 할 수 있습니다. 일상 생활에서 예기치 못한 상황이 발생하더라도 임기응변으로 대처할 수 있습니다.','나는 일/학교, 개인적인 관심사, 시사 문제에 대한 어떤 대화나 토론에도 자신 있게 참여할 수 있습니다. 나는 대부분의 주제에 관해 높은 수준의 정확성과 폭넓은 어휘로 상세히 설명할 수 있습니다.'];$('levels').innerHTML=descriptions.map((v,i)=>`<div class="level-row"><span>${i+1}</span><label><input type="radio" name="level" value="${i+1}" ${i===4?'checked':''}><button type="button" class="sample-level" data-level="${i}">◖ Sample Audio</button> ${v}</label></div>`).join('');const samples=['Home. Family. Coffee. Park.','I live in an apartment. I like coffee. My friend is nice.','I live in a small apartment near a park. I usually take a walk after work. What do you like to do?','I enjoy walking in the park after work because it helps me relax. I usually go with a friend, and we talk about our day.','Last weekend, I planned to meet a friend at a cafe, but it was unexpectedly closed. I called her and suggested another place nearby. In the end, we found a quiet restaurant and had a great time.','Working from home has changed the way people organize their lives. Although it offers considerable flexibility, it can also blur the boundary between work and personal time. Establishing a consistent routine helps people benefit from that flexibility without feeling that they are always at work.'];document.querySelectorAll('[data-level]').forEach(b=>b.onclick=async e=>{e.preventDefault();cancelSpeech();try{await speak(samples[Number(b.dataset.level)]);}catch(error){note(error.message);}});}
const $ = id => document.getElementById(id);
function previewRecord(target){const type=['audio/webm;codecs=opus','audio/webm','audio/mp4'].find(t=>MediaRecorder.isTypeSupported(t));const parts=[];const r=new MediaRecorder(stream,{mimeType:type});r.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};r.onstop=()=>{const audio=$(target);if(audio.dataset.url)URL.revokeObjectURL(audio.dataset.url);const url=URL.createObjectURL(new Blob(parts,{type}));audio.dataset.url=url;audio.src=url;audio.hidden=false;};r.start(500);return r;}
const pages = ['welcome','setup','exam','adjust','review','history-page'];
let readyCopy='';
let session, stream, context, recorder, recordStart=0, phase='idle', busy=false;
let replayUntil=0, frame, tick, reviewPoll, resultPoll, pending=null, recordingDone, speechToken=0;
let micReady=false, soundReady=false, resumeMode=false, reviewVersion='', surveyPart=0, topicCatalog=[]; let checkRecorder, checkChunks=[], checkURL, sampleRecorder, sampleChunks=[], sampleURL;
const note = text => { $('notice').textContent=text; };
const format = seconds => `${String(Math.floor(Math.max(0,seconds)/60)).padStart(2,'0')}:${String(Math.floor(Math.max(0,seconds)%60)).padStart(2,'0')}`;
const escapeHTML = text => String(text??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function show(id){for(const p of pages)$(p).hidden=p!==id;note('');window.scrollTo(0,0);}
async function api(path,method='GET',body,headers={}){
 const options={method,headers}; if(body!==undefined){if(body instanceof Blob){options.body=body;options.headers['Content-Type']=body.type;}else{options.body=JSON.stringify(body);options.headers['Content-Type']='application/json';}}
 const r=await fetch('/api'+path,options);const data=await r.json();if(!r.ok)throw new Error(typeof data.detail==='string'?data.detail:'요청을 처리할 수 없습니다.');return data;
}
const route = suffix => `/sessions/${session.id}${suffix}`;
const isPractice = () => session?.setup.mode==='practice';
const timeUp = () => session.deadline!=null&&Date.now()/1000>=session.deadline;
function bind(id,fn){$(id).onclick=async()=>{try{await fn();}catch(e){note(e.message);}};}
const dbPromise=new Promise((resolve,reject)=>{const r=indexedDB.open('opic-practice',1);r.onupgradeneeded=()=>r.result.createObjectStore('pending');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
async function db(action, value) {
 const d=await dbPromise;
 return new Promise((resolve,reject)=>{
  const tx=d.transaction('pending',action==='get'?'readonly':'readwrite');
  const store=tx.objectStore('pending');
  const key=value && value.sid+':'+value.token;
  let result;
  if(action==='get'){
   const request=store.getAll();
   request.onsuccess=()=>{result=request.result.find(a=>a.sid===session.id);};
  }else{
   if(action==='put')store.put(value,key);
   else store.delete(key);
   const old=store.get('answer');
   old.onsuccess=()=>{if(old.result?.token===value.token&&old.result.sid===value.sid)store.delete('answer');};
  }
  tx.oncomplete=()=>resolve(result);
  tx.onabort=()=>reject(tx.error);
 });
}
let view=0, retryTransition=null;
function leaveSession(){
 view++;clearInterval(reviewPoll);clearInterval(resultPoll);clearInterval(tick);
 cleanupMic();cancelSpeech();$('result-audio').pause();retryTransition=null;
}
function setupStep(n){show('setup');['survey-step','level-step','check-step','sample-step','ready-step'].forEach((id,i)=>$(id).hidden=i!==n);document.querySelectorAll('.steps li').forEach((e,i)=>e.classList.toggle('active',i===n));document.querySelectorAll('.steps li').forEach((e,i)=>e.classList.toggle('complete',i<n));}
function topicsChosen(){return [...document.querySelectorAll('#topics input:checked')].map(e=>e.value);}
async function devices(){const chosen=$('devices').value||localStorage.getItem('opic-mic')||'';const list=await navigator.mediaDevices.enumerateDevices();$('devices').replaceChildren(new Option('시스템 기본 마이크',''));list.filter(d=>d.kind==='audioinput').forEach((d,i)=>$('devices').add(new Option(d.label||`마이크 ${i+1}`,d.deviceId)));if([...$('devices').options].some(o=>o.value===chosen))$('devices').value=chosen;}
function voices(){BrowserSpeech.populate($('voices'));}
function cleanupMic(){cancelAnimationFrame(frame);stream?.getTracks().forEach(t=>t.stop());stream=null;context?.close();context=null;micReady=false;}
async function connect(){cleanupMic();const id=$('devices').value;stream=await navigator.mediaDevices.getUserMedia({audio:id?{deviceId:{exact:id},echoCancellation:true}:true});await devices();localStorage.setItem('opic-mic',id);context=new AudioContext();await context.resume();const analyser=context.createAnalyser();context.createMediaStreamSource(stream).connect(analyser);const values=new Uint8Array(analyser.fftSize);function draw(){analyser.getByteTimeDomainData(values);let total=0;for(const v of values)total+=((v-128)/128)**2;const level=Math.min(1,Math.sqrt(total/values.length)*5);$('check-meter').value=level;$('exam-meter').value=phase==='recording'?level:0;frame=requestAnimationFrame(draw);}draw();micReady=true;const track=stream.getAudioTracks()[0];$('mic-label').textContent=`연결됨 · ${track.label}`;track.onended=()=>{micReady=false;note('마이크 연결이 끊겼습니다. 현재 답변을 저장한 뒤 장치를 다시 연결해주세요.');};$('to-sample').disabled=!(micReady&&soundReady);}
function cancelSpeech(){speechToken++;BrowserSpeech.cancel();}
function speak(text){return BrowserSpeech.speak(text,{voiceURI:$('voices').value,volume:Number($('volume').value)});}
function state(title,detail,icon='♫'){$('phase-title').textContent=title;$('phase-detail').textContent=detail;$('state-icon').textContent=icon;$('state-icon').classList.toggle('recording',phase==='recording');}
function beginRecording(){if(!stream?.active)throw new Error('마이크 연결을 확인해주세요.');const type=['audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus','audio/mp4'].find(t=>MediaRecorder.isTypeSupported(t));if(!type)throw new Error('Chrome 또는 Edge를 사용해주세요.');const parts=[];recorder=new MediaRecorder(stream,{mimeType:type});
 recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data);};
 recordingDone=new Promise(resolve=>{recorder.onstop=()=>resolve(new Blob(parts,{type}));});recorder.onerror=()=>{note('녹음 장치 오류가 발생했습니다. 저장 후 다시 연결해주세요.');};recorder.start(1000);recordStart=Date.now();phase='recording';$('next').disabled=false;$('skip').disabled=true;if(isPractice()){$('next').textContent='■ 녹음 정지';state('답변을 녹음하고 있습니다','답변이 끝나면 녹음 정지를 눌러 전사를 확인하세요.','●');}else state('답변을 녹음하고 있습니다','답변이 끝나면 Next를 눌러주세요.','●');}
async function stopRecording(){
 if(recorder?.state==='recording')recorder.stop();
 const blob=await recordingDone;
 if(!blob?.size)throw new Error('녹음된 음성이 없습니다. 다시 녹음해주세요.');
 return blob;
}
function drawQuestion(){view++;show('exam');clearInterval(resultPoll);document.querySelector('.time span').textContent=isPractice()?'Elapsed · 시간 제한 없음':'Time Remaining';$('practice-result').hidden=true;document.querySelector('.answer-state').hidden=false;phase='idle';replayUntil=0;const q=session.questions[session.cursor];$('question-number').textContent=String(q.order).padStart(2,'0');$('session-label').textContent=session.cursor<7?'1st Session':'2nd Session';$('progress').innerHTML=session.questions.map((q,i)=>`<span class="${i<session.cursor?'done':i===session.cursor?'current':''}" ${i===session.cursor?'aria-current="step"':''}>${i+1}</span>`).join('');$('question-text').textContent=q.prompt;$('question-text').hidden=true;$('show-question').hidden=!isPractice();$('show-question').textContent='질문 텍스트 보기';$('record-time').textContent='00:00';$('next').textContent=session.cursor===session.questions.length-1?'Finish ❯':'Next ❯';$('next').disabled=true;$('skip').disabled=false;const count=session.plays[q.id]||0;$('play').textContent=count?'▶ REPLAY':'▶ PLAY';$('play').disabled=count>=2&&session.setup.mode==='exam';$('play-hint').textContent=count?`청취 ${count}회 / 최대 2회`:'Click ‘PLAY’ to listen.';state('질문을 들어주세요','왼쪽 PLAY 버튼을 누르면 질문이 재생됩니다.');if(count&&!isPractice()){
 replayUntil=(session.replay_until||0)*1000;
 $('play').disabled=count>=2||Date.now()>replayUntil;
 $('next').disabled=false;$('next').textContent='녹음 재개';
 }
 if($('play').disabled){$('next').disabled=false;state('답변 녹음을 다시 시작하세요','재청취가 끝났습니다. 아래 Next로 녹음을 시작합니다.');$('next').textContent='녹음 재개';}else if(count&&!isPractice())note('저장된 답변을 복구했습니다. 진행 중이던 문항은 다시 듣고 답변해주세요.');$('save-note').textContent=isPractice()?'연습 모드 · 시간 제한 없음 · 녹음을 멈추면 이 문제의 전사를 바로 확인합니다.':`${session.answers.filter(a=>a.file).length}개 녹음 저장 완료 · 전사는 백그라운드에서 진행됩니다.`;}
async function advance(){if(session.status==='completed'){await showReview();return;}if(session.cursor===7&&!session.adjustment){show('adjust');phase='adjust';return;}const last=isPractice()&&latestAttempt(session.questions[session.cursor].id);if(last){showResult(last.id);return;}drawQuestion();}
function latestAttempt(qid){return session.answers.filter(a=>a.question_id===qid&&a.file).at(-1);}
function showResult(aid){drawQuestion();phase='result';document.querySelector('.answer-state').hidden=true;$('practice-result').hidden=false;$('result-text').dataset.dirty='false';$('result-save').textContent='수정 저장';$('result-copy').textContent='피드백 요청용 복사';$('result-audio').src='/api'+route('/audio/'+aid);$('result-audio').dataset.aid=aid;$('result-question').textContent=session.questions[session.cursor].prompt;$('next').textContent=session.cursor===session.questions.length-1?'연습 종료 ❯':'다음 문제 ❯';$('next').disabled=false;$('skip').disabled=true;$('play').disabled=true;$('play-hint').textContent='다시 답변하기를 누르면 질문을 다시 들을 수 있습니다.';renderResult();clearInterval(resultPoll);resultPoll=setInterval(async()=>{if(phase!=='result'){clearInterval(resultPoll);return;}try{const generation=view;const data=await api(route(''));if(view!==generation||phase!=='result'||busy)return;session=data;renderResult();}catch(e){note(e.message);}},1200);}
function resultAnswer(){return session.answers.find(a=>a.id===$('result-audio').dataset.aid);}
function renderResult(){const a=resultAnswer();if(!a)return;const running=['queued','running'].includes(a.stt_status);if(!running)clearInterval(resultPoll);const text=a.transcript_edited??a.transcript_raw??'';const words=(text.match(/[A-Za-z0-9']+/g)||[]).length;const seconds=a.result?.duration_seconds;$('result-title').textContent=`${a.attempt>1?'시도 '+a.attempt+' · ':''}답변 확인`;$('result-status').textContent=labels[a.stt_status]||a.stt_status;$('result-stats').textContent=running?'전사하고 있습니다. 잠시만 기다려주세요.':`녹음 ${seconds?format(seconds):'—'} · ${words}단어${a.transcript_edited!=null?' · 수정본 기준':''}${a.error?' · '+a.error:''}`;const area=$('result-text');area.readOnly=running;area.placeholder=running?'전사 중…':'인식된 내용이 없습니다.';if(area.dataset.dirty!=='true')area.value=running?'':text;$('result-copy').disabled=running;$('result-save').disabled=running;}
function feedbackRequest(){const a=resultAnswer(),q=session.questions[session.cursor];const seconds=a.result?.duration_seconds;return [`[OPIc 연습 피드백 요청] 세션 ${session.id} · Q${q.order} ${q.topic} / ${q.type}${a.attempt>1?' · 시도 '+a.attempt:''}`,`질문: ${q.prompt}`,`녹음 길이: ${seconds?format(seconds):'알 수 없음'}`,`전사(${$('result-text').dataset.dirty==='true'||a.transcript_edited!=null?'수정본':'원본 STT'}): ${$('result-text').value}`,'STT 오류 가능성을 감안해서 질문 충족도, 구성, 문법·표현을 짧게 피드백하고 더 나은 답변 예시를 보여줘.'].join('\n');}
async function saveResultText(){
 const area=$('result-text'), aid=$('result-audio').dataset.aid, text=area.value;
 await api(route('/answers/'+aid),'PUT',{text});
 if(aid!==$('result-audio').dataset.aid||area.value!==text)return false;
 area.dataset.dirty='false';
 const a=resultAnswer();if(a)a.transcript_edited=text;
 return true;
}
async function flushResult(){
 while($('result-text').dataset.dirty==='true')await saveResultText();
}
async function nextQuestion(){if(busy)return;busy=true;$('next').disabled=true;try{await flushResult();$('result-audio').pause();session=await api(route('/next'),'POST',{question_id:session.questions[session.cursor].id});await advance();}finally{busy=false;if(phase==='result')$('next').disabled=false;}}
function runTimer(){clearInterval(tick);tick=setInterval(async()=>{if(!session||session.status!=='active')return;const seconds=session.deadline==null?null:Math.ceil(session.deadline-Date.now()/1000);$('remaining').textContent=format(seconds??Date.now()/1000-session.started_at);document.querySelector('.time').classList.toggle('urgent',seconds!=null&&seconds<300);if(phase==='recording')$('record-time').textContent=format(Math.floor((Date.now()-recordStart)/1000));if(replayUntil){const left=Math.ceil((replayUntil-Date.now())/1000);$('play-hint').textContent=left>0?`다시 듣기 · ${left}초 안에 REPLAY`:'다시 듣기 시간이 지났습니다.';if(left<=0&&session.setup.mode==='exam')$('play').disabled=true;}
if(seconds!=null&&seconds<=0&&!busy&&phase!=='upload-error'){try{await finish(true);}catch(e){note(e.message);}}},250);}
async function play(){if(busy||phase==='speaking')return;const q=session.questions[session.cursor];const count=session.plays[q.id]||0;if(session.setup.mode==='exam'&&(count>=2||(phase==='recording'&&Date.now()>replayUntil)))return;busy=true;$('end-exam').disabled=true;$('play').disabled=true;$('next').disabled=true;$('skip').disabled=true;try{if(phase==='recording')await stopRecording();phase='speaking';replayUntil=0;state('질문을 듣고 있습니다','음성이 끝나면 녹음이 자동으로 시작됩니다.','♫');const token=++speechToken;const replay=count>0&&!isPractice();
 const r=replay?await api(route('/play'),'POST'):null;
 if(replay)session.plays[q.id]=r.count;
 await speak(q.prompt);if(token!==speechToken)return;
 const played=r||await api(route('/play'),'POST');
 session.plays[q.id]=played.count;beginRecording();replayUntil=(played.until||0)*1000;$('play').textContent='▶ REPLAY';$('play').disabled=played.count>=2&&session.setup.mode==='exam';$('play-hint').textContent=`청취 ${played.count}회`;}catch(e){phase='idle';$('play').disabled=!isPractice()&&count>0;if($('play').disabled){$('next').disabled=false;$('next').textContent='녹음 재개';}$('skip').disabled=false;state('질문 재생을 다시 시도해주세요',e.message);note(e.message);}finally{busy=false;$('end-exam').disabled=false;}}
async function uploadPending(){
 if(busy||(!pending&&!retryTransition))return;
 busy=true;$('retry-upload').hidden=true;phase='saving';
 try{
  if(pending){
   const {sid,qid,token,blob,finish}=pending;
   const r=await fetch(`/api/sessions/${sid}/answers/${qid}`,{method:'POST',headers:{'Content-Type':blob?.type||'application/x-opic-skip','X-Answer-Id':token},body:blob||''});
   const data=await r.json();if(!r.ok)throw new Error(data.detail);
   session=data;
   await db('delete',pending);
   pending=null;
   retryTransition=async()=>{
    if(finish||timeUp())session=await api(route('/finish'),'POST');
    await advance();
   };
   const next=await db('get');
   if(next){pending=next;busy=false;return await uploadPending();}
  }
  const transition=retryTransition;
  try{await transition();retryTransition=null;}catch(e){retryTransition=transition;throw e;}
 }catch(e){
  show('exam');phase='upload-error';$('next').disabled=$('skip').disabled=$('play').disabled=true;$('retry-upload').hidden=false;
  note((pending?'전송 실패. ':'답변 저장 완료. 화면 전환 실패. ')+e.message);
 }finally{busy=false;}
}
async function saveAnswer(skip=false,ending=false){if(busy)return;busy=true;$('next').disabled=true;$('skip').disabled=true;$('play').disabled=true;try{const blob=skip?null:await stopRecording();pending={sid:session.id,qid:session.questions[session.cursor].id,token:crypto.randomUUID(),blob,finish:ending};await db('put',pending);}catch(e){busy=false;if(!pending){drawQuestion();throw e;}phase='upload-error';$('retry-upload').hidden=false;throw e;}busy=false;await uploadPending();}
async function finish(expired=false){if(!expired&&!confirm('시험을 종료하고 저장된 답변을 확인할까요?'))return;cancelSpeech();if(phase==='recording'){await saveAnswer(false,true);return;}if(phase==='result')await flushResult();if(busy)return;if(pending){pending.finish=true;await db('put',pending);await uploadPending();return;}session=await api(route('/finish'),'POST');await showReview();if(expired)note('40분이 지나 시험을 종료했습니다.');}
async function showReview(){leaveSession();show('review');phase='review';localStorage.removeItem('opic-active');$('export').href='/api'+route('/review');reviewVersion='';await refreshReview();}
const labels={queued:'전사 대기',running:'전사 중',completed:'전사 완료',failed:'전사 실패',no_speech:'무음 감지',skipped:'건너뜀'};
async function refreshReview(){const generation=view;const data=await api(route(''));if(generation!==view||phase!=='review')return;session=data;
 clearInterval(reviewPoll);
 if(session.answers.some(a=>['queued','running'].includes(a.stt_status))){
  reviewPoll=setInterval(()=>{if(!$('review').hidden&&!document.querySelector('#answers textarea:focus'))refreshReview().catch(e=>note(e.message));},3500);
 }
 $('review-info').textContent=`${session.setup.profile_id?session.setup.profile_id+' · ':''}회차 ${session.setup.set_number} · ${session.answers.filter(a=>a.file).length}/${session.questions.length}개 녹음 · 세션 ${session.id}`;$('feedback').hidden=!session.feedback;if(session.feedback)$('feedback').textContent=typeof session.feedback==='string'?session.feedback:JSON.stringify(session.feedback,null,2);const version=JSON.stringify(session.answers);if(version===reviewVersion)return;if(document.querySelector('#answers textarea[data-dirty="true"]'))return;reviewVersion=version;$('answers').innerHTML=session.questions.map(q=>{const list=session.answers.filter(a=>a.question_id===q.id);const recorded=list.filter(a=>a.file);const a=(recorded.length?recorded:list).at(-1);return `<article class="answer-card" id="card-${q.id}"><span class="badge">${a?labels[a.stt_status]:'미응답'}</span><h3>${q.order}. ${escapeHTML(q.topic)} <small>· ${escapeHTML(q.type)}</small></h3><p>${escapeHTML(q.prompt)}</p>${recorded.length?recorded.map(a=>`${recorded.length>1?`<h4 class="attempt">시도 ${a.attempt||recorded.indexOf(a)+1}</h4>`:''}<audio controls preload="none" src="/api/sessions/${session.id}/audio/${a.id}"></audio><textarea aria-label="${q.order}번 전사문" id="text-${a.id}">${escapeHTML(a.transcript_edited??a.transcript_raw)}</textarea><details><summary>원본 전사 보기</summary><p>${escapeHTML(a.transcript_raw||'전사 결과가 아직 없습니다.')}</p></details><div class="buttons"><button class="secondary" data-save="${a.id}">수정 저장</button><button class="link" data-retry="${a.id}" ${['queued','running'].includes(a.stt_status)?'disabled':''}>전사 다시 하기</button></div>${a.error?`<p>${escapeHTML(a.error)}</p>`:''}`).join(''):'<p class="subtle">저장된 음성이 없습니다.</p>'}</article>`;}).join('');document.querySelectorAll('#answers textarea').forEach(t=>t.oninput=()=>{t.dataset.dirty='true';});document.querySelectorAll('[data-save]').forEach(b=>b.onclick=async()=>{try{const area=$('text-'+b.dataset.save),text=area.value;
 await api(route('/answers/'+b.dataset.save),'PUT',{text});
 if(area.value!==text)return;
 area.dataset.dirty='false';b.textContent='저장됨 ✓';}catch(e){note(e.message);}});document.querySelectorAll('[data-retry]').forEach(b=>b.onclick=async()=>{try{await api(route('/answers/'+b.dataset.retry+'/retry'),'POST');await refreshReview();}catch(e){note(e.message);}});$('feedback').hidden=!session.feedback;if(session.feedback){$('feedback').textContent=typeof session.feedback==='string'?session.feedback:JSON.stringify(session.feedback,null,2);}}
async function openSession(sid){leaveSession();const generation=view;const data=await api('/sessions/'+sid);if(generation!==view)return;session=data;if(session.status==='completed'){await showReview();return;}resumeMode=true;$('start-exam').textContent='시험 이어하기 ❯';
 // Resume skips the pre-test: reconnect the remembered microphone and continue.
 try{await devices();await connect();const chosen=$('devices').value;if(chosen&&stream.getAudioTracks()[0].getSettings().deviceId!==chosen)await connect();}catch(e){setupStep(2);note('마이크를 자동으로 연결하지 못했습니다. 연결 확인 후 이어가세요. '+e.message);return;}
 soundReady=true;await startSession();}
async function history(){if(busy||sampleRecorder?.state==='recording'||checkRecorder?.state==='recording'){note('녹음 또는 재생을 마친 뒤 이동해주세요.');return;}if(session?.status==='active'&&!confirm('시험 화면에서 나가도 제한시간은 계속 흐릅니다. 이동할까요?'))return;if(recorder?.state==='recording'){note('현재 답변을 Next로 저장한 뒤 기록을 열어주세요.');return;}leaveSession();phase='history';show('history-page');const items=await api('/sessions');$('history-list').innerHTML=items.length?items.map(s=>`<div class="history-row"><div><b>${s.setup.profile_id?escapeHTML(s.setup.profile_id)+' · ':''}모의고사 ${s.setup.set_number} · 난이도 ${s.setup.level}</b><small>${new Date(s.created_at*1000).toLocaleString('ko-KR')} · ${s.cursor}문항 저장 · ${s.status==='completed'?'종료':'진행 중'}</small></div><button class="secondary" data-session="${s.id}">${s.status==='completed'?'답변 보기':'이어하기'}</button></div>`).join(''):'<p>아직 응시 기록이 없습니다.</p>';document.querySelectorAll('[data-session]').forEach(b=>b.onclick=()=>openSession(b.dataset.session).catch(e=>note(e.message)));}
for(const id of ['KT','SH'])bind('preset-'+id,()=>useSurveyPreset(id));
bind('begin',()=>{resumeMode=false;surveyPart=0;surveyPage();});bind('to-level',surveyNext);bind('survey-back',()=>{if(surveyPart>0){surveyPart--;surveyPage();}else show('welcome');});bind('back-survey',()=>{surveyPart=3;surveyPage();});bind('back-level',()=>setupStep(1));bind('to-check',async()=>{setupStep(2);await devices();});bind('connect',connect);
bind('sample',async()=>{cancelSpeech();if(!await speak('Tell me about a place you enjoy visiting in your free time.'))return;soundReady=true;$('sample').textContent='✓ 샘플 다시 듣기';$('to-sample').disabled=!(micReady&&soundReady);});
bind('pretest-play',async()=>{$('sample').click();});
bind('test-record',async()=>{if(checkRecorder?.state==='recording'){checkRecorder.stop();$('test-record').textContent='● Start Recording';$('test-listen').disabled=false;return;}if(!micReady)await connect();checkRecorder=previewRecord('test-audio');$('test-record').textContent='■ Stop Recording';$('test-listen').disabled=true;});
bind('test-listen',async()=>{await $('test-audio').play();});
bind('to-sample',()=>{if(checkRecorder?.state==='recording')checkRecorder.stop();$('test-audio').pause();setupStep(3);$('to-ready').disabled=true;});
bind('sample-practice',async()=>{if(!micReady)await connect();$('sample-practice').disabled=true;$('to-ready').disabled=true;try{cancelSpeech();$('sample-state').textContent='질문을 듣고 있습니다…';const token=++speechToken;await speak('Tell me about a place you enjoy visiting in your free time.');if(token!==speechToken)return;sampleRecorder=previewRecord('sample-audio');$('sample-stop').disabled=false;$('sample-state').textContent='답변을 녹음하고 있습니다. 답변 후 Stop Recording을 누르세요.';}catch(e){$('sample-practice').disabled=false;throw e;}});
bind('sample-stop',()=>{sampleRecorder?.stop();$('sample-stop').disabled=true;$('sample-practice').disabled=false;$('to-ready').disabled=false;$('sample-state').textContent='녹음이 완료되었습니다. 다시 듣거나 Next를 눌러주세요.';});
bind('sample-back',()=>{cancelSpeech();$('sample-practice').disabled=false;if(sampleRecorder?.state==='recording')sampleRecorder.stop();setupStep(2);});
bind('to-ready',()=>{$('sample-audio').pause();$('ready-copy').innerHTML=$('mode').value==='practice'&&!resumeMode?'<h3>연습 모드로 시작합니다.</h3><p>시간 제한이 없습니다. 질문을 듣고 답변한 뒤 <b>녹음 정지</b>를 누르면<br>그 문제의 녹음과 전사를 바로 확인할 수 있습니다.</p><p>다시 답변하거나, 피드백을 받은 뒤 다음 문제로 넘어가세요.</p>':readyCopy;setupStep(4);});bind('ready-back',()=>setupStep(3));
bind('start-exam',()=>startSession());
async function startSession(){if(!micReady||!soundReady)return;$('start-exam').disabled=true;try{if(!resumeMode){session=await api('/sessions','POST',{topics:topicsChosen(),level:Number(document.querySelector('#levels input:checked').value),set_number:Number($('set-number').value),mode:$('mode').value,occupation:radio('occupation'),student:radio('student'),residence:radio('residence'),study_type:radio('study'),profile_id:activeSurveyPreset});}session=await api(route('/start'),'POST');localStorage.setItem('opic-active',session.id);pending=await db('get');runTimer();if(pending?.sid===session.id){show('exam');await uploadPending();}else{pending=null;await advance();}}finally{$('start-exam').disabled=false;}}
bind('play',play);bind('next',async()=>{if(phase==='idle'){beginRecording();return;}if(phase==='recording'){await saveAnswer();return;}if(phase==='result')await nextQuestion();});
bind('show-question',()=>{const hide=!$('question-text').hidden;$('question-text').hidden=hide;$('show-question').textContent=hide?'질문 텍스트 보기':'질문 텍스트 숨기기';});
bind('result-retry',async()=>{if(busy)return;await flushResult();$('result-audio').pause();drawQuestion();});
bind('result-save',async()=>{if(await saveResultText())$('result-save').textContent='저장됨 ✓';});
bind('result-copy',async()=>{const text=feedbackRequest();try{await navigator.clipboard.writeText(text);}catch{const area=$('result-text');area.select();throw new Error('클립보드에 복사하지 못했습니다. 전사문을 직접 복사해주세요.');}$('result-copy').textContent='복사됨 ✓';});
$('result-text').oninput=()=>{$('result-text').dataset.dirty='true';$('result-save').textContent='수정 저장';};bind('skip',()=>saveAnswer(true));bind('end-exam',()=>finish());bind('retry-upload',uploadPending);bind('refresh-review',refreshReview);bind('history',history);bind('home',()=>location.assign('/'));bind('history-home',()=>location.assign('/'));bind('resume',()=>openSession(localStorage.getItem('opic-active')));
document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=async()=>{if(busy)return;busy=true;try{session=await api(route('/adjust'),'POST',{choice:b.dataset.choice});await advance();}catch(e){note(e.message);}finally{busy=false;}});
$('devices').onchange=()=>{micReady=false;$('to-sample').disabled=true;cleanupMic();$('mic-label').textContent='변경한 마이크의 연결 확인을 눌러주세요.';};$('voices').onchange=()=>{soundReady=false;$('to-sample').disabled=true;};
window.addEventListener('beforeunload',e=>{if(recorder?.state==='recording'||busy||pending){e.preventDefault();e.returnValue='';}});
(async()=>{readyCopy=$('ready-copy').innerHTML;try{topicCatalog=await api('/topics');renderSurvey();renderLevels();surveyPresets=await api('/survey-presets');for(const id of ['KT','SH'])$('preset-'+id).disabled=!surveyPresets[id];voices();window.speechSynthesis?.addEventListener('voiceschanged',voices);navigator.mediaDevices?.addEventListener('devicechange',()=>devices().catch(()=>{}));$('resume').hidden=!localStorage.getItem('opic-active');}catch(e){note('서버에 연결하지 못했습니다. start.bat 실행 후 새로고침해주세요. '+e.message);}})();

bind('clear-survey',()=>{localStorage.removeItem('opic-survey');activeSurveyPreset='';document.querySelectorAll('#survey-step input').forEach(e=>e.checked=false);renderSurvey();surveyPart=0;surveyPage();});
