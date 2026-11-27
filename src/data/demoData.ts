export type BusinessMode = 'riad' | 'restaurant';
export type MenuLanguage = 'FR' | 'EN' | 'AR';
export type MenuCategoryKey = 'all' | 'starters' | 'mains' | 'drinks';

export interface RiadSuiteOption {
  id: string;
  name: string;
  subtitle: string;
  directRate: number;
  otaRate: number;
  commissionLabel: string;
  perks: string[];
  capacity: string;
  surface: string;
}

export const RIAD_DEMO = {
  propertyName: 'Riad Les Oliviers',
  location: 'Médina de Marrakech',
  datesLabel: '18 — 22 Oct.',
  nights: 4,
  guestsLabel: '2 Voyageurs',
  includedBadge: 'Petit-déjeuner inclus',
  transferBadge: 'Transfert aéroport offert',
  suites: [
    {
      id: 'ambre',
      name: 'Suite Ambre · Patio',
      subtitle: 'Vue patio & bassin d’orangers · Tadelakt naturel',
      directRate: 1850,
      otaRate: 2290,
      commissionLabel: '+23% COMMISSION ÉVITÉE',
      perks: ['Petit-déjeuner inclus', 'Transfert aéroport offert', 'Annulation flexible 48h'],
      capacity: '2 Voyageurs',
      surface: '42 m²',
    },
    {
      id: 'zellige',
      name: 'Suite Zellige · Terrasse',
      subtitle: 'Accès direct solarium & vue Koutoubia · Cheminée',
      directRate: 2150,
      otaRate: 2650,
      commissionLabel: '+23% COMMISSION ÉVITÉE',
      perks: ['Petit-déjeuner inclus', 'Transfert aéroport offert', 'Thé d’accueil sur terrasse'],
      capacity: '2 Voyageurs',
      surface: '50 m²',
    },
  ] as RiadSuiteOption[],
};

export interface MenuItemLocalized {
  title: string;
  description: string;
  tag?: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategoryKey, 'all'>;
  priceMad: number;
  translations: Record<MenuLanguage, MenuItemLocalized>;
}

export const RESTAURANT_DEMO = {
  name: 'Café & Table Atlas',
  neighborhood: 'Guéliz, Marrakech',
  tableLabel: {
    FR: 'Table 07 · Jardin',
    EN: 'Table 07 · Garden',
    AR: 'طاولة 07 · الحديقة',
  } as Record<MenuLanguage, string>,
  scanBadge: {
    FR: 'Menu QR instantané',
    EN: 'Instant QR Menu',
    AR: 'قائمة QR فورية',
  } as Record<MenuLanguage, string>,
  categories: {
    all: { FR: 'Tout', EN: 'All', AR: 'الكل' },
    starters: { FR: 'Entrées', EN: 'Starters', AR: 'المقبلات' },
    mains: { FR: 'Plats', EN: 'Mains', AR: 'الأطباق' },
    drinks: { FR: 'Boissons', EN: 'Drinks', AR: 'المشروبات' },
  } as Record<MenuCategoryKey, Record<MenuLanguage, string>>,
  items: [
    {
      id: 'briouates',
      category: 'starters',
      priceMad: 75,
      translations: {
        FR: {
          title: 'Briouates croustillantes au fromage frais & miel de thym',
          description: 'Feuilles de brick dorées, herbes du jardin et sésame torréfié.',
          tag: 'Végétarien',
        },
        EN: {
          title: 'Crispy goat cheese briouates & thyme honey',
          description: 'Golden pastry triangles with garden herbs and toasted sesame.',
          tag: 'Vegetarian',
        },
        AR: {
          title: 'بريوات مقرمشة بالجبن الطري وعسل الزعتر',
          description: 'رقائق مقرمشة محشوة بالجبن، أعشاب الحديقة والسمسم المحمص.',
          tag: 'نباتي',
        },
      },
    },
    {
      id: 'zaalouk',
      category: 'starters',
      priceMad: 65,
      translations: {
        FR: {
          title: 'Zaalouk d’aubergines fumées & pain khobz chaud',
          description: 'Tomates confites, ail doux, huile d’olive vierge du Haouz.',
          tag: 'Vegan',
        },
        EN: {
          title: 'Smoked eggplant zaalouk & warm khobz bread',
          description: 'Confit tomatoes, roasted garlic and Haouz extra-virgin olive oil.',
          tag: 'Vegan',
        },
        AR: {
          title: 'زعلوك الباذنجان المدخن وخبز الدار الدافئ',
          description: 'طماطم مطهوة ببطء، ثوم مشوي وزيت زيتون الحوز البكر.',
          tag: 'نباتي',
        },
      },
    },
    {
      id: 'tajine-agneau',
      category: 'mains',
      priceMad: 165,
      translations: {
        FR: {
          title: 'Tajine d’agneau confit aux pruneaux & amandes',
          description: 'Cuisson lente 5h au safran de Taliouine, cannelle et graines de sésame.',
          tag: 'Signature',
        },
        EN: {
          title: 'Slow-braised lamb tagine with prunes & almonds',
          description: '5-hour simmer with Taliouine saffron, cinnamon and toasted sesame.',
          tag: 'Signature',
        },
        AR: {
          title: 'طاجين اللحم بالبرقوق واللوز المحمر',
          description: 'طهي بطيء لمدة 5 ساعات بزعفران تالوين والقرفة والسمسم.',
          tag: 'طبق مميز',
        },
      },
    },
    {
      id: 'daurade',
      category: 'mains',
      priceMad: 155,
      translations: {
        FR: {
          title: 'Filet de daurade royale à la chermoula d’agrumes',
          description: 'Légumes rôtis de saison, citron confit de Marrakech et coriandre.',
          tag: 'Sans gluten',
        },
        EN: {
          title: 'Sea bream fillet with citrus chermoula',
          description: 'Roasted seasonal vegetables, preserved Marrakech lemon & cilantro.',
          tag: 'Gluten-free',
        },
        AR: {
          title: 'فيليه الدوراد بشرمولة الحمضيات والليمون المرقد',
          description: 'خضار موسمية مشوية، حامض مراكش المرقد والكزبرة الطازجة.',
          tag: 'خالٍ من الغلوتين',
        },
      },
    },
    {
      id: 'the-menthe',
      category: 'drinks',
      priceMad: 40,
      translations: {
        FR: {
          title: 'Thé à la menthe fraîche & fleur d’oranger',
          description: 'Thé vert gunpowder infusé minute, menthe nana du jardin.',
          tag: 'Maison',
        },
        EN: {
          title: 'Fresh mint tea & orange blossom',
          description: 'Brewed gunpowder green tea with fresh garden nana mint.',
          tag: 'House',
        },
        AR: {
          title: 'شاي بالنعناع الطازج وماء الزهر',
          description: 'شاي أخضر محضر في الحين مع نعناع الحديقة وقطرات ماء الزهر.',
          tag: 'تحضير منزلي',
        },
      },
    },
    {
      id: 'citronnade',
      category: 'drinks',
      priceMad: 45,
      translations: {
        FR: {
          title: 'Citronnade glacée au basilic & gingembre',
          description: 'Citrons pressés à froid, sirop léger de gingembre frais.',
          tag: 'Frais',
        },
        EN: {
          title: 'Iced basil & ginger lemonade',
          description: 'Cold-pressed lemons with light fresh ginger infusion.',
          tag: 'Fresh',
        },
        AR: {
          title: 'عصير الليمون المثلج بالريحان والزنجبيل',
          description: 'ليمون معصور طازج مع نكهة الزنجبيل وأوراق الريحان.',
          tag: 'منعش',
        },
      },
    },
  ] as MenuItem[],
};

export function formatMad(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} MAD`;
}
