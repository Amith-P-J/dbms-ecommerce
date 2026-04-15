import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "AI-Based E-Commerce Product Recommendation System",
  description: "21CSC205P Database Management Systems — Mini Project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script src="https://sql.js.org/dist/sql-wasm.js" async={false}></script>
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
