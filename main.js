
// ── Home Slideshow Logic ─────────────────
function initHomeSlider() {
  const slides = document.querySelectorAll('.home-slide');
  if (slides.length <= 1) return;

  let currentIndex = 0;
  setInterval(() => {
    slides[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % slides.length;
    slides[currentIndex].classList.add('active');
  }, 4000); // Change image every 4 seconds
}
document.addEventListener('DOMContentLoaded', initHomeSlider);

// ── SPA Router ──────────────────────────────
function handleRoute() {
  const hash = window.location.hash || '#home';
  
  // Hide all views
  document.querySelectorAll('.view').forEach(el => {
    el.style.display = 'none';
    el.classList.remove('active-view');
  });
  
  // Show target view
  const target = document.querySelector(hash);
  if (target) {
    target.style.display = 'block';
    setTimeout(() => target.classList.add('active-view'), 10);
    window.scrollTo(0, 0);
  }

  // Update active states in sidebar
  document.querySelectorAll('.sb-list a, .mobile-nav a, .sb-group-label, .sb-info a').forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === hash) {
      a.classList.add('active');
    }
  });

  if (hash === '#home' && typeof resizeHomeCanvas === 'function') {
    resizeHomeCanvas();
  }
}

window.addEventListener('hashchange', handleRoute);
window.addEventListener('DOMContentLoaded', handleRoute);

// 3D Canvas removed per user request
// ── Image fade-in on load ────────────────────
document.querySelectorAll(
  '.img-wrap img, .img-grid-2 img, .about-portrait img'
).forEach(img => {
  img.style.opacity = '0';
  const show = () => { img.style.opacity = '1'; };
  if (img.complete && img.naturalWidth > 0) {
    requestAnimationFrame(() => requestAnimationFrame(show));
  } else {
    img.addEventListener('load',  show);
    img.addEventListener('error', show);
  }
});



// ── Menu toggle ──────────────────────────────
function setMenu(open) {
  document.getElementById('mobileNav').classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  const btn = document.querySelector('.menu-btn');
  if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}
function toggleMenu() {
  setMenu(!document.getElementById('mobileNav').classList.contains('open'));
}
function closeMenu() { setMenu(false); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
window.addEventListener('hashchange', closeMenu);
window.addEventListener('resize', () => { if (window.innerWidth > 800) closeMenu(); });



// ── Language toggle ───────────────────────────
const T = {
  'label-works':    { en: 'Works',    zh: '作品' },
  'label-teaching': { en: 'Teaching', zh: '教学' },
  'label-writing':  { en: 'Writing',  zh: '写作' },
  'label-research': { en: 'Research', zh: '研究' },
  'nav-collision':       { en: 'Collision at a Distance',       zh: '远距离碰撞' },
  'nav-ideal-home':      { en: 'Ideal Home',                    zh: '理想之家' },
  'nav-graceful-site':   { en: 'The Graceful Site',             zh: '优美地高于生活' },
  'nav-sense':           { en: 'Say Sense is Not Everything',   zh: '感官并非一切' },
  'nav-shimmering':      { en: 'Polyphonic Shimmering',         zh: 'Polyphonic Shimmering' },
  'nav-hyperdog':        { en: 'HyperDog',                      zh: 'HyperDog' },
  'nav-green-common':    { en: 'The Green Common',               zh: 'The Green Common' },
  'nav-oops':            { en: 'OOPS! (Off-Purpose Software)',  zh: 'OOPS!（偏离目的的软件）' },
  'nav-cce':             { en: 'Creative Code &amp; Electronics', zh: '创意代码与电子' },
  'nav-thesis':          { en: 'From Ink to Code…',             zh: '从墨到代码……' },
  'nav-endless-barrier': { en: 'The Endless Barrier in Reading',zh: '阅读中无尽的壁垒' },
  'nav-emptiness':       { en: 'Speaking Across Emptiness',     zh: '穿越虚空言说' },
  'nav-rotation':        { en: '"Earth\'s Rotation Vertigo"',   zh: '《地球自转眩晕症》' },
  'nav-lsl':             { en: 'Lab Streaming Layer Research',  zh: 'LSL框架研究' },
  'nav-sound-of-reasoning': { en: 'The Sound of Reasoning', zh: '推理之声' },
  'nav-synch-with-machine': { en: 'Synch with Machine', zh: '与机器同步' },
  'meta-synch-with-machine': { en: '2024 · Interactive Installation · EEG (Muse 2), TouchDesigner, Arduino',
                          zh: '2024 · 交互装置 · 脑电（Muse 2）、TouchDesigner、Arduino' },
  'cap-swm-intro':      { en: 'Introduction video', zh: '介绍视频' },
  'cap-swm-arduino':    { en: 'Arduino', zh: 'Arduino' },
  'cap-swm-right':      { en: 'Right screen', zh: '右侧屏幕' },
  'body-synch-with-machine': { en: '<p>Synch with Machine is built on the idea that thought is a flow of energy. Deep learning is usually studied apart from the inner experience of human beings; this installation proposes an experimental space where the energy of a human thought process, read as electricity from brainwaves, communicates with a deep learning machine, asking whether machines can move past their learning limitations toward new cognitive levels.</p><p>The work has two parts: an introduction video and an interactive experimental field. Visitors sit down and put on a Muse 2 EEG headset and are invited to meditate with the machine. The EEG signal is received by TouchDesigner and an Arduino, which turns it into energy fluctuations shown as a lamp that brightens and dims with voltage. A screen to one side visualizes the machine\'s own electric energy as moving particles, while a 3D game interface of neural-system models speeds up and slows down with the visitor\'s real-time EEG.</p><p>Brain activity moves from chaos toward a steadfast, coherent flow; the machine is expected to be more influenced by human thought as that flow grows. The installation offers a new mode of training for deep learning, and a prompt to think about self-awareness, consciousness, and our relationship with machines.</p>',
                          zh: '<p>《与机器同步》建立在"思想是一种能量流动"的设想之上。深度学习通常与人类的内在经验分开研究；本装置提出一个实验空间，让人类思维过程中的能量（以脑电波读取的电信号）与深度学习机器进行交流，并追问：机器能否突破既有的学习局限，抵达新的认知层次。</p><p>作品由介绍视频与交互实验场两部分组成。观众坐下并戴上 Muse 2 脑电头环，被邀请与机器一同冥想。脑电信号由 TouchDesigner 与 Arduino 接收，转化为能量波动，以随电压明暗变化的灯光呈现；一侧的屏幕以流动的粒子可视化机器自身的电能，而由神经系统模型构成的 3D 游戏界面，则随观众的实时脑电加快或放缓。</p><p>大脑活动从混沌走向稳定而连贯的流动；随着这一流动增强，机器被预期会更多地受到人类思维的影响。装置提供了一种新的深度学习训练方式，也引发关于自我意识、意识本身，以及我们与机器关系的思考。</p>' },
  'meta-thing-world':   { en: 'Fall 2026 · 3D Computer Art · VCUarts Qatar · Work in progress',
                          zh: '2026年秋 · 三维电脑艺术 · VCUarts 卡塔尔 · 进行中' },
  'body-thing-world':   { en: '<p>A class project in which students build one shared world that runs in a Meta Quest 3 headset. Each student contributes a Thing, a self-portrait character modeled in Blender and brought to life with a few lines of code, and pieces of a city that the class arranges into a single collage.</p><p>Once the world starts, nobody controls the Things. They wander, meet each other, react to sunrise and sunset, and respond when a visitor comes near or picks them up. The hard parts (walking, physics, being grabbed and thrown, speech bubbles, sound, animation) are handled by a framework, so students decide only what happens when, writing short "when this happens, do that" scripts without needing programming experience. Some students build the shared world itself in roles such as landscape, skybox, lighting, particles, sound, textures, and interaction.</p><p>Thing World is inspired by ThingThingThing by ZZYW.</p><p><a href="https://github.com/WeitongSun/3D-Computer-Art/blob/main/thing-world/HANDBOOK.md" target="_blank">Student handbook</a><br><a href="https://github.com/ZZYW/ThingThingThing" target="_blank">ThingThingThing (inspiration)</a></p>',
                          zh: '<p>一个课堂项目：学生共同搭建一个运行在 Meta Quest 3 头显中的共享世界。每位学生贡献一个"Thing"——在 Blender 中建模的自画像角色，用几行代码赋予它生命——以及若干城市片段，由全班拼贴成一座城市。</p><p>世界启动后，没有人操控这些 Thing。它们四处游荡、彼此相遇，对日出日落作出反应，也会在访客靠近或把它们拿起来时回应。行走、物理、被抓取与抛掷、对话气泡、声音和动画等复杂部分由框架处理，学生只需决定"何时发生什么"，用简短的"当……就……"脚本完成，无需编程基础。部分学生则负责搭建世界本身，担任地形、天空盒、灯光、粒子、声音、贴图和交互等角色。</p><p>Thing World 的灵感来自 ZZYW 的 ThingThingThing。</p><p><a href="https://github.com/WeitongSun/3D-Computer-Art/blob/main/thing-world/HANDBOOK.md" target="_blank">学生手册</a><br><a href="https://github.com/ZZYW/ThingThingThing" target="_blank">ThingThingThing（灵感来源）</a></p>' },
  'nav-about':           { en: 'Bio',     zh: '简介' },
  'nav-cv':              { en: 'CV',      zh: '履历' },
  'nav-contact':         { en: 'Contact', zh: '联系方式' },
  'menu-btn':            { en: 'Menu', zh: '菜单' },
  'menu-close':          { en: 'Close', zh: '关闭' },

  'meta-sound-of-reasoning': { en: '2026 · Generative Audiovisual, Fixed Media (work in progress) · Collaboration with Johns Hopkins University<br>Collaborators: Ruiqi Zhang, Wenxuan Li, Yanyan Li, Shanshan Zhu, Zongwei Zhou',
                          zh: '2026 · 生成式音像，固定媒介（创作中项目）· 与约翰霍普金斯大学合作<br>合作者：Ruiqi Zhang、Wenxuan Li、Yanyan Li、Shanshan Zhu、Zongwei Zhou' },
  'cap-sor-still':      { en: 'Still from the work', zh: '作品静帧' },
  'cap-video-documentation': { en: 'Video documentation', zh: '影像记录' },
  'body-sound-of-reasoning': { en: '<p><em>119-second fixed-media video with monophonic sound, based on the RadThinking clinical reasoning dataset.</em></p><p>One patient, 26 CT scans, eleven years: <em>The Sound of Reasoning</em> turns radiological uncertainty into scattering points and grains of sound, and leaves silence where the patient waited.</p><p>After cancer treatment, patients return to the CT scanner for years of surveillance, watched for the disease\'s return. This generative audiovisual work renders one surveillance record — a patient followed across 26 CT scans over eleven years after treatment for liver cancer — moving through six stages: a post-resection baseline, a new suspicious lesion, resolution of a benign finding, recurrence after five years of remission, progression after ablation, and stability that downgrades concern.</p><p>The audience watches the patient\'s liver rendered as a point cloud and hears a sound generated entirely from granular synthesis. Visual and auditory elements are derived from a shared uncertainty field built from longitudinal liver meshes: higher uncertainty produces unstable visual boundaries, denser scattering, and noisier sound; higher certainty produces a more stable form and sparse, resonant sound. Silence between passages marks the intervals of waiting that the clinical record does not capture.</p><p>A collaboration with Johns Hopkins University, University of Missouri, Columbia University, and the University of Illinois Urbana-Champaign, developed while in residence at VCUarts Qatar. Submitted to NeurIPS 2026 (Creative AI Track).</p>',
                          zh: '<p><em>119秒固定媒介影像，单声道声音，基于 RadThinking 临床推理数据集。</em></p><p>一位病人，26次CT扫描，十一年：《推理之声》将放射学的不确定性转化为散射的光点与声音的颗粒，并在病人等待的地方留下寂静。</p><p>癌症治疗后，病人需回到CT扫描仪前接受数年的监测，放射科医生持续留意疾病的复发。这件生成式音像作品呈现了一份监测记录——一位肝癌患者在术后十一年间接受的26次CT扫描——记录穿越六个阶段：术后基线、新发可疑病灶、良性病变的消退、五年缓解后的复发、消融后的进展，以及使担忧降级的稳定期。</p><p>观众看到病人的肝脏被渲染为点云，听到完全由颗粒合成生成的声音。视觉与听觉元素均源自由纵向肝脏网格构建的共享不确定性场：不确定性越高，视觉边界越不稳定、散射越密集、声音越嘈杂；确定性越高，形态越稳定、声音越稀疏、越具共鸣。段落之间的寂静是作品的一部分，标记出临床记录无法捕捉的等待时刻。</p><p>本作品与约翰霍普金斯大学、密苏里大学、哥伦比亚大学及伊利诺伊大学香槟分校合作，在弗吉尼亚联邦大学艺术学院卡塔尔分校驻留期间创作，已投稿至 NeurIPS 2026（Creative AI Track）。</p>' },
  'meta-collision':     { en: '2026 · Simulation (work in progress)<br>Collaborator: Ruiqi Zhang',
                          zh: '2026 · 仿真（创作中项目）<br>合作者：张瑞麒' },
  'meta-ideal-home':    { en: '2025 · XR · Ars Electronica, Linz, Austria',
                          zh: '2025 · XR · Ars Electronica，奥地利林茨' },
  'meta-graceful-site': { en: '2024 · Live Simulation (infinite duration, dimensions variable), Mac mini<br>ShanMu Weitong Sun and Ruiqi Zhang<br>Sound Design: Stephen Vitiello · Game Development: Weilong Qian',
                          zh: '2024 · 实时仿真（无限时长，尺寸可变），Mac mini<br>孙山木 &amp; Ruiqi Zhang<br>声音设计：Stephen Vitiello · 游戏开发：Weilong Qian' },
  'meta-sense':         { en: 'Web Publication · Collaborative',
                          zh: '网络出版物 · 合作项目' },
  'meta-shimmering':    { en: 'Collaborative Web · Publication',
                          zh: '合作网络 · 出版物' },
  'meta-green-common':  { en: '2022 · Modular Design, Stop Motion · Shanghai',
                          zh: '2022 · Modular Design, Stop Motion · Shanghai' },
  'meta-hyperdog':      { en: '2022 · Mixed Media, Moving Image, Raspberry Pi GUI · Beijing',
                          zh: '2022 · 综合媒介、动态影像、Raspberry Pi 交互界面 · 北京' },
  'body-hyperdog':      { en: '<p>Based on the observation of computer language and general linguistics, this project aims to explore the similarities and differences between the narrative methods for constructing objects. Like ordinary languages, computer languages link the sound-image and concept when constructing objects to refer to the word symbol of concept and form a narrative in conjunction with the picture form. The difference is that the binary nature of computer system constructs objects in a way that is different from text-constructed objects.</p><p>The project is composed of sculpture, video and interactive software. Three screens are embedded in the sculpture frame of the oracle bone script character "dog" (犬) to show the process of language as sign in constructing objects, the interactive interface of Raspberry Pi and the computer constructing process — so that the audience can be immersed in the process of building objects with general linguistic and programming code at the same time, and feel the connectivity and cooperation between computer language and common linguistics in the process of narration.</p><p><a href="https://vimeo.com/785705611" target="_blank">Watch on Vimeo →</a></p>',
                          zh: '<p>本项目以对计算机语言与普通语言学的观察为基础，旨在探索两种叙事方式在建构对象时的异同。如同普通语言，计算机语言在建构对象时也将声音-图像与概念相连接，以指涉概念的词语符号，并与图像形式结合形成叙事。不同之处在于，计算机系统的二进制特性以一种有别于文本建构对象的方式运作。</p><p>作品由雕塑、影像与交互软件共同构成。三块屏幕嵌入甲骨文"犬"字的雕塑框架中，分别呈现语言作为符号在建构对象过程中的运作、Raspberry Pi 的交互界面以及计算机的建构流程——使观众得以同时沉浸于普通语言学与编程代码建构对象的过程之中，感受计算机语言与日常语言在叙事过程中的连通与协作。</p><p><a href="https://vimeo.com/785705611" target="_blank">在 Vimeo 观看 →</a></p>' },
  'meta-oops':          { en: 'Fall 2025 · 7-week online course · School for Poetic Computation (SFPC)<br>Co-taught with Herdimas Anggara &amp; Rasim Bayramov',
                          zh: '2025年秋 · 7周在线课程 · 诗意计算学院（SFPC）<br>与 Herdimas Anggara &amp; Rasim Bayramov 共同教授' },
  'meta-cce':           { en: 'KINE 354 · Spring 2026 · Department of Kinetic Imaging, Virginia Commonwealth University',
                          zh: 'KINE 354 · 2026年春 · 弗吉尼亚联邦大学动态影像系' },
  'body-cce':           { en: '<p>An introduction to programming languages and electronics as applied to digital art making. Students explore creative coding with p5.js — from drawing and animation to sound and interactivity — alongside physical computing with Arduino and the Adafruit Circuit Playground Express.</p><p><a href="cce.html">View course page →</a></p>',
                          zh: '<p>编程语言与电子技术在数字艺术创作中的应用入门。学生通过 p5.js 探索创意代码——从图形绘制与动画，到声音与交互——同时学习使用 Arduino 与 Adafruit Circuit Playground Express 进行物理计算。</p><p><a href="cce.html">查看课程页面 →</a></p>' },
  'title-3da':          { en: '3D Computer Art',                zh: '三维电脑艺术' },
  'nav-3da':            { en: '3D Computer Art',                zh: '三维电脑艺术' },
  'meta-3da':           { en: 'KINE 384 · Spring 2026 · Department of Kinetic Imaging, Virginia Commonwealth University',
                          zh: 'KINE 384 · 2026年春 · 弗吉尼亚联邦大学动态影像系' },
  'body-3da':           { en: '<p>A comprehensive introduction to 3D modeling, rendering, and animation using Blender. Students develop their own 3D aesthetic through sculpting, lighting, world building, and augmented reality.</p><p><a href="3da.html">View course page →</a></p>',
                          zh: '<p>使用 Blender 进行三维建模、渲染与动画的综合入门课程。学生通过雕刻、灯光、世界构建与增强现实等实践，发展自己的三维艺术语言。</p><p><a href="3da.html">查看课程页面 →</a></p>' },
  'meta-thesis':         { en: 'MFA Thesis · Virginia Commonwealth University, Kinetic Imaging · 2025',
                           zh: 'MFA 论文 · 弗吉尼亚联邦大学动态影像系 · 2025' },
  'body-thesis':         { en: '<p>This thesis explores the entangled relationship between language, memory, and technology through the lens of immigrant experience. Moving from programming to visual storytelling, I investigate how dyslexia, bilingualism, and cultural displacement have shaped my ways of reading, writing, and coding.</p><p>Beginning with personal reflections on switching from computer science to art, I trace how code offered a form of clarity and expression where written language had once failed me. Yet as I ventured into real-time simulation and XR storytelling, I encountered new forms of mistranslation—where narratives dissolved, mutated, or resisted coherence altogether.</p><p>Through a series of experiments in code-driven art, culminating in the XR project Ideal Home, I examine the possibilities and limitations of machine translation for human emotions. By fine-tuning GPT-4 on collaboratively gathered immigrant stories, Ideal Home stages an encounter between fractured memories and algorithmic interpretation, inviting participants to wander through a ghostly landscape of drifting texts and partial recollections.</p><p>Drawing inspiration from thinkers like Gayatri Spivak, Svetlana Alexievich, and Pauline Oliveros, I propose mistranslation not as failure but as a generative space—a terrain where hybrid identities and unfinished memories can unfold. In a world shaped by linguistic and technological thresholds, perhaps an ideal home is not a destination but a moment of shared uncertainty: a fleeting agreement between human and machine to continue searching, even when no final understanding is possible.</p><p><a href="https://doi.org/10.25772/82DT-BM43" target="_blank">Read on VCU Scholars Compass →</a></p>',
                           zh: '<p>本论文以移民经验为视角，探索语言、记忆与技术之间相互纠缠的关系。从编程到视觉叙事，我追问阅读障碍、双语环境与文化流离如何塑造了我阅读、写作与编码的方式。</p><p>从转换专业（计算机科学到艺术）的个人反思出发，我梳理了代码如何在书写语言曾令我受挫之处提供了一种清晰的表达形式。然而当我涉足实时仿真与XR叙事，新的误译又接踵而至——叙事在其中消解、变异，或抵抗一切连贯性。</p><p>经过一系列以代码为媒介的艺术实验，最终汇聚于XR项目《理想之家》，我审视机器翻译人类情感的可能与局限。通过对移民故事的协作收集与GPT-4微调，《理想之家》搭建了破碎记忆与算法诠释之间的相遇，邀请参与者游历由漂移文字与碎片回忆构成的幽灵地景。</p><p>汲取斯皮瓦克、阿列克谢耶维奇与保琳·奥利维洛斯等思想者的启发，我将误译提出不作为失败，而是一种生成性空间——混杂身份与未竟记忆得以在此展开的地带。在一个被语言与技术门槛塑造的世界里，理想之家或许不是一个目的地，而是一刻共享的不确定性：人与机器之间短暂的约定——继续寻找，即便最终的理解永远无法抵达。</p><p><a href="https://doi.org/10.25772/82DT-BM43" target="_blank">在 VCU Scholars Compass 阅读 →</a></p>' },
  'meta-endless-barrier':{ en: 'Essay · Substack — Bad Sense',
                           zh: '文章 · Substack — Bad Sense' },
  'meta-emptiness':     { en: 'Essay · sensenoteverything.zip',
                          zh: '文章 · sensenoteverything.zip' },
  'meta-rotation':      { en: 'Text · Polyphonic Shimmering',
                          zh: '文本 · Polyphonic Shimmering' },
  'meta-lsl':           { en: '2023 · Research Paper · Virtual Reality, Springer',
                          zh: '2023 · 研究论文 · Virtual Reality，Springer出版' },
  'meta-ideal-home-paper': { en: '2026 · AHFE, Human Factors in Communication of Design · Open Access',
                          zh: '2026 · AHFE《设计传播中的人因》· 开放获取' },
  'body-ideal-home-paper': { en: '<p>The paper accompanying <a href="#ideal-home">Ideal Home</a>. It examines immigrant storytelling as an experiential and participatory form of communication, combining LLM-supported narrative co-creation with virtual reality. Interviews with participants and domain experts surfaced four design dimensions: multi-perspectival narratives, non-linear narrative structure, metaphorical spatial aesthetics, and intentionally constrained user agency.</p><p>Co-authored with Xiaolei Guo, Ruiqi Zhang, and Jingrui An.</p><p><a href="https://openaccess.cms-conferences.org/publications/book/978-1-964867-92-2/article/978-1-964867-92-2_19" target="_blank">Read on AHFE Open Access →</a></p>',
                          zh: '<p>与作品《<a href="#ideal-home">Ideal Home</a>》配套的论文。研究将移民叙事视为一种体验式、参与式的传播形式，把大语言模型辅助的叙事共创与虚拟现实结合起来。通过对参与者和领域专家的访谈，提炼出四个设计维度：多视角叙事、非线性叙事结构、隐喻性的空间美学，以及刻意受限的用户能动性。</p><p>与 Xiaolei Guo、Ruiqi Zhang、Jingrui An 合著。</p><p><a href="https://openaccess.cms-conferences.org/publications/book/978-1-964867-92-2/article/978-1-964867-92-2_19" target="_blank">在 AHFE Open Access 阅读 →</a></p>' },
  'meta-sor-paper':     { en: '2026 · NeurIPS Creative AI Track · Published on OpenReview',
                          zh: '2026 · NeurIPS Creative AI Track · 发表于 OpenReview' },
  'body-sor-paper':     { en: '<p><em>Published to NeurIPS 2026, Creative AI Track.</em></p><p>One patient, 26 CT scans, eleven years: the paper accompanying <a href="#sound-of-reasoning">The Sound of Reasoning</a> turns radiological uncertainty into scattering points and grains of sound, and leaves silence where the patient waited.</p><p>Co-authored with Ruiqi Zhang, Wenxuan Li, Yanyan Li, Shanshan Zhu, and Zongwei Zhou.</p><p><a href="https://openreview.net/forum?id=gUabfXv8Me" target="_blank">Read on OpenReview →</a></p>',
                          zh: '<p><em>发表于 NeurIPS 2026，Creative AI Track。</em></p><p>一位病人，26次CT扫描，十一年：与作品《<a href="#sound-of-reasoning">推理之声</a>》配套的论文将放射学的不确定性转化为散射的光点与声音的颗粒，并在病人等待的地方留下寂静。</p><p>与 Ruiqi Zhang、Wenxuan Li、Yanyan Li、Shanshan Zhu、Zongwei Zhou 合著。</p><p><a href="https://openreview.net/forum?id=gUabfXv8Me" target="_blank">在 OpenReview 阅读 →</a></p>' },

  'cap-install-view':  { en: 'Installation view',  zh: '装置现场' },
  'cap-detail':        { en: 'Detail',              zh: '细节' },
  'cap-sense':         { en: 'sensenoteverything.zip', zh: 'sensenoteverything.zip' },
  'cap-shimmering':    { en: 'shimmering.world',    zh: 'shimmering.world' },
  'cap-oops-announce': { en: 'Course announcement — SFPC, Fall 2025',
                         zh: '课程公告 — SFPC，2025年秋' },
  'cap-oops-taught':   { en: 'Taught by Herdimas Anggara, ShanMu Sun &amp; Rasim Bayramov',
                         zh: '由 Herdimas Anggara、孙山木 &amp; Rasim Bayramov 教授' },
  'cap-oops-student':  { en: 'Student work: "First Day at Work"', zh: '学生作品："第一天上班"' },
  'cap-oops-showcase': { en: 'End-of-session showcase, Dec 17, 2025', zh: '期末展示，2025年12月17日' },
  'cap-oops-blog':     { en: '"I never want anything to work ever again" — written by Rasim Bayramov &amp; Weitong "Shanmu" Sun, SFPC Fall 2025',
                         zh: '《我永远不想让任何事情正常运作》—— Rasim Bayramov &amp; 孙山木撰，SFPC 2025年秋' },
  'cap-simulation-view':   { en: 'Simulation view',    zh: '仿真画面' },
  'cap-animation':         { en: 'Animation',         zh: '动画展示' },
  'body-collision':     { en: '<p>Collision at a Distance, 2026. A simulation work in progress.</p>',
                          zh: '<p>《远距离碰撞》，2026。仿真，创作中项目。</p>' },
  'body-ideal-home':   { en: '<p>Ideal Home is an extended-reality (XR) narrative project that explores how immigrant experiences and the evolving concept of home are reshaped through emerging technologies. Central to the story is a ghostly AI avatar that drifts through layered interfaces, landscapes, symbols, and code.</p><p>Combining generative AI, immersive XR environments, and collaborative writing, the project constructs a fragmented, non-linear story world shaped by multiple voices. The artist invited immigrant writers to co-create a text archive based on their experiences of longing, memory, and displacement. A fine-tuned GPT-4 model then rewrote a unified script, blending distinct writing styles and transforming cultural symbols into something unexpected.</p><p>By embedding the script into a game engine, the project blurs the line between oral history and generative fiction, offering an alternative mode of engagement. The AI avatar acts as a narrator and emotional guide, accompanying the player through flickering memory objects, dreamlike spaces, and cultural echoes. Ideal Home becomes a speculative space where collective memory and machine intelligence co-author a new language for belonging.</p><p><a href="https://ars.electronica.art/panic/en/view/self-reflexive-worlds-ideal-home-text-textures-20e38ddb450c81a289b2d2d5313c948f/" target="_blank">View at Ars Electronica →</a></p><p><a href="https://arts.vcu.edu/the-work/ideal-home/" target="_blank">VCUarts documentation →</a></p>',
                         zh: '<p>《理想之家》是一个扩展现实（XR）叙事项目，探索移民经历与"家"的概念如何在新兴技术的重塑下演变。故事的核心是一个幽灵般的 AI 化身，在层叠的界面、景观、符号与代码之间漂游。</p><p>项目结合生成式 AI、沉浸式 XR 环境与协作写作，构建出一个由多重声音共同塑造的碎片化、非线性故事世界。艺术家邀请移民写作者基于各自对思念、记忆与流离的经验共同创作文本档案；经过微调的 GPT-4模型随后将多种写作风格融合为一个统一的脚本，并将文化符号转化为出乎意料的全新形态。</p><p>通过将脚本嵌入游戏引擎，项目模糊了口述历史与生成式虚构之间的边界，提供另一种参与方式。AI 化身作为叙述者与情感引导者，陪伴玩家穿越闪烁的记忆物件、梦境般的空间与文化回响。《理想之家》成为一个思辨性空间，集体记忆与机器智能在此共同书写一套关于归属的新语言。</p><p><a href="https://ars.electronica.art/panic/en/view/self-reflexive-worlds-ideal-home-text-textures-20e38ddb450c81a289b2d2d5313c948f/" target="_blank">在 Ars Electronica 查看 →</a></p><p><a href="https://arts.vcu.edu/the-work/ideal-home/" target="_blank">VCUarts 文档 →</a></p>' },
  'body-graceful-site':{ en: '<p><em>A speculative fable</em></p><p>A minimal theater within a game engine foretells the failed future of automation and sketches an alternative trajectory for artificial intelligence. The story is set in an abandoned Bitcoin mining facility: a post-human worksite where the cryptoeconomic system has already collapsed. The laborers are gone, yet technological remnants remain, and the environment slowly reconfigures into a new ecology.</p><p>The objects left behind take the stage, performing within an improvisational structure: spirit-channeling ravens, connected to the souls of former workers, argue fervently over the promises and perils of decentralized economies, the vanishing of labor, and the endless acceleration of capitalism. From the debris of the mining company, a low-hovering drone circles the room in perpetual surveillance. Nearby, clusters of idle mining machines gather into swarms. The code once dedicated to relentless hash collisions mutates into transmissible genetic information, driving them to move, to leap, to stammer rudimentary words, and eventually to evolve into sentient entities.</p><p>This theater is shaped by the observer\'s gaze. Continuously deconstructed and recomposed, it unfolds as a live, autonomous program governed by its own internal logic: a performance without end, a system endlessly rehearsing itself.</p><p><a href="https://lumenprize.org/2026-legacy-future-finalists/shanmu-sun-and-ruiqi-zhang" target="_blank">Finalist, The Lumen Prize 2026 →</a></p><p><a href="https://vimeo.com/1039561224" target="_blank">Watch on Vimeo →</a><br><a href="https://screensaversforadyingworld.com/ruiqi-zhang-shanmu-sun" target="_blank">View Project →</a><br><a href="https://shanmusun.itch.io/the-graceful-site" target="_blank">Download on itch.io →</a></p>',
                          zh: '<p><em>一则思辨性对言</em></p><p>一座嵌入游戏引擎的极简劇场，预言自动化的失败未来，并为人工智能勾勒另一种轨迹。故事发生在一座废弃的比特币矿场：一个密码经济体系已然崩溃的后人类工地。工人们离去，技术遗迹仍在，环境正缓慢重组为新的生态。</p><p>被遗弃的物件登上舞台，在即兴的结构中表演：与前工人灵魂相连的通灵渡鸦，激烈讨论着去中心化经济的承诺与危险、劳动的消失以及资本主义的无尽加速。矿业公司的残骸之中，一架低悬的无人机绕室永恒巡逻。附近，闲置矿机群聚成群，那些曾专注于无休止哈希碰撞的代码，突变为可传播的遗传信息，驱使它们移动、跳动、蹒謗地发出初级词语，最终演化为有感知的存在。</p><p>这座劇场由观者的目光所构造。它持续解构重组，如自主运行的实时程序展开，遵循自身内在逻辑：一场永无终结的表演，一个永恒自我演练的系统。</p><p><a href="https://lumenprize.org/2026-legacy-future-finalists/shanmu-sun-and-ruiqi-zhang" target="_blank">Lumen Prize 2026 入围决赛 →</a></p><p><a href="https://vimeo.com/1039561224" target="_blank">在 Vimeo 观看 →</a><br><a href="https://screensaversforadyingworld.com/ruiqi-zhang-shanmu-sun" target="_blank">查看项目 →</a><br><a href="https://shanmusun.itch.io/the-graceful-site" target="_blank">在 itch.io 下载 →</a></p>' },
  'body-sense':        { en: '<p>A collaborative web publication and project.</p><p><a href="https://sensenoteverything.zip" target="_blank">sensenoteverything.zip →</a></p>',
                         zh: '<p>一个协作式网络出版物与项目。</p><p><a href="https://sensenoteverything.zip" target="_blank">sensenoteverything.zip →</a></p>' },
  'body-shimmering':   { en: '<p>A collaborative web publication exploring polyphonic and shimmering forms of expression.</p><p><a href="https://seminar2024.github.io/polyphonicshimmering/index.html" target="_blank">shimmering.world →</a></p>',
                         zh: '<p>一个探索复调光韵表达形式的协作网络出版物。</p><p><a href="https://seminar2024.github.io/polyphonicshimmering/index.html" target="_blank">shimmering.world →</a></p>' },
  'body-oops-desc':    { en: '<p>A 7-week class about using serious tools unseriously. Students explore Google Workspace (Docs, Sheets, Slides, Forms) and push it to the edge of breakdown — writing Apps Script as revisionist memoir, using autofill as a timing device, and finding other methods of misuse through scripting or overly literal obedience.</p>',
                         zh: '<p>一门为期七周的课程，以认真的方式使用正经工具。学生探索谷歌工作空间（文档、表格、幻灯片、表单），将其推向崩溃边缘——用Apps Script书写修正主义回忆录，用自动填充充当计时装置，并通过脚本或过于字面的服从寻找其他误用方式。</p>' },
  'body-oops-links':   { en: '<p><a href="https://sfpc.study/blog/oops" target="_blank">Read blog post →</a></p><p><a href="https://www.instagram.com/p/DMgT9boJi7X/" target="_blank">Course announcement →</a><br><a href="https://www.instagram.com/reel/DSVnIhSERyu/" target="_blank">Showcase reel →</a><br><a href="https://www.instagram.com/p/DSa0dFdjG4r/" target="_blank">Student work documentation →</a></p>',
                         zh: '<p><a href="https://sfpc.study/blog/oops" target="_blank">阅读博文 →</a></p><p><a href="https://www.instagram.com/p/DMgT9boJi7X/" target="_blank">课程公告 →</a><br><a href="https://www.instagram.com/reel/DSVnIhSERyu/" target="_blank">展示视频 →</a><br><a href="https://www.instagram.com/p/DSa0dFdjG4r/" target="_blank">学生作品记录 →</a></p>' },
  'body-lsl':          { en: '<p>Published research on the Lab Streaming Layer framework, exploring real-time biosignal data in XR environments.</p><p><a href="https://link.springer.com/article/10.1007/s10055-023-00799-8" target="_blank">Read on Springer →</a></p>',
                         zh: '<p>关于Lab Streaming Layer框架的研究论文，探索XR环境中的实时生物信号数据传输。</p><p><a href="https://link.springer.com/article/10.1007/s10055-023-00799-8" target="_blank">在Springer阅读 →</a></p>' },
  'body-about':        { en: '<p>ShanMu (Weitong Sun) is a Chinese artist, creative coder, and writer based in Doha, Qatar. Working across XR, live simulation, generative sound, and game engines, she builds works from inside computational systems: archives, datasets, models, and simulations that record human lives. Trained in computer science before turning to art, she approaches code as both medium and subject. Her recent work, made in collaboration with the Computational Cognition, Vision, and Learning group (CCVL) at Johns Hopkins University, translates medical data into image and sound, asking what machines keep from a life and what they leave behind.</p><p>Her work has been selected as a Lumen Prize finalist (2026) and shown at Ars Electronica (Linz), the NeurIPS 2026 Creative AI Track, INSTINC (Singapore), Streeters Gallery (London), Accent Sisters (New York), and the Institute for Contemporary Art at VCU (Richmond), among others.</p><p>She holds an MFA in Kinetic Imaging from Virginia Commonwealth University and a BS in Computer Science from the University of Delaware. She is a Visiting Artist in the Department of Kinetic Imaging at VCUarts Qatar.</p><p class="section-heading about-statement-heading">Artist Statement</p><p>I work with XR, live simulation, generative sound, and code to build worlds that can be entered, listened to, and read. My materials come from places where computational systems record human lives: archives of memory, language models, datasets, medical scans. Ghostly voices, bodies rendered as point clouds, abandoned machines, and spaces emptied of the people who once worked in them recur across my work. I enter these systems from the inside, learn how they sort, predict, and decide, and turn that process into something a viewer can sense.</p><p>Technical systems are both my tools and my subjects. Trained as a programmer before I became an artist, I am interested in what code makes possible, and equally in the assumptions, limits, and errors built into it. Game engines, models, and data are where the work is made and what the work examines. In recent years, I have collaborated with the Computational Cognition, Vision, and Learning group (CCVL) at Johns Hopkins University, translating medical data into image and sound. Working alongside scientists, I look for the places where a system\'s record of a life thins out or breaks, and I leave those gaps and errors visible.</p><p>Living between China, the United States, and Qatar, and between languages that never fully translate, I keep returning to the space between a person and the systems that describe them: a body and its data, a memory and its record. I am drawn to the moment when a machine almost understands us and falls short. Rather than helping machines see more clearly, my work tries to keep some part of a life opaque to them, and to stay with what cannot be carried over.</p>',
                         zh: '<p>孙山木（Weitong Sun），中国艺术家、创意编程者、写作者，现居卡塔尔多哈。她的创作横跨扩展现实（XR）、实时模拟、生成声音与游戏引擎，从计算系统内部出发进行创作——档案、数据集、模型与模拟，这些记录着人类生活的系统，构成了她作品的起点。她先学计算机科学，后转向艺术，将代码同时视为媒介与对象。近期，她与约翰斯·霍普金斯大学计算认知、视觉与学习实验室（CCVL）合作，将医学数据转译为图像与声音，追问机器从一个人的生命中留下了什么，又遗落了什么。</p><p>她的作品入围 2026 年流明奖（Lumen Prize），并曾在林茨电子艺术节（Ars Electronica）、NeurIPS 2026 创意 AI 单元、新加坡 INSTINC、伦敦 Streeters Gallery、纽约 Accent Sisters 及里士满弗吉尼亚联邦大学当代艺术中心（ICA VCU）等地展出。</p><p>她获弗吉尼亚联邦大学动态影像（Kinetic Imaging）艺术硕士学位、特拉华大学计算机科学学士学位，现为卡塔尔弗吉尼亚联邦大学艺术学院（VCUarts Qatar）动态影像系访问艺术家。</p><p class="section-heading about-statement-heading">创作自述</p><p>我使用扩展现实、实时模拟、生成声音与代码，构建可以进入、聆听和阅读的世界。作品的材料来自计算系统记录人类生活的地方：记忆的档案、语言模型、数据集、医学影像。幽灵般的声音、化作点云的身体、废弃的机器，以及劳动者离去后空置的场所，反复出现在我的创作中。我从内部进入这些系统，了解它们如何分类、预测与判断，再把这一过程转化为观者可以感知的经验。</p><p>技术系统既是我的工具，也是我的对象。在成为艺术家之前，我受过程序员的训练。我关心代码使什么成为可能，也同样关心其中固有的观念、限制与错误。游戏引擎、模型与数据，既是作品诞生的地方，也是作品审视的对象。近年来，我与约翰斯·霍普金斯大学计算认知、视觉与学习实验室（CCVL）合作，将医学数据转译为图像与声音。在与科学家共事的过程中，我寻找系统对一段人生的记录变得稀薄或断裂的地方，并让这些缝隙与错误保持可见。</p><p>我在中国、美国与卡塔尔之间生活，也在彼此无法完全翻译的语言之间生活。我反复回到一个人与描述他的系统之间的地带：身体与它的数据之间，记忆与它的记录之间。我着迷于机器几乎理解我们、却终究差了一点的那个瞬间。比起让机器看得更清楚，我的作品更想为一段人生保留一些机器无法看透的部分，并停留在那些无法被转译的事物旁边。</p>' },
  'explore-project':    { en: 'Explore Project', zh: '探索项目' },
  'explore-portfolio':  { en: 'Explore Portfolio', zh: '进入作品集' },
  'slide-cat-collision':{ en: 'Simulation', zh: '实时仿真' },
  'slide-cat-ideal-home':{ en: 'XR / Virtual Reality', zh: '扩展现实 / 虚拟现实' },
  'slide-cat-graceful-site':{ en: 'Live Simulation', zh: '实时仿真' },
  'slide-cat-sense':    { en: 'Web Art / Publication', zh: '网络艺术 / 出版物' },
  'slide-cat-shimmering':{ en: 'Web Art / Publication', zh: '网络艺术 / 出版物' },
  'cv-h-education':   { en: 'Education', zh: '教育经历' },
  'cv-h-exhibition':  { en: 'Selected Exhibition', zh: '部分展览' },
  'cv-h-talks':       { en: 'Lectures / Panels / Talks', zh: '讲座 / 论坛 / 演讲' },
  'cv-h-awards':      { en: 'Awards / Grants', zh: '奖项 / 资助' },
  'cv-h-pub':         { en: 'Publication', zh: '出版物' },
  'cv-h-position':    { en: 'Academic Position', zh: '学术职位' },
  'cv-ed-2025':       { en: '<p>MFA, Kinetic Imaging, Virginia Commonwealth University School of the Arts, Richmond, VA, USA.</p>',
                         zh: '<p>艺术硕士（MFA），动态影像，弗吉尼亚联邦大学艺术学院，里士满，弗吉尼亚州，美国。</p>' },
  'cv-ed-2021':       { en: '<p>BS, Computer Science and Minor in Mathematics and Arts, University of Delaware, Newark, DE, USA.</p>',
                         zh: '<p>理学学士（BS），计算机科学，辅修数学与艺术，特拉华大学，纽瓦克，特拉华州，美国。</p>' },
  'cv-ex-2026':       { en: '<p>NeurIPS 2026 Creative AI Exhibition, Sydney, Australia</p><p><a href="https://lumenprize.org/2026-legacy-future-finalists/shanmu-sun-and-ruiqi-zhang" target="_blank">Lumen Prize Finalist 2026 →</a>, online exhibition</p><p>CITYSCAPE, Streeters Gallery, London, UK</p><p>Screen // Seen, KCAC, Kansas City Artists Coalition, MO</p><p><em>Pleasure Engineered</em>, Accent Sisters, New York City, NY</p><p>Odds and Ends Film Festival, Light House Studio, Charlottesville, VA</p>',
                         zh: '<p>NeurIPS 2026 Creative AI 展览，悉尼，澳大利亚</p><p><a href="https://lumenprize.org/2026-legacy-future-finalists/shanmu-sun-and-ruiqi-zhang" target="_blank">Lumen Prize 2026 入围决赛 →</a>，线上展览</p><p>CITYSCAPE，Streeters Gallery，伦敦，英国</p><p>Screen // Seen，KCAC 堪萨斯城艺术家联盟，密苏里州</p><p><em>Pleasure Engineered</em>，Accent Sisters，纽约，美国</p><p>Odds and Ends 电影节，Light House Studio，夏洛茨维尔，弗吉尼亚州</p>' },
  'cv-ex-2025':       { en: '<p>7th The Wrong Biennale: V. Renewal, Screensaver section, online exhibition</p><p>Not Here, Not Now, Gallery 130, University of Mississippi, Oxford, MS</p><p>2025 SECAC Juried Exhibition, SITE1212, Cincinnati, OH</p><p><em>Ars Electronica Festival</em>, PostCity, Linz, Austria</p><p><em>Computation Rehearsal</em>, INSTINC, Singapore</p><p><em>MFA Thesis Exhibition</em>, Institute for Contemporary Art, Richmond, VA</p>',
                         zh: '<p>第七届 The Wrong 双年展：V. 更新，屏保单元，线上展览</p><p>Not Here, Not Now，Gallery 130，密西西比大学，牛津，密西西比州</p><p>2025 SECAC 评审展，SITE1212，辛辛那提，俄亥俄州</p><p><em>Ars Electronica 节</em>，PostCity，林茨，奥地利</p><p><em>Computation Rehearsal</em>，INSTINC，新加坡</p><p><em>MFA 毕业展</em>，当代艺术学院，里士满，弗吉尼亚州</p>' },
  'cv-ex-2024':       { en: '<p><em>Phantom Dimensions</em>, Black Brick Project, Brooklyn, NY</p><p>Unsupported Format, Seipel Gallery, Richmond, VA</p><p>WHEREABOUTS: VCUarts MFA Candidacy Exhibition, Stony Point Fashion Park, Richmond, VA</p><p>K is for Komputer, Murry N. DePillars Gallery, Richmond, VA</p>',
                         zh: '<p><em>Phantom Dimensions</em>，Black Brick Project，布鲁克林，纽约</p><p>Unsupported Format，Seipel Gallery，里士满，弗吉尼亚州</p><p>WHEREABOUTS：VCUarts MFA 候选人展，Stony Point Fashion Park，里士满，弗吉尼亚州</p><p>K is for Komputer，Murry N. DePillars Gallery，里士满，弗吉尼亚州</p>' },
  'cv-ta-2026':       { en: '<p>Presenter, 15th International Conference on Applied Human Factors and Ergonomics (AHFE 2026), Istanbul, Türkiye</p><p>Guest Artist Lecture, VCUarts Kinetic Imaging, Qatar</p>',
                         zh: '<p>演讲者，第十五届国际应用人因工程学大会（AHFE 2026），伊斯坦布尔，土耳其</p><p>驻场艺术家讲座，VCUarts 动态影像，卡塔尔</p>' },
  'cv-ta-2025':       { en: '<p>Generative AI\'s Role in Transforming Creative Practices and Cultural Narratives, SECAC 2025, Cincinnati, OH</p><p>Artist Talk, Pechakucha by VCUarts Kinetic Imaging, Richmond, VA</p>',
                         zh: '<p>生成式 AI 在转变创作实践与文化叙事中的角色，SECAC 2025，辛辛那提，俄亥俄州</p><p>艺术家演讲，VCUarts 动态影像 Pechakucha，里士满，弗吉尼亚州</p>' },
  'cv-ta-2024':       { en: '<p>Invited Speaker, Student Fellows Research Presentation, AI Futures Lab, Virginia Commonwealth University, Richmond, VA</p><p>Artist Talk, Pechakucha by VCUarts, Richmond, VA</p>',
                         zh: '<p>受邀演讲者，学生研究员成果报告，AI Futures Lab，弗吉尼亚联邦大学，里士满，弗吉尼亚州</p><p>艺术家演讲，VCUarts Pechakucha，里士满，弗吉尼亚州</p>' },
  'cv-aw-2026':       { en: '<p><a href="https://lumenprize.org/2026-legacy-future-finalists/shanmu-sun-and-ruiqi-zhang" target="_blank">Lumen Prize Finalist 2026 →</a></p><p>VCUarts Visiting Artist, Virginia Commonwealth University, Qatar</p>',
                         zh: '<p><a href="https://lumenprize.org/2026-legacy-future-finalists/shanmu-sun-and-ruiqi-zhang" target="_blank">Lumen Prize 2026 入围决赛 →</a></p><p>VCUarts 访问艺术家，弗吉尼亚联邦大学，卡塔尔</p>' },
  'cv-aw-2025':       { en: '<p>VCUarts Post-Master\'s Teaching Fellowship Program, Virginia Commonwealth University, Richmond, VA</p><p>AI Futures Lab Fellowship, Virginia Commonwealth University, Richmond, VA</p><p>Graduate Research Grant, Pollak Society, Richmond, VA</p>',
                         zh: '<p>VCUarts 硕士后教学奖学金项目，弗吉尼亚联邦大学，里士满，弗吉尼亚州</p><p>AI Futures Lab 研究奖学金，弗吉尼亚联邦大学，里士满，弗吉尼亚州</p><p>研究生科研资助，Pollak Society，里士满，弗吉尼亚州</p>' },
  'cv-aw-2024':       { en: '<p>National Youth Designer Competition Finalist, China Industrial Design Association 2024, Online</p><p>VCUarts Graduate Assistantship, Richmond, VA</p>',
                         zh: '<p>全国青年设计师大赛入围奖，中国工业设计协会 2024，线上</p><p>VCUarts 研究生助教奖学金，里士满，弗吉尼亚州</p>' },
  'cv-aw-2023':       { en: '<p>VCUarts Graduate Assistantship, Richmond, VA</p>',
                         zh: '<p>VCUarts 研究生助教奖学金，里士满，弗吉尼亚州</p>' },
  'cv-pu-2026':       { en: '<p>NeurIPS 2026 Creative AI Track, 40th Conference on Neural Information Processing Systems. "The Sound of Reasoning" (with Ruiqi Zhang, Wenxuan Li, Yanyan Li, Shanshan Zhu, and Zongwei Zhou). Artwork track, accepted. December 2026. <a href="https://openreview.net/forum?id=gUabfXv8Me" target="_blank">Read →</a></p><p>AHFE 2026 17th International Conference on Applied Human Factors and Ergonomics. "Reframing Immigrant Narratives through AI-Assisted Co-Creation and Immersive Experience: A Case Study of Ideal Home." May, 2026</p>',
                         zh: '<p>NeurIPS 2026 Creative AI Track，第40届神经信息处理系统大会。《推理之声》（与 Ruiqi Zhang、Wenxuan Li、Yanyan Li、Shanshan Zhu、Zongwei Zhou 合作），艺术作品类，已录用，2026 年 12 月。<a href="https://openreview.net/forum?id=gUabfXv8Me" target="_blank">阅读 →</a></p><p>AHFE 2026 第十七届国际应用人因工程学大会。《通过 AI 辅助共创与沉浸式体验重构移民叙事：以〈理想之家〉为例》，2026 年 5 月</p>' },
  'cv-pu-2025':       { en: '<p><em>From Ink to Code, From Binary to Boundless Reality—Until All Returns to Emptiness.</em> MFA Thesis, Virginia Commonwealth University, Kinetic Imaging, May 2025. <a href="https://doi.org/10.25772/82DT-BM43" target="_blank">DOI: 10.25772/82DT-BM43 →</a></p><p>"Speaking Across Emptiness: On Translation, Self, and Silence." In <em>Say Sense is Not Everything</em>, ed. Meg Miller. Book and Website, May 2025. <a href="https://sensenoteverything.zip/ShanMu.html" target="_blank">Read →</a></p><p>"The Endless Barrier in Reading." In <em>BAD SENSE</em>, ed. Meg Miller. Substack, Apr 2025. <a href="https://open.substack.com/pub/badsense/p/the-endless-barrier-in-reading" target="_blank">Read →</a></p>',
                         zh: '<p><em>从墨水到代码，从二进制到无垠现实——直至万物归空。</em>艺术硕士学位论文，弗吉尼亚联邦大学，动态影像，2025 年 5 月。<a href="https://doi.org/10.25772/82DT-BM43" target="_blank">DOI: 10.25772/82DT-BM43 →</a></p><p>《跨越虚空言说：论翻译、自我与沉默》，收录于 <em>Say Sense is Not Everything</em>，Meg Miller 编，书籍及网站，2025 年 5 月。<a href="https://sensenoteverything.zip/ShanMu.html" target="_blank">阅读 →</a></p><p>《阅读中无尽的屏障》，收录于 <em>BAD SENSE</em>，Meg Miller 编，Substack，2025 年 4 月。<a href="https://open.substack.com/pub/badsense/p/the-endless-barrier-in-reading" target="_blank">阅读 →</a></p>' },
  'cv-pu-2024':       { en: '<p>"Earth\'s Rotation Vertigo (地球自转眩晕症)." In <em>Polyphonic Shimmering</em>, ed. Meg Miller. Book and Website, May 2024. <a href="https://seminar2024.github.io/polyphonicshimmering/WeitongSun.html" target="_blank">Read →</a></p>',
                         zh: '<p>《地球自转眩晕症》，收录于 <em>Polyphonic Shimmering</em>，Meg Miller 编，书籍及网站，2024 年 5 月。<a href="https://seminar2024.github.io/polyphonicshimmering/WeitongSun.html" target="_blank">阅读 →</a></p>' },
  'cv-pu-2023':       { en: '<p>Springer Nature. "A Scoping Review of the Use of Lab Streaming Layer Framework in Virtual and Augmented Reality Research." <em>Virtual Reality</em>, May 2023. <a href="https://doi.org/10.1007/s10055-023-00799-8" target="_blank">DOI: 10.1007/s10055-023-00799-8 →</a></p>',
                         zh: '<p>Springer Nature。《Lab Streaming Layer 框架在虚拟与增强现实研究中的应用综述》，<em>Virtual Reality</em>，2023 年 5 月。<a href="https://doi.org/10.1007/s10055-023-00799-8" target="_blank">DOI: 10.1007/s10055-023-00799-8 →</a></p>' },
  'cv-po-2627':       { en: '<p>Visiting Artist, Virginia Commonwealth University School of the Arts, Qatar<br><em>3D Computer Art</em>, Department of Kinetic Imaging<br><em>Video Practices</em>, Department of Kinetic Imaging</p>',
                         zh: '<p>访问艺术家，弗吉尼亚联邦大学艺术学院，卡塔尔<br><em>三维计算机艺术</em>，动态影像系<br><em>影像实践</em>，动态影像系</p>' },
  'cv-po-2526':       { en: '<p>Adjunct Professor, Virginia Commonwealth University School of the Arts<br><em>3D Computer Art</em>; <em>Creative Code and Electronics</em>, Department of Kinetic Imaging</p><p>Assistant Teacher, School for Poetic Computation, New York City<br><em>OOPS! (Off-Purpose Software)</em></p><p>Research Assistant, University of Missouri<br><em>Immersive Media Research Projects</em>, School of Visual Studies</p>',
                         zh: '<p>兼职教授，弗吉尼亚联邦大学艺术学院<br><em>三维计算机艺术</em>；<em>创意编程与电子</em>，动态影像系</p><p>助教，诗意计算学校，纽约<br><em>OOPS!（Off-Purpose Software）</em></p><p>研究助理，密苏里大学<br><em>沉浸式媒体研究项目</em>，视觉研究学院</p>' },
  'cv-po-2425':       { en: '<p>Adjunct Professor, Virginia Commonwealth University School of the Arts<br><em>Creative Code and Electronics</em>, Department of Kinetic Imaging</p><p>Adjunct Instructor, Virginia Commonwealth University School of the Arts<br><em>Creative Code and Electronics</em>, Department of Kinetic Imaging</p>',
                         zh: '<p>兼职教授，弗吉尼亚联邦大学艺术学院<br><em>创意编程与电子</em>，动态影像系</p><p>兼职讲师，弗吉尼亚联邦大学艺术学院<br><em>创意编程与电子</em>，动态影像系</p>' },
  'cv-po-2324':       { en: '<p>Teaching Assistant, Virginia Commonwealth University School of the Arts<br><em>3D Computer Art</em>, <em>Creative Code and Electronics</em>, <em>Sound Art</em>, Department of Kinetic Imaging</p>',
                         zh: '<p>助教，弗吉尼亚联邦大学艺术学院<br><em>三维计算机艺术</em>、<em>创意编程与电子</em>、<em>声音艺术</em>，动态影像系</p>' },
  'cv-po-2223':       { en: '<p>Research Assistant, University of Delaware<br><em>Human-Computer Interaction Laboratory</em>, Department of Computer &amp; Information Sciences</p>',
                         zh: '<p>研究助理，特拉华大学<br><em>人机交互实验室</em>，计算机与信息科学系</p>' },
  'cv-download':      { en: 'Download PDF version →', zh: '下载 PDF 版本 →' },
};

let currentLang = 'en';

function applyLang(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (T[key]) el.innerHTML = T[key][lang];
  });
  const label = lang === 'en' ? '中文' : 'EN';
  document.querySelectorAll('.lang-label').forEach(el => el.textContent = label);
  document.querySelectorAll('.toggle-track').forEach(el => el.classList.toggle('zh', lang === 'zh'));
}

function toggleLang() {
  currentLang = currentLang === 'en' ? 'zh' : 'en';
  applyLang(currentLang);
}

/* ── Unified Carousel Logic ── */
window.moveCarousel = function(btn, dir) {
  var container = btn.closest('.unified-carousel');
  if (!container) return;
  var slides = container.querySelectorAll('.carousel-slide');
  if (slides.length === 0) return;
  
  var activeIndex = -1;
  for (var i = 0; i < slides.length; i++) {
    if (slides[i].classList.contains('active')) {
      activeIndex = i;
      break;
    }
  }
  
  if (activeIndex === -1) activeIndex = 0;
  
  // Custom transition: set inactive slides to display:none, active to display:block
  slides[activeIndex].classList.remove('active');
  slides[activeIndex].style.display = 'none';
  
  var nextIndex = (activeIndex + dir + slides.length) % slides.length;
  slides[nextIndex].classList.add('active');
  slides[nextIndex].style.display = 'block';
};
