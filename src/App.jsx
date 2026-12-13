import { useEffect, useState } from 'react';

const email = 'ksparkdigitalservices@gmail.com';
const emailLink = `mailto:${email}?subject=Project%20enquiry%20for%20KSpark%20Digital%20Services`;
const whatsappNumber = '15105075556';
const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hi%20KSpark%2C%20I%E2%80%99d%20like%20to%20discuss%20a%20project.`;

const services = [
  { id: 'web', number: '01', eyebrow: 'Digital foundations', title: 'Websites & digital products', summary: 'Distinctive websites and practical software built around your customers and the way your business works.', visual: 'browser', offerings: ['Business, corporate and custom websites', 'Landing pages, portfolios and e-commerce', 'React, Next.js and WordPress development', 'Responsive design, redesigns and custom CMS', 'Web applications, SaaS platforms and customer portals', 'CRM, ERP, HRMS and business management software', 'Booking, workflow, inventory and billing systems', 'Admin dashboards, databases and API integrations', 'Performance, security, maintenance and modernization'] },
  { id: 'mobile', number: '02', eyebrow: 'In every pocket', title: 'Mobile app development', summary: 'Useful, polished mobile experiences for customers, employees and on-demand services.', visual: 'phone', offerings: ['Android and iOS applications', 'Cross-platform apps with React Native or Flutter', 'Business, e-commerce, customer and employee apps', 'On-demand applications', 'Mobile app UI/UX design', 'Backend and API development', 'App maintenance and support'] },
  { id: 'ai', number: '03', eyebrow: 'Useful intelligence', title: 'AI agents & automation', summary: 'Connect conversational AI and workflow automation to the repetitive work that slows teams down.', visual: 'neural', offerings: ['Custom AI agents and LLM integrations', 'AI customer support, voice agents and chatbots', 'Website and WhatsApp automation', 'Lead qualification, sales and appointment agents', 'CRM, email and document workflow automation', 'Knowledge bases and multi-agent workflows', 'AI API integrations and tailored business solutions'] },
  { id: 'ugc', number: '04', eyebrow: 'Creative that moves', title: 'UGC video ads & creative', summary: 'Plan, script and produce short-form ad concepts in creator-inspired formats, without implying unverified creators or campaigns.', visual: 'film', featured: true, offerings: ['UGC-style and AI-assisted UGC video ads', 'Product demonstrations and testimonial-style concepts', 'Short-form social ads for Reels and TikTok-style formats', 'E-commerce product and talking-head ad concepts', 'Hooks, scripts, storyboards and creative variations', 'Video editing, localization and performance creatives', 'Instagram, Facebook and other social video formats'] },
  { id: 'video', number: '05', eyebrow: 'Frame by frame', title: 'Video production & editing', summary: 'Purposeful moving image for brands, products and social channels, shaped for its audience and format.', visual: 'timeline', offerings: ['AI-assisted video production', 'Promotional, brand, explainer and corporate videos', 'Product and advertising videos', 'Social media and short-form video editing', 'Cinematic editing and compositing', 'Motion graphics and visual effects'] },
  { id: 'motion', number: '06', eyebrow: 'Made dimensional', title: '3D, CGI & motion graphics', summary: 'Bring products and ideas into view with dimensional imagery, animation and motion-led storytelling.', visual: 'cube', offerings: ['3D modeling, animation and rendering', 'CGI and product visualization', '3D product advertisements', '2D animation and motion graphics', 'Logo, character and explainer animation', 'Architectural visualization and visual effects', 'Simulation, compositing and cinematic 3D', 'Interactive 3D web experiences'] },
  { id: 'design', number: '07', eyebrow: 'A visual language', title: 'Graphic design & branding', summary: 'Build a coherent visual identity and the creative pieces your business needs across channels.', visual: 'brand', offerings: ['Brand identity and logo design', 'Social media creatives and advertising banners', 'Marketing and product graphics', 'Presentations, brochures and business profiles', 'Infographics and campaign design', 'Thumbnails, packaging and digital illustration'] },
  { id: 'seo', number: '08', eyebrow: 'Earn attention', title: 'SEO & search visibility', summary: 'Improve the technical foundations, content and structure that help people find your business.', visual: 'chart', offerings: ['Technical, on-page, off-page and local SEO', 'E-commerce SEO and website audits', 'Keyword research and competitor analysis', 'Content, structure and internal link optimization', 'Schema markup and Core Web Vitals', 'Page speed, analytics and Search Console setup', 'SEO content strategy and ongoing management'] },
  { id: 'marketing', number: '09', eyebrow: 'Measure and improve', title: 'Digital marketing & paid ads', summary: 'Plan and optimize campaigns with clear tracking, relevant creative and a focus on useful outcomes.', visual: 'orbit', offerings: ['Google Search, Display and YouTube Ads', 'Meta Ads for Facebook and Instagram', 'Lead generation and e-commerce advertising', 'Retargeting and conversion tracking', 'Campaign optimization and creative strategy', 'Marketing funnels and social media management', 'Performance marketing'] },
  { id: 'consulting', number: '10', eyebrow: 'A better next step', title: 'Digital consulting & partnerships', summary: 'Get product and technology direction or a reliable white-label delivery partner for your agency.', visual: 'layers', offerings: ['Technology and digital transformation consulting', 'Software and product development consulting', 'MVP development', 'White-label website, software and mobile app development', 'White-label AI solutions', 'Creative production partnerships', 'Ongoing technical support'] },
];

const industries = [
  ['E-commerce & D2C', 'Storefronts, product experiences, paid creative and conversion improvements.'],
  ['Real estate', 'Property websites, lead journeys, visualization and campaign assets.'],
  ['Healthcare & clinics', 'Clear service information, appointment journeys and secure digital experiences.'],
  ['Education & coaching', 'Learning platforms, enrollment journeys and content systems.'],
  ['Startups & SaaS', 'MVPs, product interfaces, launch websites and growth foundations.'],
  ['Retail & manufacturing', 'Catalogues, operations software, integrations and customer tools.'],
  ['Professional services', 'Trust-building websites, lead capture and useful automation.'],
  ['Hospitality', 'Booking journeys, destination storytelling and digital campaigns.'],
  ['Creative & marketing agencies', 'White-label production and dependable delivery support.'],
];

const process = [
  ['01', 'Understand', 'We learn about your audience, goals, constraints and the work already in place.'],
  ['02', 'Plan', 'We agree on the scope, priorities, deliverables and a practical path forward.'],
  ['03', 'Create', 'Design, engineering and creative production move through clear review points.'],
  ['04', 'Launch & improve', 'We prepare the handover, measure what matters and identify useful next steps.'],
];

const faqs = [
  ['What can KSpark help with?', 'KSpark brings web and software development, mobile apps, AI automation, creative production, 3D, SEO and digital marketing together. We can scope one service or a coordinated project.'],
  ['Can I hire you for only one service?', 'Yes. You can enquire about a single deliverable, an ongoing engagement or a broader digital project. We will discuss scope before work begins.'],
  ['Do you work with agencies?', 'Yes. The agency and partner offering can support white-label development and creative production. Share your delivery needs and preferred working arrangement when you get in touch.'],
  ['Do you guarantee SEO rankings or advertising results?', 'No. Search rankings and campaign outcomes depend on many factors. We focus on clear strategy, implementation, measurement and ongoing improvement rather than guaranteed results.'],
  ['How do I get a quote?', 'Email the team with a short description of your project, the service you are interested in and any timing or budget guidance you can share. We can then discuss the right scope.'],
  ['Can you share past client projects?', 'This website does not claim client work, testimonials or performance results. Approved examples can be added here when KSpark supplies the project details and permission to publish them.'],
];

function Artwork({ type }) {
  if (type === 'browser') return <div className="art-browser"><div className="browser-bar"><i/><i/><i/><span/></div><div className="browser-content"><div className="browser-copy"><b/><i/><i/><em/></div><div className="browser-image"><span/></div></div><div className="browser-foot"><i/><i/><i/></div><span className="art-cursor"/></div>;
  if (type === 'phone') return <div className="art-phone"><div className="phone-camera"/><div className="phone-glow"/><div className="phone-ui"><b>Good morning</b><i/><i/><span/><span/><em/></div></div>;
  if (type === 'neural') return <div className="art-network"><svg viewBox="0 0 240 170"><path d="M20 30 112 82 220 24M30 142l82-60 100 54M20 30l10 112M112 82l12-70m-12 70 100 54M220 24l-8 112"/></svg>{Array.from({length:7},(_,i)=><i key={i} className={`network-node n${i}`}/>) }<span className="network-core">AI</span></div>;
  if (type === 'film' || type === 'timeline') return <div className="art-film"><div className="film-back"/><div className="film-screen"><span className="film-play">▶</span><i/><b>STORY / 9:16</b></div><div className="film-front"/><div className="film-track"><i/><i/><i/></div></div>;
  if (type === 'cube') return <div className="art-cube"><div className="cube-ring"/><div className="cube-object"><i/><i/><i/><i/><i/><i/></div><span className="cube-caption">FORM / MOTION / LIGHT</span></div>;
  if (type === 'brand') return <div className="art-brand"><div className="brand-disc">K<span>S</span></div><i className="brand-swatch swatch1"/><i className="brand-swatch swatch2"/><i className="brand-swatch swatch3"/><b>IDENTITY SYSTEM</b></div>;
  if (type === 'chart') return <div className="art-chart"><div className="chart-label">SEARCH VISIBILITY <b>DEMO UI</b></div><div className="chart-numbers"><strong>—</strong><span>Illustrative interface</span></div><svg viewBox="0 0 300 110"><path d="M3 89 C34 88 36 54 74 68 S116 81 140 44 176 62 202 34 249 48 297 10"/></svg><div className="chart-cols">{[24,42,34,60,50,76,92].map((v,i)=><i key={i} style={{'--bar':`${v}%`}}/>)}</div></div>;
  if (type === 'orbit') return <div className="art-orbit"><i/><i/><i/><span>ADS</span><b>PLAN</b><em>MEASURE</em><small>IMPROVE</small></div>;
  return <div className="art-layers"><i/><i/><i/><i/><span>IDEA → PRODUCT</span></div>;
}

function Service({ service, index }) {
  function tilt(event) {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    event.currentTarget.style.setProperty('--mx', `${x * 100}%`);
    event.currentTarget.style.setProperty('--my', `${y * 100}%`);
    event.currentTarget.style.setProperty('--rx', `${(0.5 - y) * 4}deg`);
    event.currentTarget.style.setProperty('--ry', `${(x - 0.5) * 4}deg`);
  }
  function resetTilt(event) {
    event.currentTarget.style.setProperty('--rx', '0deg');
    event.currentTarget.style.setProperty('--ry', '0deg');
    event.currentTarget.style.setProperty('--mx', '50%');
    event.currentTarget.style.setProperty('--my', '50%');
  }

  return <article className={`service-card reveal ${service.featured ? 'featured' : ''}`} style={{'--delay': `${index * 55}ms`}} onPointerMove={tilt} onPointerLeave={resetTilt}>
    <div className={`service-visual visual-${service.visual}`} aria-hidden="true"><Artwork type={service.visual}/><span className="visual-index">KS / {service.number}</span></div>
    <div className="service-body"><div className="service-kicker"><span>{service.eyebrow}</span><span>{service.number}</span></div><h3>{service.title}</h3><p>{service.summary}</p>
      <details className="service-details"><summary>Explore capabilities <span aria-hidden="true">＋</span></summary><ul>{service.offerings.map(item=><li key={item}>{item}</li>)}</ul></details>
    </div>
  </article>;
}

function ThreeScene() {
  useEffect(() => {
    const host = document.querySelector('.visual-stage');
    const canvas = document.querySelector('.webgl-scene');
    if (!host || !canvas) return undefined;
    let renderer, observer, resizeObserver, frame = 0, active = false, inView = false, disposed = false;
    let scene, camera, sculpture, ringA, ringB, wireShell, material, keyLight, rimLight, particleGeometry, particleMaterial, particleShader, renderLoop = () => {};
    let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0, elapsed = 0, scrollProgress = 0, targetProgress = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch || window.innerWidth < 760) return undefined;
    const scrollStart = window.scrollY;

    const onPointerMove = event => {
      if (isTouch || reducedMotion) return;
      const bounds = host.getBoundingClientRect();
      targetX = ((event.clientX - bounds.left) / bounds.width - .5) * .5;
      targetY = ((event.clientY - bounds.top) / bounds.height - .5) * .35;
    };
    const onScroll = () => {
      targetProgress = Math.max(0, Math.min(1, (window.scrollY - scrollStart) / Math.max(host.clientHeight, 1)));
    };
    const onVisibility = () => {
      active = inView && document.visibilityState === 'visible';
      if (active && !reducedMotion && !frame) frame = requestAnimationFrame(renderLoop);
      if (!active && frame) { cancelAnimationFrame(frame); frame = 0; }
    };
    const onContextLost = event => { event.preventDefault(); host.classList.remove('scene-ready'); };
    const onContextRestored = () => host.classList.add('scene-ready');

    import('three').then(({ WebGLRenderer, Scene, PerspectiveCamera, AmbientLight, PointLight, Group, MeshPhysicalMaterial, Mesh, SphereGeometry, MeshStandardMaterial, TorusGeometry, TorusKnotGeometry, IcosahedronGeometry, OctahedronGeometry, MeshBasicMaterial, BufferGeometry, BufferAttribute, PointsMaterial, Points, SRGBColorSpace, ACESFilmicToneMapping, DoubleSide, AdditiveBlending }) => {
      if (disposed) return;
      try {
        renderer = new WebGLRenderer({ canvas, alpha: true, antialias: !isTouch, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouch ? 1.2 : 1.6));
        renderer.setSize(host.clientWidth, host.clientHeight, false);
        renderer.outputColorSpace = SRGBColorSpace;
        renderer.toneMapping = ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.12;
        scene = new Scene();
        camera = new PerspectiveCamera(34, host.clientWidth / host.clientHeight, .1, 50);
        camera.position.z = 5.3;
        scene.add(new AmbientLight(0xbfefff, .72));
        keyLight = new PointLight(0x00d9ff, 44, 14); keyLight.position.set(-2.2, 2.8, 3.5); scene.add(keyLight);
        rimLight = new PointLight(0x36bffa, 30, 12); rimLight.position.set(2.5, -1.5, -2); scene.add(rimLight);
        sculpture = new Group(); sculpture.position.set(1.05, .02, 0); scene.add(sculpture);
        material = new MeshPhysicalMaterial({ color: 0x06b8e0, metalness: .55, roughness: .2, clearcoat: 1, clearcoatRoughness: .14, emissive: 0x003343, emissiveIntensity: .62 });
        material.onBeforeCompile = shader => {
          shader.uniforms.uTime = { value: 0 };
          shader.uniforms.uProgress = { value: 0 };
          shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform float uProgress;');
          shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat waveA = sin(position.y * 3.2 + uTime * 0.65) * cos(position.x * 2.7 - uTime * 0.38);\nfloat waveB = sin(position.z * 4.1 + uTime * 0.42) * 0.28;\nfloat scrollWave = sin(position.y * 7.0 + uProgress * 6.28318) * uProgress * 0.035;\ntransformed += normal * (waveA * 0.09 + waveB * 0.04 + scrollWave);');
          material.userData.shader = shader;
        };
        const core = new Mesh(new SphereGeometry(1.04, 112, 80), material);
        sculpture.add(core);
        const shellGeometry = new IcosahedronGeometry(1.28, 2);
        const glassShell = new Mesh(shellGeometry, new MeshPhysicalMaterial({ color: 0x8ceeff, metalness: .38, roughness: .12, clearcoat: 1, transparent: true, opacity: .16, side: DoubleSide }));
        wireShell = new Mesh(shellGeometry, new MeshBasicMaterial({ color: 0x36bffa, wireframe: true, transparent: true, opacity: .34 }));
        sculpture.add(glassShell, wireShell);
        const torusMat = new MeshStandardMaterial({ color: 0x00d9ff, metalness: .78, roughness: .2, emissive: 0x003040, emissiveIntensity: .72 });
        ringA = new Mesh(new TorusGeometry(1.58, .011, 12, 220), torusMat); ringA.rotation.set(1.08, .15, -.38); sculpture.add(ringA);
        ringB = new Mesh(new TorusGeometry(1.36, .006, 10, 180), new MeshBasicMaterial({ color: 0x9cefff, transparent: true, opacity: .62 })); ringB.rotation.set(.5, 1.12, .25); sculpture.add(ringB);
        const knot = new Mesh(new TorusKnotGeometry(.72, .012, 180, 8, 2, 3), new MeshBasicMaterial({ color: 0x36bffa, transparent: true, opacity: .62 }));
        knot.rotation.set(.85, .3, .2); sculpture.add(knot);
        const satellites = [];
        const satelliteMaterial = new MeshPhysicalMaterial({ color: 0xc9f8ff, metalness: .72, roughness: .17, clearcoat: 1, emissive: 0x06384d, emissiveIntensity: .42 });
        for (let i = 0; i < 4; i++) {
          const satellite = new Mesh(new OctahedronGeometry(.105 + (i % 2) * .035, 1), satelliteMaterial);
          satellite.userData.phase = i * Math.PI / 2;
          sculpture.add(satellite); satellites.push(satellite);
        }
        const count = window.innerWidth > 1500 ? 2200 : (window.innerWidth > 1050 ? 1600 : 900);
        const positions = new Float32Array(count * 3), targets = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2, z = Math.random() * 2 - 1, r = 1.45 + Math.random() * 1.55;
          const flat = Math.sqrt(1 - z * z);
          positions[i*3] = Math.cos(a) * flat * r; positions[i*3+1] = z * r; positions[i*3+2] = Math.sin(a) * flat * r;
          const tube = Math.random() * Math.PI * 2, major = 1.5 + Math.random() * .28, minor = .32 + Math.random() * .34;
          targets[i*3] = (major + Math.cos(tube) * minor) * Math.cos(a);
          targets[i*3+1] = Math.sin(tube) * minor;
          targets[i*3+2] = (major + Math.cos(tube) * minor) * Math.sin(a);
        }
        particleGeometry = new BufferGeometry();
        particleGeometry.setAttribute('position', new BufferAttribute(positions, 3));
        particleGeometry.setAttribute('aTarget', new BufferAttribute(targets, 3));
        particleMaterial = new PointsMaterial({ color: 0x6beaff, size: .018, transparent: true, opacity: .7, sizeAttenuation: true, depthWrite: false, blending: AdditiveBlending });
        particleMaterial.onBeforeCompile = shader => {
          shader.uniforms.uTime = { value: 0 }; shader.uniforms.uProgress = { value: 0 }; shader.uniforms.uMouse = { value: { x: 0, y: 0 } };
          shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aTarget;\nuniform float uTime;\nuniform float uProgress;\nuniform vec2 uMouse;');
          shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat formation = smoothstep(0.0, 1.0, uProgress);\ntransformed = mix(position, aTarget, formation);\nfloat pulse = sin(uTime * 0.6 + position.y * 2.0 + position.x) * 0.11;\ntransformed += normalize(transformed + vec3(0.001)) * pulse;\ntransformed.xy += uMouse * 0.075;');
          particleShader = shader;
        };
        scene.add(new Points(particleGeometry, particleMaterial));
        host.classList.add('scene-ready');
        resizeObserver = new ResizeObserver(() => {
          if (!renderer || !camera) return;
          const width = host.clientWidth, height = host.clientHeight;
          camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height, false);
        });
        resizeObserver.observe(host);
        observer = new IntersectionObserver(entries => { inView = entries[0].isIntersecting; onVisibility(); });
        observer.observe(host);
        host.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        document.addEventListener('visibilitychange', onVisibility);
        canvas.addEventListener('webglcontextlost', onContextLost, { passive: false });
        canvas.addEventListener('webglcontextrestored', onContextRestored);
        onScroll();
        function render() {
          frame = 0;
          if (!active || disposed) return;
          if (!reducedMotion) {
            elapsed += .012;
            mouseX += (targetX - mouseX) * .035; mouseY += (targetY - mouseY) * .035;
            scrollProgress += (targetProgress - scrollProgress) * .035;
            sculpture.rotation.y = elapsed * .12 + mouseX * .28 + scrollProgress * .72;
            sculpture.rotation.x += (mouseY * .6 + scrollProgress * .22 - sculpture.rotation.x) * .025;
            sculpture.position.y = Math.sin(elapsed * .48) * .055 - scrollProgress * .14;
            sculpture.scale.setScalar(1 - scrollProgress * .14);
            ringA.rotation.z += .0014; ringB.rotation.y -= .001; wireShell.rotation.y -= .0012;
            knot.rotation.x += .001; knot.rotation.z -= .0013;
            satellites.forEach(item => {
              const orbit = elapsed * .42 + item.userData.phase;
              item.position.set(Math.cos(orbit) * 1.72, Math.sin(orbit * 1.31) * .72, Math.sin(orbit) * 1.38);
              item.rotation.x += .008; item.rotation.y += .011;
            });
            keyLight.position.x = -2.2 + Math.sin(elapsed * .38) * .45;
            rimLight.position.y = -1.5 + Math.cos(elapsed * .31) * .35;
            camera.position.x += (mouseX * .34 + scrollProgress * .26 - camera.position.x) * .018;
            camera.position.y += (-mouseY * .24 - scrollProgress * .1 - camera.position.y) * .018;
            camera.position.z += (5.3 - scrollProgress * .48 - camera.position.z) * .02;
            camera.lookAt(.25 + scrollProgress * .25, 0, 0);
            if (material.userData.shader) { material.userData.shader.uniforms.uTime.value = elapsed; material.userData.shader.uniforms.uProgress.value = scrollProgress; }
            if (particleShader) { particleShader.uniforms.uTime.value = elapsed; particleShader.uniforms.uProgress.value = scrollProgress; particleShader.uniforms.uMouse.value.x = mouseX; particleShader.uniforms.uMouse.value.y = mouseY; }
          }
          renderer.render(scene, camera);
          if (!reducedMotion) frame = requestAnimationFrame(render);
        }
        renderLoop = render;
        if (reducedMotion) renderer.render(scene, camera);
        else if (active && !frame) frame = requestAnimationFrame(render);
      } catch {
        host.classList.remove('scene-ready');
        if (renderer) renderer.dispose();
      }
    }).catch(() => {});
    return () => {
      disposed = true; active = false;
      if (frame) cancelAnimationFrame(frame);
      observer?.disconnect(); resizeObserver?.disconnect(); host.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll);
      document.removeEventListener('visibilitychange', onVisibility); canvas.removeEventListener('webglcontextlost', onContextLost); canvas.removeEventListener('webglcontextrestored', onContextRestored);
      if (scene) scene.traverse(object => { object.geometry?.dispose(); if (Array.isArray(object.material)) object.material.forEach(item => item.dispose()); else object.material?.dispose(); });
      particleGeometry?.dispose(); particleMaterial?.dispose(); renderer?.dispose(); host.classList.remove('scene-ready');
    };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      root.style.setProperty('--hero-parallax', `${Math.min(window.scrollY * 0.055, 34)}px`);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); if (frame) cancelAnimationFrame(frame); root.style.removeProperty('--hero-parallax'); };
  }, []);
  return <canvas className="webgl-scene" aria-hidden="true"/>;
}

function App() {
  const [activePortfolio, setActivePortfolio] = useState('Websites');
  const [menuOpen, setMenuOpen] = useState(false);
  const portfolioCategories = ['Websites', 'Web apps', 'Mobile apps', 'AI agents', 'UGC ads', 'Video', '3D & CGI', 'Branding', 'SEO & marketing'];
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll('.reveal');
    if (reduced || !('IntersectionObserver' in window)) { targets.forEach(item => item.classList.add('visible')); return undefined; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold:.12});
    targets.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  function magnetic(event) {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * .045;
    const y = (event.clientY - rect.top - rect.height / 2) * .08;
    event.currentTarget.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }
  function resetMagnetic(event) { event.currentTarget.style.transform = ''; }

  return <>
    <div className="grain" aria-hidden="true"/>
    <header className="site-header"><div className="shell nav">
      <a className="brand" href="#top" aria-label="KSpark Digital Services home"><span className="brand-mark">K<span>S</span></span><span className="brand-name">KSpark<small>Digital Services</small></span></a>
      <nav id="main-navigation" className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation"><a onClick={()=>setMenuOpen(false)} href="#services">Services</a><a onClick={()=>setMenuOpen(false)} href="#work">Work</a><a onClick={()=>setMenuOpen(false)} href="#partners">For agencies</a><a onClick={()=>setMenuOpen(false)} href="#about">About</a></nav>
      <button className="menu-toggle" type="button" aria-controls="main-navigation" aria-expanded={menuOpen} onClick={()=>setMenuOpen(open=>!open)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '+'}</span></button>
      <a className="nav-cta" href="#contact" onPointerMove={magnetic} onPointerLeave={resetMagnetic}>Start a project <span aria-hidden="true">↗</span></a>
    </div></header>
    <main id="top">
      <section className="hero"><div className="shell hero-grid"><div className="hero-copy-block">
        <div className="eyebrow reveal">Your complete digital growth & technology partner</div>
        <h1 className="reveal"><span className="hero-word" style={{'--word':0}}>From</span> <span className="hero-word" style={{'--word':1}}>ideas</span><br/><span className="hero-word" style={{'--word':2}}>to</span> <em><span className="hero-word" style={{'--word':3}}>digital</span> <span className="hero-word" style={{'--word':4}}>impact.</span></em></h1>
        <p className="hero-description reveal">KSpark connects technology, AI, creative production and digital marketing under one roof—so your next digital move has the right people behind it.</p>
        <div className="hero-actions reveal"><a className="button primary" href="#contact" onPointerMove={magnetic} onPointerLeave={resetMagnetic}>Discuss your project <span aria-hidden="true">↗</span></a><a className="button quiet" href="#services" onPointerMove={magnetic} onPointerLeave={resetMagnetic}>Explore capabilities <span aria-hidden="true">↓</span></a></div>
        <div className="hero-foot reveal"><span><i/>Strategy · Design · Engineering</span><span>One connected partner</span></div>
      </div><div className="visual-stage reveal" role="img" aria-label="Animated KSpark dimensional light sculpture"><div className="stage-grid"/><div className="stage-glow"/><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-fallback"><div className="hero-object"><span>KS</span><i/></div></div><ThreeScene/><div className="hero-chip chip-one">AI / AUTOMATION</div><div className="hero-chip chip-two">DESIGN / BUILD</div><div className="hero-chip chip-three">CREATE / GROW</div><div className="stage-index">DIGITAL / CREATIVE / TECHNOLOGY</div></div></div></section>
      <div className="ticker"><div className="ticker-track"><span>Web & software</span><span>AI automation</span><span>UGC & video</span><span>3D & motion</span><span>SEO & performance</span><span>Creative production</span></div></div>

      <section className="section shell" id="services"><div className="section-head reveal"><div><div className="kicker">Complete digital capabilities</div><h2>One partner.<br/><em>More possibilities.</em></h2></div><p className="section-intro">Start with the challenge in front of you. Bring in the skills you need, with room to connect the work as your business grows.</p></div>
        <div className="services-grid">{services.map((service,index)=><Service key={service.id} service={service} index={index}/>)}</div>
      </section>

      <section className="ugc-feature section" id="creative"><div className="shell feature-grid"><div className="feature-copy reveal"><div className="kicker">Featured capability / 04</div><h2>Creative built<br/>to <em>stop the scroll.</em></h2><p>From the first hook to a set of format-ready edits, KSpark can shape creator-inspired video ad concepts and product stories for social channels.</p><ul className="feature-points"><li>Vertical-first creative direction</li><li>Scripts, hooks and storyboard planning</li><li>Multiple edits and localization options</li></ul><a className="text-link" href={emailLink}>Discuss a creative project <span>↗</span></a></div><div className="creative-stage reveal" aria-label="Illustrative vertical video and editing timeline mockup"><div className="creative-glow"/><div className="creative-phone"><div className="creative-phone-top">KS / CREATIVE STUDY</div><div className="creative-art"><i/><span>YOUR PRODUCT<br/>IN MOTION</span><b>PREVIEW</b></div><div className="creative-caption">Concept preview · sample interface</div><div className="creative-play">▶</div></div><div className="edit-panel"><div className="edit-head">EDIT / SOCIAL CUTS <span>9:16</span></div><div className="edit-ruler">00:00　00:03　00:06　00:09</div><div className="edit-track orange-track"><i/><i/><i/><i/></div><div className="edit-track pale-track"><i/><i/><i/></div><div className="edit-playhead"/></div></div></div></section>

      <section className="section shell" id="work"><div className="section-head reveal"><div><div className="kicker">Selected work</div><h2>Room for work<br/>worth <em>showing.</em></h2></div><p className="section-intro">Approved project examples can be added here. We have not filled this space with invented clients, results or campaign claims.</p></div>
        <div className="portfolio-filters reveal" role="group" aria-label="Portfolio category filter">{portfolioCategories.map(category=><button key={category} className={activePortfolio===category?'active':''} aria-pressed={activePortfolio===category} onClick={()=>setActivePortfolio(category)}>{category}</button>)}</div>
        <div className="portfolio-placeholder reveal"><div className="portfolio-mark"><span>KS</span><i/></div><div><span className="kicker">{activePortfolio} / portfolio slot</span><h3>Approved {activePortfolio.toLowerCase()} work goes here.</h3><p>Replace this clearly marked preview with a KSpark project, approved visuals and verified project details when ready.</p></div><a href={emailLink} aria-label="Email KSpark about portfolio work">↗</a></div>
      </section>

      <section className="industries section"><div className="shell"><div className="section-head reveal"><div><div className="kicker">Built around your market</div><h2>Useful in the<br/><em>real world.</em></h2></div><p className="section-intro">Different industries need different digital tools. We shape the solution around how your customers and teams actually work.</p></div><div className="industry-grid">{industries.map(([name,description],i)=><article className="industry-card reveal" key={name}><span>0{i+1}</span><h3>{name}</h3><p>{description}</p><i aria-hidden="true">↗</i></article>)}</div></div></section>

      <section className="section shell" id="why"><div className="section-head reveal"><div><div className="kicker">Why KSpark</div><h2>Connected thinking.<br/><em>Clear delivery.</em></h2></div><p className="section-intro">Bring one challenge or a bigger ambition. We connect the relevant disciplines around your brief and keep the work understandable from start to finish.</p></div><div className="principles-grid"><article className="principle reveal"><span>01 / Connected</span><h3>Fewer handoffs.</h3><p>Technology, creative and growth teams can work from one shared understanding of your goals.</p></article><article className="principle reveal"><span>02 / Practical</span><h3>Built for use.</h3><p>We focus on experiences and systems that make sense for the people who use them.</p></article><article className="principle reveal"><span>03 / Transparent</span><h3>Scope before claims.</h3><p>Clear conversations about deliverables, assumptions and progress—without invented promises.</p></article></div></section>

      <section className="approach section" id="approach"><div className="shell approach-grid"><div className="approach-copy reveal"><div className="kicker">A straightforward process</div><h2>Good work<br/>moves with<br/><em>purpose.</em></h2><p>Clear steps give each discipline space to do its best work and give you a useful view of what happens next.</p></div><div className="steps">{process.map(([number,title,description])=><article className="step reveal" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><b aria-hidden="true">↗</b></article>)}</div></div></section>

      <section className="business section shell" id="business"><div className="business-panel reveal"><div><div className="kicker">For growing businesses</div><h2>Build the next<br/><em>chapter online.</em></h2><p>Bring your website, software, automation, creative and marketing needs into one conversation. We will help define a practical scope around your priorities.</p><a href={emailLink} className="button primary">Get a consultation <span>↗</span></a></div><div className="business-graphic" aria-hidden="true"><i/><i/><i/><span>IDEA<br/>→<br/>IMPACT</span></div></div></section>

      <section className="partner section" id="partners"><div className="shell partner-grid"><div className="partner-graphic reveal" aria-hidden="true"><div className="partner-ring r1"/><div className="partner-ring r2"/><div className="partner-core">KS</div><span>YOUR TEAM</span><b>KS / DELIVERY</b></div><div className="partner-copy reveal"><div className="kicker">For agencies & partners</div><h2>A capable team<br/>behind <em>your team.</em></h2><p>Extend your delivery capacity with white-label development, AI solutions and creative production support. Working scope, ownership and communication are agreed before a project starts.</p><ul><li>White-label website, software and app development</li><li>AI implementation and automation support</li><li>Video, UGC-style creative and motion production</li><li>Flexible ongoing technical and creative delivery</li></ul><a className="text-link" href={`${emailLink}&body=We%20are%20an%20agency%20interested%20in%20a%20delivery%20partnership.`}>Talk about a partnership <span>↗</span></a></div></div></section>

      <section className="about section shell" id="about"><div className="about-top reveal"><div><div className="kicker">About KSpark</div><h2>Your complete digital<br/><em>growth & technology partner.</em></h2></div><p>KSpark Digital Services brings software engineering, AI automation, creative production and digital marketing into one connected partnership. The right mix depends on your goals, audience and project scope.</p></div><div className="about-capabilities">{['Engineering','Automation','Production','Growth'].map((item,i)=><span key={item}><i>0{i+1}</i>{item}</span>)}</div></section>

      <section className="faq section"><div className="shell faq-grid"><div className="faq-intro reveal"><div className="kicker">Questions, answered</div><h2>Before we<br/><em>get started.</em></h2><p>Have a question that is not here? Send the team a note.</p><a className="text-link" href={emailLink}>{email} <span>↗</span></a></div><div className="faq-list">{faqs.map(([question,answer])=><details className="faq-item reveal" key={question}><summary>{question}<span aria-hidden="true">＋</span></summary><p>{answer}</p></details>)}</div></div></section>

      <section className="contact shell" id="contact"><div className="contact-panel reveal"><div className="kicker">Tell us what you have in mind</div><h2>Let’s make your<br/><em>next move matter.</em></h2><p>Send a short project brief by email. Include the service you need, your goals and any timing or budget guidance you can share. We’ll take it from there.</p><div className="contact-actions"><a className="button primary" href={emailLink} onPointerMove={magnetic} onPointerLeave={resetMagnetic}>Start a project <span aria-hidden="true">↗</span></a><a className="button quiet" href={`mailto:${email}`} onPointerMove={magnetic} onPointerLeave={resetMagnetic}>Email KSpark</a><a className="button whatsapp-inline" href={whatsappLink} target="_blank" rel="noreferrer" onPointerMove={magnetic} onPointerLeave={resetMagnetic}>WhatsApp us <span aria-hidden="true">↗</span></a></div><a className="contact-email" href={`mailto:${email}`}>{email}</a><a className="contact-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp · +1 (510) 507-5556</a><span className="contact-note">Email links open your mail app. WhatsApp opens a chat with KSpark. A website enquiry form can be connected when a form service is selected.</span></div></section>
    </main>
    <footer className="footer"><div className="shell footer-inner reveal"><div className="footer-branding"><span className="footer-brand">KSpark Digital Services</span><span className="footer-note">From ideas to digital impact.</span><a href={`mailto:${email}`}>{email}</a></div><nav aria-label="Footer navigation"><a href="#services">Services</a><a href="#work">Work</a><a href="#partners">For agencies</a><a href="#contact">Contact</a><a href="#top">Back to top ↑</a></nav><span>© {new Date().getFullYear()} KSpark Digital Services</span></div></footer>
    <a className="whatsapp-float" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat with KSpark Digital Services on WhatsApp at plus 1 510 507 5556"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.2A12.5 12.5 0 0 0 5.3 22.1L3.7 28l6.1-1.6A12.5 12.5 0 1 0 16 3.2Zm0 22.6c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.6 1 1-3.5-.2-.4A10.1 10.1 0 1 1 16 25.8Zm5.5-7.6c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2s-.8 1-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.6c.1-.2 0-.4 0-.6s-.7-1.7-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.3 4.7.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.2-.3-.3-.6-.5Z"/></svg><span>Chat on WhatsApp</span></a>
  </>;
}

export default App;
