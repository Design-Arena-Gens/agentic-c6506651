export const metadata = {
  title: 'Library Management System Architecture',
  description: 'Interactive architecture diagram for a library management system',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
