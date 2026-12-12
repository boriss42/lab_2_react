import { useState, useEffect } from 'react';

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/18/comments')
      .then((res) => {
        if (!res.ok) throw new Error('Помилка завантаження');
        return res.json();
      })
      .then((data) => setReviews(data))
      .catch(() => setError('Не вдалося завантажити коментарі.'));
  }, []);

  return (
    <section className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 transition-colors">
      <h2 className="text-2xl font-semibold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4">
        Коментарі роботодавців
      </h2>
      {error && <p className="text-red-500">{error}</p>}
      <div className="space-y-4">
        {reviews.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600"
          >
            <p className="font-semibold text-sky-700 dark:text-sky-400 text-sm mb-1">
              {item.email}
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-sm">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;