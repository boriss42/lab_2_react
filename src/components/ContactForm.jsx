import { useState, useEffect } from 'react';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000); // 1 хвилина (60000 мс)

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 border border-slate-200 dark:border-slate-700">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-4 text-slate-400 hover:text-slate-700 dark:hover:text-white text-2xl font-bold cursor-pointer"
          aria-label="Закрити"
        >
          &times;
        </button>

        <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">
          Зворотний зв'язок
        </h2>

        <form
          action="https://formspree.io/f/mqegnvyz"
          method="POST"
          className="space-y-3"
        >
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Ім'я:
            </label>
            <input
              type="text"
              name="name"
              required
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Email:
            </label>
            <input
              type="email"
              name="email"
              required
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Телефон:
            </label>
            <input
              type="tel"
              name="phone"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Текст:
            </label>
            <textarea
              name="message"
              rows="3"
              required
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 dark:bg-sky-600 dark:hover:bg-sky-500 text-white font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Відправити
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;