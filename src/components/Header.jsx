function Header({ theme, toggleTheme }) {
  return (
    <header className="relative bg-slate-800 dark:bg-slate-900 text-white p-8 rounded-2xl shadow-lg text-center border border-transparent dark:border-slate-700">
      <button
        onClick={toggleTheme}
        className="mb-4 sm:mb-0 sm:absolute sm:top-4 sm:right-4 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-bold transition-colors cursor-pointer"
      >
        {theme === 'light' ? 'Нічна тема' : 'Денна тема'}
      </button>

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