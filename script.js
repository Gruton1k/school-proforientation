// ===== Ждём загрузки DOM =====
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== Данные профессий =====
    var professions = [
        {
            id: 1,
            title: 'Машиностроение и мехатроника',
            category: 'engineering',
            description: 'Проектирование, производство и обслуживание машин, механизмов и мехатронных систем.',
            icon: '⚙️',
            details: {
                skills: 'Физика, математика, черчение, программирование микроконтроллеров',
                education: 'Технические вузы, колледжи машиностроительного профиля',
                prospects: 'Инженер-конструктор, технолог, мехатроник',
                salary: '60 000 – 180 000 ₽'
            },
            tags: ['инженерия', 'производство', 'механика']
        },
        {
            id: 2,
            title: 'Робототехника и автоматизация',
            category: 'engineering',
            description: 'Создание и программирование роботов для промышленности, медицины и других сфер.',
            icon: '🤖',
            details: {
                skills: 'Python, C++, электроника, механика, сенсорика',
                education: 'Робототехнические факультеты, мехмат, физтех',
                prospects: 'Инженер-робототехник, разработчик АСУ ТП',
                salary: '70 000 – 250 000 ₽'
            },
            tags: ['роботы', 'программирование', 'инновации']
        },
        {
            id: 3,
            title: 'Электроника и радиотехника',
            category: 'engineering',
            description: 'Разработка электронных устройств, схем, печатных плат и радиотехнического оборудования.',
            icon: '🔌',
            details: {
                skills: 'Схемотехника, пайка, работа с измерительными приборами',
                education: 'Радиотехнические факультеты, колледжи связи',
                prospects: 'Инженер-электронщик, радиотехник, разработчик плат',
                salary: '55 000 – 160 000 ₽'
            },
            tags: ['электроника', 'схемы', 'приборы']
        },
        {
            id: 4,
            title: 'Энергетика и электротехника',
            category: 'engineering',
            description: 'Генерация и распределение электроэнергии, обслуживание энергосистем.',
            icon: '⚡',
            details: {
                skills: 'Электротехника, знание ПУЭ, работа с оборудованием',
                education: 'Энергетические институты, электромеханические колледжи',
                prospects: 'Инженер-энергетик, электромонтажник, диспетчер',
                salary: '50 000 – 170 000 ₽'
            },
            tags: ['электричество', 'энергия', 'сети']
        },
        {
            id: 5,
            title: 'Материаловедение и металлургия',
            category: 'engineering',
            description: 'Изучение свойств материалов, разработка сплавов и технологий обработки металлов.',
            icon: '🔬',
            details: {
                skills: 'Химия, физика твёрдого тела, лабораторный анализ',
                education: 'Металлургические институты, химфаки университетов',
                prospects: 'Инженер-металлург, материаловед, лаборант',
                salary: '55 000 – 150 000 ₽'
            },
            tags: ['металлы', 'сплавы', 'исследования']
        },
        {
            id: 6,
            title: 'Технологические производства',
            category: 'engineering',
            description: 'Организация производственных процессов, внедрение бережливых технологий.',
            icon: '🏗️',
            details: {
                skills: 'Управление процессами, логистика, Lean, ISO',
                education: 'Инженерно-экономические факультеты, технические колледжи',
                prospects: 'Технолог производства, начальник цеха',
                salary: '50 000 – 140 000 ₽'
            },
            tags: ['производство', 'управление', 'оптимизация']
        },
        {
            id: 7,
            title: 'Технологические машины и оборудование',
            category: 'engineering',
            description: 'Проектирование и ремонт станков, прессов и промышленного оборудования.',
            icon: '🔧',
            details: {
                skills: 'Черчение, сопромат, гидравлика, диагностика',
                education: 'Машиностроительные факультеты, индустриальные колледжи',
                prospects: 'Инженер-механик, мастер по ремонту',
                salary: '55 000 – 150 000 ₽'
            },
            tags: ['оборудование', 'ремонт', 'станки']
        },
        {
            id: 8,
            title: 'Качество и управление в техсистемах',
            category: 'engineering',
            description: 'Контроль качества продукции, внедрение систем менеджмента качества.',
            icon: '✅',
            details: {
                skills: 'Статистика, метрология, ISO 9001, внимательность',
                education: 'Технические вузы, "Управление качеством"',
                prospects: 'Инженер по качеству, аудитор, метролог',
                salary: '45 000 – 130 000 ₽'
            },
            tags: ['качество', 'стандарты', 'контроль']
        },
        {
            id: 9,
            title: 'Приборостроение',
            category: 'engineering',
            description: 'Разработка точных измерительных приборов и контрольно-измерительной аппаратуры.',
            icon: '📐',
            details: {
                skills: 'Точная механика, оптика, электроника, калибровка',
                education: 'Приборостроительные факультеты, оптико-механические колледжи',
                prospects: 'Инженер-приборостроитель, настройщик КИПиА',
                salary: '50 000 – 140 000 ₽'
            },
            tags: ['приборы', 'измерения', 'точность']
        },
        {
            id: 10,
            title: 'Нефтегазовое дело',
            category: 'engineering',
            description: 'Разведка, бурение, добыча и переработка нефти и природного газа.',
            icon: '🛢️',
            details: {
                skills: 'Геология, химия нефти, бурение, трубопроводы',
                education: 'Нефтегазовые университеты, горные институты',
                prospects: 'Инженер-буровик, геолог-нефтяник',
                salary: '80 000 – 300 000 ₽'
            },
            tags: ['нефть', 'газ', 'добыча']
        },
        {
            id: 11,
            title: 'Химическая технология',
            category: 'engineering',
            description: 'Разработка химических процессов и производство химических веществ и материалов.',
            icon: '🧪',
            details: {
                skills: 'Органическая химия, лабораторный синтез, ТБ',
                education: 'Химико-технологические институты, химфаки',
                prospects: 'Химик-технолог, лаборант, инженер-химик',
                salary: '50 000 – 160 000 ₽'
            },
            tags: ['химия', 'производство', 'лаборатория']
        },
        {
            id: 12,
            title: 'Информационные системы и программирование',
            category: 'it',
            description: 'Разработка ПО, баз данных и информационных систем для бизнеса.',
            icon: '💻',
            details: {
                skills: 'Python, Java, C#, SQL, алгоритмы, Git',
                education: 'Факультеты ИТ, колледжи программирования',
                prospects: 'Разработчик ПО, системный аналитик',
                salary: '80 000 – 350 000 ₽'
            },
            tags: ['программирование', 'базы данных', 'алгоритмы']
        },
        {
            id: 13,
            title: 'Кибербезопасность и сети',
            category: 'it',
            description: 'Защита информации и компьютерных систем от кибератак.',
            icon: '🛡️',
            details: {
                skills: 'Сетевые протоколы, криптография, Linux, этичный хакинг',
                education: 'Факультеты ИБ, сетевые академии, сертификации CISCO',
                prospects: 'Специалист по ИБ, пентестер, сетевой администратор',
                salary: '90 000 – 400 000 ₽'
            },
            tags: ['безопасность', 'сети', 'защита']
        },
        {
            id: 14,
            title: 'Разработка игр и приложений',
            category: 'it',
            description: 'Создание игр и мобильных приложений на Unity, Unreal Engine.',
            icon: '🎮',
            details: {
                skills: 'C#, C++, Unity, Unreal Engine, геймдизайн',
                education: 'GameDev-факультеты, школы разработки игр',
                prospects: 'Game-разработчик, Unity-программист',
                salary: '70 000 – 300 000 ₽'
            },
            tags: ['игры', 'приложения', 'творчество']
        },
        {
            id: 15,
            title: 'Управление цифровыми продуктами',
            category: 'it',
            description: 'Стратегия и развитие цифровых продуктов от идеи до монетизации.',
            icon: '🚀',
            details: {
                skills: 'Аналитика, UX/UI, Agile, маркетинг, метрики',
                education: 'Бизнес-школы, менеджмент, продуктовые курсы',
                prospects: 'Product Manager, Product Owner',
                salary: '100 000 – 450 000 ₽'
            },
            tags: ['продукты', 'управление', 'бизнес']
        },
        {
            id: 16,
            title: 'Тестирование и качество ПО',
            category: 'it',
            description: 'Проверка ПО на ошибки, обеспечение стабильной работы приложений.',
            icon: '🐛',
            details: {
                skills: 'Тестирование, автотесты (Selenium), Jira, SQL',
                education: 'Курсы тестировщиков, технические колледжи',
                prospects: 'QA-инженер, Automation QA, тест-лид',
                salary: '60 000 – 220 000 ₽'
            },
            tags: ['тестирование', 'качество', 'автоматизация']
        },
        {
            id: 17,
            title: 'Монтаж и ремонт промоборудования',
            category: 'technical',
            description: 'Установка, наладка и ремонт станков и производственных линий.',
            icon: '🛠️',
            details: {
                skills: 'Слесарное дело, сварка, чтение чертежей',
                education: 'Индустриальные колледжи, технические училища',
                prospects: 'Слесарь-ремонтник, монтажник, наладчик ЧПУ',
                salary: '45 000 – 120 000 ₽'
            },
            tags: ['монтаж', 'ремонт', 'руки']
        },
        {
            id: 18,
            title: 'Эксплуатация электрического оборудования',
            category: 'technical',
            description: 'Обслуживание электродвигателей, трансформаторов и кабельных линий.',
            icon: '🔋',
            details: {
                skills: 'Электробезопасность, чтение электросхем, мультиметр',
                education: 'Электромеханические колледжи, энерготехникумы',
                prospects: 'Электромонтёр, электромеханик, техник-электрик',
                salary: '40 000 – 130 000 ₽'
            },
            tags: ['электрика', 'обслуживание', 'ремонт']
        },
        {
            id: 19,
            title: 'Эксплуатация подъёмно-транспортных машин',
            category: 'technical',
            description: 'Управление кранами, экскаваторами и строительной техникой.',
            icon: '🚛',
            details: {
                skills: 'Управление спецтехникой, гидравлика, безопасность',
                education: 'Автодорожные колледжи, учебные комбинаты',
                prospects: 'Машинист крана, экскаваторщик, механик',
                salary: '50 000 – 180 000 ₽'
            },
            tags: ['техника', 'строительство', 'управление']
        },
        {
            id: 20,
            title: 'Аддитивные технологии (3D-печать)',
            category: 'technical',
            description: 'Создание изделий методом послойного наращивания из пластика и металла.',
            icon: '🖨️',
            details: {
                skills: '3D-моделирование, Fusion 360, материаловедение',
                education: 'Технические колледжи, курсы 3D-печати',
                prospects: 'Технолог 3D-печати, оператор аддитивных установок',
                salary: '45 000 – 140 000 ₽'
            },
            tags: ['3D', 'печать', 'прототипы']
        },
        {
            id: 21,
            title: 'Оператор станков с ЧПУ',
            category: 'technical',
            description: 'Программирование и управление станками с числовым программным управлением.',
            icon: '🎯',
            details: {
                skills: 'G-код, чтение чертежей, CAD/CAM',
                education: 'Машиностроительные колледжи, центры ЧПУ',
                prospects: 'Оператор ЧПУ, наладчик, технолог-программист',
                salary: '50 000 – 160 000 ₽'
            },
            tags: ['ЧПУ', 'станки', 'программирование']
        },
        {
            id: 22,
            title: 'Конструкторско-технологическое обеспечение',
            category: 'engineering',
            description: 'Разработка конструкторской документации для машиностроения.',
            icon: '📝',
            details: {
                skills: 'КОМПАС-3D, AutoCAD, ЕСКД, сопромат',
                education: 'Конструкторско-технологические факультеты',
                prospects: 'Инженер-конструктор, технолог',
                salary: '55 000 – 160 000 ₽'
            },
            tags: ['конструирование', 'технология', 'чертежи']
        },
        {
            id: 23,
            title: 'Автоматизация технологических процессов',
            category: 'engineering',
            description: 'Внедрение АСУ ТП на базе контроллеров и SCADA-систем.',
            icon: '🖥️',
            details: {
                skills: 'ПЛК (Siemens, ОВЕН), SCADA, датчики, промсети',
                education: 'Факультеты автоматизации, АСУ ТП',
                prospects: 'Инженер АСУ ТП, программист ПЛК',
                salary: '70 000 – 200 000 ₽'
            },
            tags: ['автоматизация', 'контроллеры', 'SCADA']
        },
        {
            id: 24,
            title: 'Агроинженерия и землеустройство',
            category: 'agro',
            description: 'Инженерное обеспечение с/х: техника, мелиорация, кадастровый учёт.',
            icon: '🌾',
            details: {
                skills: 'Агротехника, геодезия, GPS/ГЛОНАСС, кадастр',
                education: 'Аграрные университеты, землеустроительные колледжи',
                prospects: 'Агроинженер, землеустроитель, кадастровый инженер',
                salary: '40 000 – 130 000 ₽'
            },
            tags: ['сельское хозяйство', 'земля', 'техника']
        },
        {
            id: 25,
            title: 'Конструирование электронных средств',
            category: 'engineering',
            description: 'Проектирование печатных плат и производство электронных изделий.',
            icon: '💡',
            details: {
                skills: 'Altium Designer, KiCad, SolidWorks, монтаж',
                education: 'Радиотехнические факультеты, конструкторские бюро',
                prospects: 'Инженер-конструктор РЭА, технолог',
                salary: '60 000 – 180 000 ₽'
            },
            tags: ['электроника', 'проектирование', 'платы']
        }
    ];

    // ===== Элементы DOM =====
    var professionsGrid = document.getElementById('professionsGrid');
    var searchInput = document.getElementById('searchInput');
    var filterTags = document.querySelectorAll('.filter-tag');
    var resultsCount = document.getElementById('resultsCount');
    var noResults = document.getElementById('noResults');
    var modalOverlay = document.getElementById('modalOverlay');
    var modalContent = document.getElementById('modalContent');
    var modalClose = document.getElementById('modalClose');
    var scrollTopBtn = document.getElementById('scrollTop');

    var currentFilter = 'all';
    var currentSearch = '';

    // ===== Вспомогательные функции =====
    function getCategoryName(category) {
        var names = {
            engineering: 'Инженерное дело',
            it: 'IT и программирование',
            technical: 'Техническая специальность',
            agro: 'Сельское хозяйство'
        };
        return names[category] || category;
    }

    // ===== Генерация карточек =====
    function createProfessionCard(profession, index) {
        var card = document.createElement('div');
        card.className = 'profession-card';
        card.setAttribute('data-category', profession.category);
        card.style.animationDelay = (index * 0.05) + 's';
        
        var tagsHTML = profession.tags.slice(0, 3).map(function(tag) {
            return '<span class="card-tag">' + tag + '</span>';
        }).join('');
        
        card.innerHTML = 
            '<div class="card-number">#' + 
            (profession.id < 10 ? '0' : '') + profession.id + '</div>' +
            '<div class="card-icon ' + profession.category + '">' +
            profession.icon + '</div>' +
            '<h3 class="card-title">' + profession.title + '</h3>' +
            '<p class="card-description">' + profession.description + '</p>' +
            '<div class="card-tags">' + tagsHTML + '</div>' +
            '<div class="card-footer">' +
            '<span class="card-category">' + getCategoryName(profession.category) + '</span>' +
            '<span class="card-arrow">→</span>' +
            '</div>';
        
        card.addEventListener('click', function() {
            openModal(profession);
        });
        
        return card;
    }

    // ===== Рендеринг =====
    function renderProfessions(filter, search) {
        filter = filter || 'all';
        search = search || '';
        
        professionsGrid.innerHTML = '';
        
        var filtered = professions.slice();
        
        // Фильтрация по категории
        if (filter !== 'all') {
            filtered = filtered.filter(function(p) {
                return p.category === filter;
            });
        }
        
        // Поиск
        if (search.trim()) {
            var searchLower = search.toLowerCase().trim();
            filtered = filtered.filter(function(p) {
                return p.title.toLowerCase().indexOf(searchLower) !== -1 ||
                       p.description.toLowerCase().indexOf(searchLower) !== -1 ||
                       p.tags.some(function(tag) {
                           return tag.toLowerCase().indexOf(searchLower) !== -1;
                       }) ||
                       getCategoryName(p.category).toLowerCase().indexOf(searchLower) !== -1;
            });
        }
        
        // Обновление счётчика
        resultsCount.textContent = filtered.length;
        
        // Показ результатов
        if (filtered.length === 0) {
            noResults.style.display = 'block';
            professionsGrid.style.display = 'none';
        } else {
            noResults.style.display = 'none';
            professionsGrid.style.display = 'grid';
            
            filtered.forEach(function(profession, index) {
                var card = createProfessionCard(profession, index);
                professionsGrid.appendChild(card);
            });
        }
    }

    // ===== Модальное окно =====
    function openModal(profession) {
        var detailsHTML = 
            '<div class="modal-detail-item">' +
            '<div class="modal-detail-icon" style="background: #1a73e8;">🧠</div>' +
            '<div class="modal-detail-text">' +
            '<h5>Необходимые навыки</h5>' +
            '<p>' + profession.details.skills + '</p>' +
            '</div></div>' +
            
            '<div class="modal-detail-item">' +
            '<div class="modal-detail-icon" style="background: #ff6d00;">🎓</div>' +
            '<div class="modal-detail-text">' +
            '<h5>Где учиться</h5>' +
            '<p>' + profession.details.education + '</p>' +
            '</div></div>' +
            
            '<div class="modal-detail-item">' +
            '<div class="modal-detail-icon" style="background: #00c853;">📈</div>' +
            '<div class="modal-detail-text">' +
            '<h5>Карьерные перспективы</h5>' +
            '<p>' + profession.details.prospects + '</p>' +
            '</div></div>' +
            
            '<div class="modal-detail-item">' +
            '<div class="modal-detail-icon" style="background: #6c3ce0;">💰</div>' +
            '<div class="modal-detail-text">' +
            '<h5>Уровень дохода</h5>' +
            '<p>' + profession.details.salary + '</p>' +
            '</div></div>';
        
        var tagsHTML = profession.tags.map(function(tag) {
            return '<span class="modal-tag">#' + tag + '</span>';
        }).join('');
        
        modalContent.innerHTML = 
            '<div class="modal-icon-large ' + profession.category + '">' + profession.icon + '</div>' +
            '<span class="modal-category">' + getCategoryName(profession.category) + '</span>' +
            '<h2 class="modal-title">' + profession.title + '</h2>' +
            '<p class="modal-description">' + profession.description + '</p>' +
            '<div class="modal-details">' + detailsHTML + '</div>' +
            '<div class="modal-tags">' + tagsHTML + '</div>';
        
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ===== Обработчики событий =====
    searchInput.addEventListener('input', function(e) {
        currentSearch = e.target.value;
        renderProfessions(currentFilter, currentSearch);
    });

    filterTags.forEach(function(tag) {
        tag.addEventListener('click', function() {
            filterTags.forEach(function(t) {
                t.classList.remove('active');
            });
            tag.classList.add('active');
            currentFilter = tag.getAttribute('data-filter');
            renderProfessions(currentFilter, currentSearch);
        });
    });

    modalClose.addEventListener('click', closeModal);
    
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeModal();
    });

    // Кнопка "Наверх"
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== ПЕРВЫЙ ЗАПУСК =====
    console.log('✅ Сайт профориентации загружен!');
    console.log('📊 Всего профессий: ' + professions.length);
    console.log('🔍 Фильтры готовы, поиск работает');
    
    renderProfessions('all', '');
    
    console.log('🎯 Карточки отрендерены: ' + document.querySelectorAll('.profession-card').length + ' шт.');

});