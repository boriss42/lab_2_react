function Education() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-semibold text-slate-800 border-b border-slate-200 pb-2 mb-3">
        Освіта
      </h2>
      <ul className="list-disc list-inside space-y-2 text-slate-600">
        <li>
          <strong className="text-slate-800">Університет:</strong> Національний
          університет "Львівська політехніка"
        </li>
        <li>
          <strong className="text-slate-800">Спеціальність:</strong>{' '}
          Кібербезпека
        </li>
        <li>
          <strong className="text-slate-800">Роки навчання:</strong> 2024 - 2026
        </li>
      </ul>
    </section>
  );
}

export default Education;