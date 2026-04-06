import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, Play, Camera } from 'lucide-react';

// --- BILINGUAL DICTIONARY ---
const dict = {
  zh: {
    nav: { name: 'YAO KAI / 姚凯', bio: '生平', works: '作品', project: '寻找赵婷', phil: '理念', switchText: 'EN', switchLink: '/en/' },
    hero: { 
      loc: '辽宁, 建昌县 / 夜里两点', 
      // Removed the comma and period below
      text1: '一个导演\n在剪自己的命', 
      date: '1989年冬', 
      quote1: '“扔了吧，没救了。”', 
      doc: '— 医生的宣判', 
      flow: '手抖 → 鼠标 → 剪辑 → 监视器', 
      action: '他开始拍电影。', 
      // Removed the comma and period below
      quote2: '“影像是一道光\n它可以照亮我的生命”', 
      btn: '进入姚凯的世界' 
    },
    bio: { title: 'BIO / 生平记录', items: [
      { year: '1989', title: '死局与啼哭', desc: '出生第七天被判脑瘫。命运没能把他扔进荒山，却把他扔进了漫长的泥泞。' },
      { year: '2005 16岁', title: '拒绝妥协', desc: '被选拔为残运会游泳种子选手。他在雨中跑回家：“那不是我的人生。”' },
      { year: '2007 18岁', title: '崩溃与重建', desc: '在北京求学，手抖无法握住画笔。他在绝望中改学影视后期，用最笨的办法死磕发音。' },
      { year: '2015 26岁', title: '导演诞生', desc: '他把编剧、摄像、制片、场记、剪辑一肩挑。第一个镜头开启了光的通道。' }
    ]},
    works: { title: 'FILMOGRAPHY / 刀锋影像', subtitle: '没有廉价的爽感，只有真实的痛感。', btn: '观看短片' },
    project: { title: '寻找赵婷', sub: '一次跨洋的冒险', cardTitle: '一个不可能的任务', cardDesc: '一个无法端稳摄像机的中国导演，要去敲开好莱坞电影工业的大门。这是一次肉身防线对机器生成的最后抗争。', btn: '加入这场寻找' },
    phil: { title: '“不要同情，要共鸣”', p1: '我不需要被怜悯。我要被观看。', p2: '苦难不是卖点。真实才是力量。', p3: '机器可以复制完美。人只能创造真实。' },
    footer: { end: 'THE END', text1: '凌晨两点半，一座城的垃圾被翻遍。\n只为找回一段影像。', text2: '他不是在拍电影，\n他是在证明：', strong: '人可以赢命运' }
  },
  en: {
    nav: { name: 'YAO KAI', bio: 'Bio', works: 'Works', project: 'Finding Chloe Zhao', phil: 'Philosophy', switchText: '中文', switchLink: '/zh/' },
    hero: { loc: 'Liaoning, Jianchang / 2:00 AM', text1: 'A director,\nediting his own life.', date: 'Winter 1989', quote1: '"Throw him away. It\'s hopeless."', doc: '— The Doctor\'s Verdict', flow: 'Trembling Hands → Mouse → Editing → Monitor', action: 'He started making films.', quote2: '"Images are a light,\nthey illuminate my life."', btn: 'Enter His World' },
    bio: { title: 'BIO / Timeline', items: [
      { year: '1989', title: 'Dead End & Crying', desc: 'Diagnosed with cerebral palsy at seven days old. Fate threw him into a long, muddy struggle.' },
      { year: '2005', title: 'Refusing to Compromise', desc: 'Selected as a Paralympic swimmer. He ran home in the rain: "That is not my life."' },
      { year: '2007', title: 'Collapse & Rebuild', desc: 'Studying in Beijing, his trembling hands couldn\'t hold a brush. Out of despair, he pivoted to film editing.' },
      { year: '2015', title: 'A Director is Born', desc: 'Writer, cinematographer, producer, and editor all in one. The first shot opened a channel of light.' }
    ]},
    works: { title: 'FILMOGRAPHY / Sharp Imagery', subtitle: 'No cheap thrills. Only real pain.', btn: 'VIEW FILMS' },
    project: { title: 'Finding Chloe Zhao', sub: 'A Transoceanic Adventure', cardTitle: 'Mission Impossible', cardDesc: 'A Chinese director who struggles to hold a camera steady is knocking on the doors of Hollywood. This is a final stand against machine generation.', btn: 'Join the Journey' },
    phil: { title: '"Don\'t pity. Resonate."', p1: 'I don\'t need to be pitied. I want to be watched.', p2: 'Suffering is not a selling point. Authenticity is power.', p3: 'Machines replicate perfection. Only humans create truth.' },
    footer: { end: 'THE END', text1: '2:30 AM. A city\'s garbage scoured.\nJust to retrieve a piece of footage.', text2: 'He is not just making films,\nhe is proving:', strong: 'Humans can beat fate.' }
  }
};

export default function Portfolio({ lang = 'en' }) {
  const [heroProgress, setHeroProgress] = useState(0);
  const [navVisible, setNavVisible] = useState(false);
  const t = dict[lang];

  useEffect(() => {
    const handleScroll = () => {
      // 1. Show the nav bar after 50px of scrolling
      setNavVisible(window.scrollY > 50);

      // 2. Dynamic Math (Recalculated every scroll to prevent browser bugs)
      // The section is 400vh tall, so the scrollable space is 3x the window height.
      const scrollDistance = window.innerHeight * 3;
      
      let progress = window.scrollY / scrollDistance;
      
      // Force progress to stay between 0.0 and 1.0
      if (progress < 0) progress = 0;
      if (progress > 1) progress = 1;

      setHeroProgress(progress);
    };

    // Listen for scroll events
    window.addEventListener('scroll', handleScroll);
    
    // Trigger the math once immediately upon loading
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-black text-gray-200 font-sans selection:bg-blue-900 selection:text-white">
      
      {/* 🔴 DIAGNOSTIC PROGRESS BAR: Watch this when you scroll! 🔴 */}
      <div 
        className="fixed top-0 left-0 h-1 bg-blue-500 z-[100] transition-all duration-75" 
        style={{ width: `${heroProgress * 100}%` }}
      ></div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-opacity duration-1000 p-6 flex justify-between items-center bg-gradient-to-b from-black to-transparent ${navVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="text-xl font-bold tracking-tighter uppercase italic">{t.nav.name}</div>
        <div className="hidden md:flex items-center space-x-8 text-sm tracking-widest uppercase font-medium">
          <a href="#bio" className="text-zinc-400 hover:text-white transition-colors">{t.nav.bio}</a>
          <a href="#works" className="text-zinc-400 hover:text-white transition-colors">{t.nav.works}</a>
          <a href="#new-project" className="text-zinc-400 hover:text-white transition-colors">{t.nav.project}</a>
          <div className="h-4 w-px bg-zinc-700 mx-2"></div>
          <a href={t.nav.switchLink} className="text-blue-400 hover:text-blue-300 transition-colors">
            {t.nav.switchText}
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[400vh] bg-black">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-black to-black opacity-50"></div>
          </div>
          
          <div className="relative z-20 w-full max-w-4xl px-8 h-[50vh]">
            
            {/* Screen 1 (0% to 25%) */}
            <div className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-700 transform ${heroProgress < 0.25 ? 'opacity-100 translate-y-0 z-30' : 'opacity-0 -translate-y-10 z-0 pointer-events-none'}`}>
              <h2 className="text-blue-400 text-sm tracking-widest mb-4">{t.hero.loc}</h2>
              <p className="text-4xl md:text-6xl font-light leading-tight whitespace-pre-line">{t.hero.text1}</p>
            </div>

            {/* Screen 2 (25% to 50%) */}
            <div className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-700 transform ${heroProgress >= 0.25 && heroProgress < 0.5 ? 'opacity-100 translate-y-0 z-30' : 'opacity-0 translate-y-10 z-0 pointer-events-none'}`}>
              <p className="text-gray-500 text-sm mb-4 tracking-widest uppercase">{t.hero.date}</p>
              <h2 className="text-4xl md:text-6xl font-bold italic mb-6">{t.hero.quote1}</h2>
              <p className="text-xl text-gray-400 italic">{t.hero.doc}</p>
            </div>

            {/* Screen 3 (50% to 75%) */}
            <div className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-700 transform ${heroProgress >= 0.5 && heroProgress < 0.75 ? 'opacity-100 translate-y-0 z-30' : 'opacity-0 translate-y-10 z-0 pointer-events-none'}`}>
              <span className="text-7xl font-black text-white/5 uppercase mb-4 block">FIGHT BACK</span>
              <p className="text-2xl md:text-4xl font-light mb-4">{t.hero.flow}</p>
              <p className="text-blue-500 text-xl font-bold">{t.hero.action}</p>
            </div>

            {/* Screen 4 (75% to 100%) */}
            <div className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-700 transform ${heroProgress >= 0.75 ? 'opacity-100 translate-y-0 z-30' : 'opacity-0 translate-y-10 z-0 pointer-events-none'}`}>
              <div className="w-16 h-1 bg-blue-600 mb-8 mx-auto"></div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight whitespace-pre-line">
                {t.hero.quote2}
              </h1>
              <a href="#bio" className="px-10 py-4 border border-white hover:bg-white hover:text-black transition-all uppercase tracking-widest text-sm inline-block">
                {t.hero.btn}
              </a>
            </div>
            
          </div>
          
          <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center transition-opacity duration-500 ${heroProgress >= 0.9 ? 'opacity-0' : 'opacity-30 animate-bounce'}`}>
            <ChevronDown size={24} />
          </div>
        </div>
      </section>

      {/* Rest of the sections (Bio, Works, Project, Footer) remain identical... */}
      <section id="bio" className="py-32 px-6 max-w-6xl mx-auto border-t border-white/10 relative z-40 bg-black">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <h2 className="text-sm tracking-widest text-blue-500 uppercase font-bold sticky top-32">{t.bio.title}</h2>
          </div>
          <div className="md:col-span-3 space-y-24">
            {t.bio.items.map((item, i) => (
              <div key={i} className="group relative pl-8 border-l border-white/20 py-4 hover:border-blue-500 transition-colors">
                <div className="absolute -left-[5px] top-6 w-2 h-2 bg-white group-hover:bg-blue-500 transition-colors"></div>
                <span className="text-blue-500 font-mono font-bold tracking-widest mb-2 block">{item.year}</span>
                <h3 className="text-2xl font-bold mb-4 text-white">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed max-w-lg">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="works" className="py-32 bg-zinc-950 px-6 relative z-40">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-sm tracking-widest text-blue-500 uppercase font-bold mb-4">{t.works.title}</h2>
          <p className="text-4xl font-light italic mb-16">{t.works.subtitle}</p>
          <a href={`/${lang}/films`} className="inline-flex items-center space-x-3 bg-white text-black px-10 py-5 rounded-sm hover:bg-blue-500 hover:text-white transition-all font-bold tracking-widest uppercase">
            <span>{t.works.btn}</span>
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      <section id="new-project" className="py-32 relative overflow-hidden bg-black z-40">
        <div className="absolute inset-0 opacity-20 flex justify-between pointer-events-none">
          <div className="w-1/3 bg-blue-900/20 blur-[100px]"></div>
          <div className="w-1/3 bg-orange-900/20 blur-[100px]"></div>
        </div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter mb-4">{t.project.title}</h2>
            <p className="text-xl text-blue-400 tracking-widest uppercase">{t.project.sub}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="p-8 border border-white/10 bg-white/5 backdrop-blur-md rounded-lg">
                <h3 className="text-2xl font-bold mb-4 text-white">{t.project.cardTitle}</h3>
                <p className="text-gray-400 leading-relaxed">{t.project.cardDesc}</p>
              </div>
              <button className="w-full py-5 bg-blue-700 hover:bg-blue-600 text-white font-bold tracking-widest uppercase flex items-center justify-center space-x-3 transition-all rounded">
                <span>{t.project.btn}</span>
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="relative aspect-video bg-zinc-900 border border-white/20 rounded-lg flex items-center justify-center group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-60"></div>
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <div className="w-20 h-20 rounded-full border border-white/50 flex items-center justify-center hover:scale-110 hover:bg-white/10 transition-all cursor-pointer">
                  <Play fill="white" size={32} className="ml-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-32 bg-black border-t border-white/5 px-6 relative z-40">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light italic mb-12">{t.phil.title}</h2>
          <div className="space-y-6 text-xl text-gray-400 font-light mb-32">
            <p>{t.phil.p1}</p>
            <p>{t.phil.p2}</p>
            <p>{t.phil.p3}</p>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-blue-500 tracking-widest text-sm font-bold mb-6">{t.footer.end}</p>
            <p className="text-3xl font-light italic leading-relaxed whitespace-pre-line">{t.footer.text1}</p>
            <div className="h-12 w-px bg-blue-500 mx-auto my-8"></div>
            <p className="text-xl text-gray-400 whitespace-pre-line">
              {t.footer.text2} <span className="text-white font-bold">{t.footer.strong}</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}