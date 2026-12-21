import React, { useEffect, useMemo, useState } from "react";
import { BookOpen, Check, ChevronRight, Code2, Flame, Play, RotateCcw, Terminal, Trophy, X } from "lucide-react";
import styles from "./_index.module.css";

const lessons = [
  ["Первый код", "print() и Hello, World!", "print"],
  ["Переменные", "Сохраняем текст и числа", "name = 'Alex'"],
  ["Типы данных", "Строки, числа и bool", "type()"],
  ["Математика", "Считаем прямо в Python", "2 + 3"],
  ["Ввод данных", "Получаем ответ пользователя", "input()"],
  ["Преобразование типов", "int(), str() и float()", "int()"],
  ["Условия", "if и else", "if"],
  ["Сравнения", "Сравниваем значения", "=="],
  ["Логика", "and, or, not", "and"],
  ["Мини-проект", "Калькулятор", "calculator"],
  ["Списки", "Храним несколько значений", "list"],
  ["Индексы", "Берём элемент по номеру", "items[0]"],
  ["Цикл for", "Повторяем действия", "for"],
  ["Цикл while", "Повторяем пока условие верно", "while"],
  ["Функции", "Создаём свои команды", "def"],
  ["Параметры", "Передаём данные в функции", "return"],
  ["Словари", "Ключи и значения", "dict"],
  ["Строки", "Работаем с текстом", ".lower()"],
  ["Модули", "Подключаем готовые инструменты", "import"],
  ["Мини-проект", "Угадай число", "random"],
  ["Ошибки", "Читаем сообщения Python", "try"],
  ["Файлы", "Читаем и сохраняем данные", "open()"],
  ["Кортежи", "Неизменяемые наборы", "tuple"],
  ["Множества", "Уникальные элементы", "set"],
  ["Классы", "Создаём свои типы", "class"],
  ["Объекты", "Атрибуты и методы", "self"],
  ["Библиотеки", "Используем чужой код", "pip"],
  ["Графика", "Знакомство с turtle", "turtle"],
  ["Подготовка игры", "Планируем змейку", "game loop"],
  ["Финальный проект", "Создаём игру «Змейка»", "snake"]
];

const STORAGE_KEY = "zedalit-python-progress-v1";

export default function HomePage() {
  const [day, setDay] = useState(1);
  const [done, setDone] = useState<number[]>([]);
  const [tab, setTab] = useState<"script" | "console">("script");
  const [code, setCode] = useState('print("Hello, World!")');
  const [output, setOutput] = useState("Нажми RUN, чтобы увидеть результат.");
  const [checked, setChecked] = useState(false);
  const [notice, setNotice] = useState("");
  const [showLessons, setShowLessons] = useState(false);
  const current = lessons[day - 1];
  const progress = Math.round((done.length / 30) * 100);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      if (Array.isArray(saved.done)) setDone(saved.done);
      if (Number.isInteger(saved.day) && saved.day >= 1 && saved.day <= 30) setDay(saved.day);
    } catch { /* start with fresh progress */ }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ done, day }));
  }, [done, day]);

  const task = useMemo(() => day === 1 ? "Собери команду, которая напечатает Hello, World!" : `Попробуй написать небольшой пример по теме «${current[0]}».`, [day, current]);

  function runCode() {
    const matches = [...code.matchAll(/print\((['"])(.*?)\1\)/g)];
    if (matches.length) setOutput(matches.map(m => m[2]).join("\n"));
    else if (!code.trim()) setOutput("Добавь код перед запуском.");
    else setOutput("Демо-консоль: для этого примера пока нет вывода. Попробуй print(\"Привет!\").");
    setTab("console");
  }

  function checkTask() {
    const ok = day === 1 ? /print\s*\(\s*(['"])Hello, World!\1\s*\)/.test(code) : code.trim().length > 0;
    setChecked(true);
    setNotice(ok ? "Отлично! Задание выполнено." : "Почти! Проверь команду и попробуй ещё раз.");
    if (ok && !done.includes(day)) setDone(prev => [...prev, day]);
  }

  function chooseDay(n: number) {
    setDay(n); setShowLessons(false); setChecked(false); setNotice("");
    setCode(n === 1 ? 'print("Hello, World!")' : `# День ${n}: ${lessons[n - 1][0]}\n`);
    setOutput("Нажми RUN, чтобы увидеть результат."); setTab("script");
  }

  return <main className={styles.app}>
    <header className={styles.topbar}>
      <div className={styles.brand}><div className={styles.brandMark}><Code2 size={21}/></div><div><b>ZEDALIT</b><span>PYTHON</span></div></div>
      <div className={styles.streak}><Flame size={17}/><b>{done.length}</b><span>дней пройдено</span></div>
    </header>
    <section className={styles.progressWrap}><div className={styles.progressText}><span>ТВОЙ ПРОГРЕСС</span><b>{progress}%</b></div><div className={styles.progressTrack}><div style={{width:`${progress}%`}}/></div></section>

    <section className={styles.lessonHead}>
      <div className={styles.dayTag}>ДЕНЬ {day} ИЗ 30 <span>•</span> {done.includes(day) ? "ПРОЙДЕН" : "В ПРОЦЕССЕ"}</div>
      <h1>{current[0]}</h1><p>{current[1]}</p>
      <div className={styles.mascotRow}><div className={styles.mascot}>🐍</div><div className={styles.speech}><b>Привет, программист!</b><span>{day === 1 ? "Сегодня напишем твою первую строку Python. Это проще, чем кажется!" : "Разберём новую тему и закрепим её небольшим заданием."}</span></div></div>
    </section>

    <section className={styles.card}>
      <div className={styles.cardTitle}><BookOpen size={18}/><h2>Урок</h2><span className={styles.lessonNumber}>УРОК {day}</span></div>
      {day === 1 ? <><p className={styles.bodyText}>Функция <code>print()</code> выводит текст на экран. Текст нужно написать внутри скобок и заключить в кавычки.</p><div className={styles.codeHint}><span>ПРИМЕР</span><code>print("Hello, World!")</code></div><p className={styles.bodyText}>Когда запустишь эту команду, Python покажет:</p><div className={styles.outputHint}>Hello, World!</div></> : <><p className={styles.bodyText}>Сегодня изучаем тему <b>{current[0].toLowerCase()}</b>. Посмотри на ключевое слово и попробуй написать свой пример в редакторе ниже.</p><div className={styles.codeHint}><span>ТЕМА ДНЯ</span><code>{current[2]}</code></div></>}
    </section>

    <section className={styles.card}>
      <div className={styles.cardTitle}><Terminal size={18}/><h2>Практика</h2><span className={styles.lessonNumber}>ЗАДАНИЕ</span></div>
      <p className={styles.bodyText}>{task}</p>
      <div className={styles.editor}>
        <div className={styles.editorTop}><div className={styles.windowDots}><i/><i/><i/></div><span>python.py</span><button onClick={()=>{setCode(day===1?'print("Hello, World!")':`# День ${day}: ${current[0]}\n`);setNotice("");setChecked(false);}} aria-label="Сбросить код"><RotateCcw size={15}/></button></div>
        <div className={styles.editorTabs}><button className={tab==="script"?styles.activeTab:""} onClick={()=>setTab("script")}>SCRIPT</button><button className={tab==="console"?styles.activeTab:""} onClick={()=>setTab("console")}>CONSOLE</button><button className={styles.runBtn} onClick={runCode}><Play size={13} fill="currentColor"/> RUN</button></div>
        {tab === "script" ? <textarea className={styles.codeInput} spellCheck={false} value={code} onChange={e=>{setCode(e.target.value);setChecked(false);setNotice("");}} aria-label="Редактор Python"/> : <pre className={styles.console}>{output}</pre>}
      </div>
      <button className={styles.checkBtn} onClick={checkTask}><Check size={17}/> CHECK</button>
      {notice && <div className={`${styles.notice} ${notice.startsWith("Отлично")?styles.good:styles.bad}`}>{notice}</div>}
    </section>

    <section className={styles.bottomActions}><button className={styles.secondaryBtn} onClick={()=>chooseDay(Math.max(1,day-1))} disabled={day===1}>Назад</button><button className={styles.primaryBtn} onClick={()=>chooseDay(Math.min(30,day+1))} disabled={day===30}>Следующий урок <ChevronRight size={17}/></button></section>
    <button className={styles.allLessons} onClick={()=>setShowLessons(v=>!v)}><BookOpen size={17}/> Все 30 уроков <ChevronRight className={showLessons?styles.rotated:""} size={17}/></button>
    {showLessons && <section className={styles.lessonList}>{lessons.map((lesson,i)=><button key={i} onClick={()=>chooseDay(i+1)} className={`${styles.lessonItem} ${day===i+1?styles.selectedLesson:""}`}><span className={styles.lessonDay}>{done.includes(i+1)?<Check size={14}/>:i+1}</span><span><b>{lesson[0]}</b><small>{lesson[1]}</small></span>{done.includes(i+1)&&<span className={styles.doneLabel}>ГОТОВО</span>}</button>)}</section>}
    <footer className={styles.footer}><Trophy size={15}/> Учись каждый день — и создавай свои проекты.</footer>
  </main>;
}