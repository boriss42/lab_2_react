import { useState, useEffect } from 'react';

function Footer() {
  const [sysInfo, setSysInfo] = useState('');

  useEffect(() => {
    const info = `ОС/Платформа: ${navigator.platform} | Браузер: ${navigator.userAgent}`;
    localStorage.setItem('userSystemInfo', info);
    setSysInfo(localStorage.getItem('userSystemInfo') || '');
  }, []);

  return (
    <footer className="text-center text-sm text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-200 dark:border-slate-700 space-y-2">
      <p>
        Резюме створено спеціально для Лабораторної роботи №4 з дисципліни
        веб-програмування.
      </p>
      {sysInfo && (
        <p className="text-xs text-slate-400 dark:text-slate-500 break-all">
          Дані з localStorage: {sysInfo}
        </p>
      )}
    </footer>
  );
}

export default Footer;