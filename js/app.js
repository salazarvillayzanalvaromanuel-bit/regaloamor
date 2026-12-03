let i = -1, cur = null, muted = false, fade;
let globalMusicTime = 0;
let searchScrollTop = 0;
let universeLoadPromise = null, universeStarted = false, universeRequest = 0;
let activeSongAudio = null;
let sentimentHeartsTimer = null;
let relationshipTimer = null, phraseTimer = null, phraseChangeTimeout = null;
const LOVE_PHOTOS = [1,2,3,4,5,6,7,8,9,10,11];
const TIME_PHRASES = [
  "Arivaro: dos nombres se hicieron uno asi como nosotros lo haremos xd.",
  "La distancia mide kilómetros; lo nuestro, las ganas de besarnos.",
  "Cada día que pasa es un día menos para poder tenerte frente a frente.",
  "Aunque estemos lejos, siempre encuentro un pedacito de ti en mi.",
  "Nuestro tiempo juntos ya empezó: crece con cada mensaje y cada sueño juntos.",
  "teamo."
];
const NEWS_STORIES = [
  {
    id:"amor",
    category:"CIENCIA Y SENTIMIENTOS",
    title:"El amor y sus sentimientos",
    byline:"Investigador del corazón: Alvaro Manuel Salazar Villayzan",
    image:"fotos/momentos.jpg",
    alt:"Ilustración de un recuerdo con ojos de corazón",
    paragraphs:[
      "Desde la ciencia, el amor no se explica por una sola sustancia ni por una simple sobreestimulación. Es una experiencia compleja en la que se encuentran el cerebro, las emociones, la memoria y todo lo que vivimos con otra persona.",
      "Los circuitos de recompensa y apego, junto con mensajeros como la dopamina y la oxitocina, pueden participar en algunos de esos procesos. Pero no existe una fórmula química que explique por completo a quién elegimos ni lo que esa persona llega a significar.",
      "Esa es la explicación científica. La mía es más sencilla: alguien se vuelve hogar cuando su alegría te importa, su voz te calma y compartir un momento hace mejor el día. Ariana, mi amor eres tú."
    ]
  },
  {
    id:"carta",
    category:"PALABRAS QUE VIAJAN",
    title:"Una carta, una muestra de cariño",
    byline:"Escritor: Alvaro Manuel Salazar Villayzan",
    image:"fotos/carta.jpg",
    alt:"Sobre de una carta sellado con un corazón",
    paragraphs:[
      "Desde la Antigüedad, las personas escriben cartas para compartir noticias, guardar promesas y acercarse a quienes están lejos. Antes de los mensajes instantáneos, cada palabra recorría un camino y llevaba consigo un pedacito de quien la escribía.",
      "Una carta no necesita ser perfecta: basta con que sea sincera. En sus líneas caben recuerdos, sueños y cosas que a veces cuesta decir en voz alta.",
      "Esta es mi forma de dejarte algo que puedas volver a leer cuando quieras. Aunque haya distancia, cada palabra lleva el mismo mensaje: te pienso, te extraño y te amo."
    ]
  },
  {
    id:"canciones",
    category:"NUESTRA BANDA SONORA",
    title:"Canciones que cuentan nuestra historia",
    byline:"Músico sentimental: Alvaro Manuel Salazar Villayzan",
    image:"fotos/canciones.jpg",
    alt:"Ilustración de un gatito escuchando música",
    paragraphs:[
      "Hay canciones que guardan un momento como si fueran una fotografía: basta escuchar sus primeras notas para volver a una conversación, una risa o un día especial.",
      "Las canciones que se escriben con el corazón me hacen recordar a la persona que amo. Cada melodía parece encontrar una manera distinta de decir lo que siento.",
      "Y cuando pienso en quién está detrás de todos esos recuerdos, la respuesta siempre eres tú."
    ]
  },
  {
    id:"universo",
    category:"UNA MIRADA AL UNIVERSO",
    title:"Dos personas, un universo",
    byline:"Explorador espacial: Alvaro Manuel Salazar Villayzan",
    image:"fotos/universo.jpg",
    alt:"Dos manos que se encuentran bajo las estrellas",
    paragraphs:[
      "El universo es inmenso, antiguo y a veces parece frío y ajeno. Sus estrellas nos recuerdan lo pequeños que somos frente a todo lo que existe.",
      "Antes pensaba que lo más extraordinario estaba muy lejos, entre galaxias. Con el tiempo entendí que también existe algo inmenso en la conexión entre dos personas: una conversación puede acercar dos lugares y una mirada puede hacer que todo lo demás desaparezca.",
      "Aunque el universo sea enorme, conocer a la persona correcta puede convertirla en tu mundo. Para mí, ese universo eres tú."
    ]
  },
  {
    id:"historia-del-amor",
    category:"HISTORIAS QUE ATRAVIESAN EL TIEMPO",
    title:"El amor, un impulso de siempre",
    byline:"Cronista del amor: Alvaro Manuel Salazar Villayzan",
    image:"fotos/sentimiento.jpg",
    alt:"Estampilla antigua con un corazón rojo",
    paragraphs:[
      "Desde la Antigüedad, el amor ha inspirado poemas, despedidas, promesas y reencuentros. Ha acompañado a las personas en tiempos tranquilos y también en épocas difíciles, dando valor para cuidar, esperar y seguir adelante.",
      "No hace desaparecer todos los problemas ni significa olvidarse de uno mismo. Puede ser, más bien, una razón para crecer, compartir y hacerle espacio a alguien especial en la propia vida.",
      "Con los años cambian las formas de escribirlo y decirlo, pero el deseo de sentirse cerca permanece. Me alegra que nuestra historia también tenga un lugar en esa historia (la del amor)."
    ]
  },
  {
    id:"clima",
    category:"PRONÓSTICO DEL CORAZÓN",
    title:"El clima de un corazón enamorado",
    byline:"Psicólogo de un corazón enamorado: Alvaro Manuel Salazar Villayzan",
    image:"fotos/clima.jpg",
    alt:"Imagen del clima del amor",
    paragraphs:[
      "A veces el mundo parece tener su propio pronóstico: una canción, una tarde nublada o la luz que entra por la ventana pueden traer a la mente a alguien que queremos.",
      "Cuando estoy enamorado, cada detalle del entorno encuentra la forma de recordarme a ti. No es magia del clima; es que ya tienes un lugar muy especial en mis pensamientos.",
      "Para hoy anuncio cielos despejados en mi corazón, cien por ciento de cariño y una lluvia de besos cuando vuelva a verte. Te amo."
    ]
  }
];
const PASSCODE = "AA21";
let passcode = "";
let screen = "passcode";
const $ = id => document.getElementById(id), st = $("stage");
const bg = new Audio(); bg.loop = true; bg.volume = 0;
const GLOBAL_MUSIC = { f: "musica/Bruno Mars - Risk It All.mp3" };
document.title = `ARIVARO · una sorpresa para ${NOMBRE}`;
document.querySelector(".hud-badge").textContent = `💖 Para ${NOMBRE} · #${APODO} ✨`;

const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
const img = (src, n) => `<img class="pic" src="${src}" alt="${escapeHTML(n)}" loading="lazy">`;

function showImageFallbacks(){
  st.querySelectorAll(".pic").forEach(image => {
    image.addEventListener("error", () => {
      const fallback = document.createElement("div");
      fallback.className = "ph";
      fallback.textContent = `📷 ${image.alt}\nAgrega la imagen indicada en la carpeta fotos`;
      image.replaceWith(fallback);
    }, { once: true });
  });
}

function loadScript(src){
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => {
      script.remove();
      reject(new Error(`No se pudo cargar el recurso: ${src}`));
    };
    document.head.appendChild(script);
  });
}

function loadUniverse(){
  if(!universeLoadPromise){
    universeLoadPromise = (async () => {
      if(!window.THREE) await loadScript("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js");
      if(!window.THREE.OrbitControls) await loadScript("https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js");
      if(!window.startUniverse) await loadScript("js/galaxy.js");
      if(!window.THREE.OrbitControls || !window.startUniverse) throw new Error("Faltan dependencias para iniciar la galaxia.");
    })().catch(error => {
      universeLoadPromise = null;
      throw error;
    });
  }
  return universeLoadPromise;
}

async function openUniverse(){
  const request = ++universeRequest;
  $("uni").classList.add("on");
  if(universeStarted){
    window.resumeUniverse();
    return;
  }

  const container = $("uni-canvas");
  container.replaceChildren();
  const status = document.createElement("p");
  status.className = "universe-message";
  status.textContent = "Preparando nuestra galaxia…";
  container.appendChild(status);

  try{
    await loadUniverse();
    if(request !== universeRequest || !$("uni").classList.contains("on")) return;
    window.startUniverse();
    universeStarted = true;
  }catch(error){
    console.error("No se pudo iniciar la galaxia.", error);
    if(request !== universeRequest || !$("uni").classList.contains("on")) return;
    container.replaceChildren();
    const message = document.createElement("p");
    message.className = "universe-message";
    message.textContent = "No se pudo iniciar la galaxia. Revisa tu conexión y que tu navegador permita WebGL.";
    const retry = document.createElement("button");
    retry.className = "universe-retry";
    retry.textContent = "Intentar de nuevo";
    retry.onclick = openUniverse;
    container.append(message, retry);
  }
}

function music(m){
  if(!m || (cur && cur.f === m.f)) return;
  clearInterval(fade); cur = m;
  bg.src = m.f;
  bg.volume = 0;
  if(muted) return;
  bg.addEventListener("loadedmetadata", () => {
    if(cur !== m) return;
    if(m.start) bg.currentTime = m.start;
    bg.play().catch(()=>{});
  }, { once: true });
  fade = setInterval(() => {
    const target = muted ? 0 : VOL;
    bg.volume = Math.min(target, bg.volume + .02);
    if(bg.volume >= target) clearInterval(fade);
  }, 80);
}
bg.addEventListener("timeupdate", ()=>{
  if(cur?.f === GLOBAL_MUSIC.f) globalMusicTime = bg.currentTime;
  if(cur && cur.end && bg.currentTime >= cur.end) bg.currentTime = cur.start || 0;
});

function syncGlobalMusic(){
  if(muted || screen === "music" || screen === "love"){
    clearInterval(fade);
    if(cur?.f === GLOBAL_MUSIC.f && !bg.paused) globalMusicTime = bg.currentTime;
    bg.pause();
    return;
  }
  const source = new URL(GLOBAL_MUSIC.f, document.baseURI).href;
  const sourceLoaded = bg.currentSrc === source && bg.readyState >= 1;
  const sourceChanged = cur?.f !== GLOBAL_MUSIC.f;
  if(sourceChanged) cur = GLOBAL_MUSIC;
  if(!sourceLoaded && bg.src !== source) bg.src = source;
  if(sourceChanged && !sourceLoaded) bg.volume = 0;

  const start = () => {
    if(cur?.f !== GLOBAL_MUSIC.f || muted || screen === "music" || screen === "love") return;
    if(!sourceLoaded && globalMusicTime > 0){
      bg.currentTime = Math.min(globalMusicTime, bg.duration || globalMusicTime);
    }
    bg.play().catch(()=>{});
    clearInterval(fade);
    fade = setInterval(() => {
      bg.volume = Math.min(VOL, bg.volume + .02);
      if(bg.volume >= VOL) clearInterval(fade);
    }, 80);
  };
  if(bg.readyState >= 1) start();
  else bg.addEventListener("loadedmetadata", start, { once: true });
}

function formatAudioTime(seconds){
  if(!Number.isFinite(seconds)) return "--:--";
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

function setupSongPlayers(){
  st.querySelectorAll(".audio-player").forEach(player => {
    const audio = player.querySelector("audio");
    const toggle = player.querySelector(".audio-toggle");
    const progress = player.querySelector(".audio-progress");
    const time = player.querySelector(".audio-time");
    const status = player.querySelector(".audio-error");
    const title = player.dataset.title;

    const updateProgress = () => {
      progress.max = Number.isFinite(audio.duration) ? String(audio.duration) : "0";
      progress.value = String(audio.currentTime || 0);
      time.textContent = `${formatAudioTime(audio.currentTime)} / ${formatAudioTime(audio.duration)}`;
      progress.style.setProperty("--audio-progress", `${audio.duration ? audio.currentTime / audio.duration * 100 : 0}%`);
    };

    toggle.onclick = () => {
      if(!audio.paused){
        audio.pause();
        return;
      }
      if(audio.ended) audio.currentTime = 0;
      activeSongAudio = audio;
      const voice = st.querySelector(".cell audio[controls]");
      if(voice) voice.pause();
      st.querySelectorAll(".audio-player audio").forEach(otherAudio => {
        if(otherAudio !== audio) otherAudio.pause();
      });
      bg.pause();
      audio.play().catch(error => {
        if(activeSongAudio === audio){
          activeSongAudio = null;
          if(!muted && cur) bg.play().catch(()=>{});
        }
        status.hidden = false;
        status.textContent = "No se pudo reproducir este audio. Verifica que el archivo esté en la carpeta musica.";
        console.error(`No se pudo reproducir ${title}.`, error);
      });
    };

    progress.oninput = () => {
      if(Number.isFinite(audio.duration)) audio.currentTime = Number(progress.value);
    };
    audio.ontimeupdate = updateProgress;
    audio.onloadedmetadata = updateProgress;
    audio.onplay = () => {
      toggle.textContent = "⏸";
      toggle.setAttribute("aria-label", `Pausar ${title}`);
      status.hidden = true;
    };
    audio.onpause = () => {
      toggle.textContent = "▶";
      toggle.setAttribute("aria-label", `Reproducir ${title}`);
      if(activeSongAudio === audio){
        activeSongAudio = null;
        if(!muted && cur) bg.play().catch(()=>{});
      }
    };
    audio.onended = () => {
      updateProgress();
      toggle.textContent = "▶";
      toggle.setAttribute("aria-label", `Reproducir ${title}`);
      if(activeSongAudio === audio){
        activeSongAudio = null;
        if(!muted && cur) bg.play().catch(()=>{});
      }
    };
    audio.onerror = () => {
      if(activeSongAudio === audio){
        activeSongAudio = null;
        if(!muted && cur) bg.play().catch(()=>{});
      }
      status.hidden = false;
      status.textContent = "No se pudo cargar este audio. Verifica que el archivo esté en la carpeta musica.";
      console.error(`No se pudo cargar el audio ${title}: ${audio.currentSrc}`);
    };
    updateProgress();
  });
}

function stopSongPlayers(){
  const wasPlaying = activeSongAudio !== null;
  activeSongAudio = null;
  st.querySelectorAll(".audio-player audio").forEach(audio => audio.pause());
  if(screen === "music" || screen === "love"){
    if(!bg.paused) globalMusicTime = bg.currentTime;
    bg.pause();
  } else {
    syncGlobalMusic();
  }
}

function setWallpaper(path){
  const imageUrl = new URL(path, document.baseURI).href;
  document.body.style.setProperty("--wallpaper-image", `url("${imageUrl}")`);
}

function rememberSearchScroll(){
  if(screen !== "search") return;
  const searchScreen = st.querySelector(".search-screen");
  searchScrollTop = searchScreen && ["auto", "scroll"].includes(getComputedStyle(searchScreen).overflowY)
    ? searchScreen.scrollTop
    : st.scrollTop;
}

function restoreSearchScroll(){
  requestAnimationFrame(() => {
    const searchScreen = st.querySelector(".search-screen");
    if(!searchScreen) return;
    if(["auto", "scroll"].includes(getComputedStyle(searchScreen).overflowY)){
      searchScreen.scrollTop = searchScrollTop;
    } else {
      st.scrollTop = searchScrollTop;
    }
  });
}

function intro(){
  document.body.classList.remove("search-active");
  document.body.classList.remove("music-active");
  setWallpaper(FONDO_COMPARTIDO);
  $("nav").hidden = true;
  renderPasscode();
}

function renderPasscode(message = ""){
  screen = "passcode";
  document.body.classList.remove("search-active");
  document.body.classList.remove("music-active");
  st.onclick = null;
  st.onkeydown = null;
  $("nav").hidden = true;
  syncGlobalMusic();
  st.innerHTML = `<section class="passcode-screen" aria-labelledby="passcode-title">
    <div class="passcode-photo"><img src="fotos/ftlogin.png" alt="Un recuerdo especial de Ariana"></div>
    <div class="passcode-panel">
      <p class="eyebrow">Una sorpresa para ti</p>
      <h1 id="passcode-title">Enter a passcode</h1>
      <p class="passcode-subtitle">Solo quien conoce nuestra clave puede entrar 💌</p>
      <div class="passcode-dots" aria-label="${passcode.length} de 4 caracteres">
        ${Array.from({length:4}, (_, index) => `<span class="${index < passcode.length ? "filled" : ""}">${index < passcode.length ? "●" : ""}</span>`).join("")}
      </div>
      <p class="passcode-message" role="status">${escapeHTML(message || "Pista: dos letras y dos números")}</p>
      <div class="keypad" aria-label="Teclado de la clave">
        ${["1","2","3","4","5","6","7","8","9","⌫","0","A"].map(key => `<button type="button" data-key="${key}" aria-label="${key === "⌫" ? "Borrar" : key}">${key}</button>`).join("")}
      </div>
      <button type="button" class="unlock-button" id="unlock">Entrar <span aria-hidden="true">→</span></button>
    </div>
  </section>`;
  st.querySelectorAll("[data-key]").forEach(button => button.onclick = () => {
    const key = button.dataset.key;
    passcode = key === "⌫" ? passcode.slice(0, -1) : passcode.length < PASSCODE.length ? passcode + key : passcode;
    updatePasscodeDisplay();
  });
  $("unlock").onclick = event => {
    event.stopPropagation();
    if(passcode !== PASSCODE){
      passcode = "";
      updatePasscodeDisplay("Esa no es la clave. ¡Inténtalo otra vez! 💗");
      return;
    }
    renderBirthday();
  };
}

function updatePasscodeDisplay(message = ""){
  st.querySelector(".passcode-dots").setAttribute("aria-label", `${passcode.length} de 4 caracteres`);
  st.querySelectorAll(".passcode-dots span").forEach((dot, index) => {
    const filled = index < passcode.length;
    dot.classList.toggle("filled", filled);
    dot.textContent = filled ? "●" : "";
  });
  st.querySelector(".passcode-message").textContent = message || "Pista: dos letras y dos números";
}

function renderBirthday(){
  screen = "birthday";
  document.body.classList.remove("search-active");
  document.body.classList.remove("music-active");
  $("nav").hidden = true;
  setWallpaper(FONDO_INICIO);
  syncGlobalMusic();
  st.innerHTML = `<section class="birthday-screen" role="button" tabindex="0" aria-label="Toca para continuar">
    <div class="birthday-confetti" aria-hidden="true">✦　♡　✧　✿　♡　✦</div>
    <div class="birthday-card">
      <p class="eyebrow">Hoy celebramos a alguien increíble</p>
      <h1><span>Happy</span><span>Birthday</span></h1>
      <figure class="birthday-image">
        <img src="fotos/15.jpg" alt="Imagen Happy Birthday: un recuerdo de Ariana">
        <figcaption>Mi persona favorita ✨</figcaption>
      </figure>
      <p class="birthday-copy">Preparé algo especial para ti, ${escapeHTML(NOMBRE)} 💌</p>
      <span class="tap-hint">Toca en cualquier parte para continuar <b aria-hidden="true">↓</b></span>
    </div>
  </section>`;
  const continueToSearch = () => renderSearch();
  st.onclick = continueToSearch;
  st.onkeydown = event => {
    if(event.key === "Enter" || event.key === " "){
      event.preventDefault();
      continueToSearch();
    }
  };
}

function renderSearch(){
  clearInterval(sentimentHeartsTimer);
  sentimentHeartsTimer = null;
  stopTimePageTimers();
  screen = "search";
  document.body.classList.add("search-active");
  document.body.classList.remove("music-active");
  st.onclick = null;
  st.onkeydown = null;
  stopSongPlayers();
  $("nav").hidden = true;
  setWallpaper(FONDO_NAVEGADOR);
  syncGlobalMusic();
  st.innerHTML = `<section class="search-screen">
    <nav class="search-topbar" aria-label="Accesos rápidos">
      <span class="search-top-link">Gmail</span>
      <span class="search-top-link">Imágenes</span>
      <button type="button" class="apps-trigger" aria-label="Abrir aplicaciones" aria-expanded="false">
        <span class="apps-grid-icon" aria-hidden="true">${"<i></i>".repeat(9)}</span>
      </button>
      <button type="button" class="profile-trigger" aria-label="Cuenta de Ariana" aria-expanded="false">${escapeHTML(NOMBRE.charAt(0).toUpperCase())}</button>
      <div class="apps-menu" aria-label="Aplicaciones ARIVARO" hidden>
        <button type="button" class="launcher-app" data-query="carta"><span>✉</span><small>Gmail</small></button>
        <button type="button" class="launcher-app" data-query="love"><span>▧</span><small>Imágenes</small></button>
        <button type="button" class="launcher-app" data-query="musica"><span>♫</span><small>Música</small></button>
        <button type="button" class="launcher-app" data-query="universo"><span>✦</span><small>Universo</small></button>
        <button type="button" class="launcher-app" data-query="sentimiento"><span>♡</span><small>Sentimiento</small></button>
        <button type="button" class="launcher-app" data-query="tiempo"><span>⌛</span><small>Nuestro Tiempo</small></button>
        <button type="button" class="launcher-app" data-query="distancia"><span>↝</span><small>Distancia</small></button>
        <button type="button" class="launcher-app" data-query="razones"><span>♥</span><small>Razones</small></button>
        <button type="button" class="launcher-app" data-weather><span>☀</span><small>Clima</small></button>
      </div>
      <div class="profile-popover" hidden>
        <span class="profile-avatar-large">${escapeHTML(NOMBRE.charAt(0).toUpperCase())}</span>
        <strong>Hola, ${escapeHTML(NOMBRE)}</strong>
        <small>Este es tu rincón ARIVARO ♡</small>
      </div>
    </nav>
    <h1 class="brand" aria-label="ARIVARO"><span>A</span><span>R</span><span>I</span><span>V</span><span>A</span><span>R</span><span>O</span></h1>
    <form class="search-form" role="search">
      <span class="search-icon" aria-hidden="true">⌕</span>
      <input id="memory-search" type="search" placeholder="Buscar un recuerdo..." aria-label="Buscar un recuerdo" autocomplete="off">
      <button type="submit" aria-label="Buscar">⌕</button>
    </form>
    <p id="search-message" class="search-message" role="status" hidden></p>
    <section class="discover-section news-section" aria-labelledby="news-title">
      <div class="discover-heading">
        <div>
          <p class="search-kicker">NOTICIAS ARIVARO</p>
          <h2 id="news-title">Historias para sentir</h2>
        </div>
        <span>Toca una noticia para leerla ♡</span>
      </div>
      <div class="widget-grid news-grid">
        <button type="button" class="memory-widget news-card" data-news-id="amor">
          <img src="fotos/momentos.jpg" alt="Ilustración de un recuerdo con ojos de corazón">
          <span class="widget-copy"><small>CIENCIA Y SENTIMIENTOS</small><strong>El amor y sus sentimientos</strong><span>Una mirada científica y una explicación muy personal. ♡</span></span>
        </button>
        <button type="button" class="memory-widget news-card" data-news-id="carta">
          <img src="fotos/carta.jpg" alt="Sobre de una carta sellado con un corazón">
          <span class="widget-copy"><small>PALABRAS QUE VIAJAN</small><strong>Una carta, una muestra de cariño</strong><span>Unas palabras sinceras pueden acercar dos lugares. ✉</span></span>
        </button>
        <button type="button" class="memory-widget news-card" data-news-id="canciones">
          <img src="fotos/canciones.jpg" alt="Ilustración de un gatito escuchando música">
          <span class="widget-copy"><small>NUESTRA BANDA SONORA</small><strong>Canciones que cuentan nuestra historia</strong><span>Hay melodías que siempre me llevan a ti. ♫</span></span>
        </button>
        <button type="button" class="memory-widget news-card" data-news-id="universo">
          <img src="fotos/universo.jpg" alt="Dos manos que se encuentran bajo las estrellas">
          <span class="widget-copy"><small>UNA MIRADA AL UNIVERSO</small><strong>Dos personas, un universo</strong><span>A veces alguien puede convertirse en todo tu mundo. ✦</span></span>
        </button>
        <button type="button" class="memory-widget news-card" data-news-id="historia-del-amor">
          <img src="fotos/sentimiento.jpg" alt="Estampilla antigua con un corazón rojo">
          <span class="widget-copy"><small>HISTORIAS QUE ATRAVIESAN EL TIEMPO</small><strong>El amor, un impulso de siempre</strong><span>Un sentimiento que ha inspirado a las personas desde hace siglos. 💗</span></span>
        </button>
        <button type="button" class="memory-widget news-card" data-news-id="clima">
          <img src="fotos/clima.jpg" alt="Ilustración romántica con el tema del clima">
          <span class="widget-copy"><small>PRONÓSTICO DEL CORAZÓN</small><strong>El clima de un corazón enamorado</strong><span>Cada detalle del mundo me hace pensar en ti. ☀</span></span>
        </button>
      </div>
    </section>
    <section class="discover-section shortcut-section" aria-labelledby="shortcut-title">
      <div class="discover-heading">
        <div>
          <p class="search-kicker">ACCESOS ARIVARO</p>
          <h2 id="shortcut-title">Explora nuestros espacios</h2>
        </div>
        <span>Un rinconcito para cada historia ♡</span>
      </div>
      <div class="widget-grid">
        <button type="button" class="memory-widget feature-widget" data-query="tiempo">
          <span class="feature-widget-icon time-widget-icon" aria-hidden="true">⌛</span>
          <span class="widget-copy"><small>TIEMPO JUNTOS</small><strong>Nuestro Tiempo</strong><span>Un contador para cada segundo de nuestra historia. ♡</span></span>
        </button>
        <button type="button" class="memory-widget feature-widget" data-query="distancia">
          <span class="feature-widget-icon distance-widget-icon" aria-hidden="true">↝</span>
          <span class="widget-copy"><small>SIEMPRE CERCA</small><strong>Distancia</strong><span>Dos lugares, un mismo corazón y un camino por recorrer. ♡</span></span>
        </button>
        <button type="button" class="memory-widget feature-widget" data-query="razones">
          <span class="feature-widget-icon reasons-widget-icon" aria-hidden="true">♥</span>
          <span class="widget-copy"><small>LO QUE ME ENCANTA DE TI</small><strong>Razones</strong><span>Descubre algunas de las muchas razones por las que te amo. ♡</span></span>
        </button>
      </div>
    </section>
    <dialog class="news-dialog" aria-labelledby="news-dialog-title">
      <button type="button" class="news-dialog-close" aria-label="Cerrar noticia">×</button>
      <div class="news-dialog-layout">
        <img class="news-dialog-image" alt="">
        <article class="news-dialog-copy">
          <p class="news-dialog-category"></p>
          <h2 id="news-dialog-title"></h2>
          <p class="news-dialog-byline"></p>
          <time class="news-dialog-date"></time>
          <div class="news-dialog-body"></div>
        </article>
      </div>
    </dialog>
    <p class="search-footnote">Hecho con cariño por Alvaro · para ${escapeHTML(NOMBRE)}</p>
  </section>`;
  restoreSearchScroll();
  st.querySelector(".search-form").onsubmit = event => {
    event.preventDefault();
    searchMemory($("memory-search").value);
  };
  st.querySelectorAll("[data-query]").forEach(button => button.onclick = () => searchMemory(button.dataset.query));
  st.querySelectorAll("[data-weather]").forEach(button => button.onclick = renderWeather);
  const newsDialog = st.querySelector(".news-dialog");
  newsDialog.querySelector(".news-dialog-close").onclick = () => newsDialog.close();
  newsDialog.onkeydown = event => {
    if(event.key === "Escape"){
      event.preventDefault();
      newsDialog.close();
    }
  };
  newsDialog.onclick = event => {
    if(event.target === newsDialog) newsDialog.close();
  };
  st.querySelectorAll("[data-news-id]").forEach(button => button.onclick = () => {
    const story = NEWS_STORIES.find(item => item.id === button.dataset.newsId);
    if(!story) throw new Error(`No existe la noticia solicitada: ${button.dataset.newsId}`);
    newsDialog.querySelector(".news-dialog-image").src = story.image;
    newsDialog.querySelector(".news-dialog-image").alt = story.alt;
    newsDialog.querySelector(".news-dialog-category").textContent = story.category;
    newsDialog.querySelector(".news-dialog-copy h2").textContent = story.title;
    newsDialog.querySelector(".news-dialog-byline").textContent = story.byline;
    const storyDate = new Date();
    const time = newsDialog.querySelector(".news-dialog-date");
    time.dateTime = storyDate.toISOString();
    time.textContent = new Intl.DateTimeFormat("es-PE", { day:"numeric", month:"long", year:"numeric" }).format(storyDate);
    const body = newsDialog.querySelector(".news-dialog-body");
    body.replaceChildren(...story.paragraphs.map(paragraph => {
      const element = document.createElement("p");
      element.textContent = paragraph;
      return element;
    }));
    newsDialog.showModal();
  });
  const topbar = st.querySelector(".search-topbar");
  const appsTrigger = st.querySelector(".apps-trigger");
  const appsMenu = st.querySelector(".apps-menu");
  const profileTrigger = st.querySelector(".profile-trigger");
  const profilePopover = st.querySelector(".profile-popover");
  appsTrigger.onclick = () => {
    const open = appsMenu.hidden;
    appsMenu.hidden = !open;
    profilePopover.hidden = true;
    appsTrigger.setAttribute("aria-expanded", String(open));
    profileTrigger.setAttribute("aria-expanded", "false");
  };
  profileTrigger.onclick = () => {
    const open = profilePopover.hidden;
    profilePopover.hidden = !open;
    appsMenu.hidden = true;
    profileTrigger.setAttribute("aria-expanded", String(open));
    appsTrigger.setAttribute("aria-expanded", "false");
  };
  st.onclick = event => {
    if(topbar.contains(event.target)) return;
    appsMenu.hidden = true;
    profilePopover.hidden = true;
    appsTrigger.setAttribute("aria-expanded", "false");
    profileTrigger.setAttribute("aria-expanded", "false");
  };
}

function renderWeather(){
  rememberSearchScroll();
  screen = "weather";
  document.body.classList.remove("search-active");
  document.body.classList.remove("music-active");
  st.onclick = null;
  st.onkeydown = null;
  $("nav").hidden = true;
  setWallpaper(FONDO_NAVEGADOR);
  syncGlobalMusic();
  st.innerHTML = `<section class="weather-screen" aria-labelledby="weather-title">
    <button type="button" class="weather-back">← Volver a explorar</button>
    <div class="weather-page-heading">
      <p class="search-kicker">PRONÓSTICO ESPECIAL</p>
      <h1 id="weather-title">El clima de hoy</h1>
      <p>En el lugar donde estés tú, ${escapeHTML(NOMBRE)} ♡</p>
    </div>
    <div class="weather-main-card">
      <div class="weather-current">
        <span class="weather-sun" aria-hidden="true">🌤️</span>
        <div><p>Un día bonito para quererte</p><strong>24°</strong><span>Sensación térmica: abrazo apretado</span></div>
      </div>
      <div class="weather-love-forecast">
        <span class="weather-rain-icon" aria-hidden="true">💗</span>
        <div><small>PROBABILIDAD DE PRECIPITACIÓN</small><strong>99%</strong><span>Lluvia ligera de besos durante todo el día</span></div>
      </div>
    </div>
    <div class="weather-details">
      <article class="weather-detail"><span aria-hidden="true">💨</span><small>VIENTO</small><strong>Suave brisa</strong><p>Con ganas de llevarte un abrazo</p></article>
      <article class="weather-detail"><span aria-hidden="true">☁️</span><small>NUBOSIDAD</small><strong>Poquita</strong><p>Tu sonrisa despeja el cielo</p></article>
      <article class="weather-detail"><span aria-hidden="true">💞</span><small>ÍNDICE DE CARIÑO</small><strong>Muy alto</strong><p>Sin posibilidad de que disminuya</p></article>
    </div>
    <p class="weather-note">Aviso del pronóstico: podrías recibir muchos abrazos inesperados. ✨</p>
  </section>`;
  st.querySelector(".weather-back").onclick = renderSearch;
}

function renderSentiment(){
  clearInterval(sentimentHeartsTimer);
  sentimentHeartsTimer = null;
  screen = "sentiment";
  document.body.classList.remove("search-active");
  document.body.classList.remove("music-active");
  st.onclick = null;
  st.onkeydown = null;
  stopSongPlayers();
  $("nav").hidden = true;
  setWallpaper(FONDO_COMPARTIDO);
  syncGlobalMusic();

  const loveLanguages = "Te amo • I love you • Je t'aime • Ti amo • Eu te amo • Ich liebe dich • 愛してる (Aishiteru) • 사랑해 (Saranghae) • 我爱你 (Wǒ ài nǐ) • أحبك (Uḥibbuk) • Я тебя люблю (Ya tebya lyublyu) • Ik hou van jou • Jag älskar dig • Jeg elsker deg • Jeg elsker dig • Rakastan sinua • Kocham cię • Miluji tě • Ľúbim ťa • Szeretlek • Te iubesc • Обичам те (Obicham te) • Volim te • Σ' αγαπώ (S'agapo) • Seni seviyorum • אני אוהב אותך (Ani ohev otach) • دوستت دارم (Dooset daram) • मैं तुमसे प्यार करता हूँ (Main tumse pyar karta hoon) • আমি তোমায় ভালোবাসি (Ami tomay bhalobashi) • ฉันรักคุณ (Chan rak khun) • Anh yêu em • Aku cinta kamu • Mahal kita • Aloha wau iā ʻoe • Nakupenda • Ek het jou lief • T'estimo • Maite zaitut • Quérote • Te quiero • Munayki";
  st.innerHTML = `<section class="sentiment-screen">
    <button type="button" class="sentiment-back">← Volver a buscar</button>
    <div class="sentiment-effects" aria-hidden="true"></div>
    <button type="button" class="sentiment-love-button" aria-label="Soltar una lluvia de corazones">💖</button>
    <div class="sentiment-intro"><h1>YO</h1></div>
    <div class="sentiment-marquee" role="img" aria-label="Te amo en varios idiomas"></div>
  </section>`;
  st.querySelector(".sentiment-back").onclick = renderSearch;
  const effects = st.querySelector(".sentiment-effects");
  const sentimentScreen = st.querySelector(".sentiment-screen");
  const marquee = st.querySelector(".sentiment-marquee");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  for(let rowIndex = 0; rowIndex < 11; rowIndex++){
    const row = document.createElement("div");
    const track = document.createElement("div");
    row.className = "sentiment-marquee-row";
    row.setAttribute("aria-hidden", "true");
    row.style.setProperty("--marquee-duration", `${21 + (rowIndex * 7) % 18}s`);
    row.style.setProperty("--marquee-delay", `${-rowIndex * 1.3}s`);
    track.className = "sentiment-marquee-track";
    for(let copy = 0; copy < 2; copy++){
      const text = document.createElement("span");
      text.textContent = loveLanguages;
      track.appendChild(text);
    }
    row.appendChild(track);
    marquee.appendChild(row);
  }
  const heartEmojis = ["💗", "💖", "💕", "❤️", "💘", "✨"];
  const spawnHeart = (left, top) => {
    if(effects.childElementCount >= 32) effects.firstElementChild.remove();
    const heart = document.createElement("span");
    const duration = 2600 + Math.random() * 2200;
    heart.className = "sentiment-particle";
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.setProperty("--heart-left", `${left}%`);
    heart.style.setProperty("--heart-top", `${top}%`);
    heart.style.setProperty("--heart-drift", `${Math.round(Math.random() * 100 - 50)}px`);
    heart.style.setProperty("--heart-duration", `${duration}ms`);
    effects.appendChild(heart);
    window.setTimeout(() => heart.remove(), duration + 100);
  };
  const startMarquee = () => {
    sentimentScreen.classList.add("is-marquee");
    if(!reducedMotion){
      sentimentHeartsTimer = window.setInterval(() => spawnHeart(Math.random() * 96 + 2, 102), 650);
    }
  };
  if(reducedMotion){
    startMarquee();
  } else {
    st.querySelector(".sentiment-intro").addEventListener("animationend", event => {
      if(event.animationName === "sentiment-zoom") startMarquee();
    }, { once: true });
  }
  st.querySelector(".sentiment-love-button").onclick = event => {
    const bounds = effects.getBoundingClientRect();
    const buttonBounds = event.currentTarget.getBoundingClientRect();
    const left = ((buttonBounds.left + buttonBounds.width / 2 - bounds.left) / bounds.width) * 100;
    const top = ((buttonBounds.top + buttonBounds.height / 2 - bounds.top) / bounds.height) * 100;
    for(let i = 0; i < 10; i++){
      spawnHeart(left + Math.random() * 18 - 9, top + Math.random() * 10 - 5);
    }
  };
}

function searchMemory(query){
  const term = query.trim().toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if(term === "love" || term === "amor"){
    show(0);
  } else if(term === "carta"){
    renderLetter();
  } else if(term === "musica" || term === "canciones"){
    renderMusic();
  } else if(term === "universo" || term === "galaxia"){
    openUniverse();
  } else if(term === "sentimiento" || term === "sentimientos"){
    renderSentiment();
  } else if(term === "tiempo" || term === "nuestro tiempo"){
    renderOurTime();
  } else if(term === "distancia"){
    renderDistance();
  } else if(term === "razones"){
    renderReasons();
  } else if(term === "clima" || term === "climas" || term === "weather"){
    renderWeather();
  } else {
    const message = $("search-message");
    message.hidden = false;
    message.textContent = query.trim() ? "Prueba con love, carta, música, universo, sentimiento, nuestro tiempo, distancia, razones o clima 💫" : "Escribe algo para empezar 💌";
  }
}

function stopTimePageTimers(){
  clearInterval(relationshipTimer);
  clearInterval(phraseTimer);
  clearTimeout(phraseChangeTimeout);
  relationshipTimer = null;
  phraseTimer = null;
  phraseChangeTimeout = null;
}

function elapsedTimeSince(start, now){
  if(now < start) return { months:0, days:0, hours:0, minutes:0, seconds:0 };
  let months = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
  const monthAnchor = count => new Date(start.getFullYear(), start.getMonth() + count, start.getDate(), start.getHours(), start.getMinutes(), start.getSeconds());
  if(monthAnchor(months) > now) months--;
  const remaining = now.getTime() - monthAnchor(months).getTime();
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor(remaining / 3600000) % 24;
  const minutes = Math.floor(remaining / 60000) % 60;
  const seconds = Math.floor(remaining / 1000) % 60;
  return { months, days, hours, minutes, seconds };
}

function renderOurTime(){
  stopTimePageTimers();
  screen = "our-time";
  document.body.classList.remove("search-active", "music-active");
  st.onclick = null;
  st.onkeydown = null;
  stopSongPlayers();
  $("nav").hidden = true;
  setWallpaper(FONDO_NAVEGADOR);
  syncGlobalMusic();
  st.innerHTML = `<section class="time-page" aria-labelledby="time-title">
    <button type="button" class="feature-back">← Volver a explorar</button>
    <header class="feature-heading">
      <p class="feature-kicker">ARIVARO · CADA SEGUNDO CUENTA</p>
      <h1 id="time-title">Nuestro Tiempo</h1>
    </header>
    <div class="time-panels">
      <article class="time-card elapsed-card">
        <p class="time-card-kicker">DESDE EL 21 DE OCTUBRE DE 2026</p>
        <h2>Estoy vivo desde el 21 de octubre</h2>
        <div class="time-units elapsed-units" aria-live="off">
          <div class="time-unit"><strong id="elapsed-months">0</strong><span>meses</span></div>
          <div class="time-unit"><strong id="elapsed-days">0</strong><span>días</span></div>
          <div class="time-unit"><strong id="elapsed-hours">00</strong><span>horas</span></div>
          <div class="time-unit"><strong id="elapsed-minutes">00</strong><span>minutos</span></div>
          <div class="time-unit"><strong id="elapsed-seconds">00</strong><span>segundos</span></div>
        </div>
        <p class="time-subtitle">Antes de ti solo existía; contigo empecé a vivir</p>
      </article>
      <article class="time-card birthday-count-card">
        <p class="time-card-kicker">CUENTA REGRESIVA · 20 DE DICIEMBRE DE 2026</p>
        <h2>Falta poquito para celebrar</h2>
        <div class="time-units birthday-units" id="birthday-countdown" aria-live="off">
          <div class="time-unit"><strong id="birthday-days">0</strong><span>días</span></div>
          <div class="time-unit"><strong id="birthday-hours">00</strong><span>horas</span></div>
          <div class="time-unit"><strong id="birthday-minutes">00</strong><span>minutos</span></div>
        </div>
        <p class="birthday-celebration" id="birthday-celebration" hidden>✨ ¡Feliz cumpleaños #18, mi amor! ✨</p>
      </article>
    </div>
    <article class="time-phrase-card" aria-live="polite">
      <span class="time-phrase-mark" aria-hidden="true">“</span>
      <p id="time-phrase"></p>
      <span class="time-phrase-caption">I LOVE YOU BABY♡</span>
    </article>
  </section>`;

  const elapsedStart = new Date(2026, 9, 21);
  const birthday = new Date(2026, 11, 20);
  const updateClocks = () => {
    const now = new Date();
    const elapsed = elapsedTimeSince(elapsedStart, now);
    $("elapsed-months").textContent = elapsed.months;
    $("elapsed-days").textContent = elapsed.days;
    $("elapsed-hours").textContent = String(elapsed.hours).padStart(2, "0");
    $("elapsed-minutes").textContent = String(elapsed.minutes).padStart(2, "0");
    $("elapsed-seconds").textContent = String(elapsed.seconds).padStart(2, "0");

    const remaining = birthday.getTime() - now.getTime();
    const countdown = $("birthday-countdown");
    const celebration = $("birthday-celebration");
    countdown.hidden = remaining <= 0;
    celebration.hidden = remaining > 0;
    if(remaining > 0){
      $("birthday-days").textContent = Math.floor(remaining / 86400000);
      $("birthday-hours").textContent = String(Math.floor(remaining / 3600000) % 24).padStart(2, "0");
      $("birthday-minutes").textContent = String(Math.floor(remaining / 60000) % 60).padStart(2, "0");
    }
  };
  updateClocks();
  relationshipTimer = window.setInterval(updateClocks, 1000);

  const phrase = $("time-phrase");
  let phraseIndex = 0;
  phrase.textContent = TIME_PHRASES[phraseIndex];
  phraseTimer = window.setInterval(() => {
    phrase.classList.add("is-changing");
    phraseChangeTimeout = window.setTimeout(() => {
      phraseIndex = (phraseIndex + 1) % TIME_PHRASES.length;
      phrase.textContent = TIME_PHRASES[phraseIndex];
      phrase.classList.remove("is-changing");
      phraseChangeTimeout = null;
    }, 350);
  }, 6500);
  st.querySelector(".feature-back").onclick = renderSearch;
}

function renderDistance(){
  stopTimePageTimers();
  rememberSearchScroll();
  screen = "distance";
  document.body.classList.remove("search-active", "music-active");
  st.onclick = null;
  st.onkeydown = null;
  stopSongPlayers();
  $("nav").hidden = true;
  setWallpaper(FONDO_NAVEGADOR);
  syncGlobalMusic();
  st.innerHTML = `<section class="distance-page" aria-labelledby="distance-title">
    <button type="button" class="feature-back">← Volver a explorar</button>
    <header class="feature-heading">
      <p class="feature-kicker">DOS LUGARES · UN MISMO CORAZÓN</p>
      <h1 id="distance-title">Distancia</h1>
    </header>
    <div class="distance-map-card">
      <div id="distance-map" class="distance-map" role="region" aria-label="Mapa interactivo con la ruta de Lima a Villa Rica"></div>
    </div>
    <p class="distance-route-status" aria-live="polite">Calculando la ruta por carretera…</p>
    <div class="distance-details">
      <article class="distance-stat"><span aria-hidden="true">✦</span><strong>Aprox. 375 km</strong><small>de distancia</small></article>
      <article class="distance-stat"><span aria-hidden="true">⌁</span><strong>A unas 8 horas</strong><small>de viaje</small></article>
      <p class="distance-message">Nos separan kilómetros y horas de viaje, pero pese a eso te siento cerca mio, en las noches te siento a mi lado, te siento en mi pecho, teamo.</p>
    </div>
    <p class="distance-reunion-message" aria-live="polite" hidden>Nos separan aprox. 375 km, pero pronto estaremos a metros, centímetros, milímetros... ¡hasta nos haremos uno muchas veces! 💖</p>
    <button type="button" class="distance-close-button" aria-pressed="false" disabled>Calculando la ruta…</button>
  </section>`;
  const featureBack = st.querySelector(".feature-back");
  const mapElement = st.querySelector("#distance-map");
  const routeStatus = st.querySelector(".distance-route-status");
  const reunionMessage = st.querySelector(".distance-reunion-message");
  const closeDistance = st.querySelector(".distance-close-button");
  const routeController = new AbortController();
  let disposeMap = () => routeController.abort();
  let routeUnavailable = false;
  const places = [
    {name:"Lima, Perú",lat:-12.0464,lon:-77.0428,kind:"home"},
    {name:"La Oroya",lat:-11.521,lon:-75.905},
    {name:"Tarma",lat:-11.419,lon:-75.689},
    {name:"La Merced",lat:-11.056,lon:-75.330},
    {name:"Villa Rica, Pasco",lat:-10.739,lon:-75.272,kind:"destination"}
  ];

  featureBack.onclick = () => {
    disposeMap();
    window.removeEventListener("pagehide", disposeMap);
    renderSearch();
  };

  if(typeof L === "undefined"){
    mapElement.textContent = "No se pudo cargar el mapa. Revisa tu conexión a internet.";
    routeStatus.textContent = "El mapa no está disponible en este momento.";
    closeDistance.textContent = "Mapa no disponible";
    return;
  }

  const map = L.map(mapElement, {scrollWheelZoom:false});
  let animationFrame = 0;
  disposeMap = () => {
    routeController.abort();
    if(animationFrame) cancelAnimationFrame(animationFrame);
    map.remove();
  };
  window.addEventListener("pagehide", disposeMap, {once:true});
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom:19,
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  const locationIcon = (label, kind) => L.divIcon({
    className:"distance-location-marker",
    html:`<span class="distance-pin distance-pin-${kind}"><span class="distance-pin-dot" aria-hidden="true"></span><span>${label}</span></span>`,
    iconSize:[0,0],
    iconAnchor:[0,0]
  });
  L.marker([places[0].lat,places[0].lon], {icon:locationIcon(places[0].name,"home")}).addTo(map);
  const destination = places[places.length - 1];
  L.marker([destination.lat,destination.lon], {icon:locationIcon(destination.name,"destination")}).addTo(map);

  let routeCoordinates = null;
  let isTraveling = false;

  const loadRoute = async () => {
    closeDistance.disabled = true;
    closeDistance.textContent = "Calculando la ruta…";
    routeStatus.textContent = "Trazando el camino por carretera hacia Villa Rica…";
    const coordinates = places.map(place => `${place.lon},${place.lat}`).join(";");
    const routeUrl = `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson&steps=false`;

    try {
      const response = await fetch(routeUrl, {signal:routeController.signal});
      if(!response.ok) throw new Error(`El servicio de rutas respondió ${response.status}.`);
      const result = await response.json();
      const route = result.routes && result.routes[0];
      const geometry = route && route.geometry && route.geometry.coordinates;
      if(result.code !== "Ok" || !Array.isArray(geometry) || geometry.length < 2){
        throw new Error("El servicio no encontró una ruta por carretera.");
      }

      routeCoordinates = geometry.map(([lon,lat]) => [lat,lon]);
      if(routeCoordinates.some(([lat,lon]) => !Number.isFinite(lat) || !Number.isFinite(lon))){
        throw new Error("La ruta recibida contiene coordenadas inválidas.");
      }

      L.polyline(routeCoordinates, {color:"#7d315e",weight:10,opacity:.35,lineCap:"round",className:"distance-route-glow"}).addTo(map);
      L.polyline(routeCoordinates, {color:"#e84f94",weight:4,opacity:.95,lineCap:"round",className:"distance-route-line"}).addTo(map);
      places.slice(1,-1).forEach(place => {
        L.circleMarker([place.lat,place.lon], {
          radius:4,
          color:"#fff",
          weight:2,
          fillColor:"#d7478b",
          fillOpacity:1
        }).addTo(map).bindTooltip(place.name, {
          permanent:true,
          direction:"top",
          offset:[0,-7],
          className:"distance-route-label"
        });
      });
      map.fitBounds(L.latLngBounds(routeCoordinates), {
        paddingTopLeft:[100,55],
        paddingBottomRight:[100,55],
        maxZoom:8
      });
      routeUnavailable = false;
      routeStatus.textContent = "Este es tu camino...";
      closeDistance.disabled = false;
      closeDistance.textContent = "Que Lima venga a Villa Rica 💖";
    } catch(error) {
      if(error.name === "AbortError") return;
      routeUnavailable = true;
      console.error("No se pudo cargar la ruta de Lima a Villa Rica.", error);
      routeStatus.textContent = "No se pudo cargar la ruta. Revisa tu conexión e inténtalo de nuevo.";
      closeDistance.disabled = false;
      closeDistance.textContent = "Reintentar ruta";
    }
  };

  const finishJourney = traveler => {
    traveler.setLatLng(routeCoordinates[routeCoordinates.length - 1]);
    routeStatus.textContent = "Hacia mí 💖";
    reunionMessage.hidden = false;
    closeDistance.setAttribute("aria-pressed", "true");
    closeDistance.textContent = "Juntos, en el mismo lugar 💖";
    closeDistance.disabled = true;
    isTraveling = false;
  };

  const startJourney = () => {
    if(isTraveling || !routeCoordinates) return;
    if(routeUnavailable){
      loadRoute();
      return;
    }

    isTraveling = true;
    closeDistance.disabled = true;
    closeDistance.textContent = "En camino…";
    const travelerIcon = L.divIcon({
      className:"distance-traveler-marker",
      html:'<span class="distance-traveler" aria-label="Viajando hacia Villa Rica">♥</span>',
      iconSize:[34,34],
      iconAnchor:[17,17]
    });
    const traveler = L.marker(routeCoordinates[0], {icon:travelerIcon,zIndexOffset:1000}).addTo(map);

    if(matchMedia("(prefers-reduced-motion: reduce)").matches){
      finishJourney(traveler);
      return;
    }

    const segmentLengths = [];
    let totalLength = 0;
    for(let index = 0; index < routeCoordinates.length - 1; index++){
      const segmentLength = L.latLng(routeCoordinates[index]).distanceTo(L.latLng(routeCoordinates[index + 1]));
      segmentLengths.push(segmentLength);
      totalLength += segmentLength;
    }
    const startTime = performance.now();
    const duration = 7000;
    const animate = now => {
      const progress = Math.min((now - startTime) / duration, 1);
      let remaining = totalLength * progress;
      let segment = 0;
      while(segment < segmentLengths.length - 1 && remaining > segmentLengths[segment]){
        remaining -= segmentLengths[segment];
        segment++;
      }
      const segmentLength = segmentLengths[segment];
      const ratio = segmentLength ? remaining / segmentLength : 1;
      const start = routeCoordinates[segment];
      const end = routeCoordinates[segment + 1];
      traveler.setLatLng([
        start[0] + (end[0] - start[0]) * ratio,
        start[1] + (end[1] - start[1]) * ratio
      ]);
      if(progress < 1){
        animationFrame = requestAnimationFrame(animate);
      } else {
        finishJourney(traveler);
      }
    };
    animationFrame = requestAnimationFrame(animate);
  };

  closeDistance.onclick = startJourney;
  map.setView([-11.3,-76.3],6);
  map.whenReady(() => map.invalidateSize());
  loadRoute();
}

function renderReasons(){
  stopTimePageTimers();
  rememberSearchScroll();
  screen = "reasons";
  document.body.classList.remove("search-active", "music-active");
  st.onclick = null;
  st.onkeydown = null;
  stopSongPlayers();
  $("nav").hidden = true;
  setWallpaper(FONDO_NAVEGADOR);
  syncGlobalMusic();
  st.innerHTML = `<section class="reasons-page" aria-labelledby="reasons-title">
    <button type="button" class="feature-back">← Volver a explorar</button>
    <header class="feature-heading reasons-heading">
      <p class="feature-kicker">PEQUEÑAS COSAS QUE ME HACEN ELEGIRTE</p>
      <h1 id="reasons-title">Razones</h1>
      <p>Tira de cada listón para descubrir una ♡</p>
    </header>
    <div class="reasons-ribbons" aria-label="Listones con razones">
      <div class="heart-particle-field" aria-hidden="true"></div>
      <p class="heart-message">En resumen: eres todo para mí</p>
    </div>
  </section>`;
  st.querySelector(".feature-back").onclick = renderSearch;

  const reasons = [
    "Porque haces que con mucha facilidad un dia malo se convierta en uno bueno.",
    "Porque incluso a la distancia, tus mensajes me hacen sentirte cerca.",
    "Porque tu risa y tus ocurrencias siempre consiguen alegrarme.",
    "Porque contigo puedo imaginar un futuro, QUIERO tener ese futuro contigo, juntos y poder hacer feliz, siempre.",
    "Porque me enloqueces con esos ojitos hermosos de color cafe tu sonrisa, tus labios, tu carita, tu cabellito, ajajjaja basicamente todo, todo de ti me parece perfecto, eres perfecta para mí.",
    "Porque unicamnte contigo es q me siento asi, contigo no temo de esconder como soy realmente, contigo me siento comodo, feliz,con ganas de hablarte durante horas y horas, teamo."
  ];
  const ribbonPositions = [24,34.5,45,55.5,66,77.5];
  const heartShape = [
    {x:"calc(50% - min(18vw, 82px))", y:"-102px", width:"min(24vw, 128px)", rotation:"24deg"},
    {x:"calc(50% + min(18vw, 82px))", y:"-102px", width:"min(24vw, 128px)", rotation:"-24deg"},
    {x:"50%", y:"-65px", width:"min(48vw, 260px)", rotation:"0deg"},
    {x:"50%", y:"-28px", width:"min(70vw, 380px)", rotation:"0deg"},
    {x:"50%", y:"8px", width:"min(63vw, 340px)", rotation:"0deg"},
    {x:"50%", y:"44px", width:"min(48vw, 260px)", rotation:"0deg"},
    {x:"50%", y:"80px", width:"min(34vw, 180px)", rotation:"0deg"}
  ];
  const ribbonContainer = st.querySelector(".reasons-ribbons");
  const particleField = st.querySelector(".heart-particle-field");
  const sparkleRows = [
    {y:.15, ranges:[[.27,.43,3],[.57,.73,3]]},
    {y:.29, ranges:[[.16,.84,7]]},
    {y:.43, ranges:[[.08,.92,8]]},
    {y:.57, ranges:[[.12,.88,8]]},
    {y:.71, ranges:[[.23,.77,6]]},
    {y:.84, ranges:[[.38,.62,4]]}
  ];
  let sparkleIndex = 0;
  sparkleRows.forEach(row => row.ranges.forEach(([start, end, count]) => {
    for(let index = 0; index < count; index++){
      const progress = count === 1 ? .5 : index / (count - 1);
      const x = start + (end - start) * progress + (Math.random() - .5) * .035;
      const sparkle = document.createElement("span");
      sparkle.className = "heart-sparkle";
      sparkle.style.left = `${x * 100}%`;
      sparkle.style.top = `${row.y * 100}%`;
      sparkle.style.setProperty("--sparkle-delay", `${sparkleIndex * .025}s`);
      sparkle.style.setProperty("--sparkle-size", `${3 + Math.random() * 4}px`);
      particleField.appendChild(sparkle);
      sparkleIndex++;
    }
  }));
  const ribbons = reasons.map((reason, index) => {
    const side = index % 2 === 0 ? "left" : "right";
    const button = document.createElement("button");
    button.type = "button";
    button.className = `reason-ribbon ${side}`;
    button.style.setProperty("--ribbon-top", `${ribbonPositions[index]}%`);
    button.style.setProperty("--heart-x", heartShape[index].x);
    button.style.setProperty("--heart-y", heartShape[index].y);
    button.style.setProperty("--heart-width", heartShape[index].width);
    button.style.setProperty("--heart-rotation", heartShape[index].rotation);
    button.setAttribute("aria-label", `Revelar razón ${index + 1}`);
    button.setAttribute("aria-pressed", "false");
    const handle = document.createElement("span");
    handle.className = "reason-handle";
    handle.setAttribute("aria-hidden", "true");
    handle.textContent = "↔";
    const copy = document.createElement("span");
    copy.className = "reason-copy";
    copy.textContent = reason;
    button.append(handle, copy);
    button.onclick = () => {
      if(button.classList.contains("is-open")) return;
      button.classList.add("is-open");
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", `Razón ${index + 1}: ${reason}`);
      if(ribbons.every(ribbon => ribbon.classList.contains("is-open"))){
        const finalRibbon = ribbonContainer.querySelector(".final-ribbon");
        finalRibbon.disabled = false;
        finalRibbon.classList.add("is-ready");
        finalRibbon.setAttribute("aria-label", "Jalar el último listón para unir las razones");
      }
    };
    ribbonContainer.appendChild(button);
    return button;
  });
  const finalRibbon = document.createElement("button");
  finalRibbon.type = "button";
  finalRibbon.className = "reason-ribbon final-ribbon";
  finalRibbon.style.setProperty("--ribbon-top", "90%");
  finalRibbon.style.setProperty("--heart-x", heartShape[6].x);
  finalRibbon.style.setProperty("--heart-y", heartShape[6].y);
  finalRibbon.style.setProperty("--heart-width", heartShape[6].width);
  finalRibbon.style.setProperty("--heart-rotation", heartShape[6].rotation);
  finalRibbon.disabled = true;
  finalRibbon.setAttribute("aria-label", "Listón final, disponible después de revelar todas las razones");
  const finalHandle = document.createElement("span");
  finalHandle.className = "reason-handle";
  finalHandle.setAttribute("aria-hidden", "true");
  finalHandle.textContent = "?";
  const finalCopy = document.createElement("span");
  finalCopy.className = "reason-copy";
  finalCopy.textContent = "El último listón";
  finalRibbon.append(finalHandle, finalCopy);
  finalRibbon.onclick = () => {
    if(finalRibbon.disabled) return;
    st.querySelector(".reasons-page").classList.add("is-heart");
    finalRibbon.disabled = true;
  };
  ribbonContainer.appendChild(finalRibbon);
}

function renderLetter(){
  screen = "letter";
  document.body.classList.remove("search-active");
  document.body.classList.remove("music-active");
  st.onclick = null;
  st.onkeydown = null;
  $("nav").hidden = true;
  stopSongPlayers();
  setWallpaper(FONDO_COMPARTIDO);
  syncGlobalMusic();
  const paperImage = new URL(FONDO_CARTA, document.baseURI).href;
  st.style.setProperty("--letter-paper-image", `url("${paperImage}")`);
  st.innerHTML = `<article class="letter-card">
    <button class="back-search" type="button">← Volver a buscar</button>
    <p class="eyebrow">Una carta para ti</p>
    <h1>Feliz cumpleaños, ${escapeHTML(NOMBRE)} :3</h1>
    <div class="letter-body">
      <p>Mi querida ${escapeHTML(NOMBRE)}:</p>
      <p>Hoy quiero recordarte lo especial que eres para mí. Desde que llegaste a mi vida, nuestras conversaciones, tus ocurrencias y cada momento que compartimos han hecho mis días más bonitos. Me alegra poder acompañarte y seguir creando recuerdos contigo.</p>
      <p>Aunque a veces nos separe la distancia, me gusta sentirte cerca en cada mensaje y en cada llamada. Ojalá pronto podamos vivir en persona todas esas cosas lindas que imaginamos y seguir construyendo nuestra historia, paso a paso, ya que pues como tu sabes yo quiero todo contigo verdadermante deseo que seas tu, llegar a tener hijitos y una vida feliz, se q no soy perfecto, cometo muchos errores, pero quiero mejorar lo suficiente para que me elijas siempre a mi, para q seamos tu y yo en esta y en otras vidas.</p>
      </p>Aveces suelo pensar en todas las cosas que podríamos vivir en todas las cosas que quiero hacer contigo, quiero un día sorpresivamente ir y llevarte no sé una piña o mandarinas cosas que sé que son de tu agrado...O flores O capaz un ramo de mandarinas jajjaa Sería muy chistoso no?. Quiero que cada día estss contenta de estar a mi lado, de besarme, de poder afirmar que soy tuyo </p>
      <p>Para este nuevo año te deseo mucha alegría, salud, sueños cumplidos y miles de razones para sonreír mas si es conmigo jsjsj quiero hacerte feliz cada dia bb. Gracias por ser tú y por formar parte de mi vida :3. Espero que hoy te sientas tan amada como mereces yo bueno... la verdad me gustaria q estes aqui para poder salir contigo y hacer muchas cosas :3 pero te lo debere ya que cuando estes aqui podamos vivir todas esas y muchas mas cosas mi amada ariana.</p>
      <p class="letter-signoff">Te amo con todo mi ser,<br><span>Alvaro ♡</span></p>
    </div>
    <div class="letter-flower" aria-hidden="true">🌷</div>
  </article>`;
  st.querySelector(".back-search").onclick = renderSearch;
}

function renderMusic(){
  screen = "music";
  document.body.classList.remove("search-active");
  document.body.classList.add("music-active");
  st.onclick = null;
  st.onkeydown = null;
  $("nav").hidden = true;
  stopSongPlayers();
  clearInterval(fade);
  bg.pause();
  cur = null;
  setWallpaper(FONDO_MUSICA);
  const tracks = [
    {t:"Si supieras lo que siento con mirarte", f:"musica/no hace falta.mp3", cover:"fotos/NUESTRO AMOR.png"},
    ...C.filter(track => track.k === "audio")
  ];
  st.innerHTML = `<section class="music-page">
    <header class="music-header">
      <button class="back-search music-back" type="button">← Volver a buscar</button>
      <div class="music-heading">
        <p class="eyebrow">ARIVARO · NUESTRA PLAYLIST</p>
        <h1 id="music-title">Nuestra música ♫</h1>
        <p class="music-intro">Tres canciones, muchos recuerdos y todo mi cariño para ti.</p>
      </div>
    </header>
    <div class="music-layout">
      <aside class="music-showcase" aria-label="Disco de vinilo con las portadas de las canciones">
        <div class="music-collage">
          <img class="music-collage-frame" src="${escapeHTML(FONDO_MUSICA_COLLAGE)}" alt="" aria-hidden="true">
          ${tracks.map((track, index) => `<img class="music-collage-photo music-collage-photo-${index + 1}" src="${escapeHTML(track.cover)}" alt="Portada de ${escapeHTML(track.t)}" loading="lazy">`).join("")}
        </div>
        <p class="music-dedication">Escucha que cada cancion te receurde cuanto te amo bb.</p>
      </aside>
      <div class="music-list" aria-label="Lista de canciones">${tracks.map((track, index) => `<article class="track-card">
        <div class="track-meta"><span class="track-number">${String(index + 1).padStart(2, "0")}</span><div class="track-info"><b>${escapeHTML(track.t)}</b><span>Teamo teamo teamo teamo teamo teamo</span></div></div>
        <div class="audio-player" data-title="${escapeHTML(track.t)}"><audio preload="metadata" src="${escapeHTML(track.f)}"></audio><div class="audio-controls"><button class="audio-toggle" type="button" aria-label="Reproducir ${escapeHTML(track.t)}">▶</button><input class="audio-progress" type="range" min="0" max="0" step="0.1" value="0" aria-label="Progreso de ${escapeHTML(track.t)}"><span class="audio-time" aria-live="off">0:00 / --:--</span></div><p class="audio-error" role="status" hidden></p></div>
      </article>`).join("")}</div>
    </div>
  </section>`;
  st.scrollTop = 0;
  st.querySelector(".back-search").onclick = renderSearch;
  setupSongPlayers();
}

function show(n){
  const continuingLove = screen === "love";
  document.body.classList.remove("search-active");
  document.body.classList.remove("music-active");
  st.onclick = null;
  st.onkeydown = null;
  screen = "love";
  if(!continuingLove){
    stopSongPlayers();
    clearInterval(fade);
    bg.pause();
    cur = null;
  }
  i = Math.max(0, Math.min(LOVE_PHOTOS.length - 1, n));
  setWallpaper(FONDO_HISTORIA);
  $("nav").hidden = false;
  $("home").hidden = false;
  $("cnt").textContent = `Recuerdo ${i + 1} de ${LOVE_PHOTOS.length}`;
  $("prev").disabled = i === 0;
  $("next").disabled = i === LOVE_PHOTOS.length - 1;
  $("next").hidden = false;
  music(S[i][1]);
  st.innerHTML = `<section class="love-slide" aria-live="polite">
    <div class="slide-photo">${img(`fotos/${String(LOVE_PHOTOS[i]).padStart(2, "0")}.jpg`, `Recuerdo ${i + 1} de ${NOMBRE}`)}</div>
    <div class="slide-copy"><p class="eyebrow">Eres perfecta, siempre lo fuiste 💗</p><p class="txt">${escapeHTML(S[i][0])}</p></div>
  </section>`;
  showImageFallbacks();
}

$("prev").onclick = () => show(i - 1);
$("next").onclick = () => show(i + 1);
$("home").onclick = renderSearch;
$("mute").onclick = () => {
  muted = !muted;
  $("mute").textContent = muted ? "🔇" : "🔊";
  $("mute").setAttribute("aria-label", muted ? "Activar música" : "Silenciar música");
  if(muted){
    clearInterval(fade);
    bg.pause();
  } else if(cur){
    bg.volume = VOL;
    bg.play().catch(()=>{});
  }
};
addEventListener("keydown", e => {
  if(screen === "passcode" && !e.target.matches("input, textarea")){
    if(/^[0-9a]$/i.test(e.key) && passcode.length < PASSCODE.length){
      passcode += e.key.toUpperCase();
      updatePasscodeDisplay();
    } else if(e.key === "Backspace"){
      passcode = passcode.slice(0, -1);
      updatePasscodeDisplay();
    } else if(e.key === "Enter"){
      $("unlock").click();
    }
    return;
  }
  if(screen !== "love" || e.target.matches("button, a, audio, input")) return;
  if(e.key === "ArrowRight") show(i + 1);
  if(e.key === "ArrowLeft") show(i - 1);
});

const hs = $("hearts"), em = ["💗","💖","💕","🌸","❤️","🌷"];
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
  setInterval(() => {
    const heart = document.createElement("span");
    heart.textContent = em[Math.random() * em.length | 0];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 14 + Math.random() * 22 + "px";
    heart.style.animationDuration = 7 + Math.random() * 7 + "s";
    hs.appendChild(heart);
    setTimeout(() => heart.remove(), 14500);
  }, 300);
}


$("back").onclick = () => {
  universeRequest++;
  $("uni").classList.remove("on");
  if(window.pauseUniverse) window.pauseUniverse();
};

intro();


