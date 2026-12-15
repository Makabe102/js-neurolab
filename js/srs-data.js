/**
 * JS NeuroLab — 36 Атомарних SRS-карток (SM-2) + 30 Змішаних завдань (Interleaving)
 */
window.SRS_CARDS = [
  // Фаза 1: Основи і пам’ять (6)
  {
    id: 'j1',
    topic: 'Основи',
    front: 'Чим оператор ?? (Nullish Coalescing) відрізняється від ||?',
    back: '?? підставляє праве значення ТІЛЬКИ якщо ліве — null або undefined (зберігає 0, "", false). А || замінює ВСІ falsy-значення.'
  },
  {
    id: 'j2',
    topic: 'Основи',
    front: 'Що таке TDZ (Temporal Dead Zone) для let і const?',
    back: 'Проміжок від початку блоку до рядка оголошення let/const: звернення до змінної в цій зоні викидає ReferenceError замість повернення undefined.'
  },
  {
    id: 'j3',
    topic: 'Основи',
    front: 'Що поверне typeof null у JavaScript, і як правильно перевіряти на null?',
    back: 'typeof null повертає "object" (історичний баг). Перевіряйте строго: value === null.'
  },
  {
    id: 'j4',
    topic: 'Пам’ять',
    front: 'Чи забороняє const змінювати властивості всередині об’єкта або додавати елементи в масив?',
    back: 'Ні! const забороняє переприсвоювати саме посилання змінної, але об’єкт у Heap лишається мутабельним (для заморозки існує Object.freeze).'
  },
  {
    id: 'j5',
    topic: 'Пам’ять',
    front: 'Чим structuredClone(obj) кращий за { ...obj } та JSON.parse(JSON.stringify(obj))?',
    back: 'structuredClone() робить справжню глибоку копію (включно з вкладеними об’єктами, Date, Map, Set, циклічними посиланнями), на відміну від поверхневого spread і втрати типів у JSON.'
  },
  {
    id: 'j6',
    topic: 'Пам’ять',
    front: 'Чому NaN === NaN повертає false, і як правильно перевіряти число на NaN?',
    back: 'За стандартом IEEE 754 NaN не дорівнює навіть сам собі. Перевіряйте через Number.isNaN(x) або Object.is(x, NaN).'
  },

  // Фаза 2: Функції, Scope, Замикання і this (6)
  {
    id: 'j7',
    topic: 'Замикання',
    front: 'Що таке Замикання (Closure) в одному реченні?',
    back: 'Функція разом із лексичним оточенням, у якому вона створена — завдяки чому вона зберігає доступ до зовнішніх змінних навіть після завершення зовнішньої функції.'
  },
  {
    id: 'j8',
    topic: 'Замикання',
    front: 'Чому в циклі for із setTimeout використання let дає 0, 1, 2, а var — 3, 3, 3?',
    back: 'let має блокову область і створює нову прив’язку змінної на кожній ітерації, тоді як var один на весь цикл.'
  },
  {
    id: 'j9',
    topic: 'Замикання',
    front: 'Назвіть 3 практичні застосування замикань у реальних проєктах.',
    back: '1) Приватний стан/фабрики (createCounter); 2) Кешування/мемоізація (memoize); 3) debounce/throttle і хуки в React.'
  },
  {
    id: 'j10',
    topic: 'Контекст this',
    front: 'Як визначається this у звичайної function (у strict mode) при простому виклику fn() без об’єкта?',
    back: 'У strict mode (і в ES-модулях) this дорівнює undefined (без strict mode — глобальному window).'
  },
  {
    id: 'j11',
    topic: 'Контекст this',
    front: 'Чим стрілкова функція () => {} відрізняється від function() щодо this і arguments?',
    back: 'Стрілка не має власного this (бере лексично ззовні), не має власного arguments, не може викликатися з new і ігнорує call/apply/bind.'
  },
  {
    id: 'j12',
    topic: 'Контекст this',
    front: 'У чому головна різниця між fn.call(), fn.apply() та fn.bind()?',
    back: 'call(ctx, a, b) і apply(ctx, [a, b]) викликають функцію миттєво, а bind(ctx) повертає нову функцію з назавжди зафіксованим this.'
  },

  // Фаза 3: Масиви, Об’єкти, Map/Set (6)
  {
    id: 'j13',
    topic: 'Масиви',
    front: 'Яка головна пастка методу arr.sort() без аргументів для масиву чисел [10, 2, 1]?',
    back: 'Він мутує масив і сортує числа як рядки за Unicode → [1, 10, 2]. Для чисел пишіть arr.toSorted((a, b) => a - b).'
  },
  {
    id: 'j14',
    topic: 'ES2023+ Масиви',
    front: 'Назвіть 3 сучасні імутабельні аналоги мутуючих методів sort(), reverse() і splice().',
    back: 'toSorted(), toReversed() та toSpliced() (плюс arr.with(index, val) для імутабельної заміни за індексом).'
  },
  {
    id: 'j15',
    topic: 'Масиви',
    front: 'Чим .find() відрізняється від .filter(), і чим .some() від .every()?',
    back: 'find повертає перший відповідний елемент (або undefined), filter — новий масив усіх збігів. some → true, якщо підходить хоча б один; every → якщо підходять усі.'
  },
  {
    id: 'j16',
    topic: 'Колекції',
    front: 'Як у 1 рядок прибрати дублікати з масиву примітивів arr?',
    back: 'const unique = [...new Set(arr)];'
  },
  {
    id: 'j17',
    topic: 'Колекції',
    front: 'Чим WeakMap відрізняється від звичайного Map?',
    back: 'Ключами WeakMap можуть бути ТІЛЬКИ об’єкти, і посилання слабкі — коли об’єкт-ключ більше ніде не потрібен, Garbage Collector автоматично звільняє пам’ять.'
  },
  {
    id: 'j18',
    topic: 'ES2024+',
    front: 'Що робить метод Object.groupBy(items, (item) => item.category)?',
    back: 'Повертає об’єкт, де ключами є категорії, а значеннями — масиви відповідних елементів (вбудована заміна громіздкого reduce).'
  },

  // Фаза 4: Прототипи, Класи, Помилки, Модулі (6)
  {
    id: 'j19',
    topic: 'Прототипи',
    front: 'Де фізично зберігаються методи, оголошені всередині class User { login() {} }?',
    back: 'На об’єкті User.prototype — усі екземпляри new User() ділять одну копію методу через прототипний ланцюг.'
  },
  {
    id: 'j20',
    topic: 'Класи',
    front: 'Як оголосити по-справжньому приватне поле класу, недоступне ззовні?',
    back: 'Через префікс решітки #: class Account { #balance = 0; } — спроба прочитати acc.#balance ззовні кидає SyntaxError.'
  },
  {
    id: 'j21',
    topic: 'Класи',
    front: 'Чим static-метод класу відрізняється від звичайного методу екземпляра?',
    back: 'static належить самому класу (User.fromJson()), а не екземплярам (new User().fromJson() не існує).'
  },
  {
    id: 'j22',
    topic: 'Помилки',
    front: 'Коли виконується блок finally у конструкції try / catch / finally?',
    back: 'ЗАВЖДИ — незалежно від того, чи була помилка в try, чи навіть якщо в try/catch виконався return!'
  },
  {
    id: 'j23',
    topic: 'Модулі',
    front: 'Чим іменований експорт (export function f) відрізняється від export default?',
    back: 'Іменованих експортів може бути багато й вони імпортуються в { f } за точною назвою (краще для автодоповнення і tree-shaking). export default — лише один на файл.'
  },
  {
    id: 'j24',
    topic: 'Модулі',
    front: 'Чи вмикається "use strict" автоматично всередині ES Modules та всередині тіла class?',
    back: 'Так! І ES-модулі (type="module"), і будь-який class у JS завжди працюють у суворому режимі автоматично.'
  },

  // Фаза 5: Event Loop, Promise, async/await (6)
  {
    id: 'j25',
    topic: 'Event Loop',
    front: 'Що виконується раніше після звільнення Call Stack: Microtask (Promise.then) чи Macrotask (setTimeout 0)?',
    back: 'ЗАВЖДИ спочатку виконується ВСЯ черга Microtasks (Promise.then, await, queueMicrotask), і тільки потім — один Macrotask (setTimeout).'
  },
  {
    id: 'j26',
    topic: 'Асинхронність',
    front: 'Що ЗАВЖДИ повертає будь-яка функція, оголошена з ключовим словом async?',
    back: 'Promise! Навіть якщо всередині написано `return 42;`, вона поверне `Promise.resolve(42)`.'
  },
  {
    id: 'j27',
    topic: 'Асинхронність',
    front: 'Які 3 стани має Promise, і чи може він змінити стан вдруге?',
    back: 'pending → fulfilled або rejected. Після переходу з pending стан фіксується назавжди (settled) і змінитися вже не може.'
  },
  {
    id: 'j28',
    topic: 'Асинхронність',
    front: 'У чому різниця між Promise.all() та Promise.allSettled()?',
    back: 'Promise.all падає миттєво, щойно відхилиться хоча б 1 проміс; Promise.allSettled чекає всі і повертає масив { status: "fulfilled"|"rejected", value|reason }.'
  },
  {
    id: 'j29',
    topic: 'Асинхронність',
    front: 'Чим Promise.race() відрізняється від Promise.any()?',
    back: 'race повертає перший завершений проміс (навіть якщо він rejected — зручно для таймаутів); any повертає перший УСПІШНИЙ (ігнорує помилки, поки є шанс на успіх).'
  },
  {
    id: 'j30',
    topic: 'Асинхронність',
    front: 'Чому `items.forEach(async (x) => await send(x))` не чекає завершення запитів?',
    back: 'forEach ігнорує повернуті проміси. Для паралельного очікування використовуйте `await Promise.all(items.map(send))`, для послідовного — `for (const x of items) await send(x)`.'
  },

  // Фаза 6: DOM, Події, Мережа (6)
  {
    id: 'j31',
    topic: 'DOM і Події',
    front: 'У чому різниця між e.target та e.currentTarget в обробнику події?',
    back: 'e.target — найглибший елемент, по якому реально клікнули; e.currentTarget — елемент, на якому висить addEventListener.'
  },
  {
    id: 'j32',
    topic: 'DOM і Події',
    front: 'Чому для тексту від користувача треба використовувати textContent, а не innerHTML?',
    back: 'innerHTML парсить HTML і дозволяє впровадити шкідливий код (XSS). textContent вставляє безпечний чистий текст і працює швидше.'
  },
  {
    id: 'j33',
    topic: 'DOM і Події',
    front: 'Як працює Делегування подій (Event Delegation)?',
    back: 'Замість десятків слухачів ставимо один addEventListener на спільного батька і знаходимо потрібний елемент через `e.target.closest(selector)` завдяки спливанню (Bubbling).'
  },
  {
    id: 'j34',
    topic: 'Мережа (fetch)',
    front: 'Чому після `const res = await fetch(url)` потрібно перевіряти `if (!res.ok)`?',
    back: 'fetch() НЕ кидає виняток при HTTP 404 або 500 — він відхиляється лише при мережевій помилці! Статуси 4xx/5xx треба перевіряти через res.ok.'
  },
  {
    id: 'j35',
    topic: 'Мережа (fetch)',
    front: 'Як скасувати запущений fetch-запит (наприклад, при новому вводі в пошуку)?',
    back: 'Створити `const ctrl = new AbortController()`, передати `fetch(url, { signal: ctrl.signal })` і викликати `ctrl.abort()` (або `AbortSignal.timeout(5000)` для таймауту).'
  },
  {
    id: 'j36',
    topic: 'Продуктивність',
    front: 'Коли використовувати debounce, а коли throttle?',
    back: 'debounce — коли дія має спрацювати ОДИН раз після паузи (пошук, автозбереження); throttle — не частіше ніж раз на N мс під час безперервної дії (scroll, resize).'
  }
];

window.INTERLEAVE_DRILLS = [
  {
    id: 'jd1',
    type: 'async-modern',
    typeLabel: 'Async & ES2024+',
    topic: 'Event Loop',
    question: 'У якому порядку з’являться літери в консолі?',
    code: `console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');`,
    options: ['A, B, C, D', 'A, D, C, B', 'A, C, D, B', 'A, D, B, C'],
    correct: 1,
    explanation:
      'Спочатку виконується синхронний Call Stack (A, D), потім VIP-черга Microtasks (Promise → C), і лише в кінці Macrotask (setTimeout → B).'
  },
  {
    id: 'jd2',
    type: 'find-bug',
    typeLabel: 'Знайди JS-баг',
    topic: 'Оператори',
    question: 'Користувач передав знижку `discount = 0`, але функція все одно застосовує 10%. У чому баг?',
    code: `function applyDiscount(discount) {
  const pct = discount || 10;
  return pct;
}`,
    options: [
      'Не можна використовувати const усередині функції',
      'Оператор || вважає 0 falsy і підміняє його на 10 — потрібно замінити на ?? (Nullish Coalescing)!',
      'Потрібно написати discount | 10',
      'Параметр треба назвати _discount'
    ],
    correct: 1,
    explanation:
      'Оператор ?? реагує лише на null і undefined, тому `0 ?? 10` поверне коректний 0.'
  },
  {
    id: 'jd3',
    type: 'predict',
    typeLabel: 'Що виведе?',
    topic: 'Замикання',
    question: 'Що виведе цей цикл у консоль?',
    code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
    options: ['0, 1, 2', '3, 3, 3', '0, 0, 0', 'undefined, undefined, undefined'],
    correct: 1,
    explanation:
      'var створює одну спільну змінну на весь цикл. Коли setTimeout запуститься після завершення циклу, i вже дорівнює 3. Заміна var на let вирішує баг (0, 1, 2)!'
  },
  {
    id: 'jd4',
    type: 'async-modern',
    typeLabel: 'Async & ES2024+',
    topic: 'fetch()',
    question: 'Сервер повернув 404 Not Found. Що виведеться в консоль?',
    code: `try {
  const res = await fetch('/api/missing');
  console.log('TRY:', res.ok, res.status);
} catch (err) {
  console.log('CATCH:', err.message);
}`,
    options: [
      'CATCH: 404 Not Found',
      'TRY: false 404 (fetch НЕ кидає помилку на HTTP 404/500!)',
      'TRY: true 404',
      'Нічого не виведеться'
    ],
    correct: 1,
    explanation:
      'fetch() відхиляє проміс лише при мережевому збої. Для 404/500 завжди перевіряйте `if (!res.ok) throw new Error(res.status)`.'
  },
  {
    id: 'jd5',
    type: 'predict',
    typeLabel: 'Що виведе?',
    topic: 'Масиви',
    question: 'Що буде в змінній `nums` після виконання цього рядка?',
    code: `const nums = [10, 2, 30, 1];
nums.sort();
console.log(nums);`,
    options: [
      '[1, 2, 10, 30]',
      '[1, 10, 2, 30] — без компаратора sort() сортує як рядки і мутує масив!',
      '[30, 10, 2, 1]',
      'TypeError'
    ],
    correct: 1,
    explanation:
      'За замовчуванням sort() перетворює числа на рядки ("10" < "2"). Використовуйте `nums.toSorted((a, b) => a - b)`.'
  },
  {
    id: 'jd6',
    type: 'choose-api',
    typeLabel: 'Обери метод',
    topic: 'Пам’ять (Глибока копія)',
    question: 'У вас є об’єкт `state` із вкладеними масивами й об’єктами `Date`. Як нативно створити повністю незалежну глибоку копію?',
    code: '',
    options: [
      'Object.assign({}, state)',
      'structuredClone(state)',
      '{ ...state }',
      'state.slice()'
    ],
    correct: 1,
    explanation:
      'Spread і Object.assign роблять лише поверхневу копію (вкладені об’єкти лишаються спільними), а structuredClone() копіює глибоко зі збереженням Date, Map і Set.'
  },
  {
    id: 'jd7',
    type: 'find-bug',
    typeLabel: 'Знайди JS-баг',
    topic: 'Контекст this',
    question: 'Чому `user.greet()` повертає `"Привіт, undefined"`?',
    code: `const user = {
  name: 'Олена',
  greet: () => \`Привіт, \${this.name}\`
};
console.log(user.greet());`,
    options: [
      'Шаблонні рядки не працюють у стрілкових функціях',
      'Стрілкова функція як метод об’єкта не має власного this і бере його із зовнішнього скоупу, а не з user!',
      'Поле name має бути приватним #name',
      'Потрібно додати return перед рядком'
    ],
    correct: 1,
    explanation:
      'Методи об’єкта оголошуйте звичайним синтаксисом: `greet() { return \`Привіт, \${this.name}\`; }`.'
  },
  {
    id: 'jd8',
    type: 'async-modern',
    typeLabel: 'Async & ES2024+',
    topic: 'Promise комбінатори',
    question: 'Ви завантажуєте 3 незалежні віджети (погода, курс валют, новини). Якщо один сервіс впав, решту 2 треба показати. Що обрати?',
    code: '',
    options: [
      'Promise.all([w(), r(), n()])',
      'Promise.allSettled([w(), r(), n()])',
      'Promise.race([w(), r(), n()])',
      'Три послідовні await'
    ],
    correct: 1,
    explanation:
      'Promise.all впаде цілком при збої одного віджета, а Promise.allSettled поверне статуси кожного з 3 запитів, дозволивши показати всі успішні.'
  },
  {
    id: 'jd9',
    type: 'predict',
    typeLabel: 'Що виведе?',
    topic: 'Пам’ять (Посилання)',
    question: 'Що виведе `console.log(a.tags.length)`?',
    code: `const a = { tags: ['js'] };
const b = { ...a };
b.tags.push('react');
console.log(a.tags.length);`,
    options: ['1', '2 — бо spread робить поверхневу копію і масив tags лишився спільним!', '0', 'TypeError'],
    correct: 1,
    explanation:
      '`{ ...a }` скопіював лише верхній рівень; `a.tags` та `b.tags` вказують на той самий масив! Щоб не мутувати `a`, треба `b = { ...a, tags: [...a.tags, "react"] }` або `structuredClone(a)`.'
  },
  {
    id: 'jd10',
    type: 'async-modern',
    typeLabel: 'Async & ES2024+',
    topic: 'async/await + Event Loop',
    question: 'У якому порядку виведуться числа?',
    code: `async function demo() {
  console.log(1);
  await Promise.resolve();
  console.log(2);
}
demo();
console.log(3);`,
    options: ['1, 2, 3', '1, 3, 2 — код до await синхронний, а все після await потрапляє в Microtask!', '3, 1, 2', '2, 1, 3'],
    correct: 1,
    explanation:
      'Тіло async-функції до першого `await` виконується синхронно (1), потім виконання призупиняється, виконується `3`, а продовження після `await` (2) запускається як Microtask.'
  },
  {
    id: 'jd11',
    type: 'choose-api',
    typeLabel: 'Обери метод',
    topic: 'ES2023+ Масиви',
    question: 'Потрібно замінити елемент масиву `arr` за індексом `2` на `"JS"` БЕЗ мутації вихідного масиву. Який метод ES2023 робить це в один виклик?',
    code: '',
    options: [
      'arr.splice(2, 1, "JS")',
      'arr.with(2, "JS")',
      'arr.set(2, "JS")',
      'arr.replace(2, "JS")'
    ],
    correct: 1,
    explanation:
      'Метод `arr.with(index, value)` (ES2023) повертає новий масив із заміненим елементом, залишаючи оригінал незмінним.'
  },
  {
    id: 'jd12',
    type: 'find-bug',
    typeLabel: 'Знайди JS-баг',
    topic: 'Асинхронні цикли',
    question: 'Чому `"Готово!"` виводиться РАНІШЕ, ніж завершаться всі `saveItem`?',
    code: `async function saveAll(items) {
  items.forEach(async (item) => {
    await saveItem(item);
  });
  console.log('Готово!');
}`,
    options: [
      'await не працює всередині стрілкових функцій',
      'forEach не чекає проміси, повернуті колбеком! Потрібен `await Promise.all(items.map(saveItem))` або `for...of`',
      'Потрібно додати await перед items.forEach',
      'console.log завжди має вищий пріоритет'
    ],
    correct: 1,
    explanation:
      'Метод масиву `forEach` просто запускає колбеки і повертає `undefined`. Для очікування промісів використовуйте `Promise.all(items.map(...))` або цикл `for (const item of items)`.'
  },
  {
    id: 'jd13',
    type: 'predict',
    typeLabel: 'Що виведе?',
    topic: 'Типи та TDZ',
    question: 'Що станеться при виконанні цього коду?',
    code: `console.log(score);
let score = 100;`,
    options: [
      'Виведе undefined',
      'ReferenceError: Cannot access "score" before initialization (TDZ)',
      'Виведе 100',
      'Виведе null'
    ],
    correct: 1,
    explanation:
      'Змінні let/const перебувають у Temporal Dead Zone до рядка оголошення, тому ранній доступ кидає ReferenceError.'
  },
  {
    id: 'jd14',
    type: 'async-modern',
    typeLabel: 'Async & ES2024+',
    topic: 'Object.groupBy()',
    question: 'Який результат поверне `Object.groupBy([{ t: "a" }, { t: "b" }, { t: "a" }], x => x.t)`?',
    code: '',
    options: [
      'Масив [["a", "a"], ["b"]]',
      'Об’єкт { a: [{ t: "a" }, { t: "a" }], b: [{ t: "b" }] }',
      'Map із ключами "a" і "b"',
      'Кількість унікальних груп: 2'
    ],
    correct: 1,
    explanation:
      'Object.groupBy() (ES2024) групує елементи в об’єкт із ключами, повернутими колбеком, і масивами відповідних елементів.'
  },
  {
    id: 'jd15',
    type: 'find-bug',
    typeLabel: 'Знайди JS-баг',
    topic: 'DOM і Делегування',
    question: 'Кнопка має іконку `<button data-id="7"><svg>...</svg></button>`. При кліку прямо по іконці цей обробник НЕ спрацьовує. Як виправити?',
    code: `list.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    remove(e.target.dataset.id);
  }
});`,
    options: [
      'Замінити click на mousedown',
      'Використати `const btn = e.target.closest("button"); if (btn) remove(btn.dataset.id);`',
      'Додати e.stopPropagation()',
      'Перевіряти e.currentTarget.dataset.id'
    ],
    correct: 1,
    explanation:
      'При кліку на внутрішній `<svg>` значення `e.target` — це `<svg>`, а не `<button>`. Метод `.closest("button")` надійно піднімається до кнопки.'
  },
  {
    id: 'jd16',
    type: 'choose-api',
    typeLabel: 'Обери метод',
    topic: 'Класи та інкапсуляція',
    question: 'Як у сучасному JS-класі зробити поле `pin` абсолютно недоступним для читання або перезапису ззовні класу?',
    code: '',
    options: [
      'this._pin = 1234;',
      'Оголосити приватне поле `#pin = 1234;` у тілі класу',
      'private pin = 1234;',
      'const pin = 1234; у тілі класу'
    ],
    correct: 1,
    explanation:
      'Префікс `_` — лише домовленість, а `private` — синтаксис TypeScript. У чистому JavaScript справжню приватність на рівні рушія дає `#pin`.'
  },
  {
    id: 'jd17',
    type: 'async-modern',
    typeLabel: 'Async & ES2024+',
    topic: 'Помилки + Async',
    question: 'Чи перехопить блок `catch` помилку, викинуту всередині `setTimeout`?',
    code: `try {
  setTimeout(() => {
    throw new Error('Boom');
  }, 50);
} catch (err) {
  console.log('Спіймано:', err.message);
}`,
    options: [
      'Так, виведе «Спіймано: Boom» через 50 мс',
      'Ні! try/catch завершиться синхронно одразу, і помилка всередині setTimeout лишиться неперехопленою',
      'Так, але лише в strict mode',
      'setTimeout сам проковтне помилку'
    ],
    correct: 1,
    explanation:
      'try/catch ловить лише синхронні помилки (або відхилені `await`-проміси в `async`-функції), але не відкладені колбеки таймерів.'
  },
  {
    id: 'jd18',
    type: 'predict',
    typeLabel: 'Що виведе?',
    topic: 'Масиви (reduce)',
    question: 'Що поверне `[1, 2, 3].reduce((acc, x) => acc + x, 10)`?',
    code: '',
    options: ['6', '16 (початкове значення acc = 10 + 1 + 2 + 3)', '10', 'NaN'],
    correct: 1,
    explanation:
      'Другий аргумент reduce (`10`) задає початкове значення акумулятора `acc`: 10 + 1 + 2 + 3 = 16.'
  },
  {
    id: 'jd19',
    type: 'choose-api',
    typeLabel: 'Обери метод',
    topic: 'Колекції (Set / Map)',
    question: 'У масиві 50 000 дозволених ID. Потрібно тисячі разів перевіряти, чи є `userId` серед дозволених. Що працюватиме найшвидше?',
    code: '',
    options: [
      'allowedIds.includes(userId) на кожній перевірці (O(n))',
      'Один раз створити `const allowedSet = new Set(allowedIds)` і викликати `allowedSet.has(userId)` (O(1))',
      'allowedIds.filter(id => id === userId).length > 0',
      'allowedIds.indexOf(userId) !== -1'
    ],
    correct: 1,
    explanation:
      'Пошук у масиві (`includes`/`indexOf`) лінійний O(n), а `Set.prototype.has()` — миттєвий O(1)!'
  },
  {
    id: 'jd20',
    type: 'async-modern',
    typeLabel: 'Async & ES2024+',
    topic: 'AbortController',
    question: 'Як у сучасному JS додати автоматичний таймаут 3 секунди на `fetch()` в один рядок?',
    code: '',
    options: [
      'fetch(url, { timeout: 3000 })',
      'fetch(url, { signal: AbortSignal.timeout(3000) })',
      'fetch(url, { maxTime: 3000 })',
      'Promise.timeout(fetch(url), 3000)'
    ],
    correct: 1,
    explanation:
      'Сучасний статичний метод `AbortSignal.timeout(3000)` автоматично скасовує запит, якщо сервер не відповів за 3 секунди!'
  },
  {
    id: 'jd21',
    type: 'predict',
    typeLabel: 'Що виведе?',
    topic: 'Рівність і типи',
    question: 'Що поверне вираз `Boolean("0")` та `Boolean([])`?',
    code: '',
    options: [
      'false і false',
      'true і true (непорожній рядок і будь-який масив/об’єкт є truthy!)',
      'false і true',
      'true і false'
    ],
    correct: 1,
    explanation:
      'У JS є лише 8 falsy-значень: false, 0, -0, 0n, "", null, undefined, NaN. Непорожній рядок "0" та порожній масив [] завжди truthy!'
  },
  {
    id: 'jd22',
    type: 'find-bug',
    typeLabel: 'Знайди JS-баг',
    topic: 'Безпека DOM',
    question: 'Чому цей рядок небезпечний, коли `comment` приходить від користувача?',
    code: `card.innerHTML = \`<p>\${comment}</p>\`;`,
    options: [
      'innerHTML працює повільно лише в Safari',
      'Це XSS-вразливість: користувач може передати `<img src=x onerror=...>` і виконати свій скрипт! Використовуйте `textContent`',
      'Шаблонні рядки заборонені в innerHTML',
      'Потрібно додати trim()'
    ],
    correct: 1,
    explanation:
      'Завжди вставляйте недовірений текст через `el.textContent = comment` — браузер екранує будь-які HTML-теги автоматично.'
  },
  {
    id: 'jd23',
    type: 'choose-api',
    typeLabel: 'Обери метод',
    topic: 'Деструктуризація',
    question: 'Як у 1 рядок дістати `name` із `user`, перейменувати в `userName` і задати запасне значення `"Гість"`?',
    code: '',
    options: [
      'const { name as userName = "Гість" } = user;',
      'const { name: userName = "Гість" } = user;',
      'const { userName: name ?? "Гість" } = user;',
      'const [name: userName] = user;'
    ],
    correct: 1,
    explanation:
      'Синтаксис перейменування з дефолтом у JS: `{ ключ: новаЗмінна = значенняЗаЗамовчуванням }`.'
  },
  {
    id: 'jd24',
    type: 'async-modern',
    typeLabel: 'Async & ES2024+',
    topic: 'Promise.race vs any',
    question: 'Перший проміс впав через 10 мс (`reject`), а другий успішно виконався через 50 мс (`resolve("OK")`). Що поверне `Promise.any([p1, p2])`?',
    code: '',
    options: [
      'Відхилиться з помилкою першого проміса',
      'Виконається зі значенням "OK" — Promise.any ігнорує відхилення і чекає перший УСПІШНИЙ проміс!',
      'Поверне масив [Error, "OK"]',
      'Висітиме вічно'
    ],
    correct: 1,
    explanation:
      'Promise.any() завершується першим успіхом (і кидає AggregateError, лише якщо впали ВСІ проміси).'
  },
  {
    id: 'jd25',
    type: 'predict',
    typeLabel: 'Що виведе?',
    topic: 'try / finally',
    question: 'Що поверне функція `test()`?',
    code: `function test() {
  try {
    return 'try';
  } finally {
    console.log('cleanup');
  }
}`,
    options: [
      'Поверне "try" і НЕ виведе "cleanup"',
      'Виведе "cleanup" у консоль і поверне "try" — finally виконується завжди перед виходом!',
      'Поверне undefined',
      'Синтаксична помилка (немає catch)'
    ],
    correct: 1,
    explanation:
      'try...finally валідний навіть без catch, і блок finally гарантовано запускається перед поверненням значення.'
  },
  {
    id: 'jd26',
    type: 'find-bug',
    typeLabel: 'Знайди JS-баг',
    topic: 'localStorage',
    question: 'Чому після `localStorage.setItem("user", { name: "Аня" })` метод `getItem("user")` повертає `"[object Object]"`?',
    code: '',
    options: [
      'localStorage не працює в Chrome',
      'localStorage зберігає лише рядки й викликає .toString() — потрібно `JSON.stringify(...)` при записі та `JSON.parse(...)` при читанні',
      'Об’єкт занадто короткий',
      'Ключ має починатися з data_'
    ],
    correct: 1,
    explanation:
      'Веб-сховище приймає виключно рядки (DOMString), тому структури даних серіалізують через JSON.'
  },
  {
    id: 'jd27',
    type: 'choose-api',
    typeLabel: 'Обери метод',
    topic: 'UI Оптимізація',
    question: 'Користувач швидко друкує запит у пошуковому інпуті. Ви хочете відправити запит на сервер ОДИН раз — через 300 мс після того, як він зупинить друк. Який патерн потрібен?',
    code: '',
    options: ['throttle(fn, 300)', 'debounce(fn, 300)', 'memoize(fn)', 'setInterval(fn, 300)'],
    correct: 1,
    explanation:
      'debounce обнуляє таймер на кожній натиснутій клавіші й викликає пошук лише після 300 мс тиші.'
  },
  {
    id: 'jd28',
    type: 'predict',
    typeLabel: 'Що виведе?',
    topic: 'Контекст this',
    question: 'Що виведе цей код у суворому режимі (`"use strict"`)?',
    code: `const obj = {
  x: 42,
  getX() { return this.x; }
};
const fn = obj.getX;
console.log(fn());`,
    options: [
      '42',
      'TypeError: Cannot read properties of undefined (reading "x") — при відриві методу від об’єкта this губиться!',
      'undefined',
      '0'
    ],
    correct: 1,
    explanation:
      'Коли метод копіюють у змінну `const fn = obj.getX` і викликають як `fn()`, зліва від крапки нічого немає — у strict mode `this === undefined`. Виправляється через `obj.getX.bind(obj)`.'
  },
  {
    id: 'jd29',
    type: 'async-modern',
    typeLabel: 'Async & ES2024+',
    topic: 'Паралелізм',
    question: 'Запит `getA()` триває 200 мс, `getB()` — 250 мс (вони незалежні). Скільки триватиме `await Promise.all([getA(), getB()])`?',
    code: '',
    options: ['~450 мс', '~250 мс (максимум із двох паралельних запитів!)', '~200 мс', '0 мс'],
    correct: 1,
    explanation:
      'Обидва проміси стартують одночасно, тож загальний час дорівнює часу найдовшого (~250 мс), а не їхній сумі (450 мс).'
  },
  {
    id: 'jd30',
    type: 'choose-api',
    typeLabel: 'Обери метод',
    topic: 'Прототипи і Класи',
    question: 'У похідному класі `class Admin extends User` ми додали свій `constructor(name, role)`. Що ОБОВ’ЯЗКОВО треба викликати перед `this.role = role`?',
    code: '',
    options: [
      'User.call(this, name)',
      'super(name)',
      'this.init(name)',
      'Object.create(User)'
    ],
    correct: 1,
    explanation:
      'У конструкторі дочірнього класу `super(...)` ініціалізує `this` через батьківський клас — звернення до `this` до `super()` викликає ReferenceError.'
  }
];
