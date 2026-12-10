const translations = {
  en: {
    navWork:"WORK", navAnimations:"ANIMATIONS", navAbout:"ABOUT", navContact:"CONTACT", navHome:"HOME", availability:"AVAILABLE FOR PROJECTS",
    heroKicker:"INDEPENDENT 3D ARTIST", heroTools:"BLENDER · CHARACTER ANIMATION", heroTitle:"Bringing<br><em>characters</em><br>to life.", heroIntro:"I create character animation with a focus on mood, movement, and personality.", selectedWorks:"SELECTED WORKS", scrollExplore:"SCROLL TO EXPLORE ↓", remote:"BASED IN — OPEN TO REMOTE WORK", scrollDown:"SCROLL DOWN TO EXPLORE <span class=\"arrow-down\">↘</span>",
    selectedEyebrow:"01 / SELECTED WORK", selectedTitle:"Selected <em>projects.</em>", selectedDesc:"A selection of character animation studies and performances. Replace these demo projects with your own work.", characterAnimation:"CHARACTER ANIMATION", demoNote:"DEMO CONTENT — temporary reference images and sample media paths. Replace these with your own character animation clips.",
    aboutEyebrow:"02 / ABOUT", aboutTitle:"Built in 3D.<br><em>Made to feel.</em>", aboutLead:"I’m Roman, a 3D artist working in Blender, focused on character animation and visual storytelling.", aboutText:"I enjoy bringing characters to life through expressive movement, timing, and visual storytelling. I’m open to freelance animation projects and collaborations.", skill1:"CHARACTER ANIMATION", skill2:"BODY MECHANICS", skill3:"ACTING & TIMING",
    contactEyebrow:"03 / CONTACT", contactTitle:"Have a project<br>in <em>mind?</em>", contactText:"Tell me what you’re making. Let’s bring it to life.", footerText:"DESIGNED & BUILT FOR CHARACTER ANIMATION", backTop:"BACK TO TOP ↑",
    allEyebrow:"ANIMATION ARCHIVE / 2026", allTitle:"All <em>animations.</em>", allDesc:"Browse the full collection of character animation projects.", allProjectsEyebrow:"01 / FULL COLLECTION", allProjectsTitle:"All <em>projects.</em>", allProjectsDesc:"Every character animation in one place. Select a project to watch it in a larger view.",
    card1Title:"Character performance 01", card2Title:"Motion study 02", card3Title:"Character acting 03", cardSubtitle1:"Character animation · Blender", cardSubtitle2:"Animation · Timing", cardSubtitle3:"Character animation · Blender", category:"Character animation", modalClose:"Close project details"
  },
  ru: {
    navWork:"РАБОТЫ", navAnimations:"АНИМАЦИИ", navAbout:"ОБО МНЕ", navContact:"КОНТАКТЫ", navHome:"ГЛАВНАЯ", availability:"ОТКРЫТ К ПРОЕКТАМ",
    heroKicker:"НЕЗАВИСИМЫЙ 3D-ХУДОЖНИК", heroTools:"BLENDER · АНИМАЦИЯ ПЕРСОНАЖЕЙ", heroTitle:"Оживляю<br><em>персонажей.</em>", heroIntro:"Создаю анимацию персонажей, уделяя внимание настроению, движению и характеру.", selectedWorks:"ИЗБРАННЫЕ РАБОТЫ", scrollExplore:"ЛИСТАЙТЕ ВНИЗ ↓", remote:"РАБОТАЮ УДАЛЁННО ПО ВСЕМУ МИРУ", scrollDown:"ЛИСТАЙТЕ ВНИЗ <span class=\"arrow-down\">↘</span>",
    selectedEyebrow:"01 / ИЗБРАННЫЕ РАБОТЫ", selectedTitle:"Избранные <em>проекты.</em>", selectedDesc:"Подборка анимационных этюдов и сцен с персонажами. Замените демонстрационные проекты своими работами.", characterAnimation:"АНИМАЦИЯ ПЕРСОНАЖЕЙ", demoNote:"ДЕМОНСТРАЦИОННЫЙ КОНТЕНТ — временные изображения и пути к видео. Замените их своими анимациями персонажей.",
    aboutEyebrow:"02 / ОБО МНЕ", aboutTitle:"Создано в 3D.<br><em>Чтобы чувствовать.</em>", aboutLead:"Я Роман, 3D-художник, работаю в Blender и специализируюсь на анимации персонажей и визуальном повествовании.", aboutText:"Мне нравится оживлять персонажей с помощью выразительных движений, точного тайминга и визуального повествования. Открыт к фриланс-проектам и сотрудничеству.", skill1:"АНИМАЦИЯ ПЕРСОНАЖЕЙ", skill2:"МЕХАНИКА ТЕЛА", skill3:"АКТЁРСКАЯ ИГРА И ТАЙМИНГ",
    contactEyebrow:"03 / КОНТАКТЫ", contactTitle:"Есть идея<br>для <em>проекта?</em>", contactText:"Расскажите о своей задумке — давайте воплотим её в жизнь.", footerText:"САЙТ-ПОРТФОЛИО АНИМАТОРА ПЕРСОНАЖЕЙ", backTop:"НАВЕРХ ↑",
    allEyebrow:"АРХИВ АНИМАЦИЙ / 2026", allTitle:"Все <em>анимации.</em>", allDesc:"Полная подборка проектов по анимации персонажей.", allProjectsEyebrow:"01 / ВСЕ РАБОТЫ", allProjectsTitle:"Все <em>проекты.</em>", allProjectsDesc:"Все анимации персонажей в одном месте. Нажмите на проект, чтобы открыть его в большом окне.",
    card1Title:"Анимация персонажа 01", card2Title:"Исследование движения 02", card3Title:"Актёрская анимация 03", cardSubtitle1:"Анимация персонажа · Blender", cardSubtitle2:"Анимация · Тайминг", cardSubtitle3:"Анимация персонажа · Blender", category:"Анимация персонажа", modalClose:"Закрыть описание проекта"
  }
};
const langButton = document.querySelector('.language-toggle');
function applyLanguage(lang) {
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { const key=el.dataset.i18n; if(dict[key] !== undefined) el.innerHTML=dict[key]; });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { const key=el.dataset.i18nHtml; if(dict[key] !== undefined) el.innerHTML=dict[key]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { const key=el.dataset.i18nAria; if(dict[key] !== undefined) el.setAttribute('aria-label', dict[key]); });
  document.querySelectorAll('.project-open').forEach((button, i) => {
    const titleKey = ['card1Title','card2Title','card3Title'][i];
    const subtitleKey = ['cardSubtitle1','cardSubtitle2','cardSubtitle3'][i];
    const title = lang === 'ru' ? button.dataset.titleRu : button.dataset.title;
    const category = lang === 'ru' ? button.dataset.categoryRu : button.dataset.category;
    const description = lang === 'ru' ? button.dataset.descriptionRu : button.dataset.description;
    button.dataset.currentTitle = title || dict[titleKey];
    button.dataset.currentCategory = category || dict.category;
    button.dataset.currentDescription = description || '';
    const h3=button.querySelector('.project-meta h3'); if(h3) h3.textContent=dict[titleKey];
    const sub=button.querySelector('.project-meta p'); if(sub) sub.textContent=dict[subtitleKey];
    button.setAttribute('aria-label', (lang==='ru'?'Открыть проект ':'Open project ') + (title || dict[titleKey]));
  });
  if(langButton){ langButton.textContent = lang==='en'?'RU':'EN'; langButton.setAttribute('aria-label',lang==='en'?'Переключить на русский':'Switch to English'); }
  try { localStorage.setItem('romanPortfolioLanguage', lang); } catch(e) {}
}
let currentLanguage='en';
try { currentLanguage=localStorage.getItem('romanPortfolioLanguage') || 'en'; } catch(e) {}
applyLanguage(currentLanguage);
langButton?.addEventListener('click', () => { currentLanguage=currentLanguage==='en'?'ru':'en'; applyLanguage(currentLanguage); });

const modal = document.querySelector('.project-modal');
const modalMedia = document.querySelector('.modal-media');
const modalTitle = document.querySelector('.modal-title');
const modalCategory = document.querySelector('.modal-category');
const modalDescription = document.querySelector('.modal-description');
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
  heroVideo.addEventListener('canplay', () => document.querySelector('.hero-visual')?.classList.add('has-video'), { once: true });
  heroVideo.addEventListener('error', () => document.querySelector('.hero-visual')?.classList.remove('has-video'));
  window.addEventListener('load', () => heroVideo.load(), { once: true });
}
const previewVideos = document.querySelectorAll('.project-video');
if ('IntersectionObserver' in window) {
  const videoObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    const video=entry.target, frame=video.closest('.project-image');
    if(entry.isIntersecting){ if(video.dataset.loaded!=='true'){video.load();video.dataset.loaded='true';} video.play().then(()=>frame.classList.add('video-ready')).catch(()=>{}); }
    else video.pause();
  }), {rootMargin:'120px 0px',threshold:0.15});
  previewVideos.forEach(video=>videoObserver.observe(video));
} else { previewVideos.forEach(video=>video.addEventListener('canplay',()=>video.closest('.project-image').classList.add('video-ready'),{once:true})); }

document.querySelectorAll('.project-open').forEach(button => button.addEventListener('click', () => {
  const title=button.dataset.currentTitle || button.dataset.title;
  const category=button.dataset.currentCategory || button.dataset.category;
  const description=button.dataset.currentDescription || button.dataset.description;
  const media=button.dataset.media;
  modalTitle.textContent=title; modalCategory.textContent=category; modalDescription.textContent=description; modalMedia.replaceChildren();
  const isVideo=/\.(mp4|webm|ogg)$/i.test(media), element=document.createElement(isVideo?'video':'img'); element.src=media;
  if(isVideo){element.controls=true;element.autoplay=true;element.loop=true;element.muted=true;element.playsInline=true;element.addEventListener('error',()=>{element.remove();const p=document.createElement('p');p.className='modal-description';p.textContent=(currentLanguage==='ru'?'Добавьте файл анимации: ':'Add your animation file to: ')+media;modalMedia.append(p);},{once:true});}
  else {element.alt=title;element.addEventListener('error',()=>{element.remove();const p=document.createElement('p');p.className='modal-description';p.textContent=(currentLanguage==='ru'?'Добавьте медиафайл проекта: ':'Add your project media to: ')+media;modalMedia.append(p);},{once:true});}
  modalMedia.append(element);modal.showModal();
}));
document.querySelector('.modal-close')?.addEventListener('click',()=>modal.close());
modal?.addEventListener('click',event=>{if(event.target===modal)modal.close();});
modal?.addEventListener('close',()=>modalMedia.replaceChildren());
const menuToggle=document.querySelector('.menu-toggle'), nav=document.querySelector('.main-nav');
menuToggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');}));
