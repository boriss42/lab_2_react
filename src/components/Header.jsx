function Header() {
  return (
    <header className="bg-slate-800 text-white p-8 rounded-2xl shadow-lg text-center">
      <h1 className="text-4xl font-bold tracking-wide mb-3">Маслов Данило</h1>
      <p className="text-slate-300 text-sm sm:text-base">
        <strong className="text-white">Email:</strong>{' '}
        <a
          href="mailto:danylo.maslov.kb.2024@lpnu.ua"
          className="text-sky-400 hover:text-sky-300 underline transition-colors"
        >
          danylo.maslov.kb.2024@lpnu.ua
        </a>{' '}
        <span className="mx-2 text-slate-500">|</span>
        <strong className="text-white">Телефон:</strong> +380979070790
      </p>
    </header>
  );
}

export default Header;