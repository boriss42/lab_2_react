function Education() {
  return (
    <section className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all">
      <h2 className="text-2xl font-semibold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-3">
        Освіта
      </h2>
      <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300">
        <li>
          <strong className="text-slate-800 dark:text-white">Університет:</strong>{' '}
          Національний університет "Львівська політехніка"
        </li>
        <li>
          <strong className="text-slate-800 dark:text-white">Спеціальність:</strong>{' '}
          Кібербезпека
        </li>
        <li>
          <strong className="text-slate-800 dark:text-white">Роки навчання:</strong>{' '}
          2024 - 2026
        </li>
      </ul>
    </section>
  );
}

export default Education;