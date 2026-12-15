/**
 * JS NeuroLab — Локальний рушій виконання сучасного JavaScript (ES2024+):
 * 1) Ізольоване виконання sync & async коду з перехопленням console.log
 * 2) Жива консоль із демо-запуском та форматуванням об’єктів, Map, Set і помилок
 * 3) 12 прогресивних Blank-Page JS-лабораторій (від ?? і замикань до Promise.allSettled, memoize і fetch)
 */
(function () {
  /* ==================== 1. JS EXECUTION ENGINE ==================== */

  function formatValue(val) {
    if (val === undefined) return 'undefined';
    if (val === null) return 'null';
    if (typeof val === 'string') return JSON.stringify(val);
    if (typeof val === 'function') return `[Function ${val.name || 'anonymous'}]`;
    if (val instanceof Map) {
      return `Map(${val.size}) { ${[...val.entries()].map(([k, v]) => `${formatValue(k)} => ${formatValue(v)}`).join(', ')} }`;
    }
    if (val instanceof Set) {
      return `Set(${val.size}) { ${[...val].map(formatValue).join(', ')} }`;
    }
    if (typeof val === 'object') {
      try {
        return JSON.stringify(val, null, 2);
      } catch {
        return String(val);
      }
    }
    return String(val);
  }

  function compileUserExport(code, exportName) {
    const logs = [];
    const fakeConsole = {
      log: (...args) => logs.push({ kind: 'log', text: args.map((a) => (typeof a === 'string' ? a : formatValue(a))).join(' ') }),
      warn: (...args) => logs.push({ kind: 'log', text: '⚠ ' + args.map(formatValue).join(' ') }),
      error: (...args) => logs.push({ kind: 'err', text: '✕ ' + args.map(formatValue).join(' ') })
    };

    const wrapped = `"use strict";\n${code}\n; return typeof ${exportName} !== 'undefined' ? ${exportName} : null;`;
    try {
      const factory = new Function('console', wrapped);
      const target = factory(fakeConsole);
      if (target === null || target === undefined) {
        return { ok: false, target: null, logs, error: `Символ «${exportName}» не знайдено. Перевірте назву функції або класу.` };
      }
      return { ok: true, target, logs, error: null };
    } catch (err) {
      return { ok: false, target: null, logs, error: `${err.name}: ${err.message}` };
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  async function mountLivePreview(lab, code, container) {
    if (!container || !lab) return { ok: false, error: 'Немає контейнера' };
    const compiled = compileUserExport(code, lab.exportName);

    const rows = [];
    if (!compiled.ok) {
      rows.push(`<div class="js-con-row js-con-err"><span class="js-con-tag">Error</span>${escapeHtml(compiled.error)}</div>`);
      container.innerHTML = rows.join('');
      return { ok: false, error: compiled.error };
    }

    let demoOutput = null;
    let runtimeErr = null;
    try {
      demoOutput = await lab.demoRun(compiled.target);
    } catch (err) {
      runtimeErr = `${err.name}: ${err.message}`;
    }

    for (const entry of compiled.logs) {
      rows.push(
        `<div class="js-con-row ${entry.kind === 'err' ? 'js-con-err' : 'js-con-log'}"><span class="js-con-tag">console</span>${escapeHtml(entry.text)}</div>`
      );
    }

    if (runtimeErr) {
      rows.push(`<div class="js-con-row js-con-err"><span class="js-con-tag">Runtime</span>${escapeHtml(runtimeErr)}</div>`);
    } else {
      rows.push(
        `<div class="js-con-row"><span class="js-con-tag">Демо</span>${escapeHtml(lab.demoLabel)}\n→ ${escapeHtml(formatValue(demoOutput))}</div>`
      );
    }

    container.innerHTML = rows.join('');
    return { ok: !runtimeErr, error: runtimeErr };
  }

  async function evaluateLab(lab, code) {
    const compiled = compileUserExport(code, lab.exportName);
    if (!compiled.ok) {
      return { results: lab.checks.map(() => false), error: compiled.error };
    }
    const results = [];
    let firstError = null;
    for (let i = 0; i < lab.checks.length; i++) {
      try {
        const ok = await lab.checks[i].test(compiled.target, code);
        results.push(Boolean(ok));
      } catch (err) {
        results.push(false);
        if (!firstError) firstError = `${err.name}: ${err.message}`;
      }
    }
    return { results, error: firstError };
  }

  window.JsLabEngine = {
    compileUserExport,
    mountLivePreview,
    evaluateLab
  };

  /* ==================== 2. 12 PROGRESSIVE ULTRALEARNING JS CODING LABS ==================== */

  window.JS_LABS = [
    {
      id: 'jl1',
      number: 1,
      phase: 'Фаза 1 · Типи і ??',
      title: 'Безпечне форматування ціни з оператором ?? (formatPrice)',
      methodTag: 'Directness (Ultralearning)',
      description:
        'Напишіть `formatPrice(amount, currency)`. Якщо `amount` дорівнює `null` або `undefined` — підставте `0` через `??` (НЕ `||`!). Якщо після цього `!Number.isFinite(val)` — поверніть `"Некоректна ціна"`. Інакше поверніть рядок виду `"0 ₴"` або `"199.50 USD"` (валюта за замовчуванням `"₴"`, теж через `??`).',
      exportName: 'formatPrice',
      demoLabel: 'formatPrice(0) | formatPrice(199.5, "USD")',
      demoRun: (fn) => [fn(0), fn(null), fn(199.5, 'USD')],
      starterCode: `function formatPrice(amount, currency) {
  // Використай ?? для amount і currency та перевір Number.isFinite
  return '';
}`,
      hints: [
        'Задайте `const value = amount ?? 0; const unit = currency ?? "₴";`.',
        'Перевірте `if (typeof value !== "number" || !Number.isFinite(value)) return "Некоректна ціна";` та поверніть `${value} ${unit}`.'
      ],
      solution: `function formatPrice(amount, currency) {
  const value = amount ?? 0;
  const unit = currency ?? '₴';
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return 'Некоректна ціна';
  }
  return \`\${value} \${unit}\`;
}`,
      checks: [
        {
          label: 'Коректно зберігає 0 (не замінює його!) і підставляє "₴" за замовчуванням',
          test: (fn) => fn(0) === '0 ₴' && fn(null) === '0 ₴' && fn(undefined) === '0 ₴'
        },
        {
          label: 'Працює з переданою валютою та дробовими числами',
          test: (fn) => fn(250, 'USD') === '250 USD' && fn(49.5, 'EUR') === '49.5 EUR'
        },
        {
          label: 'Ловить NaN, Infinity та рядки через перевірку Number.isFinite',
          test: (fn) => fn(NaN) === 'Некоректна ціна' && fn(Infinity) === 'Некоректна ціна' && fn('abc') === 'Некоректна ціна'
        }
      ]
    },
    {
      id: 'jl2',
      number: 2,
      phase: 'Фаза 1 · Посилання і Пам’ять',
      title: 'Імутабельне оновлення вкладеного профілю (updateProfile)',
      methodTag: 'Палац пам’яті: Сховище Посилань',
      description:
        'Напишіть `updateProfile(user, patch)` для об’єкта `{ name, settings: { theme, lang } }`. Функція має повернути НОВИЙ об’єкт із об’єднаними верхніми полями й вкладеним `settings`, НЕ мутуючи ні `user`, ні `user.settings`!',
      exportName: 'updateProfile',
      demoLabel: 'updateProfile({ name: "Аня", settings: { theme: "light", lang: "uk" } }, { settings: { theme: "dark" } })',
      demoRun: (fn) => fn({ name: 'Аня', settings: { theme: 'light', lang: 'uk' } }, { settings: { theme: 'dark' } }),
      starterCode: `function updateProfile(user, patch) {
  // Поверни новий об’єкт без мутації user та user.settings!
  return user;
}`,
      hints: [
        'Поєднайте верхній рівень `{ ...user, ...patch }` і окремо вкладений `settings: { ...user.settings, ...(patch.settings || {}) }`.',
        'Переконайтеся, що `result !== user` і `result.settings !== user.settings`.'
      ],
      solution: `function updateProfile(user, patch = {}) {
  return {
    ...user,
    ...patch,
    settings: {
      ...user.settings,
      ...(patch.settings ?? {})
    }
  };
}`,
      checks: [
        {
          label: 'Оновлює і верхні поля, і вкладені settings (зберігаючи незмінені ключі)',
          test: (fn) => {
            const orig = { name: 'Аня', settings: { theme: 'light', lang: 'uk' } };
            const res = fn(orig, { name: 'Олена', settings: { theme: 'dark' } });
            return res.name === 'Олена' && res.settings.theme === 'dark' && res.settings.lang === 'uk';
          }
        },
        {
          label: 'НЕ мутує оригінальний об’єкт user і НЕ ділить посилання на user.settings',
          test: (fn) => {
            const orig = { name: 'Ігор', settings: { theme: 'light', lang: 'uk' } };
            const res = fn(orig, { settings: { theme: 'dark' } });
            return res !== orig && res.settings !== orig.settings && orig.settings.theme === 'light';
          }
        }
      ]
    },
    {
      id: 'jl3',
      number: 3,
      phase: 'Фаза 2 · Замикання (Closures)',
      title: 'Приватний лічильник у замиканні (createCounter)',
      methodTag: 'Палац пам’яті: Рюкзак Замикання',
      description:
        'Напишіть фабрику `createCounter(start = 0)`, яка тримає поточне число в ПРИВАТНІЙ змінній замикання й повертає об’єкт із методами `{ inc(), dec(), reset(), value() }`. Прямої властивості `.count` на повернутому об’єкті бути НЕ повинно.',
      exportName: 'createCounter',
      demoLabel: 'const c = createCounter(10); c.inc(); c.inc(); c.dec();',
      demoRun: (fn) => {
        const c = fn(10);
        c.inc();
        c.inc();
        c.dec();
        return { afterOps: c.value(), afterReset: (c.reset(), c.value()) };
      },
      starterCode: `function createCounter(start = 0) {
  // Створи приватну змінну let current = start і поверни { inc, dec, reset, value }
  return {
    inc: () => 0,
    dec: () => 0,
    reset: () => 0,
    value: () => 0
  };
}`,
      hints: [
        'Оголосіть `let current = start;` усередині `createCounter`.',
        'Методи: `inc: () => ++current`, `dec: () => --current`, `reset: () => (current = start)`, `value: () => current`.'
      ],
      solution: `function createCounter(start = 0) {
  let current = start;
  return {
    inc() {
      current += 1;
      return current;
    },
    dec() {
      current -= 1;
      return current;
    },
    reset() {
      current = start;
      return current;
    },
    value() {
      return current;
    }
  };
}`,
      checks: [
        {
          label: 'inc(), dec(), reset() і value() коректно працюють із початковим значенням',
          test: (fn) => {
            const c = fn(5);
            c.inc();
            c.inc();
            c.dec();
            if (c.value() !== 6) return false;
            c.reset();
            return c.value() === 5;
          }
        },
        {
          label: 'Два лічильники повністю незалежні, а стан приватний (немає відкритого .count)',
          test: (fn) => {
            const a = fn(0);
            const b = fn(100);
            a.inc();
            return a.value() === 1 && b.value() === 100 && !('count' in a) && !('current' in a);
          }
        }
      ]
    },
    {
      id: 'jl4',
      number: 4,
      phase: 'Фаза 3 · Імутабельні масиви',
      title: 'Конвеєр рейтингу студентів без мутації (getTopStudents)',
      methodTag: 'Палац пам’яті: Конвеєр Масивів',
      description:
        'Напишіть `getTopStudents(students, minScore = 80)` для масиву `[{ name, score }]`. Відфільтруйте тих, у кого `score >= minScore`, відсортуйте за спаданням `score` БЕЗ мутації вхідного масиву (`toSorted` або `[...arr].sort`) і поверніть масив їхніх імен `string[]`.',
      exportName: 'getTopStudents',
      demoLabel: 'getTopStudents([{name:"Ігор",score:75},{name:"Аня",score:95},{name:"Олег",score:88}], 80)',
      demoRun: (fn) => fn([{ name: 'Ігор', score: 75 }, { name: 'Аня', score: 95 }, { name: 'Олег', score: 88 }], 80),
      starterCode: `function getTopStudents(students, minScore = 80) {
  // filter → імутабельне сортування за спаданням score → map на name
  return [];
}`,
      hints: [
        'Ланцюжок: `students.filter(s => s.score >= minScore).toSorted((a, b) => b.score - a.score).map(s => s.name)`.',
        'Або замініть `toSorted` на `[...filtered].sort((a, b) => b.score - a.score)` — оригінал `students` не зміниться!'
      ],
      solution: `function getTopStudents(students, minScore = 80) {
  return students
    .filter((s) => s.score >= minScore)
    .toSorted((a, b) => b.score - a.score)
    .map((s) => s.name);
}`,
      checks: [
        {
          label: 'Фільтрує за minScore, сортує за спаданням балів і повертає імена',
          test: (fn) => {
            const res = fn(
              [{ name: 'Ігор', score: 70 }, { name: 'Анна', score: 92 }, { name: 'Олег', score: 100 }, { name: 'Максим', score: 80 }],
              80
            );
            return JSON.stringify(res) === JSON.stringify(['Олег', 'Анна', 'Максим']);
          }
        },
        {
          label: 'НЕ мутує вхідний масив students',
          test: (fn) => {
            const src = [{ name: 'A', score: 82 }, { name: 'B', score: 99 }];
            fn(src, 80);
            return src[0].name === 'A' && src[1].name === 'B';
          }
        }
      ]
    },
    {
      id: 'jl5',
      number: 5,
      phase: 'Фаза 3 · Агрегація (reduce)',
      title: 'Підсумок замовлень по категоріях (summarizeOrders)',
      methodTag: 'Active Recall (Make It Stick)',
      description:
        'Напишіть `summarizeOrders(orders)` для масиву `[{ category, price }]`. Поверніть об’єкт `{ total, count, byCategory }`, де `total` — загальна сума, `count` — кількість, а `byCategory` — сума по кожній категорії (наприклад, `{ books: 500, courses: 800 }`). Працює і на порожньому масиві `[]`!',
      exportName: 'summarizeOrders',
      demoLabel: 'summarizeOrders([{category:"books",price:200},{category:"js",price:500},{category:"books",price:300}])',
      demoRun: (fn) => fn([{ category: 'books', price: 200 }, { category: 'js', price: 500 }, { category: 'books', price: 300 }]),
      starterCode: `function summarizeOrders(orders) {
  // Використай reduce з початковим значенням { total: 0, count: 0, byCategory: {} }
  return { total: 0, count: 0, byCategory: {} };
}`,
      hints: [
        'У `reduce((acc, item) => { acc.total += item.price; acc.count += 1; acc.byCategory[item.category] = (acc.byCategory[item.category] ?? 0) + item.price; return acc; }, { total: 0, count: 0, byCategory: {} })`.'
      ],
      solution: `function summarizeOrders(orders) {
  return orders.reduce(
    (acc, order) => {
      acc.total += order.price;
      acc.count += 1;
      acc.byCategory[order.category] = (acc.byCategory[order.category] ?? 0) + order.price;
      return acc;
    },
    { total: 0, count: 0, byCategory: {} }
  );
}`,
      checks: [
        {
          label: 'Точно рахує total, count і суми в byCategory',
          test: (fn) => {
            const r = fn([
              { category: 'books', price: 200 },
              { category: 'js', price: 500 },
              { category: 'books', price: 300 }
            ]);
            return r.total === 1000 && r.count === 3 && r.byCategory.books === 500 && r.byCategory.js === 500;
          }
        },
        {
          label: 'Коректно обробляє порожній масив [] без помилок',
          test: (fn) => {
            const r = fn([]);
            return r.total === 0 && r.count === 0 && Object.keys(r.byCategory).length === 0;
          }
        }
      ]
    },
    {
      id: 'jl6',
      number: 6,
      phase: 'Фаза 3 · Колекції Map і Set',
      title: 'Частотний словник слів на основі Map (countWordFreq)',
      methodTag: 'Chunking · Колекції O(1)',
      description:
        'Напишіть `countWordFreq(text)`, яка приводить текст до нижнього регістру, розбиває на слова (ігноруючи зайві пробіли) та повертає екземпляр `Map`, де ключ — слово, а значення — скільки разів воно зустрічається.',
      exportName: 'countWordFreq',
      demoLabel: 'countWordFreq("JS js DOM async js DOM")',
      demoRun: (fn) => fn('JS js DOM async js DOM'),
      starterCode: `function countWordFreq(text) {
  const freq = new Map();
  // Розбий text на слова, приведи до lowerCase і заповни Map
  return freq;
}`,
      hints: [
        'Розбийте слова: `const words = text.toLowerCase().trim().split(/\\s+/).filter(Boolean);`.',
        'Для кожного слова: `freq.set(w, (freq.get(w) ?? 0) + 1);`.'
      ],
      solution: `function countWordFreq(text) {
  const freq = new Map();
  const words = String(text || '')
    .toLowerCase()
    .trim()
    .split(/\\s+/)
    .filter(Boolean);
  for (const w of words) {
    freq.set(w, (freq.get(w) ?? 0) + 1);
  }
  return freq;
}`,
      checks: [
        {
          label: 'Повертає реальний Map і регістронезалежно рахує частоту слів',
          test: (fn) => {
            const m = fn('JS   js DOM async JS');
            return m instanceof Map && m.get('js') === 3 && m.get('dom') === 1 && m.get('async') === 1 && m.size === 3;
          }
        },
        {
          label: 'На порожньому рядку або пробілах повертає порожній Map (size === 0)',
          test: (fn) => {
            const m = fn('   ');
            return m instanceof Map && m.size === 0;
          }
        }
      ]
    },
    {
      id: 'jl7',
      number: 7,
      phase: 'Фаза 4 · Класи та #private',
      title: 'Банківський рахунок із приватним #balance (BankAccount)',
      methodTag: 'Палац пам’яті: Сейф із решіткою #',
      description:
        'Створіть клас `BankAccount` із приватним полем `#balance` (початково `initial = 0`), геттером `get balance()`, методами `deposit(amount)` (кидає `Error`, якщо `amount <= 0`) та `withdraw(amount)` (кидає `Error`, якщо `amount <= 0` або `amount > this.#balance`).',
      exportName: 'BankAccount',
      demoLabel: 'new BankAccount(100) → deposit(50) → withdraw(30)',
      demoRun: (Cls) => {
        const acc = new Cls(100);
        acc.deposit(50);
        acc.withdraw(30);
        return { balance: acc.balance, ownKeys: Object.keys(acc) };
      },
      starterCode: `class BankAccount {
  #balance = 0;

  constructor(initial = 0) {
    this.#balance = initial;
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {}
  withdraw(amount) {}
}`,
      hints: [
        'У `deposit(amount)`: `if (amount <= 0) throw new Error("Некоректна сума"); this.#balance += amount;`.',
        'У `withdraw(amount)`: перевірте `amount <= 0` та `amount > this.#balance` — і кидайте `new Error(...)`.'
      ],
      solution: `class BankAccount {
  #balance = 0;

  constructor(initial = 0) {
    if (initial < 0) throw new Error('Початковий баланс не може бути від’ємним');
    this.#balance = initial;
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error('Сума поповнення має бути > 0');
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount) {
    if (amount <= 0) throw new Error('Сума зняття має бути > 0');
    if (amount > this.#balance) throw new Error('Недостатньо коштів');
    this.#balance -= amount;
    return this.#balance;
  }
}`,
      checks: [
        {
          label: 'Використовує справжнє приватне поле #balance (відсутнє у Object.keys)',
          test: (Cls, code) => /#balance\b/.test(code) && Object.keys(new Cls(50)).length === 0
        },
        {
          label: 'deposit() і withdraw() коректно змінюють balance',
          test: (Cls) => {
            const acc = new Cls(100);
            acc.deposit(40);
            acc.withdraw(65);
            return acc.balance === 75;
          }
        },
        {
          label: 'Кидає Error при знятті більшої суми за баланс або суми <= 0',
          test: (Cls) => {
            const acc = new Cls(50);
            let threwOver = false;
            let threwNeg = false;
            try { acc.withdraw(80); } catch { threwOver = true; }
            try { acc.deposit(0); } catch { threwNeg = true; }
            return threwOver && threwNeg && acc.balance === 50;
          }
        }
      ]
    },
    {
      id: 'jl8',
      number: 8,
      phase: 'Фаза 4 · Надійність і try/catch',
      title: 'Безпечний парсер JSON без падіння (safeJsonParse)',
      methodTag: 'Elaborative Practice',
      description:
        'Напишіть `safeJsonParse(raw, fallback = null)`. Усередині `try` викличте `JSON.parse(raw)` і поверніть `{ ok: true, data }`. Якщо рядок битий — у `catch (err)` поверніть `{ ok: false, data: fallback, error: err.message }`.',
      exportName: 'safeJsonParse',
      demoLabel: 'safeJsonParse(\'{"ok":1}\') | safeJsonParse("{bad", [])',
      demoRun: (fn) => [fn('{"lang":"JS"}'), fn('{broken_json', [])],
      starterCode: `function safeJsonParse(raw, fallback = null) {
  // Обгорни JSON.parse(raw) у try / catch
  return { ok: false, data: fallback };
}`,
      hints: [
        'У `try`: `return { ok: true, data: JSON.parse(raw) };`.',
        'У `catch (err)`: `return { ok: false, data: fallback, error: err.message };`.'
      ],
      solution: `function safeJsonParse(raw, fallback = null) {
  try {
    const data = JSON.parse(raw);
    return { ok: true, data };
  } catch (err) {
    return { ok: false, data: fallback, error: err.message };
  }
}`,
      checks: [
        {
          label: 'Для валідного JSON повертає { ok: true, data }',
          test: (fn) => {
            const r = fn('{"xp":120}');
            return r.ok === true && r.data && r.data.xp === 120;
          }
        },
        {
          label: 'Для битого JSON НЕ падає, а повертає { ok: false, data: fallback, error }',
          test: (fn) => {
            const r = fn('{not-json', { empty: true });
            return r.ok === false && r.data && r.data.empty === true && typeof r.error === 'string' && r.error.length > 0;
          }
        }
      ]
    },
    {
      id: 'jl9',
      number: 9,
      phase: 'Фаза 5 · Паралельний async/await',
      title: 'Паралельний дашборд через Promise.all (loadDashboard)',
      methodTag: 'Dual Coding · Без водоспаду',
      description:
        'Напишіть `async function loadDashboard(fetchUser, fetchCourses)`. Запустіть ОДНОЧАСНО `fetchUser()` та `fetchCourses()` через `Promise.all` (не два послідовні `await`!) і поверніть `{ user, courses, totalCourses: courses.length }`.',
      exportName: 'loadDashboard',
      demoLabel: 'await loadDashboard(fetchUser, fetchCourses)',
      demoRun: async (fn) =>
        fn(
          () => Promise.resolve({ name: 'Анна' }),
          () => Promise.resolve(['HTML', 'CSS', 'JS'])
        ),
      starterCode: `async function loadDashboard(fetchUser, fetchCourses) {
  // Запусти обидва проміси паралельно через Promise.all!
  return { user: null, courses: [], totalCourses: 0 };
}`,
      hints: [
        'Використайте деструктуризацію: `const [user, courses] = await Promise.all([fetchUser(), fetchCourses()]);`.',
        'Поверніть `{ user, courses, totalCourses: courses.length }`.'
      ],
      solution: `async function loadDashboard(fetchUser, fetchCourses) {
  const [user, courses] = await Promise.all([fetchUser(), fetchCourses()]);
  return {
    user,
    courses,
    totalCourses: courses.length
  };
}`,
      checks: [
        {
          label: 'Запускає обидва запити паралельно через Promise.all (без водоспаду)',
          test: async (fn, code) => {
            if (!/Promise\.all\s*\(/.test(code)) return false;
            const started = [];
            let resolveA;
            const fetchUser = () => {
              started.push('user');
              return new Promise((r) => { resolveA = r; });
            };
            const fetchCourses = () => {
              started.push('courses');
              resolveA({ id: 1, name: 'Олег' });
              return Promise.resolve(['JS', 'React']);
            };
            const out = await fn(fetchUser, fetchCourses);
            return started.length === 2 && out.user.name === 'Олег' && out.totalCourses === 2;
          }
        },
        {
          label: 'Повертає { user, courses, totalCourses }',
          test: async (fn) => {
            const out = await fn(
              async () => ({ name: 'Іра' }),
              async () => ['A', 'B', 'C']
            );
            return out.user.name === 'Іра' && out.courses.length === 3 && out.totalCourses === 3;
          }
        }
      ]
    },
    {
      id: 'jl10',
      number: 10,
      phase: 'Фаза 5 · Стійка асинхронність',
      title: 'Збір часткових результатів із Promise.allSettled (collectSettled)',
      methodTag: 'Async & ES2024+',
      description:
        'Напишіть `async function collectSettled(promises)`. Використайте `Promise.allSettled(promises)` і поверніть `{ ok, failed }`, де `ok` — масив значень усіх `fulfilled` промісів, а `failed` — масив текстів помилок (`reason?.message ?? String(reason)`) усіх `rejected` промісів.',
      exportName: 'collectSettled',
      demoLabel: 'await collectSettled([Promise.resolve("OK"), Promise.reject(new Error("503"))])',
      demoRun: async (fn) => {
        const rej = Promise.reject(new Error('Сервіс недоступний'));
        rej.catch(() => {});
        return fn([Promise.resolve('Погода +20°'), rej]);
      },
      starterCode: `async function collectSettled(promises) {
  // Використай await Promise.allSettled(promises)
  return { ok: [], failed: [] };
}`,
      hints: [
        'Отримайте `const results = await Promise.allSettled(promises);`.',
        'Пройдіться по `results`: якщо `r.status === "fulfilled"` → `ok.push(r.value)`, інакше → `failed.push(r.reason?.message ?? String(r.reason))`.'
      ],
      solution: `async function collectSettled(promises) {
  const settled = await Promise.allSettled(promises);
  const ok = [];
  const failed = [];
  for (const item of settled) {
    if (item.status === 'fulfilled') {
      ok.push(item.value);
    } else {
      failed.push(item.reason?.message ?? String(item.reason));
    }
  }
  return { ok, failed };
}`,
      checks: [
        {
          label: 'Використовує Promise.allSettled і не падає, коли частина промісів відхиляється',
          test: async (fn, code) => {
            if (!/Promise\.allSettled\s*\(/.test(code)) return false;
            const rej = Promise.reject(new Error('Timeout'));
            rej.catch(() => {});
            const res = await fn([
              Promise.resolve(10),
              rej,
              Promise.resolve(20)
            ]);
            return JSON.stringify(res.ok) === '[10,20]' && JSON.stringify(res.failed) === '["Timeout"]';
          }
        },
        {
          label: 'Коректно обробляє випадок, коли всі проміси успішні або всі відхилені',
          test: async (fn) => {
            const rej = Promise.reject('fail-str');
            rej.catch(() => {});
            const allFail = await fn([rej]);
            return allFail.ok.length === 0 && allFail.failed[0] === 'fail-str';
          }
        }
      ]
    },
    {
      id: 'jl11',
      number: 11,
      phase: 'Фаза 6 · Замикання + Map',
      title: 'Універсальний кеш-мемоізатор (memoize)',
      methodTag: 'Deliberate Practice (Peak)',
      description:
        'Напишіть `memoize(fn)` для функцій з одним аргументом `arg`. Створіть `const cache = new Map()` у замиканні. Якщо `cache.has(arg)` — одразу поверніть `cache.get(arg)` (це має працювати навіть для `0` чи `false`!). Інакше обчисліть `fn(arg)`, збережіть у `cache` і поверніть.',
      exportName: 'memoize',
      demoLabel: 'const fast = memoize(x => x * 2); fast(21); fast(21);',
      demoRun: (fn) => {
        let calls = 0;
        const m = fn((x) => { calls++; return x * 2; });
        return { first: m(21), second: m(21), actualCalls: calls };
      },
      starterCode: `function memoize(fn) {
  // Створи Map у замиканні й перевіряй cache.has(arg)
  return function (arg) {
    return fn(arg);
  };
}`,
      hints: [
        'Оголосіть `const cache = new Map();` перед `return function (arg) { ... }`.',
        'Перевіряйте саме `if (cache.has(arg)) return cache.get(arg);` (а не `if (cache.get(arg))`, щоб кешувати 0 і false!).'
      ],
      solution: `function memoize(fn) {
  const cache = new Map();
  return function (arg) {
    if (cache.has(arg)) {
      return cache.get(arg);
    }
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
}`,
      checks: [
        {
          label: 'Кешує результат і викликає оригінальну функцію лише 1 раз для того самого аргументу',
          test: (fn) => {
            let calls = 0;
            const m = fn((n) => { calls++; return n * n; });
            const a = m(7);
            const b = m(7);
            const c = m(8);
            return a === 49 && b === 49 && c === 64 && calls === 2;
          }
        },
        {
          label: 'Коректно кешує навіть falsy-результати (0, false, "") через cache.has()',
          test: (fn) => {
            let calls = 0;
            const m = fn(() => { calls++; return 0; });
            m('zero');
            const second = m('zero');
            return second === 0 && calls === 1;
          }
        }
      ]
    },
    {
      id: 'jl12',
      number: 12,
      phase: 'Фаза 6 · Надійний fetch()',
      title: 'Надійний HTTP-клієнт із перевіркою res.ok (fetchJson)',
      methodTag: 'JS Mastery · Палац: Пульт Мережі',
      description:
        'Напишіть `async function fetchJson(url, fetchImpl = fetch)`. Викличте `const res = await fetchImpl(url)`. Якщо `!res.ok` — викиньте `new Error("HTTP " + res.status)` (головне правило роботи з fetch!). Якщо все гаразд — поверніть `await res.json()`.',
      exportName: 'fetchJson',
      demoLabel: 'await fetchJson("/api/user", mockFetch200)',
      demoRun: async (fn) =>
        fn('/api/user', async () => ({ ok: true, status: 200, json: async () => ({ id: 1, lang: 'JS' }) })),
      starterCode: `async function fetchJson(url, fetchImpl = fetch) {
  // Виклич fetchImpl(url), перевір res.ok і поверни await res.json()
  return null;
}`,
      hints: [
        'Напишіть `const res = await fetchImpl(url); if (!res.ok) throw new Error(\`HTTP \${res.status}\`); return res.json();`.'
      ],
      solution: `async function fetchJson(url, fetchImpl = fetch) {
  const res = await fetchImpl(url);
  if (!res.ok) {
    throw new Error(\`HTTP \${res.status}\`);
  }
  return await res.json();
}`,
      checks: [
        {
          label: 'Для статусу 200 (res.ok === true) повертає розпарсений JSON',
          test: async (fn) => {
            const data = await fn('/ok', async () => ({
              ok: true,
              status: 200,
              json: async () => ({ ready: true })
            }));
            return data && data.ready === true;
          }
        },
        {
          label: 'Для HTTP 404/500 (res.ok === false) кидає Error зі статусом у повідомленні',
          test: async (fn) => {
            let errMsg = '';
            try {
              await fn('/404', async () => ({
                ok: false,
                status: 404,
                json: async () => ({})
              }));
            } catch (err) {
              errMsg = err && err.message ? err.message : '';
            }
            return errMsg.includes('404');
          }
        }
      ]
    }
  ];
})();
