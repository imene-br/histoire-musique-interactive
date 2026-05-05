
let player;

function onYouTubeIframeAPIReady() {
  player = new YT.Player('youtube-player', {
    height: '200',
    width: '100%',
    videoId: '', // vide au départ
    playerVars: {
      'playsinline': 1
    }
  });
}

function playYouTubeSearch(query){
  if(!player) return;

  player.loadPlaylist({
    listType: 'search',
    list: query,
    index: 0,
    suggestedQuality: 'small'
  });
}
/* ═══════════════════════════════════════════
   DATA
═══════════════════════════════════════════ */
const ERAS = [
  {
    id:'antiquite',icon:'🏺',name:'Antiquité',period:'-40 000 / -500',
    label:'Antiquité · -40 000 à -500 av. J.-C.',
    desc:"Des premières flûtes en os aux théâtres grecs, la musique naît comme langage du sacré. En Égypte, en Mésopotamie et en Grèce, elle structure la vie sociale, rituelle et éducative. Pythagore formalise les rapports mathématiques des intervalles vers 550 av. J.-C.",
    keys:["Rôle essentiellement rituel et religieux","Pythagore et la théorie des intervalles musicaux","Modes grecs (dorien, phrygien, lydien) : ancêtres des gammes","Instruments liés aux cultes des dieux"],
    composers:["Pythagore","Terpandre","Pindare","Homère (aèdes)"],
    instruments:[{e:'🎵',n:'Aulos'},{e:'🎸',n:'Kithara'},{e:'🥁',n:'Tympanon'},{e:'🎺',n:'Salpinx'},{e:'🏺',n:'Sistrum'}]
  },
  {
    id:'moyen-age',icon:'⛪',name:'Moyen Âge',period:'500–1400',
    label:'Moyen Âge · 500 – 1400',
    desc:"L'Église catholique domine la vie musicale : le chant grégorien devient le répertoire officiel de la liturgie. Peu à peu, la polyphonie émerge avec l'Ars Antiqua, puis l'Ars Nova au XIVe siècle. La notation musicale se développe progressivement pour fixer les mélodies.",
    keys:["Chant grégorien : musique monodique sacrée codifiée par l'Église","Apparition des premières notations musicales (neumes)","Émergence de la polyphonie à Notre-Dame de Paris","Musique profane : troubadours, trouvères, Minnesingers"],
    composers:["Hildegarde de Bingen","Guillaume de Machaut","Léonin","Pérotin"],
    instruments:[{e:'🎹',n:'Orgue'},{e:'🎵',n:'Flûte'},{e:'🎻',n:'Vielle'},{e:'🪕',n:'Luth'},{e:'🥁',n:'Tambourin'}]
  },
  {
    id:'renaissance',icon:'🌅',name:'Renaissance',period:'1400–1600',
    label:'Renaissance · 1400 – 1600',
    desc:"La polyphonie vocale atteint sa perfection avec Palestrina et Orlando di Lasso. L'imprimerie musicale (Petrucci, 1501) démocratise la partition. Les compositeurs flamands rayonnent dans toute l'Europe. La musique instrumentale s'émancipe progressivement de la voix.",
    keys:["Polyphonie sacrée et profane à son apogée","Invention de l'imprimerie musicale (1501)","Développement de la musique instrumentale autonome","Madrigaux italiens : expression des émotions profondes"],
    composers:["Palestrina","Orlando di Lasso","Josquin des Prés","Claudio Monteverdi"],
    instruments:[{e:'🎸',n:'Luth'},{e:'🎹',n:'Clavecin'},{e:'🎻',n:'Viole'},{e:'🎵',n:'Cornet'},{e:'🎺',n:'Trombone'}]
  },
  {
    id:'baroque',icon:'👑',name:'Baroque',period:'1600–1750',
    label:'Baroque · 1600 – 1750',
    desc:"L'opéra naît à Florence en 1600 avec Monteverdi. L'ornementation exubérante, la basse continue et l'expression dramatique définissent l'esthétique baroque. Bach synthétise le contrepoint ; Vivaldi révolutionne le concerto ; Haendel triomphe avec l'oratorio.",
    keys:["Naissance de l'opéra à Florence (1600)","Basse continue : fondation harmonique omniprésente","Le concerto grosso : dialogue solistes / orchestre","J.-S. Bach : sommet du contrepoint et de la fugue"],
    composers:["Jean-Sébastien Bach","Antonio Vivaldi","Georg Friedrich Haendel","Claudio Monteverdi"],
    instruments:[{e:'🎹',n:'Clavecin'},{e:'🎻',n:'Violon baroque'},{e:'🎺',n:'Trompette'},{e:'🎵',n:'Hautbois'},{e:'🎹',n:'Orgue'}]
  },
  {
    id:'classique',icon:'🏛️',name:'Classique',period:'1750–1820',
    label:'Classique · 1750 – 1820',
    desc:"L'équilibre, la clarté et la forme triomphent. Haydn forge la forme sonate et le quatuor à cordes ; Mozart atteint une perfection formelle et expressive incomparable ; Beethoven pousse ces formes à leurs limites. L'orchestre se standardise et grandit.",
    keys:["Forme sonate : exposition, développement, réexposition","Quatuor à cordes : genre noble de la musique de chambre","Symphonie classique en 4 mouvements","La période viennoise : Haydn, Mozart, Beethoven"],
    composers:["Wolfgang Amadeus Mozart","Joseph Haydn","Ludwig van Beethoven","Christoph Gluck"],
    instruments:[{e:'🎹',n:'Piano-forte'},{e:'🎻',n:'Violon'},{e:'🎺',n:'Cor'},{e:'🎵',n:'Clarinette'},{e:'🎼',n:'Flûte traversière'}]
  },
  {
    id:'romantique',icon:'🌹',name:'Romantisme',period:'1820–1910',
    label:'Romantisme · 1820 – 1910',
    desc:"L'expression subjective des émotions prime sur la forme. L'orchestre s'agrandit (jusqu'à 100 musiciens chez Wagner), les partitions s'allongent. Le nationalisme musical fleurit (Smetana, Sibelius, Dvořák). L'opéra atteint son apogée avec Verdi et Wagner.",
    keys:["L'expression émotionnelle prime sur les règles formelles","Développement du poème symphonique et du lied","Nationalisme : musiques inspirées des folklores nationaux","Virtuosité instrumentale extrême (Paganini, Liszt)"],
    composers:["Ludwig van Beethoven","Frédéric Chopin","Franz Liszt","Richard Wagner","Johannes Brahms"],
    instruments:[{e:'🎹',n:'Grand piano'},{e:'🎻',n:'Violon'},{e:'🎺',n:'Wagner-tuba'},{e:'🥁',n:'Grosse caisse'},{e:'🎼',n:'Tuba'}]
  },
  {
    id:'moderne',icon:'🎛️',name:'Moderne & Contemporain',period:'1900–Auj.',
    label:'XXe–XXIe siècle · 1900 à aujourd\'hui',
    desc:"Le XXe siècle explose les frontières : jazz, blues, rock, pop, rap, électronique, musique concrète, minimalisme. L'enregistrement révolutionne la diffusion musicale. Aujourd'hui, l'intelligence artificielle compose, génère et transforme la création sonore.",
    keys:["Jazz & blues : révolution rythmique et harmonique américaine","Rock & pop : mondialisation de la culture musicale","Musique électronique : synthétiseurs, samplers, DAW","IA générative : algorithmes compositeurs (OpenAI MuseNet, etc.)"],
    composers:["Miles Davis","The Beatles","Bob Dylan","Daft Punk","Björk"],
    instruments:[{e:'🎸',n:'Guitare électrique'},{e:'🎹',n:'Synthétiseur'},{e:'🥁',n:'Batterie'},{e:'🎛️',n:'DAW / Ordinateur'},{e:'🎤',n:'Microphone'}]
  }
];

const GALLERY = {
  all:[
    {emoji:'🏺',caption:'Cithare égyptienne ancienne',era:'Antiquité'},
    {emoji:'🎵',caption:'Aulos grec à deux tuyaux',era:'Antiquité'},
    {emoji:'📜',caption:'Codex de notation grégorienne',era:'Moyen Âge'},
    {emoji:'⛪',caption:'Cathédrale Notre-Dame de Paris',era:'Moyen Âge'},
    {emoji:'🎼',caption:'Partition polyphonique de Josquin',era:'Renaissance'},
    {emoji:'🎸',caption:'Luth Renaissance à 10 cordes',era:'Renaissance'},
    {emoji:'🎹',caption:'Clavecin baroque XVIIe siècle',era:'Baroque'},
    {emoji:'👑',caption:'Opéra de Versailles, 1770',era:'Baroque'},
    {emoji:'🎻',caption:'Violon de la période classique',era:'Classique'},
    {emoji:'🏛️',caption:'Beethoven dirigeant sa 9e symphonie',era:'Classique'},
    {emoji:'🌹',caption:'Partition de Chopin, nocturne',era:'Romantisme'},
    {emoji:'🎭',caption:'Wagner à Bayreuth, 1876',era:'Romantisme'},
    {emoji:'🎷',caption:'Jazz Age à Harlem, 1920s',era:'Moderne'},
    {emoji:'🎛️',caption:'Studio d\'enregistrement analogique',era:'Moderne'},
  ]
};

const GLOSSARY_DATA = [
  {term:'Polyphonie',era:'Moyen Âge / Renaissance',def:'Musique à plusieurs voix simultanées et indépendantes, chacune avec sa propre mélodie.'},
  {term:'Contrepoint',era:'Baroque',def:"Technique de composition consistant à superposer des lignes mélodiques selon des règles strictes d'harmonie."},
  {term:'Fugue',era:'Baroque',def:"Composition contrapuntique où un thème (sujet) est exposé et développé alternativement par différentes voix."},
  {term:'Basse continue',era:'Baroque',def:"Ligne de basse harmonique jouée en continu, fondement de la musique baroque, réalisée par clavecin, luth ou orgue."},
  {term:'Forme sonate',era:'Classique',def:"Structure en trois parties : exposition (2 thèmes), développement (transformation), réexposition (retour)."},
  {term:'Symphonie',era:'Classique',def:"Grande œuvre orchestrale en 4 mouvements, genre phare de la période classique et romantique."},
  {term:'Lied',era:'Romantisme',def:"Mélodie pour voix et piano sur un texte poétique allemand, genre emblématique de Schubert et Schumann."},
  {term:'Leitmotiv',era:'Romantisme',def:"Thème musical récurrent associé à un personnage, une idée ou une situation, utilisé par Wagner."},
  {term:'Mode',era:'Antiquité / Médiéval',def:"Succession d'intervalles définissant le caractère d'une gamme (dorien, phrygien, lydien, mixolydien…)."},
  {term:'Maqām',era:'Musique arabe',def:"Système modal de la musique arabe classique, combinant gamme, caractère et formules mélodiques typiques."},
  {term:'Tempérament égal',era:'Baroque / Classique',def:"Accord divisant l'octave en 12 demi-tons rigoureusement égaux, standard depuis J.-S. Bach."},
  {term:'Ostinato',era:'Moderne',def:"Motif rythmique ou mélodique répété de façon obstinée, fréquent en musique minimaliste et jazz."},
  {term:'Dodécaphonisme',era:'XXe siècle',def:"Technique de composition de Schoenberg utilisant les 12 notes chromatiques de façon égale, sans tonalité."},
  {term:'Musique concrète',era:'XXe siècle',def:"Genre créé par Pierre Schaeffer (1948) utilisant des sons du monde réel enregistrés et transformés électroniquement."},
  {term:'Arpeggione',era:'Romantisme',def:"Instrument hybride entre guitare et violoncelle pour lequel Schubert a composé une sonate célèbre."},
  {term:'Cadence',era:'Tous',def:"Formule harmonique marquant une conclusion (cadence parfaite) ou une suspension (demi-cadence)."},
  {term:'Oratorio',era:'Baroque',def:"Grande œuvre vocale et orchestrale sur un sujet religieux, sans mise en scène (Haendel : Messie, 1741)."},
  {term:'Modalité',era:'Médiéval / XXe s.',def:"Système d'organisation des sons fondé sur des modes plutôt que sur la tonalité majeure/mineure."},
  {term:'Syncopе',era:'Jazz / Moderne',def:"Déplacement du temps fort vers un temps faible, créant une tension rythmique caractéristique du jazz."},
  {term:'Timbre',era:'Tous',def:"Couleur sonore caractéristique d'un instrument ou d'une voix, indépendamment de la hauteur et du volume."},
  {term:'Dissonance',era:'Tous',def:"Combinaison de sons créant une tension harmonique, cherchant à se résoudre vers une consonance."},
  {term:'Improvisation',era:'Jazz / Baroque',def:"Création musicale spontanée, au cœur du jazz et présente dans les cadences baroques et ornements."},
  {term:'Tessiture',era:'Tous',def:"Étendue des notes qu'une voix ou un instrument peut produire confortablement."},
  {term:'Homophonie',era:'Classique',def:"Texture où toutes les voix se déplacent au même rythme, à l'opposé de la polyphonie."},
];

const PEDAGOGY = ERAS.map(e=>({
  era:e.id,label:e.name,period:e.period,
  title:e.name,
  desc:e.desc.slice(0,180)+'…',
  keys:e.keys.slice(0,3)
}));

const FRISE_EVENTS = [
  {year:'-550',event:'Pythagore'},
  {year:'590',event:'Grégorien'},
  {year:'1025',event:'Guido d\'Arezzo'},
    {year:'1501',event:'Imprimerie musicale'},
  {year:'1600',event:'Naissance opéra'},
  {year:'1685',event:'Bach / Haendel'},
  {year:'1756',event:'Mozart naît'},
  {year:'1770',event:'Beethoven naît'},
  {year:'1839',event:'Nocturnes Chopin'},
  {year:'1876',event:'Bayreuth'},
  {year:'1917',event:'Jazz New Orleans'},
  {year:'1963',event:'Beatles'},
  {year:'1977',event:'Punk / Disco'},
  {year:'2000s',event:'DAW / numérique'},
  {year:'2023',event:'IA musicale'},
];

/* ═══════════════════════════════════════════
   BUILD TIMELINE
═══════════════════════════════════════════ */
function buildTimeline(){
  const track = document.getElementById('timelineTrack');
  ERAS.forEach((era,i)=>{
    const card = document.createElement('div');
    card.className = 'era-card';
    card.dataset.id = era.id;
    card.innerHTML = `
      <div class="era-dot"></div>
      <div class="era-inner">
        <div class="era-period">${era.period}</div>
        <span class="era-icon">${era.icon}</span>
        <div class="era-name">${era.name}</div>
        <div class="era-teaser">${era.desc.slice(0,72)}…</div>
      </div>
    `;
    card.addEventListener('click',()=>openEra(era.id));
    track.appendChild(card);
  });
}

function openEra(id){
  const era = ERAS.find(e=>e.id===id);
  if(!era)return;
  document.querySelectorAll('.era-card').forEach(c=>c.classList.remove('active'));
  document.querySelector(`[data-id="${id}"]`)?.classList.add('active');
  document.getElementById('d-label').textContent = era.label;
  document.getElementById('d-title').textContent = era.name;
  document.getElementById('d-desc').textContent = era.desc;
  const kl = document.getElementById('d-keys');
  kl.innerHTML = era.keys.map(k=>`<li>${k}</li>`).join('');
  const cl = document.getElementById('d-composers');
  cl.innerHTML = era.composers.map(c=>`<div class="composer-tag">${c}</div>`).join('');
  const il = document.getElementById('d-instruments');
  il.innerHTML = era.instruments.map(i=>`<div class="instrument-pill"><span>${i.e}</span>${i.n}</div>`).join('');
  const detail = document.getElementById('eraDetail');
  detail.classList.add('active');
  detail.scrollIntoView({behavior:'smooth',block:'nearest'});
}

function closeDetail(){
  document.getElementById('eraDetail').classList.remove('active');
  document.querySelectorAll('.era-card').forEach(c=>c.classList.remove('active'));
}

/* ═══════════════════════════════════════════
   BUILD GALLERY
═══════════════════════════════════════════ */
function buildGallery(){
  const tabs = document.getElementById('galleryTabs');
  const grid = document.getElementById('galleryGrid');
  const allEras = ['Toutes',...new Set(GALLERY.all.map(i=>i.era))];
  allEras.forEach((era,i)=>{
    const btn = document.createElement('button');
    btn.className = 'gallery-tab'+(i===0?' active':'');
    btn.textContent = era;
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.gallery-tab').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      filterGallery(era);
    });
    tabs.appendChild(btn);
  });
  renderGallery(GALLERY.all);
}

function filterGallery(era){
  const items = era==='Toutes'?GALLERY.all:GALLERY.all.filter(i=>i.era===era);
  renderGallery(items);
}

function renderGallery(items){
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = items.map(item=>`
    <div class="gallery-item">
      <div class="gallery-emoji">${item.emoji}</div>
      <div class="gallery-caption-bg">${item.caption}</div>
      <div class="gallery-overlay">
        <div class="gallery-info">${item.era}</div>
      </div>
    </div>
  `).join('');
}

/* ═══════════════════════════════════════════
   BUILD AUDIO
═══════════════════════════════════════════ */
const TRACK_GROUPS = [
  {
    era:'Antiquité', icon:'🏺',
    tracks:[
      {name:'Reconstitution — Aulos grec (mode dorien)',meta:'Pandoura Project · Musée de l\'Acropole',yt:'https://www.youtube.com/results?search_query=ancient+greek+music+aulos+reconstruction',notes:[264,330,396]},
      {name:'Harpe égyptienne ancienne (reconstitution)',meta:'Egypt Exploration Society · XIXe dyn.',yt:'https://www.youtube.com/results?search_query=ancient+egyptian+harp+music+reconstruction',notes:[220,275,330,440]},
      {name:'Hymne à Nikè — Musique grecque antique',meta:'Delphes · IIe s. av. J.-C.',yt:'https://www.youtube.com/results?search_query=hymn+to+nikè+ancient+greek+music',notes:[297,352,440,528]},
    ]
  },
  {
    era:'Moyen Âge', icon:'⛪',
    tracks:[
      {name:'Kyrie Eleison — Chant grégorien',meta:'Abbaye de Solesmes · IXe siècle',yt:'https://www.youtube.com/results?search_query=kyrie+eleison+gregorian+chant',notes:[264,297,330,352]},
      {name:'Hildegarde de Bingen — O Euchari',meta:'XIIe siècle · Abbaye de Rupertsberg',yt:'https://www.youtube.com/results?search_query=hildegard+von+bingen+O+Euchari',notes:[220,247,294,330]},
      {name:'Guillaume de Machaut — Rondeau',meta:'Ars Nova · XIVe siècle · Polyphonie',yt:'https://www.youtube.com/results?search_query=guillaume+machaut+rondeau',notes:[330,370,440,495]},
    ]
  },
  {
    era:'Renaissance', icon:'🌅',
    tracks:[
      {name:'Josquin des Prés — Ave Maria',meta:'Polyphonie sacrée · ca. 1502',yt:'https://www.youtube.com/results?search_query=josquin+des+pres+ave+maria',notes:[264,330,396,440,528]},
      {name:'John Dowland — Flow my tears',meta:'Luth et voix · 1600 · Angleterre',yt:'https://www.youtube.com/results?search_query=john+dowland+flow+my+tears',notes:[220,261,330,392]},
      {name:'Claudio Monteverdi — Madrigal',meta:'Libro V · 1605 · Mantoue',yt:'https://www.youtube.com/results?search_query=monteverdi+madrigal+cruda+amarilli',notes:[262,330,392,523]},
    ]
  },
  {
    era:'Baroque', icon:'👑',
    tracks:[
      {name:'J.-S. Bach — Toccata et Fugue en ré mineur',meta:'BWV 565 · Orgue · ca. 1704',yt:'https://www.youtube.com/results?search_query=bach+toccata+fugue+d+minor+organ',notes:[147,196,220,294]},
      {name:'Vivaldi — Les Quatre Saisons (Printemps)',meta:'Op. 8 · Violon concerto · 1725',yt:'https://www.youtube.com/results?search_query=vivaldi+four+seasons+spring',notes:[330,415,494,659]},
      {name:'Haendel — Messie : Alléluia',meta:'Oratorio · Dublin · 1742',yt:'https://www.youtube.com/results?search_query=handel+messiah+hallelujah+chorus',notes:[330,415,494,523,659]},
      {name:'Haendel — Water Music',meta:'Suite HWV 348 · 1717 · Londres',yt:'https://www.youtube.com/results?search_query=handel+water+music+suite',notes:[262,330,392,440]},
    ]
  },
  {
    era:'Classique', icon:'🏛️',
    tracks:[
      {name:'Mozart — Symphonie nº 40 (1er mvt)',meta:'Sol mineur K. 550 · 1788 · Vienne',yt:'https://www.youtube.com/results?search_query=mozart+symphony+40+g+minor',notes:[392,440,523,587]},
      {name:'Beethoven — Sonate au Clair de Lune',meta:'Op. 27 nº 2 · 1801 · Piano',yt:'https://www.youtube.com/results?search_query=beethoven+moonlight+sonata+piano',notes:[207,261,311,392]},
      {name:'Haydn — Surprise Symphony (Mvt 2)',meta:'Symphonie nº 94 · 1791 · Londres',yt:'https://www.youtube.com/results?search_query=haydn+surprise+symphony+movement+2',notes:[262,330,392,523]},
    ]
  },
  {
    era:'Romantisme', icon:'🌹',
    tracks:[
      {name:'Chopin — Nocturne Op. 9 nº 2',meta:'Piano · mi bémol majeur · 1832',yt:'https://www.youtube.com/results?search_query=chopin+nocturne+op+9+no+2',notes:[311,370,466,587]},
      {name:'Schubert — Ave Maria',meta:'Op. 52 nº 6 · Voix et piano · 1825',yt:'https://www.youtube.com/results?search_query=schubert+ave+maria+piano',notes:[330,415,494,659]},
      {name:'Brahms — Symphonie nº 1 (finale)',meta:'Op. 68 · 1876 · Vienne',yt:'https://www.youtube.com/results?search_query=brahms+symphony+1+finale',notes:[196,247,294,392]},
      {name:'Debussy — Clair de lune',meta:'Suite Bergamasque · 1905 · Impressionnisme',yt:'https://www.youtube.com/results?search_query=debussy+clair+de+lune+piano',notes:[262,330,392,494,659]},
    ]
  },
  {
    era:'Moderne', icon:'🎛️',
    tracks:[
      {name:'Miles Davis — So What',meta:'Kind of Blue · Jazz modal · 1959',yt:'https://www.youtube.com/results?search_query=miles+davis+so+what+kind+of+blue',notes:[220,294,349,440]},
      {name:'The Beatles — Yesterday',meta:'Help! · 1965 · Pop-rock mondial',yt:'https://www.youtube.com/results?search_query=beatles+yesterday',notes:[330,392,494,587]},
      {name:'Pink Floyd — Comfortably Numb (solo)',meta:'The Wall · 1979 · Rock progressif',yt:'https://www.youtube.com/results?search_query=pink+floyd+comfortably+numb+guitar+solo',notes:[262,330,392,440,523]},
      {name:'Daft Punk — Get Lucky',meta:'Random Access Memories · 2013 · Électro',yt:'https://www.youtube.com/results?search_query=daft+punk+get+lucky',notes:[330,415,494,659]},
    ]
  },
];


let playingTrack = -1;
let audioCtx = null;
let currentOscillators = [];

function stopAudio(){
  currentOscillators.forEach(o=>{try{o.stop()}catch(e){}});
  currentOscillators=[];
}

function playToneNotes(notes, trackEl, groupIdx, trackIdx){
  stopAudio();
  const key = `${groupIdx}-${trackIdx}`;
  if(playingTrack===key){
    playingTrack=-1;
    document.querySelectorAll('.audio-track').forEach(t=>t.classList.remove('playing'));
    return;
  }
  playingTrack=key;
  document.querySelectorAll('.audio-track').forEach(t=>t.classList.remove('playing'));
  trackEl.classList.add('playing');
  try{
    if(!audioCtx) audioCtx=new(window.AudioContext||window.webkitAudioContext)();
    const totalDur=5;
    notes.forEach((freq,i)=>{
      const osc=audioCtx.createOscillator();
      const gain=audioCtx.createGain();
      // Add slight reverb feel via delay
      const delay=audioCtx.createDelay(.08);
      const delayGain=audioCtx.createGain();
      delayGain.gain.value=0.15;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      gain.connect(delay);
      delay.connect(delayGain);
      delayGain.connect(audioCtx.destination);
      // Richer waveform
      osc.type = i===0 ? 'triangle' : 'sine';
      osc.frequency.value=freq;
      gain.gain.setValueAtTime(0,audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(.05/(i*0.4+1),audioCtx.currentTime+0.4);
      gain.gain.setValueAtTime(.05/(i*0.4+1),audioCtx.currentTime+totalDur-1);
      gain.gain.linearRampToValueAtTime(0,audioCtx.currentTime+totalDur);
      osc.start();osc.stop(audioCtx.currentTime+totalDur+.1);
      currentOscillators.push(osc);
      if(i===0){
        osc.onended=()=>{
          if(playingTrack===key){
            playingTrack=-1;
            document.querySelectorAll('.audio-track').forEach(t=>t.classList.remove('playing'));
          }
        };
      }
    });
  }catch(e){}
}

function buildAudio(){
  const container = document.getElementById('audioTracks');
  TRACK_GROUPS.forEach((group,gi)=>{
    const groupEl=document.createElement('div');
    groupEl.className='audio-era-group';
    groupEl.innerHTML=`<div class="audio-era-header"><span class="audio-era-icon">${group.icon}</span>${group.era}</div>`;
    group.tracks.forEach((t,ti)=>{
      const div=document.createElement('div');
      div.className='audio-track';
      div.innerHTML=`
        <div class="track-play">▶</div>
        <div class="track-info">
          <div class="track-name">${t.name}</div>
          <div class="track-meta">${t.meta}</div>
        </div>
        <a class="yt-link" href="${t.yt}" target="_blank" title="Écouter sur YouTube">▶ YouTube</a>
        <div class="track-bars">
          <div class="track-bar" style="height:6px"></div>
          <div class="track-bar" style="height:10px"></div>
          <div class="track-bar" style="height:14px"></div>
          <div class="track-bar" style="height:8px"></div>
          <div class="track-bar" style="height:12px"></div>
        </div>
      `;
      div.addEventListener('click',(e)=>{
       if(e.target.classList.contains('yt-link')||e.target.closest('.yt-link'))return;

        document.querySelectorAll('.audio-track').forEach(t=>t.classList.remove('playing'));
      div.classList.add('playing');
      // 🎧 lecture YouTube
    playYouTubeSearch(t.name);
});
      groupEl.appendChild(div);
    });
    container.appendChild(groupEl);
  });
  container.insertAdjacentHTML('beforeend',`<p class="audio-note">▶ Cliquez sur une piste pour écouter un aperçu harmonique généré. Cliquez sur <span style="color:rgba(255,80,80,.8)">▶ YouTube</span> pour la vraie œuvre.</p>`);
}

/* ═══════════════════════════════════════════
   INSTRUMENTS DATA & SVG ILLUSTRATIONS
═══════════════════════════════════════════ */
const INSTRUMENTS_DATA = [
  {
    name:'Aulos', era:'Antiquité', origin:'Grèce antique, VIIe s. av. J.-C.',
    desc:'Double flûte de roseau grecque, jouée lors des rites dionysiaques, des concours et des guerres. Ancêtre du hautbois et de la clarinette moderne.',
    color:'#8B6914',
    svg:`<svg width="120" height="140" viewBox="0 0 120 140" fill="none">
      <rect x="54" y="10" width="7" height="110" rx="3.5" fill="#C8A050" stroke="#8B6914" stroke-width="1"/>
      <rect x="63" y="18" width="7" height="100" rx="3.5" fill="#B8904A" stroke="#8B6914" stroke-width="1"/>
      <ellipse cx="57" cy="10" rx="3.5" ry="5" fill="#D4AF37"/>
      <ellipse cx="66" cy="18" rx="3.5" ry="5" fill="#D4AF37"/>
      <circle cx="57" cy="38" r="3" fill="#8B6914" stroke="#C8A050" stroke-width="1"/>
      <circle cx="57" cy="55" r="3" fill="#8B6914" stroke="#C8A050" stroke-width="1"/>
      <circle cx="57" cy="72" r="3" fill="#8B6914" stroke="#C8A050" stroke-width="1"/>
      <circle cx="57" cy="89" r="3" fill="#8B6914" stroke="#C8A050" stroke-width="1"/>
      <circle cx="66" cy="45" r="3" fill="#6B4F14" stroke="#C8A050" stroke-width="1"/>
      <circle cx="66" cy="62" r="3" fill="#6B4F14" stroke="#C8A050" stroke-width="1"/>
      <circle cx="66" cy="79" r="3" fill="#6B4F14" stroke="#C8A050" stroke-width="1"/>
      <text x="60" y="135" text-anchor="middle" font-size="9" fill="#D4AF37" font-family="serif">αὐλός</text>
    </svg>`
  },
  {
    name:'Kithara', era:'Antiquité', origin:'Grèce antique, VIIIe s. av. J.-C.',
    desc:'Lyre professionnelle à caisse de résonance en bois, utilisée par les aèdes pour accompagner la poésie épique. Ancêtre de la guitare.',
    color:'#7B5E2A',
    svg:`<svg width="120" height="140" viewBox="0 0 120 140" fill="none">
      <rect x="35" y="40" width="50" height="70" rx="8" fill="#C8A050" stroke="#8B6914" stroke-width="1.5"/>
      <rect x="42" y="48" width="36" height="54" rx="4" fill="#A07828"/>
      <ellipse cx="60" cy="75" rx="8" ry="8" fill="#8B6914" stroke="#D4AF37" stroke-width="1"/>
      <rect x="30" y="38" width="8" height="60" rx="4" fill="#D4B060" stroke="#8B6914" stroke-width="1"/>
      <rect x="82" y="38" width="8" height="60" rx="4" fill="#D4B060" stroke="#8B6914" stroke-width="1"/>
      <rect x="30" y="35" width="60" height="6" rx="3" fill="#C8A050" stroke="#8B6914" stroke-width="1"/>
      <line x1="45" y1="38" x2="45" y2="110" stroke="#F5ECD7" stroke-width="0.8" opacity="0.7"/>
      <line x1="52" y1="36" x2="52" y2="110" stroke="#F5ECD7" stroke-width="0.8" opacity="0.7"/>
      <line x1="59" y1="35" x2="59" y2="110" stroke="#F5ECD7" stroke-width="0.8" opacity="0.7"/>
      <line x1="66" y1="35" x2="66" y2="110" stroke="#F5ECD7" stroke-width="0.8" opacity="0.7"/>
      <line x1="73" y1="36" x2="73" y2="110" stroke="#F5ECD7" stroke-width="0.8" opacity="0.7"/>
      <line x1="80" y1="38" x2="80" y2="110" stroke="#F5ECD7" stroke-width="0.8" opacity="0.7"/>
      <text x="60" y="135" text-anchor="middle" font-size="9" fill="#D4AF37" font-family="serif">κιθάρα</text>
    </svg>`
  },
  {
    name:'Orgue médiéval', era:'Moyen Âge', origin:'Europe, IXe–XVe s.',
    desc:'Instrument à tuyaux d\'abord portatif, puis monumental. Colonne vertébrale de la liturgie catholique. Guido d\'Arezzo en codifie la notation.',
    color:'#4A3A6A',
    svg:`<svg width="120" height="140" viewBox="0 0 120 140" fill="none">
      <rect x="20" y="60" width="80" height="55" rx="4" fill="#3A2A5A" stroke="#7B5EA7" stroke-width="1.5"/>
      <rect x="25" y="50" width="70" height="15" rx="3" fill="#4A3A6A" stroke="#7B5EA7" stroke-width="1"/>
      <rect x="28" y="72" width="14" height="35" rx="2" fill="#7B5EA7" opacity="0.7"/>
      <rect x="45" y="65" width="12" height="42" rx="2" fill="#7B5EA7" opacity="0.8"/>
      <rect x="60" y="60" width="10" height="47" rx="2" fill="#7B5EA7"/>
      <rect x="73" y="65" width="12" height="42" rx="2" fill="#7B5EA7" opacity="0.8"/>
      <rect x="88" y="72" width="8" height="35" rx="2" fill="#7B5EA7" opacity="0.6"/>
      <rect x="25" y="53" width="8" height="10" rx="1" fill="#D4AF37" opacity="0.8"/>
      <rect x="36" y="53" width="8" height="10" rx="1" fill="#D4AF37" opacity="0.8"/>
      <rect x="47" y="53" width="8" height="10" rx="1" fill="#D4AF37" opacity="0.8"/>
      <rect x="58" y="53" width="8" height="10" rx="1" fill="#D4AF37"/>
      <rect x="69" y="53" width="8" height="10" rx="1" fill="#D4AF37" opacity="0.8"/>
      <rect x="80" y="53" width="8" height="10" rx="1" fill="#D4AF37" opacity="0.8"/>
      <text x="60" y="130" text-anchor="middle" font-size="9" fill="#D4AF37" font-family="serif">Orgue</text>
    </svg>`
  },
  {
    name:'Luth Renaissance', era:'Renaissance', origin:'Europe, XVe–XVIIe s.',
    desc:'Héritier de l\'\'ūd arabe introduit en Europe via l\'Espagne. Corps en amande, manche recourbé. Instrument favori de la noblesse et des compositeurs flamands.',
    color:'#5A4A20',
    svg:`<svg width="120" height="140" viewBox="0 0 120 140" fill="none">
      <ellipse cx="60" cy="90" rx="30" ry="38" fill="#C8A050" stroke="#8B6914" stroke-width="1.5"/>
      <ellipse cx="60" cy="90" rx="22" ry="30" fill="#A07828"/>
      <ellipse cx="60" cy="88" rx="9" ry="9" fill="#7B5A14" stroke="#D4AF37" stroke-width="1"/>
      <path d="M60 52 Q65 30 72 10" stroke="#C8A050" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M60 52 Q55 30 72 10" stroke="#B8904A" stroke-width="4" fill="none" stroke-linecap="round"/>
      <rect x="58" y="8" width="14" height="6" rx="3" fill="#D4B060"/>
      <line x1="50" y1="52" x2="50" y2="125" stroke="#F5ECD7" stroke-width="0.7" opacity="0.8"/>
      <line x1="55" y1="52" x2="55" y2="125" stroke="#F5ECD7" stroke-width="0.7" opacity="0.8"/>
      <line x1="60" y1="52" x2="60" y2="125" stroke="#F5ECD7" stroke-width="0.7" opacity="0.8"/>
      <line x1="65" y1="52" x2="65" y2="125" stroke="#F5ECD7" stroke-width="0.7" opacity="0.8"/>
      <line x1="70" y1="52" x2="70" y2="125" stroke="#F5ECD7" stroke-width="0.7" opacity="0.8"/>
      <text x="60" y="138" text-anchor="middle" font-size="9" fill="#D4AF37" font-family="serif">Luth</text>
    </svg>`
  },
  {
    name:'Clavecin', era:'Baroque', origin:'Europe, XVIe–XVIIIe s.',
    desc:'Instrument à clavier dont les cordes sont pincées par des plectres. Son timbre sec et brillant est la couleur sonore du baroque. Remplacé par le piano-forte vers 1780.',
    color:'#2A4A3A',
    svg:`<svg width="120" height="140" viewBox="0 0 120 140" fill="none">
      <path d="M10 75 L110 55 L110 105 L10 125 Z" fill="#2A4A3A" stroke="#1E7068" stroke-width="1.5"/>
      <path d="M10 75 L110 55 L110 65 L10 85 Z" fill="#1E7068"/>
      <rect x="12" y="86" width="6" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="20" y="84" width="6" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="28" y="82" width="6" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="36" y="81" width="6" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="44" y="79" width="6" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="52" y="78" width="6" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="60" y="77" width="6" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="68" y="75" width="5" height="28" rx="1" fill="#F5ECD7"/>
      <rect x="76" y="74" width="5" height="28" rx="1" fill="#F5ECD7"/>
      <rect x="84" y="73" width="5" height="28" rx="1" fill="#F5ECD7"/>
      <rect x="92" y="72" width="5" height="28" rx="1" fill="#F5ECD7"/>
      <rect x="100" y="70" width="5" height="28" rx="1" fill="#F5ECD7"/>
      <rect x="16" y="86" width="4" height="18" rx="1" fill="#1A1610"/>
      <rect x="32" y="82" width="4" height="18" rx="1" fill="#1A1610"/>
      <rect x="40" y="80" width="4" height="18" rx="1" fill="#1A1610"/>
      <rect x="56" y="78" width="4" height="18" rx="1" fill="#1A1610"/>
      <rect x="64" y="77" width="4" height="18" rx="1" fill="#1A1610"/>
      <text x="60" y="138" text-anchor="middle" font-size="9" fill="#D4AF37" font-family="serif">Clavecin</text>
    </svg>`
  },
  {
    name:'Violon baroque', era:'Baroque', origin:'Crémone, Italie, XVIIe s.',
    desc:'Perfectionné par Stradivari et Amati à Crémone. Différent du violon moderne : archet convexe, montage plus léger. Voix principale de l\'orchestre baroque.',
    color:'#7B3A14',
    svg:`<svg width="120" height="140" viewBox="0 0 120 140" fill="none">
      <path d="M60 15 Q72 25 75 40 Q82 55 78 70 Q82 85 75 100 Q72 115 60 125 Q48 115 45 100 Q38 85 42 70 Q38 55 45 40 Q48 25 60 15Z" fill="#C8600A" stroke="#8B3A0A" stroke-width="1.5"/>
      <path d="M48 68 Q55 65 60 68 Q65 71 72 68" stroke="#8B3A0A" stroke-width="1.5" fill="none"/>
      <ellipse cx="60" cy="70" rx="5" ry="7" fill="none" stroke="#8B3A0A" stroke-width="1"/>
      <rect x="58" y="10" width="4" height="20" rx="2" fill="#D4AF37"/>
      <rect x="52" y="8" width="16" height="5" rx="2.5" fill="#C8600A"/>
      <line x1="50" y1="14" x2="50" y2="125" stroke="#F5ECD7" stroke-width="0.6" opacity="0.7"/>
      <line x1="55" y1="13" x2="55" y2="125" stroke="#F5ECD7" stroke-width="0.6" opacity="0.7"/>
      <line x1="65" y1="13" x2="65" y2="125" stroke="#F5ECD7" stroke-width="0.6" opacity="0.7"/>
      <line x1="70" y1="14" x2="70" y2="125" stroke="#F5ECD7" stroke-width="0.6" opacity="0.7"/>
      <text x="60" y="140" text-anchor="middle" font-size="9" fill="#D4AF37" font-family="serif">Violon</text>
    </svg>`
  },
  {
    name:'Piano-forte', era:'Classique', origin:'Florence, 1700, Bartolomeo Cristofori',
    desc:'Révolution instrumentale : les cordes sont frappées par des marteaux, permettant de jouer fort (forte) et doux (piano). Remplace le clavecin et devient le roi du romantisme.',
    color:'#1A1A2A',
    svg:`<svg width="120" height="140" viewBox="0 0 120 140" fill="none">
      <path d="M8 50 L112 30 L112 110 L8 110 Z" fill="#1A1A2A" stroke="#3A3A5A" stroke-width="1.5"/>
      <path d="M8 50 L112 30 L112 40 L8 60 Z" fill="#2A2A4A"/>
      <rect x="10" y="62" width="7" height="38" rx="1" fill="#F5ECD7"/>
      <rect x="19" y="60" width="7" height="38" rx="1" fill="#F5ECD7"/>
      <rect x="28" y="59" width="7" height="38" rx="1" fill="#F5ECD7"/>
      <rect x="37" y="57" width="7" height="38" rx="1" fill="#F5ECD7"/>
      <rect x="46" y="56" width="7" height="38" rx="1" fill="#F5ECD7"/>
      <rect x="55" y="55" width="7" height="38" rx="1" fill="#F5ECD7"/>
      <rect x="64" y="54" width="7" height="38" rx="1" fill="#F5ECD7"/>
      <rect x="73" y="52" width="6" height="36" rx="1" fill="#F5ECD7"/>
      <rect x="81" y="51" width="6" height="36" rx="1" fill="#F5ECD7"/>
      <rect x="89" y="50" width="6" height="36" rx="1" fill="#F5ECD7"/>
      <rect x="97" y="49" width="6" height="36" rx="1" fill="#F5ECD7"/>
      <rect x="105" y="48" width="5" height="35" rx="1" fill="#F5ECD7"/>
      <rect x="14" y="62" width="4" height="22" rx="1" fill="#0A0A1A"/>
      <rect x="23" y="60" width="4" height="22" rx="1" fill="#0A0A1A"/>
      <rect x="41" y="57" width="4" height="22" rx="1" fill="#0A0A1A"/>
      <rect x="50" y="56" width="4" height="22" rx="1" fill="#0A0A1A"/>
      <rect x="59" y="55" width="4" height="22" rx="1" fill="#0A0A1A"/>
      <rect x="77" y="52" width="4" height="21" rx="1" fill="#0A0A1A"/>
      <rect x="85" y="51" width="4" height="21" rx="1" fill="#0A0A1A"/>
      <text x="60" y="120" text-anchor="middle" font-size="9" fill="#D4AF37" font-family="serif">Piano</text>
    </svg>`
  },
  {
    name:'Cor romantique', era:'Romantisme', origin:'Europe, XIXe s.',
    desc:'Le cor à pistons remplace le cor naturel vers 1815. Instrument noble à l\'appel puissant et au timbre chaleureux. Omniprésent dans les symphonies de Brahms et Mahler.',
    color:'#8B4A14',
    svg:`<svg width="120" height="140" viewBox="0 0 120 140" fill="none">
      <path d="M20 80 Q20 30 70 30 Q110 30 110 70 Q110 105 80 115 Q60 122 40 110 Q25 100 20 80Z" stroke="#D4AF37" stroke-width="3" fill="none"/>
      <path d="M20 80 Q22 60 40 52" stroke="#C8A050" stroke-width="3" fill="none"/>
      <circle cx="78" cy="72" r="18" fill="none" stroke="#D4AF37" stroke-width="2.5"/>
      <rect x="8" y="76" width="18" height="8" rx="4" fill="#C8A050" stroke="#8B6914" stroke-width="1"/>
      <circle cx="55" cy="45" r="4" fill="#C8A050" stroke="#8B6914" stroke-width="1"/>
      <circle cx="70" cy="38" r="4" fill="#C8A050" stroke="#8B6914" stroke-width="1"/>
      <circle cx="85" cy="38" r="4" fill="#C8A050" stroke="#8B6914" stroke-width="1"/>
      <text x="60" y="138" text-anchor="middle" font-size="9" fill="#D4AF37" font-family="serif">Cor</text>
    </svg>`
  },
  {
    name:'Guitare électrique', era:'Moderne', origin:'États-Unis, 1932, Rickenbacker',
    desc:'Née du blues et du jazz, la guitare électrique révolutionne la musique du XXe siècle. Amplification magnétique, effet distorsion, whammy bar : un instrument totalement nouveau.',
    color:'#2A1A3A',
    svg:`<svg width="120" height="140" viewBox="0 0 120 140" fill="none">
      <path d="M45 90 Q30 100 28 115 Q28 128 40 130 Q52 132 60 122 Q68 112 65 98 Q80 88 85 70 Q90 52 82 35 Q78 25 70 22 L68 18 L65 22 Q58 20 55 28 Q48 32 50 50 Q52 68 45 90Z" fill="#2A1A3A" stroke="#7B5EA7" stroke-width="1.5"/>
      <ellipse cx="44" cy="110" rx="10" ry="12" fill="none" stroke="#D4AF37" stroke-width="1" opacity="0.5"/>
      <rect x="63" y="15" width="6" height="30" rx="3" fill="#1A1620"/>
      <rect x="60" y="12" width="12" height="6" rx="3" fill="#2A1A3A" stroke="#7B5EA7" stroke-width="1"/>
      <rect x="52" y="72" width="20" height="6" rx="2" fill="#7B5EA7" opacity="0.8"/>
      <rect x="52" y="84" width="16" height="5" rx="2" fill="#5A3A8A" opacity="0.7"/>
      <line x1="59" y1="17" x2="55" y2="125" stroke="#C8A050" stroke-width="0.7"/>
      <line x1="62" y1="16" x2="58" y2="125" stroke="#C8A050" stroke-width="0.7"/>
      <line x1="65" y1="16" x2="61" y2="125" stroke="#C8A050" stroke-width="0.7"/>
      <line x1="68" y1="17" x2="64" y2="125" stroke="#C8A050" stroke-width="0.7"/>
      <line x1="71" y1="18" x2="67" y2="125" stroke="#C8A050" stroke-width="0.7"/>
      <line x1="74" y1="20" x2="70" y2="125" stroke="#C8A050" stroke-width="0.7"/>
      <text x="60" y="140" text-anchor="middle" font-size="9" fill="#D4AF37" font-family="serif">Guitare élec.</text>
    </svg>`
  },
  {
    name:'Synthétiseur', era:'Moderne', origin:'États-Unis, 1964, Robert Moog',
    desc:'Le Moog synthétiseur révolutionne la création sonore en 1964. Oscillateurs, filtres, enveloppes : n\'importe quel son devient possible. Base de la musique électronique, du pop au techno.',
    color:'#0A2A1A',
    svg:`<svg width="120" height="140" viewBox="0 0 120 140" fill="none">
      <rect x="10" y="55" width="100" height="60" rx="6" fill="#0A1A0A" stroke="#1E7068" stroke-width="1.5"/>
      <rect x="10" y="55" width="100" height="15" rx="6" fill="#1A3A2A"/>
      <circle cx="28" cy="63" r="5" fill="none" stroke="#D4AF37" stroke-width="1.5"/>
      <circle cx="28" cy="63" r="2" fill="#D4AF37"/>
      <circle cx="45" cy="63" r="5" fill="none" stroke="#1E7068" stroke-width="1.5"/>
      <circle cx="45" cy="63" r="2" fill="#1E7068"/>
      <circle cx="62" cy="63" r="5" fill="none" stroke="#7B5EA7" stroke-width="1.5"/>
      <circle cx="62" cy="63" r="2" fill="#7B5EA7"/>
      <circle cx="79" cy="63" r="5" fill="none" stroke="#D4AF37" stroke-width="1.5"/>
      <circle cx="79" cy="63" r="2" fill="#D4AF37"/>
      <circle cx="96" cy="63" r="5" fill="none" stroke="#1E7068" stroke-width="1.5"/>
      <circle cx="96" cy="63" r="2" fill="#1E7068"/>
      <rect x="14" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="21" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="28" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="35" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="42" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="49" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="56" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="63" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="70" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="77" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="84" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="91" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="98" y="78" width="5" height="30" rx="1" fill="#F5ECD7"/>
      <rect x="17" y="78" width="3" height="19" rx="1" fill="#1E7068"/>
      <rect x="31" y="78" width="3" height="19" rx="1" fill="#1E7068"/>
      <rect x="45" y="78" width="3" height="19" rx="1" fill="#1E7068"/>
      <rect x="52" y="78" width="3" height="19" rx="1" fill="#1E7068"/>
      <rect x="66" y="78" width="3" height="19" rx="1" fill="#1E7068"/>
      <rect x="73" y="78" width="3" height="19" rx="1" fill="#1E7068"/>
      <rect x="87" y="78" width="3" height="19" rx="1" fill="#1E7068"/>
      <rect x="94" y="78" width="3" height="19" rx="1" fill="#1E7068"/>
      <text x="60" y="128" text-anchor="middle" font-size="9" fill="#1E7068" font-family="serif">Synthétiseur</text>
    </svg>`
  },
];

function buildInstruments(){
  const tabs=document.getElementById('instrTabs');
  const grid=document.getElementById('instrGrid');
  const eras=['Tous',...new Set(INSTRUMENTS_DATA.map(i=>i.era))];
  eras.forEach((era,i)=>{
    const btn=document.createElement('button');
    btn.className='instr-tab'+(i===0?' active':'');
    btn.textContent=era;
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.instr-tab').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      renderInstruments(era==='Tous'?INSTRUMENTS_DATA:INSTRUMENTS_DATA.filter(x=>x.era===era));
    });
    tabs.appendChild(btn);
  });
  renderInstruments(INSTRUMENTS_DATA);
}

function renderInstruments(data){
  const grid=document.getElementById('instrGrid');
  grid.innerHTML=data.map(instr=>`
    <div class="instr-card-full">
      <div class="instr-img-wrap" style="background:linear-gradient(135deg,${instr.color}22,${instr.color}11)">
        ${instr.svg}
      </div>
      <div class="instr-card-body">
        <div class="instr-card-era">${instr.era}</div>
        <div class="instr-card-name">${instr.name}</div>
        <div class="instr-card-origin">${instr.origin}</div>
        <div class="instr-card-desc">${instr.desc}</div>
      </div>
    </div>
  `).join('');
}

/* ═══════════════════════════════════════════
   BUILD CHARTS
═══════════════════════════════════════════ */
function buildCharts(){
  const chart1=[
    {label:'Antiquité',val:30},
    {label:'Moyen Âge',val:42},
    {label:'Renaissance',val:65},
    {label:'Baroque',val:78},
    {label:'Classique',val:82},
    {label:'Romantisme',val:90},
    {label:'Moderne',val:98},
  ];
  const chart2=[
    {label:'Antiquité',val:25},
    {label:'Moyen Âge',val:35},
    {label:'Renaissance',val:55},
    {label:'Baroque',val:65},
    {label:'Classique',val:75},
    {label:'Romantisme',val:85},
    {label:'Moderne',val:100},
  ];
  [['barChart',chart1],['barChart2',chart2]].forEach(([id,data])=>{
    const el=document.getElementById(id);
    el.innerHTML=data.map(d=>`
      <div class="bar-row">
        <div class="bar-label">${d.label}</div>
        <div class="bar-track"><div class="bar-fill" data-w="${d.val}%" style="width:0"></div></div>
        <div class="bar-val">${d.val}</div>
      </div>
    `).join('');
  });
  buildFrise();
}

function animateBars(){
  document.querySelectorAll('.bar-fill').forEach(bar=>{
    bar.style.width=bar.dataset.w;
  });
}

function buildFrise(){
  const el=document.getElementById('frise');
  el.innerHTML=`
    <div class="frise-line"></div>
    <div class="frise-items">
      ${FRISE_EVENTS.map(e=>`
        <div class="frise-item">
          <div class="frise-dot"></div>
          <div class="frise-year">${e.year}</div>
          <div class="frise-evt">${e.event}</div>
        </div>
      `).join('')}
    </div>
  `;
}

/* ═══════════════════════════════════════════
   BUILD PEDAGOGY
═══════════════════════════════════════════ */
function buildPedagogy(){
  const grid=document.getElementById('pedagogyGrid');
  grid.innerHTML=ERAS.map(e=>`
    <div class="pedagogy-card">
      <div class="pedagogy-era">${e.name} · ${e.period}</div>
      <h3 class="pedagogy-title">${e.icon} ${e.name}</h3>
      <p class="pedagogy-desc">${e.desc.slice(0,160)}…</p>
      <ul class="pedagogy-keys">
        ${e.keys.slice(0,3).map(k=>`<li>${k}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

/* ═══════════════════════════════════════════
   BUILD GLOSSARY
═══════════════════════════════════════════ */
function buildGlossary(){
  renderGlossary(GLOSSARY_DATA);
}
function renderGlossary(data){
  document.getElementById('glossaryGrid').innerHTML=data.map(g=>`
    <div class="glossary-item">
      <div class="gloss-term">${g.term}</div>
      <div class="gloss-era">${g.era}</div>
      <div class="gloss-def">${g.def}</div>
    </div>
  `).join('');
}
function filterGlossary(){
  const q=document.getElementById('glossarySearch').value.toLowerCase();
  renderGlossary(GLOSSARY_DATA.filter(g=>
    g.term.toLowerCase().includes(q)||g.def.toLowerCase().includes(q)||g.era.toLowerCase().includes(q)
  ));
}

/* ═══════════════════════════════════════════
   NAV ACTIVE & SCROLL
═══════════════════════════════════════════ */
function toggleMenu(){
  document.getElementById('mobileMenu').classList.toggle('open');
}

function updateNav(){
  const sections=['hero','timeline-section','media-section','evolution-section','pedagogy-section','instruments-section','glossary-section','auteur'];
  let current='hero';
  sections.forEach(id=>{
    const el=document.getElementById(id);
    if(!el)return;
    if(window.scrollY>=el.offsetTop-120)current=id;
  });
  document.querySelectorAll('.nav-link').forEach(link=>{
    const href=link.getAttribute('href').slice(1);
    link.classList.toggle('active',href===current);
  });
}

function revealOnScroll(){
  document.querySelectorAll('.reveal').forEach(el=>{
    const rect=el.getBoundingClientRect();
    if(rect.top<window.innerHeight-80)el.classList.add('visible');
  });
  // animate bars when in view
  const evo=document.getElementById('evolution-section');
  if(evo){
    const rect=evo.getBoundingClientRect();
    if(rect.top<window.innerHeight-100)animateBars();
  }
}

window.addEventListener('scroll',()=>{updateNav();revealOnScroll();},{ passive:true });

/* ═══════════════════════════════════════════
   INIT
═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded',()=>{
  buildTimeline();
  buildGallery();
  buildAudio();
  buildCharts();
  buildPedagogy();
  buildInstruments();
  buildGlossary();
  revealOnScroll();
});