// Sample wedding details are intentionally kept together here for easy editing.
const wedding = { date: new Date('2027-02-15T17:30:00+05:30'), invitees: { groom: 'The Rathores', bride: 'The Shekhawats' } };
const familyData = {
  groom: [
    [{name:'Pratap Singh',relation:'Paternal grandfather',bio:'A retired cavalry officer who taught three generations to ride before breakfast.',profession:'Retired army officer'},{name:'Kusum Kanwar',relation:'Paternal grandmother',bio:'The keeper of the family recipes and the first person to arrive at every celebration.',profession:'Family matriarch'},{name:'Mohan Lal',relation:'Maternal grandfather',bio:'A school headmaster with a soft spot for poetry and his grandchildren.',profession:'Retired educator'},{name:'Kamla Devi',relation:'Maternal grandmother',bio:'Our favourite storyteller. Her tales of old Jaipur never have an ending.',profession:'Family matriarch'}],
    [{name:'Vijay Singh Rathore',relation:'Father',bio:'A steady hand, generous host, and lifelong student of Rajasthan’s history.',profession:'Heritage hotelier'},{name:'Sushila Rathore',relation:'Mother',bio:'The heart of every room she walks into and the reason the family always gathers.',profession:'Arts patron'},{name:'Arvind Shekhawat',relation:'Maternal uncle',bio:'A doctor, an excellent listener, and the uncle who never misses a match.',profession:'Physician'},{name:'Meena Shekhawat',relation:'Maternal aunt',bio:'She has been part of every important family memory since the beginning.',profession:'Educator'}],
    [{name:'Karan Singh',relation:'Younger brother',bio:'Rajveer’s partner in mischief, mountain trails, and spirited debates.',profession:'Landscape designer'},{name:'Aarav & Diya',relation:'Cousins',bio:'The youngest branch of the Rathore tree—and the loudest on the dance floor.',profession:'Students'}]
  ],
  bride: [
    [{name:'Bhagwan Das',relation:'Paternal grandfather',bio:'A generous host who believes a home is measured by its open doors.',profession:'Retired civil servant'},{name:'Chandrika Devi',relation:'Paternal grandmother',bio:'Meera’s first teacher in embroidery, patience, and practical wisdom.',profession:'Family matriarch'},{name:'Ramesh Chandra',relation:'Maternal grandfather',bio:'A gentle man who still writes handwritten birthday cards to every grandchild.',profession:'Retired physician'},{name:'Shanti Devi',relation:'Maternal grandmother',bio:'The family’s guiding light, with a laugh you can hear from the courtyard.',profession:'Family matriarch'}],
    [{name:'Mahendra Shekhawat',relation:'Father',bio:'A quiet optimist who taught Meera to notice the beauty in old places.',profession:'Architect & conservationist'},{name:'Padma Shekhawat',relation:'Mother',bio:'A maker of traditions, beautiful tables, and a very welcoming home.',profession:'Home & textile designer'},{name:'Vikram Rathore',relation:'Maternal uncle',bio:'An enthusiastic traveller who has a story for every road in Rajasthan.',profession:'Entrepreneur'},{name:'Ritu Rathore',relation:'Maternal aunt',bio:'She can make any gathering feel like the most important one.',profession:'Writer'}],
    [{name:'Naina Shekhawat',relation:'Younger sister',bio:'Meera’s closest confidante and the chief planner of the sangeet surprises.',profession:'Documentary filmmaker'},{name:'Ishaan & Tara',relation:'Cousins',bio:'The Shekhawat cousins have already claimed the front row at every event.',profession:'Students'}]
  ]
};

const all = (selector, root=document) => [...root.querySelectorAll(selector)];
const one = (selector, root=document) => root.querySelector(selector);
const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function renderTree(tree) {
  const family = tree.dataset.family;
  const levels = familyData[family];
  const markup = levels.map((people, index) => `<div class="tree-level ${index===1?'parents':index===2?'children':'elders'}" data-generation="${index}">${people.map(person => `<button class="person-card" type="button" data-person="${encodeURIComponent(JSON.stringify(person))}" aria-label="Read about ${person.name}, ${person.relation}"><span class="person-avatar" aria-hidden="true">${person.photo?`<img loading="lazy" src="${person.photo}" alt="">`:person.name.split(/\s+/).map(word=>word[0]).slice(0,2).join('')}</span><b>${person.name}</b><small>${person.relation}</small></button>`).join('')}</div>`).join('<div class="tree-trunk" aria-hidden="true"></div>');
  tree.innerHTML = markup;
}
all('.tree').forEach(renderTree);
all('.family-tools').forEach(tools=>{
  const tree=tools.nextElementSibling, search=one('[data-family-search]',tools), toggle=one('.family-toggle',tools);
  let collapsed=false;
  const updateRows=()=>tree.querySelectorAll('.tree-level').forEach(row=>{
    const hasMatches=[...row.querySelectorAll('.person-card')].some(card=>!card.hidden);
    row.hidden=!hasMatches || (collapsed && row.dataset.generation!=='1' && !search.value.trim());
    const connector=row.previousElementSibling,nextConnector=row.nextElementSibling;if(connector?.classList.contains('tree-trunk'))connector.hidden=row.hidden;if(nextConnector?.classList.contains('tree-trunk'))nextConnector.hidden=row.hidden;
  });
  search.addEventListener('input',()=>{collapsed=false;toggle.setAttribute('aria-expanded','true');toggle.innerHTML='COLLAPSE EXTENDED FAMILY <span>−</span>';tree.querySelectorAll('.person-card').forEach(card=>{card.hidden=!card.textContent.toLocaleLowerCase().includes(search.value.trim().toLocaleLowerCase())});updateRows()});
  toggle.addEventListener('click',()=>{collapsed=!collapsed;toggle.setAttribute('aria-expanded',String(!collapsed));toggle.innerHTML=collapsed?'EXPAND EXTENDED FAMILY <span>+</span>':'COLLAPSE EXTENDED FAMILY <span>−</span>';updateRows()});
});

// Entry screen and nav.
document.body.classList.add('loading');
window.addEventListener('load', () => setTimeout(() => {
  one('.loader').classList.add('done'); document.body.classList.remove('loading');
  setTimeout(()=>one('.loader').remove(),900);
}, 1150));
one('.menu-toggle').addEventListener('click', event => {
  const button=event.currentTarget, open=button.getAttribute('aria-expanded')==='true';
  button.setAttribute('aria-expanded', String(!open)); one('.main-nav').classList.toggle('open',!open);
});
all('.main-nav a').forEach(link=>link.addEventListener('click',()=>{one('.main-nav').classList.remove('open');one('.menu-toggle').setAttribute('aria-expanded','false')}));
all('[data-scroll]').forEach(button=>button.addEventListener('click',()=>document.querySelector(button.dataset.scroll)?.scrollIntoView({behavior:prefersReduced?'auto':'smooth'})));
const guestParam=new URLSearchParams(location.search).get('guest')?.trim().slice(0,70)||'';
const guestWelcome=one('.guest-welcome');if(guestParam){guestWelcome.textContent=`A special invitation for ${guestParam}`;guestWelcome.hidden=false;one('.invitee-name').value=guestParam;}
let personalInviteUrl=location.href;
one('.make-link').addEventListener('click',()=>{
  const guest=one('.invitee-name').value.trim();if(!guest){one('.invitee-name').focus();return}
  const url=new URL(location.href);url.searchParams.set('guest',guest);personalInviteUrl=url.href;
  one('.generated-link').value=personalInviteUrl;one('.invite-link-output').hidden=false;
});
one('.copy-link').addEventListener('click',async()=>{
  const input=one('.generated-link');try{await navigator.clipboard.writeText(input.value);one('.copy-link').textContent='COPIED ✓'}catch{input.focus();input.select();document.execCommand('copy');one('.copy-link').textContent='COPIED ✓'}
});
async function shareInvite(){
  const guest=one('.invitee-name').value.trim(),url=guest?(()=>{const link=new URL(location.href);link.searchParams.set('guest',guest);return link.href})():location.href;
  const data={title:'Rajveer & Meera — A Royal Celebration',text:guest?`A royal wedding invitation for ${guest}`:'Join us for a royal celebration in Udaipur.',url};
  if(navigator.share){try{await navigator.share(data);return}catch(error){if(error.name==='AbortError')return}}
  window.open(`https://wa.me/?text=${encodeURIComponent(data.text+' '+url)}`,'_blank','noopener,noreferrer');
}
one('.share-invitation').addEventListener('click',shareInvite);one('.share-floating').addEventListener('click',shareInvite);
one('.envelope').addEventListener('click',event=>{
  const button=event.currentTarget, open=button.classList.toggle('open');
  button.setAttribute('aria-expanded',String(open));
  one('.envelope-hint').textContent=open?'YOUR INVITATION IS OPEN':'TAP TO OPEN YOUR INVITATION';
});

// Reveal each scene once and update the chapter rail as the story moves.
const scenes=all('.scene'), revealTargets=all('.reveal');
const storyUI=one('.story-controls'), storyStart=one('.story-start'), storyTitles=scenes.map((scene,index)=>scene.querySelector('h1,h2')?.textContent.replace(/\s+/g,' ').trim()||`CHAPTER ${String(index+1).padStart(2,'0')}`);
let storyIndex=0,storyTrigger=null;
function paintStory(index){
  storyIndex=Math.max(0,Math.min(scenes.length-1,index));
  scenes.forEach(scene=>scene.classList.remove('story-current'));
  const scene=scenes[storyIndex];scene.classList.add('story-current');scene.scrollTop=0;scene.querySelectorAll('.reveal').forEach(element=>element.classList.add('visible'));
  one('.story-chapter-count').innerHTML=`${String(storyIndex+1).padStart(2,'0')} <i>/ ${scenes.length}</i>`;
  one('.story-chapter-title').textContent=storyTitles[storyIndex].toUpperCase();
  one('.story-prev').disabled=storyIndex===0;one('.story-next').disabled=storyIndex===scenes.length-1;
  one('.story-next').innerHTML=storyIndex===scenes.length-1?'FINISH ↗':'<span>NEXT</span> →';
}
function enterStory(){storyTrigger=document.activeElement;document.body.classList.add('story-mode');storyUI.hidden=false;paintStory(0);one('.story-exit').focus()}
function exitStory(){document.body.classList.remove('story-mode');storyUI.hidden=true;scenes.forEach(scene=>scene.classList.remove('story-current'));const returnScene=scenes[storyIndex];returnScene.scrollIntoView({behavior:prefersReduced?'auto':'smooth',block:'start'});storyTrigger?.focus({preventScroll:true})}
storyStart.addEventListener('click',()=>{
  const hero=one('.hero');hero.classList.remove('curtains-open');requestAnimationFrame(()=>hero.classList.add('curtains-open'));
  setTimeout(enterStory,prefersReduced?0:780);
});
one('.story-prev').addEventListener('click',()=>paintStory(storyIndex-1));
one('.story-next').addEventListener('click',()=>storyIndex===scenes.length-1?exitStory():paintStory(storyIndex+1));
one('.story-exit').addEventListener('click',exitStory);
document.addEventListener('keydown',event=>{
  if(storyUI.hidden||event.target.matches('input,textarea,select')||!one('.lightbox').hidden||!one('.person-modal').hidden)return;
  if(event.key==='Escape'){exitStory();event.preventDefault()}
  if(event.key==='ArrowRight'){storyIndex===scenes.length-1?exitStory():paintStory(storyIndex+1);event.preventDefault()}
  if(event.key==='ArrowLeft'&&storyIndex>0){paintStory(storyIndex-1);event.preventDefault()}
});
if('IntersectionObserver' in window) {
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.13});
  revealTargets.forEach(element=>revealObserver.observe(element));
  const chapterObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{entry.target.classList.toggle('scene-in-view',entry.isIntersecting);if(entry.isIntersecting){const chapter=entry.target.dataset.chapter;one('.rail-current').textContent=chapter;one('.rail-track i').style.height=`${Math.max(5,Number(chapter)/19*100)}%`;one('.topbar').classList.toggle('scrolled',Number(chapter)>1)}}),{threshold:.45});
  scenes.forEach(scene=>chapterObserver.observe(scene));
} else revealTargets.forEach(el=>el.classList.add('visible'));

// Scroll-linked depth on large scene photographs; reduced-motion users keep static art.
if(!prefersReduced && matchMedia('(min-width: 641px)').matches){
  const depthLayers=all('.scene .image-cover:not(.hero-image)');
  let depthFrame=0;
  const updateDepth=()=>{
    depthFrame=0;
    for(const layer of depthLayers){
      const bounds=layer.parentElement.getBoundingClientRect();
      if(bounds.bottom < -120 || bounds.top > innerHeight+120) continue;
      const offset=(bounds.top+bounds.height/2-innerHeight/2)*-.055;
      layer.style.setProperty('--parallax-y',`${Math.max(-52,Math.min(52,offset))}px`);
    }
  };
  const requestDepth=()=>{if(!depthFrame)depthFrame=requestAnimationFrame(updateDepth)};
  addEventListener('scroll',requestDepth,{passive:true});addEventListener('resize',requestDepth,{passive:true});updateDepth();
}

const timelineItems=all('.timeline-item');
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){timelineItems.forEach(item=>item.classList.remove('active'));entry.target.classList.add('active')}}),{rootMargin:'-30% 0px -30%'});timelineItems.forEach(item=>observer.observe(item))}

// The memory wall opens into an accessible, keyboard- and swipe-friendly lightbox.
const memories=all('.memory'), lightbox=one('.lightbox'), lightboxBackdrop=one('.lightbox-backdrop');
let memoryIndex=0,touchStartX=0;
function showMemory(index){
  memoryIndex=(index+memories.length)%memories.length;
  const item=memories[memoryIndex],image=one('img',item),caption=one('figcaption',item);
  one('.lightbox-image').src=image.currentSrc||image.src;one('.lightbox-image').alt=image.alt;
  one('.lightbox-caption').textContent=caption.textContent.replace(/\s+/g,' ').trim();
  one('.lightbox-count').textContent=`${String(memoryIndex+1).padStart(2,'0')} / ${String(memories.length).padStart(2,'0')}`;
}
function openMemory(index){showMemory(index);lightbox.hidden=false;lightboxBackdrop.hidden=false;document.body.style.overflow='hidden';one('.lightbox-close').focus()}
function closeMemory(){lightbox.hidden=true;lightboxBackdrop.hidden=true;one('.lightbox-image').removeAttribute('src');document.body.style.overflow=''}
memories.forEach((item,index)=>{
  item.addEventListener('click',()=>openMemory(index));
  item.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openMemory(index)}});
});
one('.lightbox-close').addEventListener('click',closeMemory);lightboxBackdrop.addEventListener('click',closeMemory);
one('.lightbox-prev').addEventListener('click',()=>showMemory(memoryIndex-1));one('.lightbox-next').addEventListener('click',()=>showMemory(memoryIndex+1));
lightbox.addEventListener('touchstart',event=>{touchStartX=event.changedTouches[0].clientX},{passive:true});
lightbox.addEventListener('touchend',event=>{const delta=event.changedTouches[0].clientX-touchStartX;if(Math.abs(delta)>45)showMemory(memoryIndex+(delta<0?1:-1))},{passive:true});
document.addEventListener('keydown',event=>{
  if(lightbox.hidden)return;
  if(event.key==='Escape')closeMemory();if(event.key==='ArrowLeft')showMemory(memoryIndex-1);if(event.key==='ArrowRight')showMemory(memoryIndex+1);
});

// Family cards open focused, accessible biographies.
const modal=one('.person-modal'), backdrop=one('.modal-backdrop');
function closeModal(){modal.hidden=true;backdrop.hidden=true;document.body.style.overflow=''}
all('.tree').forEach(tree=>tree.addEventListener('click',event=>{
  const card=event.target.closest('.person-card'); if(!card)return;
  const person=JSON.parse(decodeURIComponent(card.dataset.person));
  const modalPhoto=one('.modal-photo');modalPhoto.hidden=!person.photo;one('.modal-initial').classList.toggle('has-photo',Boolean(person.photo));if(person.photo)modalPhoto.src=person.photo;else modalPhoto.removeAttribute('src');one('.modal-initial-letter').textContent=person.name.split(/\s+/).map(word=>word[0]).slice(0,2).join('');
  one('.modal-relation').textContent=person.relation;one('.modal-name').textContent=person.name;
  one('.modal-bio').textContent=person.bio;one('.modal-profession').textContent=person.profession.toUpperCase();
  modal.hidden=false;backdrop.hidden=false;document.body.style.overflow='hidden';one('.modal-close').focus();
}));
one('.modal-close').addEventListener('click',closeModal);backdrop.addEventListener('click',closeModal);
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeModal()});

// Guests add five marigolds to the mandap. Completing the small ritual triggers a one-off bloom.
const weddingScene=one('.wedding-scene'), wishButtons=all('.wish-petal'), activityStatus=one('.activity-status'), replayButton=one('.activity-replay');
let wishes=0;
function launchCelebration(){
  weddingScene.classList.add('celebration-complete');
  activityStatus.innerHTML='Your wishes have made the mandap bloom <span>✦</span>';
  replayButton.hidden=false;
  if(prefersReduced)return;
  for(let i=0;i<30;i++){
    const spark=document.createElement('i');spark.className='wish-spark';
    spark.style.setProperty('--spark-x',`${Math.random()*100}%`);
    spark.style.setProperty('--spark-delay',`${Math.random()*.6}s`);
    spark.style.setProperty('--spark-turn',`${Math.random()*540-270}deg`);
    weddingScene.append(spark);setTimeout(()=>spark.remove(),2600);
  }
}
wishButtons.forEach((button,index)=>button.addEventListener('click',()=>{
  if(button.disabled)return;
  button.disabled=true;button.classList.add('offered');button.setAttribute('aria-label',`Marigold ${index+1} offered`);wishes++;
  activityStatus.innerHTML=`${wishes===5?'One more moment…':'A wish carried to the mandap'} <span>${wishes} / 5</span>`;
  if(wishes===5)setTimeout(launchCelebration,450);
}));
replayButton.addEventListener('click',()=>{
  wishes=0;weddingScene.classList.remove('celebration-complete');
  wishButtons.forEach((button,index)=>{button.disabled=false;button.classList.remove('offered');button.setAttribute('aria-label',`Offer marigold ${index+1}`)});
  activityStatus.innerHTML='Add your wishes to the mandap <span>0 / 5</span>';replayButton.hidden=true;
});

// Count to the wedding ceremony in India Standard Time.
function tickCountdown(){
  const remaining=Math.max(0,wedding.date.getTime()-Date.now());
  const days=Math.floor(remaining/86400000),hours=Math.floor(remaining%86400000/3600000),minutes=Math.floor(remaining%3600000/60000),seconds=Math.floor(remaining%60000/1000);
  one('#days').textContent=String(days).padStart(3,'0');one('#hours').textContent=String(hours).padStart(2,'0');
  one('#minutes').textContent=String(minutes).padStart(2,'0');one('#seconds').textContent=String(seconds).padStart(2,'0');
}
tickCountdown();setInterval(tickCountdown,1000);

// Play a user-selected licensed or personal audio file locally; nothing is uploaded.
const playerButton=one('.music-toggle'), playerPanel=one('.music-panel'), audio=one('.wedding-audio');
const filePicker=one('.track-file'), playButton=one('.audio-play'), progress=one('.audio-progress'), volume=one('.audio-volume'), muteButton=one('.audio-mute');
let activeAudioUrl='';audio.volume=Number(volume.value);
playerButton.addEventListener('click',()=>{const open=playerPanel.hidden;playerPanel.hidden=!open;playerButton.setAttribute('aria-expanded',String(open));if(open)filePicker.focus()});
one('.music-panel-close').addEventListener('click',()=>{playerPanel.hidden=true;playerButton.setAttribute('aria-expanded','false');playerButton.focus()});
filePicker.addEventListener('change',()=>{
  const file=filePicker.files?.[0];if(!file)return;if(!file.type.startsWith('audio/')){one('.track-name').textContent='Please choose a supported audio file';return}
  audio.pause();playerButton.classList.remove('playing');if(activeAudioUrl)URL.revokeObjectURL(activeAudioUrl);activeAudioUrl=URL.createObjectURL(file);audio.src=activeAudioUrl;audio.load();
  one('.track-name').textContent=file.name;playButton.disabled=false;progress.disabled=false;muteButton.disabled=false;playButton.textContent='PLAY';playerButton.querySelector('.music-label').textContent='SOUND OFF';
});
playButton.addEventListener('click',async()=>{
  if(!audio.src)return;
  if(audio.paused){try{await audio.play();playButton.textContent='PAUSE';playerButton.classList.add('playing');playerButton.querySelector('.music-label').textContent='SOUND ON'}catch{one('.track-name').textContent='This audio file could not be played. Try another track.'}}
  else{audio.pause();playButton.textContent='PLAY';playerButton.classList.remove('playing');playerButton.querySelector('.music-label').textContent='SOUND OFF'}
});
volume.addEventListener('input',()=>{audio.volume=Number(volume.value);audio.muted=audio.volume===0;muteButton.textContent=audio.muted?'UNMUTE':'MUTE'});
muteButton.addEventListener('click',()=>{audio.muted=!audio.muted;muteButton.textContent=audio.muted?'UNMUTE':'MUTE'});
audio.addEventListener('timeupdate',()=>{if(Number.isFinite(audio.duration)&&audio.duration>0){progress.value=String(audio.currentTime/audio.duration*100);const fmt=value=>`${String(Math.floor(value/60)).padStart(2,'0')}:${String(Math.floor(value%60)).padStart(2,'0')}`;one('.audio-time').textContent=`${fmt(audio.currentTime)} / ${fmt(audio.duration)}`}});
progress.addEventListener('input',()=>{if(audio.duration)audio.currentTime=Number(progress.value)/100*audio.duration});
audio.addEventListener('ended',()=>{playButton.textContent='PLAY';playerButton.classList.remove('playing');playerButton.querySelector('.music-label').textContent='SOUND OFF'});
window.addEventListener('beforeunload',()=>{audio.pause();if(activeAudioUrl)URL.revokeObjectURL(activeAudioUrl)});

// A slow drift of petals follows guests through the celebration chapters.
if(!prefersReduced){
  all('.petals').forEach(field=>{
    const count=field.closest('.mehendi')?24:field.closest('.hero,.finale')?16:12;
    for(let i=0;i<count;i++){
      const petal=document.createElement('i');petal.className='petal';
      petal.style.setProperty('--left',`${Math.random()*100}%`);
      petal.style.setProperty('--delay',`${-Math.random()*20}s`);
      petal.style.setProperty('--fall',`${15+Math.random()*15}s`);
      petal.style.setProperty('--drift',`${Math.random()*220-110}px`);
      petal.style.setProperty('--petal-size',`${8+Math.random()*6}px`);
      petal.style.setProperty('--petal-rotate',`${Math.random()*30-15}deg`);
      field.append(petal);
    }
  });
}

// RSVP stays private in this browser. Families can wire this form to a guest list later.
const rsvpForm=one('.rsvp-form');
try{const saved=JSON.parse(localStorage.getItem('rajveer-meera-rsvp')||'null');if(saved){for(const [name,value] of Object.entries(saved)){const field=rsvpForm.elements.namedItem(name);if(!field)continue;if(field instanceof RadioNodeList){const option=[...field].find(item=>item.value===value);if(option)option.checked=true}else field.value=value}}}catch{}
if(guestParam&&!rsvpForm.elements.name.value)rsvpForm.elements.name.value=guestParam;
const RSVP_API_ENDPOINT='';
rsvpForm.addEventListener('submit',async event=>{
  event.preventDefault();if(!rsvpForm.reportValidity())return;
  const reply=Object.fromEntries(new FormData(rsvpForm).entries()),submit=one('.submit-button'),error=one('.form-error');
  submit.disabled=true;submit.textContent='SENDING…';error.hidden=true;
  try{
    if(RSVP_API_ENDPOINT){const response=await fetch(RSVP_API_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(reply)});if(!response.ok)throw new Error('RSVP API error')}else localStorage.setItem('rajveer-meera-rsvp',JSON.stringify(reply));
    one('.form-success').hidden=false;one('.form-success').scrollIntoView({behavior:prefersReduced?'auto':'smooth',block:'center'});submit.textContent=RSVP_API_ENDPOINT?'REPLY RECEIVED ✓':'REPLY SAVED ON THIS DEVICE ✓';
  }catch{error.hidden=false;submit.disabled=false;submit.textContent='TRY AGAIN ↻'}
});

// A subtle desktop-only light follows the pointer without changing layout.
const glow=one('.cursor-glow');if(matchMedia('(pointer:fine)').matches&&!prefersReduced)window.addEventListener('pointermove',event=>{glow.style.left=`${event.clientX}px`;glow.style.top=`${event.clientY}px`},{passive:true});
