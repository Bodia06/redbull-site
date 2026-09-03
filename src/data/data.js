import {
  Atom,
  Bike,
  Gauge,
  Mountain,
  MountainSnow,
  Package,
  Snowflake,
  Sparkles,
  Waves,
  Wind,
  Zap,
} from 'lucide-react'

import { unsplashPhoto } from '@/utils/images'
import { InstagramGlyph, TiktokGlyph, YoutubeGlyph } from '@/components/ui/SocialGlyphs'

export const siteNav = [
  { label: 'Головна', href: '#home' },
  { label: 'Енергетики', href: '#drinks' },
  { label: 'Спортсмени', href: '#athletes' },
  { label: 'Івенти', href: '#events' },
  { label: 'Медіа', href: '#media' },
]

export const footerMore = [
  { label: 'Обрати смак', href: '#drinks' },
  { label: 'Календар подій', href: '#events' },
  { label: 'Наша команда', href: '#athletes' },
  { label: 'Red Bull TV', href: '#media' },
]

export const footerSocials = [
  { name: 'YouTube', Icon: YoutubeGlyph },
  { name: 'Instagram', Icon: InstagramGlyph },
  { name: 'TikTok', Icon: TiktokGlyph },
]

export const heroStats = [
  { num: '80', unit: 'мг', label: 'кофеїну', Icon: Zap },
  { num: 'Таурин', unit: '', label: '+ вітаміни', Icon: Atom },
  { num: '250', unit: 'мл', label: 'у банці', Icon: Package },
]

export const benefitsItems = [
  {
    Icon: Zap,
    title: 'Кофеїн',
    text: '80 мг на банку — приблизно як філіжанка кави. Бадьорить, не викликаючи нервозності.',
  },
  {
    Icon: Atom,
    title: 'Таурин',
    text: 'Амінокислота, що природно міститься в організмі й активно витрачається під навантаженням.',
  },
  {
    Icon: Sparkles,
    title: 'Вітаміни B',
    text: 'Ніацин, B6, B12 та пантотенова кислота — підтримують обмін речовин і знижують втому.',
  },
  {
    Icon: MountainSnow,
    title: 'Альпійська вода',
    text: 'В основі напою — чиста джерельна вода з Альп. Без штучних барвників.',
  },
]

export const flavorsData = [
  {
    name: 'Original',
    tag: 'Класика',
    note: 'Той самий смак, з яким усе почалося. Універсальний заряд на щодень.',
    color: '#12276b',
    glow: '#3b5bd9',
    sugarfree: false,
  },
  {
    name: 'Sugarfree',
    tag: 'Без цукру',
    note: 'Повна формула Red Bull — без цукру та калорій.',
    color: '#0f4c81',
    glow: '#38bdf8',
    sugarfree: true,
  },
  {
    name: 'Tropical',
    tag: 'Жовта редакція',
    note: 'Соковитий мікс тропічних фруктів і цитрусу.',
    color: '#c98a00',
    glow: '#fbbf24',
    sugarfree: false,
  },
  {
    name: 'Watermelon',
    tag: 'Червона редакція',
    note: 'Свіжий, солодкий смак стиглого кавуна.',
    color: '#b11235',
    glow: '#fb7185',
    sugarfree: false,
  },
  {
    name: 'Blueberry',
    tag: 'Синя редакція',
    note: 'Насичена лісова чорниця з легкою кислинкою.',
    color: '#4338ca',
    glow: '#818cf8',
    sugarfree: false,
  },
  {
    name: 'Peach',
    tag: 'Персикова редакція',
    note: 'Ніжний нектар стиглого персика.',
    color: '#d94f6b',
    glow: '#fda4af',
    sugarfree: true,
  },
]

export const athletesData = [
  {
    name: 'Марко Велль',
    discipline: 'Мотоспорт',
    country: 'Австрія',
    flag: '🇦🇹',
    line: 'Три титули чемпіона світу й найшвидше коло сезону.',
    stats: [
      { v: '3', k: 'Титули світу' },
      { v: '41', k: 'Перемог у Гран-прі' },
    ],
    color: '#3b5bd9',
    Icon: Gauge,
    photo: unsplashPhoto('photo-1552255472-3330e5928013'),
  },
  {
    name: 'Мія Ковач',
    discipline: 'Кліф-дайвінг',
    country: 'Хорватія',
    flag: '🇭🇷',
    line: '27 метрів вільного падіння — і чистий вхід у воду.',
    stats: [
      { v: '27', unit: 'м', k: 'Висота стрибка' },
      { v: '9.2', k: 'Оцінка суддів' },
    ],
    color: '#38bdf8',
    Icon: Waves,
    photo: unsplashPhoto('photo-1600965962361-9035dbfd1c50'),
  },
  {
    name: 'Тобі Рейн',
    discipline: 'Фрірайд MTB',
    country: 'Канада',
    flag: '🇨🇦',
    line: 'Перший дабл-бекфліп в історії Red Bull Rampage.',
    stats: [
      { v: '22', unit: 'м', k: 'Найбільший дроп' },
      { v: '2', k: 'Титули Rampage' },
    ],
    color: '#E60028',
    Icon: Bike,
    photo: unsplashPhoto('photo-1533107862482-0e6974b06ec4'),
  },
  {
    name: 'Кай Морі',
    discipline: 'Вінгсьют',
    country: 'Японія',
    flag: '🇯🇵',
    line: 'Проліт крізь гірську ущелину на 250 км/год.',
    stats: [
      { v: '250', unit: 'км/год', k: 'Макс. швидкість' },
      { v: '900+', k: 'Стрибків' },
    ],
    color: '#FFC900',
    Icon: Wind,
    photo: unsplashPhoto('photo-1659221876406-31a3746f41b9'),
  },
  {
    name: 'Ерік Даль',
    discipline: 'Сноуборд',
    country: 'Норвегія',
    flag: '🇳🇴',
    line: 'Золото в біг-ейрі: потрійний корк 1620°.',
    stats: [
      { v: '1620°', k: 'Обертання' },
      { v: '12', k: 'Нагород Кубка світу' },
    ],
    color: '#7dd3fc',
    Icon: Snowflake,
    photo: unsplashPhoto('photo-1516351950028-b976f7373d70'),
  },
  {
    name: 'Ліна Феррі',
    discipline: 'Скелелазіння',
    country: 'Італія',
    flag: '🇮🇹',
    line: 'Маршрут 8c+ соло за чотири години, без страховки.',
    stats: [
      { v: '8c+', k: 'Складність' },
      { v: '40', k: 'Пройдено маршрутів' },
    ],
    color: '#fb923c',
    Icon: Mountain,
    photo: unsplashPhoto('photo-1520156557489-31c63271fcd4'),
  },
]

export const athleteHighlights = [
  { num: '1000+', label: 'атлетів' },
  { num: '70', label: 'країн' },
  { num: '40', label: 'дисциплін' },
]

export const eventsData = [
  {
    name: 'Red Bull Rampage',
    discipline: 'Фрірайд MTB',
    place: 'Вірджин, США',
    flag: '🇺🇸',
    inDays: 16,
    color: '#E60028',
    photo: unsplashPhoto('photo-1754547035807-b2fbddd04e09', {
      w: 1200,
      h: 760,
      crop: 'entropy',
    }),
  },
  {
    name: 'Red Bull Cliff Diving',
    discipline: 'Кліф-дайвінг',
    place: 'Полін’яно-а-Маре, Італія',
    flag: '🇮🇹',
    inDays: 33,
    color: '#38bdf8',
    about:
      'Сім найкращих хай-дайверів світу стрибають з 27-метрової платформи в Адріатику. Півтори секунди польоту, швидкість до 85 км/год і вхід у воду руками вперед.',
    format: 'Кваліфікація + 4 раунди фіналу',
    broadcast: 'Red Bull TV · 15:00 CET',
  },
  {
    name: 'Red Bull Hardline',
    discipline: 'Даунхілл',
    place: 'Дінас-Маддві, Уельс',
    flag: '🇬🇧',
    inDays: 54,
    color: '#3b5bd9',
    about:
      'Найжорсткіша траса даунхілу планети: 10-метрові дропи, кам’янисті road-gap і road-jump, які підкорили одиниці. Один заїзд — усе або нічого.',
    format: 'Тренування · кваліфікація · фінал',
    broadcast: 'Red Bull TV · 13:00 GMT',
  },
  {
    name: 'Red Bull Crashed Ice',
    discipline: 'Айс-крос',
    place: 'Єнчепінг, Швеція',
    flag: '🇸🇪',
    inDays: 78,
    color: '#7dd3fc',
    about:
      'Четверо райдерів одночасно летять крижаною трасою з трампліном, віражами й перепадом висот 40 метрів. Контактна гонка на швидкості до 80 км/год.',
    format: 'Час-квал · 1/8 · 1/4 · півфінали · фінал',
    broadcast: 'Red Bull TV · 19:00 CET',
  },
]

export const mediaFeatured = {
  title: 'Rampage — заїзд переможця',
  tag: 'Фрірайд MTB',
  duration: '12:04',
  views: '4,2 млн переглядів',
  color: '#E60028',
  photo: unsplashPhoto('photo-1533107862482-0e6974b06ec4', {
    w: 1280,
    h: 720,
    crop: 'entropy',
  }),
}

export const mediaClips = [
  {
    title: 'Політ над фіордом',
    tag: 'Вінгсьют',
    duration: '3:41',
    views: '1,1 млн',
    color: '#FFC900',
    photo: unsplashPhoto('photo-1659221876406-31a3746f41b9', {
      w: 480,
      h: 270,
      crop: 'entropy',
    }),
  },
  {
    title: 'Корк 1620° сповільнено',
    tag: 'Сноуборд',
    duration: '2:15',
    views: '860 тис.',
    color: '#7dd3fc',
    photo: unsplashPhoto('photo-1516351950028-b976f7373d70', {
      w: 480,
      h: 270,
      crop: 'entropy',
    }),
  },
  {
    title: 'Стрибок з 27 метрів',
    tag: 'Кліф-дайвінг',
    duration: '1:58',
    views: '2,3 млн',
    color: '#38bdf8',
    photo: unsplashPhoto('photo-1600965962361-9035dbfd1c50', {
      w: 480,
      h: 270,
      crop: 'entropy',
    }),
  },
]

export const mediaSocials = [
  { handle: '@redbull', href: '#media', Icon: YoutubeGlyph },
  { handle: '@redbull', href: '#media', Icon: InstagramGlyph },
]
