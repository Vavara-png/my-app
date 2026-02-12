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
        <header className="bg-[#222] text-white p-4 flex justify-between items-center">
          <h1 className="m-0 text-xl font-bold">Meu Blog</h1>
          <nav>
            <Link href="/" className="text-white mr-4 hover:underline">
              Home
            </Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
