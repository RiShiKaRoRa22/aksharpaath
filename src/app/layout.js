import "./globals.css";

export const metadata = {
  title: "AksharPaath",
  description: "digital learning platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}