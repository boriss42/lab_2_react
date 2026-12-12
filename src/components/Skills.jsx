function Skills() {
  return (
    <section className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all">
      <h2 className="text-2xl font-semibold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-3">
        Технічні навички
      </h2>
      <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300">
        <li>
          <strong className="text-slate-800 dark:text-white">Мови розмітки:</strong>{' '}
          HTML5 (написання валідного коду)
        </li>
        <li>
          <strong className="text-slate-800 dark:text-white">Інструменти:</strong>{' '}
          Git, GitHub, VS Code
        </li>
        <li>
          <strong className="text-slate-800 dark:text-white">Додатково:</strong>{' '}
          Розуміння різниці між блочними та стрічковими елементами
        </li>
      </ul>
    </section>
  );
}

export default Skills;