import "./globals.css";
import { AuthProvider } from "./context/AuthProvider.js";

export const metadata = {
  title: "AksharPaath",
  description: "digital learning platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}