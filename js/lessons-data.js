/**
 * JS NeuroLab — 12 Чанк-модулів із Dual Coding SVG-схемами + 12 тем Методу Фейнмана
 */
window.JS_LESSONS = [
  {
    id: 'l1',
    phase: 1,
    phaseName: 'Фаза 1 · Основи і пам’ять',
    chunkNumber: 1,
    title: 'let/const, TDZ, суворе === та Nullish Coalescing (??)',
    durationMin: 8,
    memoryMethod: 'Dual Coding · Оператори за замовчуванням',
    summary:
      'У сучасному JS використовуйте const за замовчуванням і let лише при переприсвоєнні (забудьте про var). Для порівнянь — тільки ===, а для значень за замовчуванням — ??, щоб не зламати валідні 0, false чи порожній рядок.',
    diagramSvg: `<svg viewBox="0 0 420 124" class="dual-svg" role="img" aria-label="Порівняння операторів || та ??">
      <rect x="14" y="16" width="188" height="90" rx="12" class="svg-box-ochre"/>
      <text x="108" y="40" text-anchor="middle" class="svg-label-strong">Оператор || (OR)</text>
      <text x="108" y="64" text-anchor="middle" class="svg-mono">0 || 100  →  100 ✕</text>
      <text x="108" y="86" text-anchor="middle" class="svg-caption">Замінює ВСІ falsy (0, "", false)</text>
      <rect x="218" y="16" width="188" height="90" rx="12" class="svg-box-teal"/>
      <text x="312" y="40" text-anchor="middle" class="svg-label-strong">Оператор ?? (Nullish)</text>
      <text x="312" y="64" text-anchor="middle" class="svg-mono">0 ?? 100  →  0 ✓</text>
      <text x="312" y="86" text-anchor="middle" class="svg-caption">Тільки для null і undefined</text>
    </svg>`,
    code: `const price = 0;
const bad  = price || 50; // 50 — баг! 0 вважається falsy
const good = price ?? 50; // 0  — коректно!

// Optional chaining ?. безпечно читає вкладені властивості
const city = user?.address?.city ?? 'Не вказано';`,
    whyQuestion: 'Чому звернення до let/const до рядка оголошення кидає ReferenceError (TDZ), а var повертає undefined?',
    whyAnswer:
      'Змінні let/const потрапляють у Temporal Dead Zone (тимчасову мертву зону) від початку блоку до рядка ініціалізації. Це навмисний захист стандарту ES6, щоб одразу виявляти баги використання змінної до її створення.',
    pitfall: 'typeof null повертає "object" — це історичний баг із 1995 року! Перевіряйте null явно через val === null.',
    relatedCardIds: ['j1', 'j2', 'j3']
  },
  {
    id: 'l2',
    phase: 1,
    phaseName: 'Фаза 1 · Основи і пам’ять',
    chunkNumber: 2,
    title: 'Примітиви (Stack) проти Об’єктів (Heap): посилання та structuredClone',
    durationMin: 9,
    memoryMethod: 'Dual Coding · Стек vs Купа',
    summary:
      'Примітиви зберігаються й копіюються за значенням. Об’єкти й масиви живуть у Heap, а змінна тримає лише посилання (адресу). Spread ({ ...obj }) робить поверхневу копію; для глибокого копіювання використовуйте нативний structuredClone().',
    diagramSvg: `<svg viewBox="0 0 420 124" class="dual-svg" role="img" aria-label="Стек примітивів і Купа об'єктів за посиланням">
      <rect x="14" y="16" width="166" height="90" rx="12" class="svg-box-teal"/>
      <text x="97" y="40" text-anchor="middle" class="svg-label-strong">Stack (Примітиви)</text>
      <text x="97" y="64" text-anchor="middle" class="svg-mono">a = 10  |  b = 10</text>
      <text x="97" y="88" text-anchor="middle" class="svg-caption">Дві окремі копії</text>
      <path d="M184 61 L220 61" class="svg-arrow"/>
      <rect x="224" y="16" width="182" height="90" rx="12" class="svg-box-primary"/>
      <text x="315" y="40" text-anchor="middle" class="svg-label-strong">Heap (Об’єкти)</text>
      <text x="315" y="64" text-anchor="middle" class="svg-mono">u1, u2 → #addr42</text>
      <text x="315" y="88" text-anchor="middle" class="svg-caption">structuredClone() = новий</text>
    </svg>`,
    code: `const user = { name: 'Іра', meta: { level: 1 } };

// Поверхнева копія: meta усе ще спільна!
const shallow = { ...user };
// Глибока незалежна копія (сучасний стандарт у браузерах і Node)
const deep = structuredClone(user);
deep.meta.level = 5; // user.meta.level залишився 1!`,
    whyQuestion: 'Чому const user = { name: "Олег" }; user.name = "Максим"; НЕ видає помилку?',
    whyAnswer:
      'const блокує переприсвоєння самої змінної (посилання на адресу в пам’яті), але НЕ заморожує внутрішні властивості об’єкта в Heap. Для заборони змін полів існує Object.freeze().',
    pitfall: 'Порівняння двох однакових за змістом об’єктів { a: 1 } === { a: 1 } завжди дає false, бо порівнюються їхні адреси в пам’яті, а не поля.',
    relatedCardIds: ['j4', 'j5', 'j6']
  },
  {
    id: 'l3',
    phase: 2,
    phaseName: 'Фаза 2 · Функції та Scope',
    chunkNumber: 3,
    title: 'Лексична область видимості та Замикання (Closures)',
    durationMin: 10,
    memoryMethod: 'Dual Coding · Рюкзак замикання',
    summary:
      'Замикання — це здатність функції запам’ятовувати й використовувати змінні з тієї області видимості, де вона була створена, навіть після завершення зовнішньої функції. На цьому тримаються приватний стан, фабрики, мемоізація і хуки React.',
    diagramSvg: `<svg viewBox="0 0 420 124" class="dual-svg" role="img" aria-label="Схема роботи замикання Closure">
      <rect x="16" y="14" width="176" height="94" rx="12" class="svg-box-ochre"/>
      <text x="104" y="38" text-anchor="middle" class="svg-label-strong">createCounter()</text>
      <text x="104" y="62" text-anchor="middle" class="svg-mono">let count = 0</text>
      <text x="104" y="88" text-anchor="middle" class="svg-caption">Приватний «рюкзак»</text>
      <path d="M194 61 L232 61" class="svg-arrow"/>
      <rect x="236" y="14" width="168" height="94" rx="12" class="svg-box-teal"/>
      <text x="320" y="40" text-anchor="middle" class="svg-label-strong">inc() → ++count</text>
      <text x="320" y="64" text-anchor="middle" class="svg-mono">inc() → 1, 2, 3</text>
      <text x="320" y="88" text-anchor="middle" class="svg-caption">Пам’ятає count завжди!</text>
    </svg>`,
    code: `function createCounter(start = 0) {
  let count = start; // приватна змінна у замиканні
  return {
    inc: () => ++count,
    value: () => count
  };
}
const c = createCounter(10);
c.inc(); // 11 — але напряму c.count недоступний!`,
    whyQuestion: 'Чому цикл for (var i = 0; i < 3; i++) { setTimeout(() => log(i), 0); } виводить 3, 3, 3, а з let — 0, 1, 2?',
    whyAnswer:
      'var має функціональну область видимості — усі 3 колбеки замикаються на ОДНУ спільну змінну i, яка в кінці циклу вже дорівнює 3. А let має блокову область і створює окрему свіжу копію i на кожній ітерації!',
    pitfall: 'Замикання утримує в пам’яті змінні, на які посилається внутрішня функція — не замикайте величезні DOM-вузли чи масиви в довгоживучих слухачах без потреби.',
    relatedCardIds: ['j7', 'j8', 'j9']
  },
  {
    id: 'l4',
    phase: 2,
    phaseName: 'Фаза 2 · Функції та Scope',
    chunkNumber: 4,
    title: 'Контекст this, стрілкові функції (=>) та call / apply / bind',
    durationMin: 10,
    memoryMethod: 'Dual Coding · Хто викликав?',
    summary:
      'У звичайних функцій this визначається тим, ЯК функцію викликали (об’єкт зліва від крапки), а не де її написали. Стрілкові функції (=>) взагалі не мають власного this — вони беруть його ззовні, що рятує колбеки й таймери.',
    diagramSvg: `<svg viewBox="0 0 420 124" class="dual-svg" role="img" aria-label="Визначення this у function та стрілковій функції">
      <rect x="14" y="16" width="188" height="90" rx="12" class="svg-box-primary"/>
      <text x="108" y="40" text-anchor="middle" class="svg-label-strong">function greet()</text>
      <text x="108" y="64" text-anchor="middle" class="svg-mono">user.greet() → user</text>
      <text x="108" y="88" text-anchor="middle" class="svg-caption">call / apply / bind міняють this</text>
      <rect x="218" y="16" width="188" height="90" rx="12" class="svg-box-teal"/>
      <text x="312" y="40" text-anchor="middle" class="svg-label-strong">() =&gt; { ... }</text>
      <text x="312" y="64" text-anchor="middle" class="svg-mono">Бере this ззовні</text>
      <text x="312" y="88" text-anchor="middle" class="svg-caption">Ідеально для колбеків!</text>
    </svg>`,
    code: `const timer = {
  sec: 0,
  start() {
    // Стрілка бере this із методу start() (= timer)
    setInterval(() => {
      this.sec++;
    }, 1000);
  }
};
// Прив’язка контексту назавжди:
const bound = timer.start.bind(timer);`,
    whyQuestion: 'У чому різниця між fn.call(ctx, a, b), fn.apply(ctx, [a, b]) та fn.bind(ctx, a)?',
    whyAnswer:
      'call і apply викликають функцію МИТТЄВО (різниця лише в аргументах: call — через кому, apply — масивом). А bind НЕ викликає функцію одразу — він повертає НОВУ функцію з назавжди зафіксованим this!',
    pitfall: 'Не використовуйте стрілкову функцію як метод об’єкта (`const obj = { say: () => this.name }`), бо її this візьметься із зовнішнього глобального скоупу, а не з obj.',
    relatedCardIds: ['j10', 'j11', 'j12']
  },
  {
    id: 'l5',
    phase: 3,
    phaseName: 'Фаза 3 · Масиви та колекції',
    chunkNumber: 5,
    title: 'Імутабельний конвеєр масивів: filter, map, reduce, toSorted()',
    durationMin: 10,
    memoryMethod: 'Dual Coding · Чистий конвеєр',
    summary:
      'Замість циклів із мутаціями використовуйте декларативний конвеєр: filter відбирає, map трансформує, reduce агрегує, а нові методи ES2023 (toSorted, toReversed, with) гарантують, що вихідний масив залишиться недоторканим.',
    diagramSvg: `<svg viewBox="0 0 420 120" class="dual-svg" role="img" aria-label="Конвеєр filter -> toSorted -> map">
      <rect x="14" y="24" width="112" height="72" rx="10" class="svg-box-ochre"/>
      <text x="70" y="54" text-anchor="middle" class="svg-label-strong">.filter()</text>
      <text x="70" y="76" text-anchor="middle" class="svg-caption">Відбір за умовою</text>
      <path d="M128 60 L152 60" class="svg-arrow"/>
      <rect x="156" y="24" width="112" height="72" rx="10" class="svg-box-teal"/>
      <text x="212" y="54" text-anchor="middle" class="svg-label-strong">.toSorted()</text>
      <text x="212" y="76" text-anchor="middle" class="svg-caption">Без мутації ✓</text>
      <path d="M270 60 L294 60" class="svg-arrow"/>
      <rect x="298" y="24" width="108" height="72" rx="10" class="svg-box-primary"/>
      <text x="352" y="54" text-anchor="middle" class="svg-label-strong">.map()</text>
      <text x="352" y="76" text-anchor="middle" class="svg-caption">Трансформація</text>
    </svg>`,
    code: `const scores = [40, 100, 5, 85];
// ✅ Безпечне числове сортування без мутації оригіналу (ES2023)
const top = scores
  .filter((n) => n >= 50)
  .toSorted((a, b) => b - a)
  .map((n) => \`\${n} балів\`);`,
    whyQuestion: 'Чому [10, 2, 1].sort() повертає [1, 10, 2], а не [1, 2, 10]?',
    whyAnswer:
      'Без функції-компаратора метод .sort() перетворює елементи на РЯДКИ й сортує за алфавітом ("10" іде перед "2")! Для чисел завжди передавайте компаратор `(a, b) => a - b` (і краще через імутабельний `toSorted`).',
    pitfall: 'Завжди передавайте початкове значення (initialValue) другим аргументом у reduce((acc, x) => ..., 0) — інакше на порожньому масиві [] отримаєте TypeError.',
    relatedCardIds: ['j13', 'j14', 'j15']
  },
  {
    id: 'l6',
    phase: 3,
    phaseName: 'Фаза 3 · Масиви та колекції',
    chunkNumber: 6,
    title: 'Деструктуризація, ...rest/spread, Map, Set та Object.groupBy()',
    durationMin: 9,
    memoryMethod: 'Elaborative Interrogation',
    summary:
      'Деструктуризація витягує потрібні поля в 1 рядок, Set миттєво дає унікальні значення з пошуком O(1), Map перевершує звичайний об’єкт для частих вставок/видалень і ключів-об’єктів, а Object.groupBy() (ES2024) групує масиви без громіздких циклів.',
    diagramSvg: `<svg viewBox="0 0 420 120" class="dual-svg" role="img" aria-label="Колекції Set, Map та Object.groupBy">
      <rect x="14" y="18" width="124" height="84" rx="10" class="svg-box-teal"/>
      <text x="76" y="44" text-anchor="middle" class="svg-label-strong">Set</text>
      <text x="76" y="66" text-anchor="middle" class="svg-mono">[...new Set(arr)]</text>
      <text x="76" y="86" text-anchor="middle" class="svg-caption">Унікальність O(1)</text>
      <rect x="148" y="18" width="124" height="84" rx="10" class="svg-box-primary"/>
      <text x="210" y="44" text-anchor="middle" class="svg-label-strong">Map</text>
      <text x="210" y="66" text-anchor="middle" class="svg-mono">get / set / has</text>
      <text x="210" y="86" text-anchor="middle" class="svg-caption">Будь-який ключ</text>
      <rect x="282" y="18" width="124" height="84" rx="10" class="svg-box-ochre"/>
      <text x="344" y="44" text-anchor="middle" class="svg-label-strong">groupBy()</text>
      <text x="344" y="66" text-anchor="middle" class="svg-mono">ES2024</text>
      <text x="344" y="86" text-anchor="middle" class="svg-caption">Групування в 1 рядок</text>
    </svg>`,
    code: `const uniqueTags = [...new Set(['js', 'dom', 'js', 'async'])];

const cache = new Map();
cache.set('user:1', { role: 'admin' });

// Деструктуризація + значення за замовчуванням + rest
const { role = 'guest', ...rest } = cache.get('user:1');`,
    whyQuestion: 'Коли краще використовувати Map замість звичайного об’єкта {}?',
    whyAnswer:
      'Map виграє, коли ключами є не лише рядки (а об’єкти чи числа), коли потрібно миттєво знати кількість елементів (`map.size`), коли записи часто додаються й видаляються, і немає колізій із ключами прототипа (`toString`, `constructor`).',
    pitfall: 'У Map перевіряйте наявність ключа через `map.has(k)`, а не `if (map.get(k))`, бо збережене значення може бути 0, false чи "".',
    relatedCardIds: ['j16', 'j17', 'j18']
  },
  {
    id: 'l7',
    phase: 4,
    phaseName: 'Фаза 4 · Прототипи й Модулі',
    chunkNumber: 7,
    title: 'Прототипний ланцюг ([[Prototype]]), class, extends та #private',
    durationMin: 10,
    memoryMethod: 'Dual Coding · Ланцюг пошуку',
    summary:
      'Класи в JS — це елегантна надбудова над прототипним успадкуванням. Спільні методи живуть на прототипі (економія пам’яті!), а приватні поля (#secret) забезпечують справжню інкапсуляцію на рівні рушія.',
    diagramSvg: `<svg viewBox="0 0 420 120" class="dual-svg" role="img" aria-label="Прототипний ланцюг від екземпляра до null">
      <rect x="12" y="34" width="96" height="52" rx="10" class="svg-box-primary"/>
      <text x="60" y="64" text-anchor="middle" class="svg-mono">account</text>
      <path d="M110 60 L132 60" class="svg-arrow"/>
      <rect x="136" y="34" width="114" height="52" rx="10" class="svg-box-teal"/>
      <text x="193" y="64" text-anchor="middle" class="svg-mono">Bank.prototype</text>
      <path d="M252 60 L274 60" class="svg-arrow"/>
      <rect x="278" y="34" width="84" height="52" rx="10" class="svg-box-ochre"/>
      <text x="320" y="64" text-anchor="middle" class="svg-mono">Object.p</text>
      <path d="M364 60 L382 60" class="svg-arrow"/>
      <text x="398" y="64" text-anchor="middle" class="svg-label-strong">null</text>
    </svg>`,
    code: `class BankAccount {
  #balance = 0; // справжнє приватне поле (ES2022+)

  constructor(initial = 0) {
    this.#balance = initial;
  }
  deposit(amount) {
    if (amount <= 0) throw new Error('Сума має бути > 0');
    this.#balance += amount;
  }
  get balance() { return this.#balance; }
}`,
    whyQuestion: 'Чому методи класу зберігаються в Class.prototype, а не копіюються в кожен новий екземпляр?',
    whyAnswer:
      'Якщо ви створите 10 000 об’єктів `new User()`, метод `sayHi()` лежатиме в пам’яті лише в ОДНОМУ екземплярі на `User.prototype`, і всі 10 000 об’єктів делегуватимуть виклик туди!',
    pitfall: 'У похідному класі (`extends`) обов’язково викликайте `super(...)` в конструкторі ДО першого звернення до `this`, інакше отримаєте ReferenceError.',
    relatedCardIds: ['j19', 'j20', 'j21']
  },
  {
    id: 'l8',
    phase: 4,
    phaseName: 'Фаза 4 · Прототипи й Модулі',
    chunkNumber: 8,
    title: 'Обробка помилок (try/catch/finally) та ES Modules (import/export)',
    durationMin: 8,
    memoryMethod: 'Elaborative Interrogation',
    summary:
      'Надійний JS передбачає збої: JSON.parse, мережа чи невалідні дані мають оброблятися через try/catch і типізовані Error. А ES Modules (export / import) ізолюють область видимості, вмикають "use strict" і підтримують tree-shaking.',
    diagramSvg: `<svg viewBox="0 0 420 120" class="dual-svg" role="img" aria-label="Потік try catch finally та ES Modules">
      <rect x="14" y="18" width="120" height="84" rx="10" class="svg-box-teal"/>
      <text x="74" y="48" text-anchor="middle" class="svg-label-strong">try { ... }</text>
      <text x="74" y="74" text-anchor="middle" class="svg-caption">Ризикований код</text>
      <path d="M136 60 L158 60" class="svg-arrow"/>
      <rect x="162" y="18" width="114" height="84" rx="10" class="svg-box-primary"/>
      <text x="219" y="48" text-anchor="middle" class="svg-label-strong">catch (err)</text>
      <text x="219" y="74" text-anchor="middle" class="svg-caption">План Б / Fallback</text>
      <path d="M278 60 L298 60" class="svg-arrow"/>
      <rect x="302" y="18" width="104" height="84" rx="10" class="svg-box-ochre"/>
      <text x="354" y="48" text-anchor="middle" class="svg-label-strong">finally</text>
      <text x="354" y="74" text-anchor="middle" class="svg-caption">Завжди (cleanup)</text>
    </svg>`,
    code: `export function safeJsonParse(raw, fallback = null) {
  try {
    return { ok: true, data: JSON.parse(raw) };
  } catch (err) {
    return { ok: false, data: fallback, error: err.message };
  }
}`,
    whyQuestion: 'Чому звичайний try/catch НЕ ловить помилку всередині setTimeout(() => { throw new Error(); }, 100)?',
    whyAnswer:
      'Тому що try/catch завершує свою роботу синхронно одразу після планування таймера! Коли колбек запуститься через 100 мс у новому витку Event Loop, блоку try вже немає у Call Stack. Асинхронні помилки ловлять через try/catch + await або .catch().',
    pitfall: 'Кидайте екземпляри `new Error("Повідомлення")` замість голих рядків `throw "oops"` — лише Error зберігає stack trace для швидкого дебагу.',
    relatedCardIds: ['j22', 'j23', 'j24']
  },
  {
    id: 'l9',
    phase: 5,
    phaseName: 'Фаза 5 · Асинхронний JS',
    chunkNumber: 9,
    title: 'Event Loop: Call Stack → Microtasks (Promise) → Macrotasks',
    durationMin: 11,
    memoryMethod: 'Dual Coding · Пошта Event Loop',
    summary:
      'JS виконується в одному потоці, але залишається миттєво чуйним завдяки Event Loop. Золотий порядок: 1) увесь синхронний Call Stack → 2) УСІ Microtasks (`Promise.then`, `await`) → 3) ОДИН Macrotask (`setTimeout`, рендер, клік).',
    diagramSvg: `<svg viewBox="0 0 420 124" class="dual-svg" role="img" aria-label="Порядок пріоритетів Event Loop">
      <rect x="14" y="18" width="118" height="88" rx="10" class="svg-box-neutral"/>
      <text x="73" y="42" text-anchor="middle" class="svg-label-strong">1. Call Stack</text>
      <text x="73" y="66" text-anchor="middle" class="svg-mono">Синхронний</text>
      <text x="73" y="88" text-anchor="middle" class="svg-caption">код до кінця</text>
      <path d="M134 62 L156 62" class="svg-arrow"/>
      <rect x="160" y="18" width="120" height="88" rx="10" class="svg-box-primary"/>
      <text x="220" y="42" text-anchor="middle" class="svg-label-strong">2. Microtasks</text>
      <text x="220" y="66" text-anchor="middle" class="svg-mono">Promise / await</text>
      <text x="220" y="88" text-anchor="middle" class="svg-caption">VIP-черга (ВСІ!)</text>
      <path d="M282 62 L304 62" class="svg-arrow"/>
      <rect x="308" y="18" width="98" height="88" rx="10" class="svg-box-teal"/>
      <text x="357" y="42" text-anchor="middle" class="svg-label-strong">3. Macrotask</text>
      <text x="357" y="66" text-anchor="middle" class="svg-mono">setTimeout</text>
      <text x="357" y="88" text-anchor="middle" class="svg-caption">По одному</text>
    </svg>`,
    code: `console.log('1: sync');
setTimeout(() => console.log('4: macrotask'), 0);
Promise.resolve().then(() => console.log('3: microtask'));
console.log('2: sync');
// Вивід: 1: sync → 2: sync → 3: microtask → 4: macrotask`,
    whyQuestion: 'Що станеться, якщо всередині Promise.then() нескінченно створювати нові Promise.then()?',
    whyAnswer:
      'Інтерфейс сторінки повністю «замерзне»! Оскільки Event Loop зобов’язаний спорожнити ВСЮ чергу Microtasks перед рендером кадру чи обробкою кліків, нескінченні мікрозадачі заблокують браузер назавжди.',
    pitfall: 'setTimeout(fn, 100) гарантує МІНІМУМ 100 мс очікування, а не рівно 100 мс — якщо Call Stack зайнятий важким циклом, таймер чекатиме його завершення.',
    relatedCardIds: ['j25', 'j26', 'j27']
  },
  {
    id: 'l10',
    phase: 5,
    phaseName: 'Фаза 5 · Асинхронний JS',
    chunkNumber: 10,
    title: 'Promise, async/await, Promise.all vs Promise.allSettled',
    durationMin: 10,
    memoryMethod: 'Dual Coding · Паралельно vs Послідовно',
    summary:
      'async/await робить асинхронний код читабельним як синхронний, але два незалежні await поспіль марнують вдвічі більше часу! Для незалежних запитів використовуйте Promise.all (швидкий fail-fast) або Promise.allSettled (зібрати і успіхи, і помилки).',
    diagramSvg: `<svg viewBox="0 0 420 124" class="dual-svg" role="img" aria-label="Послідовний await проти паралельного Promise.all">
      <rect x="14" y="16" width="186" height="90" rx="12" class="svg-box-ochre"/>
      <text x="107" y="40" text-anchor="middle" class="svg-label-strong">await A; await B;</text>
      <text x="107" y="64" text-anchor="middle" class="svg-mono">300ms + 300ms = 600ms</text>
      <text x="107" y="88" text-anchor="middle" class="svg-caption">Водоспад (повільно ✕)</text>
      <rect x="220" y="16" width="186" height="90" rx="12" class="svg-box-teal"/>
      <text x="313" y="40" text-anchor="middle" class="svg-label-strong">Promise.all([A, B])</text>
      <text x="313" y="64" text-anchor="middle" class="svg-mono">max(300, 300) = 300ms</text>
      <text x="313" y="88" text-anchor="middle" class="svg-caption">Паралельно (у 2× швидше ✓)</text>
    </svg>`,
    code: `// ✅ Паралельне завантаження профілю і курсів
const [user, courses] = await Promise.all([
  fetchUser(id),
  fetchCourses(id)
]);

// ✅ Якщо частина запитів може впасти, але решта потрібні:
const settled = await Promise.allSettled([req1(), req2()]);`,
    whyQuestion: 'У чому різниця між Promise.all, Promise.allSettled, Promise.race і Promise.any?',
    whyAnswer:
      'all — чекає всі, але падає одразу при першому reject; allSettled — чекає завершення ВСІХ і повертає статуси { status: "fulfilled"|"rejected" }; race — повертає перший завершений (успіх або помилку, зручно для timeout); any — повертає перший УСПІШНИЙ.',
    pitfall: 'forEach(async (item) => await save(item)) НЕ чекає завершення промісів! Використовуйте `for (const item of list)` (послідовно) або `await Promise.all(list.map(save))` (паралельно).',
    relatedCardIds: ['j28', 'j29', 'j30']
  },
  {
    id: 'l11',
    phase: 6,
    phaseName: 'Фаза 6 · Браузер, DOM і Мережа',
    chunkNumber: 11,
    title: 'DOM, Спливання подій (Bubbling) та Делегування (Event Delegation)',
    durationMin: 9,
    memoryMethod: 'Dual Coding · Хвиля подій DOM',
    summary:
      'Клік по кнопці всередині списку спливає вгору по DOM-дереву від цілі до document. Завдяки цьому один обробник на контейнері + `e.target.closest("button")` працює навіть для елементів, які додадуться пізніше!',
    diagramSvg: `<svg viewBox="0 0 420 124" class="dual-svg" role="img" aria-label="Спливання події та делегування на батьківський список">
      <rect x="26" y="12" width="368" height="32" rx="8" class="svg-box-teal"/>
      <text x="210" y="32" text-anchor="middle" class="svg-label-strong">&lt;ul&gt; — ОДИН addEventListener('click')</text>
      <path d="M210 74 L210 46" class="svg-arrow"/>
      <rect x="64" y="76" width="292" height="36" rx="8" class="svg-box-primary"/>
      <text x="210" y="98" text-anchor="middle" class="svg-mono">&lt;button data-id="5"&gt; (e.target.closest)</text>
    </svg>`,
    code: `listEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action="delete"]');
  if (!btn || !listEl.contains(btn)) return;
  deleteItem(btn.dataset.id);
});`,
    whyQuestion: 'Чому в делегуванні подій треба писати e.target.closest("button"), а не просто e.target.tagName === "BUTTON"?',
    whyAnswer:
      'Тому що всередині кнопки часто лежить іконка <svg> або <span>! Якщо користувач клікне прямо по іконці, e.target буде <span>, а не <button>. Метод .closest("button") підніметься вгору і все одно знайде кнопку!',
    pitfall: 'Ніколи не вставляйте користувацький текст через `el.innerHTML = userInput` — це пряма дірка для XSS-атаки. Використовуйте `el.textContent`!',
    relatedCardIds: ['j31', 'j32', 'j33']
  },
  {
    id: 'l12',
    phase: 6,
    phaseName: 'Фаза 6 · Браузер, DOM і Мережа',
    chunkNumber: 12,
    title: 'fetch() + res.ok, AbortController, Debounce і localStorage',
    durationMin: 10,
    memoryMethod: 'Dual Coding · Захищений HTTP-запит',
    summary:
      'Професійна робота з мережею в JS тримається на трьох правилах: 1) перевіряти `if (!res.ok)` після `fetch`; 2) зменшувати спам запитів при вводі через `debounce`; 3) скасовувати попередні запити через `AbortController`.',
    diagramSvg: `<svg viewBox="0 0 420 120" class="dual-svg" role="img" aria-label="Конвеєр надійного fetch запиту">
      <rect x="14" y="24" width="110" height="72" rx="10" class="svg-box-ochre"/>
      <text x="69" y="54" text-anchor="middle" class="svg-label-strong">debounce</text>
      <text x="69" y="76" text-anchor="middle" class="svg-caption">Чекає паузу</text>
      <path d="M126 60 L150 60" class="svg-arrow"/>
      <rect x="154" y="24" width="122" height="72" rx="10" class="svg-box-primary"/>
      <text x="215" y="52" text-anchor="middle" class="svg-label-strong">fetch + signal</text>
      <text x="215" y="75" text-anchor="middle" class="svg-mono">AbortController</text>
      <path d="M278 60 L300 60" class="svg-arrow"/>
      <rect x="304" y="24" width="102" height="72" rx="10" class="svg-box-teal"/>
      <text x="355" y="52" text-anchor="middle" class="svg-label-strong">res.ok ✓</text>
      <text x="355" y="75" text-anchor="middle" class="svg-mono">res.json()</text>
    </svg>`,
    code: `async function fetchJson(url, signal) {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(\`HTTP помилка \${res.status}\`);
  }
  return res.json();
}`,
    whyQuestion: 'У чому різниця між debounce і throttle?',
    whyAnswer:
      'debounce чекає, поки користувач перестане діяти протягом N мс (ідеально для живого пошуку — запит піде лише після паузи в друці). throttle запускає функцію не частіше ніж раз на N мс, поки дія триває (ідеально для scroll і resize).',
    pitfall: 'localStorage зберігає ТІЛЬКИ рядки — завжди серіалізуйте об’єкти через JSON.stringify() і читайте в try/catch через JSON.parse().',
    relatedCardIds: ['j34', 'j35', 'j36']
  }
];

window.FEYNMAN_TOPICS = [
  {
    id: 'jf1',
    title: 'Чим примітиви відрізняються від об’єктів (значення проти посилання)',
    level: 'База',
    prompt: 'Поясніть на простому прикладі, чому зміна копії числа не чіпає оригінал, а зміна копії об’єкта — змінює і перший об’єкт.',
    concepts: [
      { label: 'Примітиви копіюються за значенням (дві незалежні копії)', keywords: ['примітив', 'значен', 'незалежн', 'копі', 'числ'] },
      { label: 'Об’єкти й масиви передаються за посиланням (спільна адреса в пам’яті)', keywords: ['об’єкт', 'обєкт', 'посилан', 'адрес', 'пам’ят', 'памят', 'спільн'] },
      { label: 'Для незалежної копії об’єкта використовують spread ({...}) або structuredClone()', keywords: ['spread', '...', 'structuredclone', 'глибок', 'нов'] }
    ],
    jargonFlags: ['семантика передачі вказівника в купі'],
    modelAnswer:
      'Примітиви (числа, рядки, boolean) поводяться як ксерокопія папірця: коли пишемо b = a, створюється окреме незалежне значення, і зміна b не чіпає a. А об’єкти й масиви передаються за посиланням — у змінній лежить лише адреса в пам’яті, тому дві змінні дивляться на один спільний об’єкт. Щоб зробити справжню незалежну копію об’єкта, використовують spread {...obj} або глибоке копіювання structuredClone().'
  },
  {
    id: 'jf2',
    title: 'Чому `??` (Nullish Coalescing) безпечніший за `||`',
    level: 'База',
    prompt: 'Поясніть, що таке falsy-значення і чому `count || 10` ламає програму, коли `count` дорівнює `0`.',
    concepts: [
      { label: 'Оператор || замінює ВСІ falsy-значення (0, "", false, NaN, null, undefined)', keywords: ['||', 'falsy', '0', 'порожн', 'false', 'всі'] },
      { label: 'Оператор ?? спрацьовує ТІЛЬКИ для null та undefined', keywords: ['??', 'null', 'undefined', 'тільки', 'лише'] },
      { label: 'Тому 0 ?? 10 зберігає валідний 0 (ціна, лічильник, кількість)', keywords: ['зберіга', 'нуль', 'валідн', 'цін', 'лічильник', '0'] }
    ],
    jargonFlags: ['короткозамкнена булева коерція операндів'],
    modelAnswer:
      'Оператор || (АБО) відкидає всі falsy-значення: не тільки null і undefined, а й нуль 0, порожній рядок "" та false. Тому для безкоштовного товару з ціною 0 вираз price || 10 помилково підставить 10! А сучасний оператор ?? перевіряє ТІЛЬКИ null і undefined, тому 0 ?? 10 акуратно зберігає валідний нуль.'
  },
  {
    id: 'jf3',
    title: 'Що таке Замикання (Closure) простими словами',
    level: 'База',
    prompt: 'Поясніть без складних термінів, як працює замикання і навіщо воно потрібне на практиці.',
    concepts: [
      { label: 'Внутрішня функція запам’ятовує змінні зовнішньої функції навіть після її завершення', keywords: ['внутрішн', 'зовнішн', 'пам’ята', 'памята', 'запам', 'заверш', 'рюкзак'] },
      { label: 'Доступ до лексичного оточення (змінні живуть у пам’яті, поки жива функція)', keywords: ['оточен', 'лексич', 'жив', 'пам’ят', 'памят', 'доступ'] },
      { label: 'Практична користь: приватний стан (лічильники), фабрики функцій, кеш/мемоізація', keywords: ['приватн', 'лічильник', 'кеш', 'мемоізац', 'фабрик', 'стан'] }
    ],
    jargonFlags: ['лексична прив’язка фрейму активації'],
    modelAnswer:
      'Замикання — це ніби невидимий рюкзак функції. Коли одна функція створює й повертає іншу внутрішню функцію, та внутрішня функція запам’ятовує змінні зовнішньої функції (її лексичне оточення) навіть після того, як зовнішня вже завершила роботу. На практиці це дозволяє створювати приватний стан, лічильники, фабрики й кеші для мемоізації, до яких не можна влізти напряму ззовні.'
  },
  {
    id: 'jf4',
    title: 'Як визначається `this` і чим відрізняється стрілкова функція `=>`',
    level: 'Середній',
    prompt: 'Поясніть, на що вказує `this` у звичайної функції, навіщо `bind`, і чому стрілкові функції так зручні в колбеках.',
    concepts: [
      { label: 'У звичайної function this визначається в момент виклику (об’єкт зліва від крапки)', keywords: ['виклик', 'крапк', 'зліва', 'об’єкт', 'обєкт', 'звичай'] },
      { label: 'call/apply викликають одразу з потрібним this, bind повертає нову прив’язану функцію', keywords: ['bind', 'call', 'apply', 'прив’яз', 'привяз', 'нов'] },
      { label: 'Стрілкова функція (=>) не має свого this — бере його ззовні (ідеально для колбеків)', keywords: ['стрілк', '=>', 'не має', 'власн', 'ззовні', 'колбек', 'зовнішн'] }
    ],
    jargonFlags: ['динамічний контекст зв’язування інвокації'],
    modelAnswer:
      'У звичайної функції this — це не те, де вона написана, а те, ХТО її викликав (об’єкт зліва від крапки). Якщо контекст губиться, можна передати його одразу через call/apply або назавжди зафіксувати новою функцією через bind. А стрілкова функція => взагалі не має власного this — вона просто бере його ззовні, тому ідеально працює в колбеках і таймерах без втрати контексту.'
  },
  {
    id: 'jf5',
    title: 'Чому `map`, `filter`, `toSorted` кращі за прямі мутації масиву',
    level: 'Середній',
    prompt: 'Поясніть, що таке імутабельність у роботі з масивами, чим `.toSorted()` кращий за `.sort()`, і навіщо `reduce`.',
    concepts: [
      { label: 'Імутабельні методи повертають новий масив, не псуючи вихідні дані', keywords: ['новий масив', 'не зміню', 'не псу', 'імутабельн', 'оригінал', 'копі'] },
      { label: '.sort() мутує масив і сортує як рядки; .toSorted((a,b) => a-b) безпечний', keywords: ['sort', 'tosorted', 'муту', 'рядк', 'компаратор'] },
      { label: 'reduce згортає масив в одне підсумкове значення (сума, об’єкт, групування)', keywords: ['reduce', 'згорта', 'сум', 'підсум', 'агрег', 'об’єкт', 'обєкт'] }
    ],
    jargonFlags: ['функціональний гомоморфізм персистентних колекцій'],
    modelAnswer:
      'Імутабельні методи (filter, map, toSorted) створюють новий масив і не псують оригінал — це рятує від несподіваних багів у великих додатках і React. Класичний .sort() небезпечний подвійно: він мутує вихідний масив і без компаратора сортує числа як рядки, тому сучасний .toSorted((a, b) => a - b) набагато кращий. А reduce зручний, коли треба згорнути весь масив в один підсумок — суму кошика чи згрупований об’єкт.'
  },
  {
    id: 'jf6',
    title: 'Коли використовувати `Map` і `Set` замість звичайного `{}` і `[]`',
    level: 'Середній',
    prompt: 'Поясніть просто, які задачі миттєво вирішують Set та Map і в чому їхня перевага над масивом і звичайним об’єктом.',
    concepts: [
      { label: 'Set автоматично прибирає дублікати й перевіряє наявність .has() за O(1)', keywords: ['set', 'дублікат', 'унікальн', 'has', 'швидк', 'o(1)'] },
      { label: 'Map приймає ключі будь-якого типу (навіть об’єкти) і має .size', keywords: ['map', 'ключ', 'будь-як', 'size', 'об’єкт', 'обєкт'] },
      { label: 'У Map немає колізій із прототипом і швидші часті додавання/видалення', keywords: ['прототип', 'колізі', 'видален', 'додаван', 'кеш'] }
    ],
    jargonFlags: ['хеш-таблична колекція константної асимптотики'],
    modelAnswer:
      'Set — це колекція суто унікальних значень: через нього миттєво прибирають дублікати з масиву, а перевірка set.has(x) працює блискавично за O(1) замість перебору всього масиву. Map — це покращений словник ключ-значення: ключем може бути будь-який тип (навіть об’єкт), є зручний map.size, немає конфліктів із методами прототипа, і він швидший для кешів із частим додаванням та видаленням.'
  },
  {
    id: 'jf7',
    title: 'Як працюють Прототипи (`[[Prototype]]`) і класи в JavaScript',
    level: 'Середній',
    prompt: 'Поясніть, що відбувається, коли ми викликаємо метод, якого немає безпосередньо на об’єкті, і як тут влаштовані `class` і `#private`.',
    concepts: [
      { label: 'Пошук іде вгору по ланцюгу [[Prototype]] до Object.prototype і завершується null', keywords: ['ланцюг', 'прототип', 'вгору', 'object.prototype', 'null', 'шука'] },
      { label: 'class — зручний синтаксис поверх прототипів; методи спільні й економлять пам’ять', keywords: ['class', 'клас', 'синтаксис', 'пам’ят', 'памят', 'спільн', 'економ'] },
      { label: '#private поля реально захищені від доступу ззовні класу', keywords: ['#', 'приватн', 'private', 'ззовні', 'захищ', 'інкапсул'] }
    ],
    jargonFlags: ['делегаційна ієрархія прототипного зв’язування'],
    modelAnswer:
      'Коли ви викликаєте метод на об’єкті, а його там немає, JavaScript іде вгору по ланцюгу прототипів ([[Prototype]]) і шукає його у предків аж до Object.prototype, після якого стоїть null. Сучасний class — це зручний синтаксис поверх тих самих прототипів: усі екземпляри ділять спільні методи з прототипа, що економить пам’ять. А поля з решіткою (#balance) дають справжню приватність — ззовні до них не доступитись.'
  },
  {
    id: 'jf8',
    title: 'Як працює Event Loop: Call Stack, Microtasks і Macrotasks',
    level: 'Просунутий',
    prompt: 'Поясніть на простому образі, чому `Promise.resolve().then(...)` завжди виконується раніше за `setTimeout(..., 0)`.',
    concepts: [
      { label: 'Спершу повністю виконується синхронний код у Call Stack', keywords: ['call stack', 'стек', 'синхронн', 'спершу', 'перш'] },
      { label: 'Далі Event Loop вичерпує ВСЮ VIP-чергу Microtasks (Promise.then / await)', keywords: ['microtask', 'мікрозадач', 'vip', 'promise', 'await', 'всю', 'ус'] },
      { label: 'І лише потім бере одну Macrotask (setTimeout / події) і рендер', keywords: ['macrotask', 'макрозадач', 'settimeout', 'таймер', 'потім', 'після'] }
    ],
    jargonFlags: ['кооперативне планування черг подійного циклу'],
    modelAnswer:
      'У JavaScript працює один головний виконавець — Call Stack, тому синхронний код завжди добігає до кінця першим. Щойно стек звільняється, Event Loop насамперед очищує ВСЮ пріоритетну VIP-чергу Microtasks (куди потрапляють Promise.then та продовження після await). І тільки коли мікрозадач не залишилось, він бере першу задачу зі звичайної черги Macrotasks, як-от setTimeout — тому Promise завжди випереджає setTimeout(fn, 0).'
  },
  {
    id: 'jf9',
    title: 'Коли використовувати `Promise.all`, а коли `Promise.allSettled` (і навіщо паралельність)',
    level: 'Просунутий',
    prompt: 'Поясніть, чому два `await` поспіль гальмують інтерфейс, і як вибрати між `Promise.all` та `Promise.allSettled`.',
    concepts: [
      { label: 'Незалежні await поспіль створюють водоспад (часи додаються); Promise.all запускає паралельно', keywords: ['паралельн', 'послідовн', 'водоспад', 'швидш', 'разом', 'одночасн'] },
      { label: 'Promise.all падає одразу (fail-fast), якщо відхилився хоча б один проміс', keywords: ['promise.all', 'пада', 'помил', 'один', 'відхил', 'fail'] },
      { label: 'Promise.allSettled чекає всі проміси й повертає статус кожного (fulfilled або rejected)', keywords: ['allsettled', 'чека', 'всі', 'усі', 'статус', 'fulfilled', 'rejected'] }
    ],
    jargonFlags: ['комбінаторна агрегація асинхронних ф’ючерсів'],
    modelAnswer:
      'Якщо два запити не залежать один від одного, писати два await поспіль — помилка: вони чекатимуть по черзі (водоспад), подвоюючи час завантаження. Promise.all запускає їх паралельно, але якщо хоча б один запит впаде з помилкою, впаде весь результат. Якщо ж вам потрібно показати всі успішні картки, навіть коли один сервіс недоступний, беріть Promise.allSettled — він дочекається всіх і поверне статус (fulfilled або rejected) для кожного.'
  },
  {
    id: 'jf10',
    title: 'Як працює Делегування подій (Event Delegation) у DOM',
    level: 'Середній',
    prompt: 'У списку 300 кнопок «Видалити», і нові рядки постійно додаються. Поясніть, як обробити їх одним слухачем.',
    concepts: [
      { label: 'Події кліку спливають (Bubbling) угору від цілі до батьківських елементів', keywords: ['сплива', 'bubbling', 'вгору', 'батьк', 'контейнер'] },
      { label: 'Вішаємо ОДИН addEventListener на спільний контейнер і знаходимо кнопку через e.target.closest()', keywords: ['один', 'closest', 'e.target', 'слухач', 'обробник'] },
      { label: 'Економить пам’ять і автоматично працює для динамічно доданих елементів', keywords: ['пам’ят', 'памят', 'динаміч', 'нових', 'додан', 'економ'] }
    ],
    jargonFlags: ['фазова пропагація диспатчера подій DOM'],
    modelAnswer:
      'Коли ви клікаєте по кнопці всередині списку, подія кліку спливає вгору (Bubbling) через усіх батьків. Тому замість 300 окремих обробників ми ставимо один addEventListener на спільний батьківський контейнер <ul> і перевіряємо клік через e.target.closest("button"). Це економить пам’ять і автоматично працює навіть для нових кнопок, доданих динамічно пізніше.'
  },
  {
    id: 'jf11',
    title: 'Головна пастка `fetch()` (HTTP 404/500) та навіщо `AbortController`',
    level: 'Просунутий',
    prompt: 'Поясніть, чому `try { await fetch(url); } catch` НЕ ловить статус 404, і яку проблему вирішує `AbortController`.',
    concepts: [
      { label: 'fetch відхиляє Promise лише при збої мережі, а на 404/500 повертає Response із res.ok === false', keywords: ['мереж', '404', '500', 'res.ok', 'false', 'не кида', 'не пада'] },
      { label: 'Потрібно вручну перевіряти if (!res.ok) throw new Error(...)', keywords: ['if (!res.ok)', 'res.ok', 'перевір', 'throw', 'error', 'помил'] },
      { label: 'AbortController скасовує застарілі запити (захист від race condition і зайвого трафіку)', keywords: ['abortcontroller', 'abort', 'скасов', 'застаріл', 'signal', 'race'] }
    ],
    jargonFlags: ['асинхронна десинхронізація HTTP-потоків'],
    modelAnswer:
      'Головна пастка fetch() — він кидає помилку лише при обриві мережі, а відповідь сервера 404 чи 500 вважає «отриманою», просто ставлячи res.ok у false! Тому після fetch завжди треба вручну перевіряти if (!res.ok) throw new Error(...). А AbortController із signal дозволяє миттєво скасовувати старі запити (наприклад, при швидкому наборі в пошуку), щоб застаріла відповідь не перетерла свіжу.'
  },
  {
    id: 'jf12',
    title: 'Різниця між `debounce` і `throttle` на реальних прикладах UI',
    level: 'Просунутий',
    prompt: 'Поясніть просто, коли в інтерфейсі потрібен `debounce`, а коли `throttle`, і як працює таймер усередині.',
    concepts: [
      { label: 'debounce скидає таймер при кожній події і запускає функцію лише після паузи (пошук, валідація)', keywords: ['debounce', 'пауз', 'скида', 'пошук', 'зупин', 'перестан'] },
      { label: 'throttle гарантує запуск не частіше ніж раз на N мс під час активної дії (scroll, resize)', keywords: ['throttle', 'частіш', 'раз на', 'scroll', 'скрол', 'resize', 'інтервал'] },
      { label: 'Обидва реалізуються через замикання (зберігають timerId/час) і захищають від зайвих навантажень', keywords: ['замикан', 'таймер', 'навантаж', 'оптиміз', 'запит'] }
    ],
    jargonFlags: ['темпоральне дроселювання частоти колбеків'],
    modelAnswer:
      'Debounce щоразу скидає таймер і викликає функцію лише тоді, коли користувач зробив паузу (наприклад, додрукував запит у пошук — щоб не слати запит на кожну літеру). Throttle діє інакше: поки дія триває (наприклад, скрол чи ресайз вікна), він запускає функцію рівномірно — не частіше ніж раз на N мілісекунд. Обидва прийоми тримають стан таймера в замиканні й бережуть продуктивність.'
  }
];
