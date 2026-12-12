function Skills() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-semibold text-slate-800 border-b border-slate-200 pb-2 mb-3">
        Технічні навички
      </h2>
      <ul className="list-disc list-inside space-y-2 text-slate-600">
        <li>
          <strong className="text-slate-800">Мови розмітки:</strong> HTML5
          (написання валідного коду)
        </li>
        <li>
          <strong className="text-slate-800">Інструменти:</strong> Git, GitHub,
          VS Code
        </li>
        <li>
          <strong className="text-slate-800">Додатково:</strong> Розуміння
          різниці між блочними та стрічковими елементами
        </li>
      </ul>
    </section>
  );
}

export default Skills;