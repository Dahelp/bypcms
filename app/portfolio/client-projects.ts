import type {PortfolioProject} from "./data";
export const clientProjects:PortfolioProject[] = [
  {
    "slug": "mlt-maschinen",
    "title": "MLT Maschinen",
    "kind": "client",
    "category": "Промышленное оборудование",
    "year": "2026",
    "lead": "Полная разработка сайта промышленного оборудования: индивидуальный дизайн, каталог и собственная CMS.",
    "description": "Немецкоязычный сайт MLT Maschinenhandel объединяет каталог машин, услуги по шлифовальным станкам и обращения клиентов. Управление контентом реализовано на PHP и SQLite.",
    "result": "Обновлённый mlt-maschinen.de опубликован с каталогом оборудования, страницами Service и Fachhändler и собственной панелью управления.",
    "image": "/showcase/mlt-maschinen-home.jpg",
    "accent": "#00a19b",
    "demoUrl": "https://mlt-maschinen.de/",
    "languages": [
      "DE"
    ],
    "featured": false,
    "features": [
      "Каталог оборудования",
      "Технические карточки машин",
      "Услуги по шлифовальным станкам",
      "Выбор товаров для главной",
      "Обращения клиентов",
      "Адаптивная вёрстка"
    ],
    "modules": [],
    "services": [
      "Индивидуальный дизайн",
      "Разработка каталога и CMS",
      "Перенос со старого сайта",
      "Публикация и автодеплой"
    ],
    "en": {
      "title": "MLT Maschinen",
      "category": "Industrial machinery",
      "lead": "Full development of an industrial machinery website with a custom design, catalog and purpose-built CMS.",
      "description": "A German-language MLT Maschinenhandel website connecting machinery listings, grinding-machine services and customer inquiries. Content is managed through a custom PHP and SQLite CMS.",
      "result": "The renewed mlt-maschinen.de is live with a machinery catalog, Service and Fachhändler pages and its own content management panel.",
      "features": [
        "Machinery catalog",
        "Technical product pages",
        "Grinding-machine services",
        "Homepage product selection",
        "Customer inquiries",
        "Responsive layouts"
      ],
      "services": [
        "Custom visual design",
        "Catalog and CMS development",
        "Migration from the previous website",
        "Launch and automated deployment"
      ]
    },
    "study": {
      "task": {
        "ru": "Заменить устаревший сайт на Joomla современным каталогом оборудования. Представить услуги по ремонту, модернизации и изготовлению шлифовальных станков и дать владельцу удобное управление страницами и товарами.",
        "en": "Replace the legacy Joomla website with a modern machinery catalog. Present grinding-machine overhaul, modernization and manufacturing services, and give the owner straightforward control over pages and products."
      },
      "decisions": [
        {
          "title": {
            "ru": "Промышленный характер",
            "en": "An industrial visual identity"
          },
          "body": {
            "ru": "Серебристая фактура, чёрная типографика и бирюзовые акценты опираются на палитру заказчика. Панорамный иллюстративный баннер отделён от фотографий конкретного оборудования.",
            "en": "A silver material texture, black typography and teal accents use the client’s palette. A panoramic illustrative banner is distinct from the photographs of individual machines."
          }
        },
        {
          "title": {
            "ru": "Каталог ведёт к обращению",
            "en": "A catalog that leads to an inquiry"
          },
          "body": {
            "ru": "Карточки объединяют фотографии, характеристики и сведения о наличии. Услуги Service и направление Fachhändler вынесены на отдельные адреса; формы сохраняют контекст выбранной машины.",
            "en": "Product pages combine images, specifications and availability. Service and Fachhändler have dedicated URLs, while inquiry forms retain the selected machine’s context."
          }
        },
        {
          "title": {
            "ru": "Собственная CMS и управляемые выпуски",
            "en": "A purpose-built CMS and controlled releases"
          },
          "body": {
            "ru": "Небольшая CMS на PHP и SQLite управляет товарами, страницами, изображениями и порядком машин на главной. Изменения кода проходят проверки в GitHub Actions перед автопубликацией; данные CMS сохраняются между выпусками.",
            "en": "A compact PHP and SQLite CMS manages products, pages, images and homepage product order. Code changes pass GitHub Actions checks before automated deployment, while CMS content is preserved between releases."
          }
        }
      ],
      "outcome": {
        "ru": "Разработан и опубликован новый mlt-maschinen.de: адаптивный промышленный сайт с каталогом, услугами, контактами и собственной CMS. Выполнен перенос с Joomla, настроены HTTPS, резервные копии и автодеплой.",
        "en": "Developed and launched the new mlt-maschinen.de: a responsive industrial website with a catalog, services, contacts and a custom CMS. The work included Joomla migration, HTTPS, backups and automated deployment."
      },
      "screens": [
        {
          "src": "/showcase/mlt-maschinen-before.jpg",
          "width": 1251,
          "height": 850,
          "title": {
            "ru": "До обновления",
            "en": "Before the redesign"
          },
          "description": {
            "ru": "Прежняя версия на Joomla: снимок главной страницы до переноса на новую CMS.",
            "en": "The previous Joomla website: a homepage capture made before migration to the new CMS."
          }
        },
        {
          "src": "/showcase/mlt-maschinen-catalog.jpg",
          "width": 1251,
          "height": 1050,
          "title": {
            "ru": "Каталог оборудования",
            "en": "Machinery catalog"
          },
          "description": {
            "ru": "Поиск, категории, фотографии и наличие помогают перейти от ассортимента к конкретной машине.",
            "en": "Search, categories, photographs and availability connect the product range with individual machines."
          }
        },
        {
          "src": "/showcase/mlt-maschinen-service.jpg",
          "width": 1251,
          "height": 1066,
          "title": {
            "ru": "Service: отдельная страница услуг",
            "en": "Service: a dedicated services page"
          },
          "description": {
            "ru": "Описание капитального ремонта, модернизации и производства шлифовальных станков дополнено присланным заказчиком изображением.",
            "en": "Grinding-machine overhaul, modernization and manufacturing services are supported by an image supplied by the client."
          }
        },
        {
          "src": "/showcase/mlt-maschinen-mobile.jpg",
          "width": 365,
          "height": 790,
          "title": {
            "ru": "Мобильная версия",
            "en": "Mobile view"
          },
          "description": {
            "ru": "Первый экран главной на телефоне сохраняет баннер, понятные действия и доступ к меню. Снимок сделан при мобильной ширине браузера.",
            "en": "The mobile homepage opening retains the banner, clear actions and menu access. Captured at phone viewport width."
          },
          "mobile": true
        }
      ]
    }
  },

  {
    "slug": "mlt-lifestyle",
    "title": "MLT Lifestyle",
    "kind": "client",
    "category": "Индивидуальные путешествия по Европе",
    "year": "",
    "lead": "Полная разработка мультиязычного сайта путешествий: коллекции, маршруты и обращение к консьержу.",
    "description": "Коллекции путешествий на автодомах, интерактивная карта и персональный запрос объединены в одном сайте.",
    "result": "Коллекции путешествий на автодомах, интерактивная карта и персональный запрос объединены в одном сайте.",
    "image": "/showcase/mlt-en.jpg",
    "accent": "#caff3d",
    "demoUrl": "https://mlt-lifestyle.com/",
    "languages": [
      "RU",
      "EN",
      "DE",
      "IT",
      "PL"
    ],
    "featured": true,
    "features": [
      "Коллекции путешествий",
      "Интерактивная карта",
      "Языковое меню",
      "Обращение к консьержу"
    ],
    "modules": [],
    "services": [
      "Полная разработка сайта"
    ],
    "en": {
      "title": "MLT Lifestyle",
      "category": "Individual European journeys",
      "lead": "Full development of a multilingual travel website with collections, routes and concierge inquiries.",
      "description": "Motorhome journey collections, an interactive map and personal inquiries come together in one website.",
      "result": "Motorhome journey collections, an interactive map and personal inquiries come together in one website.",
      "features": [
        "Travel collections",
        "Interactive map",
        "Language selector",
        "Concierge inquiries"
      ],
      "services": [
        "Full website development"
      ]
    },
    "study": {
      "task": {
        "ru": "Передать характер индивидуальных экспедиций и помочь посетителю выбрать формат путешествия на своём языке.",
        "en": "Express the character of individual expeditions and help visitors choose a travel format in their language."
      },
      "decisions": [
        {
          "title": {
            "ru": "Путешествие начинается с образа",
            "en": "An evocative introduction"
          },
          "body": {
            "ru": "Крупный визуальный первый экран знакомит с предложением, а коллекции раскрывают разные форматы поездки.",
            "en": "A prominent visual opening introduces the offer, while collections explain different travel formats."
          }
        },
        {
          "title": {
            "ru": "Содержание связано с действием",
            "en": "Content connected to action"
          },
          "body": {
            "ru": "Коллекции, карта мест и персональное обращение предлагают последовательный путь от интереса к обсуждению поездки.",
            "en": "Collections, a map of places and personal inquiries connect discovery with a conversation about the journey."
          }
        },
        {
          "title": {
            "ru": "Языковые версии",
            "en": "Language versions"
          },
          "body": {
            "ru": "В языковом меню представлены EN, DE, RU, IT и PL. Ниже можно сравнить реальные русскую и английскую страницы.",
            "en": "The language menu offers EN, DE, RU, IT and PL. Actual Russian and English pages can be compared below."
          }
        }
      ],
      "outcome": {
        "ru": "Разработан сайт mlt-lifestyle.com. Коллекции путешествий на автодомах, интерактивная карта и персональный запрос объединены в одном сайте.",
        "en": "Developed mlt-lifestyle.com. Motorhome journey collections, an interactive map and personal inquiries come together in one website."
      },
      "screens": [],
      "versions": {
        "ru": {
          "src": "/showcase/mlt-ru.jpg",
          "width": 1251,
          "height": 712,
          "title": {
            "ru": "Русская версия",
            "en": "Russian version"
          },
          "description": {
            "ru": "Главная страница MLT на русском языке.",
            "en": "The MLT homepage in Russian."
          },
          "url": "https://mlt-lifestyle.com/ru/"
        },
        "en": {
          "src": "/showcase/mlt-en.jpg",
          "width": 1251,
          "height": 712,
          "title": {
            "ru": "Английская версия",
            "en": "English version"
          },
          "description": {
            "ru": "Главная страница MLT на английском языке.",
            "en": "The MLT homepage in English."
          },
          "url": "https://mlt-lifestyle.com/en/"
        }
      },
      "versionsIntro": {
        "ru": "Сравните подачу, навигацию и содержание на русском и английском. Обе версии открываются на действующем сайте MLT.",
        "en": "Compare presentation, navigation and content in Russian and English. Both versions open on the live MLT website."
      },
      "versionFacts": [
        {
          "ru": "Русская и английская версии",
          "en": "Russian and English versions"
        },
        {
          "ru": "Локализованная навигация",
          "en": "Localized navigation"
        },
        {
          "ru": "Коллекции и маршруты",
          "en": "Collections and routes"
        }
      ]
    }
  },
  {
    "slug": "remizmebel",
    "title": "РЕМИЗ Мебель",
    "kind": "client",
    "category": "Мебель на заказ",
    "year": "",
    "lead": "Сайт мебельного производителя с каталогом, примерами работ и предварительным расчётом кухни.",
    "description": "Каталог мебели, материалы, портфолио и калькулятор помогают подготовиться к обсуждению индивидуального проекта.",
    "result": "Каталог мебели, материалы, портфолио и калькулятор помогают подготовиться к обсуждению индивидуального проекта.",
    "image": "/showcase/remizmebel-home.jpg",
    "accent": "#caff3d",
    "demoUrl": "https://remizmebel.ru/",
    "languages": [
      "RU"
    ],
    "featured": true,
    "features": [
      "Каталог мебели",
      "Материалы и работы",
      "Калькулятор кухни",
      "Заявка на расчёт"
    ],
    "modules": [],
    "services": [
      "Полная разработка сайта"
    ],
    "en": {
      "title": "Remiz Furniture",
      "category": "Custom furniture",
      "lead": "A furniture manufacturer website with a catalog, project examples and an initial kitchen estimate.",
      "description": "Furniture categories, materials, a portfolio and a calculator help visitors prepare to discuss a custom project.",
      "result": "Furniture categories, materials, a portfolio and a calculator help visitors prepare to discuss a custom project.",
      "features": [
        "Furniture catalog",
        "Materials and projects",
        "Kitchen calculator",
        "Estimate request"
      ],
      "services": [
        "Full website development"
      ]
    },
    "study": {
      "task": {
        "ru": "Помочь заказчику сориентироваться в мебели, материалах и бюджете до обращения к производителю.",
        "en": "Help customers understand furniture options, materials and budget before contacting the manufacturer."
      },
      "decisions": [
        {
          "title": {
            "ru": "Предложение и примеры рядом",
            "en": "The offer alongside examples"
          },
          "body": {
            "ru": "Направления производства связаны с материалами и реализованными работами. Посетитель может изучить варианты до обращения.",
            "en": "Production categories connect to materials and completed work, letting visitors explore options before an inquiry."
          }
        },
        {
          "title": {
            "ru": "Расчёт как следующий шаг",
            "en": "An estimate as the next step"
          },
          "body": {
            "ru": "Выбор формы кухни, длины и фасадов формирует предварительный ориентир. Заявка ведёт к уточнению проекта.",
            "en": "Kitchen shape, length and front materials produce an initial estimate. An inquiry leads to a more detailed project discussion."
          }
        }
      ],
      "outcome": {
        "ru": "Разработан сайт remizmebel.ru. Каталог мебели, материалы, портфолио и калькулятор помогают подготовиться к обсуждению индивидуального проекта.",
        "en": "Developed remizmebel.ru. Furniture categories, materials, a portfolio and a calculator help visitors prepare to discuss a custom project."
      },
      "screens": [
        {
          "src": "/showcase/remizmebel-calculator.jpg",
          "width": 1251,
          "height": 712,
          "title": {
            "ru": "Предварительный расчёт кухни",
            "en": "An initial kitchen estimate"
          },
          "description": {
            "ru": "Форма, длина и материал фасадов собраны рядом с ориентиром стоимости.",
            "en": "Shape, length and front material are presented alongside an estimated price."
          }
        }
      ]
    }
  },
  {
    "slug": "kuhni-remiz",
    "title": "Кухни Ремиз",
    "kind": "client",
    "category": "Кухни и интерьерные проекты",
    "year": "",
    "lead": "Визуальный сайт кухни на заказ: крупные интерьеры, материалы и подробные проекты.",
    "description": "Портфолио кухонь и гардеробных объединено с описанием материалов, процесса работы и формой обращения.",
    "result": "Портфолио кухонь и гардеробных объединено с описанием материалов, процесса работы и формой обращения.",
    "image": "/showcase/kuhni-remiz-home.jpg",
    "accent": "#caff3d",
    "demoUrl": "https://kuhni-remiz.ru/",
    "languages": [
      "RU"
    ],
    "featured": false,
    "features": [
      "Портфолио интерьеров",
      "Страницы проектов",
      "Материалы и процесс",
      "Форма обращения"
    ],
    "modules": [],
    "services": [
      "Полная разработка сайта"
    ],
    "en": {
      "title": "Remiz Kitchens",
      "category": "Kitchens and interior projects",
      "lead": "A visual custom-kitchen website with large interiors, materials and detailed project stories.",
      "description": "Kitchen and wardrobe projects connect to materials, the working process and an inquiry form.",
      "result": "Kitchen and wardrobe projects connect to materials, the working process and an inquiry form.",
      "features": [
        "Interior portfolio",
        "Project stories",
        "Materials and process",
        "Inquiry form"
      ],
      "services": [
        "Full website development"
      ]
    },
    "study": {
      "task": {
        "ru": "Показать характер интерьерных решений и провести посетителя от проекта к обсуждению собственной кухни.",
        "en": "Show the character of interior designs and lead visitors from a project to discussing their own kitchen."
      },
      "decisions": [
        {
          "title": {
            "ru": "Интерьер задаёт тон",
            "en": "Interiors set the tone"
          },
          "body": {
            "ru": "Крупные фотографии и спокойная типографика дают рассмотреть пространство и детали мебели.",
            "en": "Large photographs and restrained typography make room for interiors and furniture details."
          }
        },
        {
          "title": {
            "ru": "У проекта есть продолжение",
            "en": "Project stories lead onward"
          },
          "body": {
            "ru": "Подробная страница раскрывает идею и материалы, а затем предлагает обсудить похожую задачу.",
            "en": "A detailed project page explains the idea and materials before inviting a conversation about a similar brief."
          }
        }
      ],
      "outcome": {
        "ru": "Разработан сайт kuhni-remiz.ru. Портфолио кухонь и гардеробных объединено с описанием материалов, процесса работы и формой обращения.",
        "en": "Developed kuhni-remiz.ru. Kitchen and wardrobe projects connect to materials, the working process and an inquiry form."
      },
      "screens": [
        {
          "src": "/showcase/kuhni-remiz-project.jpg",
          "width": 1251,
          "height": 712,
          "title": {
            "ru": "Подробный интерьерный проект",
            "en": "A detailed interior project"
          },
          "description": {
            "ru": "Отдельная страница с интерьером, описанием идеи и переходом к обсуждению.",
            "en": "A dedicated page with the interior, its concept and a link to discuss a project."
          }
        }
      ]
    }
  },
  {
    "slug": "specialnayatechnica",
    "title": "Специальная техника",
    "kind": "client",
    "category": "Каталог специальной техники",
    "year": "",
    "lead": "Справочный портал с категориями техники, производителями, моделями и редакционными материалами.",
    "description": "Каталог моделей связан со списком производителей, поиском, новостями и статьями.",
    "result": "Каталог моделей связан со списком производителей, поиском, новостями и статьями.",
    "image": "/showcase/technica-home.jpg",
    "accent": "#caff3d",
    "demoUrl": "https://specialnayatechnica.ru/",
    "languages": [
      "RU"
    ],
    "featured": false,
    "features": [
      "Категории техники",
      "Производители и модели",
      "Поиск по каталогу",
      "Статьи и новости"
    ],
    "modules": [],
    "services": [
      "Полная разработка сайта"
    ],
    "en": {
      "title": "Specialnaya Technica",
      "category": "Specialist equipment directory",
      "lead": "A reference portal with equipment categories, manufacturers, models and editorial content.",
      "description": "The model directory connects to manufacturers, search, news and articles.",
      "result": "The model directory connects to manufacturers, search, news and articles.",
      "features": [
        "Equipment categories",
        "Manufacturers and models",
        "Directory search",
        "Articles and news"
      ],
      "services": [
        "Full website development"
      ]
    },
    "study": {
      "task": {
        "ru": "Организовать большой каталог техники так, чтобы посетитель мог перейти от типа машины или бренда к нужной модели.",
        "en": "Organize an extensive equipment directory so visitors can move from a machine type or brand to a relevant model."
      },
      "decisions": [
        {
          "title": {
            "ru": "Несколько входов в каталог",
            "en": "Several ways into the directory"
          },
          "body": {
            "ru": "Выбор категории, производителя и поиск помогают исследовать ассортимент с разных отправных точек.",
            "en": "Categories, manufacturers and search provide different starting points for exploring the directory."
          }
        },
        {
          "title": {
            "ru": "Справочник и публикации",
            "en": "Reference and editorial content"
          },
          "body": {
            "ru": "Каталог дополняют новости и статьи, а карточки моделей связывают сведения о технике с производителями.",
            "en": "News and articles complement the directory, while model pages connect machine information to manufacturers."
          }
        }
      ],
      "outcome": {
        "ru": "Разработан сайт specialnayatechnica.ru. Каталог моделей связан со списком производителей, поиском, новостями и статьями.",
        "en": "Developed specialnayatechnica.ru. The model directory connects to manufacturers, search, news and articles."
      },
      "screens": [
        {
          "src": "/showcase/technica-manufacturers.jpg",
          "width": 1251,
          "height": 712,
          "title": {
            "ru": "Каталог производителей",
            "en": "Manufacturer directory"
          },
          "description": {
            "ru": "Список брендов с поиском и переходом к моделям.",
            "en": "A searchable list of brands linking to their models."
          }
        }
      ]
    }
  },
  {
    "slug": "aspon",
    "title": "АСПОН",
    "kind": "client",
    "category": "Профессиональная ассоциация",
    "year": "",
    "lead": "Информационный сайт ассоциации с описанием членства и заявкой на вступление.",
    "description": "Сайт знакомит с ассоциацией, её участниками, условиями вступления и контактами.",
    "result": "Сайт знакомит с ассоциацией, её участниками, условиями вступления и контактами.",
    "image": "/showcase/aspon-home.jpg",
    "accent": "#caff3d",
    "demoUrl": "https://aspon.org/",
    "languages": [
      "RU"
    ],
    "featured": false,
    "features": [
      "Информация об ассоциации",
      "Раздел участников",
      "Условия вступления",
      "Заявка на вступление"
    ],
    "modules": [],
    "services": [
      "Полная разработка сайта"
    ],
    "en": {
      "title": "ASPON",
      "category": "Professional association",
      "lead": "An association website presenting membership information and an application form.",
      "description": "The website introduces the association, its members, membership information and contacts.",
      "result": "The website introduces the association, its members, membership information and contacts.",
      "features": [
        "Association information",
        "Member directory",
        "Membership information",
        "Membership application"
      ],
      "services": [
        "Full website development"
      ]
    },
    "study": {
      "task": {
        "ru": "Представить профессиональное объединение и дать заинтересованному специалисту понятный путь к вступлению.",
        "en": "Introduce a professional association and provide interested specialists with a clear path to membership."
      },
      "decisions": [
        {
          "title": {
            "ru": "Суть объединения на первом экране",
            "en": "The association at a glance"
          },
          "body": {
            "ru": "Главная объясняет направление деятельности и связывает рассказ об ассоциации с условиями членства.",
            "en": "The homepage introduces the association and connects its purpose to membership information."
          }
        },
        {
          "title": {
            "ru": "От знакомства к заявке",
            "en": "From introduction to application"
          },
          "body": {
            "ru": "Разделы участников, контактов и отдельная страница вступления поддерживают последовательное знакомство с организацией.",
            "en": "Member and contact pages, together with a dedicated application page, support an informed introduction to the organization."
          }
        }
      ],
      "outcome": {
        "ru": "Разработан сайт aspon.org. Сайт знакомит с ассоциацией, её участниками, условиями вступления и контактами.",
        "en": "Developed aspon.org. The website introduces the association, its members, membership information and contacts."
      },
      "screens": [
        {
          "src": "/showcase/aspon-membership.jpg",
          "width": 1251,
          "height": 712,
          "title": {
            "ru": "Страница вступления",
            "en": "Membership application page"
          },
          "description": {
            "ru": "Информация о вступлении и форма собраны на отдельной странице.",
            "en": "Membership information and an application form have a dedicated page."
          }
        }
      ]
    }
  },
  {
    "slug": "3vconsulting",
    "title": "3В Консалтинг",
    "kind": "client",
    "category": "Юридические и наследственные услуги",
    "year": "",
    "lead": "Сайт наследственной практики: два направления услуг и три языка — RU, EN, DE.",
    "description": "Два направления — наследство в России и наследство за рубежом. Русская, английская и немецкая версии знакомят с услугами, командой, порядком работы и контактами.",
    "result": "Наследственные услуги в России и за рубежом представлены на одном сайте с версиями на русском, английском и немецком языках.",
    "image": "/showcase/3vconsulting-home.jpg",
    "accent": "#caff3d",
    "demoUrl": "https://3vconsulting.ru/",
    "languages": [
      "RU",
      "EN",
      "DE"
    ],
    "featured": false,
    "features": [
      "Наследство в России",
      "Наследство за рубежом",
      "Три языка: RU, EN, DE",
      "Команда и порядок работы",
      "Контакты"
    ],
    "modules": [],
    "services": [
      "Полная разработка сайта"
    ],
    "en": {
      "title": "3V Consulting",
      "category": "Legal and inheritance services",
      "lead": "An inheritance practice website with two service areas and three languages: RU, EN and DE.",
      "description": "Two service areas cover inheritance in Russia and inheritance abroad. Russian, English and German versions introduce the services, team, working process and contact details.",
      "result": "Inheritance services in Russia and abroad are presented on one website, available in Russian, English and German.",
      "features": [
        "Inheritance in Russia",
        "Inheritance abroad",
        "Three languages: RU, EN, DE",
        "Team and working process",
        "Contact details"
      ],
      "services": [
        "Full website development"
      ]
    },
    "study": {
      "task": {
        "ru": "Помочь посетителю выбрать наследственные услуги по стране, где находится наследство, и получить информацию на удобном языке.",
        "en": "Help visitors choose inheritance services based on the country where the estate is located and find information in their preferred language."
      },
      "decisions": [
        {
          "title": {
            "ru": "Два направления услуг",
            "en": "Two service areas"
          },
          "body": {
            "ru": "Наследство в России и наследство за рубежом вынесены в отдельные направления. Для наследников, которые живут за границей, предусмотрена отдельная страница о работе с наследством в России.",
            "en": "Inheritance in Russia and inheritance abroad have dedicated service pages. A separate page explains working with a Russian estate when the heir lives abroad."
          }
        },
        {
          "title": {
            "ru": "Русский, английский и немецкий",
            "en": "Russian, English and German"
          },
          "body": {
            "ru": "Три языковые версии охватывают основные разделы сайта. Переключение языка ведёт к соответствующей странице на RU, EN или DE.",
            "en": "Three language versions cover the main website sections. Language switching opens the corresponding page in Russian, English or German."
          }
        },
        {
          "title": {
            "ru": "Информация перед обращением",
            "en": "Information before an inquiry"
          },
          "body": {
            "ru": "Разделы о команде, порядке работы, стоимости и частых вопросах помогают подготовиться к обращению. Контакты доступны с любой страницы.",
            "en": "Team, working process, fees and FAQ pages help visitors prepare for an inquiry. Contact details are accessible from every page."
          }
        }
      ],
      "outcome": {
        "ru": "Разработан сайт 3vconsulting.ru с двумя направлениями наследственных услуг и тремя языковыми версиями: RU, EN, DE.",
        "en": "Developed 3vconsulting.ru with two inheritance service areas and three language versions: RU, EN and DE."
      },
      "screens": [
        {
          "src": "/showcase/3vconsulting-service.jpg",
          "width": 1251,
          "height": 712,
          "title": {
            "ru": "Наследство в России и за рубежом",
            "en": "Inheritance in Russia and abroad"
          },
          "description": {
            "ru": "Страница направлений объясняет, как выбор услуги связан со страной, где находится наследство.",
            "en": "The services page explains how the appropriate service depends on the country where the estate is located."
          }
        }
      ]
    }
  },
  {
    "slug": "shinaspec",
    "title": "Шинаспец",
    "kind": "client",
    "category": "Шины, диски и фильтры",
    "year": "",
    "lead": "Интернет-каталог с подбором продукции по технике, категориям и размерам.",
    "description": "Каталог объединяет шины для разных типов техники, диски, фильтры, поиск и информацию о доставке.",
    "result": "Каталог объединяет шины для разных типов техники, диски, фильтры, поиск и информацию о доставке.",
    "image": "/showcase/shinaspec-home.jpg",
    "accent": "#caff3d",
    "demoUrl": "https://shinaspec.ru/",
    "languages": [
      "RU"
    ],
    "featured": false,
    "features": [
      "Каталог по технике",
      "Подбор шин и фильтров",
      "Поиск по продукции",
      "Доставка и контакты"
    ],
    "modules": [],
    "services": [
      "Полная разработка сайта"
    ],
    "en": {
      "title": "Shinaspec",
      "category": "Tires, rims and filters",
      "lead": "An online catalog with product selection by equipment, category and size.",
      "description": "The catalog brings together equipment tires, rims, filters, search and delivery information.",
      "result": "The catalog brings together equipment tires, rims, filters, search and delivery information.",
      "features": [
        "Equipment-based catalog",
        "Tire and filter selectors",
        "Product search",
        "Delivery and contacts"
      ],
      "services": [
        "Full website development"
      ]
    },
    "study": {
      "task": {
        "ru": "Помочь покупателю перейти от вида техники или размера к совместимому товару и уточнить условия заказа.",
        "en": "Help buyers move from equipment type or size to a suitable product and review ordering information."
      },
      "decisions": [
        {
          "title": {
            "ru": "Категории по типам техники",
            "en": "Equipment-based categories"
          },
          "body": {
            "ru": "Иллюстрированные группы позволяют начать подбор с погрузчика, экскаватора или другого вида машины.",
            "en": "Illustrated categories let visitors start with a loader, excavator or another machine type."
          }
        },
        {
          "title": {
            "ru": "Подбор и покупательская информация",
            "en": "Selection and purchase information"
          },
          "body": {
            "ru": "Страницы категорий, поиск, подборщики шин и фильтров связаны с информацией о доставке и контактах.",
            "en": "Category pages, search and tire and filter selectors connect to delivery information and contacts."
          }
        }
      ],
      "outcome": {
        "ru": "Разработан сайт shinaspec.ru. Каталог объединяет шины для разных типов техники, диски, фильтры, поиск и информацию о доставке.",
        "en": "Developed shinaspec.ru. The catalog brings together equipment tires, rims, filters, search and delivery information."
      },
      "screens": [
        {
          "src": "/showcase/shinaspec-category.jpg",
          "width": 1251,
          "height": 712,
          "title": {
            "ru": "Товары выбранной категории",
            "en": "Products in a selected category"
          },
          "description": {
            "ru": "Список продукции продолжает выбор типа техники.",
            "en": "Product listings follow the selected equipment category."
          }
        }
      ]
    }
  },
  {
    "slug": "vsemposhine",
    "title": "Всем по шине",
    "kind": "client",
    "category": "Интернет-магазин шин и комплектующих",
    "year": "",
    "lead": "Магазин с подбором по технике и размеру, сравнением товаров и корзиной.",
    "description": "Категории шин, дисков и фильтров дополнены подбором по технике, сравнением, корзиной и полезными материалами.",
    "result": "Категории шин, дисков и фильтров дополнены подбором по технике, сравнением, корзиной и полезными материалами.",
    "image": "/showcase/vsemposhine-home.jpg",
    "accent": "#caff3d",
    "demoUrl": "https://vsemposhine.ru/",
    "languages": [
      "RU"
    ],
    "featured": false,
    "features": [
      "Каталог продукции",
      "Подбор по технике",
      "Сравнение и корзина",
      "Блог и услуги"
    ],
    "modules": [],
    "services": [
      "Полная разработка сайта"
    ],
    "en": {
      "title": "Vsemposhine",
      "category": "Tires and components store",
      "lead": "A store with equipment and size selectors, product comparison and a shopping cart.",
      "description": "Tire, rim and filter categories are supported by equipment selection, comparison, a cart and editorial content.",
      "result": "Tire, rim and filter categories are supported by equipment selection, comparison, a cart and editorial content.",
      "features": [
        "Product catalog",
        "Equipment selector",
        "Comparison and cart",
        "Blog and services"
      ],
      "services": [
        "Full website development"
      ]
    },
    "study": {
      "task": {
        "ru": "Связать большой ассортимент с понятным подбором для конкретной техники и дальнейшим оформлением покупки.",
        "en": "Connect a broad product range to relevant equipment selection and a path towards ordering."
      },
      "decisions": [
        {
          "title": {
            "ru": "Подбор с разных отправных точек",
            "en": "Different starting points"
          },
          "body": {
            "ru": "Категория, тип техники и размер предлагают несколько способов найти нужную продукцию.",
            "en": "Category, equipment type and size offer several ways to discover relevant products."
          }
        },
        {
          "title": {
            "ru": "Продолжение выбора",
            "en": "Continue the selection"
          },
          "body": {
            "ru": "Сравнение и корзина дополняют каталог, а разделы доставки и услуг помогают подготовиться к заказу.",
            "en": "Comparison and cart features complement the catalog, while delivery and service pages support the purchasing decision."
          }
        }
      ],
      "outcome": {
        "ru": "Разработан сайт vsemposhine.ru. Категории шин, дисков и фильтров дополнены подбором по технике, сравнением, корзиной и полезными материалами.",
        "en": "Developed vsemposhine.ru. Tire, rim and filter categories are supported by equipment selection, comparison, a cart and editorial content."
      },
      "screens": [
        {
          "src": "/showcase/vsemposhine-selection.jpg",
          "width": 1251,
          "height": 712,
          "title": {
            "ru": "Подбор по типу техники",
            "en": "Equipment-based selection"
          },
          "description": {
            "ru": "Изображения техники помогают выбрать нужное направление каталога.",
            "en": "Equipment images help visitors choose the relevant catalog path."
          }
        }
      ]
    }
  }
];
