import './globals.css';

export const metadata = {
  title: 'Информатика 1 · Подготовка к итоговому экзамену',
  description: 'Пробный итоговый экзамен по информатике с автоматической проверкой кода на Python. Продолжительность — 70 минут.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
