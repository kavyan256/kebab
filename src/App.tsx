import { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  Flame,
  ChefHat,
  Wheat,
  Sparkles,
  MapPin,
  ArrowRight,
  ChevronDown,
  UtensilsCrossed,
  TreePine,
  Heart,
  Star,
} from 'lucide-react';

// ============================================
// NAVIGATION COMPONENT
// ============================================
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);

      const sections = ['hero', 'gallery', 'philosophy', 'craft', 'kitchen', 'menu', 'world', 'jharkhand', 'reserve'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'nav-solid py-4' : 'nav-blend py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        {/* Logo - Dual Identity */}
        <div className="flex items-center gap-4">
          <button onClick={() => scrollTo('hero')} className="group flex items-center gap-2">
            <span className="font-fraunces text-xl font-bold text-cream">
              Dishum
            </span>
            <span className="font-fraunces text-xl text-turmeric">×</span>
            <span className="font-fraunces text-xl font-bold text-cream">
              Kebabecue
            </span>
          </button>
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          <button
            onClick={() => scrollTo('jharkhand')}
            className={`text-sm font-semibold tracking-wide uppercase transition-colors ${
              activeSection === 'jharkhand' ? 'text-dishum' : 'text-cream/70 hover:text-cream'
            }`}
          >
            Dishum
          </button>
          <button
            onClick={() => scrollTo('world')}
            className={`text-sm font-semibold tracking-wide uppercase transition-colors ${
              activeSection === 'world' ? 'text-kebabecue' : 'text-cream/70 hover:text-cream'
            }`}
          >
            Kebabecue
          </button>
          <button
            onClick={() => scrollTo('kitchen')}
            className={`text-sm font-semibold tracking-wide uppercase transition-colors ${
              activeSection === 'kitchen' ? 'text-turmeric' : 'text-cream/70 hover:text-cream'
            }`}
          >
            Our Kitchen
          </button>
          <button
            onClick={() => scrollTo('craft')}
            className={`text-sm font-semibold tracking-wide uppercase transition-colors ${
              activeSection === 'craft' ? 'text-turmeric' : 'text-cream/70 hover:text-cream'
            }`}
          >
            Craftsmanship
          </button>
          <button
            onClick={() => scrollTo('menu')}
            className={`text-sm font-semibold tracking-wide uppercase transition-colors ${
              activeSection === 'menu' ? 'text-turmeric' : 'text-cream/70 hover:text-cream'
            }`}
          >
            Menu
          </button>
          <button
            onClick={() => scrollTo('reserve')}
            className="btn btn-primary text-sm px-6 py-2"
          >
            Reserve
          </button>
        </div>
      </div>
    </nav>
  );
}

// ============================================
// PROGRESS BAR - CHARCOAL ROD
// ============================================
function ProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress((scrollTop / docHeight) * 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="progress-charcoal"
      style={{ width: `${progress}%` }}
    />
  );
}

// ============================================
// VISUAL STORY STRIP
// ============================================
function VisualStoryStrip() {
  const photos = [
    {
      src: '/photos/01.jpeg',
      alt: 'Dishum kitchen and plating scene',
      title: 'The hearth',
      text: 'Fire, hands, and the first pass at the plate.',
    },
    {
      src: '/photos/02.jpeg',
      alt: 'Close-up of ingredients and spices',
      title: 'The pantry',
      text: 'Spices, marinades, and ingredients handled in-house.',
    },
    {
      src: '/photos/03.jpeg',
      alt: 'Finished dish on a dark table',
      title: 'The table',
      text: 'What arrives after the flame has done its work.',
    },
  ];

  return (
    <section id="gallery" className="relative py-24 lg:py-32 bg-char-2 overflow-hidden">
      <div className="absolute inset-0 texture-linen opacity-70" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-end mb-12 lg:mb-16">
          <div>
            <p className="font-manrope text-xs md:text-sm tracking-[0.22em] uppercase text-turmeric mb-5">
              Photo story
            </p>
            <h2 className="font-fraunces text-display-sm lg:text-display-md font-bold text-cream max-w-xl">
              A few frames before the meal
            </h2>
          </div>
          <p className="text-cream/68 text-base lg:text-lg leading-relaxed max-w-2xl lg:justify-self-end">
            Drop your photos into <span className="text-cream">public/photos/</span> as
            <span className="text-cream"> 01.jpg</span>, <span className="text-cream">02.jpg</span>,
            and <span className="text-cream">03.jpg</span>. This section is already wired to hold them.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 group relative overflow-hidden rounded-[2rem] min-h-[28rem] lg:min-h-[42rem] bg-gradient-to-br from-dishum/30 via-char-50 to-char">
            <img
              src={photos[0].src}
              alt={photos[0].alt}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-char via-char/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 lg:p-10">
              <div className="max-w-xl">
                <p className="font-manrope text-xs tracking-[0.18em] uppercase text-turmeric mb-3">
                  {photos[0].title}
                </p>
                <p className="font-editorial text-2xl lg:text-3xl text-cream italic">
                  {photos[0].text}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid gap-6">
            {photos.slice(1).map((photo) => (
              <article
                key={photo.title}
                className="group relative overflow-hidden rounded-[1.75rem] min-h-[13.5rem] lg:min-h-[19rem] bg-char-50 border border-cream/5"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-char via-char/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 lg:p-8">
                  <p className="font-manrope text-xs tracking-[0.18em] uppercase text-turmeric mb-2">
                    {photo.title}
                  </p>
                  <p className="font-editorial text-xl lg:text-2xl text-cream italic">
                    {photo.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// HERO
// ============================================
function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0.4, 7.5);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const keyLight = new THREE.PointLight(0xffb15f, 5.5, 20);
    keyLight.position.set(3, 3, 4);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xff6b35, 2.2, 20);
    fillLight.position.set(-4, -1, 3);
    scene.add(fillLight);

    scene.add(new THREE.HemisphereLight(0xf3e6d3, 0x22140d, 2.4));
    scene.add(new THREE.AmbientLight(0x66442f, 1.25));

    const skewerGroup = new THREE.Group();
    skewerGroup.position.set(1.85, 0.35, 0);
    scene.add(skewerGroup);

    const chunkMeshes: THREE.Mesh[] = [];

    const rod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 6, 12),
      new THREE.MeshStandardMaterial({
        color: 0xe1b36f,
        emissive: 0x4d2b10,
        emissiveIntensity: 0.3,
        metalness: 0.45,
        roughness: 0.38,
      })
    );
    rod.rotation.z = Math.PI / 2;
    skewerGroup.add(rod);

    const materials = [
      new THREE.MeshStandardMaterial({ color: 0xc95a33, emissive: 0x381008, emissiveIntensity: 0.8, roughness: 0.58, metalness: 0.05 }),
      new THREE.MeshStandardMaterial({ color: 0xff6f45, emissive: 0x4d1508, emissiveIntensity: 0.9, roughness: 0.42, metalness: 0.05 }),
      new THREE.MeshStandardMaterial({ color: 0xfff1d0, emissive: 0x4d3515, emissiveIntensity: 0.35, roughness: 0.3, metalness: 0.03 }),
      new THREE.MeshStandardMaterial({ color: 0x6d2e18, emissive: 0x120603, emissiveIntensity: 0.55, roughness: 0.86, metalness: 0.02 }),
    ];

    const chunkPositions = [-2.4, -1.15, 0.1, 1.25, 2.4];
    chunkPositions.forEach((position, index) => {
      const size = 0.62 + Math.random() * 0.15;
      const chunk = new THREE.Mesh(
        new THREE.IcosahedronGeometry(size, 0),
        materials[index % materials.length]
      );
      chunk.position.x = position;
      chunk.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      skewerGroup.add(chunk);
      chunkMeshes.push(chunk);
    });

    const particleCount = 90;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let index = 0; index < particleCount; index += 1) {
      particlePositions[index * 3] = (Math.random() - 0.5) * 10;
      particlePositions[index * 3 + 1] = (Math.random() - 0.5) * 6 - 1;
      particlePositions[index * 3 + 2] = (Math.random() - 0.5) * 6;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xffb15f,
      size: 0.065,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    let targetRotationY = 0;
    let currentRotationY = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let animationFrameId = 0;

    const onMouseMove = (event: MouseEvent) => {
      const pointerX = event.clientX / window.innerWidth - 0.5;
      targetRotationY = pointerX * 0.6;
    };

    const animate = () => {
      animationFrameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!reduceMotion) {
        currentRotationY += (targetRotationY - currentRotationY) * 0.04;
        skewerGroup.rotation.x = currentRotationY;
        skewerGroup.rotation.z = Math.PI / 16 + Math.sin(elapsed * 0.4) * 0.03;
        skewerGroup.rotation.x += Math.sin(elapsed * 0.3) * 0.02;

        const positions = particleGeometry.attributes.position.array as Float32Array;
        for (let index = 0; index < particleCount; index += 1) {
          positions[index * 3 + 1] += 0.006;
          if (positions[index * 3 + 1] > 4) {
            positions[index * 3 + 1] = -3;
          }
        }

        particleGeometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', resize);

    resize();
    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrameId);
      particleGeometry.dispose();
      particleMaterial.dispose();
      chunkMeshes.forEach((chunk) => chunk.geometry.dispose());
      materials.forEach((material) => material.dispose());
      rod.geometry.dispose();
      rod.material.dispose();
      renderer.dispose();
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" ref={heroRef} className="relative min-h-screen overflow-hidden bg-char">
      <div className="absolute inset-0 bg-hero-gradient opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(226,101,43,0.08),transparent_28%),radial-gradient(circle_at_15%_85%,rgba(35,92,83,0.12),transparent_28%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 z-0 h-full w-full opacity-100" aria-hidden="true" />

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-3xl px-6 lg:px-12 pt-24 lg:pt-20 text-left ml-0 mr-auto lg:pl-16 xl:pl-24">
          <div className="flex items-center justify-start gap-3 mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '0.25s', animationFillMode: 'forwards' }}>
            <div className="h-px w-8 bg-turmeric/70" />
            <span className="font-manrope text-xs md:text-sm tracking-[0.18em] uppercase text-turmeric">
              Fire is not a garnish
            </span>
            <div className="h-px w-8 bg-turmeric/70" />
          </div>

          <h1
            className="font-fraunces text-display-lg font-bold text-cream mb-6 opacity-0 animate-slide-up"
            style={{ animationDelay: '0.45s', animationFillMode: 'forwards' }}
          >
            Fire is the
            <br />
            recipe.
          </h1>

          <p
            className="font-editorial text-2xl lg:text-3xl text-cream/90 italic opacity-0 animate-slide-up"
            style={{ animationDelay: '0.65s', animationFillMode: 'forwards' }}
          >
            Two kitchens. One table. No shortcuts.
          </p>

          <p
            className="mt-6 text-cream/72 max-w-2xl text-lg lg:text-xl leading-relaxed opacity-0 animate-slide-up"
            style={{ animationDelay: '0.85s', animationFillMode: 'forwards' }}
          >
            Dishum preserves forgotten recipes from Jharkhand using modern hospitality.
            Kebabecue explores live-fire cooking from around the world. Together they
            celebrate tradition, craftsmanship, and fire.
          </p>

          <div
            className="mt-10 flex items-center justify-start gap-4 flex-wrap opacity-0 animate-slide-up"
            style={{ animationDelay: '1.05s', animationFillMode: 'forwards' }}
          >
            <button className="btn btn-primary" onClick={() => scrollTo('menu')}>
              View Menu
            </button>
            <button className="btn btn-ghost" onClick={() => scrollTo('reserve')}>
              Reserve Table
            </button>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 opacity-0 animate-slide-up"
        style={{ animationDelay: '1.35s', animationFillMode: 'forwards' }}
      >
        <span className="font-manrope text-xs tracking-[0.15em] uppercase text-cream/55">
          Explore
        </span>
        <ChevronDown className="h-5 w-5 text-turmeric animate-bounce" />
      </div>
    </section>
  );
}

// ============================================
// PHILOSOPHY SECTION - MASSIVE TYPOGRAPHY
// ============================================
function Philosophy() {
  return (
    <section id="philosophy" className="relative py-32 lg:py-48 bg-char overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-24">
          <p className="font-manrope text-sm tracking-[0.2em] uppercase text-turmeric mb-8">
            Our Philosophy
          </p>
        </div>

        {/* Massive Typography */}
        <div className="relative">
          <h2 className="font-fraunces text-massive text-char-50 leading-none tracking-tight select-none">
            NOTHING
          </h2>
          <div className="relative -mt-4 lg:-mt-8">
            <h2 className="font-fraunces text-massive text-char-50 leading-none tracking-tight select-none">
              COMES
            </h2>
          </div>
          <div className="relative -mt-4 lg:-mt-8">
            <h2 className="font-fraunces text-massive text-char-50 leading-none tracking-tight select-none">
              FROM
            </h2>
          </div>
          <div className="relative -mt-4 lg:-mt-8">
            <h2 className="font-fraunces text-massive text-cream leading-none tracking-tight">
              FACTORY.
            </h2>
          </div>
        </div>

        {/* Follow-up statements */}
        <div className="mt-16 lg:mt-24 text-center">
          <p className="font-editorial text-2xl lg:text-3xl text-cream/80 italic">
            Every bread. Every sauce. Every pickle.
          </p>
          <p className="font-fraunces text-3xl lg:text-5xl text-turmeric mt-4 font-semibold">
            Made in-house.
          </p>
        </div>

        {/* Philosophy points */}
        <div className="mt-24 lg:mt-32 grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {[
            { text: 'No frozen marinades.', icon: Sparkles },
            { text: 'No bottled sauces.', icon: UtensilsCrossed },
            { text: 'No shortcuts.', icon: Flame },
          ].map((item, i) => (
            <div key={i} className="philosophy-item">
              <div className="flex items-center gap-4">
                <item.icon className="w-6 h-6 text-dishum-terracotta" />
                <p className="font-manrope text-xl lg:text-2xl text-cream">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 lg:mt-24 text-center">
          <p className="font-editorial text-xl lg:text-2xl text-cream/70 italic">
            Every bread baked fresh.
          </p>
          <p className="font-editorial text-xl lg:text-2xl text-cream/70 italic mt-2">
            Every pickle fermented in-house.
          </p>
          <p className="font-editorial text-xl lg:text-2xl text-cream/70 italic mt-2">
            Every spice roasted by hand.
          </p>
          <p className="font-fraunces text-2xl lg:text-3xl text-kebabecue mt-8 font-semibold">
            Fire decides when the food is ready.<br />Not a timer.
          </p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-40 h-40 rounded-full bg-gradient-radial from-dishum/10 to-transparent blur-3xl" />
      <div className="absolute bottom-20 left-10 w-60 h-60 rounded-full bg-gradient-radial from-kebabecue/10 to-transparent blur-3xl" />
    </section>
  );
}

// ============================================
// CRAFTSMANSHIP SECTION
// ============================================
function Craftsmanship() {
  const crafts = [
    {
      title: 'House-made Breads',
      description: 'Baked fresh every hour in our tandoor. Naan, roti, paratha — each one hand-stretched and blistered over live flames.',
      icon: Wheat,
      gradient: 'from-dishum-clay/30 to-dishum-terracotta/10',
    },
    {
      title: 'House-ground Spices',
      description: 'Whole spices roasted on cast iron, cooled, then stone-ground daily. The aroma tells you breakfast is ready.',
      icon: Sparkles,
      gradient: 'from-kebabecue/30 to-dishum/10',
    },
    {
      title: 'Fresh Marinades',
      description: 'Yogurt from local dairies. Ginger and garlic pressed by hand. Chilies soaked overnight. Never from a bucket.',
      icon: ChefHat,
      gradient: 'from-dishum/30 to-turmeric/10',
    },
    {
      title: 'Handcrafted Pickles',
      description: 'Seasonal vegetables, sun-ripened mangoes, wild lemons — preserved in mustard oil with family spice recipes.',
      icon: UtensilsCrossed,
      gradient: 'from-turmeric/30 to-dishum-clay/10',
    },
    {
      title: 'House-made Sausages',
      description: 'Meat ground on-site, seasoned with our blends, cased by hand. Links you can only find here.',
      icon: Flame,
      gradient: 'from-kebabecue/30 to-chili/10',
    },
    {
      title: 'Desserts Made Daily',
      description: 'Phirni slow-cooked for hours. Gulab jamun rolled each morning. Saffron sourced from Kashmir.',
      icon: Star,
      gradient: 'from-dishum-clay/30 to-turmeric/10',
    },
  ];

  return (
    <section id="craft" className="relative py-32 lg:py-48 bg-char-2 overflow-hidden">
      <div className="absolute inset-0 texture-linen" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20 lg:mb-32">
          <p className="font-manrope text-sm tracking-[0.2em] uppercase text-turmeric mb-6">
            Everything Starts Here
          </p>
          <h2 className="font-fraunces text-display-sm lg:text-display-md font-bold text-cream">
            Craftsmanship
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {crafts.map((craft, i) => (
            <div
              key={i}
              className={`group relative p-8 lg:p-10 rounded-2xl bg-gradient-to-br ${craft.gradient} border border-cream/5 backdrop-blur-sm
                         transition-all duration-500 hover:border-turmeric/30 hover:shadow-ember-sm`}
            >
              <div className="flex items-start gap-4 mb-4">
                <craft.icon className="w-8 h-8 text-turmeric flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" />
                <h3 className="font-fraunces text-2xl font-semibold text-cream">{craft.title}</h3>
              </div>
              <p className="text-cream/70 leading-relaxed">{craft.description}</p>

              {/* Subtle charcoal glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                   style={{
                     background: 'radial-gradient(circle at 50% 100%, rgba(226, 101, 43, 0.1) 0%, transparent 70%)',
                   }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// KITCHEN JOURNEY - HORIZONTAL SCROLL
// ============================================
function KitchenJourney() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollRef.current) return;
      const scrollLeft = scrollRef.current.scrollLeft;
      const stageWidth = scrollRef.current.scrollWidth / 5;
      setActiveStage(Math.round(scrollLeft / stageWidth));
    };

    const el = scrollRef.current;
    el?.addEventListener('scroll', handleScroll);
    return () => el?.removeEventListener('scroll', handleScroll);
  }, []);

  const stages = [
    {
      title: 'Clay Oven',
      subtitle: 'The Tandoor',
      description: 'Our tandoors are made by hand in Rajasthan, seasoned for weeks before they touch your first naan. At 450°C, the clay walls blister and puff dough in seconds.',
      icon: Flame,
      color: 'dishum',
    },
    {
      title: 'Charcoal Grill',
      subtitle: 'The Sigdi',
      description: 'Coals from sustainable forests. No gas, no electricity. The grill marks you see? They are from real fire. The smoke you smell? That is dinner.',
      icon: Flame,
      color: 'kebabecue',
    },
    {
      title: 'Shawarma Spit',
      subtitle: 'The Vertical Flame',
      description: 'Marinated meat stacked high, slowly rotating, shaved crisp on the outside, tender within. A tradition from the Levant, now a local favorite.',
      icon: Flame,
      color: 'kebabecue',
    },
    {
      title: 'Open Kitchen',
      subtitle: 'Transparency',
      description: 'Watch the skewers turn. See the flames lick. Smell the charcoal. Every dish prepared in front of you, no walls, no secrets.',
      icon: ChefHat,
      color: 'turmeric',
    },
    {
      title: 'Your Table',
      subtitle: 'Finally',
      description: 'Four minutes from fire to plate. That is the rule. Not a guideline — a promise. Fire does not wait, and neither should you.',
      icon: UtensilsCrossed,
      color: 'dishum',
    },
  ];

  return (
    <section id="kitchen" className="relative py-32 bg-char overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <p className="font-manrope text-sm tracking-[0.2em] uppercase text-turmeric mb-6">
          The Journey
        </p>
        <h2 className="font-fraunces text-display-sm lg:text-display-md font-bold text-cream">
          Show the Kitchen
        </h2>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto hide-scrollbar px-6 lg:px-12 pb-12"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {stages.map((stage, i) => (
          <div
            key={i}
            className={`flex-shrink-0 w-[85vw] max-w-[500px] rounded-3xl p-10 lg:p-12 transition-all duration-500
                       ${activeStage === i ? 'scale-105 bg-gradient-to-br from-char-50 to-char' : 'bg-char-2'}
                       border ${activeStage === i ? 'border-turmeric/30' : 'border-cream/5'}
                       hover:border-turmeric/20`}
            style={{ scrollSnapAlign: 'center' }}
          >
            <div className="flex items-center gap-3 mb-6">
              <stage.icon className={`w-8 h-8 ${
                stage.color === 'dishum' ? 'text-dishum' :
                stage.color === 'kebabecue' ? 'text-kebabecue' :
                'text-turmeric'
              }`} />
              <span className="font-manrope text-xs tracking-[0.15em] uppercase text-cream/50">
                Stage {i + 1}
              </span>
            </div>

            <h3 className="font-fraunces text-3xl lg:text-4xl font-bold text-cream mb-2">
              {stage.title}
            </h3>
            <p className="font-editorial text-xl text-cream/80 italic mb-8">
              {stage.subtitle}
            </p>
            <p className="text-cream/70 leading-relaxed">
              {stage.description}
            </p>

            {/* Connection arrow */}
            {i < stages.length - 1 && (
              <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 z-10">
                <ArrowRight className="w-6 h-6 text-turmeric/30" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Stage indicators */}
      <div className="flex justify-center gap-3 mt-8">
        {stages.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === activeStage ? 'w-8 bg-turmeric' : 'bg-cream/30'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

// ============================================
// MENU CATEGORY PANELS
// ============================================
function MenuCategories() {
  const categories = [
    {
      name: 'TRIBAL PLATTERS',
      subtitle: 'Jharkhand Heritage',
      description: 'Rugra, dhuska, handia traditions served as never before — honoring the roots.',
      brand: 'dishum',
    },
    {
      name: 'KEBABS',
      subtitle: 'Charcoal Classics',
      description: 'Seekh, boti, galouti — each skewer turned by hand over live coals.',
      brand: 'kebabecue',
    },
    {
      name: 'SHAWARMA',
      subtitle: 'Mediterranean Fire',
      description: 'Slow-spun lamb and chicken, shaved crisp, wrapped warm.',
      brand: 'kebabecue',
    },
    {
      name: 'BURGERS',
      subtitle: 'Fire-Cooked',
      description: 'House-ground patties, charcoal-seared, on brioche made this morning.',
      brand: 'kebabecue',
    },
    {
      name: 'HANDMADE BREADS',
      subtitle: 'From the Tandoor',
      description: 'Naan, kulcha, paratha — blistered, buttered, brought to your table hot.',
      brand: 'dishum',
    },
    {
      name: 'DESSERTS',
      subtitle: 'Sweet Endings',
      description: 'Phirni slow-cooked for hours. Gulab jamun rolled each morning.',
      brand: 'dishum',
    },
  ];

  return (
    <section id="menu" className="relative py-32 bg-char">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <p className="font-manrope text-sm tracking-[0.2em] uppercase text-turmeric mb-6">
            Fire-Kissed
          </p>
          <h2 className="font-fraunces text-display-sm lg:text-display-md font-bold text-cream mb-6">
            The Menu
          </h2>
          <p className="font-editorial text-xl lg:text-2xl text-cream/70 italic max-w-2xl mx-auto">
            Every category tells a story. Hover to feel the embers glow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="category-panel group relative h-64 lg:h-80 cursor-pointer"
              style={{
                background: cat.brand === 'dishum'
                  ? 'linear-gradient(135deg, #3a2818, #8b6f47)'
                  : 'linear-gradient(135deg, #1a1410, #3d2d20, #4a3020)',
              }}
            >
              {/* Smoke wisp effect */}
              <div className="smoke-wisp" />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <div className="flex items-center gap-2 mb-2">
                  <Star className={`w-4 h-4 ${
                    cat.brand === 'dishum' ? 'text-dishum-brass' : 'text-kebabecue-ember'
                  }`} />
                  <span className={`font-manrope text-xs tracking-[0.1em] uppercase ${
                    cat.brand === 'dishum' ? 'text-dishum-brass' : 'text-kebabecue'
                  }`}>
                    {cat.brand === 'dishum' ? 'Dishum' : 'Kebabecue'}
                  </span>
                </div>

                <h3 className="font-fraunces text-3xl font-bold text-cream mb-1 group-hover:transform group-hover:-translate-y-1 transition-transform duration-300">
                  {cat.name}
                </h3>
                <p className="font-editorial text-lg text-cream/80 italic mb-4">
                  {cat.subtitle}
                </p>
                <p className="text-cream/60 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {cat.description}
                </p>

                <div className="mt-4 flex items-center gap-2 text-cream/50 group-hover:text-turmeric transition-colors duration-300">
                  <span className="font-manrope text-sm">Explore</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>

              {/* Ember glow effect */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-kebabecue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// WORLD MAP - KEBABECUE
// ============================================
function WorldMap() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  const regions = [
    {
      id: 'india',
      name: 'India',
      dishes: ['Tandoori Kebabs', 'Seekh Boti', 'Lamb Rigan'],
      position: { top: '40%', left: '65%' },
    },
    {
      id: 'middleeast',
      name: 'Middle East',
      dishes: ['Shawarma', 'Fatayer', 'Kofta'],
      position: { top: '35%', left: '55%' },
    },
    {
      id: 'mediterranean',
      name: 'Mediterranean',
      dishes: ['Gyros', 'Souvlaki', 'Grilled Octopus'],
      position: { top: '30%', left: '48%' },
    },
    {
      id: 'eastasia',
      name: 'East Asia',
      dishes: ['Yakitori', 'Bulgogi', 'Char Siu'],
      position: { top: '35%', left: '80%' },
    },
    {
      id: 'latinamerica',
      name: 'Latin America',
      dishes: ['Anticucho', 'Churrasco', 'Carne Asada'],
      position: { top: '65%', left: '20%' },
    },
  ];

  const activeRegionData = regions.find(r => r.id === activeRegion);

  return (
    <section id="world" className="relative py-32 bg-char-2 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-manrope text-sm tracking-[0.2em] uppercase text-kebabecue mb-6">
              Kebabecue
            </p>
            <h2 className="font-fraunces text-display-sm lg:text-display-md font-bold text-cream mb-8">
              Around the World<br />
              <span className="text-kebabecue">One Fire</span>
            </h2>
            <p className="text-cream/70 text-lg leading-relaxed mb-8">
              Our menu travels across continents without leaving the grill.
              Hover over the regions to explore the fire-kissed traditions we honor.
            </p>

            {activeRegionData && (
              <div className="bg-char rounded-2xl p-6 border border-kebabecue/20 animate-scale-in">
                <h3 className="font-fraunces text-2xl font-semibold text-cream mb-4">
                  {activeRegionData.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {activeRegionData.dishes.map((dish, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 rounded-full bg-kebabecue/10 text-kebabecue text-sm"
                    >
                      {dish}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* World Map */}
          <div className="relative h-[400px] lg:h-[500px]">
            {/* Simplified world map background */}
            <svg
              viewBox="0 0 800 400"
              className="w-full h-full opacity-20"
              style={{ filter: 'drop-shadow(0 0 10px rgba(226, 101, 43, 0.3))' }}
            >
              {/* Continents as simplified shapes */}
              <ellipse cx="150" cy="200" rx="100" ry="120" fill="#3d3d3d" />
              <ellipse cx="250" cy="150" rx="80" ry="60" fill="#3d3d3d" />
              <ellipse cx="400" cy="160" rx="120" ry="80" fill="#3d3d3d" />
              <ellipse cx="550" cy="180" rx="100" ry="100" fill="#3d3d3d" />
              <ellipse cx="700" cy="200" rx="80" ry="80" fill="#3d3d3d" />
            </svg>

            {/* Interactive Region Points */}
            {regions.map((region) => (
              <button
                key={region.id}
                className={`absolute w-20 h-20 rounded-full flex items-center justify-center
                           transition-all duration-300 cursor-pointer
                           ${activeRegion === region.id
                             ? 'bg-kebabecue/30 scale-125 shadow-ember'
                             : 'bg-kebabecue/10 hover:bg-kebabecue/20'}`}
                style={{
                  top: region.position.top,
                  left: region.position.left,
                  transform: 'translate(-50%, -50%)',
                }}
                onClick={() => setActiveRegion(region.id)}
                onMouseEnter={() => setActiveRegion(region.id)}
              >
                <MapPin className={`w-6 h-6 ${
                  activeRegion === region.id ? 'text-kebabecue' : 'text-kebabecue/70'
                }`} />
                <span className={`absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap
                                font-manrope text-xs uppercase tracking-wide ${
                                  activeRegion === region.id ? 'text-cream' : 'text-cream/50'
                                }`}>
                  {region.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// JHARKHAND SECTION
// ============================================
function JharkhandHeritage() {
  const ingredients = [
    {
      name: 'Mahua',
      description: 'The sacred forest flower. Fermented into traditional drinks, distilled into spirit, cooked into sweets.',
      color: 'dishum',
    },
    {
      name: 'Koinar',
      description: 'Wild leaf greens from tribal lands. Sautéed with garlic and mustard oil, earthy and nutrient-rich.',
      color: 'teal',
    },
    {
      name: 'Rugra',
      description: 'A mushroom that grows wild in Jharkhand forests during monsoon. Earthy, meaty, once tasted, never forgotten.',
      color: 'dishum-terracotta',
    },
    {
      name: 'Dhuska',
      description: 'Rice and lentil batter fried in mustard oil — Jharkhand street food at its finest, now on your plate.',
      color: 'turmeric',
    },
    {
      name: 'Handia',
      description: 'Rice fermented with ranu tablet, a tribal tradition spanning millennia. Drinkable history.',
      color: 'dishum-clay',
    },
    {
      name: 'Forest Herbs',
      description: 'Thethri, sarai, putka — gathered by tribal communities, bringing forgotten flavors to modern tables.',
      color: 'teal',
    },
  ];

  return (
    <section id="jharkhand" className="relative py-32 bg-char overflow-hidden">
      {/* Tribal pattern overlay */}
      <div className="absolute inset-0 tribal-pattern opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
          <div>
            <p className="font-manrope text-sm tracking-[0.2em] uppercase text-dishum mb-6">
              Dishum
            </p>
            <h2 className="font-fraunces text-display-sm lg:text-display-md font-bold text-cream mb-8">
              Jharkhand
              <br />
              <span className="text-dishum">Heritage</span>
            </h2>
            <p className="text-cream/70 text-lg leading-relaxed">
              Before the railways, before the mines, before the cities — there were forests,
              hills, and tribal communities who knew what the land could feed them.
              Dishum brings those traditions to your table.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full border-2 border-dishum/30 flex items-center justify-center">
              <div className="absolute inset-4 rounded-full border border-dishum/20" />
              <div className="absolute inset-8 rounded-full border border-dishum/10" />
              <TreePine className="w-20 h-20 text-dishum" />
              <p className="absolute -bottom-12 font-editorial text-xl text-cream/80 italic text-center">
                Traditional Ingredients
              </p>
            </div>
          </div>
        </div>

        {/* Ingredient cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-24">
          {ingredients.map((ing, i) => (
            <div
              key={i}
              className="ingredient-card group p-8 cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-3 h-3 rounded-full ${
                  ing.color === 'dishum' ? 'bg-dishum' :
                  ing.color === 'teal' ? 'bg-teal' :
                  ing.color === 'dishum-terracotta' ? 'bg-dishum-terracotta' :
                  ing.color === 'turmeric' ? 'bg-turmeric' :
                  'bg-dishum-clay'
                }`} />
                <h3 className="font-fraunces text-2xl font-semibold text-cream group-hover:text-dishum transition-colors duration-300">
                  {ing.name}
                </h3>
              </div>
              <p className="text-cream/60 leading-relaxed group-hover:text-cream/80 transition-colors duration-300">
                {ing.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// RESERVE CTA
// ============================================
function ReserveCTA() {
  return (
    <section id="reserve" className="relative py-48 bg-char overflow-hidden">
      {/* Fire animation background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-gradient-radial from-kebabecue/20 via-kebabecue/5 to-transparent blur-3xl animate-charcoal" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-gradient-radial from-dishum/20 via-dishum/5 to-transparent blur-3xl animate-charcoal" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <p className="font-editorial text-2xl text-cream/80 italic mb-8">
          Two culinary worlds.
        </p>
        <h2 className="font-fraunces text-display-lg font-bold text-cream mb-4">
          One table.
        </h2>
        <p className="font-fraunces text-4xl lg:text-5xl text-turmeric font-semibold mb-16">
          Dishum × Kebabecue
        </p>

        <button className="btn btn-primary text-lg px-12 py-5">
          Reserve Your Seat
        </button>

        <p className="mt-12 text-cream/50 font-manrope text-sm tracking-wide">
          Open daily, 5pm till the coals go out
        </p>
      </div>

      {/* Ember particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="ember-particle"
            style={{
              left: `${10 + i * 10}%`,
              bottom: '10%',
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
}

// ============================================
// FOOTER
// ============================================
function Footer() {
  return (
    <footer className="py-16 bg-char-2 border-t border-cream/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-fraunces text-xl font-bold text-cream">Dishum</span>
              <span className="text-turmeric">×</span>
              <span className="font-fraunces text-xl font-bold text-cream">Kebabecue</span>
            </div>
            <p className="text-cream/60 text-sm leading-relaxed">
              Two kitchens sharing one philosophy — fire, tradition, and craftsmanship.
            </p>
          </div>

          <div>
            <h4 className="font-manrope text-sm uppercase tracking-wide text-turmeric mb-4">Hours</h4>
            <p className="text-cream/60 text-sm">
              Dinner: 5pm – 11pm<br />
              Late Night: Fri & Sat till 1am<br />
              Closed Mondays
            </p>
          </div>

          <div>
            <h4 className="font-manrope text-sm uppercase tracking-wide text-turmeric mb-4">Visit</h4>
            <p className="text-cream/60 text-sm">
              Two Kitchens, One Address<br />
              Fire Street, Kitchen Lane<br />
              City, State 00000
            </p>
          </div>

          <div>
            <h4 className="font-manrope text-sm uppercase tracking-wide text-turmeric mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="text-cream/60 hover:text-turmeric transition-colors">Instagram</a>
              <a href="#" className="text-cream/60 hover:text-turmeric transition-colors">Reserve</a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-cream/10 flex flex-wrap justify-between items-center gap-4">
          <p className="text-cream/40 text-sm">
            © 2024 Dishum × Kebabecue. Fire decides when it's ready.
          </p>
          <div className="flex items-center gap-2 text-cream/40 text-sm">
            <Heart className="w-4 h-4 text-dishum" />
            <span>Crafted with fire</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================
// MAIN APP
// ============================================
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for smooth entry
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-char flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-8">
            <div className="absolute inset-0 rounded-full border-2 border-cream/20" />
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-kebabecue animate-spin" />
            <Flame className="absolute inset-0 m-auto w-8 h-8 text-kebabecue animate-pulse" />
          </div>
          <p className="font-fraunces text-xl text-cream/60">Fire is building...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-char text-cream overflow-x-hidden">
      <ProgressBar />
      <Navigation />
      <Hero />
      <VisualStoryStrip />
      <Philosophy />
      <Craftsmanship />
      <KitchenJourney />
      <MenuCategories />
      <WorldMap />
      <JharkhandHeritage />
      <ReserveCTA />
      <Footer />
    </div>
  );
}

export default App;
