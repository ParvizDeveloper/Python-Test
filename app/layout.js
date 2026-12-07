import './globals.css';

export const metadata = {
  title: 'Computer Science 1 · Final Exam Practice',
  description: 'A 70-minute Computer Science 1 practice exam with automatic Python grading.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
