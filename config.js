/* ==========================================================================
   САЛОН КРАСОТЫ «MAKE ME BRIGHT» — г. Ставрополь, ул. Спартака, 2
   100% проверенные данные бизнеса (без выдумок).
   ========================================================================== */

const STUDIO_CONFIG = {
  id: "make-me-bright-stavropol",
  brand: {
    name: "Салон красоты «Make Me Bright»",
    shortName: "Make Me Bright",
    displayName: "MAKE ME BRIGHT",
    city: "Ставрополь",
    rating: "4.9",
    badge: "Хорошее место",
    workingHours: "Ежедневно 10:00 – 20:00"
  },
  contacts: {
    phone: "+7 (962) 400-90-72",
    phoneHref: "tel:+79624009072",
    extraPhones: [],
    address: "ул. Спартака, 2",
    addressNote: "г. Ставрополь, 1 этаж, ЖК «Барин»",
    vkUrl: "https://vk.com/makemebright_stv",
    whatsappUrl: "",
    telegramUrl: "",
    email: ""
  },
  owner: {
    pin: "1234"
  },
  storageKeys: {
    orders: "make_me_bright_stavropol_orders_v1",
    menu: "make_me_bright_stavropol_menu_v1",
    bot: "make_me_bright_stavropol_bot_v1"
  },
  categories: [
    { id: "all", label: "Все услуги" },
    { id: "hair", label: "Волосы и окрашивание" },
    { id: "nails", label: "Ногти и SPA" },
    { id: "brows", label: "Брови и макияж" },
    { id: "body", label: "Эстетика тела" }
  ],
  directions: [
    {
      num: "01",
      categoryId: "hair",
      kicker: "ВОЛОСЫ И ОКРАШИВАНИЕ",
      title: "Стрижки, сложные окрашивания и уход",
      desc: "Женские стрижки, окрашивание коротких, средних и длинных волос, техники AirTouch, шатуш, балаяж и One Step, кератиновое выпрямление, ботокс и SPA-уход для кожи головы.",
      tags: ["Женская стрижка", "AirTouch", "Шатуш и балаяж", "Кератин и ботокс"],
      priceLabel: "от 2 700 ₽",
      image: "./assets/images/ritual-color.jpg"
    },
    {
      num: "02",
      categoryId: "nails",
      kicker: "НОГТИ И SPA",
      title: "Маникюр, SMART-педикюр и SPA-уход",
      desc: "Аппаратный и комбинированный маникюр, SMART-педикюр, детский маникюр и педикюр, наращивание ногтей, SPA-маникюр и парафинотерапия.",
      tags: ["SMART-педикюр", "Аппаратный маникюр", "Наращивание", "Парафинотерапия"],
      priceLabel: "от 1 000 ₽",
      image: "./assets/images/manicure.jpg"
    },
    {
      num: "03",
      categoryId: "brows",
      kicker: "БРОВИ И МАКИЯЖ",
      title: "Оформление бровей и макияж",
      desc: "Оформление и ламинирование бровей, а также профессиональный макияж для любого повода: нюд, дневной и вечерний.",
      tags: ["Ламинирование бровей", "Оформление бровей", "Нюд", "Вечерний макияж"],
      priceLabel: "от 500 ₽",
      image: "./assets/images/tools.jpg"
    },
    {
      num: "04",
      categoryId: "body",
      kicker: "ЭСТЕТИКА ТЕЛА",
      title: "Массаж, обёртывания и коррекция фигуры",
      desc: "Скульптурный и антицеллюлитный массаж, лимфодренаж, обёртывания, пилинги, лифтинг и программы коррекции фигуры.",
      tags: ["Скульптурный массаж", "Лимфодренаж", "Обёртывания", "Пилинги и лифтинг"],
      priceLabel: "По запросу",
      image: "./assets/images/spa.jpg"
    }
  ],
  services: [
    {
      id: "women-haircut",
      name: "Женская стрижка",
      category: "hair",
      price: 2700,
      priceFrom: true,
      available: true
    },
    {
      id: "color-short",
      name: "Окрашивание коротких волос",
      category: "hair",
      price: 6000,
      priceFrom: true,
      available: true
    },
    {
      id: "color-complex",
      name: "Сложное окрашивание (AirTouch, шатуш, балаяж, One Step)",
      category: "hair",
      price: 7000,
      priceFrom: true,
      available: true
    },
    {
      id: "color-medium",
      name: "Окрашивание средних волос",
      category: "hair",
      price: 9000,
      priceFrom: true,
      available: true
    },
    {
      id: "color-long",
      name: "Окрашивание длинных волос",
      category: "hair",
      price: 12000,
      priceFrom: true,
      available: true
    },
    {
      id: "hair-keratin-spa",
      name: "Кератиновое выпрямление, ботокс и SPA-уход для кожи головы",
      category: "hair",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "kids-nails",
      name: "Детский маникюр / педикюр",
      category: "nails",
      price: 1000,
      priceFrom: true,
      available: true
    },
    {
      id: "manicure-smart-pedicure",
      name: "Аппаратный, комбинированный маникюр и SMART-педикюр",
      category: "nails",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "nails-extension-spa",
      name: "Наращивание ногтей, SPA-маникюр и парафинотерапия",
      category: "nails",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "brows-lamination",
      name: "Оформление и ламинирование бровей",
      category: "brows",
      price: 500,
      priceFrom: true,
      available: true
    },
    {
      id: "makeup",
      name: "Макияж (нюд, дневной, вечерний)",
      category: "brows",
      price: 2000,
      priceFrom: true,
      available: true
    },
    {
      id: "body-massage",
      name: "Скульптурный, антицеллюлитный массаж и лимфодренаж",
      category: "body",
      price: null,
      priceFrom: false,
      available: true
    },
    {
      id: "body-wraps-lifting",
      name: "Обёртывания, пилинги, лифтинг и коррекция фигуры",
      category: "body",
      price: null,
      priceFrom: false,
      available: true
    }
  ],
  legal: {
    privacy: `Политика конфиденциальности салона красоты «Make Me Bright» (г. Ставрополь, ул. Спартака, 2, 1 этаж, ЖК «Барин»).

Мы обрабатываем имя, номер телефона и выбранные услуги исключительно для связи с вами и подтверждения записи по телефону +7 (962) 400-90-72.

Данные не передаются третьим лицам и используются только администратором салона.`,
    offer: `Условия записи в салон красоты «Make Me Bright» (г. Ставрополь, ул. Спартака, 2, 1 этаж, ЖК «Барин»).

Отправка заявки на сайте является предварительным запросом. Окончательное время визита и точная стоимость процедуры подтверждаются администратором по телефону +7 (962) 400-90-72.

Режим работы салона: ежедневно с 10:00 до 20:00.`
  }
};

if (typeof window !== "undefined") {
  window.STUDIO_CONFIG = STUDIO_CONFIG;
}
