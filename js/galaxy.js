/* ============ UNIVERSO (se carga al tocar :3) ============ */
function startUniverse(){
  const URL_DE_TU_IMAGEN = './fotos/01.jpg';

  const container = document.getElementById('uni-canvas');
  container.replaceChildren();
  const hudHeader = document.getElementById('hud-header');
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0d0314, 0.0008);

  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 1000);
  camera.position.set(10, 7, 155);

  const compactMode = matchMedia('(max-width: 700px)').matches || navigator.hardwareConcurrency <= 4;
  const renderer = new THREE.WebGLRenderer({ antialias: !compactMode });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, compactMode ? 1.25 : 1.5));
  container.appendChild(renderer.domElement);
  renderer.setClearColor(0x0d0314);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.maxDistance = 250;
  controls.minDistance = 6;
  controls.enabled = false;
  hudHeader.classList.add('visible');
  const entryTargetZ = 52;
  let entryProgress = 0;
  let isEntering = true;

  scene.add(new THREE.AmbientLight(0xffffff, 1.4));
  scene.add(new THREE.PointLight(0xff7eb3, 2.5, 120));

  // ---------- Planeta con tu foto ----------
  const planetMesh = new THREE.Mesh(
    new THREE.SphereGeometry(5.5, 64, 64),
    new THREE.MeshStandardMaterial({
      map: new THREE.TextureLoader().load(URL_DE_TU_IMAGEN),
      roughness: 0.3, metalness: 0.1, emissive: 0xff5c9a, emissiveIntensity: 0.2
    })
  );
  scene.add(planetMesh);

  function createGlowTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,170,205,1)');
    g.addColorStop(.4, 'rgba(255,90,160,.4)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }
  const planetGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: createGlowTexture(), color: 0xff7eb3, transparent: true, blending: THREE.AdditiveBlending
  }));
  planetGlow.scale.set(22, 22, 1);
  scene.add(planetGlow);

  // ---------- Paleta ----------
  const PALETA = [0xff6fa5, 0xff9ec7, 0xffb3c6, 0xd77bff, 0xffc2a8, 0xff5c8a, 0xffe0ec].map(h => new THREE.Color(h));

  // ---------- Flores (pétalos blancos que se tiñen con el color de cada instancia) ----------
  function createFlowerTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const x = c.getContext('2d'), cx = 64, cy = 64;
    x.fillStyle = '#ffffff';
    for (let i = 0; i < 8; i++) {           // 8 pétalos redondeados, más cercanos a una flor de cerezo
      x.save(); x.translate(cx, cy); x.rotate(i * Math.PI / 4);
      x.beginPath(); x.ellipse(0, 32, 14, 26, 0, 0, Math.PI * 2); x.fill(); x.restore();
    }
    x.beginPath(); x.arc(cx, cy, 15, 0, Math.PI * 2); x.fillStyle = '#7a1740'; x.fill();
    return new THREE.CanvasTexture(c);
  }

  const dummy = new THREE.Object3D();
  const ringRadii = [8, 11, 14, 17, 20, 23, 26, 29, 32, 35, 38, 41];

  const TOTAL_FLOWERS = compactMode ? 1600 : 3000;
  const flowerInstanced = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1.2, 1.2),
    new THREE.MeshBasicMaterial({ map: createFlowerTexture(), transparent: true, side: THREE.DoubleSide }),
    TOTAL_FLOWERS
  );
  const flowerData = [];
  let fi = 0;
  ringRadii.forEach((radius, ringIdx) => {
    const count = Math.floor(TOTAL_FLOWERS / ringRadii.length);
    for (let i = 0; i < count && fi < TOTAL_FLOWERS; i++, fi++) {
      flowerData.push({
        angle: (i / count) * Math.PI * 2 + Math.random() * 0.1,
        radius, y: (Math.random() - 0.5) * 1.5,
        speed: (0.002 + ringIdx * 0.0003) * (ringIdx % 2 === 0 ? 1 : -1)
      });
      flowerInstanced.setColorAt(fi, PALETA[(Math.random() * PALETA.length) | 0]);
    }
  });
  flowerInstanced.instanceColor.needsUpdate = true;
  scene.add(flowerInstanced);

  // ---------- Corazones ----------
  function createHeartShape() {
    const s = new THREE.Shape();
    s.moveTo(0.25, 0.25);
    s.bezierCurveTo(0.25, 0.25, 0, 0, 0, -0.25);
    s.bezierCurveTo(0, -0.75, -0.5, -1, -0.5, -1);
    s.bezierCurveTo(-0.5, -1, -1, -0.75, -1, -0.25);
    s.bezierCurveTo(-1, 0, -0.75, 0.25, -0.5, 0.25);
    s.bezierCurveTo(-0.3, 0.25, -0.1, 0.1, 0, -0.1);
    s.bezierCurveTo(0.1, 0.1, 0.3, 0.25, 0.5, 0.25);
    return s;
  }
  const heartGeom = new THREE.ShapeGeometry(createHeartShape());
  heartGeom.translate(0.25, 0.35, 0);   // centra el corazón
  const heartMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });

  // Corazones que suben flotando
  const HEART_COUNT = 220;
  const heartInstanced = new THREE.InstancedMesh(heartGeom, heartMat, HEART_COUNT);
  const heartData = [];
  for (let i = 0; i < HEART_COUNT; i++) {
    heartData.push({
      radius: 6 + Math.random() * 32, angle: Math.random() * Math.PI * 2,
      y: (Math.random() - 0.5) * 40, speedY: 0.05 + Math.random() * 0.08,
      scale: 0.4 + Math.random() * 0.7, wobble: Math.random() * Math.PI * 2
    });
    heartInstanced.setColorAt(i, PALETA[(Math.random() * PALETA.length) | 0]);
  }
  heartInstanced.instanceColor.needsUpdate = true;
  scene.add(heartInstanced);

  // Corazones pequeños que giran en anillos entre las flores
  const ORBIT_HEARTS = compactMode ? 300 : 600;
  const orbitHearts = new THREE.InstancedMesh(heartGeom, heartMat, ORBIT_HEARTS);
  const orbitData = [];
  for (let i = 0; i < ORBIT_HEARTS; i++) {
    const ring = i % ringRadii.length;
    orbitData.push({
      angle: Math.random() * Math.PI * 2, radius: ringRadii[ring] + 1.5,
      y: (Math.random() - 0.5) * 2.5, speed: (0.0015 + ring * 0.00025) * (ring % 2 === 0 ? -1 : 1),
      scale: 0.25 + Math.random() * 0.25
    });
    orbitHearts.setColorAt(i, PALETA[(Math.random() * PALETA.length) | 0]);
  }
  orbitHearts.instanceColor.needsUpdate = true;
  scene.add(orbitHearts);

  // ---------- Frases flotantes cortas ----------
  function create3DText(text) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128;
    const x = c.getContext('2d');
    x.font = 'bold 36px "Dancing Script", cursive';
    x.fillStyle = '#ffffff'; x.shadowColor = '#ff6fa5'; x.shadowBlur = 15; x.textAlign = 'center';
    x.fillText(text, 256, 70);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true }));
    s.scale.set(18, 4.5, 1);
    return s;
  }
  const quotes = [`${APODO} 💖`, `Para ${NOMBRE} 🌸`, "Te amo 💗", "Feliz cumpleaños 🎂"];
  const quoteGroup = new THREE.Group();
  quotes.forEach((text, i) => {
    const q = create3DText(text), radius = 13 + i * 8, angle = (i / quotes.length) * Math.PI * 2;
    q.position.set(Math.cos(angle) * radius, 2 + (i % 2), Math.sin(angle) * radius);
    q.userData = { angle, radius, baseY: q.position.y, speed: 0.0015 };
    quoteGroup.add(q);
  });
  scene.add(quoteGroup);

  const bangPanel = document.createElement('div');
  bangPanel.className = 'bang-panel';
  bangPanel.innerHTML = `
    <div class="bang-copy" hidden>Mi corazón hace BigBang por ti.</div>
    <button class="bang-button" type="button">Presiona esto 💫</button>
  `;
  const bangButton = bangPanel.querySelector('.bang-button');
  const bangCopy = bangPanel.querySelector('.bang-copy');
  container.appendChild(bangPanel);

  const bangMessages = ["Eres mi universo", "Te amo", "Siempre contigo", "Mi amor", "A tu lado", "Sin fin"];
  const bangSprites = [];
  let bangPhase = 'idle';
  let bangProgress = 0;
  let bangCameraOffset = null;
  let bangParticles = null;
  function createBigBangTextSprite(text) {
    const canvas = document.createElement('canvas');
    canvas.width = 520; canvas.height = 140;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgba(30, 7, 28, 0.58)';
    ctx.beginPath(); ctx.roundRect(18, 18, 484, 104, 24); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#ff90c5'; ctx.stroke();
    ctx.font = 'bold 34px "Dancing Script", cursive';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff1f7'; ctx.fillText(text, 260, 70);
    const texture = new THREE.CanvasTexture(canvas);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      opacity: 0.95
    }));
    sprite.scale.set(18, 5, 1);
    sprite.position.set(0, 0, 0);
    sprite.userData = { velocity: new THREE.Vector3(), life: 1 };
    scene.add(sprite);
    return sprite;
  }

  function triggerBigBang() {
    if (bangPhase !== 'idle') return;
    isEntering = false;
    bangPhase = 'contract';
    bangProgress = 0;
    bangCameraOffset = camera.position.clone().sub(controls.target);
    controls.enabled = false;
    bangButton.hidden = true;
    bangCopy.hidden = false;
    bangPanel.classList.add('is-active');
  }

  function createBigBang() {
    const burstData = [];
    const particleCount = compactMode ? 1800 : 3600;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const colorPalette = PALETA.map(c => c.clone());

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 0.08 + Math.random() * 0.25;
      const direction = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.sin(phi) * Math.sin(theta),
        Math.cos(phi)
      ).multiplyScalar(speed);
      const color = colorPalette[(Math.random() * colorPalette.length) | 0];
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = 0;
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
      burstData.push({
        velocity: direction,
        drift: new THREE.Vector3((Math.random() - 0.5) * 0.04, (Math.random() - 0.5) * 0.04, (Math.random() - 0.5) * 0.04)
      });
    }

    const burstGeometry = new THREE.BufferGeometry();
    burstGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    burstGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const burstMaterial = new THREE.PointsMaterial({
      size: 1.8,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      depthWrite: false
    });
    bangParticles = new THREE.Points(burstGeometry, burstMaterial);
    bangParticles.userData = { data: burstData };
    scene.add(bangParticles);

    bangSprites.length = 0;
    bangMessages.forEach((text, idx) => {
      const sprite = createBigBangTextSprite(text);
      const angle = (idx / bangMessages.length) * Math.PI * 2;
      sprite.position.set(Math.cos(angle) * 2, Math.sin(angle * 1.4) * 2, Math.sin(angle) * 2);
      sprite.userData.velocity = new THREE.Vector3(
        Math.cos(angle) * (0.3 + Math.random() * 0.25),
        (Math.random() - 0.5) * 0.3,
        Math.sin(angle) * (0.3 + Math.random() * 0.25)
      );
      sprite.userData.life = 1;
      bangSprites.push(sprite);
    });

    flowerInstanced.visible = false;
    heartInstanced.visible = false;
    orbitHearts.visible = false;
    planetMesh.visible = false;
    planetGlow.visible = false;
    quoteGroup.visible = false;
    cardSprites.forEach(sprite => { sprite.visible = false; });
    bangProgress = 0;
    bangPhase = 'explode';
    bangCopy.textContent = '¡BUM!';
    controls.enabled = true;
  }

  bangButton.addEventListener('click', triggerBigBang);

  // ---------- Mensajes largos exteriores (edítalos a tu gusto) ----------
  const longMessages = [
    { title: `💖 Feliz cumpleaños, ${NOMBRE}`, text: `Hoy ${FECHA_CUMPLE} cumples ${EDAD} años y quise hacerte algo que no se pudiera envolver: un universo entero de flores y corazones, solo para ti tambien lo hago dado que no podre estar posiblemente ese dia, pero espero podamos festejarlo juntos cuando estes aqui conmigo.` },
    { title: `🌸 ${APODO}`, text: "Mezclamos nuestros nombres y se forma ARIVARO. Espero este nombre perdure por siempre hasta en nuestro matrimonio hasta en nuestras tumbas ahi quede grabado nuestro ARIVARO." },
    { title: "💗 Lo que más me gusta", text: "Tu risa, tu forma de ser tan espontanea y magica a la vez, cómo haces que hasta el peor de mis dias cambie completamente, tu forma de ser tan dulce y tierna, tu mirada, tu voz, tus labios que me tientan, tu precensia que al estar en mi vida me siento completo." },
    { title: "✨ Nos falta lo mejor", text: `Cuando nos tengamos frente a frente, quiero decir lo mucho q te amo, quiero demostrartelo, quiero que estos proximos meses queden grabados x siempre en nuestras mentes y cada q podamos recordemos juntos los dias que vienen, Te amo, ${NOMBRE}.` }
  ];

  function createOuterCardTexture(titleText, bodyText) {
    const c = document.createElement('canvas'); c.width = 600; c.height = 420;
    const x = c.getContext('2d');
    x.fillStyle = 'rgba(30,6,30,0.88)';
    x.beginPath(); x.roundRect(15, 15, 570, 390, 24); x.fill();
    x.lineWidth = 6; x.strokeStyle = '#ff7eb3'; x.shadowColor = '#ff7eb3'; x.shadowBlur = 18; x.stroke();
    x.shadowBlur = 10; x.font = 'bold 34px "Dancing Script", cursive'; x.fillStyle = '#ffc2dc'; x.textAlign = 'center';
    x.fillText(titleText, 300, 75);
    x.lineWidth = 2; x.strokeStyle = 'rgba(255,126,179,.5)';
    x.beginPath(); x.moveTo(80, 100); x.lineTo(520, 100); x.stroke();
    x.shadowBlur = 0; x.font = '22px "Poppins", sans-serif'; x.fillStyle = '#f7ecf2';
    let line = '', y = 160;
    bodyText.split(' ').forEach((w, n) => {
      const t = line + w + ' ';
      if (x.measureText(t).width > 480 && n > 0) { x.fillText(line, 300, y); line = w + ' '; y += 36; }
      else line = t;
    });
    x.fillText(line, 300, y);
    return new THREE.CanvasTexture(c);
  }

  const cardSprites = [];
  const outerPositions = [{x:-65,y:25,z:-55},{x:65,y:25,z:-55},{x:-70,y:-20,z:50},{x:70,y:-20,z:50}];
  longMessages.forEach((m, idx) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: createOuterCardTexture(m.title, m.text), transparent: true, opacity: 0, depthWrite: false
    }));
    s.scale.set(38, 26.6, 1);
    const p = outerPositions[idx];
    s.position.set(p.x, p.y, p.z);
    s.userData = {
      basePosition: new THREE.Vector3(p.x, p.y, p.z),
      floatOffset: Math.random() * Math.PI * 2
    };
    cardSprites.push(s); scene.add(s);
  });

  // ---------- Estrellas ----------
  const starCount = compactMode ? 1200 : 2400;
  const starGeometry = new THREE.BufferGeometry();
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPositions[i*3] = (Math.random() - .5) * 400;
    starPositions[i*3+1] = (Math.random() - .5) * 400;
    starPositions[i*3+2] = (Math.random() - .5) * 600;
  }
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  scene.add(new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xffe3f0, size: 0.8, transparent: true })));

  // ---------- Animación ----------
  const clock = new THREE.Clock();
  const frameInterval = compactMode ? 1000 / 30 : 0;
  let lastFrame = 0;
  let animationFrame = 0;
  let running = false;
  function animate(now) {
    if(!running) return;
    animationFrame = requestAnimationFrame(animate);
    if(frameInterval && now - lastFrame < frameInterval) return;
    const delta = Math.min(clock.getDelta(), 0.05);
    const speedScale = delta * 60;
    lastFrame = now;
    const t = clock.elapsedTime;
    if (isEntering) {
      entryProgress = Math.min(1, entryProgress + delta / 2.8);
      const easedEntry = entryProgress * entryProgress * (3 - 2 * entryProgress);
      camera.position.set(
        10 * (1 - easedEntry) + Math.sin(entryProgress * Math.PI) * 3,
        7 * (1 - easedEntry) + Math.sin(entryProgress * Math.PI * 2) * 1.5,
        155 + (entryTargetZ - 155) * easedEntry
      );
      camera.lookAt(controls.target);
      const starPositions = starGeometry.attributes.position.array;
      for (let i = 0; i < starCount; i++) {
        starPositions[i * 3 + 2] += 12 * speedScale;
        if (starPositions[i * 3 + 2] > 200) starPositions[i * 3 + 2] = -400;
      }
      starGeometry.attributes.position.needsUpdate = true;
      if (entryProgress >= 1) {
        isEntering = false;
        controls.enabled = true;
      }
    }
    let collapseFactor = 1;
    if (bangPhase === 'contract') {
      bangProgress = Math.min(1, bangProgress + delta / 3.2);
      const easedProgress = bangProgress * bangProgress * (3 - 2 * bangProgress);
      collapseFactor = 1 - easedProgress * 0.98;
      planetMesh.scale.setScalar(collapseFactor);
      planetGlow.scale.set(22 * collapseFactor, 22 * collapseFactor, 1);
      quoteGroup.scale.setScalar(collapseFactor);
      if (bangCameraOffset) {
        camera.position.copy(controls.target).addScaledVector(bangCameraOffset, 1 - easedProgress * 0.3);
      }
      if (bangProgress >= 1) createBigBang();
    }
    planetMesh.rotation.y = t * 0.12;

    for (let i = 0; i < flowerData.length; i++) {
      const d = flowerData[i]; d.angle += d.speed * speedScale;
      dummy.position.set(Math.cos(d.angle) * d.radius * collapseFactor, d.y * collapseFactor, Math.sin(d.angle) * d.radius * collapseFactor);
      dummy.rotation.set(Math.PI / 2, 0, -d.angle);
      dummy.scale.set(collapseFactor, collapseFactor, collapseFactor);
      dummy.updateMatrix(); flowerInstanced.setMatrixAt(i, dummy.matrix);
    }
    flowerInstanced.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < heartData.length; i++) {
      const h = heartData[i];
      h.y += h.speedY * speedScale; h.wobble += 0.03 * speedScale;
      if (h.y > 30) h.y = -30;
      dummy.position.set((Math.cos(h.angle) * h.radius + Math.sin(h.wobble) * 0.5) * collapseFactor, h.y * collapseFactor, Math.sin(h.angle) * h.radius * collapseFactor);
      dummy.scale.set(h.scale * collapseFactor, h.scale * collapseFactor, h.scale * collapseFactor);
      dummy.rotation.set(0, -h.angle, 0);
      dummy.updateMatrix(); heartInstanced.setMatrixAt(i, dummy.matrix);
    }
    heartInstanced.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < orbitData.length; i++) {
      const o = orbitData[i]; o.angle += o.speed * speedScale;
      dummy.position.set(Math.cos(o.angle) * o.radius * collapseFactor, (o.y + Math.sin(t * 2 + i) * 0.15) * collapseFactor, Math.sin(o.angle) * o.radius * collapseFactor);
      dummy.scale.set(o.scale * collapseFactor, o.scale * collapseFactor, o.scale * collapseFactor);
      dummy.rotation.set(Math.PI / 2 - 0.5, 0, -o.angle);
      dummy.updateMatrix(); orbitHearts.setMatrixAt(i, dummy.matrix);
    }
    orbitHearts.instanceMatrix.needsUpdate = true;

    quoteGroup.children.forEach(q => {
      q.userData.angle += q.userData.speed * speedScale;
      q.position.x = Math.cos(q.userData.angle) * q.userData.radius * collapseFactor;
      q.position.y = q.userData.baseY * collapseFactor;
      q.position.z = Math.sin(q.userData.angle) * q.userData.radius * collapseFactor;
    });

    cardSprites.forEach(s => {
      const base = s.userData.basePosition;
      s.position.set(
        base.x * collapseFactor,
        (base.y + Math.sin(t * 1.5 + s.userData.floatOffset) * 1.2) * collapseFactor,
        base.z * collapseFactor
      );
      s.scale.set(38 * collapseFactor, 26.6 * collapseFactor, 1);
    });

    const target = Math.max(0, Math.min(1, (camera.position.length() - 65) / 45));
    const opacityStep = 1 - Math.pow(1 - 0.08, speedScale);
    cardSprites.forEach(s => {
      const cardOpacity = bangPhase === 'contract' ? 1 - collapseFactor : target;
      s.material.opacity = THREE.MathUtils.lerp(s.material.opacity, cardOpacity, opacityStep);
    });

    if (bangPhase === 'explode' || bangPhase === 'afterglow') {
      bangProgress += delta;
      const positions = bangParticles.geometry.attributes.position.array;
      const data = bangParticles.userData.data;
      for (let i = 0; i < data.length; i++) {
        const p = positions[i * 3];
        const q = positions[i * 3 + 1];
        const r = positions[i * 3 + 2];
        const vel = data[i].velocity;
        positions[i * 3] = p + vel.x * speedScale;
        positions[i * 3 + 1] = q + vel.y * speedScale;
        positions[i * 3 + 2] = r + vel.z * speedScale;
        vel.x += data[i].drift.x * speedScale;
        vel.y += data[i].drift.y * speedScale;
        vel.z += data[i].drift.z * speedScale;
      }
      bangParticles.geometry.attributes.position.needsUpdate = true;

      bangSprites.forEach(sprite => {
        sprite.position.addScaledVector(sprite.userData.velocity, speedScale);
        sprite.userData.velocity.y -= 0.002 * speedScale;
        sprite.userData.life -= 0.008 * speedScale;
        sprite.material.opacity = Math.max(0, sprite.userData.life);
      });
      if (bangPhase === 'explode' && bangProgress >= 0.65) {
        bangCopy.textContent = 'Eres mi universo entero <<3';
        bangPhase = 'afterglow';
      }
    }
    controls.update();
    renderer.render(scene, camera);
  }

  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight);
  });

  window.resumeUniverse = () => {
    if(running) return;
    running = true;
    clock.start();
    animationFrame = requestAnimationFrame(animate);
  };
  window.pauseUniverse = () => {
    running = false;
    cancelAnimationFrame(animationFrame);
  };
  window.resumeUniverse();
}
