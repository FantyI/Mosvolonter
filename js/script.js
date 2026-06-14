/* ===================================================================
   МОСВОЛОНТЁР — логика лендинга
   =================================================================== */
'use strict';

/* ---------- Набор линейных SVG-иконок (без эмодзи) ---------- */
const ICON = {
    calendar: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9h18M8 2.5v4M16 2.5v4"/></svg>',
    pin:      '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    user:     '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>'
};

/* ===================================================================
   1. СЛАЙДЕР (автоповорот + пауза при наведении)
   =================================================================== */
(function initSlider(){
    const track   = document.getElementById('sliderTrack');
    const slides  = track.children;
    const dotsBox = document.getElementById('sliderDots');
    const slider  = document.getElementById('slider');
    const total   = slides.length;
    let index = 0, timer = null;

    for(let i = 0; i < total; i++){
        const d = document.createElement('button');
        d.className = 'dot' + (i === 0 ? ' active' : '');
        d.setAttribute('aria-label', 'Слайд ' + (i + 1));
        d.addEventListener('click', () => go(i));
        dotsBox.appendChild(d);
    }
    const dots = dotsBox.children;

    function render(){
        track.style.transform = `translateX(-${index * 100}%)`;
        for(let i = 0; i < total; i++) dots[i].classList.toggle('active', i === index);
    }
    function go(i){ index = (i + total) % total; render(); }
    function next(){ go(index + 1); }
    function prev(){ go(index - 1); }

    function start(){ timer = setInterval(next, 4500); }
    function stop(){ clearInterval(timer); }

    document.getElementById('nextBtn').addEventListener('click', next);
    document.getElementById('prevBtn').addEventListener('click', prev);

    // авторотация + остановка, когда курсор наведён на слайдер
    start();
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
})();

/* ===================================================================
   2. ШАПКА — тень при прокрутке + бургер-меню
   =================================================================== */
(function initHeader(){
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 10);
    });
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    burger.addEventListener('click', () => nav.classList.toggle('open'));
    nav.addEventListener('click', e => { if(e.target.tagName === 'A') nav.classList.remove('open'); });
})();

/* ===================================================================
   3. ОБЩАЯ ЛОГИКА МОДАЛЬНЫХ ОКОН
   =================================================================== */
function openModal(id){ document.getElementById(id).classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeModal(modal){ modal.classList.remove('open'); document.body.style.overflow = ''; }

document.addEventListener('click', e => {
    if(e.target.hasAttribute('data-close')) closeModal(e.target.closest('.modal'));
});
document.addEventListener('keydown', e => {
    if(e.key === 'Escape') document.querySelectorAll('.modal.open').forEach(closeModal);
});

/* видео «О движении» */
document.getElementById('aboutVideoBtn').addEventListener('click', () => openModal('videoModal'));
document.getElementById('videoModal').addEventListener('click', e => {
    if(e.target.hasAttribute('data-close')) document.getElementById('aboutVideo').pause();
});

/* ===================================================================
   4. ЭКРАН 2 — НАПРАВЛЕНИЯ (карточки + модалка «Подробнее»)
   =================================================================== */
const directions = [
    {
        title: 'Социальное волонтёрство',
        img: 'img/dir-social.jpg',
        short: 'Помощь пожилым соседям, ветеранам и детям из социальных учреждений.',
        full:  'Социальные волонтёры навещают одиноких пожилых людей, помогают по хозяйству ' +
               'и с покупками, сопровождают маломобильных москвичей, проводят время с ребятами из ' +
               'детских домов. Здесь не нужны суперспособности — достаточно желания быть рядом и ' +
               'готовности уделить пару часов в неделю тем, кому это правда важно.'
    },
    {
        title: 'Событийное волонтёрство',
        img: 'img/dir-event.jpg',
        short: 'Городские праздники, форумы, спортивные и культурные события.',
        full:  'Событийные волонтёры — те самые ребята в фирменных футболках, без которых не ' +
               'обходится ни один крупный форум, фестиваль или марафон. Встречают гостей, работают ' +
               'на регистрации, подсказывают участникам, помогают организаторам. Отличный способ ' +
               'попасть за кулисы больших городских проектов и поработать в живой команде.'
    },
    {
        title: 'Экологическое волонтёрство',
        img: 'img/dir-eco.jpg',
        short: 'Субботники, высадка деревьев, раздельный сбор и эко-просвещение.',
        full:  'Экологические волонтёры приводят в порядок парки и берега рек, высаживают деревья, ' +
               'устраивают акции по раздельному сбору отходов и рассказывают горожанам, как меньше ' +
               'мусорить. Работа на свежем воздухе, заметный результат к вечеру и компания таких же ' +
               'неравнодушных людей — за это направление и любят.'
    },
    {
        title: 'Медиаволонтёрство',
        img: 'img/dir-media.jpg',
        short: 'Фото и видео, тексты, соцсети и освещение добровольческих проектов.',
        full:  'Медиаволонтёры рассказывают о добрых делах так, чтобы о них узнал весь город: снимают ' +
               'репортажи, монтируют ролики, пишут посты и ведут соцсети мероприятий. Если вам ближе ' +
               'камера и текст, чем грабли и регистрация, — это направление даст реальную практику в ' +
               'медиа и портфолио, которое не стыдно показать.'
    }
];

(function renderDirections(){
    const box = document.getElementById('directionsCards');
    directions.forEach((d, i) => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML =
            `<div class="card__photo"><img class="card__img" src="${d.img}" alt="${d.title}" loading="lazy"></div>
             <div class="card__body">
                <h3 class="card__title">${d.title}</h3>
                <p class="card__desc">${d.short}</p>
                <button class="btn btn--outline" data-dir="${i}">Подробнее</button>
             </div>`;
        box.appendChild(card);
    });
    box.addEventListener('click', e => {
        const btn = e.target.closest('[data-dir]');
        if(!btn) return;
        const d = directions[+btn.dataset.dir];
        document.getElementById('dmImg').src = d.img;
        document.getElementById('dmImg').alt = d.title;
        document.getElementById('dmTitle').textContent = d.title;
        document.getElementById('dmText').textContent  = d.full;
        openModal('directionModal');
    });
})();

/* ===================================================================
   5. ЭКРАН 3 — МЕРОПРИЯТИЯ (карточки + форма регистрации)
   =================================================================== */
const events = [
    { title:'Эко-субботник «Чистый берег»', img:'img/ev-eco.jpg',
      date:'5 июля 2026, сбор в 10:00', addr:'Парк «Серебряный бор», 2-я линия', age:'от 16 лет' },
    { title:'Московский марафон — 2026',    img:'img/ev-marathon.jpg',
      date:'14 сентября 2026, с 7:00',  addr:'Лужнецкая наб., 24',  age:'от 18 лет' },
    { title:'Семейный день в Парке Горького', img:'img/ev-kids.jpg',
      date:'1 июня 2026, 12:00–18:00',  addr:'Парк Горького, главная сцена', age:'от 14 лет' },
    { title:'День донора на Шаболовке',     img:'img/ev-donor.jpg',
      date:'20 июля 2026, 9:00–14:00',  addr:'ул. Шаболовка, 48',  age:'от 18 лет' }
];

(function renderEvents(){
    const box = document.getElementById('eventsCards');
    events.forEach((ev, i) => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML =
            `<div class="card__photo"><img class="card__img" src="${ev.img}" alt="${ev.title}" loading="lazy"></div>
             <div class="card__body">
                <h3 class="card__title">${ev.title}</h3>
                <div class="card__meta">
                    <span>${ICON.calendar}<span><b>Дата:</b> ${ev.date}</span></span>
                    <span>${ICON.pin}<span><b>Адрес:</b> ${ev.addr}</span></span>
                    <span>${ICON.user}<span><b>Возраст:</b> ${ev.age}</span></span>
                </div>
                <button class="btn btn--primary" data-event="${i}">Записаться волонтёром</button>
             </div>`;
        box.appendChild(card);
    });
    box.addEventListener('click', e => {
        const btn = e.target.closest('[data-event]');
        if(!btn) return;
        document.getElementById('formEventName').textContent = events[+btn.dataset.event].title;
        resetForm();
        openModal('formModal');
    });
})();

/* ===================================================================
   6. ЭКРАН 4 — АНИМИРОВАННАЯ ГАЛЕРЕЯ
   =================================================================== */
const gallery = [
    { img:'img/g1.jpg', cap:'Высадка деревьев в Битцевском лесу', big:true },
    { img:'img/g2.jpg', cap:'Городской фестиваль «День добра»' },
    { img:'img/g3.jpg', cap:'Финиш Московского марафона — 2025' },
    { img:'img/g4.jpg', cap:'Поздравляем ветеранов на дому' },
    { img:'img/g5.jpg', cap:'Сбор кормов для приютов' },
    { img:'img/g6.jpg', cap:'Школа волонтёров, осенний набор' }
];

(function renderGallery(){
    const box = document.getElementById('galleryGrid');
    gallery.forEach(g => {
        const item = document.createElement('figure');
        item.className = 'gallery__item' + (g.big ? ' gallery__item--big' : '');
        item.innerHTML =
            `<img src="${g.img}" alt="${g.cap}" loading="lazy">
             <figcaption class="gallery__cap">${g.cap}</figcaption>`;
        box.appendChild(item);
    });
})();

/* ===================================================================
   7. ФОРМА РЕГИСТРАЦИИ — валидация
   =================================================================== */
const form    = document.getElementById('regForm');
const success = document.getElementById('formSuccess');

const rules = {
    fio: {
        test: v => /^[А-ЯЁ][а-яё]+\s+[А-ЯЁ][а-яё]+(\s+[А-ЯЁ][а-яё]+)?$/.test(v.trim()),
        msg:  'Введите ФИО кириллицей: минимум имя и фамилия с заглавных букв'
    },
    email: {
        test: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
        msg:  'Введите корректный почтовый адрес'
    },
    password: {
        test: v => v.length >= 6,
        msg:  'Пароль должен содержать не менее 6 символов'
    }
};

function validateField(name){
    const input = form.elements[name];
    const errEl = form.querySelector(`[data-error-for="${name}"]`);
    const value = input.value;
    let ok = true, msg = '';

    if(!value.trim()){ ok = false; msg = 'Поле обязательно для заполнения'; }
    else if(!rules[name].test(value)){ ok = false; msg = rules[name].msg; }

    input.classList.toggle('invalid', !ok);
    input.classList.toggle('valid', ok);
    errEl.textContent = msg;
    return ok;
}

function validateForm(){
    return Object.keys(rules).map(validateField).every(Boolean);
}

function resetForm(){
    form.reset();
    success.textContent = '';
    form.querySelectorAll('input').forEach(i => i.classList.remove('valid', 'invalid'));
    form.querySelectorAll('.field__error').forEach(e => e.textContent = '');
}

Object.keys(rules).forEach(name => {
    form.elements[name].addEventListener('input', () => { if(form.elements[name].classList.contains('invalid')) validateField(name); });
    form.elements[name].addEventListener('blur',  () => validateField(name));
});

form.addEventListener('submit', e => {
    e.preventDefault();
    if(validateForm()){
        success.style.color = '#27ae60';
        success.textContent = '✓ Заявка принята! Мы напишем вам на почту.';
        setTimeout(resetForm, 2500);
    } else {
        success.style.color = '#e74c3c';
        success.textContent = 'Проверьте правильность заполнения полей.';
    }
});

form.querySelector('[data-action="login"]').addEventListener('click', () => {
    const emailOk = validateField('email');
    const passOk  = validateField('password');
    if(emailOk && passOk){
        success.style.color = '#27ae60';
        success.textContent = '✓ Вход выполнен. С возвращением!';
    } else {
        success.style.color = '#e74c3c';
        success.textContent = 'Для входа укажите корректные почту и пароль.';
    }
});

form.addEventListener('reset', resetForm);
