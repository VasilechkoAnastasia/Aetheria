import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Compass,
  Layers,
  CircleDot,
  Moon,
  Sun,
  BookOpen,
  Bot,
  Menu,
  X,
  Stars,
  RotateCcw,
  UserCheck,
  CheckCircle2,
  AlertTriangle,
  PenTool,
  PlusCircle,
  Trash2,
  Send,
  ChevronLeft,
  ChevronRight,
  Wand2,
  Flower2,
  ShieldAlert,
  Heart,
  RotateCw
} from 'lucide-react';

/**
 * Езотеричні дані українською мовою: колода Старших Арканів Таро,
 * знаки зодіаку з прогнозами та пресети місячних днів.
 */
const TAROT_DECK = [
  {
    id: 1,
    name: '0. Дурень (The Fool)',
    iconName: 'compass',
    keywords: 'Нові починання, спонтанність, чистий аркуш',
    text: 'Сміливо крокуйте в невідоме. Всесвіт береже вас. Час довіритися інтуїції та почати новий шлях із легким серцем.'
  },
  {
    id: 2,
    name: 'I. Маг (The Magician)',
    iconName: 'wand-2',
    keywords: 'Майстерність, воля, втілення',
    text: 'У вас є абсолютно всі ресурси для досягнення мети. Проявіть намір та втіліть мрії у реальність.'
  },
  {
    id: 3,
    name: 'II. Верховна Жриця (The High Priestess)',
    iconName: 'moon',
    keywords: 'Інтуїція, таємні знання, сни',
    text: 'Слухайте внутрішній голос. Відповідь криється не у зовнішньому світі, а в тиші вашої підсвідомості.'
  },
  {
    id: 4,
    name: 'III. Імператриця (The Empress)',
    iconName: 'flower-2',
    keywords: 'Достаток, гармонія, процвітання',
    text: 'Період розквіту, родючості та емоційного комфорту. Ваші проєкти принесуть багаті плоди.'
  },
  {
    id: 5,
    name: 'IV. Імператор (The Emperor)',
    iconName: 'shield-alert',
    keywords: 'Структура, стабільність, авторитет',
    text: 'Час навести лад, встановити дисципліну та взяти відповідальність за справи у власні руки.'
  },
  {
    id: 6,
    name: 'VI. Закохані (The Lovers)',
    iconName: 'heart',
    keywords: 'Вибір, гармонія, союз',
    text: 'Важливий вибір серця. Гармонія у стосунках та необхідність бути щирим із самим собою.'
  },
  {
    id: 7,
    name: 'X. Колесо Фортуни (Wheel of Fortune)',
    iconName: 'rotate-cw',
    keywords: 'Доля, зміни, удача',
    text: 'Життєвий цикл робить поворот на краще. Будьте готові прийняти несподівані удачні шанси.'
  },
  {
    id: 8,
    name: 'XVII. Зірка (The Star)',
    iconName: 'sparkles',
    keywords: 'Надія, натхнення, зцілення',
    text: 'Світло в кінці тунелю. Ваші мрії отримують підтримку вищих сил. Зберігайте віру.'
  },
  {
    id: 9,
    name: 'XIX. Сонце (The Sun)',
    iconName: 'sun',
    keywords: 'Успіх, радість, ясність',
    text: 'Повна перемога та тріумф. На вас чекають ясність, висока енергія та щире щастя.'
  }
];

const ZODIAC_SIGNS = [
  { id: 'aries', name: 'Овен', symbol: '♈', dates: '21 бер - 19 кві', match: 'Лев', lucky: '7', color: 'Багряний', text: 'Сьогодні ваша енергія на піку. Спрямуйте імпульс на вирішення давно відкладених завдань.' },
  { id: 'taurus', name: 'Телець', symbol: '♉', dates: '20 кві - 20 трав', match: 'Діва', lucky: '6', color: 'Смарагдовий', text: 'Фінансова стабільність та затишок сьогодні у пріоритеті. Чудовий день для заземлення.' },
  { id: 'gemini', name: 'Близнюки', symbol: '♊', dates: '21 трав - 20 черв', match: 'Терези', lucky: '5', color: 'Жовтий', text: 'Інформація тече до вас рікою. Важлива новина змінить ваші плани на найближчі дні.' },
  { id: 'cancer', name: 'Рак', symbol: '♋', dates: '21 черв - 22 лип', match: 'Скорпіон', lucky: '2', color: 'Срібний', text: 'Довіртеся почуттям. Близькі люди потребують вашого тепла та турботи.' },
  { id: 'leo', name: 'Лев', symbol: '♌', dates: '23 лип - 22 серп', match: 'Овен', lucky: '1', color: 'Золотий', text: 'Час сяяти на сцені життя. Ваші таланти помічені та оцінені належним чином.' },
  { id: 'virgo', name: 'Діва', symbol: '♍', dates: '23 серп - 22 вер', match: 'Козоріг', lucky: '4', color: 'Оливковий', text: 'Увага до деталей дозволить уникнути дрібних помилок. Увечері подаруйте собі відпочинок.' },
  { id: 'libra', name: 'Терези', symbol: '♎', dates: '23 вер - 22 жовт', match: 'Близнюки', lucky: '8', color: 'Рожевий', text: 'Шукайте баланс у всьому. Приємна зустріч принесе гармонію у душевний стан.' },
  { id: 'scorpio', name: 'Скорпіон', symbol: '♏', dates: '23 жовт - 21 лист', match: 'Рак', lucky: '9', color: 'Пурпуровий', text: 'Ваша інтуїція загострена як ніколи. Ви легко розгадаєте будь-який прихований задум.' },
  { id: 'sagittarius', name: 'Стрілець', symbol: '♐', dates: '22 лист - 21 груд', match: 'Водолій', lucky: '3', color: 'Синій', text: 'Жага пригод веде вас уперед. Вдалий момент для планування подорожей.' },
  { id: 'capricorn', name: 'Козоріг', symbol: '♑', dates: '22 груд - 19 січ', match: 'Телець', lucky: '10', color: 'Графітовий', text: 'Наполегливість принесе відчутний результат. Ви стаєте ближче до своєї головної мети.' },
  { id: 'aquarius', name: 'Водолій', symbol: '♒', dates: '20 січ - 18 лют', match: 'Стрілець', lucky: '11', color: 'Бірюзовий', text: 'Осяяння завітає до вас у найнесподіваніший момент. Не бійтеся нестандартних ідей.' },
  { id: 'pisces', name: 'Риби', symbol: '♓', dates: '19 лют - 20 берез', match: 'Скорпіон', lucky: '12', color: 'Морська хвиля', text: 'Творче натхнення наповнює день. Сни та знаки вкажуть правильний орієнтир.' }
];

const LUNAR_PRESETS = [
  {
    phase: 'Новий Місяць',
    shadowPct: '95%',
    dayNum: 1,
    zodiac: 'у Знаку Овна',
    good: 'Загадування бажань, планування дій на місяць, очищення простору.',
    bad: 'Починати важкі фізичні навантаження, приймати поспішні рішення.',
    beauty: 'Мінімалістичні доглядові процедури, розвантажувальний день.'
  },
  {
    phase: 'Зростаючий Місяць',
    shadowPct: '45%',
    dayNum: 7,
    zodiac: 'у Знаку Тельця',
    good: 'Фінансові інвестиції, покупка нерухомості, зміцнення здоров’я.',
    bad: 'Лінощі та пасивність, відмовляти у допомозі.',
    beauty: 'Живильні маски для обличчя, стрижка для прискорення росту волосся.'
  },
  {
    phase: 'Повний Місяць',
    shadowPct: '0%',
    dayNum: 15,
    zodiac: 'у Знаку Лева',
    good: 'Публічні виступи, презентації, романтичні побачення.',
    bad: 'Конфлікти на емоціях, проведення складних операцій.',
    beauty: 'Турбота про волосся, спа-процедури, яскравий образ.'
  },
  {
    phase: 'Спадаючий Місяць',
    shadowPct: '60%',
    dayNum: 22,
    zodiac: 'у Знаку Скорпіона',
    good: 'Завершення старих справ, прибирання, позбавлення від непотрібних зв’язків.',
    bad: 'Старт нових масштабних проєктів, великі витрати.',
    beauty: 'Глибокий пілінг, детокс-процедури, розслаблюючий масаж.'
  }
];

const ORACLE_ANSWERS = [
  '✨ Всесвіт каже: ТАК!',
  '🌙 Час ще не настав, зачекайте.',
  '🔮 Все вказує на благополучний результат.',
  '⚡ Довіртеся інтуїції, відповідь всередині вас.',
  '✨ Безсумнівно ТАК!',
  '🌌 Уникайте ризиків у цьому питанні.'
];

/**
 * Допоміжний компонент для рендеру іконок карт Таро за рядковим ідентифікатором
 */
function TarotArcanaIcon({ iconName, className = 'w-6 h-6' }) {
  switch (iconName) {
    case 'compass':
      return <Compass className={className} />;
    case 'wand-2':
      return <Wand2 className={className} />;
    case 'moon':
      return <Moon className={className} />;
    case 'flower-2':
      return <Flower2 className={className} />;
    case 'shield-alert':
      return <ShieldAlert className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'rotate-cw':
      return <RotateCw className={className} />;
    case 'sun':
      return <Sun className={className} />;
    case 'sparkles':
    default:
      return <Sparkles className={className} />;
  }
}

/**
 * Основний компонент застосунку AETHERIA
 */
export function App() {
  // Навігація та мобільне меню
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Стан Таро
  const [tarotMode, setTarotMode] = useState(3);
  const [flippedSlots, setFlippedSlots] = useState({});
  const [slotCards, setSlotCards] = useState({});

  // Стан Натальної карти
  const [natalName, setNatalName] = useState('');
  const [natalDate, setNatalDate] = useState('');
  const [natalTime, setNatalTime] = useState('');
  const [natalCity, setNatalCity] = useState('');
  const [natalCalculatedName, setNatalCalculatedName] = useState('');
  const [natalCalculated, setNatalCalculated] = useState(false);
  const natalCanvasRef = useRef(null);

  // Стан Місячного календаря
  const [lunarIndex, setLunarIndex] = useState(1);
  const [lunarDateLabel, setLunarDateLabel] = useState('Сьогодні');

  // Стан Гороскопу та Колеса Фортуни
  const [selectedZodiacId, setSelectedZodiacId] = useState('aries');
  const [wheelDeg, setWheelDeg] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [oracleResult, setOracleResult] = useState('');
  const wheelTimeoutRef = useRef(null);

  // Стан Особистого Щоденника (LocalStorage)
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('aetheria_notes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [noteTitle, setNoteTitle] = useState('');
  const [noteCategory, setNoteCategory] = useState('Таро');
  const [noteContent, setNoteContent] = useState('');

  // Стан ШІ-Астролога (модальне вікно чату)
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Вітаю у зоряному просторі AETHERIA! Я ваш містичний ШІ-консультант. Поставте мені питання про ваш розклад Таро, значення сну або астрологічну сумісність.'
    }
  ]);
  const messagesEndRef = useRef(null);
  const aiReplyTimeoutRef = useRef(null);

  // Canvas зоряного неба
  const starCanvasRef = useRef(null);

  // Плавний скрол до секції
  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Анімація зоряного неба на HTML5 Canvas
  useEffect(() => {
    const canvas = starCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const stars = Array.from({ length: 150 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random(),
      speed: Math.random() * 0.01 + 0.005
    }));

    const renderStars = () => {
      ctx.clearRect(0, 0, width, height);
      stars.forEach((star) => {
        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0) {
          star.speed = -star.speed;
        }
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${Math.abs(star.alpha) * 0.8})`;
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(renderStars);
    };

    renderStars();

    const handleResize = () => {
      if (!starCanvasRef.current) return;
      width = starCanvasRef.current.width = window.innerWidth;
      height = starCanvasRef.current.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Малювання натального колеса зодіаку
  const drawNatalWheel = () => {
    const canvas = natalCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = 130;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, radius - 30, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const symbols = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
    for (let i = 0; i < 12; i++) {
      const angle = ((i * 30) * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(cx + (radius - 30) * Math.cos(angle), cy + (radius - 30) * Math.sin(angle));
      ctx.lineTo(cx + radius * Math.cos(angle), cy + radius * Math.sin(angle));
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
      ctx.stroke();

      const textAngle = ((i * 30 + 15) * Math.PI) / 180;
      const tx = cx + (radius - 15) * Math.cos(textAngle);
      const ty = cy + (radius - 15) * Math.sin(textAngle);
      ctx.fillStyle = '#D4AF37';
      ctx.font = '14px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(symbols[i], tx, ty);
    }

    ctx.beginPath();
    ctx.arc(cx, cy, 35, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(42, 27, 78, 0.8)';
    ctx.fill();
    ctx.strokeStyle = '#D4AF37';
    ctx.stroke();

    ctx.fillStyle = '#E0E7FF';
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('AETHERIA', cx, cy);
  };

  useEffect(() => {
    drawNatalWheel();
  }, [natalCalculated]);

  // Збереження нотаток у LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('aetheria_notes', JSON.stringify(notes));
    } catch {
      // Ігноруємо помилки квоти сховища
    }
  }, [notes]);

  // Автопрокрутка чату з ШІ
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, aiModalOpen]);

  // Очистка таймерів при розмонтуванні
  useEffect(() => {
    return () => {
      if (wheelTimeoutRef.current) clearTimeout(wheelTimeoutRef.current);
      if (aiReplyTimeoutRef.current) clearTimeout(aiReplyTimeoutRef.current);
    };
  }, []);

  // Логіка Таро
  const handleSelectTarotMode = (mode) => {
    setTarotMode(mode);
    setFlippedSlots({});
    setSlotCards({});
  };

  const handleFlipTarotSlot = (idx) => {
    if (flippedSlots[idx]) return;

    const alreadyDrawnIds = Object.values(slotCards)
      .filter(Boolean)
      .map((c) => c.id);

    const pool = TAROT_DECK.filter((card) => !alreadyDrawnIds.includes(card.id));
    const sourcePool = pool.length > 0 ? pool : TAROT_DECK;
    const chosen = sourcePool[Math.floor(Math.random() * sourcePool.length)];

    setSlotCards((prev) => ({ ...prev, [idx]: chosen }));
    setFlippedSlots((prev) => ({ ...prev, [idx]: true }));
  };

  const handleResetTarot = () => {
    setFlippedSlots({});
    setSlotCards({});
  };

  // Розрахунок натальної карти
  const handleCalculateNatal = (e) => {
    e.preventDefault();
    if (!natalName.trim()) return;
    setNatalCalculatedName(natalName.trim());
    setNatalCalculated(true);
    drawNatalWheel();
  };

  // Перемикання місячних днів
  const handleChangeLunarDate = (offset) => {
    const nextIdx = (lunarIndex + offset + LUNAR_PRESETS.length) % LUNAR_PRESETS.length;
    setLunarIndex(nextIdx);
    const labels = ['Вчора', 'Сьогодні', 'Завтра', 'Через 2 дні'];
    setLunarDateLabel(labels[nextIdx] || 'Сьогодні');
  };

  // Обертання Колеса Фортуни
  const handleSpinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setOracleResult('Колесо Долі обертається...');

    const randomDeg = wheelDeg + 3600 + Math.floor(Math.random() * 360);
    setWheelDeg(randomDeg);

    const finalAnswer = ORACLE_ANSWERS[Math.floor(Math.random() * ORACLE_ANSWERS.length)];

    if (wheelTimeoutRef.current) clearTimeout(wheelTimeoutRef.current);
    wheelTimeoutRef.current = setTimeout(() => {
      setOracleResult(finalAnswer);
      setIsSpinning(false);
    }, 4000);
  };

  // Додавання та видалення нотаток
  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;

    const newNote = {
      id: Date.now(),
      title: noteTitle.trim(),
      category: noteCategory,
      content: noteContent.trim(),
      date: new Date().toLocaleDateString('uk-UA', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setNotes((prev) => [newNote, ...prev]);
    setNoteTitle('');
    setNoteContent('');
  };

  const handleDeleteNote = (id) => {
    setNotes((prev) => prev.filter((item) => item.id !== id));
  };

  // Генерація відповіді ШІ-Астролога
  const buildMysticReply = (rawText) => {
    const lower = rawText.toLowerCase();
    if (lower.includes('сон')) {
      return '🌙 Сни — це мова нашої підсвідомості. Вода або символи уві сні вказують на очищення та потребу у вивільненні прихованих почуттів.';
    }
    if (lower.includes('сумісність')) {
      return '💘 Вогняні та Земні знаки створюють міцний союз, де пристрасть доповнюється стабільністю. Головне — повага до особистих кордонів.';
    }
    if (lower.includes('зірки') || lower.includes('сьогодні')) {
      return '✨ Сьогоднішня місячна фаза сприяє рішучим крокам. Довіртеся внутрішньому чуттю при прийнятті рішень.';
    }
    return 'Зірки підказують, що цей період вимагає емоційної ясності. Всесвіт готує для вас сприятливі зміни.';
  };

  const submitAiPrompt = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage = {
      id: `${Date.now()}-u`,
      sender: 'user',
      text: trimmed
    };

    setAiMessages((prev) => [...prev, userMessage]);
    setAiInput('');

    const replyText = buildMysticReply(trimmed);

    if (aiReplyTimeoutRef.current) clearTimeout(aiReplyTimeoutRef.current);
    aiReplyTimeoutRef.current = setTimeout(() => {
      setAiMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-a`,
          sender: 'ai',
          text: replyText
        }
      ]);
    }, 1000);
  };

  const handleSendAiForm = (e) => {
    e.preventDefault();
    submitAiPrompt(aiInput);
  };

  const currentZodiac = ZODIAC_SIGNS.find((z) => z.id === selectedZodiacId) || ZODIAC_SIGNS[0];
  const currentLunar = LUNAR_PRESETS[lunarIndex];
  const tarotPositions =
    tarotMode === 3
      ? ['Минуле (Причина)', 'Теперішнє (Стан)', 'Майбутнє (Результат)']
      : ['Карта Дня'];

  return (
    <div className="min-h-screen bg-[#05050D] text-slate-200 font-sans antialiased selection:bg-[#D4AF37] selection:text-[#05050D] overflow-x-hidden relative">
      {/* Кастомні стилі для 3D-перевороту карт та градієнтів */}
      <style>{`
        .glass-panel {
          background: rgba(18, 21, 48, 0.65);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(212, 175, 55, 0.2);
        }
        .glass-card {
          background: rgba(11, 13, 27, 0.75);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .glass-card:hover {
          border-color: rgba(212, 175, 55, 0.5);
          box-shadow: 0 10px 30px -10px rgba(212, 175, 55, 0.25);
          transform: translateY(-4px);
        }
        .tarot-card-container {
          perspective: 1000px;
        }
        .tarot-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
          transform-style: preserve-3d;
        }
        .tarot-card-container.flipped .tarot-card-inner {
          transform: rotateY(180deg);
        }
        .tarot-card-front, .tarot-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          border-radius: 1rem;
        }
        .tarot-card-back {
          transform: rotateY(180deg);
        }
        .gold-gradient-text {
          background: linear-gradient(135deg, #FFF5C0 0%, #D4AF37 50%, #AA771C 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .rotate-slow {
          animation: rotateSlow 80s linear infinite;
        }
        .rotate-slow-reverse {
          animation: rotateSlow 100s linear infinite reverse;
        }
      `}</style>

      {/* Зоряне небо на фоні */}
      <canvas
        ref={starCanvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      />

      {/* Навігація */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-panel border-b border-[#D4AF37]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#hero" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-full border border-[#D4AF37]/40 flex items-center justify-center bg-[#121530]/80 group-hover:border-[#D4AF37] transition-colors">
              <Sparkles className="w-5 h-5 text-[#D4AF37] animate-pulse" />
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-widest gold-gradient-text uppercase">
              AETHERIA
            </span>
          </a>

          {/* Десктопна навігація */}
          <nav className="hidden lg:flex items-center space-x-7 text-sm font-medium">
            <a href="#hero" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-[#D4AF37]/70" /> Головна
            </a>
            <a href="#tarot" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#D4AF37]/70" /> Таро
            </a>
            <a href="#natal" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
              <CircleDot className="w-4 h-4 text-[#D4AF37]/70" /> Натальна Карта
            </a>
            <a href="#lunar" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
              <Moon className="w-4 h-4 text-[#D4AF37]/70" /> Місячний Календар
            </a>
            <a href="#horoscope" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
              <Sun className="w-4 h-4 text-[#D4AF37]/70" /> Гороскоп
            </a>
            <a href="#journal" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#D4AF37]/70" /> Щоденник
            </a>
          </nav>

          {/* Кнопки дій */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              type="button"
              onClick={() => setAiModalOpen(true)}
              className="px-4 py-2 rounded-full bg-purple-600/30 border border-purple-400/50 text-purple-200 hover:bg-purple-600/50 transition-all text-xs font-semibold flex items-center gap-2"
            >
              <Bot className="w-4 h-4 text-purple-300" /> ШІ-Астролог
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('tarot')}
              className="px-5 py-2.5 rounded-full border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#05050D] transition-all duration-300 font-medium text-xs sm:text-sm flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Розклад
            </button>
          </div>

          {/* Мобільне меню */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-[#D4AF37] focus:outline-none"
            aria-label="Меню"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden glass-panel border-b border-[#D4AF37]/20 px-4 pt-2 pb-6 space-y-3">
            <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-[#D4AF37] border-b border-white/5">
              Головна
            </a>
            <a href="#tarot" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-[#D4AF37] border-b border-white/5">
              Ворожіння Таро
            </a>
            <a href="#natal" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-[#D4AF37] border-b border-white/5">
              Натальна Карта
            </a>
            <a href="#lunar" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-[#D4AF37] border-b border-white/5">
              Місячний Календар
            </a>
            <a href="#horoscope" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-[#D4AF37] border-b border-white/5">
              Гороскоп &amp; Оракул
            </a>
            <a href="#journal" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-[#D4AF37] border-b border-white/5">
              Особистий Щоденник
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setAiModalOpen(true);
              }}
              className="w-full mt-2 py-2.5 rounded-xl bg-purple-600/40 border border-purple-400/50 text-purple-200 font-semibold text-xs flex items-center justify-center gap-2"
            >
              <Bot className="w-4 h-4" /> Консультація з ШІ-Астрологом
            </button>
          </div>
        )}
      </header>

      <main className="relative z-10 pt-20">
        {/* ГОЛОВНА СЕКЦІЯ */}
        <section id="hero" className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden py-16">
          <div className="absolute w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full border border-[#D4AF37]/10 rotate-slow pointer-events-none flex items-center justify-center">
            <div className="w-[450px] h-[450px] md:w-[600px] md:h-[600px] rounded-full border border-dashed border-purple-500/20 rotate-slow-reverse" />
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-[#D4AF37]/30 mb-8 text-xs sm:text-sm text-[#D4AF37]">
              <Stars className="w-4 h-4" />
              <span>Портал Вищих Астрологічних Одкровень</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight uppercase">
              Відкрийте Таємниці <br />
              <span className="gold-gradient-text">Вашої Долі</span>
            </h1>

            <p className="font-serif text-lg sm:text-2xl text-slate-300 font-light mb-10 max-w-2xl mx-auto leading-relaxed">
              Мудрість стародавнього Таро, персональна астрологія, магія місячних циклів та ШІ-Оракул в одному гармонійному просторі.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto pt-4">
              <button
                type="button"
                onClick={() => scrollToSection('tarot')}
                className="glass-card p-4 rounded-2xl flex flex-col items-center group text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Layers className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <span className="font-semibold text-xs text-slate-100">Карти Таро</span>
                <span className="text-[10px] text-slate-400 mt-1">Розклади &amp; Доля</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('natal')}
                className="glass-card p-4 rounded-2xl flex flex-col items-center group text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Compass className="w-5 h-5 text-purple-400" />
                </div>
                <span className="font-semibold text-xs text-slate-100">Натальна Карта</span>
                <span className="text-[10px] text-slate-400 mt-1">Розрахунок планет</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('lunar')}
                className="glass-card p-4 rounded-2xl flex flex-col items-center group text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Moon className="w-5 h-5 text-blue-300" />
                </div>
                <span className="font-semibold text-xs text-slate-100">Місячний День</span>
                <span className="text-[10px] text-slate-400 mt-1">Фази &amp; Енергія</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('horoscope')}
                className="glass-card p-4 rounded-2xl flex flex-col items-center group text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Sun className="w-5 h-5 text-amber-400" />
                </div>
                <span className="font-semibold text-xs text-slate-100">Гороскоп</span>
                <span className="text-[10px] text-slate-400 mt-1">Прогноз Знаків</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('journal')}
                className="glass-card p-4 rounded-2xl flex flex-col items-center group text-center col-span-2 md:col-span-1"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-5 h-5 text-emerald-400" />
                </div>
                <span className="font-semibold text-xs text-slate-100">Замітки</span>
                <span className="text-[10px] text-slate-400 mt-1">Щоденник Снів</span>
              </button>
            </div>
          </div>
        </section>

        {/* СЕКЦІЯ ТАРО */}
        <section id="tarot" className="py-20 px-4 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-semibold">
              Інтерактивний Оракул
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold mt-2 mb-4 uppercase">
              Ворожіння на Картах Таро
            </h2>
            <p className="text-slate-300 max-w-xl mx-auto font-serif text-base">
              Сфокусуйтеся на своєму питанні. Оберіть 3 карти для розкладу «Минуле, Теперішнє, Майбутнє» або дізнайтеся карту дня.
            </p>
          </div>

          <div className="flex justify-center gap-4 mb-10">
            <button
              type="button"
              onClick={() => handleSelectTarotMode(3)}
              className={`px-6 py-2.5 rounded-full border font-medium text-sm transition-all ${
                tarotMode === 3
                  ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                  : 'border-white/10 bg-[#0B0D1B] text-slate-300 hover:border-[#D4AF37]/50'
              }`}
            >
              3 Карти (Доля)
            </button>
            <button
              type="button"
              onClick={() => handleSelectTarotMode(1)}
              className={`px-6 py-2.5 rounded-full border font-medium text-sm transition-all ${
                tarotMode === 1
                  ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                  : 'border-white/10 bg-[#0B0D1B] text-slate-300 hover:border-[#D4AF37]/50'
              }`}
            >
              Карта Дня
            </button>
          </div>

          <div
            className={
              tarotMode === 3
                ? 'grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12'
                : 'grid grid-cols-1 max-w-md mx-auto mb-12'
            }
          >
            {tarotPositions.map((label, idx) => {
              const isFlipped = Boolean(flippedSlots[idx]);
              const cardData = slotCards[idx];

              return (
                <div key={`${tarotMode}-${idx}`} className="flex flex-col items-center">
                  <span className="text-xs uppercase tracking-widest text-[#D4AF37]/80 font-semibold mb-3">
                    {label}
                  </span>
                  <div
                    onClick={() => handleFlipTarotSlot(idx)}
                    className={`tarot-card-container w-64 h-96 cursor-pointer group ${
                      isFlipped ? 'flipped' : ''
                    }`}
                  >
                    <div className="tarot-card-inner rounded-2xl border border-[#D4AF37]/30 shadow-2xl">
                      {/* Сорочка карти */}
                      <div className="tarot-card-front glass-panel rounded-2xl p-4 flex flex-col items-center justify-between border-2 border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors">
                        <div className="w-full h-full border border-dashed border-[#D4AF37]/30 rounded-xl flex flex-col items-center justify-center p-4 text-center bg-[#0B0D1B]/80">
                          <div className="w-16 h-16 rounded-full border border-[#D4AF37]/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Sparkles className="w-8 h-8 text-[#D4AF37] animate-pulse" />
                          </div>
                          <span className="text-sm text-[#D4AF37] uppercase tracking-wider">
                            Натисніть, щоб відкрити карту
                          </span>
                        </div>
                      </div>

                      {/* Лицьовий бік карти */}
                      <div className="tarot-card-back glass-panel rounded-2xl p-5 flex flex-col justify-between border-2 border-[#D4AF37] bg-[#121530]">
                        {cardData && (
                          <>
                            <div className="flex justify-between items-center border-b border-[#D4AF37]/30 pb-2">
                              <span className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold">
                                Таро Аркан
                              </span>
                              <TarotArcanaIcon iconName={cardData.iconName} className="w-5 h-5 text-[#D4AF37]" />
                            </div>
                            <div className="my-auto text-center py-4">
                              <div className="w-16 h-16 mx-auto rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-center justify-center mb-3 text-[#D4AF37]">
                                <TarotArcanaIcon iconName={cardData.iconName} className="w-8 h-8" />
                              </div>
                              <h4 className="text-lg font-bold text-slate-100 mb-1">
                                {cardData.name}
                              </h4>
                              <p className="text-xs text-purple-300 italic mb-2">
                                {cardData.keywords}
                              </p>
                            </div>
                            <div className="border-t border-[#D4AF37]/30 pt-2 text-right">
                              <span className="text-[10px] text-slate-400 uppercase tracking-widest">
                                AETHERIA
                              </span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`mt-4 text-center min-h-[80px] max-w-xs transition-opacity duration-500 ${
                      isFlipped && cardData ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {cardData && (
                      <p className="text-xs text-slate-300 leading-relaxed font-serif bg-[#0B0D1B]/80 p-3 rounded-xl border border-white/10">
                        {cardData.text}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={handleResetTarot}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-[#D4AF37]/80 to-[#9A7B1C] text-[#05050D] font-bold hover:brightness-110 transition-all flex items-center gap-2 mx-auto"
            >
              <RotateCcw className="w-5 h-5" />
              Перемішати Колоду та Почати Знову
            </button>
          </div>
        </section>

        {/* НАТАЛЬНА КАРТА */}
        <section id="natal" className="py-20 px-4 bg-[#0B0D1B]/60 relative border-t border-b border-[#D4AF37]/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-purple-400 uppercase tracking-widest text-xs font-semibold">
                Персональний Гороскоп
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold mt-2 mb-4 uppercase">
                Трактування Натальної Карти
              </h2>
              <p className="text-slate-300 max-w-xl mx-auto font-serif text-base">
                Введіть дані вашого народження для точного розрахунку космічного паспорта та положення планет у будинках.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/20">
                <h3 className="text-xl font-bold text-[#D4AF37] mb-6 flex items-center gap-2 uppercase">
                  <UserCheck className="w-5 h-5" /> Дані Народження
                </h3>
                <form onSubmit={handleCalculateNatal} className="space-y-4">
                  <div>
                    <label className="block text-xs text-slate-400 uppercase tracking-wider mb-2">
                      Ваше Ім’я
                    </label>
                    <input
                      type="text"
                      value={natalName}
                      onChange={(e) => setNatalName(e.target.value)}
                      required
                      placeholder="Софія"
                      className="w-full bg-[#05050D]/80 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-400 uppercase tracking-wider mb-2">
                        Дата Народження
                      </label>
                      <input
                        type="date"
                        value={natalDate}
                        onChange={(e) => setNatalDate(e.target.value)}
                        required
                        className="w-full bg-[#05050D]/80 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-[#D4AF37] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 uppercase tracking-wider mb-2">
                        Час Народження
                      </label>
                      <input
                        type="time"
                        value={natalTime}
                        onChange={(e) => setNatalTime(e.target.value)}
                        required
                        className="w-full bg-[#05050D]/80 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-[#D4AF37] transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 uppercase tracking-wider mb-2">
                      Місто Народження
                    </label>
                    <input
                      type="text"
                      value={natalCity}
                      onChange={(e) => setNatalCity(e.target.value)}
                      required
                      placeholder="Київ, Одеса, Львів..."
                      className="w-full bg-[#05050D]/80 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    Розрахувати Натальну Карту
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="glass-panel p-6 rounded-3xl flex flex-col items-center justify-center min-h-[360px] relative overflow-hidden">
                  <h4 className="text-lg text-slate-300 mb-4 text-center uppercase tracking-wider">
                    {natalCalculated
                      ? `Космічна Карта: ${natalCalculatedName}`
                      : 'Інтерактивне Колесо Сузір’їв'}
                  </h4>
                  <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
                    <canvas
                      ref={natalCanvasRef}
                      width={320}
                      height={320}
                      className="max-w-full h-auto"
                    />
                  </div>
                </div>

                {natalCalculated && (
                  <div className="space-y-4">
                    <div className="glass-card p-4 rounded-2xl border-l-4 border-[#D4AF37]">
                      <h5 className="font-bold text-[#D4AF37] text-sm flex items-center gap-2">
                        <Sun className="w-4 h-4" /> Сонце у Скорпіоні (10 Будинок)
                      </h5>
                      <p className="text-xs text-slate-300 mt-1">
                        Визначає вашу глибоку харизму, волю до влади, психологічний магнетизм та здатність долати будь-які кризи.
                      </p>
                    </div>
                    <div className="glass-card p-4 rounded-2xl border-l-4 border-purple-400">
                      <h5 className="font-bold text-purple-300 text-sm flex items-center gap-2">
                        <Moon className="w-4 h-4" /> Місяць у Рибах (2 Будинок)
                      </h5>
                      <p className="text-xs text-slate-300 mt-1">
                        Відображає тонку емоційність, багату інтуїцію, прагнення душевного затишку та творчий погляд на ресурси.
                      </p>
                    </div>
                    <div className="glass-card p-4 rounded-2xl border-l-4 border-blue-400">
                      <h5 className="font-bold text-blue-300 text-sm flex items-center gap-2">
                        <Compass className="w-4 h-4" /> Асцендент у Леві
                      </h5>
                      <p className="text-xs text-slate-300 mt-1">
                        Зовнішнє враження: величність, теплота, гідність та вміння привертати до себе загальну увагу.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* МІСЯЧНИЙ КАЛЕНДАР */}
        <section id="lunar" className="py-20 px-4 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-400 uppercase tracking-widest text-xs font-semibold">
              Ритми Космосу
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold mt-2 mb-4 uppercase">
              Місячний Календар
            </h2>
            <p className="text-slate-300 max-w-xl mx-auto font-serif text-base">
              Слідкуйте за фазами Місяця та плануйте справи у гармонії з місячною енергетикою.
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 mb-8">
            <button
              type="button"
              onClick={() => handleChangeLunarDate(-1)}
              className="p-3 rounded-full glass-card hover:border-[#D4AF37]/50 text-slate-300 hover:text-[#D4AF37]"
              aria-label="Попередній місячний день"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="glass-panel px-6 py-2 rounded-2xl text-center">
              <span className="font-semibold text-[#D4AF37] text-base sm:text-lg">
                {lunarDateLabel}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleChangeLunarDate(1)}
              className="p-3 rounded-full glass-card hover:border-[#D4AF37]/50 text-slate-300 hover:text-[#D4AF37]"
              aria-label="Наступний місячний день"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
            <div className="md:col-span-5 glass-panel p-8 rounded-3xl flex flex-col items-center text-center border-blue-500/20">
              <div className="w-40 h-40 rounded-full bg-slate-900 border-2 border-slate-700 relative overflow-hidden mb-6 flex items-center justify-center shadow-2xl">
                <div
                  style={{ width: currentLunar.shadowPct }}
                  className="absolute inset-y-0 left-0 bg-slate-950/90 transition-all duration-500 z-10"
                />
                <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-100 to-slate-300 opacity-90" />
              </div>
              <h3 className="text-2xl font-bold text-slate-100 mb-1 uppercase">
                {currentLunar.phase}
              </h3>
              <p className="text-[#D4AF37] text-sm font-medium">
                {currentLunar.dayNum}-й Місячний День
              </p>
              <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 text-xs border border-blue-500/30">
                <Compass className="w-3.5 h-3.5" />
                <span>Значення {currentLunar.zodiac}</span>
              </div>
            </div>

            <div className="md:col-span-7 space-y-4">
              <div className="glass-card p-5 rounded-2xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold text-slate-100">Сприятливі Дії</h4>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed pl-10">
                  {currentLunar.good}
                </p>
              </div>

              <div className="glass-card p-5 rounded-2xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold text-slate-100">Чого Варто Уникати</h4>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed pl-10">
                  {currentLunar.bad}
                </p>
              </div>

              <div className="glass-card p-5 rounded-2xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-300">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold text-slate-100">Краса та Здоров’я</h4>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed pl-10">
                  {currentLunar.beauty}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ГОРОСКОП ТА КОЛЕСО ФОРТУНИ */}
        <section id="horoscope" className="py-20 px-4 bg-[#0B0D1B]/60 border-t border-[#D4AF37]/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-amber-400 uppercase tracking-widest text-xs font-semibold">
                Астрологічний Прогноз
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold mt-2 mb-4 uppercase">
                Гороскоп Знаків &amp; Оракул
              </h2>
              <p className="text-slate-300 max-w-xl mx-auto font-serif text-base">
                Оберіть ваш знак зодіаку для отримання щоденного передбачення або зверніться до Колеса Долі.
              </p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-10 max-w-4xl mx-auto">
              {ZODIAC_SIGNS.map((sign) => {
                const isSelected = sign.id === selectedZodiacId;
                return (
                  <button
                    key={sign.id}
                    type="button"
                    onClick={() => setSelectedZodiacId(sign.id)}
                    className={`glass-card p-3 rounded-2xl flex flex-col items-center transition-all group ${
                      isSelected
                        ? 'border-2 border-[#D4AF37] bg-[#D4AF37]/10'
                        : 'border border-white/5 hover:border-[#D4AF37]/60'
                    }`}
                  >
                    <span className="text-2xl mb-1 group-hover:scale-110 transition-transform">
                      {sign.symbol}
                    </span>
                    <span className="text-xs font-semibold text-slate-200">{sign.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="max-w-3xl mx-auto glass-panel p-8 rounded-3xl border border-[#D4AF37]/30 mb-16">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-4">
                  <span className="text-4xl text-[#D4AF37]">{currentZodiac.symbol}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-100 uppercase">
                      {currentZodiac.name}
                    </h3>
                    <p className="text-xs text-slate-400">{currentZodiac.dates}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-xs border border-[#D4AF37]/30">
                  Прогноз на Сьогодні
                </span>
              </div>

              <p className="text-slate-200 leading-relaxed font-serif text-base sm:text-lg mb-6">
                {currentZodiac.text}
              </p>

              <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4 text-center">
                <div>
                  <span className="block text-xs text-slate-400">Щасливе Число</span>
                  <span className="text-lg font-bold text-[#D4AF37]">{currentZodiac.lucky}</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-400">Сумісність</span>
                  <span className="text-lg font-bold text-purple-400">{currentZodiac.match}</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-400">Колір Дня</span>
                  <span className="text-lg font-bold text-blue-400">{currentZodiac.color}</span>
                </div>
              </div>
            </div>

            {/* Колесо Фортуни */}
            <div className="max-w-xl mx-auto glass-panel p-8 rounded-3xl text-center border border-purple-500/30">
              <h3 className="text-2xl font-bold text-[#D4AF37] mb-2 uppercase">
                Колесо Фортуни
              </h3>
              <p className="text-xs text-slate-300 mb-6">
                Поставте подумки питання &quot;Так/Ні&quot; та обертайте колесо мудрості
              </p>

              <div className="relative w-56 h-56 mx-auto mb-6 flex items-center justify-center">
                <div
                  style={{
                    transform: `rotate(${wheelDeg}deg)`,
                    transition: 'transform 4000ms cubic-bezier(0.15, 0.85, 0.25, 1)'
                  }}
                  className="w-full h-full rounded-full border-4 border-[#D4AF37]/40 bg-gradient-to-tr from-indigo-950 via-purple-900 to-slate-900 flex items-center justify-center"
                >
                  <div className="w-3/4 h-3/4 rounded-full border border-dashed border-[#D4AF37]/30 flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-[#D4AF37]/60" />
                  </div>
                </div>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[#D4AF37] text-2xl z-20">
                  ▼
                </div>
              </div>

              <button
                type="button"
                disabled={isSpinning}
                onClick={handleSpinWheel}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold hover:brightness-110 transition-all disabled:opacity-60"
              >
                Випробувати Фортуну
              </button>

              <div className="mt-6 font-serif text-lg text-[#D4AF37] font-bold min-h-[28px]">
                {oracleResult}
              </div>
            </div>
          </div>
        </section>

        {/* ОСОБИСТИЙ ЩОДЕННИК / ЗАМІТКИ */}
        <section id="journal" className="py-20 px-4 max-w-7xl mx-auto border-t border-[#D4AF37]/10">
          <div className="text-center mb-12">
            <span className="text-emerald-400 uppercase tracking-widest text-xs font-semibold">
              Особистий Щоденник
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold mt-2 mb-4 uppercase">
              Езотеричні Замітки &amp; Сни
            </h2>
            <p className="text-slate-300 max-w-xl mx-auto font-serif text-base">
              Записуйте ваші розклади Таро, сни, інсайти та інтуїтивні підказки. Записи надійно зберігаються у вашому браузері.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
            <div className="lg:col-span-5 glass-panel p-6 rounded-3xl border border-emerald-500/20">
              <h3 className="text-xl font-bold text-emerald-400 mb-4 flex items-center gap-2 uppercase">
                <PenTool className="w-5 h-5" /> Новий Запис
              </h3>
              <form onSubmit={handleSaveNote} className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 uppercase tracking-wider mb-2">
                    Заголовок
                  </label>
                  <input
                    type="text"
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    required
                    placeholder="Наприклад: Сон про золотого птаха"
                    className="w-full bg-[#05050D]/80 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-emerald-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 uppercase tracking-wider mb-2">
                    Категорія
                  </label>
                  <select
                    value={noteCategory}
                    onChange={(e) => setNoteCategory(e.target.value)}
                    className="w-full bg-[#05050D]/80 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-emerald-400 transition-colors"
                  >
                    <option value="Таро">🎴 Розклад Таро</option>
                    <option value="Сон">🌙 Тлумачення Сну</option>
                    <option value="Астрологія">✨ Астро-Інсайт</option>
                    <option value="Медитація">🧘 Медитація &amp; Думки</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 uppercase tracking-wider mb-2">
                    Текст Запису
                  </label>
                  <textarea
                    rows={4}
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    required
                    placeholder="Опишіть ваші відчуття, символи чи розклад..."
                    className="w-full bg-[#05050D]/80 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-emerald-400 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold hover:opacity-90 transition-opacity shadow-lg flex items-center justify-center gap-2"
                >
                  <PlusCircle className="w-5 h-5" />
                  Зберегти Запис
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-200 uppercase">Мої Записи</h3>
                <span className="text-xs text-slate-400">{notes.length} записів</span>
              </div>

              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {notes.length === 0 ? (
                  <div className="glass-card p-8 rounded-2xl text-center text-slate-400">
                    <BookOpen className="w-10 h-10 mx-auto mb-2 text-emerald-400/50" />
                    <p className="text-sm">
                      Ваш щоденник поки порожній. Додайте свій перший розклад чи сон!
                    </p>
                  </div>
                ) : (
                  notes.map((note) => (
                    <div
                      key={note.id}
                      className="glass-card p-5 rounded-2xl border-l-4 border-emerald-400 relative group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 text-[10px] border border-emerald-500/20 font-semibold">
                          {note.category}
                        </span>
                        <span className="text-[10px] text-slate-400">{note.date}</span>
                      </div>
                      <h4 className="font-bold text-slate-100 text-sm mb-1">{note.title}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed font-serif whitespace-pre-line">
                        {note.content}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleDeleteNote(note.id)}
                        aria-label="Видалити запис"
                        className="absolute top-4 right-4 text-slate-500 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* МОДАЛЬНЕ ВІКНО ШІ-АСТРОЛОГА */}
      {aiModalOpen && (
        <div className="fixed inset-0 bg-[#05050D]/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-2xl rounded-3xl border border-purple-500/40 overflow-hidden flex flex-col h-[600px] max-h-[90vh]">
            <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-[#121530]/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-400 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-purple-300" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-100 uppercase">
                    ШІ-Астролог &amp; Таролог
                  </h3>
                  <span className="text-xs text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Онлайн • Готовий допомогти
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAiModalOpen(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-white"
                aria-label="Закрити чат"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-[#05050D]/50">
              {aiMessages.map((msg) =>
                msg.sender === 'user' ? (
                  <div key={msg.id} className="flex gap-3 justify-end">
                    <div className="bg-purple-600/40 border border-purple-400/40 p-3.5 rounded-2xl max-w-[80%] text-sm text-slate-100">
                      {msg.text}
                    </div>
                  </div>
                ) : (
                  <div key={msg.id} className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-400/50 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-4 h-4 text-purple-300" />
                    </div>
                    <div className="glass-card p-4 rounded-2xl max-w-[80%] text-sm text-slate-200 border-purple-500/20">
                      {msg.text}
                    </div>
                  </div>
                )
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="px-4 py-2 border-t border-white/5 bg-[#0B0D1B]/60 flex items-center gap-2 overflow-x-auto text-xs whitespace-nowrap">
              <button
                type="button"
                onClick={() => submitAiPrompt('Що готують для мене зірки сьогодні?')}
                className="px-3 py-1.5 rounded-full glass-card hover:border-purple-400 text-purple-200"
              >
                ✨ Що готують зірки?
              </button>
              <button
                type="button"
                onClick={() => submitAiPrompt('Як розшифрувати сон про полин та воду?')}
                className="px-3 py-1.5 rounded-full glass-card hover:border-purple-400 text-purple-200"
              >
                🌙 Розшифруй сон
              </button>
              <button
                type="button"
                onClick={() => submitAiPrompt('Сумісність Лева та Скорпіона')}
                className="px-3 py-1.5 rounded-full glass-card hover:border-purple-400 text-purple-200"
              >
                💘 Сумісність знаків
              </button>
            </div>

            <form
              onSubmit={handleSendAiForm}
              className="p-4 border-t border-white/10 bg-[#121530]/80 flex items-center gap-3"
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Задайте ваше містичне запитання..."
                required
                className="flex-1 bg-[#05050D]/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-purple-400"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm transition-all flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ПІДВАЛ */}
      <footer className="bg-[#05050D] border-t border-white/10 py-12 px-4 relative z-10 text-slate-400 text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-xl font-bold gold-gradient-text uppercase">AETHERIA</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ваш особистий провідник у світі езотеричних знань, астрології, тарології та гармонії з космосом.
            </p>
          </div>
          <div>
            <h4 className="text-slate-200 font-semibold mb-3 uppercase">Розділи</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#tarot" className="hover:text-[#D4AF37] transition-colors">
                  Розклади Таро
                </a>
              </li>
              <li>
                <a href="#natal" className="hover:text-[#D4AF37] transition-colors">
                  Натальні Карти
                </a>
              </li>
              <li>
                <a href="#lunar" className="hover:text-[#D4AF37] transition-colors">
                  Фази Місяця
                </a>
              </li>
              <li>
                <a href="#horoscope" className="hover:text-[#D4AF37] transition-colors">
                  Гороскоп на Сьогодні
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-200 font-semibold mb-3 uppercase">Езотерика</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#journal" className="hover:text-[#D4AF37] transition-colors">
                  Особистий Щоденник
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setAiModalOpen(true)}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  ШІ-Астролог
                </button>
              </li>
              <li>
                <a href="#horoscope" className="hover:text-[#D4AF37] transition-colors">
                  Колесо Фортуни
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-200 font-semibold mb-3 uppercase">Мудрість Дня</h4>
            <p className="text-xs italic text-slate-400">
              «Зорі керують дурнями, а мудрець керує своїми зорями.»
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-6 text-center text-xs text-slate-500">
          © 2026 AETHERIA Esoteric Portal. Всі права захищені. Усі передбачення призначені для пізнавальних та розважальних цілей.
        </div>
      </footer>
    </div>
  );
}

export default App;