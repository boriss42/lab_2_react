function Experience() {
  return (
    <section className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all">
      <h2 className="text-2xl font-semibold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-3">
        Досвід роботи
      </h2>
      <div className="flex flex-wrap justify-between items-baseline mb-2">
        <h3 className="text-lg font-medium text-sky-700 dark:text-sky-400">
          Студент-практикант
        </h3>
        <span className="text-sm text-slate-500 dark:text-slate-400 font-mono">
          [06, 2025 - 09, 2025]
        </span>
      </div>
      <p className="font-semibold text-slate-700 dark:text-slate-200 mb-2">
        Обов'язки:
      </p>
      <ol className="list-decimal list-inside space-y-1 text-slate-600 dark:text-slate-300">
        <li>Розробка базової структури веб-сторінок за допомогою HTML.</li>
        <li>Використання системи контролю версій Git.</li>
        <li>Робота з формами, таблицями та семантичними тегами.</li>
      </ol>
    </section>
  );
}

export default Experience;