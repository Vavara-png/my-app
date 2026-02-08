import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Meu Blog",
  description: "Blog criado com Next.js 15",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header style={{ 
          background: "#222", 
          color: "#fff", 
          padding: "1rem", 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center" 
        }}>
          <h1 style={{ margin: 0 }}>Meu Blog</h1>
          <nav>
            <Link href="/" style={{ color: "#fff", marginRight: "1rem" }}>
              Home
            </Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
